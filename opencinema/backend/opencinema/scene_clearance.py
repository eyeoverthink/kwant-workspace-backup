"""Scene-aware root-motion clearance evidence — honest conservative separation measurement.

PiSceneClearance17 implementation candidate. Evaluates the movement envelope record of a
gait payload against the static world objects of a scene, using the exact transform
conventions of the native software renderer (software_3d._box_faces: rotate X then Y,
rot[2] is not rendered; scale is full box dimensions; all non-ring geometries render as
the same box — including the schema's "sphere" literal, which has no sphere primitive).

Measurement classes, deliberately distinct from the fixed-take source reference evidence:
  separated              — envelope bbox and object enclosure disjoint over every key
                           interval: contact impossible; the Euclidean gap is a SOUND
                           conservative minimum separation. Both boxes are conservative
                           enclosures, so box separation implies geometric separation.
  envelope-overlap       — bboxes intersect on at least one interval: contact is
                           UNDETERMINED. Never a collision finding (bbox coarseness
                           overstates overlap), never a clearance.
  abstained              — dynamic objects, ring geometry, nonzero z-rotation (not
                           rendered — unsupported transform), missing/invalid data or
                           nonconservative inputs: no evidence offered, reasons explicit.

This evidence is scene-relative measurement only: it carries no skeleton or force claim,
never promotes or verifies anything by itself, and never transfers the fixed-take
reference clearance to the current scene.
"""
from __future__ import annotations

import math
from typing import Any

from .gait import validate_payload

SCENE_CLEARANCE_SCHEMA = "opencinema/scene-clearance/1"
SUPPORTED_BOX_GEOMETRIES = {"monolith", "box", "pillar", "sphere", "submersible"}
# renderer dispatches every non-ring geometry to the same box primitive — including the
# schema's "sphere" literal. The enclosure must cover what is RENDERED, not what the
# geometry name suggests; treating a "sphere" as a tighter sphere would understate the
# rendered collision volume at the corners.


def _rot_x(v, angle):
    c, s = math.cos(angle), math.sin(angle)
    return (v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c)


def _rot_y(v, angle):
    c, s = math.cos(angle), math.sin(angle)
    return (v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c)


def object_enclosure_aabb(obj: dict[str, Any]) -> list[float]:
    """Conservative world AABB of a static object exactly as the native renderer draws it:
    scale is full dimensions, rotation applies X then Y in radians, rot[2] is not
    rendered. Monolith emissive seam protrudes the +z face and is enclosed
    unconditionally (conservative regardless of intensity)."""
    center = [float(v) for v in obj.get("position", [0.0, 0.0, 0.0])]
    scale = [float(v) for v in obj.get("scale", [1.0, 1.0, 1.0])]
    rot = [float(v) for v in obj.get("rotation", [0.0, 0.0, 0.0])]
    hx, hy, hz = scale[0] * 0.5, scale[1] * 0.5, scale[2] * 0.5
    lo = [math.inf] * 3
    hi = [-math.inf] * 3

    def enclose(px, py, pz):
        for i, v in enumerate((px, py, pz)):
            lo[i] = min(lo[i], v)
            hi[i] = max(hi[i], v)

    def emit_box(box_center, half, rotation):
        for dx in (-half[0], half[0]):
            for dy in (-half[1], half[1]):
                for dz in (-half[2], half[2]):
                    v = _rot_x((dx, dy, dz), rotation[0])
                    v = _rot_y(v, rotation[1])
                    enclose(v[0] + box_center[0], v[1] + box_center[1], v[2] + box_center[2])

    emit_box(center, (hx, hy, hz), rot)
    if obj.get("geometry", "monolith") == "monolith":
        # glowing seam: center z + scale_z*0.52, size (0.12, scale_y*0.72, 0.06), no rotation
        seam_center = (center[0], center[1], center[2] + scale[2] * 0.52)
        emit_box(seam_center, (0.06, scale[1] * 0.36, 0.03), (0.0, 0.0, 0.0))
    return lo + hi


def box_separation_mm(env: list[float], aabb: list[float]) -> float:
    """Exact Euclidean separation of two AABBs in millimetres; negative when overlapping.
    env/aabb are [minx,miny,minz,maxx,maxy,maxz]."""
    sq = 0.0
    disjoint = False
    for i in range(3):
        gap = max(aabb[i] - env[i + 3], env[i] - aabb[i + 3])
        if gap > 0:
            disjoint = True
            sq += gap * gap
    if not disjoint:
        deepest = min(min(env[i + 3] - aabb[i], aabb[i + 3] - env[i]) for i in range(3))
        return -abs(deepest) * 1000.0
    return math.sqrt(sq) * 1000.0


def _valid_box_object(obj: dict[str, Any]) -> bool:
    for field, size in (("position", 3), ("scale", 3)):
        values = obj.get(field)
        if not (isinstance(values, list) and len(values) == size
                and all(type(v) in (int, float) and not isinstance(v, bool) and math.isfinite(v) for v in values)):
            return False
    rot = obj.get("rotation", [0.0, 0.0, 0.0])
    if not (isinstance(rot, list) and len(rot) == 3
            and all(type(v) in (int, float) and not isinstance(v, bool) and math.isfinite(v) for v in rot)):
        return False
    return all(v > 0 for v in obj["scale"])


def evaluate_scene_clearance(payload_json: str, project: dict[str, Any], scene_id: str) -> dict[str, Any]:
    """Evaluate one movement payload against the static world objects visible in one scene.

    Coverage is interval-complete over the envelope record: every key interval of the
    payload overlapping the scene span is evaluated, with no frame-lattice sampling —
    the stepwise envelope applies over each whole interval by construction."""
    parsed = validate_payload(payload_json)
    scene = next((s for s in project.get("scenes", []) if s.get("id") == scene_id), None)
    if scene is None:
        return {"schema_version": SCENE_CLEARANCE_SCHEMA, "status": "abstained",
                "units": "millimeters", "reason": f"scene {scene_id!r} not found"}
    abstain = []
    evaluations = []
    objects = project.get("objects", [])
    if not objects:
        return {"schema_version": SCENE_CLEARANCE_SCHEMA, "status": "abstained",
                "units": "millimeters", "scene_id": scene_id,
                "reason": "scene has no world objects — nothing to measure separation against"}
    for obj in objects:
        oid = obj.get("id") or "<unnamed>"
        if (obj.get("physics") or {}).get("dynamic"):
            abstain.append({"object_id": oid, "reason": "dynamic physics object — its own swept envelope is unevaluated"})
            continue
        geom = obj.get("geometry", "monolith")
        if geom == "ring":
            abstain.append({"object_id": oid, "reason": "ring geometry renders as distributed orbiting segments — unsupported enclosure"})
            continue
        if geom not in SUPPORTED_BOX_GEOMETRIES:
            abstain.append({"object_id": oid, "reason": f"unsupported geometry {geom!r}"})
            continue
        if not _valid_box_object(obj):
            abstain.append({"object_id": oid, "reason": "missing or invalid position/scale/rotation — no conservative enclosure"})
            continue
        rot = [float(v) for v in obj.get("rotation", [0.0, 0.0, 0.0])]
        if abs(rot[2]) > 1e-12:
            abstain.append({"object_id": oid, "reason": "nonzero z-rotation is not rendered (unsupported transform) — authorial intent ambiguous"})
            continue
        evaluations.append((oid, obj))

    duration = float(scene.get("duration", 0.0))
    keys = parsed["keys"]
    results = []
    for oid, obj in evaluations:
        aabb = object_enclosure_aabb(obj)
        min_sep = math.inf
        min_at = None
        overlap_first = None
        overlap_count = 0
        for index, key in enumerate(keys):
            t0 = key["t"]
            t1 = keys[index + 1]["t"] if index + 1 < len(keys) else duration
            if t0 > duration + 1e-9 or t1 < 0:
                continue
            sep = box_separation_mm(key["bbox"], aabb)
            if sep < 0:
                overlap_count += 1
                if overlap_first is None:
                    overlap_first = round(t0, 6)
            elif sep < min_sep:
                min_sep = sep
                min_at = round(t0, 6)
        if overlap_count:
            results.append({"object_id": oid, "class": "envelope-overlap",
                            "meaning": "contact undetermined — bbox coarseness; NOT a collision finding, NOT a clearance",
                            "overlap_interval_count": overlap_count, "first_overlap_t": overlap_first})
        elif min_sep is math.inf:
            abstain.append({"object_id": oid, "reason": "envelope intervals never overlap the scene span"})
        else:
            results.append({"object_id": oid, "class": "separated",
                            "meaning": "conservative minimum separation — sound for the rendered enclosures",
                            "min_separation_mm": round(min_sep, 3), "at_t": min_at})
    status = "evaluated" if results and not abstain else ("abstained" if not results else "partial")
    return {
        "schema_version": SCENE_CLEARANCE_SCHEMA,
        "status": status,
        "units": "millimeters",
        "scene_id": scene_id,
        "coverage": "every payload key interval overlapping the scene span — no frame-lattice sampling",
        "renderer_conventions": "scale=full dimensions; rotation X-then-Y radians; z-rotation not rendered; non-ring geometry renders as box including sphere literal",
        "objects": results,
        "abstentions": abstain,
        "scope": "root-motion envelope vs static rendered object enclosures — no skeleton, no force, no contact dynamics; distinct from fixed-take source reference clearance",
    }

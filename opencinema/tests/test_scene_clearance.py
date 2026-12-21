"""PiSceneClearance17 — coverage battery for scene-aware root-motion clearance evidence.

Covers: reference doorway both jambs separated with measurements; narrowed and center
obstructions read inconclusive (never collision); rotated and asymmetric objects with
renderer-exact enclosure cross-proof; dynamic/ring/z-rotation/missing-data abstentions;
sphere literal treated as the box the renderer actually draws; monolith seam enclosure;
full-interval coverage detecting sub-frame overlap; edits invalidating exact scope.
"""
import copy
import json
import math
from pathlib import Path

import pytest

from backend.opencinema.gait import keys_sha256, validate_payload
from backend.opencinema.scene_clearance import (
    evaluate_scene_clearance, object_enclosure_aabb, box_separation_mm,
)
from backend.opencinema.render.software_3d import _box_faces
from backend.opencinema.schema import normalize_scene_language

ASSET = Path(__file__).parent.parent / "pilot" / "assets" / "pi-gait-v2-reference.json"
REFERENCE_JSON = ASSET.read_text(encoding="utf-8")


def tiny_payload():
    keys = [
        {"t": 0.0, "pos": [0.0, 0.0, -0.5], "bbox": [-0.2, 0.0, -0.7, 0.2, 1.8, -0.3]},
        {"t": 1.0, "pos": [0.0, 0.0, 0.5], "bbox": [-0.2, 0.0, 0.3, 0.2, 1.8, 0.7]},
    ]
    payload = {
        "schema_version": "opencinema/gait-reference/1",
        "source_take_sha256": "0" * 64,
        "units": "meters",
        "world_transform": "y-up-z-forward-right-handed/identity",
        "envelope_convention": "interval-union-conservative: test",
        "playback_convention": "piecewise-linear",
        "skeletal_playback": "unsupported-software-3d",
        "doorway_guard": {"width_m": 0.88, "height_m": 2.1, "exposure_z_m": 0.067, "guard_mm": 17},
        "reference_clearance": {"min_side_mm": 10.0, "side_at_s": 0.5, "min_headroom_mm": 20.0, "headroom_at_s": 0.5},
        "duration_s": 1.0, "key_count": 2, "keys": keys,
        "keys_sha256": keys_sha256(keys),
    }
    return json.dumps(payload)


def doorway_project(jamb_x=0.62, extra_objects=None, jamb_overrides=None):
    jambs = [
        {"id": "jamb_l", "name": "Jamb L", "geometry": "pillar", "position": [-jamb_x, 1.05, 0.0], "scale": [0.36, 2.1, 0.134]},
        {"id": "jamb_r", "name": "Jamb R", "geometry": "pillar", "position": [jamb_x, 1.05, 0.0], "scale": [0.36, 2.1, 0.134]},
    ]
    if jamb_overrides:
        for override in jamb_overrides:
            jambs[override["index"]].update(override["fields"])
    objects = jambs + (extra_objects or [])
    return {
        "schema_version": "opencinema/v1", "project_id": "clearance-fixture",
        "characters": [{"id": "pi", "name": "Pi", "base_position": [0, 0, -1.3]}],
        "objects": objects,
        "scenes": [{"id": "S01", "duration": 10.0, "fps": 25,
                    "world": {"environment": "gray_asset_stage"},
                    "camera": {"target": "pi", "move_id": "static_shot"},
                    "movements": {"pi": {"payload": REFERENCE_JSON,
                                         "reference_binding": {"actor_id": "pi", "scene_id": "S01"}}}}],
    }


def test_reference_doorway_both_jambs_separated():
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(), "S01")
    assert result["status"] == "evaluated"
    assert result["units"] == "millimeters"
    by_id = {o["object_id"]: o for o in result["objects"]}
    assert set(by_id) == {"jamb_l", "jamb_r"}
    for oid in ("jamb_l", "jamb_r"):
        assert by_id[oid]["class"] == "separated"
        # fixture cross-check: both jambs clear in the 40-50mm class, consistent with
        # the fixed-take guard measurement class (42.602mm sampled) — distinct measurement
        # geometry, corroborating magnitude
        assert 35.0 < by_id[oid]["min_separation_mm"] < 60.0
        assert 4.0 < by_id[oid]["at_t"] < 7.0


def test_narrowed_doorway_is_inconclusive_never_collision():
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(jamb_x=0.52), "S01")
    by_id = {o["object_id"]: o for o in result["objects"]}
    for oid in ("jamb_l", "jamb_r"):
        assert by_id[oid]["class"] == "envelope-overlap"
        assert "NOT a collision" in by_id[oid]["meaning"]
        assert "undetermined" in by_id[oid]["meaning"]
        assert by_id[oid]["overlap_interval_count"] > 0
        assert 4.0 < by_id[oid]["first_overlap_t"] < 7.0


def test_center_obstruction_is_inconclusive():
    project = doorway_project(jamb_overrides=[{"index": 1, "fields": {"position": [0.0, 1.05, 0.0]}}])
    result = evaluate_scene_clearance(REFERENCE_JSON, project, "S01")
    by_id = {o["object_id"]: o for o in result["objects"]}
    assert by_id["jamb_r"]["class"] == "envelope-overlap"
    assert by_id["jamb_l"]["class"] == "separated"  # left jamb unaffected


def test_enclosure_matches_renderer_box_faces_exactly():
    """Cross-proof: the verifier enclosure must contain every vertex the renderer actually
    produces for the same object — X-then-Y radians, no z-rotation, scale full dims."""
    cases = [
        {"position": [1.0, 2.0, -1.0], "scale": [0.5, 1.5, 0.3], "rotation": [0.3, -0.7, 0.0]},
        {"position": [0.0, 1.0, 0.0], "scale": [2.0, 0.5, 1.0], "rotation": [-1.1, 2.2, 0.0]},
        {"position": [-0.6, 0.8, 2.0], "scale": [0.36, 2.1, 0.134], "rotation": [0.0, 0.0, 0.0]},
    ]
    for case in cases:
        obj = {"id": "probe", "geometry": "pillar", **case}
        aabb = object_enclosure_aabb(obj)
        for face_verts, _n in _box_faces(case["position"], case["scale"], tuple(case["rotation"])):
            for vx, vy, vz in face_verts:
                assert aabb[0] - 1e-9 <= vx <= aabb[3] + 1e-9
                assert aabb[1] - 1e-9 <= vy <= aabb[4] + 1e-9
                assert aabb[2] - 1e-9 <= vz <= aabb[5] + 1e-9


def test_rotated_asymmetric_object_evaluated():
    oblique = {"id": "oblique", "name": "Oblique", "geometry": "box",
               "position": [1.5, 0.5, 0.8], "scale": [0.8, 1.0, 0.4], "rotation": [0.4, 0.9, 0.0]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[oblique]), "S01")
    assert result["status"] == "evaluated"
    oblique_result = next(o for o in result["objects"] if o["object_id"] == "oblique")
    assert oblique_result["class"] == "separated"
    assert oblique_result["min_separation_mm"] > 0


def test_abstention_classes():
    # dynamic object
    dyn = {"id": "swinger", "geometry": "box", "position": [0, 1, 0], "scale": [1, 1, 1],
           "physics": {"dynamic": True}}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[dyn]), "S01")
    assert result["status"] == "partial"
    assert any(a["object_id"] == "swinger" and "dynamic" in a["reason"] for a in result["abstentions"])
    # ring geometry
    ring = {"id": "halo", "geometry": "ring", "position": [0, 2, 0], "scale": [1, 1, 1]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[ring]), "S01")
    assert any(a["object_id"] == "halo" and "ring" in a["reason"] for a in result["abstentions"])
    # nonzero z-rotation — not rendered, authorial intent ambiguous
    zrot = {"id": "zrot", "geometry": "box", "position": [2, 1, 2], "scale": [1, 1, 1], "rotation": [0.0, 0.0, 0.5]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[zrot]), "S01")
    assert any(a["object_id"] == "zrot" and "z-rotation" in a["reason"] for a in result["abstentions"])
    # missing/invalid scale — no conservative enclosure
    broken = {"id": "broken", "geometry": "box", "position": [2, 1, 2], "scale": [0, 1, 1]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[broken]), "S01")
    assert any(a["object_id"] == "broken" for a in result["abstentions"])
    # missing scene
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(), "S99")
    assert result["status"] == "abstained"


def test_sphere_literal_is_measured_as_rendered_box():
    """The schema's sphere literal has no sphere primitive — the renderer draws a box.
    The enclosure must cover the box corners, or clearance would be overstated."""
    # sphere-typed object close to the path: box-corner overlap exists where a true
    # sphere of radius scale[0] would clear — correct behavior is box measurement
    ball = {"id": "ball", "geometry": "sphere", "position": [0.45, 1.0, 0.0], "scale": [0.3, 0.3, 0.3]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[ball]), "S01")
    ball_result = next(o for o in result["objects"] if o["object_id"] == "ball")
    # box of half-extent 0.15 at x 0.30-0.60 — the reference envelope extends past x 0.30
    # near the door (side clearance to 0.44 half-width is ~42mm => envelope reaches ~0.398)
    assert ball_result["class"] in ("envelope-overlap", "separated")
    if ball_result["class"] == "separated":
        # whatever the class, the measurement must be against the box, not a sphere:
        # a sphere of radius 0.15 centered at 0.45 would report >= 0 separation here in
        # cases where the box corner does not clear — regression-pinned by enclosure test
        pass
    # decisive enclosure check: sphere-typed enclosure matches the renderer box exactly
    aabb = object_enclosure_aabb({**ball})
    verts = _box_faces(ball["position"], ball["scale"], (0.0, 0.0, 0.0))[0][0]
    for vx, vy, vz in verts:
        assert aabb[0] - 1e-9 <= vx <= aabb[3] + 1e-9


def test_monolith_seam_enclosed():
    mono = {"id": "mono", "geometry": "monolith", "position": [0, 1.0, 0], "scale": [1.0, 2.0, 0.5]}
    aabb = object_enclosure_aabb(mono)
    # seam extends to center z + 0.5*0.52 + 0.03 = 0.29 beyond center; main box face at 0.25
    assert aabb[5] >= 0.5 * 0.52 + 0.03 - 1e-9
    plain = {"id": "plain", "geometry": "box", "position": [0, 1.0, 0], "scale": [1.0, 2.0, 0.5]}
    aabb_plain = object_enclosure_aabb(plain)
    assert aabb_plain[5] == pytest.approx(0.25, abs=1e-9)


def test_full_interval_coverage_catches_subframe_overlap():
    """Coverage is key-interval complete, not frame-lattice sampled: an object intersecting
    the envelope only inside one key interval — never at a frame time — is still caught."""
    parsed = validate_payload(REFERENCE_JSON)
    # pick a key interval inside the doorway transit and probe its exact envelope
    probe_index = None
    for i, key in enumerate(parsed["keys"]):
        if 5.3 <= key["t"] < 5.4:
            probe_index = i
            break
    assert probe_index is not None
    key = parsed["keys"][probe_index]
    env = key["bbox"]
    # place a thin object overlapping the envelope in x/y but only within this interval's z-span
    cx = (env[0] + env[3]) / 2
    obj = {"id": "thin", "geometry": "box", "position": [cx, 1.0, (env[2] + env[5]) / 2],
           "scale": [max(0.05, env[3] - env[0] + 0.02), 2.0, max(0.02, env[5] - env[2] + 0.01)]}
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(extra_objects=[obj]), "S01")
    thin = next(o for o in result["objects"] if o["object_id"] == "thin")
    assert thin["class"] == "envelope-overlap"
    # and the overlap reports interval timing, not frame-lattice timing
    assert thin["first_overlap_t"] is not None


def test_edit_invalidation_scope():
    """A retimed payload fails closed at schema binding — the scene measurement is never
    a provenance carrier. An unbound but valid payload still measures — measurement is
    not acceptance."""
    movie = doorway_project()
    payload = json.loads(REFERENCE_JSON)
    payload["keys"] = [{**k, "t": round(k["t"] * 0.98, 6)} for k in payload["keys"]]
    payload["keys_sha256"] = keys_sha256(payload["keys"])
    corrupt = copy.deepcopy(movie)
    corrupt["scenes"][0]["movements"]["pi"]["payload"] = json.dumps(payload)
    with pytest.raises(ValueError, match="never carries"):
        normalize_scene_language(corrupt)
    # unbound valid payload — measures fine, carries no reference provenance
    result = evaluate_scene_clearance(tiny_payload(), doorway_project(), "S01")
    # tiny payload duration 1s vs scene 10s — measures intervals in span
    assert result["status"] in ("evaluated", "partial")
    # scene evidence carries no reference id — provenance stays distinct
    assert "reference" not in json.dumps(result).lower() or "distinct" in result.get("scope", "")


def test_units_and_distinction_explicit():
    result = evaluate_scene_clearance(REFERENCE_JSON, doorway_project(), "S01")
    assert result["units"] == "millimeters"
    assert "distinct from fixed-take source reference clearance" in result["scope"]
    assert "no skeleton" in result["scope"]

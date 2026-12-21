"""Independent negative controls for scene-clearance candidates.

Usage: python tools/scene-clearance-counterexamples.py PATH/TO/opencinema
Exit 1 if a counterexample is falsely labeled separated. No private inputs.
The candidate must have its normal Python dependencies available.
"""
import json
import sys
from pathlib import Path

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: scene-clearance-counterexamples.py PATH/TO/opencinema")
    sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
    from backend.opencinema.gait import keys_sha256
    from backend.opencinema.scene_clearance import evaluate_scene_clearance

    def make_payload(keys):
        return {
            "schema_version": "opencinema/gait-reference/1",
            "source_take_sha256": "0" * 64, "units": "meters",
            "world_transform": "y-up-z-forward-right-handed/identity",
            "envelope_convention": "interval-union-conservative: test",
            "playback_convention": "piecewise-linear",
            "skeletal_playback": "unsupported-software-3d",
            "doorway_guard": {"width_m": 0.88, "height_m": 2.1,
                              "exposure_z_m": 0.067, "guard_mm": 17},
            "reference_clearance": {"min_side_mm": 10.0, "side_at_s": 0.5,
                                    "min_headroom_mm": 20.0, "headroom_at_s": 0.5},
            "duration_s": 1.0, "key_count": len(keys),
            "keys": keys, "keys_sha256": keys_sha256(keys),
        }

    keys = [
        {"t": 0., "pos": [0., 0., -.5], "bbox": [-.2, 0., -.7, .2, 1.8, -.3]},
        {"t": 1., "pos": [0., 0., .5], "bbox": [-.2, 0., .3, .2, 1.8, .7]},
    ]
    center = {"id": "center", "geometry": "box", "position": [0., 0., 0.],
              "scale": [.125, .125, .125]}
    touch_keys = [{**k, "bbox": [-.25, 0., -1., .25, 1.5, 1.]} for k in keys]
    touch = {"id": "touch", "geometry": "box", "position": [.375, .5, 0.],
             "scale": [.25, .25, .25]}

    reports = []
    for name, candidate_keys, obj in (("inter-key anchor crossing", keys, center),
                                      ("exact AABB contact", touch_keys, touch)):
        project = {"scenes": [{"id": "s", "duration": 1.}], "objects": [obj]}
        try:
            result = evaluate_scene_clearance(json.dumps(make_payload(candidate_keys)),
                                              project, "s")
        except ValueError as exc:
            reports.append({"control": name, "passed": True,
                            "outcome": "invalid payload rejected", "detail": str(exc)})
            continue
        objects = result.get("objects", [])
        passes = (not any(o.get("class") == "separated" for o in objects)
                  and (result.get("status") == "abstained"
                       or any(o.get("object_id") == obj["id"]
                              and o.get("class") in ("envelope-overlap", "undetermined",
                                                    "undetermined-nonconservative-coverage")
                              for o in objects)
                       or any(a.get("object_id") == obj["id"] and a.get("reason")
                              for a in result.get("abstentions", []))))
        reports.append({"control": name, "passed": passes, "result": result})
    print(json.dumps(reports, indent=2))
    return 0 if all(r["passed"] for r in reports) else 1

if __name__ == "__main__":
    raise SystemExit(main())

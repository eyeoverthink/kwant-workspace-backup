# Pi clearance renderer 19 — regression hardening

Base: `66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e` (PiConvergence18); original lane: `38e3ffb97496b465cd8e7bbe2fb95f7427ebd543`. Preserve both Devin integrations and the sealed graduation workflow.

Independent replay passed the delivered Atlas 32/32 and clearance 18/18 tests. A new renderer-state control exposed a false positive: with the exact approved gait reference, a 0.5-second scene, one box marked `dynamic=false` and a 0.1 m bob amplitude, the original candidate reported 10.0 mm separation. At `t=0.3 s`, native simulation puts the box at `y=0.04 m`; its enclosure intersects the recorded gait envelope (signed AABB gap -90 mm). This is overlap of bounding records, not a collision determination.

The correction abstains for explicit or implicit bobbing and duplicate/missing object IDs; supported nonmoving objects use the native simulation's rounded transform. The evaluator also requires an exact registry match before a caller's `trusted=True` can lift an unproven record. The render boundary still requires a validated reference binding. The full-span loop-closure interval stays undetermined.

Five regression controls cover bobbing, underwater defaults (including a nonbobbing positive control), renderer rounding to face-touch, duplicate object IDs, and false trust escalation. The original two trust-grade positive tests now use the authentic reference, never a synthetic fixture declared trusted.

Reproduction: from `opencinema`, with the project's normal Python dependencies and FFmpeg available, run `python -m pytest -q tests/test_scene_clearance.py tests/test_convergence_safeguards.py tests/test_atlas_adversarial.py tests/test_gait_tracks.py tests/test_director_graduation.py tests/test_graduation_replay.py`. This offline run passed 113 tests. No live Apex delivery or graduation examination ran. No claim of skeletal playback, continuous physical separation, collision detection, human acceptance, or general localized tamper detection.

The next review is scoped to this renderer-state correction; it does not change the previously sealed brief or the student/examiner separation.

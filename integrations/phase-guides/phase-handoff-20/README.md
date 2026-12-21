# Integration 20 — Illustrated, scoped convergence

**Status:** published technical integration; independent release and student acceptance pending.  
**Source:** [Exact integrated commit `1454dd3`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1454dd37b20677ec8b9224a430785b4a0c45f111) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/1454dd37b20677ec8b9224a430785b4a0c45f111/integrations/phase-guides/phase-handoff-20/README.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/1454dd37b20677ec8b9224a430785b4a0c45f111/integrations/PiPhaseHandoff20-evidence.json)

**Original delivery pins:** Base [Integration 19 `084450d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/084450d9da1d7bec7168de5f0fa17e1a172252a2), exact reviewed [atlas `bf412d6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bf412d6e615367aed0a53f02ad4d2df4bf13eabf), [gait `3663cef`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/3663cefea66bc0c92b2501a297e1720532d3b08f) and [illustrated guide source `b7d1080`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/b7d1080dc1d8ad03b6008e67021b10731ed7037a). See the [combined evidence](../../PiPhaseHandoff20-evidence.json).

![Two separated evidence lanes: exact 8 by 8 pixel windows and loop-frame sampling; neither promotes the sealed graduation.](additions.svg)

*Explanatory visualization. The noise and attack counts refer to the lane's synthetic calibration, and the sampling numbers refer to the permitted reference take. This is not a screenshot or a new physical measurement.*

## Before this phase

The two optional diagnostics and phase guides were delivered on separate candidate branches; neither had been integrated into the corrected native renderer-state base.

## What changed

| Prior limitation | New implementation | Scope |
| --- | --- | --- |
| Mean frame errors can dilute dense local modifications | Optional `localized_replay.py` compares every decoded frame to the same renderer with exact all-offset 8×8 window counts | Synthetic 720p calibration; not imported by the sealed exam, not renderer-independent |
| Last reference interval contains a discontinuity-like return | `gait_loop.py` reports encoding, extraction evidence and rational frame sampling separately | Cut-consistent evidence only; no swept clearance or production intent verdict |
| Gait branch predates the native renderer-state correction | Only the additive diagnostic block is integrated into the corrected evaluator | Existing trust pin, bobbing refusal, rounded transforms, and duplicate-ID checks remain active |
| Published phase notes were spread over separate files | One indexed phase guide directory, local accessible SVGs, reproduction commands and structural handoff gate | A documentation pass is not test, reviewer, or live-delivery evidence |

The Atlas module thresholds mean absolute RGB error at 45 and refuses where an 8×8 window contains at least 12 changed pixels. The test fixture measured clean worst count 5 and full-strength 4×4 detection count 16; lower-contrast or diffuse changes can pass. The module is optional and does not change graduation scoring. The gait report describes the exact interval from 9.983334 to 10 s: no strictly inside frame at 24/25/30/50/60 fps, one at 120 fps. It does not warrant interpreting a high-rate sample or an unsampled interval as a physical performance or collision check.

## Evidence at this pin

- Combined focused Python replay: **166 passed**, zero failures. This includes both new lanes, the atlas adversarial checks, graduation and frame replay, native render revision, root gait, Cypher and expression regression checks.
- The additive gait merge retained Integration 19's corrected renderer-state logic rather than replacing it with the earlier branch version.
- The 29 fetched candidate, base-delta and documentation files matched their GitHub Git blob hashes before integration edits. The source examination files and permitted reference remain unchanged.
- Phase-guide validation is an offline structural check for indexed documentation, not proof of Git remote publication or evidence authenticity. The canonical release manifest is refreshed after all additions.

## Reproduce and verify

Use the existing project's Python requirements and FFmpeg/ffprobe. From `opencinema`:

```powershell
python -m pytest -q tests/test_graduation_localized.py tests/test_gait_loop.py tests/test_scene_clearance.py tests/test_graduation_replay.py tests/test_director_graduation.py tests/test_render_project_revision.py tests/test_atlas_adversarial.py tests/test_convergence_safeguards.py tests/test_gait_tracks.py tests/test_gait_portable.py tests/test_cypher_import.py tests/test_expression_tracks.py
```

From repository root:

```powershell
python tools/verify-phase-guides.py
python tools/test-phase-guides.py
python tools/verify-migration.py
```

Use a new writable pytest `--basetemp` when the default Windows temp directory is owned by another user. Never use the private sealed exam directory as test scratch space.

## What this does not prove

No actual Pi student cut, independent examiner score, real-phone readability, live Apex byte-readback, skeletal performance, continuous physical clearance or revenue is established by these tests. No private exam material was opened or included. The newer optional evidence does not modify the original examination protocol/pin.

## Review next

- Devin A: keep future localized-verifier results separate from the frozen student score; challenge codec/resolution and low-density limits before any new exam uses the optional tool.
- Devin B: challenge the additive loop evidence at the current renderer-state boundary; maintain `Undetermined` on unproven continuous coverage.
- GPT-5283: deliver the actual blinded student run under its existing assignment, push only the public participant tooling and sanitized evidence.
- Fourth Wall: independent exam and exact live Apex readback. Chill-B: full first-cut viewing on a real phone. Harmonicus: verify Git delivery and index every phase.

[Return to the phase index](../README.md)

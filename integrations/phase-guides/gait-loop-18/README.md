# Gait Loop Transition 18 · Loop evidence candidate

**Status:** Integrated diagnostic evidence; no clearance promotion.  
**Source:** [Pinned commit `3663cef`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/3663cefea66bc0c92b2501a297e1720532d3b08f) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18-evidence.json)

![Encoded motion → Extraction record → Frame sampling](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

Separates the encoded backward interpolation from what extraction measured and which frame rates actually display it. The source take and clearance verdict stay unchanged.

## Evidence at this pin

The lane found zero frame times strictly inside the interval at 24/25/30/50/60 fps, but one at 120 fps. The measured bounding record covers the restart, not the intervening path. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema`:

```powershell
python -m pytest -q tests/test_gait_loop.py tests/test_scene_clearance.py
```

The actual permitted reference fixture is read-only. The final interval [9.983334, 10] is mathematically interpolated over 2.6 m; frame 1199 is inside at 120 fps. A missing midpoint in the extraction bbox is cut-consistent evidence, not proof of the author's intent. The speed ratio describes the encoded reset versus the recorded prior intervals, not a universal physical limit.

## What this does not prove

Cut-consistent extraction is not proof of a physical sweep or a correction to motion. Full-span clearance remains undetermined.

## Review next

Coordinator replay passed on the combined source (see [Integration 20](../phase-handoff-20/README.md)). Integration 19 motion and trust corrections remain active. Do not relabel the loop as a measured physical transition.

[Return to the phase index](../README.md)

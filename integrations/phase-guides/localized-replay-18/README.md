# Atlas Graduation Replay 18 · Localized replay candidate

**Status:** Integrated optional synthetic-calibration module; not connected to the sealed exam.  
**Source:** [Pinned commit `bf412d6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bf412d6e615367aed0a53f02ad4d2df4bf13eabf) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18-evidence.json)

![Decode frames → Check every window → Scoped result](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

Adds a separately versioned verifier for dense local pixel differences using a window tested at every offset. The sealed controller does not import it.

## Evidence at this pin

The lane reports 12/12 synthetic checks, including clean/re-encode controls and the measured dense 4×4 floor at native 720p. A broader lane run reported 220 passed, four skipped and one deselected. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema` with native FFmpeg/libx264, Pillow and NumPy installed:

```powershell
python -m pytest -q tests/test_graduation_localized.py
```

Synthetic inputs only. Each decoded RGB frame is compared to a same-renderer expectation using mean absolute channel error greater than 45, every 8×8 window, refusal at 12 or more pixels; the 720p fixture recorded max clean count 5 and a 4×4 dense control count 16. Frame cadence and actual codec verification belong to the caller. Do not apply these thresholds automatically to other resolutions, codecs, or the existing exam.

## What this does not prove

Measured fixture and codec scope only. Small or low-contrast edits can remain below threshold. Same renderer, no independent perception or graduation credit.

## Review next

Reproduce the pinned candidate’s adversarial battery before considering it for a future, newly sealed assessment.

[Return to the phase index](../README.md)

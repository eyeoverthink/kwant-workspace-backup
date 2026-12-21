# AtlasMultisceneCalibration19 - reproducible multi-scene synthetic calibration for the localized replay verifier

The localized replay verifier (schema `opencinema/graduation-localized-replay/1`, integrated in Convergence 20) was calibrated on single-scene fixtures. Examination content is not single-scene: productions are three-shot compositions with hard cuts and camera motion. This phase makes the more representative calibration a committed, reproducible harness rather than a lane-side measurement - synthetic fixtures only, no examination material, no graduation meaning.

## What changed

- `opencinema/pilot/graduation/multiscene_calibration.py` - a CLI harness that builds a deterministic three-scene synthetic fixture (hard cuts at frames 25 and 50, static/pan/dolly camera motion), renders it through the native pipeline, decodes every frame and measures exact dense-window noise per frame. The windowed statistic is imported from `localized_replay`, deliberately not duplicated, so the calibration always measures what the verifier enforces.
- `opencinema/tests/test_multiscene_calibration.py` - reproduction tests asserting margins rather than exact values, since noise behavior may drift across FFmpeg/libx264 versions: worst dense-window count stays below the verifier budget with at least 1.5x margin, zero-density frames dominate, and cut-adjacent frames carry no dense noise in this fixture class.

## Measured result at native 720p

75 frames across three scenes with hard cuts and camera motion: worst dense-window count 5 against the verifier budget of 12 (2.4x margin), 74 of 75 frames exactly zero dense noise, the entire tail isolated to the initial keyframe, and no dense noise measured at any frame within two of either cut boundary. The single-scene calibration conclusion survives the representative composition.

## Honest limitations

Scenes share subject arrangement, so inter-frame prediction is easy; violent content variation, lighting changes and fast occlusion are unmeasured. Native libx264 pipeline only. The harness measures the verifier's noise environment - it certifies nothing, grades nothing, and is not examination material.

## Reproduce

From `opencinema` with native FFmpeg/libx264, Pillow and NumPy installed:

```powershell
python -m pytest -q tests/test_multiscene_calibration.py
python pilot/graduation/multiscene_calibration.py --out report.json
```

No live services, customer records, examination materials or sealed artifacts involved. No spend. The sealed examination, its controller, packet, rubric and attempts are unchanged.

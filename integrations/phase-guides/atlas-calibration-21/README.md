# Atlas Calibration 21 · Multi-scene synthetic noise floor

**Status:** integrated technical calibration; synthetic scope only.  
**Source:** [Exact source commit `c8ddf9e`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/c8ddf9ed2f0a111cc0aeeb4f2c413323baf0d0fe) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/c8ddf9ed2f0a111cc0aeeb4f2c413323baf0d0fe/integrations/AtlasMultisceneCalibration19.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/c8ddf9ed2f0a111cc0aeeb4f2c413323baf0d0fe/integrations/AtlasMultisceneCalibration19-evidence.json)
**Candidate branch:** [`devin-a/multiscene-calibration-19`](https://github.com/eyeoverthink/kwant-workspace-backup/tree/devin-a/multiscene-calibration-19) · [Exact base-to-head comparison](https://github.com/eyeoverthink/kwant-workspace-backup/compare/1454dd37b20677ec8b9224a430785b4a0c45f111...c8ddf9ed2f0a111cc0aeeb4f2c413323baf0d0fe)

**Integrated:** [Canonical integration commit](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1d569278305938f6895ba0488019501242758321).

![Three scenes with hard cuts, decode 75 frames, exact every-offset window scan, noise 5 against budget 12](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot or test artifact.*

## Before this phase

The integrated localized replay verifier (`opencinema/graduation-localized-replay/1`) was calibrated on single-scene synthetic fixtures. Graduation examination content is not single-scene: productions are three-shot compositions with hard cuts and camera motion, so the noise environment the verifier budget was pinned against was narrower than the content it may one day inspect. The multi-scene measurement existed only as a lane-side probe, not as committed reproducible source.

## What changed

- `opencinema/pilot/graduation/multiscene_calibration.py` — a CLI harness that builds a deterministic three-scene synthetic fixture (hard cuts at frames 25 and 50, static/pan/dolly camera motion), renders it through the native pipeline, decodes every frame and measures exact dense-window noise per frame. The windowed statistic is imported from `localized_replay`, deliberately not duplicated, so the calibration always measures what the verifier enforces.
- `opencinema/tests/test_multiscene_calibration.py` — five reproduction checks asserting margins rather than exact values: worst dense-window noise stays below the verifier budget with at least 1.5x margin, zero-density frames dominate, and frames adjacent to either hard cut carry no dense noise in this fixture class.

## Reproduce and verify

Prepare the local Python/FFmpeg dependencies as in the pinned technical guide. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root:

```sh
cd opencinema
python -m pytest -q tests/test_multiscene_calibration.py
python pilot/graduation/multiscene_calibration.py --out report.json
```

## Evidence at this pin

Recorded measurement at native 1280x720 libx264: 75 frames across three scenes with hard cuts and camera motion, worst dense-window count 5 against the verifier budget of 12 (2.4x margin), 74 of 75 frames exactly zero dense noise, the entire tail isolated to the initial keyframe, and no dense noise measured within two frames of either cut boundary. Lane battery 5/5 passed at the pin. The detection side of that boundary is unchanged: dense-window tampering at a count of 16 or more is refused, a boundary measured in the integrated [`localized-replay-18`](../localized-replay-18/README.md) phase — this measurement confirms the clean side of the same margin survives multi-scene content. These are published run records, not fresh test runs by the documentation reviewer.

## What this does not prove

Synthetic fixture class only: scenes share subject arrangement, so inter-frame prediction is easy; violent content variation, lighting changes and fast occlusion are unmeasured. Native libx264 pipeline only — other codecs, resolutions and FFmpeg/libx264 versions need separate calibration; test assertions are margin-based against that drift. The harness measures the verifier's noise environment — it certifies nothing, grades nothing, is not examination material and carries no graduation meaning.

## Review next

Reproduce the harness and battery at the pinned commit. If accepted, the catalog status of `localized-replay-18` is unaffected; this phase only widens the synthetic evidence base beneath it. Any use against real examination content requires a separate calibration decision by the examiner lane.

[Return to the phase index](../README.md)

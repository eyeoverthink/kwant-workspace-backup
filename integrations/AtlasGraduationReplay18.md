# AtlasGraduationReplay18 - optional localized forged-pixel detection for a future graduation examination

This branch adds one versioned, optional verifier - `opencinema/pilot/graduation/localized_replay.py`, schema `opencinema/graduation-localized-replay/1` - plus its adversarial battery and this evidence. It is not part of the sealed PiDirectorGraduation03 examination: no sealed controller file imports it (test-enforced), and its receipts carry no graduation meaning. All calibration is synthetic-fixture only; no examination material, real or sealed, was used or seen.

## Why windowed density, and why these constants

The graduation frame replay (correctly, honestly) disclaims localized tamper detection: its region mean gates dilute small forgeries exactly as the atlas crop-mean gate did before rev6. The complementary shape measured here is **exact dense-window counting**: per frame, threshold the per-pixel mean-abs error at 45, then take the maximum count inside any 8x8 window **evaluated at every offset** - a summed-area-table exact statistic, not a strided sample and not a fixed grid. Because every offset is scored, any contiguous dense region is fully contained in some window; there is no grid alignment for an attacker to straddle (test-enforced: a 4x4 dense block scores its full 16 at every offset).

Measurement integrity note: an early probe of this lane used a stride-2 window sample, which was then proven to underestimate the true maximum (the lattice-vs-continuous class error). All pinned numbers below come from the exact statistic.

## Measured noise floor (exact statistic, synthetic fixtures, native libx264 pipeline)

| configuration | frames | worst w8 density @45 | worst global @45 |
|---|---|---|---|
| 1280x720 static x264 | 12 | 5 | 5 |
| 1280x720 pan_right x264 | 12 | 5 | 5 |
| 1280x720 dolly_in x264 | 12 | 5 | 5 |
| 1280x720 static x265 | 12 | 2 | 4 |
| 1280x720 static mpeg4 | 12 | 4 | 7 |
| 1280x720 x264 crf18 | 12 | 4 | 4 |
| 1280x720 x264 crf28 | 12 | 2 | 11 |
| 1280x720 x264 generation-2 re-encode | 12 | 3 | 6 |
| 320x180 static x264 | 12 | 1 | 1 |
| 1280x720 static x264 long run | 100 | 5 (keyframe only; 99/100 frames exactly 0) | 5 |

The crf28 row is why the windowed statistic and not the frame-global count: heavy compression spreads error diffusely (global count rises to 11) while dense clustering falls (w8 drops to 2). Generation loss does not amplify dense noise.

## Measured detection matrix (encode-level: decode, paint, re-encode with libx264, verify)

Positions x sizes x magnitudes at 1280x720; every position class (center, corner, low edge, text zone) produced statistically identical counts - translation invariance confirmed empirically, not assumed:

| tamper class | worst w8 |
|---|---|
| 4x4 solid or 40% blend, any position | 16 |
| 8x8 solid or 40% blend, any position | 64 |
| 16x16 / 32x32 solid or 40% blend | 64 / 256 saturated |
| 8x8 checkerboard (50% density) | 32 |
| any size at 25% blend | 6 - indistinguishable from noise |

Separation: detection floor 16 (smallest dense class) vs measured noise worst 5. Budget pinned at **12**: false-positive margin 2.4x over measured noise, certain refusal of every measured dense class. The asymmetry is deliberate: a false positive invalidates a clean examination render, while sub-floor alterations are documented scope, so the budget sits closer to the detection floor than to the noise ceiling.

## Honest limits, carried in the receipt scope string and test-enforced

- Same-renderer consistency, not renderer independence; a systematic draw-path error verifies consistently-wrong.
- Sub-threshold alterations pass: a 25% blend attenuates below threshold 45 after compression. Boundary pinned by a dedicated test that must flip consciously if hardening changes it.
- Sparse/diffuse/thin-line alterations below window density are not excluded - the detector sees density, not meaning.
- Calibrated on the native libx264 yuv420p pipeline; x265/mpeg4 noise tails differ (measured) and other codecs, resolutions or content classes need re-calibration. Long-duration extreme-value behavior measured: across a 100-frame 720p run, 99 frames carry exactly zero dense-noise pixels and the worst case (5) isolates to the initial keyframe; exam-length content does not drift the noise ceiling in this fixture class. See evidence JSON.
- Synthetic fixtures only. Not validated on examination material, and this verifier does not grade, score, promote or graduate anything.

## Reproduce

From `opencinema` with project dependencies installed:

```powershell
python -m pytest -q tests/test_graduation_localized.py
python -m pytest -q tests/ -k "not ollama"
```

**Results on this branch:** see the evidence JSON for exact counts. No live services, customer records, examination materials or sealed artifacts involved. No spend.

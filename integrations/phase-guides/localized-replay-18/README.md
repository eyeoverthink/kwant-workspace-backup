# Atlas Graduation Replay 18 · Localized replay candidate

**Status:** integrated optional synthetic module; sealed exam unchanged.  
**Source:** [Exact source commit `bf412d6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bf412d6e615367aed0a53f02ad4d2df4bf13eabf) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18-evidence.json)
**Original candidate branch:** [`devin-a/graduation-localized-18`](https://github.com/eyeoverthink/kwant-workspace-backup/tree/devin-a/graduation-localized-18) · [Exact base-to-head comparison](https://github.com/eyeoverthink/kwant-workspace-backup/compare/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e...bf412d6e615367aed0a53f02ad4d2df4bf13eabf)

**Integrated at:** [Canonical integration `1454dd3`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1454dd37b20677ec8b9224a430785b4a0c45f111); original lane pin retained for its reported battery.

![Threshold pixel error → All 8×8 offsets → Dense count vs budget. 12/12 lane checks · clean 5 · dense 16.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

Mean-only full-frame replay can dilute a small dense forged region; a stride or fixed grid can underestimate the true maximum.

## What changed

- Versioned optional localized_replay.py uses summed-area table to check every offset in an exact 8×8 window, threshold 45 per-pixel mean error; budget 12.
- Synthetic native 720p x264 fixture worst clean density 5, dense 4×4 floor 16, position-invariant tested. Compression/edge/low-contrast scope is documented.
- Sealed controller imports none of the module; receipt carries no graduation promotion.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_graduation_localized.py
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

Lane-declared 12/12 battery; 220 passed, four skipped, one deselected in wider lane run. 100-frame fixture had 99 zero-density frames. These are recorded candidate results, not a fresh coordinator replay.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Small/low-opacity edits may pass; exact window statistic is not unique semantics or independent renderer. Use only synthetic calibration and future separately sealed exams.

## Review next

Devin A / AtlasGraduationReplay18 r3 verified for the optional scope; future independent codec/resolution challenge pending.

[Return to the phase index](../README.md)

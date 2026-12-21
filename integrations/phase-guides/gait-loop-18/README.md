# Gait Loop Transition 18 · Loop evidence candidate

**Status:** integrated diagnostic evidence; continuous clearance undetermined.  
**Source:** [Exact source commit `3663cef`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/3663cefea66bc0c92b2501a297e1720532d3b08f) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18-evidence.json)
**Original candidate branch:** [`devin-b/gait-loop-18`](https://github.com/eyeoverthink/kwant-workspace-backup/tree/devin-b/gait-loop-18) · [Exact base-to-head comparison](https://github.com/eyeoverthink/kwant-workspace-backup/compare/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e...3663cefea66bc0c92b2501a297e1720532d3b08f)

**Integrated at:** [Canonical integration `1454dd3`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1454dd37b20677ec8b9224a430785b4a0c45f111); original lane pin retained for its reported battery.

![Encoded interpolation → Extraction cut evidence → Exact FPS sampling. 0 interior standard-rate frames · 1 at 120 fps.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

A loop restart key encoded a 2.6 m backward sweep over approximately 16.7 ms; the extraction envelope never contained its midpoint, making full-span clearance undetermined.

## What changed

- Typed optional transition contract separates mathematical medium truth, extraction consistency with a cut, and exact rational frame sampling.
- 24/25/30/50/60 fps contain no interior frame; at 120 fps one interior frame displays the artifact. Implied 156 m/s vs 0.73 m/s performed maximum.
- Slow performed exact return is classified as ambiguous rather than cut-consistent; source payload and full-span undetermined composition unchanged.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_gait_loop.py
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

Lane reported 219 passes, four skipped. Tested structural/semantic negative controls; the result does not change the original scene-clearance verdict.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Classification is evidence, not proof of original creative intent, continuous motion, collision, or a rendered-motion correction. Loop closure stays undetermined.

## Review next

Devin B / GaitLoopTransition18 r3 verified for evidence-only scope; renderer-state independent challenge remains separate.

[Return to the phase index](../README.md)

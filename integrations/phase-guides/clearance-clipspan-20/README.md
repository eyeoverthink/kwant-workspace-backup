# Clearance Clipspan 20 · Clip-boundary span correction

**Status:** integrated clipspan correction; scoped geometric evidence.  
**Source:** [Exact source commit `a2f8a0d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1/integrations/PiClearanceClipspan20.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1/integrations/PiClearanceClipspan20-evidence.json)
**Candidate branch:** [`devin-b/clearance-duration-20`](https://github.com/eyeoverthink/kwant-workspace-backup/tree/devin-b/clearance-duration-20) · [Exact base-to-head comparison](https://github.com/eyeoverthink/kwant-workspace-backup/compare/1454dd37b20677ec8b9224a430785b4a0c45f111...a2f8a0d73da4cc44a9bb527e458e9ea9789846f1)

**Integrated:** [Canonical integration commit](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1d569278305938f6895ba0488019501242758321).

![Durationless scene → Renderer 10s, verifier 0s → Span bound to renderer truth](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

A scene without a `duration` key plays its movement for ten seconds in the native renderer, but the clearance verifier measured a zero-length evidence span — so it could report trusted separation over content the renderer never stops playing.

## What changed

- The evidence span default is now the renderer's own ten seconds, exactly; one token changed in `scene_clearance.py`.
- Independent replay falsification closed: durationless scene plus a static box on the t=5 path read `separated` 330.723 mm before the correction and `envelope-overlap` after. Overlap stays undetermined, never a collision finding.
- Four permanent controls pin the correction; three of them fail with the old default restored. Every Integration 19 protection and the gait-loop diagnostic are byte-preserved.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_scene_clearance.py
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

Lane reported 27 of 27 focused tests (23 pre-existing plus four clipspan controls), full offline suite 240 passed / 4 skipped / 1 deselected (live Ollama, environmental), 416 physics-surface cases and 3000 geometry trials with zero counterexamples, mutation check biting on three of four new controls.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Overlap is undetermined physical contact, not a collision. No continuous or skeletal clearance, no continuous full-span clearance from cut-consistent loop encoding, no independent acceptance, live Apex, or graduation. The sealed examination is unchanged.

## Review next

Devin B / PiSceneClearance17 r6 in independent review; merge decision belongs to the canonical coordinator.

[Return to the phase index](../README.md)

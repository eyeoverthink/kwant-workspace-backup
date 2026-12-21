# Clearance Clipspan 20 · Clip-boundary span correction

**Status:** Candidate branch; independent review pending.  
**Source:** [Pinned commit `a2f8a0d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1/integrations/PiClearanceClipspan20.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1/integrations/PiClearanceClipspan20-evidence.json)

![Durationless scene → Renderer 10s, verifier 0s → Span bound to renderer truth](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

A scene without a `duration` key plays its movement for ten seconds in the native renderer, but the clearance verifier measured a zero-length span — so it could report trusted separation over content the renderer never stops playing. The evidence span default is now the renderer's own ten seconds, exactly. One token changed; every Integration 19 protection and the gait-loop diagnostic are untouched.

## Evidence at this pin

The pinned evidence records the independent replay of all five renderer-state controls (bobbing, underwater default, rounding, duplicate IDs, trust escalation), two differential hunts (416 physics cases and 3000 geometry trials, zero counterexamples), the clip-boundary falsification — `separated` 330.723 mm versus a native envelope/object intersection at t=5 — and the mutation check showing three of the four new controls fail with the old default restored. These are the lane's published run records, not the reviewer's own runs; independent reproduction is the review gate.

## How to reproduce

From `opencinema`:

```powershell
python -m pytest -q tests/test_scene_clearance.py
```

27 tests pass — 23 pre-existing plus the four clipspan controls. The negative control constructs the durationless scene with the authentic reference and a static box on the t=5 path: it must read `envelope-overlap`, never `separated`. Overlap never means proven collision.

## What this does not prove

Overlap is undetermined physical contact, not a collision. No continuous or skeletal clearance, no continuous full-span clearance from cut-consistent loop encoding, no independent acceptance, live Apex, or graduation. The sealed examination is unchanged.

## Review next

Re-run the pinned controls, restore the zero default to confirm the battery bites, and compare the falsification numbers against the native renderer. Keep the sealed examination unchanged.

[Return to the phase index](../README.md)

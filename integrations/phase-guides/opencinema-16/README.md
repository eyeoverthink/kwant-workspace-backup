# OpenCinema 16 · Atlas and root-motion convergence

**Status:** published candidate; historical.  
**Source:** [Exact source commit `d402c87`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/d402c871f99e8ed8294b2a87f995f04505272b6b) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/d402c871f99e8ed8294b2a87f995f04505272b6b/integrations/OpenCinema16.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/d402c871f99e8ed8294b2a87f995f04505272b6b/integrations/OpenCinema16-evidence.json)

![Complete reference frames → Trusted gait registry → Honest native receipt. 92 reference frames · 493 total exact PTS.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

Two delivered adapters could accept shortened atlas evidence or overstate clearance when source metadata changed; sampled and continuous measurements were mixed.

## What changed

- Atlas requires complete reference frame coverage, exact rational timestamps, visibility and bounded native pixel comparisons.
- Gait registry matches approved reference and separates sampled clearance from conservative fixed-take side bound.
- Native inspector identifies root-motion-only playback and unverified current-scene clearance; unsupported browser/Blender movement exports refuse.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_atlas_adversarial.py tests/test_gait_tracks.py tests/test_gait_portable.py tests/test_cypher_import.py tests/test_commercial_production.py tests/test_apex_handoff.py
node --test tests/commercial_voice.test.mjs
node --no-warnings --test tests/convergence_gate.test.cjs
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

The 17-cue Flow rehearsal passed 92/92 reference-frame pixel checks; 493 total timestamps were exact. Original 401-frame commercial reproduced byte-identically. The historical guard is 17 mm; sampled side 42.602 mm, fixed-take continuous side lower bound 39.663073 mm.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Single reference scene bounded pixel consistency, not original actor identity or all-cell discrimination. No new scene physical clearance, continuous headroom, skeleton, force simulation or live Apex.

## Review next

Devin A/B and coordinator; see 16.1 and 16.2 follow-ups.

[Return to the phase index](../README.md)

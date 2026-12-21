# OpenCinema 16.1 · Reproducible reference evidence

**Status:** published candidate; historical.  
**Source:** [Exact source commit `70649c6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/70649c6dc527e98b8946fb664094be489e730d58) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/70649c6dc527e98b8946fb664094be489e730d58/integrations/OpenCinema16-1.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/70649c6dc527e98b8946fb664094be489e730d58/integrations/OpenCinema16-1-evidence.json)

![889-key public fixture → Hash-bound native replay → Local Apex preflight. 132 Python passed · 1 skipped · 18 Node.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

The approved movement fixture was not public, and a locally supplied receipt could not by itself establish full native reference replay.

## What changed

- Owner-approved 889-key derived gait fixture is packaged; original GLB remains excluded.
- Native Flow report binds movie, project and truth by SHA-256; local Apex preparation independently replays reference pixels/timing instead of trusting receipt claims.
- Path sandbox checks foreign-platform/traversal paths; co-play tests root motion and expressions while preserving preview limitations.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
node --no-warnings --test tests/convergence_gate.test.cjs tests/commercial_voice.test.mjs
python pilot/tools/integrate_cypher.py ../deliverables/pi-director/commercial-r3.json ../flow/original/flipbook_project_bundle.json --out exports/pi-cypher-16-1-new --render
python pilot/tools/apex_handoff.py exports/pi-cypher-16-1-new/integration-report.json
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

Recorded 132 Python passes, one skip and 18 Node passes. 17 cues, 493 timestamps and 92 reference pixels verified; tampered evidence refused, local replay passed. Fixed-take values remain scoped to the original take.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Source extraction is not skeletal simulation. Native replay checks bounded consistency, not independent vision. Live Apex, Ollama, live federation and independent acceptance remained pending; no network sends.

## Review next

Coordinator and both Devin reference reviewers; continue with 16.2 provenance.

[Return to the phase index](../README.md)

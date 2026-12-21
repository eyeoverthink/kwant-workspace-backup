# OpenCinema 13–14 · Native Cypher and convergence

**Status:** published technical integration; historical.  
**Source:** [Exact source commit `b01e94b`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/b01e94b34ba33536d2083580e4015f227277e87d) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/b01e94b34ba33536d2083580e4015f227277e87d/integrations/OpenCinema13-14.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/b01e94b34ba33536d2083580e4015f227277e87d/integrations/OpenCinema13-14.md)

![Validated Flow bundle → Native scene + MCP → Read-only delivery checks. 31 Python · 14 Node · 383 manifest files.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

Imported character, commercial and Flow assets existed in a consolidated workspace, but the native Flow-to-scene integration and convergence gate originated in separate source deltas.

## What changed

- Validated native Flow Cypher JSON import preserves authored cue boundaries and atlas identity metadata.
- Native MCP import, editable timelines and frame-level render evidence.
- Apex adapter starts with dry-run validation; convergence gate reads exact candidate revisions and file hashes.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
python tools/verify-migration.py
cd opencinema
python -m pytest -q tests/test_expression_tracks.py tests/test_cypher_import.py tests/test_apex_handoff.py
node --no-warnings --test tests/convergence_gate.test.cjs
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

The pinned report records 31 integration tests, 14 convergence tests, production frontend typecheck/build and 383 verified imported files. 17 cues and 16 cells were checked.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Live Apex intake/readback, independent production review, corrected gait, physical dynamics, multichannel education and customer graduation were pending at this pin.

## Review next

Integration coordinator and independent examiner; refer to later 16.x and graduation phases.

[Return to the phase index](../README.md)

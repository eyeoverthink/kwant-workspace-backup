# Pi Commercial Studio 15 · Native reproducible factory

**Status:** published technical control; historical.  
**Source:** [Exact source commit `76379fd`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/76379fdb01ac185caea5a08deb492eba910281d3) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/76379fdb01ac185caea5a08deb492eba910281d3/opencinema/pilot/COMMERCIAL15.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/76379fdb01ac185caea5a08deb492eba910281d3/integrations/PiCommercial15-evidence.json)

![Approved brief + WAV → Native MP4 + SRT → Exam + recipe + preflight. 401 frames · 16.04 s · 8/8 checks.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

The original Juniper & Rail pilot was an archived edited project and commercial; a reusable source pipeline was needed to reproduce it.

## What changed

- The production runner rebuilds the exact recorded dialogue into editable OpenCinema project, acoustic mouth cues and MP4/SRT.
- Produces per-frame truth, eight automated checks, a separated six-exercise training set, simulated account records and reusable recipe.
- Local Apex preflight checks exact artifact hashes and timestamps; send is explicitly opt-in and retrieval must match bytes.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_commercial_production.py tests/test_apex_handoff.py tests/test_cypher_import.py
node --test tests/commercial_voice.test.mjs
python pilot/tools/run_commercial.py --out exports/pi-commercial-15-new --recorded-project ../deliverables/pi-director/commercial-r3.json --history ../deliverables/pi-director
python pilot/tools/apex_handoff.py exports/pi-commercial-15-new/production-receipt.json --commercial
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

The archived commercial and two fresh native rebuilds matched byte-for-byte; exact 401 frame timestamps, 16.04 s, 8/8 automatic checks, 72 simulated credits and zero sales. Previous authorized recordings were reanalyzed.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Coffee recipe at this pin; cue estimation is not phoneme recognition. No new voice synthesis, general creative autonomy, live intake or sales claimed.

## Review next

Commercial production lane; later Production 002 expands product geometry.

[Return to the phase index](../README.md)

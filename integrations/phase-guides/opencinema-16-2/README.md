# OpenCinema 16.2 · Exact recipe and payload provenance

**Status:** published candidate; historical.  
**Source:** [Exact source commit `ea63ad0`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/ea63ad07e5078319a562c4a6aa9a59698f19cc92) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/ea63ad07e5078319a562c4a6aa9a59698f19cc92/integrations/OpenCinema16-2.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/ea63ad07e5078319a562c4a6aa9a59698f19cc92/integrations/OpenCinema16-2-evidence.json)

![Exact recipe bytes → Whole gait record pin → Scoped provenance label. 98 Python · 18 Node · 19 gait challenges.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

A coherently re-signed valid recipe, or changed descriptive gait metadata, could previously appear to inherit a trusted label.

## What changed

- Trusted recipe identity derives only from the pinned public bundle bytes; ordinary valid editable imports remain unpinned.
- Complete canonical gait JSON record is pinned beyond keys; duplicate/unknown fields and altered descriptive claims fail.
- Receipt and native UI distinguish reviewed recipe identity from general import; previous unbound receipt must be regenerated.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_apex_handoff.py tests/test_atlas_adversarial.py tests/test_commercial_production.py tests/test_convergence_safeguards.py tests/test_cypher_import.py tests/test_expression_tracks.py tests/test_gait_portable.py tests/test_gait_tracks.py
node --no-warnings --test tests/convergence_gate.test.cjs tests/commercial_voice.test.mjs
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

98/98 focused Python, 18/18 Node, 19/19 gait challenges, frontend typecheck/build. Standard native rehearsal recorded 493 exact PTS and 92 bounded reference-frame comparisons. The wider Windows suite stalled, so no full-suite claim.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Provenance proves recipe and reference-record identity; does not prove source actor, original capture, scene clearance or live Apex intake.

## Review next

Fourth Wall and lane reviewers for independent acceptance.

[Return to the phase index](../README.md)

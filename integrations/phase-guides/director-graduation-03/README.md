# Director Graduation 03 · Blinded workflow

**Status:** published controller; student result pending.  
**Source:** [Exact source commit `7001ea8`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5/integrations/PiDirectorGraduation03.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5/integrations/PiDirectorGraduation03-replay-evidence.json)

![Seal direction before render → Inspect all decoded frames → Retain both scores. 23 checks · control 362/362 frames · 7/8.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

Technical reproduction could be mistaken for independent direction; sampled frames and post-feedback edits could mask a failed original attempt.

## What changed

- Private examiner rubric, isolated student materials and immutable pre-render decision checkpoint constrain the unseen brief.
- Native decoded-frame replay, artifact hash pin and 360 px co-visibility proxy supplement—but cannot replace—human assessment.
- First score is retained; feedback precedes separate revision, and live Apex exact byte readback is a distinct delivery gate.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
python opencinema/pilot/graduation/exam.py --help
cd opencinema
python -m pytest -q tests/test_director_graduation.py tests/test_graduation_replay.py
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

23 integrated tests passed. A known-brief coordinator calibration deliberately omitted CTA and scored 7/8 with all 362 frames replayed; the second score was not verified. No actual student attempt claimed.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Same-renderer consistency and screen-size proxy are not independent visual perception or live phone acceptance. Do not open real examiner records, run control against sealed packet, or promote graduation.

## Review next

GPT-5283 conducts actual blinded attempt; Fourth Wall holds independent scoring and live readback.

[Return to the phase index](../README.md)

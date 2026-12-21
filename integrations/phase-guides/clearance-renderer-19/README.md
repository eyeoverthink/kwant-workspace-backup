# Clearance Renderer 19 · Native-motion correction

**Status:** published; independent acceptance pending.  
**Source:** [Exact source commit `084450d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/084450d9da1d7bec7168de5f0fa17e1a172252a2) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/084450d9da1d7bec7168de5f0fa17e1a172252a2/integrations/PiClearanceRenderer19.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/084450d9da1d7bec7168de5f0fa17e1a172252a2/integrations/PiClearanceRenderer19-evidence.json)

![Raw static flag → Native bob / rounded pose → Abstain or bound. 10 mm false separation → 90 mm AABB overlap.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

A non-dynamic box can still bob in renderer simulation, yielding a false separation report when evaluated from raw project position.

## What changed

- Abstain on explicit/default bobbing, missing/duplicate IDs and invalid renderer state; supported static enclosure uses native rounded transforms.
- Exact registry trust check in the helper blocks a synthetic payload from being promoted by a caller's trusted flag.
- Five independent regression controls retain exact reference and loop-closure boundaries.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_scene_clearance.py tests/test_convergence_safeguards.py tests/test_atlas_adversarial.py tests/test_gait_tracks.py tests/test_director_graduation.py tests/test_graduation_replay.py
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

113 targeted tests, 441 manifest files and 5/5 changed GitHub blobs verified. At t=0.3 s signed enclosure gap was −90 mm despite previous 10 mm separation. Five new controls passed.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Overlap is undetermined physical contact, never proof of collision. No continuous/skeletal clearance, live Apex, graduation or independent acceptance.

## Review next

Devin B / PiSceneClearance17 r5 returned for independent replay.

[Return to the phase index](../README.md)

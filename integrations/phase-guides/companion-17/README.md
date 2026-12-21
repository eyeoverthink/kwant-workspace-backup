# Companion 17 · Revision-aware preview and export

**Status:** published; live acceptance pending.  
**Source:** [Exact source commit `bbaff4a`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bbaff4ab0f8ea9698bc703873f790f39753eab81) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bbaff4ab0f8ea9698bc703873f790f39753eab81/integrations/Companion17.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bbaff4ab0f8ea9698bc703873f790f39753eab81/integrations/Companion17.md)

![Saved revision A → Native export receipt → Edit B → previous A. 115 Python · 4 optional skips · 23 Node.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

The viewport hid the lack of gait playback and a same-project edit could leave an old MP4 appearing current.

## What changed

- Preview shows Gait not played here and Scene clearance: Unverified whenever movement tracks exist.
- Native request expects saved project SHA-256; mismatch before rendering returns HTTP 409 and receipt records input revision.
- Frontend status separates previous same-project export, different-project hidden export and unverified receipts; browser capture records declared input, not authenticated pixels.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_render_project_revision.py
node --test tests/render_provenance.test.mjs tests/commercial_voice.test.mjs tests/convergence_gate.test.cjs
npm --prefix frontend run typecheck
npm --prefix frontend run build
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

115 targeted Python passed, four optional replay skips; 23 Node checks and typecheck/build passed. Live browser script not accepted because browser/runtime restrictions.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

No authenticated live browser, phone usability, external media proof, persistent export history, skeletal or physical clearance.

## Review next

Chill-B independent companion exam; 17.1 improves accessibility and mid-render concurrency.

[Return to the phase index](../README.md)

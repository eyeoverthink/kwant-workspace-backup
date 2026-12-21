# Companion 17.1 · Revision-bound exports

**Status:** published; live UI review pending.  
**Source:** [Exact source commit `bc0702c`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bc0702c7859053d72d96ef0706fe0794c483a4fa) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bc0702c7859053d72d96ef0706fe0794c483a4fa/integrations/Companion17-1.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bc0702c7859053d72d96ef0706fe0794c483a4fa/integrations/Companion17-1-evidence.json)

![Render revision A → Concurrent save B → Receipt A ≠ current B. 120 Python · 28 Node · build passed.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

Project digest and the prior-export state existed, but a settings change, malformed digest, inaccessible link label or concurrent write needed explicit evidence.

## What changed

- RenderExportPanel changes accessible names of MP4/SRT/ground truth and retained video to previous when local content/settings drift.
- Strict lowercase 64-character digest recognition, cross-project isolation and post-render revision recheck.
- A real FFmpeg/SQLite test mutates the saved project during encoding, then verifies the job and media receipt retain the original rendering digest.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_render_project_revision.py tests/test_gait_tracks.py tests/test_convergence_safeguards.py tests/test_atlas_adversarial.py tests/test_cypher_import.py tests/test_expression_tracks.py tests/test_commercial_production.py tests/test_product_assignment.py tests/test_gait_portable.py tests/test_apex_handoff.py
node --test tests/render_provenance.test.mjs tests/companion_markup.test.cjs tests/commercial_voice.test.mjs tests/convergence_gate.test.cjs
npm --prefix frontend run typecheck
npm --prefix frontend run build
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

120 targeted Python, 28 Node including real React markup, typecheck/build; harness syntax checked. Actual browser and real-phone acceptance were not run.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Digest establishes declared/native revision identity, not independent pixel verification, external media identity or physical scene clearance; changes after last recheck unknown.

## Review next

Chill-B: live browser stale-label, project switch, real-phone and accessibility checks.

[Return to the phase index](../README.md)

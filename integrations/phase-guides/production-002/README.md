# Production 002 · Reusable commercial factory

**Status:** published technical control.  
**Source:** [Exact source commit `9c24a01`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/9c24a01d2ce3295c28b3644990346f93f803461e) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9c24a01d2ce3295c28b3644990346f93f803461e/integrations/PiProduction002.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9c24a01d2ce3295c28b3644990346f93f803461e/integrations/PiProduction002-evidence.json)

![Bounded product recipe → Native production → Portable factory again. 362 frames · 14.48 s · 8/8 automated.](additions.svg)

*Explanatory diagram of the phase additions; figures are recorded at the pinned revision, not a live screenshot.*

## Before this phase

The coffee-only commercial builder could replay one fixed product recipe, not accept an unfamiliar bounded geometry and composition.

## What changed

- Data-driven product recipe supplies geometry, materials, shot composition and copy for fictional Morrowline Arc.
- Portable 47-file tool contains renderer, editable recipe, assets, verifier and exporter; second export matches and extracted tool rebuilds the film.
- Factory creates sanitized examination, Academy records and simulated business ledger; corrupt evidence is refused.

## Reproduce and verify

Follow the pinned technical guide to prepare the local Python/Node/FFmpeg dependencies. Review or check out the exact source commit in a separate disposable worktree before running these commands. From the repository root (when the block changes directory, subsequent commands are relative to that folder):

```sh
cd opencinema
python -m pytest -q tests/test_product_assignment.py tests/test_commercial_production.py tests/test_cypher_import.py tests/test_gait_tracks.py tests/test_atlas_adversarial.py tests/test_apex_handoff.py
node --test tests/commercial_voice.test.mjs
python pilot/tools/run_commercial.py --brief pilot/brief-002.json --out exports/pi-production-002-new --flite --continuity-history ../deliverables/pi-director
python pilot/tools/apex_handoff.py exports/pi-production-002-new/production-receipt.json --commercial
```

Use a fresh ignored output directory and no public upload or live endpoint unless separately approved. On historical pins interpret results at that pin; later source can have evolved interfaces and assertions.

## Evidence at this pin

Recorded 1280×720, all 362 timestamps, three identical rebuilds, 8/8 automated exam and nine sampled visual frames; 101 targeted Python and 4 voice checks, frontend build. This control used a coordinator-authored brief and alternate voice.

These are recorded technical or lane results, not fresh execution by the documentation reviewer. Read the pinned evidence for additional test scope and skips.

## What this does not prove

Reproducible factory is not Pi's independent direction, real-client acceptance, independent renderer or actual sales; live Apex receipt remains pending.

## Review next

Production integration and Fourth Wall; blinded graduation follows.

[Return to the phase index](../README.md)

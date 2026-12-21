# Production 002 · Reusable commercial factory

**Status:** Published technical control.  
**Source:** [Pinned commit `9c24a01`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/9c24a01d2ce3295c28b3644990346f93f803461e) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9c24a01d2ce3295c28b3644990346f93f803461e/integrations/PiProduction002.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9c24a01d2ce3295c28b3644990346f93f803461e/integrations/PiProduction002-evidence.json)

![Product recipe → Native render → Portable tool](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

A bounded product recipe replaced the coffee-only assumption. Geometry, materials, shots and copy drive a fictional desk-light commercial; a portable tool includes source, recipe, public atlas and verifier.

## Evidence at this pin

Recorded: 362 frames at 25 fps (14.48 s); automated commercial exam 8/8; nine frames replayed. A clean extraction reproduced the film and a second tool export matched. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema` with the project's Python requirements, Node and FFmpeg/ffprobe installed, run in a fresh output directory:

```powershell
python pilot/tools/run_commercial.py --brief pilot/brief-002.json --out exports/pi-production-002-review --flite --continuity-history ../deliverables/pi-director
python pilot/tools/apex_handoff.py exports/pi-production-002-review/production-receipt.json --commercial
python pilot/tools/export_product_tool.py --recipe exports/pi-production-002-review/recipe.json --out exports/pi-production-002-review/Pi-Product-Tool.zip
```

The explicit local alternate voice is not Pi's original recording. Local handoff replay is not a live receiver receipt.

## What this does not prove

This was a coordinator-authored brief with alternate synthetic voice. No Pi direction, independent visual review, live Apex receipt or sale is established.

## Review next

Rebuild in a fresh output directory using the pinned guide; compare the linked technical evidence separately from live delivery.

[Return to the phase index](../README.md)

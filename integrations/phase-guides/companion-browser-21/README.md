# Companion Browser 21 - Native export and revision acceptance replay

**Status:** integrated corrected browser harness; installed-device acceptance pending.  
**Source:** [Original evidence and harness commit](https://github.com/eyeoverthink/kwant-workspace-backup/commit/a204ec92f1322cca6e3d296ad35a9059b4c3af8e) · [Base-to-evidence comparison](https://github.com/eyeoverthink/kwant-workspace-backup/compare/5ff035fff0df55255225edefd07f2ebce8f4001d...a204ec92f1322cca6e3d296ad35a9059b4c3af8e) · [Original reproduction guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a204ec92f1322cca6e3d296ad35a9059b4c3af8e/integrations/CompanionBrowser21.md) · [Original evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/a204ec92f1322cca6e3d296ad35a9059b4c3af8e/integrations/CompanionBrowser21-evidence.json)

**Integrated:** [Canonical integration commit](https://github.com/eyeoverthink/kwant-workspace-backup/commit/8fc925710358fd875e10e1fd6bcbe8f35cfb476b).

![A native current export becomes previous after edits, and a fresh encode restores current; switching projects hides the original artifact.](additions.svg)

## Before this phase

Companion 17.1 supplied source and isolated API evidence, but its published live browser check was still pending. The published archive did not yet carry an independent browser receipt.

## What changed

A new isolated extension to the existing browser harness checks settings drift, keeps the original URL under the previous label, checks the previous ground-truth link, refreshes with a real second native encode, and opens a second disposable project to verify the prior artifact disappears. A seed helper creates only a fresh scratch SQLite database. No application runtime files changed.

## Reproduce and verify

Create two disposable projects and start a dedicated loopback server with the pinned guide. Do not point a reviewer at a production checkout or the sealed exam.

```powershell
node tests/companion_browser_check.mjs
node tests/companion_browser_extended.cjs
```

## Evidence at this pin

The existing browser test passed a real native MP4 and same-ID lens change. The extension passed the settings, link, re-render and project-switch assertions. At 320, 390 and 1440 CSS pixels, document width matched the viewport in both Scene and Render; Enter activated the focused Render tab and the Max Seconds input could take focus. This was live Windows Chromium with emulated phone widths, no runtime model callbacks and a synthetic gait fixture. These checks now fail the harness on actual overflow, failed focus, or a disabled Native MP4 control. Both clean harnesses passed again; a deliberately widened document failed the 320-pixel Scene / Cam assertion. The diagram is process documentation, not a screenshot or frame inspection.

## What this does not prove

No real-phone or screen-reader pass, no current-scene physical clearance, no student direction, first score or live Apex acceptance. A UI revision receipt is not pixel authenticity.

## Review next

Chill-B: once the permitted first-cut artifact is available, watch it in full on a real phone and cite timestamps for any failure to read Pi, the product, required text, CTA or audio. Fourth Wall retains scoring custody and the coordinator retains the external checkpoints. No new private exam data belongs in this branch.

[Return to the phase index](../README.md)

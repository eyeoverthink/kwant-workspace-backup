# Atlas Graduation Replay 18 · Localized replay candidate

**Status:** Candidate branch; not canonical.  
**Source:** [Pinned commit `bf412d6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bf412d6e615367aed0a53f02ad4d2df4bf13eabf) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bf412d6e615367aed0a53f02ad4d2df4bf13eabf/integrations/AtlasGraduationReplay18-evidence.json)

![Decode frames → Check every window → Scoped result](additions.svg)

## What changed

Adds a separately versioned verifier for dense local pixel differences using a window tested at every offset. The sealed controller does not import it.

## Evidence at this pin

The lane reports 12/12 synthetic checks, including clean/re-encode controls and the measured dense 4×4 floor at native 720p. A broader lane run reported 220 passed, four skipped and one deselected. These are published run records, not fresh test runs by the documentation reviewer.

## What this does not prove

Measured fixture and codec scope only. Small or low-contrast edits can remain below threshold. Same renderer, no independent perception or graduation credit.

## Review next

Reproduce the pinned candidate’s adversarial battery before considering it for a future, newly sealed assessment.

[Return to the phase index](../README.md)

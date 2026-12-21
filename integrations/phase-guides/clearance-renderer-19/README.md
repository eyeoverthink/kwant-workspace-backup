# Clearance Renderer 19 · Native-motion correction

**Status:** Published; independent acceptance pending.  
**Source:** [Pinned commit `084450d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/084450d9da1d7bec7168de5f0fa17e1a172252a2) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/084450d9da1d7bec7168de5f0fa17e1a172252a2/integrations/PiClearanceRenderer19.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/084450d9da1d7bec7168de5f0fa17e1a172252a2/integrations/PiClearanceRenderer19-evidence.json)

![Static flag alone → Native bob or rounding → Abstain or bound](additions.svg)

## What changed

A box marked non-dynamic can still bob. The verifier abstains when renderer motion or object identity prevents conservative evaluation, and uses native rounding for supported static objects.

## Evidence at this pin

A regression case previously reported 10 mm separation; at 0.3 s the renderer enclosure overlapped the gait record. The pinned report records 113 focused checks and five new controls. These are published run records, not fresh test runs by the documentation reviewer.

## What this does not prove

Overlap is undetermined physical contact, not a collision. No continuous or skeletal clearance, independent acceptance, live Apex, or graduation claimed.

## Review next

Re-run the pinned renderer-state controls and compare them with the prior technical result. Keep the sealed examination unchanged.

[Return to the phase index](../README.md)

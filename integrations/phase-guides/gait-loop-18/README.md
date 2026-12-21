# Gait Loop Transition 18 · Loop evidence candidate

**Status:** Candidate branch; not canonical.  
**Source:** [Pinned commit `3663cef`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/3663cefea66bc0c92b2501a297e1720532d3b08f) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/3663cefea66bc0c92b2501a297e1720532d3b08f/integrations/GaitLoopTransition18-evidence.json)

![Encoded motion → Extraction record → Frame sampling](additions.svg)

## What changed

Separates the encoded backward interpolation from what extraction measured and which frame rates actually display it. The source take and clearance verdict stay unchanged.

## Evidence at this pin

The lane found zero frame times strictly inside the interval at 24/25/30/50/60 fps, but one at 120 fps. The measured bounding record covers the restart, not the intervening path. These are published run records, not fresh test runs by the documentation reviewer.

## What this does not prove

Cut-consistent extraction is not proof of a physical sweep or a correction to motion. Full-span clearance remains undetermined.

## Review next

Run the pinned exact-time and composition controls. Do not relabel the loop as a measured physical transition.

[Return to the phase index](../README.md)

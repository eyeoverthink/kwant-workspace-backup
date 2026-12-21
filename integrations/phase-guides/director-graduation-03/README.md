# Director Graduation 03 · Blinded workflow

**Status:** Published controller; student result pending.  
**Source:** [Pinned commit `7001ea8`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5/integrations/PiDirectorGraduation03.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5/integrations/PiDirectorGraduation03-replay-evidence.json)

![Freeze direction → Replay every frame → Score both cuts](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

The examiner retains a private rubric and the pre-render decision checkpoint. Full decoded-frame replay and a 360 px subject visibility proxy supplement human scores; the original and revised cuts are scored separately.

## Evidence at this pin

The merged controller records 23 focused checks. A separate known-brief calibration replayed 362/362 frames and scored 7/8 with CTA deliberately absent; its revision was not scored. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema`, run only the synthetic regression fixtures; do not run a new attempt against the existing sealed exam:

```powershell
python -m pytest -q tests/test_director_graduation.py tests/test_graduation_replay.py
python pilot/graduation/exam.py --help
```

Follow the pinned operator protocol for private examiner custody. The student gets only their packet and plan contract. Collect the first score before feedback, then score the revision separately.

## What this does not prove

Same-renderer consistency and a size proxy do not prove phone legibility, independent student authorship or live delivery. Keep the original already-sealed exam pinned.

## Review next

Review the operator protocol; a real phone viewing, independent marks and exact live Apex readback are separate acceptance gates.

[Return to the phase index](../README.md)

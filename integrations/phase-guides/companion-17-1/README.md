# Companion 17.1 · Revision-bound exports

**Status:** Published; live UI review pending.  
**Source:** [Pinned commit `bc0702c`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bc0702c7859053d72d96ef0706fe0794c483a4fa) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bc0702c7859053d72d96ef0706fe0794c483a4fa/integrations/Companion17-1.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/bc0702c7859053d72d96ef0706fe0794c483a4fa/integrations/Companion17-1-evidence.json)

![Revision A renders → Revision B saved → A remains previous](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

Native rendering binds its receipt to the input project even if another editor saves during encoding. The UI relabels previous exports and accessible link names when project data or render settings change.

## Evidence at this pin

The pinned report records 120 Python and 28 Node checks plus frontend typecheck/build. Its concurrent-write test used real FFmpeg and SQLite through API handlers. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema`:

```powershell
python -m pytest -q tests/test_render_project_revision.py
node --test tests/render_provenance.test.mjs tests/companion_markup.test.cjs
cd frontend
npm ci
npm run typecheck
npm run build
```

For independent live acceptance, render a saved project, edit the same ID, then change export settings. Verify retained MP4/SRT/truth links are marked previous, then switch project IDs. Test keyboard navigation and actual phone width separately.

## What this does not prove

Live browser, keyboard/assistive technology and real-phone use were not demonstrated by those runs. A revision match does not certify external assets or scene clearance.

## Review next

Use the pinned test commands, then verify a real browser transitions from current to previous export and hides it on project switch.

[Return to the phase index](../README.md)

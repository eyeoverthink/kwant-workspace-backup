# Convergence 18 · Reviewed technical lanes

**Status:** Published technical integration.  
**Source:** [Pinned commit `66e6b4c`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e) · [Technical guide and reproduction](https://github.com/eyeoverthink/kwant-workspace-backup/blob/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e/integrations/PiConvergence18.md) · [Structured evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e/integrations/PiConvergence18-evidence.json)

![Atlas crop gate → Scene evidence → Delivery checks](additions.svg)

*Explanatory workflow diagram; not a screenshot or independent test artifact.*

## What changed

Combines Atlas inset-crop verification, graded scene-evidence handling, Companion revision receipts and a publish-delivery gate without replacing the sealed graduation workflow.

## Evidence at this pin

Recorded: 138 focused Python, 28 Node and 23 delivery checks. The lane guide links the exact Atlas and scene-delivery revisions. These are published run records, not fresh test runs by the documentation reviewer.

## How to reproduce

From `opencinema`:

```powershell
python -m pytest -q tests/test_atlas_adversarial.py tests/test_scene_clearance.py tests/test_convergence_safeguards.py tests/test_render_project_revision.py
node --test tests/convergence_gate.test.cjs tests/render_provenance.test.mjs tests/companion_markup.test.cjs
```

From repository root, run `python tools/verify-migration.py`. Evidence scopes are narrow and independently recorded.

## What this does not prove

Atlas coverage is limited to the inspected inset crop. No continuous physical proof, full-suite result, real-device acceptance, live Apex receipt or graduation.

## Review next

Reproduce the lane-delivery and clearance counterexamples from the pinned guide. Treat this phase as superseded by Renderer 19 for the bobbing case.

[Return to the phase index](../README.md)

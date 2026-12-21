# Documentation 20 · Illustrated phase delivery contract

**Status:** published documentation standard.  
**Source:** [Exact source commit `9759b31`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/9759b31ca6254b09333d5dbe7d1edde5dfdcb3c0) · [Technical guide](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9759b31ca6254b09333d5dbe7d1edde5dfdcb3c0/integrations/PhaseDocumentation20.md) · [Recorded evidence](https://github.com/eyeoverthink/kwant-workspace-backup/blob/9759b31ca6254b09333d5dbe7d1edde5dfdcb3c0/integrations/PhaseDocumentation20-evidence.json)

![Phase documentation before and after; each phase adds a pinned guide and labeled visual, checked by the documentation gate.](additions.svg)

*Explanatory diagram; recorded documentation checks, not runtime acceptance.*

## Before this phase

Engineering release notes had useful source/evidence links, but illustrated handoffs were spread across branches. The existing Git receipt classifier rejected SVG diagrams by extension and did not flag missing phase documentation.

## What changed

- Incorporated and expanded the seven-guide illustrated draft; added six earlier phase guides covering the native Cypher convergence, production factory, provenance iterations and companion preview.
- Standardized every guide's before/after, concrete additions, exact source and evidence pins, commands, results, limitations and review owner. Added a root README link, indexed catalog, and accessible static diagrams with labeled evidence.
- Added an offline structure and static-SVG verifier with negative controls; delivery gate permits only the dedicated diagram path and warns on missing README/diagram pair. A pair is not a content approval.
- This guide records the documentation source checkpoint before the guide itself was added, avoiding a self-referential commit hash. The archive is intended to grow as new phases are published.

## Reproduce and verify

From a disposable checkout of the pinned source commit at the repository root:

```sh
python tools/verify-phase-guides.py
python -m unittest discover -s tools -p 'test_verify_phase_guides.py'
node tools/lane-delivery-gate.test.mjs
python tools/verify-migration.py
```

## Evidence at this pin

13 phase pairs, 24 unique pinned guide/evidence paths read from GitHub, listed test paths present at their respective pins, 12 documentation tests and 27 delivery gate controls passed. The subsequent archive entry increases the documented phase count by one. Prior runtime counts remain historical records, not fresh test runs.

## What this does not prove

The checker validates local structure, exact link shapes and static SVG content, not remote existence of future submissions, visual claims, absence of hidden sensitive content, independent engineering acceptance, branch protection, or Pi graduation. A reviewer must still inspect the published bytes and reproduce scoped tests.

## Review next

Every lane must publish code, tests, sanitized evidence, its detailed phase README and explanatory image on its assigned GitHub branch; the coordinator checks a pinned readback and independent criteria before promoting. Never publish the sealed examination contents.

[Return to the phase index](../README.md)

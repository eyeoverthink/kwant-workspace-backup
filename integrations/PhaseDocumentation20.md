# Phase Documentation 20 — illustrated, pinned delivery standard

Documentation integration, not a production release or acceptance. Base `084450d9da1d7bec7168de5f0fa17e1a172252a2`; initial illustrated draft `b7d1080dc1d8ad03b6008e67021b10731ed7037a` (PR #1). The draft's seven phase guides are retained in an expanded archive and six prior documented phases are backfilled. All phase READMEs record previous behavior, specific additions, pinned source and evidence, reproduction commands, bounded results, remaining limitations and next review owner. Each includes an accessible static diagram of its additions; no diagram is a screenshot.

The top-level README links the archive. The archive index and catalog are validated by `tools/verify-phase-guides.py`; its tests refuse missing guide or diagram, wrong pin, missing reproduction section, missing candidate compare, unregistered directory, SVG active content, external image, event handler, missing accessible description and missing index entry. The Git delivery classifier now permits only the exact dedicated phase-guide SVG path for diagrams and records observation of a README/diagram pair. It never marks content verified or integrates a release, and other media remains rejected. Independent reviewer must inspect actual content, run the documentation and migration checks, and reproduce runtime tests.

Reproduce from the repository root:

```sh
python tools/verify-phase-guides.py
python -m unittest discover -s tools -p 'test_verify_phase_guides.py'
node tools/lane-delivery-gate.test.mjs
python tools/verify-migration.py
```

At the initial integrated documentation checkpoint, 13 phase guide/diagram pairs verified, 24 unique pinned source/evidence paths read from GitHub, all listed test-file paths verified at the corresponding source pin, 12 documentation controls passed and 27 delivery checks passed. The next commit can document this phase itself using the immutable checkpoint as the source pin, avoiding a self-referential hash. Previous runtime test counts are cited historical results, not reruns. No browser screenshots, visual rendering acceptance, private exam material, actual graduation or live Apex delivery claimed.

## Concurrent integration reconciliation

A second coordinator published Integration 20 at `1454dd37b20677ec8b9224a430785b4a0c45f111` while the archive was being prepared. Its runtime changes and diagnostics are preserved byte-for-byte. The archive now records both integrated candidate pins and adds the original Integration 20 guide/diagram, plus the documentation checkpoint guide. The single documentation gate preserves `--root` and `check_phase_guides`, validates the catalog and exact commit links, permits only existing local SVG paint references, and refuses active or external SVG content. Its canonical test command is now `python tools/test-phase-guides.py`: 18 tests passed; 27 Node delivery checks passed; 15 guide/diagram pairs verified. No runtime tests were rerun in this documentation-only reconciliation.

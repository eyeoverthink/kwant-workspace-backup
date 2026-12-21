# Companion 17.1 - accessible export labels and concurrent revision verification

This is a narrow convergence follow-up to independently published Companion 17 `bbaff4ab0f8ea9698bc703873f790f39753eab81`, not a second editor or duplicate implementation. All fourteen remote changed files were obtained and verified against their Git blob IDs; the reconstructed published inventory passed 415 SHA-256 entries. The stronger post-render server recheck, native and declared browser capture receipts, and viewport warning are retained.

The earlier isolated coordinator prototype also fixed the two source-review defects. It is preserved locally rather than replacing the concurrent implementation. Only the missing complementary tests and behavior are carried forward:

- Render settings changes (maximum duration or requested ground truth) mark the retained export **Previous render** even with the same project JSON. A malformed digest cannot receive a matching-revision label.
- Each old MP4, SRT and ground-truth anchor is explicitly labeled **Download previous ...**, not merely marked by a nearby visual badge. The video accessible name changes to *Previous rendered video* and the receipt is scoped to its own status/description, including prior reference and movement scope. The prior artifact is not displayed for another project ID.
- The original opt-in browser check now asserts the changed accessible link name and original URL after a same-ID edit. Its syntax is validated; execution requires an isolated runnable server and browser. The live preview warning remains **Gait not played here** and **Scene clearance: Unverified**.
- A real native render with an injected concurrent database writer demonstrates that the returned and SQLite-persisted SHA-256 remain the exact old input revision, not the new scene revision. The native API handler rejects a subsequent stale expected digest with HTTP 409; request-model validation rejects malformed digest text. The gait source reference does not confer scene clearance or skeletal playback.

## Reproduce

Use the existing dependency installation and set isolated `OPENCINEMA_DATA_DIR` and `OPENCINEMA_EXPORTS_DIR`. Supply `PI_PRODUCT_PACKAGE` pointing to the local version-2 product package for optional end-to-end replay tests. From `opencinema`:

```powershell
python -m pytest -q tests/test_render_project_revision.py tests/test_gait_tracks.py tests/test_convergence_safeguards.py tests/test_atlas_adversarial.py tests/test_cypher_import.py tests/test_expression_tracks.py tests/test_commercial_production.py tests/test_product_assignment.py tests/test_gait_portable.py tests/test_apex_handoff.py
node --test tests/render_provenance.test.mjs tests/companion_markup.test.cjs tests/commercial_voice.test.mjs tests/convergence_gate.test.cjs
npm --prefix frontend run typecheck
npm --prefix frontend run build
node --check tests/companion_browser_check.mjs
```

**Results:** 120 targeted Python checks (including all four native and declared browser revision tests), 28 Node checks (10 provenance and actual React markup, 18 existing voice/convergence), TypeScript and Vite build passed. Browser harness syntax checked; live browser run remains unverified. Vite reports its existing chunk-size advisory.

See [Companion 17](Companion17.md) for the full contract and isolated live-browser procedure. This follow-up's evidence is limited to API handlers, actual encodes, React component markup, state logic and build. No browser screenshot, true-width layout, keyboard/AT pass, or live Apex claim. The receipt is a project-JSON identity and local editor/server-at-export check, not authentication of external assets, later server changes, or continuous physical clearance. Full-suite and HTTP TestClient combined-run attempts stalled in this environment; the final targeted run uses direct API handler calls for the concurrent-writing regression. No live services or customer records were touched.

Board: retain the existing CompanionHonesty17 review for `bbaff4a`; independent review for this complementary new pin covers the accessible link labels, settings, concurrent-writer and live acceptance differences. Devin A's IntegrateAtlas13 r5 and Devin B's PiSceneClearance17 r1 remain separate scoped gates; no acceptance carried over. Assignment 002 stays in independent review. No spend, new commercial media, or private assets published.

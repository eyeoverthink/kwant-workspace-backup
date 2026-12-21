# OpenCinema Companion 17 — revision-aware preview and export

Candidate based on canonical main `9c24a01d2ce3295c28b3644990346f93f803461e`; preserves both Assignment 002 production workstreams and Integration 16.2. Implements the companion source review without claiming independent acceptance.

## What changed

- The viewport itself displays **Gait not played here** and **Scene clearance: Unverified** whenever any scene contains a movement track. The native root-motion proxy is not the live skeletal performance. The render-tab warning remains.
- A project digest is computed by the server over sorted-key, compact UTF-8 JSON. GET project returns the digest; a native export can supply `expected_project_sha256`. If the saved revision differs, HTTP 409 is returned before rendering. Render receipts and native render-job details record the digest of the input snapshot.
- The frontend compares normalized local JSON before the request, submits the server digest, and rechecks the saved revision after the render. The previous download stays accessible but visibly labeled **Previous render — project edited since export** when the same open project changes. A different project ID hides that artifact; missing/mismatched receipts cannot imply a match.
- Browser frame capture receipts describe the declared input project only, not authenticated pixel content. A mid-capture local revision change aborts the capture. The revision label is not a media signature, scene-clearance result, independent pixel examination, or assurance about changes made by other clients after the last recheck. The screen keeps only the most recent export in component state; this is not a persistent export-history manager.

## Verification

- 115 targeted Python checks passed; 4 optional fresh commercial-package replay cases skipped (no `PI_PRODUCT_PACKAGE` provided). The three dedicated revision tests were rerun with full schema fixtures and passed, including a real native MP4, SQLite job receipt, same-ID HTTP 409, and a real browser-session encoding receipt.
- All 23 Node checks passed (14 convergence, 4 voice, 5 new frontend state checks), including object key order, different project, receipt absence, and revision mismatch.
- Vite production build and TypeScript type check passed. The opt-in live browser script is syntax-checked but not accepted: its installed Playwright version lacked the selected Chromium build, and isolated server operation was blocked by the execution environment's security review of possible telemetry. Do not promote from these results alone.
- No pre-existing live service or raw character asset changed. Native commercial evidence and existing tests are preserved; portable tool export includes the new backend module via its source inventory.

## Independent follow-up challenges

Atlas: current `9c24a01` verifier independently reproduced the reported spatial dilution boundary using the regression fixture at 320x180/25 fps. Decode to RGB, invert the central 8x8 region of the Pi bounding box on each of 33 reference frames, re-encode H.264 CRF 20 with the original timing, and reuse the untouched truth. The 8x8 tamper was accepted as complete-reference-pixel-coverage; 12x12 and 16x16 were rejected. This is a scoped demonstration of the current detector's limitations, not pixel authenticity. The existing IntegrateAtlas13 returned r5 requests the bounded spatial gate and clean-encode controls.

Gait: PiSceneClearance17 is already assigned for conservative scene-aware clearance. Keep current-scene status unverified until its independently reviewed conservative geometry is integrated. No skeletal contact or dynamic collision claims.

## Live review procedure (disposable isolated server only)

1. Seed an `opencinema/v1` project with the public reference track and open it in the built UI. The fixture in `tests/test_gait_tracks.py` provides equivalent project structure.
2. On Scene / Cam confirm both notices beside the viewport. Open Render and export a short MP4.
3. Confirm the matching-revision label. Return to Scene / Cam and alter the lens without changing the project ID. The warning must persist and the old MP4 link must remain available under **Previous render**.
4. Run the opt-in Playwright test with `COMPANION_TEST_URL=http://127.0.0.1:<isolated-port>/?project=<disposable-id>` and installed compatible Playwright/Chromium: `node tests/companion_browser_check.mjs`. It renders and edits that isolated project; never point it at a live or valuable project. An optional `PLAYWRIGHT_MODULE` identifies an existing Playwright installation and `COMPANION_SCREENSHOT` requests local screenshot evidence.

Pending: independent browser acceptance, atlas local spatial gate, current-scene clearance, skeletal gait playback, live Apex intake, and human production graduation. Production Assignment 002 remains in independent review.

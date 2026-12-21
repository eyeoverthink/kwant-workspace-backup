# Git delivery 17 — Lane convergence review

Vaughn directed all active lanes to push tested work to the canonical public repository on 2026-12-21. Published source is not the same as a tested and independently accepted change. This release is a small coordinator-side classification tool, not another production, scoring or scene-clearance engine.

## Branch responsibilities

| Lane | Branch | Scope |
| --- | --- | --- |
| Devin A | `devin-a/atlas-graduation-17` | Localized-pixel comparison gate and its adversarial tests |
| Devin B | `devin-b/scene-clearance-17` | Conservative current-scene clearance evidence and abstention |
| GPT-5283 | `gpt-5283/pi-director-student-03` | Participant-only adapter/tests, not the unseen exam or private transcript |
| Harmonicus | `integration/lane-delivery-17` | Coordinator delivery classifier and reconciliation |

The baseline for this round is main commit `eba1ca46fe738de8638d83435f6032c8fb9d7800`. If main advances, explicitly choose the new common baseline before rechecking comparisons. Never force-push someone else's branch or merge unreviewed code. Do not publish private briefs, examiner materials, credentials, private raw plans, or media; screen actual content, not just paths.

## Reproduction

```sh
node tools/lane-delivery-gate.test.mjs
```

The classifier is a pure JS module. Collect authoritative GitHub observations at exact refs with the following procedure; do not use an agent report as an observation:

1. Fetch the exact branch head (or observe absence).
2. Compare **the pinned base SHA to the pinned head SHA**, checking merge-base, ahead/behind counts and completeness of changed files.
3. Read every changed file at the exact head and record the returned Git blob SHA; re-fetch branch head after readback.
4. Pass the resulting observation object to `classifyFleet(baseline, observations)` from `tools/lane-delivery-gate.mjs`. See the unit controls for the observation schema.

States distinguish missing, branch-only, invalid/incomplete observations and remote-source-observed. The latter proves the named remote source is present with a complete observed changed-file inventory under the stated limits. It does not compare the agent's local bytes, validate tests, detect secrets in allowed files, authenticate a process, or verify any graduation or delivery. It always holds integration for independent review. Inter-lane overlaps are listed. Inspect content, rerun relevant tests, resolve conflicts, and refresh the migration manifest if changed files are already inventoried.

## First observed candidate

At the time of this source review, Devin A's branch head was `3ab158f815c88ba46cbb65aad586c0c118f55ac7` (two commits ahead; zero behind the base), with four changed files read at that exact head:

| Changed file | Observed Git blob SHA |
| --- | --- |
| `integrations/IntegrateAtlas13-r6-evidence.json` | `9833a8e2d46055aaf1b15942563c60a0b32979de` |
| `integrations/IntegrateAtlas13-r6.md` | `fc60fb1267e6f3a02e47a3582c2fc488f438fa77` |
| `opencinema/backend/opencinema/cypher_evidence.py` | `d74d8bbc50012afbf7da499775154bc422d3769f` |
| `opencinema/tests/test_atlas_adversarial.py` | `e252caf3f7e23fdbd09f2882a6dcf9736ac46749` |

The branch's evidence reports **182 passed, four skipped, one deselected**, including 32 adversarial checks; these are Devin's numbers, not a coordinator replay. Source inspection confirms a per-frame localized error count inside an inset comparison crop. Reviewer note: descriptions of "any position" must be restricted to the actually inspected inset crop, after decoding/re-encoding, at observed resolutions. No promise about alterations outside that crop, sub-threshold tampering, or renderer independence. Reconciliation requires manifest refresh for modified inventoried files. No acceptance or merge recorded by this tool.

The direct instructions to Devin A and Devin B were sent in their existing sessions. GPT-5283's additional Git requirement is assigned in Relay; his shared ChatGPT copy is read-only, and the original conversation was not found in the accessible browser account. Existing private examination stays sealed at the prior commit; new branches do not silently invalidate or replace that run.

## Independent candidate replay

The exact four remote blobs were checked against local Git blob hashes in an isolated prior-base checkout; **49 tests passed** (32 atlas adversarial and 17 director regressions). See [the independent replay receipt](Atlas13-r6-CoordinatorReview.json). This is narrow candidate evidence, not a merged-release verdict. Concurrent main advanced to `7001ea8`; combined replay is pending.

## Combined candidate replay and clearance hold

Both Devin branches have been observed on GitHub. The exact atlas and clearance candidates, with current main 7001ea8, passed **82 existing tests** in an isolated checkout. Two independent synthetic negative controls nevertheless failed: an inter-key anchor crossing falsely reported 237.5 mm separation, and exact AABB contact reported separated at -0.0 mm. See [review receipt](SceneClearance17-CoordinatorReview.json) and [counterexample script](../tools/scene-clearance-counterexamples.py). The clearance branch is held for the author fix and an independent replay; it is not a physical-continuity proof. Both authors received direct follow-ups.

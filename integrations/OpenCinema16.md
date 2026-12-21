# OpenCinema 16 — Cypher and gait convergence

Review candidate; source integrated into the canonical project, not a production approval.
Base remote `76379fdb01ac185caea5a08deb492eba910281d3`.
The former individual lanes were replayed together and passed 34/34 tests before additional adversarial review. The two original offers require correction; coordinator fixes are present in this source and require independent re-examination.

| Lane | Offered patch SHA-256 |
| --- | --- |
| IntegrateAtlas13 r2 (18105771) | f66d988d3762c8a7f7f20f38891d48e2b2320f1501ba88953dafff43c3b82f56 |
| IntegrateGait13 r4 (ab435789) | 1bc2648f8a467ee008116fd0bf65ff5b7bdf65ec4fddc650d814554078280e16 |

## Fixes at the real runtime boundary

- Atlas: pinned semantic contract, exact rational PTS and duration, frame-count derived from project, not self-reported truth. The original lane verifier accepted a truncated 25/46-frame movie with similarly shortened truth and accepted skipping all but one visible reference frame. Both classes now fail. Independent software rerender checks visibility and expected cell pixels against a different challenger at every reference frame with bounded H.264 tolerance. Unsupported multiple bound scenes, undersampled cues, partial exports and weakened checking cannot obtain a complete receipt. This is a single-actor, single-reference-scene bounded pixel check; it is not source actor identity, proof of independent capture, exact phonemes, or discrimination against every possible cell.
- Gait: registry pin rejects coordinated re-signing, modified guard, and untrusted claims. Correct math and scope: original fixed-take sampled side clearance 42.602 mm; conservative continuous side lower bound 39.663073 mm, versus required guard 17 mm; sampled headroom 342.042 mm, no established continuous headroom bound. These numbers are from the previous accepted physical audit, not fresh dynamics measurements. No clearance acceptance transfers to a new scene. Software renders the native root motion only; skeletal animation, dynamic collision and live force simulation remain unsupported here. Browser export and Blender script generation refuse movement tracks.
- Inspector: native export reports reference coverage or unverified status, and explicitly identifies root proxy motion and unverified scene clearance. No proof is inferred solely from a successful render.
- The pinned measured payload is intentionally **not published** in this public repository. Authorized operators may set `PI_GAIT_REFERENCE` to their local, exact payload (SHA-256 8bd6aeee928026d274a3ae1fdc4ba0222075a0621f5d6fbd87c09414b9f47942), or place it at `opencinema/data/pi-gait-v2-reference.json`. Public synthetic gait tests remain available; pinned-reference tests skip if absent. Do not regenerate the trusted pin from an edited payload.

## Reproduce from opencinema

```powershell
python -m pytest -q tests/test_atlas_adversarial.py tests/test_gait_tracks.py tests/test_gait_portable.py tests/test_cypher_import.py tests/test_commercial_production.py tests/test_apex_handoff.py
node --test tests/commercial_voice.test.mjs
node --no-warnings --test tests/convergence_gate.test.cjs
python pilot/tools/integrate_cypher.py ../deliverables/pi-director/commercial-r3.json ../flow/original/flipbook_project_bundle.json --out exports/pi-cypher-16-native --render
python pilot/tools/run_commercial.py --out exports/pi-commercial-16 --recorded-project ../deliverables/pi-director/commercial-r3.json --history ../deliverables/pi-director
```

Use fresh export paths. Frontend: `npm run build -- --configLoader runner` under frontend.

Measured results: [sanitized evidence](OpenCinema16-evidence.json). The original 401-frame commercial rebuilt with matching MP4 bytes, and the actual 17-cue Flow import appended a 92-frame native expression rehearsal; its 493-frame total export passed exact PTS and all 92 reference-frame pixel checks. Cue boundaries remain millisecond-exact instructions, sampled at 25 fps; 14 boundaries are off-grid. The rehearsal uses Pi's existing atlas, not the absent original Flow atlas; source audio and zero-vision blueprint are missing. REST handlers were tested in-process and MCP via actual stdio; live HTTP, Apex intake, customer approval, independent integration acceptance and complete cross-lane convergence remain pending. No new private media or raw Relay data is published.

## Next review gates

1. Devin A challenge coordinator's fixed native pixel/coverage verifier, including shortened media, misleading truth, skipped pixel checks, timing changes and missing atlas data.
2. Devin B independently reconcile the sampled vs conservative continuous bound, retest the trusted pin and root-motion limits; do not label arbitrary scene clearance verified.
3. GPT-5283: connect multichannel Academy exam to the same production project and gate the withheld answer key.
4. Chill-B: check companion and export UI on the exact candidate.
5. Fourth Wall: independently reproduce the pinned candidate; review actual received lane evidence before final owner acceptance.
6. Prove local Apex intake/readback and preserve the independent review receipts. No customer sends, spend, or autonomous promotion.

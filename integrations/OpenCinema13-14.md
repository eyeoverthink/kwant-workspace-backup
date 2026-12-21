# OpenCinema Integration 13 and 14 - consolidated project source

The authoritative repository is eyeoverthink/kwant-workspace-backup. These changes are actual OpenCinema source in `opencinema/`, not an unrelated repository, a generated editor, or a patch-only release.

## Provenance

| Revision | Meaning |
|---|---|
| `aee4040885b88e457a7f6cfc9cae509d1d060c2a` | Original consolidated Flipbook Cypher/Pi pilot (373 imported files) |
| `aa9a9fcdfb00571a57e33bea2eaa4aac583f2042` | Native OpenCinema commercial pilot baseline |
| `4212eee48e688ba74e2c1c48b18e325a3f72eede` | Native Flow import, MCP, render evidence and Apex intake adapter |
| `3b4f96514a3acda7695172375bdad1260281b071` | Convergence gate and adversarial tests |

The ten modified files were confirmed to match the imported baseline after normalizing newline representation. The complete twenty-file source delta (ten additions and ten modifications) is now incorporated. Source blobs are retained byte-for-byte except for replacing a machine-specific Relay path with a portable placeholder in CONVERGENCE14.md. The previous manifest remains available in the original Git revision; the current manifest covers 383 files.

## Reproduction from this checkout

- `python tools/verify-migration.py`: all 383 current imported files, 17 Flow cues, 16 sprite cells and the delivered commercial examination verified.
- In `opencinema`: `python -m pytest -q tests/test_expression_tracks.py tests/test_cypher_import.py tests/test_apex_handoff.py`: 31 passed.
- In `opencinema`: `node --no-warnings --test tests/convergence_gate.test.cjs`: 14 passed.
- In `opencinema/frontend`: `npm run typecheck` and `npm run build -- --configLoader runner`: passed (Vite chunk-size advisory only).

These results concern the consolidated checkout, not a claim that the currently running apps have been deployed or that all review lanes have finished. The live Apex endpoint/byte readback, independent integration review, corrected gait integration, physical dynamics, multichannel Academy and human graduation remain open. The storefront remains simulated. No new private recordings, credentials, Relay database, reviewer message, or generated runtime media are in this source delta. For the process, see [Integration 13](../opencinema/pilot/INTEGRATION13.md) and [Convergence 14](../opencinema/pilot/CONVERGENCE14.md).

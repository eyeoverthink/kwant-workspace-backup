# OpenCinema 16.2 — pinned recipe and gait provenance

**Source integration candidate; independent combined review and owner production acceptance remain pending.**

Base canonical main: `70649c6dc527e98b8946fb664094be489e730d58`. This release follows Devin A's trust-root correction and Devin B's r6 challenge on the existing project. No replacement renderer, no new repository and no new private media.

## Provenance
- The reference binding can name only the approved recipe registry entry. Exact bytes from the existing public `flow/original/flipbook_project_bundle.json` (SHA-256 `7d46c58d9245297d1346ecdc40df50512bfbad47d80435154a4e45dd76840d2d`) derive the trusted recipe ID. General valid imports remain editable and explicitly unpinned. An honest re-sign of a different valid track cannot carry the original trusted claim. Even a whitespace-byte edit invalidates that exact claim. Older bound projects without a trusted name can derive recipe identity from content at validation time.
- Native import, render receipt and the existing UI distinguish exact reviewed recipe from ordinary import. This verifies recipe identity and bounded local reference pixels, not source-actor identity, original source atlas/audio, exact speech or customer acceptance. Old verified handoff receipts require regeneration under the revised timing-evidence shape.
- Keep all earlier Integration 16.1 coverage, timestamp, source/project/truth hash and Apex-only-local replay controls.
- The gait adapter additionally pins the complete canonical JSON record (not whitespace formatting) from the same owner-approved 889-key fixture. Unknown or duplicate payload fields, untruthful key counts and modified descriptive metadata cannot obtain fixed-take acceptance. The original GLB is not included by this release. Current-scene clearance, continuous headroom and skeletal playback remain unverified; measured fixed-take side clearance 42.602 mm, previously established continuous side lower bound 39.663073 mm, guard 17 mm.

## Coordinator results
- 98/98 targeted Python tests (including all atlas, gait, import, expression, commercial, convergence safeguard and Apex handoff tests), 18/18 Node tests, TypeScript type check and frontend build passed.
- Independently replayed Devin B's actual local r6 challenge script: 19/19. Its previously permissive descriptive suffix and approval-looking field probes now fail to retain verified provenance.
- Actual public 17-cue bundle appended to the existing editable commercial: 493 exact frame PTS at 25 fps, 92/92 bounded reference-pixel checks, exact trusted recipe ID in the receipt. 19.72-second local rehearsal, not a new commercial. In-process REST and actual stdio MCP passed; local Apex replay passed without sending. The archived commercial is unchanged.
- Broader Windows test attempts first encountered inaccessible default pytest temp storage; an isolated temp rerun progressed through the existing Blender sandbox test then stalled in the remaining HTTP/hardening suite. These runs were stopped; no full-suite pass or diagnosis is claimed. Live Ollama, browser behavior and live Apex intake/readback remain unverified. Frontend dependencies were copied from the installed local project and build produced only a bundle-size warning.

## Reproduce
From `opencinema`:

```powershell
python -m pytest -q tests/test_apex_handoff.py tests/test_atlas_adversarial.py tests/test_commercial_production.py tests/test_convergence_safeguards.py tests/test_cypher_import.py tests/test_expression_tracks.py tests/test_gait_portable.py tests/test_gait_tracks.py
node --no-warnings --test tests/convergence_gate.test.cjs tests/commercial_voice.test.mjs
python pilot/tools/integrate_cypher.py ../deliverables/pi-director/commercial-r3.json ../flow/original/flipbook_project_bundle.json --out exports/pi-cypher-16-2 --render
python pilot/tools/apex_handoff.py exports/pi-cypher-16-2/integration-report.json
```

The handoff command is dry-run only without `--send`. From frontend run `npx tsc --noEmit` and `npm run build -- --configLoader runner`. Use fresh export paths and an accessible temporary directory.

## Next handoff
Fourth Wall should review the exact updated candidate, including coherent re-sign attacks and metadata mutation; Devin A should challenge the integrated implementation from the canonical tree; Devin B's fixed-take root-motion scope must not be confused with physical/skeletal acceptance. GPT-5283 and Chill-B continue the Academy and companion lanes. The next production assignment must use an unfamiliar brief with held-out evaluation, not merely replay this pinned commercial.

[Measured evidence](OpenCinema16-2-evidence.json) · [Previous integration](OpenCinema16-1.md).

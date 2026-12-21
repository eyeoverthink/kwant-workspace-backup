# OpenCinema 16.1 — coordinated reproducible candidate

**Status: source integrated; independent review and production acceptance pending.**

Based on canonical main `d402c871f99e8ed8294b2a87f995f04505272b6b` (OpenCinema 16). This follow-up explicitly preserves the concurrent integration's schema, UI, cache isolation, native export verifier, and accurate physical-clearance scope. No replacement repository or private raw evidence.

## What changed

- With the owner's express approval, package [the exact derived gait reference](../opencinema/pilot/assets/pi-gait-v2-reference.json). The fixture contains 889 root positions and measured envelopes; it is not the source GLB, skeletal animation, or physics simulation. The full tests now require the published exact-byte SHA-256 by default. `PI_GAIT_REFERENCE` may select an identical local copy.
- Native export evidence separates a bound source reference from **unverified current-scene clearance**. An unbound track cannot inherit source acceptance. The reviewed fixed take's sampled side clearance is 42.602 mm; the previously established conservative continuous side lower bound is 39.663073 mm versus a 17 mm guard. The 342.042 mm sampled headroom is not a proven continuous bound.
- The actual Flow import/render report binds the native project, ground-truth JSONL, and movie by SHA-256. Apex's dry-run/send preparation replays the full reference pixel and timing gate and compares the receipt. An older unbound report is labeled legacy, not verified. Tampered truth with honestly recomputed hashes and forged receipt metrics are rejected.
- Native reference verification continues to require the complete single Pi reference scene, exact PTS and every cue/frame sampled. Decoded RGB evidence is limited to 2 GiB; larger rehearsals must use a smaller complete review export. The pixel gate checks bounded separation from a selected challenger, not discrimination against every possible cell or source-actor identity.
- Reject foreign-platform and drive-relative anchored paths and Windows traversal at the path sandbox, including on Linux.
- Preserve the existing native root-motion proxy, browser preview warnings and Blender refusal. Regression tests check co-play of two expressions and exact horizontal root motion in the same scene, not live skeletal contact or force simulation.

## Reproduce from `opencinema`

```bash
python -m pytest -q tests
node --no-warnings --test tests/convergence_gate.test.cjs tests/commercial_voice.test.mjs
python pilot/tools/integrate_cypher.py ../deliverables/pi-director/commercial-r3.json ../flow/original/flipbook_project_bundle.json --out exports/pi-cypher-16-1 --render
python pilot/tools/apex_handoff.py exports/pi-cypher-16-1/integration-report.json
```

Use a fresh export directory. FFmpeg/ffprobe, Python dependencies, and Node are required. The handoff command is inspection-only without `--send`. No network intake is implied by its ready-local-only receipt.

## Review handoffs — proposed next actions

| Owner / lane | Required receipt before acceptance |
| --- | --- |
| Devin A / IntegrateAtlas13 | Replay the exact committed candidate; reject distorted cue/pixel evidence and independently review 92 reference frames. |
| Devin B / IntegrateGait13 | Verify exact fixture bytes, trusted pin, sampled/continuous scope, co-play and altered-payload rejection. Extend skeletal runtime in a separate reviewed revision. |
| GPT-5283 / Academy | Multichannel unfamiliar-brief exam with withheld answer key; produce a reusable skill and exact source commit. |
| Chill-B / Companion | Exercise actual live preview and export UI; verify that unsupported movement and unverified clearance are visible. |
| Fourth Wall / Examiner | Reproduce exact source, adversarially challenge native and handoff receipts; verify live Apex readback when available. |
| Harmonicus / Production | Coordinate one canonical next brief and publish versioned source, reproducible examination and Tool Factory result. |

The above actions are review handoffs, not confirmed live Relay assignments. No external-agent acknowledgements or graduation claimed. Do not copy raw credentials, recordings, databases, the original gait GLB, private fleet documents, or generated test exports into this public repository. The original commercial remains unchanged; this is a separate 19.72-second local reference rehearsal of its editable project with appended Flow cues. Fresh cloud render bytes need not match the previous Windows render. Its source audio is not carried and speech alignment is unverified. Live Ollama, browser UI on this candidate, full-body/force/contact simulation, live Apex intake/readback, federation operation and independent production acceptance remain open.

[Measured evidence](OpenCinema16-1-evidence.json) · [Previous integration](OpenCinema16.md).

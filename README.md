# Flipbook Cypher Studio and Pi Commercial Studio

This workspace brings the talking-avatar engine, the cinematic editor, and Pi’s commercial-director pilot into one project.

## Start here

| Deliverable | Open |
| --- | --- |
| Pi’s 16-second commercial with synchronized speech and captions | [Final MP4](deliverables/pi-director/commercial-r3.mp4) |
| Pi’s simulated business, budget and Academy record | [Storefront HTML](deliverables/pi-director/storefront.html) · [Persistent-state export](deliverables/pi-director/pi-business.json) |
| Editable commercial | [OpenCinema project](deliverables/pi-director/commercial-r3.json) |
| Pi performing in the approved portrait studio | [Blender scene](deliverables/pi-director/Pi-Commercial%20-%20Performance.blend) · [Studio render](deliverables/pi-director/pi-studio.png) |
| Avatar engine and voiced demos | [Character Studio](character-studio/engine/README.md) · [Muse](character-studio/engine/examples/Muse-voice.mp4) · [Mira](character-studio/engine/examples/Talking.mp4) · [Ollama reply](character-studio/engine/examples/Agent-reply.mp4) |
| Reusable commercial production tools | [Pilot guide](opencinema/pilot/README.md) · [Brief](opencinema/pilot/brief.json) |
| Rendered Academy exercise | [Learner materials](deliverables/pi-director/academy/learner/) · [Examiner labels](deliverables/pi-director/academy/examiner/answers.json) |
| Evidence and portable releases | [Commercial examination](deliverables/pi-director/exam-r3.json) · [Pi pilot ZIP](deliverables/Pi-Commercial-Studio.zip) · [Character Studio ZIP](character-studio/engine/Fraymus%20Character%20Studio%20-%20Complete.zip) |
| Pi - FRAYMUS Nano Pet for Orca | [Download pet ZIP](pets/pi-orca/Pi-Orca-Pet.zip) - [Setup, preview and evidence](pets/pi-orca/README.md) |
| Original Google Flow references | [Shared Flow tool](https://flow.google.com/shared/tool/dd51aaf3-4665-4dd8-a3c0-454d56aa8c49) · [Attached exports](flow/README.md) |

GitHub shows source for HTML files. Clone or download the repository to open the storefront and the standalone studios in a browser.

## Run the project

### Character Studio

Open **character-studio/engine/Fraymus Character Studio.html** in a WebGL 2 browser. From **character-studio/engine**, run `npm start` for local voice synthesis and MP4 muxing, then open [Character Studio on port 4816](http://127.0.0.1:4816/). FFmpeg is used when the browser cannot encode H.264 and AAC. For source builds install dependencies in **character-studio** and **character-studio/engine**. See the [Character Studio guide](character-studio/engine/README.md).

### OpenCinema

Run this from the repository root.

```powershell
Set-Location opencinema
python -m venv .venv
& .venv/Scripts/python.exe -m pip install -r backend/requirements.txt
npm ci --prefix frontend
npm run build --prefix frontend
& .venv/Scripts/python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8007
```

In [OpenCinema on port 8007](http://127.0.0.1:8007/), select **Open project** and choose **deliverables/pi-director/commercial-r3.json**. The embedded Pi atlas and voice travel with the project. **Render Native MP4** produces the film. Enable **Export renderer ground truth** to include frame labels. For the commercial generator and browser test, use **../character-studio/engine** and **../character-studio** as the respective sibling Fraymus paths. The NanoAtlas09 and Nano10 reference files are in [evidence/interop](evidence/interop/).

### Native Cypher Integration 13/14

The actual OpenCinema source now imports validated Flow Cypher bundles as editable reference scenes through the native editor and MCP tool. It preserves authored cue boundaries, checks reference/atlas integrity, reports frame-level rendering evidence, and supports a dry-run-first Apex intake adapter. The separate read-only convergence gate checks the six integration lanes against the exact reviewed candidate and committed file hashes.

- [Native import and render guide](opencinema/pilot/INTEGRATION13.md)
- [Convergence gate and review instructions](opencinema/pilot/CONVERGENCE14.md)
- [Consolidation provenance](integrations/OpenCinema13-14.md)

From `opencinema`, run `node --no-warnings --test tests/convergence_gate.test.cjs`. Use the actual local Relay DB path for a read-only snapshot; no Relay data is bundled. This repository is the canonical project destination for these source changes. Live Apex intake, complete cross-lane integration, and human commercial acceptance remain pending.

### Pi Commercial Studio 15

Rebuild the original 16-second Pi commercial directly from the brief, authorized recordings and native OpenCinema compositor. The [reproduction and local Apex handoff guide](opencinema/pilot/COMMERCIAL15.md) and [measured release evidence](integrations/PiCommercial15-evidence.json) document the exact review boundary. The archived commercial matches both fresh builds byte-for-byte. Independent acceptance and live intake remain pending.

### OpenCinema Integration 16

The actual OpenCinema source now includes the two audited Cypher and gait adapters, strengthened native export evidence checks, and an honest root-motion preview scope. See the [integration guide](integrations/OpenCinema16.md) and [measured results](integrations/OpenCinema16-evidence.json). The commercial and original assets remain preserved; independent review and live intake are still pending.

### OpenCinema Integration 16.1

The [coordinated verification follow-up](integrations/OpenCinema16-1.md) publishes the owner-authorized derived gait fixture, replays native pixel evidence before Apex handoff, and records the expanded cross-platform regression results. The original commercial, source GLB, live Relay state, and independent acceptance boundary are unchanged.

### OpenCinema Integration 16.2

The [provenance convergence follow-up](integrations/OpenCinema16-2.md) pins the exact reviewed Cypher recipe, distinguishes general imports from canonical recipes in the native UI and receipts, and hardens the existing gait payload metadata. Independent production acceptance is still pending.

### Pi Commercial Studio — Assignment 002

The native project now accepts bounded data-driven product plans beyond the coffee preset. The fictional Arc desk light campaign has a reproducible local technical pass and a portable recursively exporting production tool. This is a complementary product-tool benchmark, not a replacement for the separate Morrow Desk Dock Set commission in review. See the [Assignment 002 guide](integrations/PiProduction002.md) and [sanitized evidence](integrations/PiProduction002-evidence.json). Independent examination, live intake and real-world acceptance remain pending.

### Companion 17 - revision-aware preview and export

**17.1 follow-up:** [Accessible previous-export labels and concurrency verification](integrations/Companion17-1.md) | [Evidence](integrations/Companion17-1-evidence.json).

The [companion integration](integrations/Companion17.md) places gait limitations beside the live viewport and binds native exports to the saved project JSON revision. Same-ID edits visibly retain previous renders rather than relabeling them current. Independent live-browser acceptance and current-scene clearance remain pending.

### Apex voice cypher

From **apex-studio**, run `node server.mjs` and visit [Voice cypher on port 5179](http://127.0.0.1:5179/cypher/). This directory contains the Apex code and assets used by the avatar and voice pipeline. The optional MCP renderer needs `npm ci` and `npx playwright install chromium` from **apex-studio/fraymus**. See the [Apex voice guide](apex-studio/fraymus/README.md) and the [original integration patch](integrations/apex-voice-cypher.patch).

## Provenance and verification

- Character Studio and the approved 3D portrait room were imported from `c991e4225f4aa4da7101f4b20aafff4435095fb4`.
- Apex’s voice and render integration and its runtime files were imported from `8e594851638e77d8c248604ef00de2ec165e5afb`.
- OpenCinema and the commercial pilot source were imported from `aa9a9fcdfb00571a57e33bea2eaa4aac583f2042`; source deltas for native Cypher integration and the convergence gate are consolidated here from `4212eee48e688ba74e2c1c48b18e325a3f72eede` and `3b4f96514a3acda7695172375bdad1260281b071`.
- The commercial passed the local automated examination. Pi’s storefront uses simulated credits. Commercial acceptance and Academy promotion require human review. The [historical pilot board snapshot](deliverables/pi-director/board-reconciliation.json) recorded a 0.9432 mm ankle separation. The subsequently corrected gait was independently accepted at PiLanding07 r5; native root-motion integration is implemented in the review candidate, while skeletal playback, scene clearance and physical-force verification remain unfinished.
- Run `python tools/verify-migration.py` after cloning to verify the imports, the 17-cue Flow timeline, and the shipped commercial examination.

![Pi introducing Juniper & Rail Coffee](deliverables/pi-director/commercial-poster.jpg)


### Pi director graduation

The [director examination](integrations/PiDirectorGraduation03.md) separates student-selected direction from factory replay. Frozen decision, first cut, independent score, feedback and one revision are preserved separately. The [complete native replay and co-visibility follow-up](integrations/PiDirectorGraduation03-replay-evidence.json) adds all-frame consistency and archived skill evidence to that same controller, preserving earlier sealed runs at their original pins. Live Apex readback and independent graduation acceptance remain open.

### Pi convergence 18

The [integrated atlas, movement and companion technical review](integrations/PiConvergence18.md) preserves the sealed graduation examination and its separate acceptance gates. [Independent replay evidence](integrations/PiConvergence18-evidence.json) records exact pins, counterexamples and scope.

## Illustrated phase guides

See the [canonical phase index](integrations/phase-guides/README.md) for detailed phase READMEs, exact source pins, reproduction commands, accessible additions diagrams and verification limits. Run `python tools/verify-phase-guides.py` before handing off a new phase. Technical evidence is not independent graduation.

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

### Apex voice cypher

From **apex-studio**, run `node server.mjs` and visit [Voice cypher on port 5179](http://127.0.0.1:5179/cypher/). This directory contains the Apex code and assets used by the avatar and voice pipeline. The optional MCP renderer needs `npm ci` and `npx playwright install chromium` from **apex-studio/fraymus**. See the [Apex voice guide](apex-studio/fraymus/README.md) and the [original integration patch](integrations/apex-voice-cypher.patch).

## Provenance and verification

- Character Studio and the approved 3D portrait room were imported from `c991e4225f4aa4da7101f4b20aafff4435095fb4`.
- Apex’s voice and render integration and its runtime files were imported from `8e594851638e77d8c248604ef00de2ec165e5afb`.
- OpenCinema and the commercial pilot source were imported from `aa9a9fcdfb00571a57e33bea2eaa4aac583f2042`.
- The commercial passed the local automated examination. Pi’s storefront uses simulated credits. Commercial acceptance and Academy promotion require human review. PiLanding07 remains blocked by the reported 0.9432 mm ankle separation. See the [board snapshot](deliverables/pi-director/board-reconciliation.json).
- Run `python tools/verify-migration.py` after cloning to verify the imports, the 17-cue Flow timeline, and the shipped commercial examination.

![Pi introducing Juniper & Rail Coffee](deliverables/pi-director/commercial-poster.jpg)


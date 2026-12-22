# Companion Browser 21: isolated Windows acceptance replay

Tested native source: [Integration 20](https://github.com/eyeoverthink/kwant-workspace-backup/commit/5ff035fff0df55255225edefd07f2ebce8f4001d). No runtime changes. See the structured results alongside this guide.

Use Windows with the project Python dependencies, FFmpeg/FFprobe, Node, a compatible local Playwright installation and Chromium. From `opencinema` with a fresh absolute scratch path, choose a free loopback port. Use an isolated server only, never an active project database. Build the frontend before boot so the isolated API serves the tested bundle.

```powershell
npm --prefix frontend run build
$scratch = Join-Path $env:TEMP ('pi-ui-review-' + [guid]::NewGuid().ToString('N'))
python -m tests.seed_companion_browser $scratch
$env:OPENCINEMA_DATA_DIR=$scratch
$env:OPENCINEMA_DB_PATH=Join-Path $scratch 'audit.db'
$env:OPENCINEMA_EXPORTS_DIR=Join-Path $scratch 'exports'
$env:OLLAMA_URL='http://127.0.0.1:9'
$env:COMFYUI_URL='http://127.0.0.1:9'
python -m uvicorn backend.main:app --host 127.0.0.1 --port 58321
```

From a second shell in `opencinema`, set `PLAYWRIGHT_MODULE` if the compatible installation is not on the normal module search path, then:

```powershell
$env:COMPANION_TEST_URL='http://127.0.0.1:58321/?project=chill-b-audit-gait'
node tests/companion_browser_check.mjs
node tests/companion_browser_extended.cjs
```

The extended harness fails at 320, 390 or 1440 CSS pixels if Scene / Cam or Render overflows, the focused Render tab does not open on Enter, Max Seconds cannot take focus, or Native MP4 is disabled. On the correction replay the two clean harnesses passed; a scratch-only document minimum width of 500 pixels was rejected at the 320-pixel Scene check.

Stop the isolated server when done. A pre-render technical export and viewport checks are not Pi's student cut. On the eventual authorized first cut, view the entire film on a real phone and record whether Pi’s eyes/face, product silhouette/details, required words, CTA and audio are legible at the moments they matter. Give timestamps for failures. No score renders, no private brief/rubric, no Apex write, and no grading from this audit.

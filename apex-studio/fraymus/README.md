# Voice cypher

[Watch the fitted Muse portrait](examples/Muse-voice.mp4) · [Watch Mira](examples/Talking.mp4) · [Hear an Ollama reply](examples/Agent-reply.mp4) · [Download the editable take](examples/Talking.json)

## In the studio

Run `node server.mjs` in the Apex directory with Node 24+. Open [Voice cypher](http://127.0.0.1:5179/cypher/) on the same port as the companion. The browser editor needs WebGL 2. Install FFmpeg on PATH for systems without native WebCodecs H.264 and AAC encoding. No separate Fraymus server is needed.

- Select **Open** and load **fraymus/examples/Talking.json** to replay the example. Choose a character or fit your own portrait.
- Click **Add audio** for a single-speaker recording up to 60 seconds and 24 MiB. The decoder supports WAV and the formats available in your browser. Apex Library WAV cards also have **Animate this voice**.
- For a new line, use **AI agent → Read my script → Sync voice**. The voice field accepts an installed system voice. Windows uses System.Speech, macOS uses say and Linux requires espeak-ng. **Local AI dialogue** uses an installed Ollama model at 127.0.0.1 port 11434. The supplied movies use a stock Windows voice.
- Click **Animate last line** after an Apex voice-bus performance. The current line stays available until you close or reload the source tab or speak another line. The regular agency voice chain retains its configured service providers. Use `window.apexAgency.speak("Hello there.", "system")` after a click to request local-only speech.
- Edit D1–D4 cues while keeping the total duration. The waveform shows energy with gold blink marks. Change gestures without detaching sound. **Export → Video with voice** downloads an MP4. **Save to Apex Library** stores a local MP4. Keep private recordings and saved projects outside Git.

## Render from an AI agent

The optional headless renderer needs Playwright and Chromium. Install it once from the repository root with the companion running separately.

```powershell
Set-Location fraymus
npm ci
npx playwright install chromium
Set-Location ..
node fraymus/perform.mjs fraymus/speaker.json
```

The [speaker preset](speaker.json) is a portable job. Adjust the line and character or create another JSON file. The command prints the new MP4's Library ID, local URL, duration in milliseconds, blink times, and cypher. The adapter uses the companion at port 5179 unless you set `APEX_STUDIO` to another loopback URL. For example, use `$env:APEX_STUDIO='http://127.0.0.1:5189'` when running on port 5189.

Register `node apex-mcp.mjs` with your MCP client using an absolute script path. Call **render_voice_cypher** with one of these argument sets. Allow several minutes for longer CPU renders.

```json
{"preset":"mira","view":"face","text":"Welcome to my studio.","action":"Smile"}
```

```json
{"preset":"art","view":"face","prompt":"Welcome viewers in one sentence.","profile":"You are a warm, concise studio guide."}
```

```json
{"preset":"pi","view":"room","media":"art-12345678","action":"Welcome"}
```

Use an actual Library WAV ID for media. Use exactly one of text, prompt or media. Presets include mira, pi, nova, sol, art, studio and original. Camera choices are face, body, room and flipbook. The editor and headless renderer keep output in the local Library. No publishing or paid generation runs in the renderer.

## Motion and verification

The shared engine converts 20 ms audio measurements into closure, open, rounded and spread lip cues. It blends jaw and lip motion with emphasis, cheek lift, head movement, gaze and asymmetric blink timing. These shapes approximate speech and cannot identify each phoneme. For the standalone Apex live stage, the rig adapter writes only supported targets. The included June and Tomas rigs have visemes and Blink. Use the Fraymus 3D editor for full cheek, brow and head animation. The live stage retains the original analyser for clips longer than one minute.

Run `node fraymus/check.mjs` from the repository root with the local companion, Playwright, Chromium, FFmpeg and FFprobe ready. Set APEX_PORT to the same port as the companion. This integration test creates a WAV and MP4 in the local test Library. It measures actual morph changes on the June rig, compares the live and imported cyphers and checks both movie streams.

The [Fraymus source](https://github.com/eyeoverthink/fraymus-avatar-face-studio/tree/main/engine) includes the editable Blender stage, game runtime, tool server, and audio and video tests. After rebuilding it, run `node fraymus/sync.mjs ../fraymus-avatar-face-studio/engine` to refresh the editor, analysis, local routes and public demos. The copy list excludes user projects and private recordings.

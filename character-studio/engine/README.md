# Fraymus Character Studio

Open **Fraymus Character Studio.html** for the offline editor. Use a modern browser with WebGL 2. Portrait fitting, the timeline, motion commands, project files, GLB, GIF and sprite export all run in your browser. The app makes no model requests in file mode.

For the prompt builder and live dialogue, run `npm start` from this engine folder with Node 22+ and Ollama running, then visit [the local studio](http://127.0.0.1:4816/). The prebuilt editor and the local server need no npm install. Ctrl+C stops the server. The model service uses Ollama on this machine at port 11434. It selects an installed model, preferring `llama3.2:latest`. Set `FRAYMUS_MODEL` to another installed local model tag before starting to change it. No model or account credentials are included.

## Put a voice on a character

[Watch Mira](examples/Talking.mp4) · [Watch the Muse portrait](examples/Muse-voice.mp4) · [Hear an Ollama reply](examples/Agent-reply.mp4) · [Open the editable take](examples/Talking.json) · [Inspect the cypher](examples/Talking.cypher.json) · [Get the Blender performance](Talking%20-%20Performance.blend)

1. Run `npm start` in this folder, then open [the studio](http://127.0.0.1:4816/). For a quick preview, use **Open** and choose **examples/Talking.json**, then press Play. The recording travels with this project.
2. Choose a character. Click **Add audio** to import a clean single-speaker recording of up to 60 seconds and 24 MiB. WAV is the most portable choice. Other formats depend on your browser. Speech analysis runs on this computer without a transcript.
3. For a new line, open **AI agent**, choose **Read my script** or **Local AI dialogue**, enable **Sync voice** and click **Perform**. Leave **System voice** empty for the default or enter an installed voice name. On Windows the demo uses Microsoft Zira Desktop. Local synthesis uses System.Speech on Windows, say on macOS, or espeak-ng on Linux. Ollama is needed for AI replies only.
4. Scrub the waveform or use Step. Gold marks show blinks. Change the take menu to layer a gesture over the voice. Edit cue IDs or timings while keeping the total duration unchanged. The × beside the recording detaches sound and keeps the cue text. **Head**, **Body** and **Studio** render continuous expressions. **Flipbook** uses discrete mouth and blink tiles.
5. Select **Export → Video with voice** for an H.264 MP4 with AAC. Use the local server with FFmpeg available on PATH if the browser lacks an H.264 or AAC encoder. A browser with both encoders can export a recording from file mode. **Voice track** exports mono 48 kHz PCM WAV. **Speech cypher** exports timing and pose data. The sprite pack includes the WAV when attached.

![Mira with speech, waveform and blink markers](evidence/Speech.png)

The engine measures energy and four frequency bands every 20 ms using a 512-sample window at 16 kHz. The D1–D4 cues approximate closure, open, rounded and spread lips. A separate curve carries jaw opening, rounding, width, emphasis and energy. Cheek lift and brow motion respond to emphasis. Blinks favor pauses, with eye direction, head tilt and nod layered on top. The system estimates articulation from sound. It cannot distinguish every phoneme, isolate a speaker from music, or reproduce a speaker's actual facial expression.

Playback uses the Web Audio clock. Offline renders sample that same performance at video timestamps. The [movie checks](evidence/speech.json) compare decoded audio envelopes and pixel changes in the mouth and eye regions of this specific demo. The [Blender checks](evidence/talking-blender.json) measure the saved scene's shape keys. These tests measure synchronization and motion.

## Make a first performance

1. Choose **Muse** to start with the supplied stylized beanie head. **Photo** applies the local portrait filter to the source photo. **Pi • Ink** uses the original fedora cutout. **Mira**, **Pi** and **Nova** are modeled figures, and **Sol** is a customizable 3D emoji.
2. Choose **Body** or **Studio** and the **Welcome** take to see the wave. Drag to orbit, use the wheel or plus and minus to zoom, and use the center framing button to reset. The four color dots change the backdrop outside the room.
3. Click a cell in **Expressions** to preview it. **Edit pose** changes any of 18 channels in the selected cell. Every occurrence in the take uses the new values. **Restore original** recovers its initial values. **Add cue** appends the current pose for the chosen duration.
4. Play, pause, scrub, step or use Space with the page background focused. Type a sequence in **Cypher sequence** and use the return arrow to compile and play. Turn off **Smooth** for held flipbook frames. Set **Motion strength** to scale the take.
5. Use **Save** for a portable JSON project. **Open** restores the actor, controls, personality, pose library, camera and take. An imported portrait is embedded in this file. Keep it private if the image is private. Saving a project omits chat history. The editor has no autosave.

## Work with an image

**Drop or pick portrait** accepts JPEG, PNG and WebP up to 16 MiB and 40 megapixels. Use a front-facing portrait in even light against a simple background. The fitter estimates a silhouette and eye landmarks, normalizes the head, applies an optional clay finish and builds a UV-mapped front surface with profile depth, nose and cheek relief, a separate lower jaw, eyelid lines and an estimated rounded back.

The stage selector previews cumulative results through **cutout and fit**, **eyes and jaw**, **skin smoothing**, **depth and shadow**, **highlights**, **skin warmth** and **fine detail**. The first stage finds landmarks, extracts the silhouette and normalizes its size. The other operations use a fixed WebGL pipeline. Minor numerical differences can occur between GPU drivers.

For opaque inputs, use the sliders and **Refit portrait** to try different finishes. The original **Pi Portrait Studio.html** one directory up has manual guides and mask brushes for difficult photos. Export a transparent head there and bring it back with **Drop or pick portrait**. Transparent imports preserve their matte. The supplied Muse and Pi cutouts preserve their finished color.

A single photo gives no view of the back of the head. Small turns and front views work best. Blink and mouth motion depend on alignment, and large combined pose values may cause stretching or seams. The procedural figures have fully modeled heads, separate accessories and articulated bodies. Their proportions and costumes come from a fixed collection of shapes. They are illustrative likenesses.

### Local AI portrait transform

Choose **Photo** or drop your portrait on the canvas. In the local server version, select **AI portrait transform**. A description and numeric color and texture samples go to the local Ollama model. The optional vision checkbox also passes a 256 px fitted thumbnail to a local vision model such as Gemma 3. Set `FRAYMUS_VISION` to choose another installed vision model. The model chooses editable shader settings and the renderer applies them to the source portrait. Use **Refit portrait** to fine-tune the result.

## Animate and direct

The 4 × 4 grid groups eyelids in row A, smiles and cheeks in B, gaze and head direction in C, and approximate mouth shapes in D. Cue durations are milliseconds. The parser accepts spaces, commas and arrows. A bare ID lasts 180 ms. Each cue can last 20–10,000 ms. A take has at most 1,024 cues and 60 seconds.

```text
A1:600 A2:60 A3:90 A2:60 A1:380 B1:350 B2:650 C4:240 A1:600
```

**Flipbook** plays discrete front-facing 256 px sprites. Click **Swap** or drop a local image on any atlas cell to replace only that sprite. Images are centered and scaled to fit. The orange dot marks a replacement. **Restore generated sprite** clears it. Save the project before switching actors, which resets image replacements. The 3D pose channels stay separate so you can switch back to **Head**, **Body** or **Studio**. GLB uses those 3D channels. Flipbook image, GIF, video and sprite exports include the replacement. GIF delays round to 10 ms, and video uses the timing of each cue.

The nine presets include idle, welcome, smile, talk, dance, walk, wink, sad and surprise. They layer head motion and gestures over the sequence. Compiling a hand-edited sequence selects **Custom** and uses your channels directly. Use **Edit pose** to add gestures to a custom cell.

**AI agent** supports three performance modes.

- **Motion commands** understands actions such as “wave hello”, “wink”, “walk”, “dance” and timed sequences offline.
- **Read my script** accepts up to 500 characters with Sync voice. Turning voice off uses a silent letter-based estimate for the first 160 characters.
- **Local AI dialogue** uses the current name, personality, message and up to six previous messages to request a line and action. Explicit recognized motion directions take priority. Only text goes to the local model. Switching characters clears chat history.

A voiced take plays once and can be replayed. Save a project before loading another recording or performing a new line. Project JSON and voiced sprite packs contain the actual recording. Keep private material out of shared examples. GIF and GLB files have no audio track.

When an Ollama model is detected, **Design with local AI** appears under Import portrait. Describe a character, for example “Tavi, a playful jazz singer with a purple fedora, yellow jacket and green eyes who likes to dance.” The model picks a base, wardrobe, colors, personality and signature take. You can change the result in the editor. Save the current design before creating a new one.

## Zero-vision QA

Select a cell, then **Zero-vision QA**. The report shows the selected pose in a fixed front view. Pin it as a reference, close the dialog, and inspect another pose to see CIE76 color differences. **Save JSON** includes the coordinates and measurements for automation. Pinning is scoped to this session.

- `normalizedBBox` contains left, top, right and bottom coordinates relative to the image width and height. Right and bottom are exclusive. Alpha values of 32 or greater count toward the bounds. Coverage measures pixels at or above 240.
- Color regions are square samples anchored to the visible subject bounds. They approximate crown, forehead, cheeks, nose and chin. Positions can fall outside the intended material for unusual silhouettes. The report gives both sRGB hex and mean CIELAB under D65.
- `laplacianStd` is the population standard deviation of the four-neighbor Laplacian on normalized L*. Smaller values indicate less local detail. Empty zones produce null values. Compare matching resolutions.
- The [example atlas manifest](examples/Muse-manifest.json) includes every pose and cue, crop rectangles, all 16 cell reports and differences from A1. A pixel counts as changed when any channel differs by more than three levels and at least one image has alpha of 32 or greater.

![Example QA reference comparison](evidence/QA.png)

## Files and formats

| Export | Result |
| --- | --- |
| Current frame | 1024 × 1024 PNG of the current camera, with a clean backdrop or the room |
| Transparent emoji | 1024 × 1024 front-facing PNG of the current facial pose |
| Animated loop | 352 × 352 GIF with one frame per flipbook cue or up to 200 sampled 3D frames |
| Video with voice | 640 × 640 H.264 MP4 at about 30 fps with synchronized mono AAC |
| Video loop | Silent 640 × 640 with timed flipbook cells or 3D motion at about 24 fps via WebCodecs, H.264 MP4 when supported or VP9 WebM |
| Sprite pack | ZIP with a transparent 1024 × 1024 atlas, 16 separate 256 px PNGs and take.json with cell poses, timings, rectangles and QA measurements |
| Animated character | Binary glTF with embedded materials and a baked take sampled at about 30 fps. Head exports the head only. Body and Studio export the figure. |
| Geometry and color | JSON for the selected head pose. Includes triangle count, shape keys, silhouette bounds, coverage, three color zones and local luminance detail. Zones are approximate. |

The animation exports use the active take from the beginning, regardless of the preview playhead. For a static pose, use a single repeated cell as your custom take. The GLB uses object transforms for the articulated body and morph weights for the face. It contains no studio, humanoid skeleton mapping, or VRM metadata.

The **examples** directory includes the supplied portrait as Muse.glb, a five-second Muse.mp4, an atlas and a sprite pack, the animated Mira.glb, Welcome.mp4, Sol.gif and ready-to-open project files. The **evidence** folder includes desktop and phone captures, local dialogue and design tests, and Blender motion checks.

## Blender

**Talking - Performance.blend** contains a 225-frame performance at 30 fps with a packed WAV, sound strip starting at frame zero, blink markers, animated morphs and a studio camera. Space plays it. Render Animation writes a new MP4. The Blender scene and the browser MP4 use different cameras and lighting.

![Performance on the approved Pi set](evidence/Talking.png)

To rebuild this scene, run the following in the engine directory with Blender 5.3 available.

```powershell
blender -b "..\Pi Portrait Studio.blend" --python-exit-code 1 --python tools/blender.py -- examples/Talking.glb examples/Talking.wav
blender -b "Talking - Performance.blend" --python-exit-code 1 --python tests/talking_blend.py
```

Open **Fraymus Character Studio.blend** to play the 132-frame figure performance or **Muse - Performance.blend** to play the 150-frame beanie portrait. Both use 30 fps and the approved Pi studio. Press Space to play and F12 to render. Mesh shape keys, animated pivot objects, materials, lighting and cameras remain editable. The original portrait plane is hidden in each file. Both files contain packed textures.

To import another take, use Blender's glTF importer or run the helper in a fresh background process. Starting in the engine folder on Windows with the Blender executable on PATH, run the following command. Change the GLB path to the desired character. The helper saves a new scene named after the GLB. Repeating it with the same filename replaces that generated scene.

```powershell
blender -b "..\Pi Portrait Studio.blend" --python-exit-code 1 --python .\tools\blender.py -- .\examples\Muse.glb
```

## Use the engine in a game

The bundled **Fraymus.mjs** exposes the actor builder through Performer, Stage, the sample and compile functions, the cell library, photo fitting and telemetry. Serve it as a JavaScript module alongside your app. Set the canvas size with CSS. This minimal example uses your game's clock.

```js
import { Performer } from './Fraymus.mjs'
const actor = new Performer(document.querySelector('canvas'), 'mira')
actor.stage.full = true
actor.cue('Welcome')
const started = performance.now()
function tick(now) {
  actor.render(now - started)
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
window.addEventListener('resize', () => actor.stage.resize())
```

Use `actor.cue('Custom', 'A1:400 B2:500 A1:400')` for explicit timing. `actor.sheet(256)` returns a canvas. `await actor.glb()` returns an ArrayBuffer. Stop your render loop and call `actor.dispose()` when the scene closes.

Call `actor.speech(audioBuffer, 'Talk')` with a decoded Web Audio buffer. Start an AudioBufferSourceNode playing that buffer and call `actor.render((audioContext.currentTime - startTime) * 1000)` from your animation loop. Stop at the end of the clip. The game owns audio playback. A second call with the same PCM and settings produces the same motion. `actor.take.code` exposes the cypher.

## Source build and local agent tools

Use Node 22 or later. Run the following from the directory **above** engine. The first installation provides Three.js, esbuild, the fonts, icons and Playwright. The second provides the media, ZIP and MCP dependencies.

```powershell
npm ci
npx playwright install chromium
Set-Location engine
npm ci
npm run build
npm test
node tests/runtime.mjs
node tests/flipbook.mjs
```

Run `npm run test:speech` with FFmpeg and FFprobe on PATH to verify the checked-in demo, shifted speech onset, silence, distinct frequency bands and game runtime. With the server on port 4816, `node tests/talking.mjs` regenerates the Mira example with the system voice. Set STUDIO_VOICE to an installed name to override it. `npm run test:agent` uses Ollama and tests local speech synthesis, re-importing a WAV, and the full MCP video export in a headless browser.

The flipbook test regenerates the sample pack and compares all 16 PNG files after a single-cell swap. With the server and Ollama running, `node tests/local.mjs` checks dialogue, prompt generation and local origin restrictions. With a local vision model installed, `node tests/grade.mjs` exercises the numeric and vision-assisted transforms. `npm run examples` also requires FFmpeg and regenerates the sample exports. The two Blender validation scripts use Blender 5.3.

To connect your own MCP host, register a local stdio server. Use an absolute path to tools/agent.mjs on your machine. The example below is for the installed project.

```json
{
  "mcpServers": {
    "fraymus": {
      "command": "node",
      "args": ["C:/Users/eyeka/Pi-Portrait-Room/engine/tools/agent.mjs"]
    }
  }
}
```

The server creates a separate headless studio per process. Its session is independent of the open editor. The server accepts filenames under **inputs** and writes newly named assets under **outputs**. No host registration is performed automatically.

| Task | Tools |
| --- | --- |
| Discover and choose | get_filter_schema, select_character, design_character |
| Fit and measure | deserialize_image, apply_pure_code_pipeline, run_single_stage, transform_portrait, evaluate_against_target, build_blind_spec_prompt, pin_qa_reference, inspect_sprite_atlas |
| Direct a take | hotswap_sprite_cell, compile_cypher_sequence, perform_take, speak_line, audio_to_cypher, agent_dialogue |
| Produce assets | generate_sprite_atlas, export_character |

For a voiced export, send these tool calls in the same MCP session. A video may take several minutes to encode on a CPU.

```json
[
  {"name":"select_character","arguments":{"preset":"art","view":"face"}},
  {"name":"speak_line","arguments":{"text":"Welcome to the studio.","action":"Talk"}},
  {"name":"export_character","arguments":{"type":"video"}}
]
```

Use `audio_to_cypher` with `{"file":"line.wav"}` for an existing agent recording in inputs. For an original local reply use `agent_dialogue` with `{"name":"Mira","profile":"A helpful studio director","text":"Welcome us to the set","view":"face"}`. Set sound to false to use the silent text estimate. Use the same session to export types video, wav, speech, glb or project. The [Apex Studio integration](https://github.com/eyeoverthink/apex-studio/tree/master/fraymus) also exposes a one-call render_voice_cypher tool.

A typical call sequence is select_character with preset mira and view body, perform_take with take Welcome and view body, then export_character with type glb. To continue in the visual editor, export a project and open the resulting JSON. The legacy target tool measures sRGB distance. Use pin_qa_reference followed by deserialize_image for ΔE76 and smoothness differences. Measurements describe rendered appearance only.

The editor and archive contain the supplied reference images. Review them before sharing. Dependency notices are in the standalone build and the top-level NOTICE.txt. The room uses the original local procedural geometry. No external 3D generation, hosted video service, or paid API is required.


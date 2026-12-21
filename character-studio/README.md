# Fraymus Character Studio

Build a floating portrait, a fully modeled character or a 3D emoji. Animate a 4 × 4 expression atlas, direct a local AI performer and export the take as a GLB, GIF, video or sprite pack.

**[Download the complete studio](engine/Fraymus%20Character%20Studio%20-%20Complete.zip)** · [Editor and agent guide](engine/README.md) · [Blender scene](engine/Fraymus%20Character%20Studio.blend) · [Standalone engine](engine/Fraymus.mjs)

Extract the ZIP and open **engine/Fraymus Character Studio.html** in a WebGL 2 browser. For AI features, start Ollama, run `npm start` from the engine folder and open [the local editor](http://127.0.0.1:4816/).

[Watch the talking portrait](engine/examples/Muse-voice.mp4) · [Watch Mira](engine/examples/Talking.mp4) · [Edit the voiced project](engine/examples/Talking.json) · [Open the Blender scene with sound](engine/Talking%20-%20Performance.blend)

Use **Add audio** for an existing recording, or **AI agent → Read my script → Sync voice** on the local server. **Export → Video with voice** creates an MP4 with AAC. See the [speech setup and agent calls](engine/README.md#put-a-voice-on-a-character) and [Apex Studio integration](https://github.com/eyeoverthink/apex-studio/tree/master/fraymus).

![Fraymus voice editor](engine/evidence/Speech.png)

### Create your first performance

1. Pick **Photo** or drop a front-facing portrait onto the canvas. Use the seven-stage filter or **AI portrait transform**.
2. Pick **Muse** to try a finished example. Select **Flipbook**, click a pose, then choose **Swap** or drop an image on one cell. **Edit pose** adjusts the procedural controls.
3. Enter `A1:500 A2:60 A3:90 A2:60 B2:400 A1:500` into **Cypher sequence** and press the return arrow.
4. Open **Zero-vision QA** on A1 and pin it. Compare another pose. **Export sprite pack** includes the 16 tiles, atlas and per-cell measurements.

[Watch the flipbook](engine/examples/Flipbook.gif) · [Get the sprites](engine/examples/Muse-sprites.zip) · [Inspect the manifest](engine/examples/Muse-manifest.json) · [Watch the modeled figure](engine/examples/Welcome.mp4) · [Open the floating portrait in Blender](engine/Muse%20-%20Performance.blend)

## Original Pi Portrait Studio

Use [the original package](Pi%20Portrait%20Studio%20-%20Complete.zip) for manual mask brushes, placement guides and room review gallery.

Open **Pi Portrait Studio.html** in a desktop browser with WebGL 2 enabled, or open **Pi Portrait Studio.blend** in Blender 5.3. Each file works on its own. The optional **review/index.html** gallery needs the review folder alongside it.

## Make an avatar

1. Select **Open photo**, drag a PNG, JPEG, WebP or AVIF onto the window, or choose **Try sample photo**. Use one level, front-facing face with space above the hair and an even backdrop.
2. Open **Fit face**. Center both mint circles on the pupils. For an opaque photograph, move the orange guides to the crown, side edges and chin. Raise background tolerance to drop more of the backdrop. Lower it to recover detail.
3. Use **Erase** to paint out unwanted pixels and **Restore** to paint them back from the original image. The preview refreshes at the end of each stroke. **Undo** removes the last stroke. **Apply fit** commits this edit in the current tab.
4. Start with Natural, Sculpt or Gloss. Adjust eye scale, skin smoothing, specular sheen and warmth. **Compare** temporarily shows the unfiltered, fitted image.
5. Drag the studio to orbit. Scroll to zoom. With the viewport focused, the arrow keys, plus, minus and zero control the camera. Select **Portrait** for a close-up or **Cutout** for the checkerboard preview.
6. **Save PNG** writes the filtered 768 × 768 transparent image, even when comparing. The camera icon saves a separate picture of the room at the current canvas size.

The expression strip contains nine individual Pi images. It does not transfer expressions to uploaded photos. **My photo** returns to the most recent user image. Closing or refreshing the page clears your edits. The browser processes pictures in memory and makes no network requests. Save your work before closing.

## Use the Blender scene

- The default camera looks towards the circular backdrop. Press **F12** to render. The Cameras collection also contains portrait, three-quarter and approach shots. Select a camera and use **Ctrl + Numpad 0** to make it active. If switching cameras leaves a stale angle in the viewport, render the new view to refresh it.
- Select **PI | Portrait** in collection 01. In the **Shading** workspace use the image selector on the **Portrait** image texture node. Images 01 through 09 are the filtered Pi expressions. Image 10 is a filtered test photograph.
- For a custom face, use **Save PNG** in the browser and open that image on the same texture node. Choose **File > External Data > Pack Resources** before moving the edited scene. The browser and Blender exchange images through PNG files.
- The room and fixtures are editable 3D geometry. The floating portrait is a transparent card that turns toward the active camera. There is no modeled rear view of the head. Move either circular tripod control to reposition a lamp with its stand.
- The node material displays the colors baked into the browser PNG. Change the face lighting in the browser before saving. Area lights in Blender illuminate the set. Cycles and WebGL use different shading, so light intensity and finish vary slightly between them.

## What is included

- **review/index.html** shows the browser views, 15 Blender renders, plans, elevations, opening mask and approved softbox reference.
- **review/images/portraits/** contains ten ready-to-use transparent cutouts. **assets/** holds the original Pi expression PNGs, the generated studio test photograph and its prompt.
- **tests/results.json** records the browser interaction checks. **review/blender-audit.json** records geometric measurements and camera alignment. **tests/packed.log** records the separate-file check.
- The neutral reference is the 379 × 418 Pi PNG found with its companion expressions. The test portrait and softbox reference were generated separately with OpenAI ImageGen. The local stylizer performs no neural inference. It uses a bundled OpenCV Haar detector, CPU masking and a WebGL shader. Plain backdrops give the cleanest automatic cut. Overlapping hair, busy backgrounds or strong head turns can require manual work.
- This browser implementation adapts the supplied recipe. It preserves aspect ratio, uses a two-pass sampled bilateral filter, estimates relief from image detail, and grades in RGB. Its numeric results differ from a NumPy and scikit-image implementation. Pre-cut Pi samples use gentler defaults.

## Developer notes

The two deliverables are already built. To work on source in a duplicate project, install Node packages with `npm ci`, install the local Playwright Chromium browser with `npx playwright install chromium`, and use `npm run build` and `npm test`. Use `npm run study` to regenerate the test-only browser harness, room drawings and portrait textures. Third-party notices are in NOTICE.txt and embedded in the HTML.

Run the Blender commands from the project directory. The builder starts a fresh background scene and writes to the project filename. Preserve any manually edited copy separately.

```powershell
blender -b --factory-startup --python-exit-code 1 --python blender_studio.py
blender -b "Pi Portrait Studio.blend" --python-exit-code 1 --python blender_audit.py
blender -b "Pi Portrait Studio.blend" --python-exit-code 1 --python blender_review.py -- --suite
```

The supplied JSON and detector weights are prepared for this design. The initial layout preparation and review decision scripts are retained for provenance. Running the layout initializer again would reset those records. No Meshy service, key, uploads, deployment or paid generation are involved.


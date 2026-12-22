# Pi - FRAYMUS Nano Pet for Orca (Phase 22)

Pi is the first portable FRAYMUS pet: the same stylized Pi face used in OpenCinema, now animated in a local desktop overlay. This is an art-only bundle, not a new AI agent. It never requests a model, reads a project database, or writes agent status.

![Actual generated sprite cells: idle, working, waiting, and ready for review, left to right](preview.png)

## Install Pi

1. [Download Pi-Orca-Pet.zip](Pi-Orca-Pet.zip) (on GitHub, use the file's Download raw button).
2. Extract it. Keep **Pi.codex-pet/pet.json** and **Pi.codex-pet/spritesheet.webp** together. The ZIP is a transport, not Orca's import file.
3. In Orca, open the Pet menu in the status bar, select **Import your own** / bundle import, and choose the extracted **Pi.codex-pet** directory or its **pet.json**. On hosts that ask for it, fully quit/reopen Orca after import. Choose **Pi - FRAYMUS Nano Pet**. The original built-in pet can still be selected.
4. Use the existing show/hide and sizing controls. No server, API credential, Python, or npm install is necessary to use the prebuilt pet.

The importer source from the existing Orca fork revision [c6336ca](https://github.com/eyeoverthink/orca-fork/commit/c6336ca3e6df2e0962af04b5f25077b5e2ccb755) was exercised with this actual bundle. The overlay was additionally verified live in an unmodified Orca dev renderer — rendering, animation, idle/hover rows, drag, sizing, show/hide and reduced motion, 11/11 checks in [live-verification-22.md](live-verification-22.md). Still open: the native import dialog click-through (CDP cannot drive it; the harness seeds the post-import state), live agent-event rows (working/waiting/review), the user's installed release build, and macOS/Linux hosts.

## How Pi communicates state

| Host action or state | Row | Frames | Visual |
|---|---|---:|---|
| No fresh work or acknowledged completion | idle | 6 | Relaxed expression and blink |
| Horizontal drag to right/left | running-right / running-left | 8 each | Directional gaze and bob |
| Greeting (compatibility row) | waving | 4 | Smiling head bob; no hand rig |
| Pointer hover | jumping | 5 | Brief upward expression bounce |
| Error (compatibility row) | failed | 8 | Cross mark |
| Fresh blocked or waiting agent | waiting | 6 | Amber question mark |
| Fresh working agent | running | 6 | Cycling cyan dots |
| Fresh, unacknowledged completed turn | review | 6 | Green check mark |

The checked Orca source gives waiting priority, ignores stale states, and returns an acknowledged completion to idle. It uses jumping for hover and directional rows for drags. Waving/failed are supplied for compatible bundle consumers, not claimed as live triggers in that Orca selector.

The marks are distinct in shape as well as color. They report the host's aggregate agent state, not specifically Pi's graduation, verified production, payment, or acceptance. Older host builds may only animate the idle row; the bundle has no independent status channel.

## Source and provenance

- Source: existing public [Pi 256 atlas at Integration 21](https://github.com/eyeoverthink/kwant-workspace-backup/blob/1d569278305938f6895ba0488019501242758321/opencinema/pilot/assets/pi-256.png). SHA-256: `204fe775bce553d5c4608750bb8feb8d58106070aafaa05d3c0925fb077350d5`.
- Original: 4x4, 1024x1024, transparent cells. The build does not change or regenerate the source. It resamples the 16 existing faces and adds a few geometric status marks.
- Output: 1536x1872 lossless RGBA WebP, 192x208 cells, eight columns, nine rows, 57 active frames, 15 transparent unused cells; explicit per-frame durations.
- `pet.json` follows Orca's existing Codex pet manifest contract; it has an explicit frame size, animation rows, default animation and timing.
- `Pi-Orca-Pet.zip` is byte-reproducible and contains only the two bundle files; no executable, scripts, source atlas or credentials.
- [Evidence](evidence.json) records exact generated hashes, tool scope and measurement boundaries.

## Reproduce

From the Git repository root with Python 3.12 and Pillow 13.0.0 already installed (the user of the prebuilt bundle does not need Python):

```powershell
python -m pip install -r pets/pi-orca/requirements.txt
python pets/pi-orca/build_pet.py
python pets/pi-orca/test_pet.py -v
```

The build refuses a different Pi atlas by exact hash. It can write to a separate output directory with `--output`; the tests check the repository's generated outputs. Same pinned Pillow/WebP environment produced byte-identical assets and ZIP. Cross-version encoder byte identity is not asserted.

The optional native helper probe uses the existing Orca development checkout, with its dependencies already installed:

```powershell
node pets/pi-orca/probe_orca.cjs C:/Users/eyeka/orca-fork pets/pi-orca/Pi.codex-pet
```

For macOS/Linux, substitute the existing checkout path. No dependency installs or live profile changes are made by the probe. It calls the source manifest parser, default application, contained spritesheet resolution, native bundle sprite metadata function and the real status selector. It is not a substitute for a visible installed-host import test.

## Test evidence and next gate

- Eight offline tests: pinned source, native-sized layout, active cell and transparent guard, exact decoded pixels, shape distinctness, ZIP safety/contents, deterministic rebuild and rejected altered source.
- Actual Orca importer helpers: four deliberate negative controls rejected (bad row, frame count, duration count, path traversal); 10 actual host-selector cases mapped to available rows.
- No new artwork generation, model calls, credit consumption or private examination materials.
- Human acceptance: import into the real installed application, observe idle and state transitions on real work, confirm sizing and reduced motion behavior; test on Windows and the Neo/Mac. This release is a technically validated candidate, not proof of live delivery, cross-platform acceptance, autonomous direction, or examination graduation.

For the first consumer pilot, invite five opt-in users to keep the pet enabled for one week. Measure voluntary continued use with consent, not hidden tracking; leave any marketplace decision until the pilot.

## Independent full-import replay and interactive preview

The original bundle and atlas are preserved unchanged. A separate reviewer rebuilt canonical [1aec1d0](https://github.com/eyeoverthink/kwant-workspace-backup/commit/1aec1d06419d09c4a79efdccc8c2035899c85bfb) and reproduced the manifest, sheet, ZIP and original preview by exact byte hashes. All eight existing Python tests passed again. The extended native-source harness runs the actual Orca `importPetBundle` function end to end (only the native dialog, window and user-data location are mocked). Its 22 checks include complete staged file copy and byte readback, distinct UUID on repeated import, cancel without a write, six malformed-import negative controls, eleven actual selector inputs and nine CSS timing rows. No owner's existing application profile is touched.

![Actual Chromium capture of the offline animated preview using the canonical Pi sprite sheet](browser-preview.png)

Open [preview.html](preview.html) locally after cloning/downloading. Click any of the nine state buttons, or pause motion; reduced-motion preference is honored by default. This explicitly simulates the host state and uses the exact original bundle, not a second pet. The browser test blocked HTTP requests and exercised all nine accessible buttons, visible timed playback, pause, and 320px CSS viewport without overflow.

```sh
python pets/pi-orca/build_preview.py
node pets/pi-orca/test_orca_import.cjs /path/to/orca-fork
node pets/pi-orca/test_preview.cjs /path/to/orca-fork /path/to/chromium pets/pi-orca/browser-preview.png
```

The reproducible preview and [independent verification evidence](verification-followup.json) supplement the original phase, and the [live-host overlay verification](live-verification-22.md) exercised the real Orca dev renderer end-to-end (11/11: hydration render, idle/hover rows, animation, sizing, show/hide, reduced motion). Still genuinely open: native-dialog import click-through, working/waiting/review rows driven by real agent events, the installed release build, and non-Windows hosts. Neither this preview nor the import or overlay tests convey a graduation result.

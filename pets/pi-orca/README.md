# Pi — the Orca studio companion pet

Pi-OverThink as a working `.codex-pet` bundle for the Orca desktop app: a hovering robot companion who sits over the window and reflects live agent state — idle, flying, working, waiting, failed and celebrating — without consuming any model credits.

![Pi state rows — one animation row per agent state](docs/state-rows.png)

## What this is

| Item | Value |
| --- | --- |
| Bundle | [`pi-orca.codex-pet/`](pi-orca.codex-pet/) — importable directly in Orca |
| Format | Codex pet v1 layout: 8 columns x 9 rows of 192x208 cells, lossless WebP |
| Character | Pi-OverThink, built from the canonical `pi-faces.atlas` asset (pi-atlas format v1) |
| Generator | Fully parametric Python/PIL — no model spend, no image-generation credits |
| Cost to run | Zero — the pet is a local sprite; no model calls while idle or active |

## The states

Orca drives one spritesheet row per live agent state. Pi's vocabulary, honest to what Orca actually plays:

| Row | State | Pi does |
| --- | --- | --- |
| 0 | `idle` | Gentle hover bob, thruster pulse, occasional antenna-bulb dim (6.6 s ambient cycle, uneven frame holds matching the Codex pacing contract) |
| 1 | `running-right` | Leans into flight, gritted concentration, motion lines trailing left |
| 2 | `running-left` | Exact mirror of running-right — lines correctly trail right |
| 3 | `waving` | Happy eyes and grin, arm raised (pointer hover interaction) |
| 4 | `jumping` | Crouch-launch-apex-land arc, excited open mouth (grab interaction) |
| 5 | `failed` | Dimmed to half glow, drooped antenna bulb, small rain cloud |
| 6 | `waiting` | Subdued patient eyes, slow bob — agent blocked, needs input |
| 7 | `running` | Working state: determined scan, forward lean, concentration grit |
| 8 | `review` | Both arms up, confetti, bright bulb — agent finished, ready for review |

![Delivered spritesheet overview](docs/spritesheet-overview.png)

### Animated previews

| Working (`running`) | Waiting (`waiting`) | Review (`review`) | Idle |
| --- | --- | --- | --- |
| ![working](docs/anim-running.gif) | ![waiting](docs/anim-waiting.gif) | ![review](docs/anim-review.gif) | ![idle](docs/anim-idle.gif) |

## Install in Orca

1. Copy or clone the `pi-orca.codex-pet/` folder anywhere local.
2. In Orca: pet menu in the status bar -> **Select a .codex-pet bundle** (not "Pet image" — that would show the whole sheet as one still picture).
3. Pick the `pi-orca.codex-pet` folder.
4. **Fully quit and reopen Orca** — a new pet does not appear after a plain reload.

To update later: remove the old pet in the pet picker first, then re-import. Orca keeps its own copy of imported bundles.

## Reproduce and verify

The bundle is generated, not hand-drawn — every frame is reproducible byte-for-byte from source:

```sh
cd pets/pi-orca/generator
python build_bundle.py <out-dir>     # rebuild spritesheet.webp + pet.json
python validate.py <bundle-dir>      # structural validation
```

`validate.py` checks: manifest keys present, sheet dimensions exactly match the manifest frame grid, all nine v1 animation rows declared with valid frame indices and pacing (`fps` or `frameDurationsMs`), durations length matches frame count, sheet corners transparent, provenance hash binds the manifest to the sheet.

## Design truth and provenance

- The canonical Pi asset is the **face atlas** (`pi-faces.atlas.png`, pi-atlas format v1): dark rounded-square head, glowing chartreuse eyes/mouth, bulb antenna. No full-body Pi existed before this bundle.
- The pet body is the minimal honest extension of that asset: hover pod, stubby arms, thruster glow. Pi is a floating companion — "running" is flying, which is why the hover design reads naturally in every row.
- Palette sampled from the atlas itself: glow lime `rgb(202,245,71)`, shell dark navy-charcoal, metal blue-gray.
- Frames are drawn at 2x and downscaled (LANCZOS) for smooth glow; background fully transparent.
- `pet.json` carries a `provenance` block with the sha256 of the spritesheet — the tamper-evidence doctrine applied to assets, matching pi-atlas format rule 4.

## What this does not prove

- **Not yet imported on a live Orca install** — the bundle passes structural validation against the documented v1 contract (192x208 cells, 8x9 grid, nine rows, Codex uneven idle pacing), but the import menu behavior and in-app rendering are unverified until someone imports it and reports. That acceptance check is the install steps above.
- The v1 layout was chosen deliberately for the widest client compatibility; v2 look-direction rows (16 pointer-direction frames) are not included.
- `frameDurationsMs` uneven idle pacing follows the published Codex timing values; Orca versions before the per-frame-duration fix may play idle at uniform speed instead — cosmetic, not breaking.
- Pi is decoration with honest state reflection — he is not an agent, runs no model, and the `review`/`waiting` rows mean only what Orca's own state machine means.

## Review next

Import the bundle in Orca per the steps above and confirm: idle plays the slow ambient cycle, state rows switch with agent activity, grab/hover interactions read correctly. Any visual defect is a generator parameter change — one file, fully reproducible.

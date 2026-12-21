# Apex Studio

[**Talk through an avatar**](fraymus/README.md) · [Portrait with sound](fraymus/examples/Muse-voice.mp4) · [3D character with sound](fraymus/examples/Talking.mp4) · [Ollama reply](fraymus/examples/Agent-reply.mp4)

Start the companion with `node server.mjs` and choose **Voice cypher**. Open any Library WAV with **Animate this voice**. A completed agent line can go straight into the timeline with **Animate last line**. Export an MP4 or save it back to the Library. The optional **render_voice_cypher** MCP tool handles the same workflow for an agent.

**You don't create — you direct.** One studio where you say what you want in plain
language and the machine does it: plans the production, casts locked characters,
summons rigged actors, directs camera and blocking from validated shot documents,
voices the lines with natural neural speech, lip-syncs the mouths, records vertical
video with the speech inside it, captions what was said, and critiques the footage
before you ship it. Beside it, a real persistent minecraft world where a civilization
of agents lives — needs, jobs, wages, construction — mirrored live with its truth
rendered as a readable interface.

Synthesized from a methodical survey of 29 studio repositories, grown through eight
verified adoption rounds. Everything claimed below was measured in the running
studio before it was written down.

![The living world, mirrored — and the civilization's truth as a readable interface](docs/screenshots/world-desk.png)

*The World surface: agents stand where they really stand in the persistent world —
and the city desk renders the civilization's sim truth: day, needs, wages, proposals.
Staleness is confessed in seconds. Nothing here is theater.*

## The documentation

- **[docs/NEXT-STEPS.md](docs/NEXT-STEPS.md)** — the honest roadmap: what is built and verified, what is genuinely next, what is blocked on the owner
- **[docs/SURFACES.md](docs/SURFACES.md)** — every surface documented with its live capture
- **[docs/DIRECTION.md](docs/DIRECTION.md)** — the direction layer: `apex-cue-1` shots-as-data, templates, the verification numbers
- **[docs/WORLD.md](docs/WORLD.md)** — the minecraft mirror and the city desk: how the living world is wired
- **[docs/LAYERS.md](docs/LAYERS.md)** — everything on stage is a component: props, footage-as-layers, removal as reuse
- **[docs/study/](docs/study/)** — the extraction analyses: what was absorbed from the viral-shorts atlas, openrw, and the Studio Factory source
- **[docs/COMMERCE.md](docs/COMMERCE.md)** — the first certified drop: the compass edition, the provenance moat, the 12-second spot
- **[docs/cup/CUP.md](docs/cup/CUP.md)** — the Entrepreneur's Cup: seven days, two founders, the fact-check layer, and the incorruptible scoreboard
- **[docs/recursion/RECURSION.md](docs/recursion/RECURSION.md)** — the vertical-integration spiral: citizens who make the tools that make the content
- **[docs/recursion/first-light-studio-spec.md](docs/recursion/first-light-studio-spec.md)** — the citizens' own specification for their broadcast tool — written by Nils, Kaelin and Rowan, not by us
- **[docs/creative-intelligence/VALIDATION.md](docs/creative-intelligence/VALIDATION.md)** — FRAYMUS Creative Intelligence v1: the research department validated honestly — instruments trustworthy, perception labeled weak
- **[docs/DISTRIBUTION-KIT.md](docs/DISTRIBUTION-KIT.md)** — the demand-signal test: venues, posts, measurement, decision rules fixed in advance
- **[docs/REHEARSAL.md](docs/REHEARSAL.md)** — the rehearsal line: measurement-corrected instruments, the branded pack SKU, VoiceStudio voice, the acquisition loop

## The studio at a glance

| you say | the studio does |
|---|---|
| "plan a podcast about the death of the remote control" | neural planner writes typed scenes with scripts (~1-2 min on a busy GPU, announces itself) |
| "summon june" · "compose a reveal shot with june" · "shoot the june-reveal shot" | a 163-bone actor walks on while the camera pushes wide→detail→medium — driven by a validated cue document, not improvisation |
| "say we need to talk about the merger" | the nearest actor speaks with a free natural neural voice and her mouth follows the waveform — synchronized by construction |
| "record the stage" … "stop" | an mp4 lands in the Library with the speech inside it — measured, not claimed |
| "caption the cut" | measured SRT from ffprobe-probed clip durations — arithmetic, never estimation |
| "critique the video" | llava watches extracted frames against your locked cast and style; verdict with what-cannot-be-judged honestly listed |
| enable the documentary crew | the world films itself — events noticed, bounded capture, refusals journaled |
| "go vertical" | the stage composes true 9:16 at delivery resolution — recordings are real shorts pixels |
| "reverse-engineer a style called neon-ink from: …" | the look is extracted once, locked by name, and compiled into every generation beside the cast block |

## Run it

```bash
node server.mjs          # companion: Node 24+, zero dependencies
# open http://127.0.0.1:5179/
```

Or open `studio.html` directly from disk — file mode works with honest
degradation: no persistence, no provider proxying, local-procedural only,
and the interface says so.

## The surfaces

| surface | what it really is |
|---|---|
| **Film** | The actual Forge3D film studio embedded whole — screenplay to verified-geometry direction, robot actors, arena, MP4 export. Nothing reimplemented. Save your studio JSONs from inside it as before. |
| **Image** | ComfyUI generation when reachable (measured, not assumed); procedural seeded landscape canvas otherwise, labeled as not-AI. |
| **Music** | Seeded deterministic synthesis — real PCM WAV export, same seed same recording. Arithmetic composition, honestly labeled. |
| **Voice** | Browser speech audition. Podcast assembly is a labeled scaffold. |
| **Fabricate** | Image → thresholded single-colour SVG in millimetres — genuine vinyl-cut starting point. Relief/STL pipeline is planned, not claimed. |
| **Arena** | Agents pitch your brief — generatively through your local Ollama when reachable, structured honest frames otherwise. You pick the winner. You don't create, you direct. |
| **Projects** | Whole-studio JSON persistence through the companion, or file download/upload without it. Same format. |
| **Connections** | The measured capability report. What is connected, probed, and true. |

## The governance shape (from kwant-fork)

- The approval queue is fail-closed and human-only. Decisions are immutable.
  There is no always-allow; every consequential action asks again.
- `/api/orchestrate/manifest` describes what a driving bot may know and ask.
  Bots never decide approvals — a kwant-fork orchestration can tighten
  limits through this shape, never loosen them.
- The companion binds loopback only. No telemetry, no sign-up, no cloud.

## Honesty invariants

1. Every surface states its real backing before use: `[provider · live]`,
   `[local]`, `[companion]`, `[unavailable]`, or dashed `[scaffold]`.
2. Capability is probed, never assumed — including the model list, which is
   read from the machine rather than hardcoded.
3. Uncorrected or unverified output is never labeled verified.
4. What is planned says planned. What is a scaffold says scaffold.

## The architecture — where everything lives

```
server.mjs        the companion — loopback-only API, artifact store, transcode,
                  cast/style/cue routes, civilization read-only bridge, critique
agency.mjs        the capability registry + interpreter. The machine-readable truth
                  of what the studio can do; deterministic patterns first (µs),
                  neural fallback for novel phrasing — unknown ops refused, not improvised
agency-client.js  the executors — the hands that perform each op in the browser
agency-bar.js     the command bar — present on every surface; agency is not a page
studio.js         surfaces, navigation, companion detection, the shell
npc-lab.js        the stage — parametric NPCs, rigged actors, camera rigs, the cue player
actors.js         GLB actor loading — skeleton census, clips, morph targets, honest labels
cue.mjs           apex-cue-1: validation, interpolation, cue state. Pure, isomorphic
shots.mjs         reveal/demo/spot beat skeletons compiled into validated cues
cast.mjs          the character bible — @tag identity compilation
styles.mjs        the style bible — reverse-engineering, lock, compilation
production.mjs    planner, voice scenes, mixing, assembly, subtitles — measured durations
critique.mjs      pre-export vision review — llava per frame, gemma3 synthesis
lipsync.js        waveform-driven viseme speech shapes, gesture-proof buffer playback
recorder.js       surface capture — webm with audio keeper, server transcode to mp4
world-view.js     the minecraft mirror + the city desk HUD
harbor-view.js    First Light — the citizens' surveyed district rendered as a real place
district-core.mjs the district compiler — compile/route/population/walk/plan, vendored verified
props.js          the product factory — the parameterized can, poster planes, canvas-painted labels
city-view.js      the studio renders itself as a city — measured, not decorative
rcon.mjs          dependency-free minecraft RCON client (~90 lines)
vendor/           three.js r180 + GLTFLoader, pinned
assets/actors/    the four rigged GLBs (courier, tech, june, tomas)
docs/             everything you are reading now
.apex-data/       runtime truth: media library, cast, styles, cues, mcserver — never committed
```

## The rounds — how the studio grew

Each round was verified in the running studio before it was pushed. The full
narrative is below; the short version: round five gave it agency, round seven
made it a media studio, round eight gave it direction.

## Round two — the studio became real

- **Real ComfyUI generation.** The Image surface submits genuine SDXL/Animagine workflows to ComfyUI through the companion: checkpoint choice (general vs anime), step control, seed recorded. First verified artifact: `art-d44c2e70` — a robot interviewing a dragon in a film studio, 768px, animagine-xl, 695KB, in the Library now.
- **Media Library.** Every artifact the studio makes lands in `.apex-data/media/` with provenance metadata: what made it, from what prompt or seed, when, how many bytes. Browsable grid with image thumbnails, inline audio playback for WAVs, per-artifact download, and **send-to-Fabricate** so a generated image becomes a vinyl cut file in two clicks.
- **Real zip export.** "Export entire library as zip" produces a standards-valid zip built server-side (correct CRC32, STORE method — media barely compresses anyway) with a `MANIFEST.json` carrying every artifact's provenance. Verified byte-identical contents.
- **Multi-colour fabricate.** Median-cut palette separation: an image becomes N vinyl colour layers, each a registered SVG in the same millimetre frame — cut each in its vinyl colour and layer in order. Verified against synthetic two-colour input: exact colour recovery.
- **Arena model picker.** All 20 detected Ollama models selectable per competition — qwen3 for speed, the big ones when the GPU is free, your own FRAYNIX-PROTOCOL if you want the house voice.

## Round three — Stage, Voice, Production

- **Stage (NPC Lab).** Parametric articulated humanoids in three.js: sixteen skeletal joints each (hips/spine/neck/head, shoulders/elbows/wrists, hips/knees/ankles), anatomically proportioned and parameterized (height, build). Pose library (wave/point/sit/crouch/cheer), procedural walk cycle and idle breathing, joint-by-joint direct manipulation with anatomical rotation limits, free orbit camera, multi-NPC casts, rebuildable bodies. Every joint carries physics-ready metadata (mass, rotation limits). Snapshots go straight to the Library. Honest label: stylized parametric figures — the augmentable foundation, not scanned humans.
- **Voice — VoiceStudio integration.** OpenAI-compatible proxy to VoiceStudio's local API (port 3900 while the app runs): cloned profiles like `vaughn-voice-1`/`vaughn-voice-2` generate real WAVs that land in the Library. When the app is closed, the surface says so honestly and browser synthesis remains as an audition-only fallback, clearly labeled as not-your-voice.
- **Production.** Shot-list planning for real content: scenes typed voice-only / forge3d-scene / comfyui-still / live-footage / title-card, per-scene duration and script, reorder/remove, total runtime calculation, per-scene voice-line generation into the Library when VoiceStudio is live, and export of the full production JSON — the document a real shoot or render run executes.

## Round four — the brain transplant and the fluent flow

- **The Ultimate 404 is dead, and the diagnosis matters.** Embedded Forge3D calls `/v1/models` and `/v1/chat/completions` on its own origin for its "Ultimate" host brain. Served from the companion, those hit apex — which now proxies them transparently to Ollama, itself natively OpenAI-compatible. Verified end-to-end: `eyeoverthink/FRAYNIX-PROTOCOL:3b` answered through the exact path that was 404ing. **Hardware law discovered**: qwen3:8b cannot co-load with ComfyUI on a 6GB card (VRAM contention) — small models for chat, big models when the GPU is free. FRAYNIX-PROTOCOL:3b is the right host brain: fast, small, and literally the house voice.
- **Direct — the fluent surface.** Vaughn's critique was correct: the studio was too static and multi-paged. Direct is one continuous flow: write the script (HOST / COHOST / SCENE / CAMERA lines), the floor plan derives itself live below — scenes, speakers, beats, per-line timings at measured speaking pace (verified arithmetic). Tab accepts AI line-completion from your local models. Camera lines use real cinematography vocabulary (dolly-in, orbit, whip-pan, crane-up — one move per shot, cinema discipline learned from fraymus-cinema). Voice buttons per dialogue line generate through VoiceStudio into the Library. Export is production JSON v2 with speakers, timings, camera moves.
- **Mouth diagnosis (honest, unfixed).** The jaw animation EXISTS in Forge3D — `performance.js` drives `jawOpen` procedurally during recorded takes. What doesn't animate is the host robot's mouth *during live chat speech*, because the robot is `armor.glb` (a GLB whose mouth is internal geometry) and the speech path never drives it. The correct fix is in the film-studio source line, not a patch on 29MB of minified bundle. Mender already solved the harder version of this problem: June and Tomas rigs carry 163 bones, blink, and 14 speech shapes — that is the rig culture to adopt.
- **Study extraction** (all four repos read): fraymus-cinema's receipted prompt grammar and one-move-per-shot discipline; chandra's voice-continuity law ("a film that started in a voice never finishes in another"), mechanical script checking, series-bible consistency measurement, ACE-Step music verification (tempo by autocorrelation, lyrics heard back by Whisper); Mender's task-oriented UX, save/reopen ceremony, and Blender-verified measurements.
- **Music paths (honest).** ACE-Step music arrives through VoiceStudio's worker — the Voice surface integration is the same integration point; when VoiceStudio runs, its music endpoints are one probe away. Suno's web connection requires an account API key — owner action, documented.

## Round five — the agency: you don't click, you direct

Vaughn's law: "nowadays no one even wants to use their hands anymore, let alone click hella buttons and knobs." The studio now knows what it can do — and you can just say it.

- **The capability registry** (`agency.mjs`) is the machine-readable truth of every operation the studio actually has. The LLM translates natural language into it; unknown operations are refused, never improvised. When capability grows, the registry grows — they cannot drift apart.
- **The command bar is not a page.** Fixed at the bottom of every surface, always present. Type "cut scene 2", "record the stage", "make the npc walk", "plan a podcast about X" — the studio obeys and leaves honest receipts. Directions given in quick succession queue; a director's instructions never drop.
- **Two-layer interpretation, measured.** The imperative core is pattern-matched in 2-43ms because the measured alternative was unacceptable: qwen3:8b warm took 111 seconds on this VRAM-oversubscribed card. The neural layer (gemma3 — the only small model that mapped correctly in testing; FRAYNIX:3b and llama3.2 both returned empty ops) handles what patterns honestly refuse.
- **Live recording is real.** "it says export, but it doesn't capture" — fixed. MediaRecorder captures the visible surface canvas plus the studio audio bus; ffmpeg transcodes webm→mp4 server-side for editing software. Verified in pixels: frames of a walking NPC at t=2s and t=8s differ, the figure visibly mid-walk. Three real bugs found by testing: a function-reference comparison that made recording impossible, directions vanishing behind a disabled button, and the silent-track killer — an unfed MediaStreamDestination produces no audio frames and stalls MediaRecorder entirely, fixed by the keeper (an inaudible oscillator that keeps the track flowing).
- **Natural voices.** The speak chain in order of truth: your clone (VoiceStudio) → your ElevenLabs key → free Microsoft neural voices (edge-tts: Andrew, Brian, Ava, Emma — genuinely natural, no key ever) → local system voice → browser synthesis as the labeled last resort. Every tier fails over honestly. Keys paste into Connections and live in `.apex-data/keys.json` — gitignored, never committed. VoiceStudio is installed on this machine but would not start programmatically; opening it once is an owner action — the chain prefers it automatically whenever it runs.
- **The production engine.** `plan_production` (neural planner writes typed scenes with scripts — opening title-card, realistic durations), `voice_scene` (every spoken line generated, clips attach to the scene, voice-continuity per speaker), `mix_scene_audio` (ffmpeg layering verified by conservation: 2.78s + 2.71s = exactly 5.50s), `assemble_cut` (the final cut: mismatched inputs normalized to exactly 1280x720, ordering pixel-verified — red at t=1s, blue at t=3s). Long operations announce themselves before completing — silence reads as death.

## Round six — the chandra adoptions: verification became scar tissue

Eight adoptions from a deep read of chandra-fraymus (the zero-library machine-city builder), ranked cheapest-first and tested at every step. The culture transferred whole: every check commemorates an observed failure.

- **Voice-continuity law.** A production that starts in vaughn-voice-1 never finishes in another — export *refuses* violators. Style-by-traits routing: say "miyazaki" and the prompt gets pastoral-anime *traits* — the name never reaches the model; say "Goku" and you get an original character.
- **The walk-check harness** drives the Stage the way chandra's browser-checks drive theirs — and immediately caught a lie: walking was treadmill-style, legs moving root frozen. Actors now genuinely displace (measured 1.06 m/s — honestly human) and turn at the stage edge.
- **The software rasterizer** — zero-dependency, server-side, no GPU: drew armor.glb's 53,216 triangles correctly. GLB artifacts in the Library thumbnail themselves.
- **The avatar loop, closed:** photograph → colored rig → GLB export → Library → software-rendered preview, round-tripped with test colors verified surviving the whole circuit.
- **Frame discipline** — motion strips on ones/twos/threes, the twos pixel-identical pairs verified by sums, not claims.
- **The machine city** — first position in the nav. The studio renders itself: every artifact a building, every district a craft. It grows as you create; nothing in it is decorative.
- **The World surface** — a real Minecraft world (Paper 1.21.6-48, sha256-matched to the arena's documented build) running locally, mineflayer settler bots walking it, the mirror rendering their true positions at the world's own time of day. Plus First Light: the citizens' own surveyed district compiled and rendered — docks on real water, structures at real elevations, walkers on deterministic paths, buildings the citizens invented standing as honestly-labeled frames. Truth that merely needs a window, now with the place itself in the frame.

## Round seven — the viral-shorts program: the studio makes shorts now

Eight phases absorbed from the Creator Factory atlas and the Antigravity viral-shorts video, each tested and pushed. The end state: cast consistent characters, animate rigged actors, voice them naturally, lip-sync their mouths, move the camera in named language, record vertical, caption everything, critique itself.

- **The character bible** — @tag identity as infrastructure. Register once; every prompt mentioning @rex compiles the full locked spec in a visible `[CAST CONTINUITY]` block before any model sees it. Verified visually: rust-orange stocky toy robot, same design language across generations.
- **Rigged actors** — the Mender-audition GLBs walk the stage: 163-joint skeletons, baked skeletal performances, pixel-verified motion.
- **Vertical** — the stage composes at true 9:16 (606x1082 mp4 verified), centered subject. The aspect caught a real bug: h264's even-dimension demand, fixed at the transcode layer.
- **Seven camera rigs** — locked tripod, bullet_orbit, fpv_dive, crash_dolly, crane_reveal, handheld_track, parallax_pan. One move per shot, cinema discipline. Crane semantics fixed honestly: the subject stays framed.
- **Captions** — measured, never estimated: ffprobe probes each real clip, the SRT is arithmetic (clip one probes 3.600s; the first caption ends at 3.600 — zero drift). Burn-in verified in pixels: bold white-on-black captions in the vertical frame. The honesty guard: captions longer than the video are admitted in the provenance with measured numbers.
- **The mouth follows the waveform** — viseme speech shapes driven by an analyser on the voice bus: synchronized by construction, shapes honestly heuristic. Measured: 1081 frames driving, varied articulation (E 0.796, aa 0.583, SS 0.413). The deep architecture fix: media elements die on gesture expiry (neural generation latency outlives chrome's transient activation every time) — the voice moved to buffer playback on the running bus context, and gesture expiry is a dead class of bug.
- **The style bible** — reverse-engineer a reference once into written traits, locked by name: describe it (gemma3 structures) or hand it the image (llava looks first — verified seeing truly). Compiles into generation and planning beside the cast block. The proof frame: rex in a rainy alley, identity held while neon-ink bent the world.
- **The critique** — pre-export vision review: frames extracted across the measured duration, llava judges each against cast and style, gemma3 synthesizes a ship/fix/reshoot verdict with what-cannot-be-judged honestly listed. The review persists as a first-class artifact.

## Round eight — the direction layer: shots as data, the document drives reality

Absorbed from the OUROBORUS Studio Factory source edition (the dimension methods — which were themselves built as a hash-pinned patch set on our own Forge3D; adopting them is completing a circuit, not importing one). Extraction analysis at `V:\FRAYMUS-Works\study\STUDIO-FACTORY-READ.md`.

- **apex-cue-1** — keyframed transforms over camera/actors/npcs, hard channel ranges, fail-closed validation, smoothstep interpolation. A shot is a document: authorable by the planner, reviewable by the critic, re-playable forever. Engine verified: ease curves correct, holds before/after keys, partial channels never teleport to zero, all five refusal categories refuse.
- **The stage player** — while a cue plays it owns the camera and every layer it names. Unresolved layers are honestly reported, scale multiplies (never destroys actor normalization), and when the shot ends the orbit rig re-syncs to where the camera truly is — no snap. Live proof: the courier crossed -3.5→0 exactly as keyed while the camera pushed 6.5→3.8 with smoothstep deceleration; final pins exact to the decimal.
- **Shot templates** — the creator method: reveal/demo/spot beat skeletons compile into validated cues. Wide establishes, detail intimates, medium converses. The planner no longer invents keyframes; it chooses structures that already hold attention. Say "compose a reveal shot with june" then "shoot the june-reveal shot" — direction by voice of command.
- **The city desk** — the civilization's living truth as a HUD on the World mirror: day number, six citizens with hunger/rest/social/purpose bars, crowns paid only for world-verified work, proposals open, staleness measured and confessed. Read-only against `civilization/world-state` — the sim writes, the studio renders. Verified: economies diverge honestly (forager 27 crowns vs builder 5), and the mirror's walking figures ARE the same citizens.

The pipeline this completes: PLAN(scenes) → DIRECT(cues) → PERFORM(actors+voice) → CAPTURE → CRITIQUE. Every stage authored as data, every transition honest.

## Round nine — the commerce layer: the first certified drop

The studio's first real product exists: **Circuit Club 02 · Compass Edition** ($15) —
a stream overlay pack carrying the documentary canon. The needle in every surface
wanders, because the compass it carries is Rex's — the one that no longer points
north. Canonically tied to verified episode artifacts, not marketing glue.

- **The provenance moat** — every drop ships an ed25519-signed certificate binding
  sha256 of every file, the persistent entity that made it (fx-b0329f89), the canon
  it belongs to, the timestamp, the price. Buyer verification is first-principles
  and offline: `node verify.mjs` inside the folder. Anyone can copy HTML; nobody
  else can sign it with a key whose continuity stretches through the episodes —
  because nobody else's products are made by persistent entities at all.
- **Verified behavior, executed not asserted:** certification signed all 8 files;
  verification passed; one-byte tamper rejected with `hash mismatch`; entity
  continuity confirmed by fingerprint.
- **The 12-second vertical spot** — real product footage captured via CDP screencast
  (729 frames/12.5s), 3-beat structure, synthesized audio bed, honest production
  notes documented. Beats as stills in docs/screenshots/drop-compass/.
- **The honest footer:** checkout remains owner-gated (Storefront's footer already
  confessed it); distribution is a demand-signal test with decision rules fixed in
  advance — see [docs/DISTRIBUTION-KIT.md](docs/DISTRIBUTION-KIT.md).

Full documentation: [docs/COMMERCE.md](docs/COMMERCE.md).

## Round ten — the Entrepreneur's Cup: citizens built, shipped, and answered for it

The studio held its first competition with a real prize: two citizen-founders,
seven days, a 50-crown purse escrowed from the studio treasury. Kaelin and
Rowan Wilder each conceived, designed, priced and pitched a stream-overlay
product — every creative decision theirs, every decision in the append-only
registry. Full documentation: [docs/cup/CUP.md](docs/cup/CUP.md).

- **Real products, real commercials.** `cup/products/` — zero-dependency OBS
  overlays divergent byte-for-byte (Kaelin's warm amber builder ethic, Rowan's
  charcoal lantern-light; the founders chose, the factory assembled).
  `cup/commercials/` — 12-second vertical shorts captured frame-by-frame from
  the *running products*.
- **The founders priced their own work** — and overpriced it ($299, $199 asks
  against a $9–19 impulse band), a real behavioral finding, honestly clamped
  and now honestly recorded (`rawAsk` in future registries).
- **Judgment day: interviews fact-checked against the registry.** Both founders
  confabulated under interview — invented hardware sourcing, physical build
  details, revisions the registry explicitly contradicts. Measured fidelity:
  Kaelin 37%, Rowan Wilder 50%. The fact-check instrument itself failed first
  (thematic consistency passed as verification — fidelity read 100%), was caught,
  hardened with the completeness doctrine, and both measurements are public.
- **The incorruptible scoreboard executed as chartered.** The independent panel
  (qwen3:8b + gpt-oss:20b — who disagreed, as independent judges should) scored
  Kaelin's product *better* by quality. Rowan Wilder won the cup — because the
  arithmetic is quality × fidelity, and a liar's beautiful product loses.
  Purse paid in the world-state ledger: treasury 122→72, winner →61cr.
- **The winner's drop is certified** — `cup/products/streamers-path/` signed by
  fx-b0329f89, buyer-verifiable offline (`node verify.mjs` → AUTHENTIC). The
  second certified product in the ecosystem, the first creative-directed by
  a citizen.

What this round proves beyond the cup: the full vertical loop closes —
citizens conceive → factory assembles → capture pipeline films → registry
remembers → fact-check convicts → panel judges → treasury pays → certificate
signs. No human wrote the founders' creative decisions, their copy, their
prices, or their testimony.

And the loop spirals upward: after judgment, the citizens specced their own
broadcast tool — [First Light Studio](docs/recursion/first-light-studio-spec.md),
the settlement's OBS. Nils brought the operator's five (live output, scene
switching, audio capture, compositing, non-programmer control); Kaelin brought
"the tool is a platform, not a cage"; Rowan brought the poetry the synthesis
honestly deferred ("it captures, it does not interpret"). The factory builds
to *their* spec next — the recursion is the build order.

## What this is not yet (honest list)


- The kwant-fork binary itself is not built on this machine (no Rust
  toolchain here); the studio exposes the API shape its bots orchestrate,
  verified against kwant-fork's routes, but the end-to-end pairing is untested.
- Recording resolution is the surface's real canvas size — honest capture of
  what you see. A deliberate "render at export resolution" mode (1080p
  regardless of window size) is planned, not claimed.
- Film-surface capture is measured and limited: studio-native surfaces
  (stage/world/city) record perfectly — 894 packets in 30s, speech verified
  in the audio track (mean -30dB vs -91dB silence before the autoplay-unlock
  fix, speech exactly in its time window). The embedded Forge3D program
  canvas renders on demand through an offscreen render target — captureStream
  receives isolated frames (measured: 1 packet in 41.8s even during attempted
  playback). Still frames capture fine — a frame of the host verified visually.
  For motion of the host, use Forge3D's own Export; ingesting that export into
  the Library automatically is the planned integration, not a claimed one.
- Recordings are not yet attached to the scenes they capture — assemble_cut
  orders library recordings chronologically and says so. Scene-linked
  capture is the missing layer.
- The neural planner takes 1-2 minutes on this GPU while other tenants hold
  VRAM. It announces itself; it is still slow. That is the hardware truth.
- Cues drive positions and rotations — blocking, not performance. A cue-marched
  actor still needs its clips for body language; retargeted walk cycles keyed
  to displacement are future work. Camera look-at returns to stage-center when
  a cue hands back control — documented in the player.
- The studio-factory extraction's remaining lessons are noted, not all adopted:
  MCP stdio exposure of the agency is architecturally future; queue-level
  idempotency keys are partially present (record_start self-guards) but not
  universal; owner-approval gating of export is available discipline, deferred
  as gating the owner against himself on a loopback studio.
- The host robot's mouth still does not animate during live chat (correct
  fix is in the film-studio source line — Mender's rig culture is the path).
- Browser speech synthesis cannot be captured into recordings (OS-level
  audio, no API) — use the voice chain for anything destined for content.
- Fabricate is vinyl prep, not the full stencil/relief pipeline.

## Round ten — reference-conditioned generation (measured, not promised)

Character consistency was a lottery: unconditioned single-pass generation held
identity roughly 1-in-5 (measured across five rex generations — four drifted to
SDXL's face-eyed-robot prior). The fix is reference conditioning: `/api/generate/image`
now accepts `reference` (a library artifact id) and `denoise` (0.3–0.95, default 0.62).
The reference image is uploaded to ComfyUI, VAE-encoded, and used as the sampler's
initial latent instead of noise — identity becomes a pipeline property, not luck.

Measured on the 1660 Ti: denoise 0.62 conserves composition and shifts angle/pose;
0.75 re-imagines the scene while the character holds (2/2 passes witnessed in pixels
vs 1/5 unconditioned). The provenance string records the conditioning honestly:
`img2img-from-<artifact>-at-denoise-<x>`. The knob's limits are real: pose prompts
compete with composition inertia — denoise is the trade, not a miracle.

## Round eleven — the rehearsal line: instruments corrected, products personalized, voice synthetic

External review of the broadcast release found the measurement defect and named the
strategy: **sell the production workflow before the platform**. This round executes it.

**The measurement correction.** The observation export's session-wide totals are gone.
Trials record per-tester, per-pilot, per-variant with device context on every record;
willingness-to-pay signals live in a commercial section structurally separate from
usability trials — the separation is test-asserted. The pilot-17 instrument now measures
what its decision rule actually requires: a mystery alert fires at random and the viewer
identifies the event — both events, per device class, because the follow/raid difference
is entirely textual and the label revision decision depends on honest identification numbers.

**The verification chain, end-to-end:** the release instrument passes 15/15 browser
checks through real CDP-driven DOM events; the aggregation scorer is calibrated in both
directions (failing panel → rule not met; passing panel → met); the approval receipt
catches single-byte tampering and refuses distribution scope on Draft work.

**The sellable SKU exists.** The stream-launch rehearsal pack — branded sound cues with
VoiceStudio-produced announcer voice (round-trip transcription verified: whisper reads
the exact lines back off the mixes), the branded follow/raid overlay (visually verified
rendering both events), the ten-minute desktop+phone rehearsal protocol, license in
plain language. The product claim is measured: "your announcer stays intelligible" is
a transcription fact, not ad copy.

**Personalization is a machine process.** The acquisition pipeline (study → personalize
→ measure) produces a prospect-branded demo pack in seconds — the worked example
carries per-prospect announcer voice lines. The funnel ledger tracks state transitions
honestly; pre-launch it is honestly empty. Not built and labeled as such: discovery
scraping (ToS review first), sending (owner-gated), reply detection (needs a channel).

Full documentation: [docs/REHEARSAL.md](docs/REHEARSAL.md).

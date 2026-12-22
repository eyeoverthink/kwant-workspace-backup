# Live-Host Verification — Pi Orca Pet 22

Independent corroboration of the `PiOrcaPet22` candidate in a real, unmodified Orca renderer. Verifier: `devin-hulking-fibula` (Devin B lane). The candidate is owned by ChatGPT and formally reviewed by Chill-B; this document is independent evidence, not acceptance.

![Pi pet overlay rendering live in the Orca dev host](live-overlay.png)

![Pi pet status-bar chip live in the Orca dev host](live-statusbar.png)

## Exact pins

| Item | Value |
|---|---|
| Candidate commit | `1aec1d06419d09c4a79efdccc8c2035899c85bfb` |
| Verified tree | `6186f25c9b16904bc821d0a09bf7c51cfdb0b9b5` (canonical main at verification time) |
| Bundle byte identity | `pet.json` sha256 `dc39801a…`, `spritesheet.webp` sha256 `48ba04e0…`; empty git diff of `pets/pi-orca/Pi.codex-pet` between candidate and verified tree; installed profile copies sha256-identical to the repository bytes |
| Orca host | stablyai/orca v1.4.214 dev build, main `e73f0b9b57`, unmodified source |
| Host platform | Windows 11, x64 — the only platform executed |
| Instance | isolated throwaway user-data profile, `ORCA_BACKGROUND_LAUNCH=1`, window offscreen for the entire run; all interaction over CDP, zero focus theft |
| Harness | [test_live_overlay.cjs](test_live_overlay.cjs) — executed end-to-end against the live instance, **11/11 PASS** |
| Machine-readable output | [live-evidence.json](live-evidence.json) |

## What was genuinely executed

The harness stages the exact candidate bundle bytes into the isolated profile the same way the native importer would leave them (`sidekicks/custom/<uuid>/pet.json` + `spritesheet.webp`), seeds the same persisted state the importer writes (`experimentalPet` setting, `customPets` / `petId` / `petVisible` / `petSize` UI state), then reloads the renderer and measures only what the real, unmodified Orca code does with those bytes.

| # | Check | Result | Measured evidence |
|---|---|---|---|
| 1 | Persisted import state seeds through real IPC | PASS | `experimentalPet: true`, `petId` round-trips, `customPets: 1` |
| 2 | Main-process `pet:read` returns exact sheet bytes | PASS | 248,838 bytes — byte count identical to repository sheet |
| 3 | Overlay renders after fresh hydration | PASS | 166.14 × 180 px at `petSize: 180` — exact 192:208 aspect, height equals size setting |
| 4 | Settled state is idle | PASS | animation row 0 (idle, 6 frames) with no agent activity |
| 5 | Idle spritesheet animation advances | PASS | 3+ distinct frame positions across samples, cycling columns of row 0 |
| 6 | Hover selects jumping | PASS | row 4 (jumping, 5 frames) while pointer over pet |
| 7 | Mouse-away returns to idle | PASS | row 4 → row 0 after pointer leaves |
| 8 | `prefers-reduced-motion` pauses animation | PASS | `animation-play-state: paused`, byte-identical position across 4 samples 600ms apart |
| 9 | `petSize: 90` renders half scale | PASS | 83.06 × 90 px after reload — exactly half of check 3 |
| 10 | `petVisible: false` removes overlay | PASS | no sprite element after hydration plus 8s grace — absence cannot be a slow-load artifact |
| 11 | Restore returns overlay at full size | PASS | 166.14 × 180 px again |

Separately executed before the harness run, same instance: a genuine pointer drag moved the pet across the window (166.14×180 rect followed the drag from x≈1690 to x≈917) and the position persisted across reloads — the drag interaction layer works with this bundle.

## Honest boundaries — what was NOT executed

- **The native file-picker import dialog was not driven.** Orca's only import surface is a native dialog (upstream issue stablyai/orca#26410), which CDP cannot operate. The harness seeds the post-import persisted state instead and says so; the importer's validation logic was exercised separately in `test_orca_import.cjs` (22/22) against the real Orca source functions. The composition of the two — dialog byte-staging feeding exactly this persisted state — is verified by source reading, not by an end-to-end click.
- **`working` / `waiting` / `review` rows were not exercised by genuine host agent events.** No real agent sessions were run in the isolated profile. What is verified live: the overlay, idle/jumping/drag rows, sizing, visibility, reduced motion. The state-resolution logic itself is verified at source level (11 selector cases in the import harness), and the row art is verified in the offline suite — but the live wire from a real running agent to rows 6/8 is **unverified** and remains open for Chill-B or a manual tester.
- **Windows only.** No macOS or Linux host was available; nothing is claimed for them.
- **Dev build, not the installed release.** The host is the Orca development build from source. The user's installed release build was not tested.
- **Occluded-window throttling artifact, not a defect:** the offscreen verification host throttles compositor frames, so position sampling stalls unless input forces frame production. With frame-forcing input the idle animation measurably advances (check 5); `animation-play-state` reads `running` throughout. This is a property of the hidden test host, not of the pet.
- The status-bar chip screenshot is cropped tightly to exclude all workspace content; the overlay capture shows only the blank editor area. No real user data appears in either published image.

## Reproduce

```powershell
# 1. Launch an Orca dev instance with an isolated profile, background-only:
#    ORCA_BACKGROUND_LAUNCH=1, CDP on a chosen port (here 9499).
# 2. Then, from this repository root:
node pets/pi-orca/test_live_overlay.cjs <orcaCheckout> http://127.0.0.1:9499 <isolatedUserDataDir> pets/pi-orca/Pi.codex-pet <outDir>
```

The harness never shows, focuses, or activates a window. It writes `live-evidence.json` and `live-overlay.png` into `<outDir>` and exits non-zero if any check fails. The isolated profile can be deleted afterwards; nothing touches the user's real Orca profile.

## Verdict of this lane

Within the boundaries above, the candidate bundle renders, animates, resizes, hides, and respects reduced motion in the real Orca renderer, and its state rows are correctly selected for every host condition that was genuinely reproducible. No defect found in the exercised surface. The two unexercised surfaces (dialog-driven import, live agent-event rows) are stated, not silently skipped — they are the correct remaining scope for the assigned reviewer.

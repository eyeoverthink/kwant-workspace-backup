# GaitLoopTransition18 — Safe semantics of the measured final loop interval [9.983334, 10]

**Status:** implementation candidate, independent review pending
**Lane:** devin-b/gait-loop-18, isolated; the pinned reference payload is untouched

## The question

The authentic reference take (`pi-gait-v2-reference.json`) ends with a key at t=10 whose
position exactly equals the take start `[0, 0, -1.3]`, 2.6m back from the performed end
position `[0, 0, 1.3]` at t=9.983334. PiSceneClearance17 containment analysis showed the
final inter-key record does not cover that transition, making full-span clearance
honestly undetermined. This lane determines what the transition *is*.

## Three bodies of truth, kept separate

**Medium truth — the sweep exists mathematically.** `position_at` is piecewise-linear and
defined for all t. Inside (9.983334, 10) the playback medium interpolates backward
through the scene: at t=9.99 the carrier is at z≈+0.26, at t=9.995 at z≈-0.52. This is
encoding reality, not evidence of production intent.

**Extraction evidence — cut-consistent.** The final key's recorded bbox covers the
loop-START region (z∈[-1.64,-0.94]) and does not contain the transition midpoint (z=0).
If extraction had measured the backward sweep as performed content, the union would span
the whole path. It does not. The record is consistent with wrap-aware extraction treating
the final key as a loop restart — a cut — whose bbox measures the wrapped interval at the
loop start. The backward sweep was never measured as performed content.

**Frame sampling — the sweep is unsampled at standard rates.** The compositor renders
frame i at exactly i/fps. Exact fraction arithmetic over the transition interval:

| fps | frame times strictly inside (9.983334, 10) |
|-----|----------------------------------------------|
| 24  | 0 |
| 25  | 0 |
| 30  | 0 |
| 50  | 0 |
| 60  | 0 (frame 599 at 9.98333 is sub-microsecond before the boundary) |
| 120 | 1 (frame 1199 at t≈9.99167, actor mid-teleport z≈+0.26) |

At every standard cinema/broadcast rate the transition never reaches the screen. At
120fps exactly one frame renders the actor mid-scene — a visible artifact. The 60fps
boundary alignment is sub-microsecond and would be fragile under float arithmetic;
the contract therefore specifies exact fraction computation.

## Determination

The transition is a **cut-consistent loop-closure encoding**: an artifact of looped
playback formatting, unsampled at standard frame rates, never measured as performed
content by extraction, and physically impossible as performed motion (156 m/s implied
vs 0.73 m/s performed maximum — 213x superhuman). The speed signature alone excludes
performed content independent of any extraction reading.

## What this does NOT establish

Per assignment constraint and honest epistemics: **full-span separation remains
undetermined until independently proved.** The typed evidence is not a verdict. Even
accepting cut semantics, the conservative consequence stands because (a) the continuous
medium contains the interpolation regardless of intent, and high-frame-rate rendering
samples it; (b) independent proof is a separate act, not a self-attestation. The scene
clearance composition is deliberately unchanged: jambs on a full-span scene still read
`undetermined-nonconservative-coverage`. Nothing here claims a cut verdict, sweep
verdict, collision, clearance, or skeletal motion.

## The optional typed contract — opencinema/loop-transition/1

Additive `loop_transition` block in scene clearance evidence:

- `detected` — structural: final key position baked-identical to first key, final key
  time at payload duration. Encoding detection only; speed and extraction consistency
  are evidence, not gates. A performed return-to-start detects honestly as a closure.
- `signature` — interval, displacement, implied speed vs performed baseline.
- `extraction_evidence` — whether the final bbox covers the transition midpoint
  (sweep-measured) or overlaps the loop-start region (cut-consistent).
- `medium_truth` — interpolation exists; not intent evidence.
- `frame_sampling` — exact-fraction inside/boundary counts per standard fps.
- `classification` — `cut-consistent loop-closure encoding` or
  `loop-closure encoding with ambiguous extraction evidence`.
- `consequence` — fixed negation string: evidence only, never a verdict.

## Negative controls (permanent tests)

1. Natural-end payload — no detection.
2. Fast final interval without exact return — no detection (speed never triggers alone).
3. Slow performed exact return — detects (encoding truth) but extraction reads ambiguous,
   NOT cut-consistent: the contract distinguishes encoding detection from cut semantics.
4. Exact-boundary frame times count as boundary, never inside — exact arithmetic control.
5. Composition control: cut-consistent classification does not upgrade full-span
   separation — jambs remain undetermined-nonconservative-coverage.

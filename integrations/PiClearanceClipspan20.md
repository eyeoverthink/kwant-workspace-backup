# Pi clearance clipspan 20 — clip-boundary renderer-state correction

Base: `1454dd37b20677ec8b9224a430785b4a0c45f111` (Integration 20 — converged replay, gait-loop evidence, illustrated handoffs). Lane: independent replay of PiSceneClearance17 r5, actor `devin-hulking-fibula`. Preserves every Integration 19 protection (trust grading, bobbing abstention, rounded-transform binding, duplicate-ID abstention) and the additive GaitLoopTransition18 diagnostic, which is byte-untouched.

## The independent replay

All five Integration 19 controls were independently reconstructed and replayed on exact commit `084450d9da1d7bec7168de5f0fa17e1a172252a2` — not by re-running the coordinator's tests but by fresh constructions: explicit bobbing abstains (falsification real, worst-case box bottom inside the envelope), underwater default bobbing abstains, explicit zero amplitude correctly evaluates, negative amplitudes are genuinely inert in the native simulator (single distinct y over 200 samples), rounding-to-face-touch reads overlap, duplicate IDs abstain (the renderer really does collapse both duplicates to the last state), trust escalation is blocked, and the authentic reference keeps trusted grading. Two differential hunts ran clean: 416 physics-surface cases (236 evaluated-as-static) with zero drift counterexamples, and 3000 randomized geometry trials showing the enclosure is the exact AABB of the renderer's own `_box_faces` vertices, worst slack 0.

## The defect the replay then found (clip boundary)

`software_3d.render_frame_pil` selects the active scene with `float(s.get("duration", 10.0))` — a scene without a `duration` key renders its movement for ten seconds. The verifier evaluated the same scene with a default of `0.0`, so only the first key interval overlapped its computed span. Falsification, reproduced with the authentic trusted reference: a durationless scene, one static non-bobbing box straddling the actor's t=5 path — the verifier reported **`separated` 330.723 mm** with trusted-reference grading while the native renderer plays the full take and the extraction envelope intersects the box at t=5 (z range [-0.640614, 0.032094] vs the object's [-0.611, -0.011]). Same falsification class as the harmonic-bobbing hole: positive separation evidence over content the renderer never stops rendering. Overlap of bounding records is undetermined contact, never a collision finding.

## The correction

One token: the scene-duration default in `evaluate_scene_clearance` becomes `10.0`, exactly matching the renderer's active-scene default. Nothing else changes. Durationless scenes now measure the span the renderer actually plays; explicit durations are untouched, so an honestly short scene keeps its truthful truncation.

Four permanent controls pin the correction:

1. **Negative regression** — the falsification construction must read `envelope-overlap`, never `separated`; fails with the pre-fix default restored.
2. **Binding exactness** — a durationless scene evaluates object-for-object identical to the same scene with explicit `duration: 10.0`.
3. **Positive truncation** — explicit `duration: 0.5` still reads `separated` 330.723 mm (the scene really ends before the object); this control is invariant to the default and guards the truncation contract itself.
4. **Positive full-span** — a distant object in a durationless scene reads `undetermined-nonconservative-coverage` with the loop-closure interval containment-flagged; fails with the pre-fix default.

Mutation check: with the old default restored, controls 1, 2 and 4 fail — the battery bites. Control 3 exercises an explicit duration, so it is mutation-invariant by design: it guards the truncation contract, not the default.

## Reproduction

From `opencinema`, with project dependencies installed:

```powershell
python -m pytest -q tests/test_scene_clearance.py
```

27 tests pass (23 pre-existing plus 4 clipspan controls). The full offline suite passes with the live-Ollama test deselected (environmental). No live Apex delivery, no graduation examination, no skeletal playback, no continuous physical clearance, no collision detection claim. Overlap is always Undetermined. Cut-consistent loop-closure encoding never establishes continuous full-span clearance. The sealed examination and canonical main are untouched.

## Scope boundary

This correction changes only how the evidence span is computed for durationless scenes. It does not prove continuous clearance for any scene, does not certify the extraction record, and does not graduate anyone.

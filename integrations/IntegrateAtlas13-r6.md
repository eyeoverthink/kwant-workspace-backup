# IntegrateAtlas13 r6 - localized-tamper spatial gate for reference pixel verification

This is the relay-reviewed IntegrateAtlas13 rev6 implementation, rebased byte-identically onto `eba1ca4` (Pi Director Graduation 03). It closes the spatial-dilution hole reported as Finding 2 in the r3 challenge: the crop-mean pixel gate diluted small forgeries into the H.264 noise budget, so an 8x8 pixel patch at full amplitude painted over the sprite in every reference frame and re-encoded passed complete verification.

## What changed

`cypher_evidence.py` adds one verification layer: per frame, count the pixels whose mean absolute error exceeds 45 inside the inset sprite crop; the count must stay below 8. The layer is deliberately grid-free. Feasibility reconnaissance measured that fixed grids hand the attacker a free straddle alignment - a centered 4x4 patch splits across cells and evades a grid-cell gate even at magnitude 160. A pixel count has no alignment to attack. The layer is not parameterizable; nothing legitimate weakens it. The verification receipt now carries the observed maximum count and the budget, and the scope string states the residual exclusion explicitly.

The graduation controller, examination workflow, student materials and scoring paths are untouched. This branch changes exactly two files: the verifier and its adversarial battery.

## Constants pinned from measurement, not guessed

Noise floor of the current canonical pipeline, every in-range reference frame (33/33), clean renders:

| resolution | crop size | worst px>45 count | worst px>35 count | worst crop mean |
|---|---|---|---|---|
| 320x180 | 48x47 | 0 | 1 | 7.11 |
| 1280x720 | 193x189 | 0 | 3 | 6.32 |

The 45 threshold is per-pixel amplitude, resolution-independent by construction. Post-implementation margins: first-party render maximum count 1, one full generation-loss re-encode maximum count 2, both against the budget of 8.

## End-to-end encode-level battery results

All tamper tests decode the real render, paint, re-encode with libx264 and verify - compression smoothing of the forgery itself is inside the measurement:

- 8x8 center magenta (the r3 regression case): refused at the localized layer
- 12x12 corner: refused - trips the wholesale crop-mean layer first (error 17.4 > 14); layered defense working as designed
- 40% subtle blend 8x8: refused at the localized layer
- clean re-encode, zero tamper: verifies complete - the false-reject control
- sub-threshold boundary (4x4 at 20% blend): passes, pinned deliberately by test as documented scope

## Detection floor and honest limits

Detection floor, scoped exactly to the inspected region: within the inset sprite crop - the sprite bounding box minus an 8 percent edge band retained against compression bleed - any contiguous region of 8 or more pixels diverging more than 45/255 mean amplitude in any single frame is refused. Positions outside that inspected crop are not covered by this layer: the bbox edge band carries no localized check, and frame content outside the sprite bbox carries no pixel comparison at all (the wholesale crop-mean layer shares the same inset-crop boundary). Honest exclusions, test-enforced and carried in the receipt scope string: sub-threshold alterations are not excluded; the pixel layer is renderer consistency, not renderer independence - a systematic draw-path error verifies consistently-wrong; constants are measured at the two production-relevant resolutions and materially smaller sprites would need re-measurement. Full-frame coverage, timing, container and trusted-reference negatives from the existing battery are all preserved and passing.

## Reproduce

From `opencinema` with the project dependencies installed:

```powershell
python -m pytest -q tests/test_atlas_adversarial.py
python -m pytest -q tests/ -k "not ollama"
```

**Results on this branch:** 32 adversarial checks passed; full suite 182 passed, 4 skipped (optional fresh-commercial replay fixtures), 1 deselected (live Ollama). No browser, live-service, customer-record or private exam material involved. No spend.

Board: IntegrateAtlas13 rev6 was offered for independent review against `bbaff4a` with the byte-identical patch (sha256 `3b9445cabdab9c304a635b501d87808760662ab87b756aea3355db4a71360ec2`); this branch carries the same change rebased on the graduation-03 tree. No acceptance carried over; independent review remains the gate. Scope overlap with PiSceneClearance17 and the graduation examination: none - this gate verifies post-hoc render evidence against reference truth, not live scene state, exam scoring or delivery.

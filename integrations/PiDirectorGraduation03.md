# Pi Director Graduation 03

## Scope

Production 002 showed that the configurable factory could recreate an authored commercial. This release tests a different capability: a **student-selected direction, frozen before any rendering, with one separately scored revision**. It reuses OpenCinema's actual native stage, Character Studio speech/cypher, FFmpeg compositor and Apex byte-readback helper. It does not train a model or certify autonomous judgment.

- Student receives only client facts, authorized product geometry, capability descriptions and a plan contract. No example plan, storyboard, rubric, reference movie or examiner answers.
- All three shots require the student's own purpose, copy, presenter visibility, lens, target, movement and lighting. The current engine still requires three slots, product name in middle headline, 12–20 seconds, final hold >= 2.5 seconds, 720p/25 fps. This is bounded directing, not unrestricted composition. Its materials and box geometry are fixed by the authorized catalog.
- Skill cards describe **technical capabilities**, not Pi's certified Academy qualifications. The student must explain applicability and limits. No automatic skill promotion.
- The native renderer generates the editable project, movie, captions and truth sidecar. It checks all presentation timestamps and A/V start/duration. This is technical consistency, not independent pixel truth or visual creativity scoring.
- Retain the initial plan, render, score, feedback, revised plan, render and score. A revision must cite the frozen first score and feedback. Failed attempts remain in their directories.
- Apex delivery uses an actual local HTTP upload and byte-for-byte receiver readback. The local replay or copied media is not delivery. No automatic retry after an ambiguous upload. Saved receipt is historical, not a fresh live connection.
- No physical simulation, current-scene clearance, exact phoneme recognition, real customer actions, revenue, external publication of learner/answer files or graduation promotion.

## Operator protocol

Use Python with the existing OpenCinema dependencies, Node, FFmpeg/FFprobe. The exam runner imports the same canonical production tools; no new server is required.

Run `python opencinema/pilot/graduation/exam.py --help` for CLI. Use a new ignored local directory, preferably outside the repository. An examiner authors a previously unseen brief JSON with exactly these fields:

`id, client, product, audience, offer, call_to_action, constraint, budget_credits, product_plan`

The product_plan uses the existing v2 parts/critical_parts schema. No script or palette. The separate private rubric is an object with five string criteria:

`brief_fit, creative_direction, novel_constraint, mobile_readability, technical_quality`

Freeze the rubric and brief before exposing the student packet. Do not send the parent directory, examiner folder, prior recipe, or feedback to the student. Folder separation is **not OS-enforced isolation**; use a separate agent/session given only the student files, and keep the review workspace controlled by an independent examiner. The salted commitment binds the private rubric, learner inputs, mode and selected runtime source hashes; it is not an identity signature or comprehensive runtime attestation.

```powershell
$exam = 'opencinema/pilot/graduation/exam.py'
$run = '<private-new-directory>'
python $exam $run init --mode graduation --brief '<examiner-brief.json>' --rubric '<examiner-rubric.json>'
# Retain the printed commitment outside the writable run (e.g. coordinator Relay receipt).
$c = '<external commitment>'
# Deliver ONLY $run/student/{packet.json,plan-contract.json} to the student.
python $exam $run plan --commitment $c --input '<student-first-plan.json>'
# Independent operator records decision_checkpoint BEFORE any render.
python $exam $run render --commitment $c --checkpoint '<recorded decision_checkpoint>'
# Examiner watches the COMPLETE movie, checks phone playback at 360px and technical result,
# then writes an evidence-bearing review JSON. Record render_checkpoint outside the run.
python $exam $run score --commitment $c --checkpoint '<recorded render_checkpoint>' --input '<first-review.json>'
# Capture score_checkpoint before writing corrections.
python $exam $run feedback --commitment $c --checkpoint '<recorded first score_checkpoint>' --input '<feedback.txt>'
# Give the student only the first cut, its scored feedback and the required checkpoint hashes.
python $exam $run plan --revision 2 --commitment $c --input '<student-revised-plan.json>'
python $exam $run render --revision 2 --commitment $c --checkpoint '<recorded revision decision_checkpoint>'
python $exam $run score --revision 2 --commitment $c --checkpoint '<recorded revision render_checkpoint>' --input '<revision-review.json>'
python $exam $run status --commitment $c
# Explicit delivery only, if examiner authorizes this exact revision for local intake.
python $exam $run deliver --commitment $c --checkpoint '<recorded revision score_checkpoint>' --apex http://127.0.0.1:5189
```

The review JSON takes the reviewer label and a marks object: each of the five criteria contains integer `points` 0–4 and `evidence` describing actual observations, frame ranges or measurements. Scores range 0–20. An examiner should choose scoring specifics beforehand (0 absent, 1 major miss, 2 partial, 3 meets, 4 exceeds); a proposed graduation threshold is >=16/20 with no criterion below 2, novel constraint >=3, owner-approved independent assessment, and actual live delivery. The controller does not automatically award graduation even when all scores are high. A report file claiming a reviewer name is not authenticated. Keep external checkpoint hashes in Relay before each next phase; consistent rewriting of the entire local journal cannot be detected without those external pins. A student whose genuine model/session cannot be identified is an inconclusive examination, not a coordinator impersonation.

Full playback at 360px must retain face, product, essential text, CTA, and audio. Note when an element is not shown intentionally. Use the companion UI's existing **reference geometry**, **current scene unverified**, and **previous render** distinctions; contact-envelope overlap is **Undetermined**. Do not claim renderer independence from a same-renderer replay. Record cut 1 before feedback and cut 2 separately, even if score regresses.

## Local verification

- 17 state-machine and negative tests; synthetic render bytes are explicitly test-only. Includes stale packet, altered plan, duplicate/invalid skill or shot, wrong checkpoint, unchanged revision, revision before feedback, immutable first score, tampered movie, and control delivery refusal.
- Native coordinator-authored **technical control** (known prior product, not a Pi examination) used alternate shot direction: lenses 26/29/27 mm, camera move dolly-out on shot two, presenter absent/present/present. The native project preserved all those decisions.
- Actual 1280×720 voiced control: 362/362 exact video PTS, both streams 14.48 seconds, both start at zero, movie SHA-256 `23b82921374e14c93b625b0dca08356c8246e357ff0a356816411ef5ac3d7db0`. No quality score awarded. No actual commercial or private exam material committed.
- Local Ollama and Apex HTTP calls rejected by socket permissions in this execution environment. Actual student performance, independent grading, receiver readback and graduation are open. The operating board must use the current pickup and review revisions, not the copied historical reports.

Reproduce the known-product control only:

    python opencinema/pilot/graduation/control.py opencinema/data/new-control

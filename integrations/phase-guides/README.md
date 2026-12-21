# OpenCinema phase guides

An illustrated index of public, pinned phase evidence. A candidate ref, a published commit, an independent review and a live result are different milestones. Each diagram explains the change; it is not a screenshot or test artifact.

| Phase | GitHub state | Source |
| --- | --- | --- |
| [Production 002 · Reusable commercial factory](production-002/README.md) | Published technical control | [`9c24a01`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/9c24a01d2ce3295c28b3644990346f93f803461e) |
| [Companion 17.1 · Revision-bound exports](companion-17-1/README.md) | Published; live UI review pending | [`bc0702c`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bc0702c7859053d72d96ef0706fe0794c483a4fa) |
| [Director Graduation 03 · Blinded workflow](director-graduation-03/README.md) | Published controller; student result pending | [`7001ea8`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/7001ea88e6e5a8f2bcc80f157cbd048a6840bce5) |
| [Convergence 18 · Reviewed technical lanes](convergence-18/README.md) | Published technical integration | [`66e6b4c`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/66e6b4c0f36e9e2ed0f9a097a7fdb5938d84f03e) |
| [Atlas Graduation Replay 18 · Localized replay candidate](localized-replay-18/README.md) | Integrated optional module; sealed exam unchanged | [`bf412d6`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/bf412d6e615367aed0a53f02ad4d2df4bf13eabf) |
| [Gait Loop Transition 18 · Loop evidence candidate](gait-loop-18/README.md) | Integrated evidence; continuous clearance undetermined | [`3663cef`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/3663cefea66bc0c92b2501a297e1720532d3b08f) |
| [Clearance Renderer 19 · Native-motion correction](clearance-renderer-19/README.md) | Published; independent acceptance pending | [`084450d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/084450d9da1d7bec7168de5f0fa17e1a172252a2) |
| [Phase Handoff 20 · Illustrated convergence and verification](phase-handoff-20/README.md) | Technical integration; independent acceptance pending | [`084450d` parent](https://github.com/eyeoverthink/kwant-workspace-backup/commit/084450d9da1d7bec7168de5f0fa17e1a172252a2) |
| [Clearance Clipspan 20 · Clip-boundary span correction](clearance-clipspan-20/README.md) | Candidate branch; independent review pending | [`a2f8a0d`](https://github.com/eyeoverthink/kwant-workspace-backup/commit/a2f8a0d73da4cc44a9bb527e458e9ea9789846f1) |

## Required handoff for every new phase

1. Push the source, tests and documentation to the intended GitHub repository and branch. In the handoff, include the exact commit, compare link and ticket/revision. Verify the remote readback; do not describe a review branch as merged.
2. Add a phase README and link it from this index. Document the previous behavior, the additions, why they matter, how to run the checks, results and skips, what remains unverified, and who owns the next decision.
3. Include at least one captioned, accessible diagram, before/after, or authorized screenshot that explains the additions. Label explanatory visuals, synthetic examples and measured evidence differently.
4. Keep private exam materials, credentials, customer data and unapproved media out of public Git. Never replace a frozen exam or a previous phase's evidence to make a newer run look complete.
5. Separate builder reports, independent review, live deployment/readback and acceptance. If a phase has not shipped, record the missing gate rather than counting it as delivered.

From repository root, run `python tools/verify-phase-guides.py` before offering a new phase. The gate checks index, full commit pins, structured evidence links, sections, and accessible local illustrations; it does not certify the evidence or remote state. A reviewer must verify remote readback separately.

# Pi production follow-through

The integration candidate starts at 76379fdb01ac185caea5a08deb492eba910281d3, which has the same Git tree as the original commercial integration worktree. The verified sample is the fictional Juniper & Rail pilot.

## Candidate source

- The Atlas submission adds native decoded-pixel evidence and exact presentation timestamps. Its fleet patch is f66d988d3762c8a7f7f20f38891d48e2b2320f1501ba88953dafff43c3b82f56.
- The gait adapter was offered at Relay revision 4. Its fleet patch is 1bc2648f8a467ee008116fd0bf65ff5b7bdf65ec4fddc650d814554078280e16. The software renderer samples reference root motion. The clearance evidence applies to the pinned PiLanding07 r5 take and the original guard geometry. Browser skeletal animation remains a separate capability.
- A reference rehearsal keeps its source binding through saved project validation. The native exporter rejects a truncated rehearsal or any frame rate that skips a cue. The integration tool checks decoded pixels against the expected draw.
- A live Apex intake exercise on an isolated local companion used the already published synthetic commercial. The Library returned the exact submitted MP4 with SHA-256 1b80807f2527aa2d28c67d9dd42d31bca075bf2b2453554ef971adba6b4eda5d. The commercial has 401 exact presentation timestamps, H.264 video, and AAC audio. Both streams start at zero and end at 16.04 seconds. The approved local recordings were re-analyzed for the render.

## Reproduce

From the OpenCinema folder, with FFmpeg and FFprobe on PATH:

    python -m pytest -q tests/test_cypher_import.py tests/test_atlas_adversarial.py tests/test_gait_tracks.py
    python pilot/tools/integrate_cypher.py ../deliverables/pi-director/commercial-r3.json ../flow/original/flipbook_project_bundle.json --out exports/pi-reference-candidate --render

The reference rehearsal used 17 cues, and all 92 rehearsal frames were verified against decoded pixels. The preceding commercial retains its own speech. The Flow rehearsal uses the local Pi atlas. The receipt records the source atlas and audio as unavailable and speech alignment as unverified.

For Apex, use the reproduction and readback commands in [Pi Commercial Studio 15](../opencinema/pilot/COMMERCIAL15.md), after reviewing the candidate. Keep generated Library and simulation databases local.

## Review status

The live readback establishes transport and byte equivalence for that item. Independent review of the combined candidate, production promotion, and customer acceptance remain separate. Relay remains the authority for lane review.

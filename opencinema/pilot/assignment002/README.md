# Pi Commercial Studio — Production Assignment 002

Morrow Desk is a fictional client. Its Dock Set commission asks Pi to introduce a modular organizer for compact desks, show the cork catchall, blue pen rest and mint cable dock, and invite viewers to the design fair. The brief and new slate set give Pi a different product and visual problem from the Juniper & Rail coffee pilot.

- [Final MP4 with voice](../../../deliverables/pi-assignment-002/commercial-r3.mp4)
- [Editable OpenCinema project](../../../deliverables/pi-assignment-002/commercial-r3.json) and [captions](../../../deliverables/pi-assignment-002/commercial-r3.srt)
- [Commercial examination](../../../deliverables/pi-assignment-002/exam-r3.json) and [production receipt](../../../deliverables/pi-assignment-002/production-receipt.json)
- [Brief](brief.json), [creative direction and editorial history](direction.json), and [reusable tool recipe](../../../deliverables/pi-assignment-002/tool-recipe.json)

## Direction and performance

A local Ollama model chose a product-led opening and wider product framing. Its draft and subsequent revisions needed editorial help. The final script uses the model's opening and a separately generated product line. Codex completed the title copy and matched the closing voice line to the client's invitation. The assembled direction is recorded in [direction.json](direction.json).

OpenCinema renders three shots with Pi's existing 16-cell atlas, new local Windows stock speech, and acoustic viseme timing from Character Studio. Blinks are composed into the expression track. The project embeds the atlas and synthesized speech for editable playback. The three-dimensional set uses procedural desk geometry.

## Reproduce

From **opencinema**, with the existing backend dependencies, Node.js, FFmpeg and FFprobe available, run this on Windows with the Microsoft David Desktop voice installed.

~~~powershell
& .venv/Scripts/python.exe pilot/tools/assignment002.py --out exports/morrow-desk-review --direction pilot/assignment002/direction.json
~~~

Use a fresh output directory for each run. The recorded direction works offline. Omit the direction argument to ask the local Ollama model for new copy and camera choices. After two failed editorial passes the runtime uses the approved copy and carries forward the model's valid shot choices. If Ollama is unavailable, the recorded direction provides a reproducible path to the same production steps.

The recipe covers the supplied Morrow Desk product. Using it for a new product requires replacing the procedural set, product visibility list and copy requirements. Current mouth shapes are acoustic estimates. The automated examination measures timing, audibility, card text and product visibility. Independent review should judge speech articulation, visual quality and whether the spot answers the brief.

## Deliver a review copy

Append **--apex http://127.0.0.1:14975** with your local Apex companion's actual port, or use the exact delivered media and its receipt.

~~~powershell
& .venv/Scripts/python.exe pilot/tools/apex_handoff.py ../deliverables/pi-assignment-002/production-receipt.json --commercial
~~~

The handoff rechecks the packaged files and decoded frame timestamps before sending. Add **--send --apex http://127.0.0.1:14975** to create a Library review copy and verify the bytes returned by Apex.

The run emits six Academy exercises with separate examiner labels, an isolated simulated ledger, and a tool recipe. The public learner folder includes the stills and prompts. Review status stays pending. The simulation uses studio credits and records zero customer sales.

"""Verify the exact imported artifacts and the supplied Flow timeline."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]


def read(name):
    return json.loads((ROOT / name).read_bytes())


def verify():
    manifest = read("migration-sha256.json")
    if "--index" in sys.argv:
        def data(path):
            return subprocess.check_output(["git", "-C", str(ROOT), "show", f":{path}"])
    else:
        def data(path):
            return (ROOT / path).read_bytes()

    mismatches = []
    for name, expected in manifest.items():
        if hashlib.sha256(data(name)).hexdigest() != expected:
            mismatches.append(name)
    if mismatches:
        raise ValueError(f"Migration mismatch in {mismatches}")

    base = "flow/original/"
    cypher = read(base + "cypher_sequence.json")
    sprites = read(base + "sprite_manifest.json")
    cells = sprites["cells"]
    grid = sprites["grid"]
    assert (grid["rows"], grid["cols"], grid["cell_size_px"]) == (4, 4, 256)
    assert len(cells) == 16
    assert cypher["step_count"] == len(cypher["timeline"]) == 17
    end = 0
    for entry, token in zip(cypher["timeline"], cypher["cypher"].split(), strict=True):
        match = re.fullmatch(r"([A-D])([1-4]):(\d+)", token)
        row, col, duration = match.groups()
        assert row + col == entry["cellId"]
        assert duration == str(entry["durationMs"])
        assert entry["startMs"] == end
        assert entry["cropRect"] == [(int(col) - 1) * 256, ("ABCD".index(row)) * 256, 256, 256]
        end += entry["durationMs"]
    assert end == cypher["total_duration_ms"] == 3660
    for bundle in ("flipbook_project_bundle.json", "flipbook_project_bundle (1).json",
                   "flipbook_project_bundle (1) - Copy.json", "flipbook_project_bundle_pasted.json"):
        imported = read(base + bundle)
        assert imported["tts_script"] == cypher["tts_script"]
        assert imported["cypher_sequence"] == {key: cypher[key] for key in ("cypher", "total_duration_ms", "step_count", "timeline")}
        assert imported["sprite_manifest"]["cells"] == cells

    pilot = "deliverables/pi-director/"
    exam = read(pilot + "exam-r3.json")
    assert exam["verdict"] == "pass" and len(exam["checks"]) == 8 and all(exam["checks"].values())
    for name, key in (("commercial-r3.mp4", "movie_sha256"), ("commercial-r3.json", "project_sha256"),
                      ("commercial-r3.truth.jsonl", "truth_sha256")):
        assert hashlib.sha256(data(pilot + name)).hexdigest() == exam[key]
    print(f"Verified {len(manifest)} imported files, 17 Flow cues, 16 cells, and the final commercial's examination.")


if __name__ == "__main__":
    verify()

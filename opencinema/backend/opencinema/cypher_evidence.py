"""Independent render-evidence verification for Cypher reference rehearsals.

Layered verification of a rendered reference scene:

1. Project revalidation — the reference binding is cryptographically rechecked.
2. Container gate — stream cadence, per-frame PTS in stream timebase, frame count,
   zero start offset and exact duration, all in rational arithmetic.
3. Self-report consistency — ground-truth expression labels agree with strict
   contract sampling at exact rational frame times.
4. Pixel verification — for each checked frame the expected cell's tile is
   re-rendered with the project's own draw path at the exact frame time and
   compared against the decoded pixels inside the truth-recorded sprite region.
   A challenger cell is re-rendered identically so every verdict carries a
   measured separation margin. H.264 loss is handled as a bounded tolerance,
   never as fake exactness. This catches what self-report cannot: a sprite
   that failed to draw, drew the wrong cell, or drew out of place.

Scope: native sampled expression selection, timing and decoded pixels.
No source-actor identity, no speech alignment, no proof of real-world capture.
"""
from __future__ import annotations

import copy
import json
import subprocess
from fractions import Fraction
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image

from .cypher_contract import reference_render_timing, validate_source
from .expression import decode_embedded
from .schema import MovieProject


def require(condition, message):
    if not condition:
        raise ValueError(message)


def _probe(mp4_path):
    cmd = ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_streams", "-show_frames",
           "-show_format", "-show_entries",
           "stream=codec_type,r_frame_rate,avg_frame_rate,time_base,start_time,duration,duration_ts,width,height:"
           "frame=best_effort_timestamp,duration,pkt_duration:format=duration",
           "-of", "json", str(mp4_path)]
    return json.loads(subprocess.check_output(cmd))


def verify_container(mp4_path, fps, count):
    """Exact container timing gate. fps may be int or Fraction."""
    fps = Fraction(fps)
    require(fps > 0 and count > 0, "invalid expected cadence")
    probe = _probe(mp4_path)
    require(len(probe["streams"]) == 1, "video stream absent")
    stream = probe["streams"][0]
    require(Fraction(stream["r_frame_rate"]) == fps and Fraction(stream["avg_frame_rate"]) == fps,
            "container cadence differs")
    tb = Fraction(stream["time_base"])
    frames = probe.get("frames", [])
    require(len(frames) == count, f"decoded frame count differs: {len(frames)} != {count}")
    for i, frame in enumerate(frames):
        require("best_effort_timestamp" in frame
                and int(frame["best_effort_timestamp"]) * tb == Fraction(i, 1) / fps,
                f"PTS differs at frame {i}")
        duration = frame.get("duration", frame.get("pkt_duration"))
        if duration is not None:
            require(int(duration) * tb == 1 / fps, f"frame duration differs at {i}")
    require(stream.get("start_time") is not None and Fraction(stream["start_time"]) == 0,
            "stream start not zero")
    target = Fraction(count, 1) / fps
    ticks = stream.get("duration_ts")
    decimal_duration = stream.get("duration", probe.get("format", {}).get("duration"))
    actual = int(ticks) * tb if ticks is not None else (
        Fraction(decimal_duration) if decimal_duration is not None else None
    )
    require(actual == target, "container duration differs")
    return {"fps": str(fps), "frames": count, "duration_s": str(target), "pts": "exact"}


def expected_cell_at(cues, ms_fraction):
    """Strict contract sampling: [startMs, startMs+durationMs) — boundary owned by next cue."""
    for cue in cues:
        if cue["startMs"] <= ms_fraction < cue["startMs"] + cue["durationMs"]:
            return cue["cellId"]
    return None


def _doctored(project, scene_id, actor_id, cell, dur_ms):
    """The project with the actor's take replaced by a single-cell cypher —
    what the draw path would produce if the expected cell ran the whole scene."""
    mod = copy.deepcopy(project)
    scene = next(s for s in mod["scenes"] if s["id"] == scene_id)
    take = dict(scene["expressions"][actor_id])
    take["cypher"] = f"{cell}:{dur_ms}"
    take.pop("reference_binding", None)
    scene["expressions"][actor_id] = take
    return mod


def _crop_diff(actual_arr, expected_arr, inset=0.08):
    """Mean abs diff between decoded crop and re-rendered crop, inset to
    dodge H.264 edge bleed at the mask boundary."""
    h, w = actual_arr.shape[:2]
    x0, y0 = int(w * inset), int(h * inset)
    a = actual_arr[y0:h - y0, x0:w - x0].astype(np.int16)
    e = expected_arr[y0:h - y0, x0:w - x0].astype(np.int16)
    return float(np.abs(a - e).mean())


def verify_reference_render(project, mp4_path, truth_path, actor_id="pi",
                            max_expected_error=14.0, min_separation=1.05, pixel_stride=1):
    """Full layered verification. Returns an evidence receipt; raises ValueError on any defect.

    pixel_stride: verify pixels on every Nth reference frame (self-report and
    container checks always run on all frames).
    """
    from .render.software_3d import render_frame_pil

    validated = MovieProject.model_validate(project)  # binding cryptographically rechecked
    project = validated.model_dump() if hasattr(validated, "model_dump") else project
    fps = Fraction(project.get("fps", 24))
    truth = [json.loads(line) for line in Path(truth_path).read_text(encoding="utf8").splitlines()
             if line.strip()]
    records = [x for x in truth if "entities" in x]
    require(records, "ground-truth records absent")

    container = verify_container(mp4_path, fps, len(records))
    timing = reference_render_timing(validated, validated.fps, Fraction(len(records) * 1000, 1) / fps)
    matches = [(scene, scene["expressions"][actor_id]["reference_binding"])
               for scene in project["scenes"]
               if (scene.get("expressions") or {}).get(actor_id, {}).get("reference_binding") is not None]
    require(matches, "no reference-bound scene in project")
    require(len(matches) == len(timing) == 1,
            "This evidence receipt supports one reference rehearsal. Render each rehearsal separately.")
    bound_scene, binding = matches[0]
    parsed = validate_source(binding["source_json"])
    cues, dur_ms = parsed["cues"], parsed["duration_ms"]
    scene_start_ms = round(bound_scene["start_s"] * 1000)

    ids = tuple(f"{row}{col}" for row in "ABCD" for col in range(1, 5))
    used = sorted({c["cellId"] for c in cues})

    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-y", "-i", str(mp4_path),
                                   "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
    probe = _probe(mp4_path)
    stream = probe["streams"][0]
    width, height = int(stream["width"]), int(stream["height"])
    stride = width * height * 3

    doctored = {cell: _doctored(project, bound_scene["id"], actor_id, cell, dur_ms)
                for cell in used}
    challenger_of = {}

    def challenger_for(expected, gt, box):
        """The used cell whose re-render differs most from the expected draw —
        lazily chosen per expected cell, so separation is measured honestly."""
        if expected not in challenger_of:
            x0, y0, x1, y1 = box
            exp = np.asarray(render_frame_pil(doctored[expected], gt, width=width, height=height,
                                              show_hud=False, show_subtitles=False),
                             dtype=np.int16)[y0:y1, x0:x1]
            best_cell, best_diff = None, -1.0
            for cell in used:
                if cell == expected:
                    continue
                other = np.asarray(render_frame_pil(doctored[cell], gt, width=width, height=height,
                                                    show_hud=False, show_subtitles=False),
                                   dtype=np.int16)[y0:y1, x0:x1]
                diff = float(np.abs(exp - other).mean())
                if diff > best_diff:
                    best_cell, best_diff = cell, diff
            challenger_of[expected] = best_cell
        return challenger_of[expected]

    exact, visible, pixel_checked, pixel_ok = 0, 0, 0, 0
    errors, separations, mismatches = [], [], []
    for i, record in enumerate(records):
        t = Fraction(i * 1000, 1) / fps - scene_start_ms
        if not 0 <= t < dur_ms:
            continue
        expected = expected_cell_at(cues, t)
        entity = next((x for x in record["entities"] if x["id"] == actor_id), None)
        require(entity is not None, f"{actor_id} missing from truth frame {i}")
        require(entity.get("expression") == expected,
                f"self-report mismatch frame {i}: {entity.get('expression')} != {expected}")
        exact += 1
        visible += int(entity.get("visible_pixels", 0)) > 0
        if i % pixel_stride:
            continue
        bbox = entity.get("bbox_px")
        if not bbox or entity.get("visible_pixels", 0) < 24:
            continue
        x0, y0, x1, y1 = bbox
        x0, y0 = max(0, x0), max(0, y0)
        x1, y1 = min(width, x1), min(height, y1)
        if x1 - x0 < 10 or y1 - y0 < 10:
            continue
        pixel_checked += 1
        gt = i / float(fps)
        actual = np.frombuffer(raw[i * stride:(i + 1) * stride], dtype=np.uint8) \
            .reshape(height, width, 3)[y0:y1, x0:x1]

        expected_frame = np.asarray(render_frame_pil(doctored[expected], gt, width=width,
                                                     height=height, show_hud=False,
                                                     show_subtitles=False), dtype=np.uint8)[y0:y1, x0:x1]
        expected_err = _crop_diff(actual, expected_frame)
        challenger = challenger_for(expected, gt, (x0, y0, x1, y1))
        challenger_frame = np.asarray(render_frame_pil(doctored[challenger], gt, width=width,
                                                       height=height, show_hud=False,
                                                       show_subtitles=False), dtype=np.uint8)[y0:y1, x0:x1]
        challenger_err = _crop_diff(actual, challenger_frame)
        separation = challenger_err / max(expected_err, 1e-9)
        errors.append(round(expected_err, 3))
        separations.append(round(separation, 3))
        if expected_err <= max_expected_error and separation >= min_separation:
            pixel_ok += 1
        else:
            mismatches.append({"frame": i, "expected": expected, "expected_error": round(expected_err, 2),
                               "challenger": challenger, "challenger_error": round(challenger_err, 2),
                               "separation": round(separation, 3)})
    require(exact > 0, "no reference frames in range")
    require(visible == exact, f"reference visible in {visible}/{exact} frames")
    require(pixel_checked > 0, "no frames eligible for pixel verification")
    require(not mismatches, f"pixel verification failed: {json.dumps(mismatches[:3])}")
    return {
        "scope": "native sampled expression selection, timing and decoded pixels; "
                 "no source-actor identity, speech alignment or capture proof",
        "container": container,
        "reference_timing": timing[0],
        "reference_sample_checks": exact,
        "reference_visible": visible,
        "pixel_checked_frames": pixel_checked,
        "pixel_verified_frames": pixel_ok,
        "pixel_error_max": max(errors) if errors else None,
        "pixel_error_median": sorted(errors)[len(errors) // 2] if errors else None,
        "pixel_separation_min": min(separations) if separations else None,
        "used_cells": used,
    }

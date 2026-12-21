"""Direct, render and examine the desk-accessory commission in OpenCinema."""
from __future__ import annotations

import argparse
from copy import deepcopy
import json
import math
from pathlib import Path
import sqlite3
import subprocess

from academy import build as build_academy
from apex_handoff import prepare_commercial, submit
from direct_assignment import MODEL, editorial_review, polish
from examine import examine
from produce import ROOT, asset, block, expressive_cypher, load, put, render_project_mp4
from register import register, snapshot
from run_commercial import sha, verify_container
from opencinema.cypher_contract import PI_REFERENCE_SHA256
from opencinema.schema import check_project_id, normalize_scene_language

WORKSPACE = ROOT.parent
DEFAULT_BRIEF = ROOT / "pilot/assignment002/brief.json"
PART_IDS = ("dock-catchall", "dock-pen-rest", "dock-cable")
DIRECTION_FILE = DEFAULT_BRIEF.with_name("direction.json")


def validate_brief(brief):
    check_project_id(brief["id"])
    if brief.get("simulation") is not True:
        raise ValueError("This tool operates on fictional assignments.")
    for key, length in (("client", 32), ("product", 32), ("offer", 120), ("call_to_action", 40)):
        value = brief.get(key)
        if not isinstance(value, str) or not value.strip() or len(value) > length:
            raise ValueError(f"Invalid brief text for {key}.")
    if type(brief.get("budget_credits")) is not int or brief["budget_credits"] < 26:
        raise ValueError("The assignment requires at least 26 simulated credits.")
    expected = load(DEFAULT_BRIEF)
    if any(brief.get(key) != expected[key] for key in ("client", "product", "offer", "must_show", "call_to_action")):
        raise ValueError("This set and the approved copy are specific to the Morrow Desk commission.")


def selected_skills(plan):
    return [plan["strategy"], plan["framing"], "audio-driven-cypher", "native-cinema", "decoded-media-review"]


def build_set():
    """Desk and three individually identified product modules in world-space metres."""
    props = [
        block("cyclorama", "Slate cyclorama", [-.20, 1.58, -1.59], [11, 5, .09], "#3f516a"),
        block("pack-aim", "Product shot centre", [-.10, 1.04, -1.72], [.01, .01, .01], "#222c3f"),
        block("desk", "Warm ash desk top", [1.07, .57, .34], [2.52, .15, 1.22], "#b7825e"),
        block("desk-edge", "Bookmatched front apron", [1.07, .50, .90], [2.52, .10, .072], "#8d603f"),
        block("desk-leg-left", "Left desk support", [.02, .25, .77], [.12, .50, .14], "#684b3d"),
        block("desk-leg-right", "Right desk support", [2.12, .25, .77], [.12, .50, .14], "#684b3d"),
        block("dock-catchall", "Cork catchall", [.55, .71, .46], [.52, .13, .42], "#c18e62", glow=.03),
        block("cork-inlay", "Recessed catchall surface", [.55, .78, .46], [.41, .025, .31], "#614836", glow=.02),
        block("cork-lip-left", "Catchall left edge", [.31, .81, .46], [.045, .09, .42], "#ce9e71", glow=.04),
        block("cork-lip-right", "Catchall right edge", [.79, .81, .46], [.045, .09, .42], "#ce9e71", glow=.04),
        block("cork-lip-front", "Catchall front edge", [.55, .785, .655], [.51, .057, .034], "#d1a27a", glow=.04),
        block("cork-lip-back", "Catchall back edge", [.55, .812, .267], [.51, .10, .035], "#b68256", glow=.04),
        block("dock-pen-rest", "Blue pen rest", [1.13, .715, .56], [.48, .145, .31], "#5778ac", glow=.09),
        block("pen-one", "Graphite pen", [1.10, .815, .615], [.35, .038, .042], "#202733", rotation=.06),
        block("pen-two", "Copper pen", [1.12, .82, .494], [.33, .042, .043], "#d47a57", rotation=.06),
        block("dock-cable", "Mint-green cable dock", [1.60, .797, .43], [.30, .31, .29], "#67b5a8", glow=.08),
        block("dock-slot", "Cable dock channel", [1.60, .92, .581], [.16, .055, .013], "#203644", glow=.01),
        block("dock-wire", "Loop end seated in dock", [1.60, 1.02, .55], [.026, .19, .026], "#dce7e7", glow=.16),
    ]
    for i in range(5):
        props.append(block(f"panel-seam-{i}", "Backdrop seam", [-1.6 + .54 * i, 1.65, -1.48],
                           [.018, 3.4, .025], "#70839e", glow=.18))
    return props


def make_project(brief, plan, voices, atlas_uri, revision=3):
    actor = {
        "id": "pi", "name": "Pi", "role": "Commercial director and presenter",
        "appearance": "Fedora and trimmed goatee", "wardrobe": "Charcoal fedora", "voice": "Microsoft David Desktop",
        "base_position": [.84, .10, -.13],
        "expression_atlas": {"png": atlas_uri, "height_m": 1.78, "center_y_m": 1.68},
    }
    names = ("A place for the essentials", "See the Dock Set", "Visit the design fair")
    lens = [29 if plan["strategy"] == "product-led" else 35, 26 if plan["framing"] == "overview" else 30, 28]
    scenes = []
    for i, (copy, name) in enumerate(zip(plan["script"], names, strict=True)):
        scene_id = f"S{i+1:02}"
        voiced = voices[scene_id]
        audio_ms = voiced["take"]["duration"]
        # Round up to integral movie frames; the visual continues through the tail of each WAV.
        duration = max(4.0, math.ceil((audio_ms + 330) / 40) / 25)
        scenes.append({
            "id": scene_id, "scene": name, "duration": duration,
            "world": {"environment": "noir_studio", "volumetric_fog": False},
            "camera": {"target": "pack-aim" if i == 1 else "cyclorama", "move_id": "static_shot", "lens": lens[i]},
            "lighting": {"style": "soft neutral desk light", "key_intensity": 5.1, "ambient_intensity": 1.22,
                         "rim_intensity": 2.6, "key_pos": [2.5, 4.5, 5.8]},
            "characters": [{"id": "pi", "action": "present", "emotion": "warm"}] if i != 1 else [],
            "dialogue": copy["line"], "speaker_id": "pi", "voice_wav": voiced["voice_wav"],
            "expressions": {"pi": {"cypher": expressive_cypher(voiced["take"])}} if i != 1 else {},
            "screen_title": {
                "theme": "slate", "brand": brief["client"].upper(), "headline": copy["headline"],
                "detail": copy["detail"], "action": plan["cta"] if i == 2 else "",
            },
        })
    result = normalize_scene_language({
        "schema_version": "opencinema/v1", "project_id": f'{brief["id"]}-r{revision}',
        "title": f'{brief["client"]} | {brief["product"]}', "logline": brief["offer"],
        "fps": 25, "resolution": "720p", "grade_preset": "neutral_rec709",
        "characters": [actor], "objects": build_set(), "scenes": scenes,
    })
    if not result.validation["valid"]:
        raise ValueError(result.validation["errors"])
    return result.model_dump(mode="json")


def update_training_record(folder, brief, exam, direction):
    db_file = folder / "pi-business.sqlite3"
    legacy = WORKSPACE / "deliverables/pi-director"
    with sqlite3.connect(db_file) as db:
        register(db, legacy, load(ROOT / "pilot/brief.json"))
        with db:
            for phase, cost in (("direction", -4), ("voice", -5), ("production", -12), ("examination", -5)):
                db.execute("INSERT OR IGNORE INTO ledger VALUES (?,?,?)", ("pi", f'{brief["id"]}:{phase}', cost))
            db.execute("INSERT OR IGNORE INTO productions VALUES (?,?,?,?,?)",
                       ("pi", brief["id"], 3, exam["verdict"], json.dumps(exam)))
            db.execute("INSERT OR IGNORE INTO inventory VALUES (?,?,?)",
                       ("pi", "desktop-product-commercial", "Reusable three-shot desk accessory recipe"))
            db.execute("INSERT OR IGNORE INTO memory VALUES (?,?,?)",
                       ("pi", brief["id"], "Match the spoken invitation and the on-screen call to action. "
                        "Check that every named product part is visible in the product shot."))
            db.execute("INSERT OR IGNORE INTO education VALUES (?,?,?,?)",
                       ("pi", "Present a modular desk accessory", "Technical checks passed", exam["movie_sha256"]))
        state = snapshot(db)
    state["selected_skills"] = selected_skills(direction)
    put(folder / "pi-business.json", state)


def direct(brief, model):
    plan, history = polish(brief, model)
    mode = "new-local-direction"
    if plan is None:
        # The set and approved copy are bound to the commission in validate_brief.
        plan = deepcopy(load(DIRECTION_FILE)["plan"])
        for draft in history:
            candidate = draft["direction"]
            if (isinstance(candidate, dict) and candidate.get("strategy") in ("host-led", "product-led")
                    and candidate.get("framing") in ("overview", "detail")):
                plan.update(strategy=candidate["strategy"], framing=candidate["framing"])
                plan["rationale"] = "Use Pi's opening and framing choices with factual, approved product copy."
                break
        mode = "model-direction-with-approved-copy"
        history.append({"pass": "approved copy", "direction": plan})
    feedback = editorial_review(brief, plan)
    if feedback:
        raise ValueError(" ".join(feedback))
    return {"model": model, "engine": "ollama", "plan": plan, "editorial_history": history, "mode": mode}


def run(brief_path, out, *, direction_path=None, model=MODEL, apex=None):
    brief = load(brief_path)
    validate_brief(brief)
    out.mkdir(parents=True, exist_ok=False)
    put(out / "recipe.json", brief)
    if direction_path:
        frozen = load(direction_path)
        critique = editorial_review(brief, frozen["plan"])
        if critique:
            raise ValueError(" ".join(critique))
        direction = {**frozen, "mode": "replayed-direction"}
    else:
        direction = direct(brief, model)
    plan, history = direction["plan"], direction["editorial_history"]
    put(out / "creative-direction.json", direction)
    script = [{"id": f"S{i+1:02}", **shot} for i, shot in enumerate(plan["script"])]
    speech_script = out / "speech-script.json"
    put(speech_script, {**brief, "script": script})
    takes_path = out / "voice-takes.json"
    subprocess.run(["node", str(ROOT / "pilot/tools/voice.mjs"), str(WORKSPACE / "character-studio/engine"),
                    str(speech_script), str(takes_path)], check=True, timeout=180)
    atlas = ROOT / "pilot/assets/pi-256.png"
    if sha(atlas) != PI_REFERENCE_SHA256:
        raise ValueError("Pi's reference atlas does not match the stored fixture.")
    takes = load(takes_path)
    project = make_project(brief, plan, takes, asset(atlas, "image/png"))
    put(out / "commercial-r3.json", project)
    movie = out / "commercial-r3.mp4"
    render_project_mp4(project, width=1280, height=720, out_filename=movie.name, exports_dir=out,
                       renders_dir=out / "render-work", ground_truth=True, enable_tts=False)
    timing = verify_container(movie, project)
    exam = examine(out, 3, brief, product_ids=PART_IDS, offer_terms=(brief["product"],))
    put(out / "exam-r3.json", exam)
    if exam["verdict"] != "pass":
        raise ValueError(f"Automated examination requested revision. See {out / 'exam-r3.json'}.")
    build_academy(out, product_name="organizer module")
    update_training_record(out, brief, exam, plan)
    put(out / "tool-recipe.json", {
        "schema": "pi-commercial-tool/1", "recipe": "recipe.json", "direction": "creative-direction.json",
        "entrypoint": "opencinema/pilot/tools/assignment002.py", "skill_status": "technical-review-pending",
        "skills": selected_skills(plan), "pattern": "introduce the organizer, demonstrate the three parts, invite the viewer",
        "review_rule": "Keep the organizer parts visible and preserve the client's spoken and on-screen invitation.",
    })
    components = (
        "pilot/tools/assignment002.py", "pilot/tools/direct_assignment.py", "pilot/tools/voice.mjs",
        "pilot/tools/examine.py", "pilot/tools/academy.py", "backend/opencinema/render/compositor.py",
    )
    put(out / "component.json", {"schema": "pi-commercial-component/1",
                                "files": {name: sha(ROOT / name) for name in components}})
    artifacts = ("commercial-r3.mp4", "commercial-r3.json", "commercial-r3.srt", "commercial-r3.truth.jsonl",
                 "recipe.json", "exam-r3.json", "tool-recipe.json", "component.json", "creative-direction.json",
                 "pi-business.json", "academy/learner/questions.json")
    receipt = {
        "schema": "pi-commercial-production/1", "status": "local-technical-pass-review-pending",
        "assignment": "002", "simulation": True, "customer_sales": 0,
        "timing": timing, "exam_passes": sum(exam["checks"].values()), "exam_total": len(exam["checks"]),
        "voice_sources": {id_: data["source"] for id_, data in takes.items()},
        "direction_mode": direction["mode"], "editorial_attempts": len(history),
        "asset_manifest": {name: sha(out / name) for name in artifacts},
        "gate": "hold",
    }
    receipt_path = out / "production-receipt.json"
    put(receipt_path, receipt)
    if apex:
        payload, digest = prepare_commercial(receipt_path)
        delivery = submit(payload, digest, apex)
        put(out / "apex-local-readback.json", delivery)
        receipt["apex"] = {"status": delivery["status"], "scope": delivery["scope"], "sha256": delivery["sha256"]}
        put(receipt_path, receipt)
    return receipt


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--brief", type=Path, default=DEFAULT_BRIEF)
    cli.add_argument("--out", type=Path, required=True)
    cli.add_argument("--direction", type=Path)
    cli.add_argument("--model", default=MODEL)
    cli.add_argument("--apex", help="Explicit local Apex companion URL for review-only upload and readback.")
    args = cli.parse_args()
    print(json.dumps(run(args.brief, args.out, direction_path=args.direction, model=args.model, apex=args.apex), indent=2))


if __name__ == "__main__":
    main()

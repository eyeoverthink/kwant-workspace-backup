"""Project revision receipts: exact saved snapshot, not asset or media authenticity."""
import copy
import io
import json
import shutil
import sqlite3

import pytest
from PIL import Image
from fastapi import HTTPException
from backend import main
from backend.opencinema.db import Database
from backend.opencinema.project_revision import project_sha256
from backend.opencinema.schema import normalize_scene_language
from backend.opencinema.render.compositor import (
    start_frame_session, save_session_frame, finish_frame_session,
)


def fixture_project():
    return normalize_scene_language({
        "schema_version": "opencinema/v1",
        "project_id": "companion-check",
        "title": "Initial",
        "fps": 25,
        "characters": [{"id": "pi", "name": "Pi"}],
        "scenes": [{"id": "S01", "duration": 1, "camera": {"target": "pi"}}],
    }).model_dump(mode="json")


def test_digest_key_order_and_revision():
    project = fixture_project()
    assert project_sha256(project) == project_sha256(json.loads(json.dumps(project, sort_keys=True)))
    edited = copy.deepcopy(project)
    edited["scenes"][0]["camera"]["target"] = "different"
    assert edited["project_id"] == project["project_id"]
    assert project_sha256(edited) != project_sha256(project)


def test_native_receipt_and_same_id_conflict(tmp_path, monkeypatch):
    if not shutil.which("ffmpeg"):
        pytest.skip("FFmpeg required")
    dbpath = tmp_path / "project.db"
    monkeypatch.setattr(main, "db", Database(dbpath))
    monkeypatch.setattr(main, "EXPORTS_DIR", tmp_path / "exports")
    monkeypatch.setattr(main, "RENDERS_DIR", tmp_path / "renders")
    project = fixture_project()
    main.db.save_project(project)
    pid = project["project_id"]
    digest = main.api_get_project(pid)["project_sha256"]
    req = main.RenderRequest(width=160, height=90, max_duration_s=.2,
                             enable_tts=False, expected_project_sha256=digest)
    result = main.api_render_mp4(pid, req)["render"]
    assert result["project_sha256"] == digest
    assert result["project_sha256_scope"] == "native-render-input-project"
    with sqlite3.connect(dbpath) as db:
        details = json.loads(db.execute("SELECT details_json FROM render_jobs").fetchone()[0])
    assert details["project_sha256"] == digest
    project["title"] = "Edited under same ID"
    main.db.save_project(project)
    assert main.api_get_project(pid)["project_sha256"] != digest
    with pytest.raises(HTTPException) as error:
        main.api_render_mp4(pid, req)
    assert error.value.status_code == 409
    with sqlite3.connect(dbpath) as db:
        assert db.execute("SELECT count(*) FROM render_jobs").fetchone()[0] == 1


def test_browser_receipt_disclaims_pixel_provenance(tmp_path):
    if not shutil.which("ffmpeg"):
        pytest.skip("FFmpeg required")
    project = fixture_project()
    exports = tmp_path / "exports"
    exports.mkdir()
    sess = start_frame_session(project, 160, 90, 25, exports, tmp_path / "renders")
    raw = io.BytesIO()
    Image.new("RGB", (160, 90), (60, 70, 80)).save(raw, format="PNG")
    for i in range(13):
        save_session_frame(sess["session_id"], i, raw.getvalue(), "png")
    result = finish_frame_session(sess["session_id"], enable_tts=False)
    assert result["project_sha256"] == sess["project_sha256"] == project_sha256(project)
    assert result["project_sha256_scope"] == "declared-browser-capture-project"

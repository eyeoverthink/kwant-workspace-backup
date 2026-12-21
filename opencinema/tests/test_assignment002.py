from copy import deepcopy
from pathlib import Path
import sys

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "pilot" / "tools"))
import assignment002 as pilot


@pytest.fixture
def commission():
    return pilot.load(pilot.DEFAULT_BRIEF), pilot.load(pilot.DIRECTION_FILE)["plan"]


def test_assignment_rejects_inaccurate_brief_and_unfinished_copy(commission):
    brief, approved = commission
    pilot.validate_brief(brief)
    assert pilot.editorial_review(brief, approved) == []
    for changes in ({"must_show": []}, {"product": "Unrelated product"}, {"budget_credits": 25}):
        with pytest.raises(ValueError):
            pilot.validate_brief({**brief, **changes})
    altered = deepcopy(approved)
    altered["script"][-1]["line"] = "The desk organizer is here for your home."
    altered["cta"] = "Buy the Dock Set today"
    feedback = pilot.editorial_review(brief, altered)
    assert any("exact closing action" in issue for issue in feedback)
    assert any("design-fair invitation" in issue for issue in feedback)


def test_approved_copy_recovery_preserves_models_shot_choices(commission, monkeypatch):
    brief, approved = commission
    failed_draft = {**approved, "strategy": "host-led", "framing": "detail", "cta": "Superseded"}
    monkeypatch.setattr(pilot, "polish", lambda *args: (
        None, [{"direction": failed_draft, "feedback": pilot.editorial_review(brief, failed_draft)}],
    ))
    result = pilot.direct(brief, "local-test-model")
    assert result["mode"] == "model-direction-with-approved-copy"
    assert (result["plan"]["strategy"], result["plan"]["framing"]) == ("host-led", "detail")
    assert result["plan"]["cta"] == brief["call_to_action"]
    assert result["editorial_history"][0]["direction"] == failed_draft
    assert pilot.editorial_review(brief, result["plan"]) == []


def test_native_shots_carry_audio_cues_product_and_theme(commission):
    brief, plan = commission
    audio = pilot.asset(pilot.ROOT / "pilot/assets/pi-256.png", "image/png")
    takes = {
        f"S0{i}": {"take": {"duration": 1400, "code": "D2:500 D3:500 D4:400", "speech": {"blinks": [720]}},
                  "voice_wav": None}
        for i in range(1, 4)
    }
    project = pilot.make_project(brief, plan, takes, audio)
    intro, pack, close = project["scenes"]
    assert project["fps"] == 25 and project["total_duration_s"] == 12
    assert set(pilot.PART_IDS) <= {item["id"] for item in project["objects"]}
    assert intro["screen_title"]["theme"] == "slate"
    assert "A3:" in intro["expressions"]["pi"]["cypher"] and "D2:" in intro["expressions"]["pi"]["cypher"]
    assert pack["expressions"] == {} and pack["camera"]["target"] == "pack-aim"
    assert close["screen_title"]["action"] == brief["call_to_action"]

"""Negative controls for the offline illustrated phase handoff gate."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

SPEC = importlib.util.spec_from_file_location("phase_gate", Path(__file__).with_name("verify-phase-guides.py"))
gate = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(gate)


class PhaseGuideTests(unittest.TestCase):
    def setUp(self):
        # Use a writable isolated directory beside the tools, never an exam folder.
        self.tmp = tempfile.TemporaryDirectory(dir=Path(__file__).parent, prefix="phase-test-")
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.phase = self.root / "phase-a"
        self.phase.mkdir()
        self.index = self.root / "README.md"
        self.index.write_text("[Phase A](phase-a/README.md)", encoding="utf-8")
        self.doc = self.phase / "README.md"
        self.valid = ("# Phase A\n**Status:** candidate\n"
                      "[Pin](https://github.com/eyeoverthink/kwant-workspace-backup/commit/" + "a" * 40 + ")\n"
                      "[Evidence](evidence.json)\n![diagram](additions.svg)\n" +
                      "\n".join("## " + title + "\nDetails." for title in gate.REQUIRED_SECTIONS))
        self.doc.write_text(self.valid, encoding="utf-8")
        (self.phase / "evidence.json").write_text("{}", encoding="utf-8")
        self.image = self.phase / "additions.svg"
        self.image.write_text('<svg xmlns="http://www.w3.org/2000/svg"><title>Diagram</title><desc>Explanation</desc></svg>', encoding="utf-8")

    def check(self):
        return gate.check_phase_guides(self.root)

    def test_valid(self):
        self.assertEqual(self.check(), [])

    def test_unindexed(self):
        self.index.write_text("# index", encoding="utf-8")
        self.assertTrue(any("unindexed phase" in x for x in self.check()))

    def test_missing_heading(self):
        self.doc.write_text(self.valid.replace("## How to reproduce", "## Other"), encoding="utf-8")
        self.assertTrue(any("How to reproduce" in x for x in self.check()))

    def test_short_pin(self):
        self.doc.write_text(self.valid.replace("a" * 40, "a" * 7), encoding="utf-8")
        self.assertTrue(any("full canonical" in x for x in self.check()))

    def test_missing_image(self):
        self.image.unlink()
        self.assertTrue(any("missing/non-local" in x for x in self.check()))

    def test_inaccessible_svg(self):
        self.image.write_text('<svg xmlns="http://www.w3.org/2000/svg"/>', encoding="utf-8")
        self.assertTrue(any("title and description" in x for x in self.check()))

    def test_missing_evidence(self):
        self.doc.write_text(self.valid.replace("[Evidence](evidence.json)", "Evidence forthcoming"), encoding="utf-8")
        self.assertTrue(any("structured evidence" in x for x in self.check()))

    def test_missing_local_evidence_file(self):
        (self.phase / "evidence.json").unlink()
        self.assertTrue(any("missing/invalid local evidence" in x for x in self.check()))


if __name__ == "__main__":
    unittest.main()

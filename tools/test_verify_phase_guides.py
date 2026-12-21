"""Dependency-free negative controls for the phase documentation gate."""
import importlib.util
from pathlib import Path
import shutil
import tempfile
import unittest
import json

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("verify_phase_guides", ROOT/"tools"/"verify-phase-guides.py")
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)

class VerifyPhaseGuides(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.guides = self.root/"integrations"/"phase-guides"
        shutil.copytree(ROOT/"integrations"/"phase-guides", self.guides)
        shutil.copyfile(ROOT/"README.md", self.root/"README.md")
        self.cat = self.guides/"catalog.json"
        self.items = json.loads(self.cat.read_text(encoding="utf-8"))
        self.first = self.items["phases"][0]
        self.readme = self.guides/self.first["slug"]/"README.md"
        self.svg = self.readme.parent/"additions.svg"

    def replace(self, path, old, new):
        text = path.read_text(encoding="utf-8")
        self.assertIn(old, text)
        path.write_text(text.replace(old,new,1),encoding="utf-8")

    def denied(self):
        with self.assertRaises((ValueError, OSError)):
            gate.validate(self.root)

    def test_valid_archive(self):
        self.assertEqual(gate.validate(self.root), len(self.items["phases"]))

    def test_missing_diagram(self):
        self.svg.unlink()
        self.denied()

    def test_missing_alt_text(self):
        text = self.readme.read_text(encoding="utf-8")
        first = next(line for line in text.splitlines() if line.startswith("!["))
        self.replace(self.readme, first, "![](additions.svg)")
        self.denied()

    def test_wrong_pin(self):
        self.replace(self.readme, self.first["source_commit"], "1"*40)
        self.denied()

    def test_missing_reproduction_heading(self):
        self.replace(self.readme, "## Reproduce and verify", "## Notes")
        self.denied()

    def test_candidate_compare_missing(self):
        item=next(p for p in self.items["phases"] if p.get("branch"))
        file=self.guides/item["slug"]/"README.md"
        self.replace(file, "/compare/", "/wrong/")
        self.denied()

    def test_unregistered_phase(self):
        (self.guides/"orphan").mkdir()
        self.denied()

    def test_script_in_svg(self):
        self.replace(self.svg, "</svg>", "<script>void(0)</script></svg>")
        self.denied()

    def test_external_content_in_svg(self):
        self.replace(self.svg, "</svg>", '<image href="https://example.invalid/media.png"/></svg>')
        self.denied()

    def test_event_handler_in_svg(self):
        self.replace(self.svg, "<rect ", '<rect onload="void(0)" ')
        self.denied()

    def test_missing_accessible_description(self):
        self.replace(self.svg, "<desc ", "<g ")
        self.replace(self.svg, "</desc>", "</g>")
        self.denied()

    def test_no_index_entry(self):
        index=self.guides/"README.md"
        self.replace(index, f"({self.first['slug']}/README.md)", "(missing.md)")
        self.denied()

if __name__ == "__main__":
    unittest.main()

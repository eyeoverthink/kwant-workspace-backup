"""Offline structural release gate for public, illustrated phase handoffs.

Does not certify that evidence is true or that a GitHub ref exists. Reviewers must
verify exact remote commits and reproduce measurements separately.
"""
import argparse
import json
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

REQUIRED_SECTIONS = ("What changed", "Evidence at this pin", "How to reproduce",
                     "What this does not prove", "Review next")
PIN = re.compile(r"https://github\.com/eyeoverthink/kwant-workspace-backup/commit/[0-9a-f]{40}\b")
IMAGE = re.compile(r"!\[([^\]]+)\]\(([^)]+)\)")
GUIDE = re.compile(r"\]\(([a-z0-9-]+/README\.md)\)")


def check_phase_guides(root: Path) -> list[str]:
    errors: list[str] = []
    root = root.resolve()
    index = root / "README.md"
    if not index.is_file():
        return ["missing phase index README.md"]
    linked = set(GUIDE.findall(index.read_text(encoding="utf-8")))
    actual = {f"{p.name}/README.md" for p in root.iterdir() if p.is_dir()}
    if not actual:
        errors.append("no phase guides")
    errors.extend(f"unindexed phase: {name}" for name in sorted(actual - linked))
    errors.extend(f"missing indexed phase: {name}" for name in sorted(linked - actual))
    for name in sorted(actual):
        readme = root / name
        if not readme.is_file():
            errors.append(f"{name}: missing README")
            continue
        doc = readme.read_text(encoding="utf-8")
        if not PIN.search(doc):
            errors.append(f"{name}: missing full canonical GitHub commit pin")
        if not re.search(r"^\*\*Status:\*\*\s+\S", doc, re.M):
            errors.append(f"{name}: missing status")
        evidence_links = re.findall(r"\[[^\]]*evidence[^\]]*\]\(([^)]+\.json)\)", doc, re.I)
        if not evidence_links:
            errors.append(f"{name}: missing linked structured evidence")
        for target in evidence_links:
            if target.startswith("https://"):
                continue  # remote content is independently verified, not fetched by the gate
            path = (readme.parent / target).resolve()
            try:
                if not path.is_relative_to(root.parent) or not isinstance(json.loads(path.read_text(encoding="utf-8")), dict):
                    raise ValueError("not an in-repository JSON object")
            except (OSError, ValueError):
                errors.append(f"{name}: missing/invalid local evidence {target}")
        for heading in REQUIRED_SECTIONS:
            if not re.search(rf"^## {re.escape(heading)}\s*$", doc, re.M):
                errors.append(f"{name}: missing {heading!r} section")
        images = IMAGE.findall(doc)
        if not images:
            errors.append(f"{name}: missing image with alt text")
        for alt, target in images:
            path = (readme.parent / target).resolve()
            if not path.is_relative_to(readme.parent) or not path.is_file():
                errors.append(f"{name}: missing/non-local image {target}")
                continue
            if not alt.strip():
                errors.append(f"{name}: empty image alt text")
            if path.suffix.lower() == ".svg":
                try:
                    svg = ET.parse(path).getroot()
                    title = svg.find("{http://www.w3.org/2000/svg}title")
                    desc = svg.find("{http://www.w3.org/2000/svg}desc")
                    if svg.tag != "{http://www.w3.org/2000/svg}svg" or any(
                        el is None or not (el.text or "").strip() for el in (title, desc)
                    ):
                        errors.append(f"{name}: SVG needs a title and description")
                    if any(el.tag.endswith("}script") for el in svg.iter()):
                        errors.append(f"{name}: SVG must be a static diagram")
                except ET.ParseError:
                    errors.append(f"{name}: invalid SVG XML")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1] / "integrations/phase-guides")
    args = parser.parse_args()
    errors = check_phase_guides(args.root)
    if errors:
        print("Phase documentation gate refused:\n" + "\n".join(errors), file=sys.stderr)
        return 1
    print(f"Verified {len(list(args.root.glob('*/README.md')))} indexed illustrated phase handoffs (structural only).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

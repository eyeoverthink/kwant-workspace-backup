"""Offline structure and safety check for the public phase documentation archive.

This verifies local files and exact link shapes, not remote Git existence, test claims,
visual meaning, secret absence, live deployment, or acceptance. Review all content.
"""
import json
import math
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

REPO = "https://github.com/eyeoverthink/kwant-workspace-backup"
NS = "{http://www.w3.org/2000/svg}"
SHA = re.compile(r"[a-f0-9]{40}\Z")
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*\Z")
HEADINGS = ("Before this phase", "What changed", "Reproduce and verify",
            "Evidence at this pin", "What this does not prove", "Review next")
TAGS = {"svg", "title", "desc", "g", "rect", "text", "tspan", "path",
        "line", "polyline", "polygon", "circle", "ellipse"}
ATTR = {"width", "height", "viewBox", "role", "aria-labelledby", "id", "x", "y",
        "x1", "y1", "x2", "y2", "rx", "ry", "cx", "cy", "r", "fill", "stroke",
        "stroke-width", "stroke-linecap", "stroke-linejoin", "font-family",
        "font-size", "font-weight", "text-anchor", "d", "points", "opacity",
        "transform", "preserveAspectRatio", "dx", "dy"}

def require(ok, why):
    if not ok:
        raise ValueError(why)

def validate_svg(path):
    raw = path.read_bytes()
    require(len(raw) <= 512 * 1024, f"{path}: diagram exceeds 512 KiB review budget")
    require(b"<!DOCTYPE" not in raw.upper() and b"<!ENTITY" not in raw.upper(),
            f"{path}: DTD/entity declarations forbidden")
    root = ET.fromstring(raw)
    require(root.tag == NS+"svg" and root.get("role") == "img", f"{path}: SVG role=img required")
    title, desc = root.find(NS+"title"), root.find(NS+"desc")
    require(title is not None and title.text and title.text.strip() and desc is not None
            and desc.text and desc.text.strip(), f"{path}: accessible title and description required")
    require(title.get("id") and desc.get("id") and set(root.get("aria-labelledby", "").split())
            == {title.get("id"), desc.get("id")}, f"{path}: aria-labelledby must reference title + desc")
    values = [float(x) for x in root.get("viewBox", "").split()]
    require(len(values) == 4 and all(math.isfinite(x) for x in values)
            and values[2] > 0 and values[3] > 0, f"{path}: finite positive viewBox required")
    for node in root.iter():
        require(isinstance(node.tag, str) and node.tag.startswith(NS)
                and node.tag[len(NS):] in TAGS, f"{path}: non-static SVG element {node.tag}")
        for key, val in node.attrib.items():
            require(key in ATTR and "url(" not in val.lower()
                    and "javascript:" not in val.lower(), f"{path}: unsupported SVG attribute {key}")
    return True

def validate(root):
    guides = root / "integrations" / "phase-guides"
    index = (guides / "README.md").read_text(encoding="utf-8")
    catalog = json.loads((guides / "catalog.json").read_text(encoding="utf-8"))
    require(catalog.get("schema") == "kwant/illustrated-phase-guides/1", "unsupported catalog schema")
    phases = catalog.get("phases")
    require(isinstance(phases, list) and phases, "catalog must list phases")
    slugs = set()
    for item in phases:
        slug, pin = item.get("slug"), item.get("source_commit")
        require(isinstance(slug, str) and SLUG.fullmatch(slug) and slug not in slugs,
                f"invalid or duplicate phase slug: {slug}")
        slugs.add(slug)
        require(isinstance(pin, str) and SHA.fullmatch(pin), f"{slug}: full commit SHA required")
        require(isinstance(item.get("title"), str) and item["title"].strip(), f"{slug}: title required")
        require(isinstance(item.get("status"), str) and item["status"].strip(), f"{slug}: status required")
        require(f"({slug}/README.md)" in index and f"({slug}/additions.svg)" in index,
                f"{slug}: index links missing")
        doc = (guides / slug / "README.md").read_text(encoding="utf-8")
        require(doc.startswith("# "+item["title"]+"\n"), f"{slug}: README title mismatch")
        require(f"**Status:** {item['status']}." in doc, f"{slug}: status mismatch")
        require(f"{REPO}/commit/{pin}" in doc, f"{slug}: exact source commit link missing")
        for key in ("source_guide", "evidence"):
            path = item.get(key)
            require(isinstance(path, str) and re.fullmatch(r"[A-Za-z0-9_./-]+", path)
                    and not path.startswith("/") and ".." not in path.split("/"),
                    f"{slug}: invalid pinned {key} path")
            require(f"{REPO}/blob/{pin}/{path}" in doc, f"{slug}: pinned {key} link missing")
        require(re.search(r"!\[[^\]\n]+\]\(additions\.svg\)", doc), f"{slug}: embedded diagram with alt text required")
        for heading in HEADINGS:
            require(re.search(r"^## "+re.escape(heading)+r"\s*\n\s*\S", doc, re.M),
                    f"{slug}: missing or empty {heading}")
        require(re.search(r"```(?:sh|bash|powershell|text)\s*\n[^\n]+", doc), f"{slug}: reproduction command block required")
        if item.get("branch"):
            base = item.get("base_commit")
            require(isinstance(base, str) and SHA.fullmatch(base), f"{slug}: candidate base pin required")
            require(item["status"].startswith("candidate branch; not canonical"), f"{slug}: candidate status mislabeled")
            require(f"{REPO}/compare/{base}...{pin}" in doc, f"{slug}: exact comparison link missing")
        elif item["status"].startswith("candidate branch"):
            raise ValueError(f"{slug}: candidate branch missing")
        validate_svg(guides / slug / "additions.svg")
    require({p.name for p in guides.iterdir() if p.is_dir()} == slugs,
            "unregistered or missing phase guide directory")
    require("integrations/phase-guides/README.md" in (root/"README.md").read_text(encoding="utf-8"),
            "project README does not link archive")
    return len(slugs)

if __name__ == "__main__":
    try:
        count = validate(Path(__file__).resolve().parents[1])
        print(f"Verified {count} documented phases, {count} accessible static SVG diagrams and pinned local link shapes.")
        print("Remote links, evidence claims and reviewer acceptance require independent verification.")
    except (OSError, ValueError, TypeError, KeyError, ET.ParseError) as exc:
        print(f"Phase documentation invalid: {exc}", file=sys.stderr)
        raise SystemExit(1)

"""Offline structure and safety check for the public phase documentation archive.

This verifies local files and exact link shapes, not remote Git existence, test claims,
visual meaning, secret absence, live deployment, or acceptance. Review all content.
"""
import argparse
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
        "line", "polyline", "polygon", "circle", "ellipse", "defs", "pattern"}
ATTR = {"width", "height", "viewBox", "role", "aria-labelledby", "id", "x", "y",
        "x1", "y1", "x2", "y2", "rx", "ry", "cx", "cy", "r", "fill", "stroke",
        "stroke-width", "stroke-linecap", "stroke-linejoin", "font-family",
        "font-size", "font-weight", "text-anchor", "d", "points", "opacity",
        "transform", "preserveAspectRatio", "dx", "dy", "patternUnits"}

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
    ids = [n.get("id") for n in root.iter() if n.get("id")]
    require(len(ids) == len(set(ids)), f"{path}: duplicate SVG identifiers")
    for node in root.iter():
        require(isinstance(node.tag, str) and node.tag.startswith(NS)
                and node.tag[len(NS):] in TAGS, f"{path}: non-static SVG element {node.tag}")
        for key, val in node.attrib.items():
            require(key in ATTR and "javascript:" not in val.lower(), f"{path}: unsupported SVG attribute {key}")
            if "url(" in val.lower():
                local = re.fullmatch(r"url\(#([A-Za-z_][A-Za-z0-9_-]*)\)", val)
                require(key in {"fill", "stroke"} and local and local[1] in ids,
                        f"{path}: only existing local paint references are permitted")
    return True

def validate_archive(guides, project_root=None):
    guides = guides.resolve()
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
            require(f"{REPO}/compare/{base}...{pin}" in doc, f"{slug}: exact comparison link missing")
            merged = item.get("integration_commit")
            if merged:
                require(isinstance(merged, str) and SHA.fullmatch(merged), f"{slug}: exact integration pin required")
                require(item["status"].startswith("integrated") and f"{REPO}/commit/{merged}" in doc,
                        f"{slug}: integrated candidate requires explicit canonical receipt")
            else:
                require(item["status"].startswith("candidate branch; not canonical"), f"{slug}: candidate status mislabeled")
        elif item["status"].startswith("candidate branch"):
            raise ValueError(f"{slug}: candidate branch missing")
        for target in re.findall(r"\[[^\]]*evidence[^\]]*\]\(([^)]+\.json)\)", doc, re.I):
            if target.startswith("https://"):
                continue
            local = (guides / slug / target).resolve()
            require(local.is_relative_to(guides.parent) and local.is_file(), f"{slug}: missing/invalid local evidence {target}")
            require(isinstance(json.loads(local.read_text(encoding="utf-8")), dict), f"{slug}: local evidence must be JSON object")
        validate_svg(guides / slug / "additions.svg")
    require({p.name for p in guides.iterdir() if p.is_dir()} == slugs,
            "unregistered or missing phase guide directory")
    if project_root is not None:
        require("integrations/phase-guides/README.md" in (project_root/"README.md").read_text(encoding="utf-8"),
                "project README does not link archive")
    return len(slugs)

def validate(root):
    return validate_archive(root / "integrations" / "phase-guides", root)

def check_phase_guides(root):
    """Compatible public checker: return errors for an explicit archive root."""
    try:
        project = root.parent.parent if root.name == "phase-guides" and root.parent.name == "integrations" else None
        validate_archive(root, project)
        return []
    except (OSError, ValueError, TypeError, KeyError, ET.ParseError) as exc:
        return [str(exc)]

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1]/"integrations/phase-guides")
    args = parser.parse_args()
    try:
        project = args.root.parent.parent if args.root.name == "phase-guides" and args.root.parent.name == "integrations" else None
        count = validate_archive(args.root, project)
        print(f"Verified {count} documented phases, {count} accessible static SVG diagrams and pinned local link shapes.")
        print("Remote links, evidence claims and reviewer acceptance require independent verification.")
    except (OSError, ValueError, TypeError, KeyError, ET.ParseError) as exc:
        print(f"Phase documentation invalid: {exc}", file=sys.stderr)
        raise SystemExit(1)

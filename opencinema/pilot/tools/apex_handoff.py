"""Hand a locally rendered OpenCinema candidate to the existing Apex media library.

The integration report binds the intended movie bytes, not source actor identity or
independent acceptance. Default is inspection only; --send creates a local item.
"""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from urllib.request import Request, build_opener, ProxyHandler, HTTPRedirectHandler


def prepare(report_path):
    path = Path(report_path)
    report = json.loads(path.read_text(encoding="utf-8"))
    render = report["render"]
    name = render["movie"]
    if not re.fullmatch(r"[a-zA-Z0-9_.-]+\.mp4", name):
        raise ValueError("Movie must be a sibling MP4 filename.")
    movie = path.parent / name
    if movie.stat().st_size > 64_000_000:
        raise ValueError("Movie exceeds Apex Library's byte limit.")
    data = movie.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if digest != render["movie_sha256"]:
        raise ValueError("Movie does not match the local integration report.")
    if report["timing"]["speech_alignment"] != "unverified" or report["timing"]["source_atlas"] != "not-carried":
        raise ValueError("Expected a reference-only rehearsal report.")
    return {"kind": "video", "surface": "opencinema", "ext": "mp4",
            "prompt": "Pi reference rehearsal / review candidate",
            "provenance": "OpenCinema local candidate; sha256=" + digest + "; source atlas/audio not carried; speech alignment unverified; independent acceptance pending",
            "dataBase64": base64.b64encode(data).decode("ascii")}, digest


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise ValueError("Apex Library must not redirect the upload.")


def submit(payload, digest, base, opener=None):
    u = urlsplit(base)
    if (u.scheme != "http" or u.hostname not in ("127.0.0.1", "localhost") or
            u.username or u.password or u.path not in ("", "/") or u.query or u.fragment or not u.port):
        raise ValueError("Specify the local Apex companion HTTP origin and port.")
    origin = f"http://{u.hostname}:{u.port}"
    opener = opener or build_opener(ProxyHandler({}), NoRedirect())
    req = Request(origin + "/api/media", data=json.dumps(payload).encode(),
                  headers={"Content-Type": "application/json"}, method="POST")
    with opener.open(req, timeout=30) as response:
        meta = json.load(response)
    item_id = meta.get("id", "")
    if not re.fullmatch(r"art-[a-z0-9]+", item_id):
        raise ValueError("Apex did not return a valid Library ID.")
    item_url = origin + "/api/media/" + item_id
    with opener.open(Request(item_url), timeout=30) as response:
        data = response.read(64_000_001)
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError("Apex returned different media bytes; inspect the created item before retrying.")
    return {"id": item_id, "url": item_url, "sha256": digest, "status": "byte-match", "scope": "local review candidate"}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("report", type=Path)
    p.add_argument("--apex", default="http://127.0.0.1:5189")
    p.add_argument("--send", action="store_true")
    a = p.parse_args()
    payload, digest = prepare(a.report)
    if a.send:
        result = submit(payload, digest, a.apex)
    else:
        result = {"sha256": digest, "status": "ready-local-only", "uploaded": False, "scope": payload["provenance"]}
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()

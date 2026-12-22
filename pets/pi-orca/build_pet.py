"""Compile the reviewed public Pi face atlas into an Orca/Codex pet bundle.

No model calls, network, private inputs, or source-image changes.
Run with Python 3.12 and Pillow 13.0.0 from any working directory.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
from pathlib import Path
import zipfile

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ATLAS = ROOT / "opencinema/pilot/assets/pi-256.png"
ATLAS_SHA = "204fe775bce553d5c4608750bb8feb8d58106070aafaa05d3c0925fb077350d5"
FW, FH, COLS = 192, 208, 8
# (atlas cell, horizontal offset, vertical offset), row and hold durations.
# Faces are from the original 4x4 atlas. Movement is sprite choreography, not gait.
ROWS = {
    "idle": ([(0,0,0),(1,0,0),(2,0,0),(3,0,0),(0,0,-2),(0,0,0)], [1800,100,110,110,550,1800]),
    "running-right": ([(9,3,-1),(9,5,-5),(4,4,-1),(9,2,3),(9,3,-1),(9,5,-5),(4,4,-1),(9,2,3)], [110,110,110,120,110,110,110,150]),
    "running-left": ([(8,-3,-1),(8,-5,-5),(4,-4,-1),(8,-2,3),(8,-3,-1),(8,-5,-5),(4,-4,-1),(8,-2,3)], [110,110,110,120,110,110,110,150]),
    "waving": ([(0,0,0),(6,0,-4),(13,0,-2),(0,0,0)], [350,220,220,500]),
    "jumping": ([(0,0,3),(6,0,-8),(13,0,-12),(6,0,-6),(0,0,2)], [140,140,200,160,320]),
    "failed": ([(11,0,0),(2,0,1),(11,0,2),(11,-2,2),(11,2,2),(11,0,1),(1,0,0),(11,0,0)], [250,130,170,130,130,170,130,500]),
    "waiting": ([(8,0,0),(8,0,0),(0,0,-1),(9,0,0),(9,0,0),(0,0,0)], [480,480,160,480,480,600]),
    "running": ([(8,0,-2),(4,0,-3),(9,0,-1),(5,0,0),(8,0,-2),(4,0,-1)], [190,190,190,190,190,250]),
    "review": ([(0,0,0),(5,0,-2),(6,0,-4),(13,0,-2),(6,0,0),(0,0,0)], [250,160,260,260,350,700]),
}


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def status_mark(frame: Image.Image, name: str, i: int) -> None:
    """Small contrast-backed, shape-coded task marks; not a status source."""
    if name not in ("running", "waiting", "review", "failed"):
        return
    d = ImageDraw.Draw(frame)
    bg = (23, 29, 45, 245)
    color = {"running": (122,213,255,255), "waiting": (255,202,99,255),
             "review": (132,236,175,255), "failed": (255,128,143,255)}[name]
    d.rounded_rectangle((68,177,123,202), radius=12, fill=bg, outline=color, width=2)
    if name == "running":
        for j, cx in enumerate((83,96,109)):
            r = 4 if j==i%3 else 2
            d.ellipse((cx-r,189-r,cx+r,189+r),fill=color)
    elif name == "waiting":
        d.arc((91,182,102,192), 180, 425, fill=color, width=3)
        d.line((97,191,96,194),fill=color,width=3)
        d.ellipse((95,196,98,199),fill=color)
    elif name == "review":
        d.line([(86,189),(94,196),(108,183)],fill=color,width=4,joint="curve")
    else:
        d.line((88,184,104,196),fill=color,width=3)
        d.line((104,184,88,196),fill=color,width=3)


def render(atlas: Image.Image) -> tuple[Image.Image, dict]:
    if atlas.size != (1024,1024) or atlas.mode != "RGBA":
        raise ValueError("Expected the original 4x4, 256px RGBA Pi atlas")
    sheet = Image.new("RGBA",(FW*COLS,FH*len(ROWS)),(0,0,0,0))
    anims = {}
    for row,(name,(sequence,holds)) in enumerate(ROWS.items()):
        anims[name] = {"row":row,"frames":len(sequence),"frameDurationsMs":holds}
        for column,(cell,dx,dy) in enumerate(sequence):
            x,y = (cell%4)*256,(cell//4)*256
            face = atlas.crop((x,y,x+256,y+256)).resize((184,184),Image.Resampling.LANCZOS)
            frame = Image.new("RGBA",(FW,FH),(0,0,0,0))
            frame.alpha_composite(face,(4+dx,10+dy))
            status_mark(frame,name,column)
            sheet.alpha_composite(frame,(column*FW,row*FH))
    manifest = {"id":"fraymus-pi","displayName":"Pi - FRAYMUS Nano Pet",
                "description":"Original Pi character atlas, animated locally. Agent state is supplied by compatible Orca hosts, not this art bundle.",
                "spritesheetPath":"spritesheet.webp","frame":{"width":FW,"height":FH},
                "fps":8,"defaultAnimation":"idle","animations":anims}
    return sheet,manifest


def webp_bytes(sheet: Image.Image) -> bytes:
    out=io.BytesIO()
    sheet.save(out,format="WEBP",lossless=True,quality=100,method=6,exact=True)
    return out.getvalue()


def preview_png(sheet: Image.Image, manifest: dict) -> bytes:
    """Four real cells in idle/running/waiting/review order, on a quiet two-tone background."""
    board=Image.new("RGBA",(4*FW+40,FH+24),(24,34,52,255))
    draw=ImageDraw.Draw(board)
    for i,name in enumerate(("idle","running","waiting","review")):
        x=8+i*(FW+8)
        draw.rounded_rectangle((x,8,x+FW,8+FH),radius=12,fill=(43,57,78,255))
        row=manifest["animations"][name]["row"]
        col=2 if name=="review" else 0
        board.alpha_composite(sheet.crop((col*FW,row*FH,(col+1)*FW,(row+1)*FH)),(x,8))
    out=io.BytesIO()
    board.convert("RGB").save(out,format="PNG",optimize=True)
    return out.getvalue()


def package_bytes(manifest_bytes: bytes, sheet_bytes: bytes) -> bytes:
    """Stable, portable ZIP. Import the extracted folder/pet.json, not the ZIP itself."""
    out=io.BytesIO()
    with zipfile.ZipFile(out,"w",compression=zipfile.ZIP_STORED) as z:
        for name,data in (("Pi.codex-pet/pet.json",manifest_bytes),
                          ("Pi.codex-pet/spritesheet.webp",sheet_bytes)):
            info=zipfile.ZipInfo(name,date_time=(1980,1,1,0,0,0))
            info.create_system=3
            info.external_attr=0o100644<<16
            z.writestr(info,data)
    return out.getvalue()


def build(source: Path, output: Path) -> dict[str,str]:
    raw=source.read_bytes()
    if sha256(raw)!=ATLAS_SHA:
        raise ValueError("Source atlas SHA-256 mismatch; do not silently substitute Pi artwork")
    with Image.open(io.BytesIO(raw)) as atlas:
        sheet,manifest=render(atlas)
    manifest_bytes=(json.dumps(manifest,indent=2,ensure_ascii=False)+"\n").encode("utf-8")
    sheet_bytes=webp_bytes(sheet)
    files={"Pi.codex-pet/pet.json":manifest_bytes,"Pi.codex-pet/spritesheet.webp":sheet_bytes,
           "Pi-Orca-Pet.zip":package_bytes(manifest_bytes,sheet_bytes),
           "preview.png":preview_png(sheet,manifest)}
    for name, data in files.items():
        p=output/name
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(data)
    return {name:sha256(data) for name,data in files.items()}


def main() -> None:
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--atlas",type=Path,default=ATLAS)
    parser.add_argument("--output",type=Path,default=HERE)
    args=parser.parse_args()
    print(json.dumps(build(args.atlas,args.output),indent=2))


if __name__=="__main__":
    main()

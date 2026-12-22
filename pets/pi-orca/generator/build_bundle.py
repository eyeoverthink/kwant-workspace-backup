"""Build the pi-orca.codex-pet bundle: spritesheet.webp + pet.json."""
import sys, json, hashlib
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from pigen import draw_pi, CW, CH
from spec import ROWS
from PIL import Image
from pathlib import Path

OUT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1]/'pi-orca.codex-pet'
OUT.mkdir(parents=True,exist_ok=True)

COLS=8
sheet=Image.new('RGBA',(CW*COLS,CH*len(ROWS)),(0,0,0,0))
manifest_anims={}
flip_cache={}

for r,(name,builder) in enumerate(ROWS):
    frames,durs=builder()
    imgs=[]
    for spec in frames:
        img=draw_pi(**spec)
        if name=='running-left':
            img=img.transpose(Image.FLIP_LEFT_RIGHT)
        imgs.append(img)
    # pad row to full width by repeating terminal pose
    while len(imgs)<COLS:
        imgs.append(imgs[-1])
    for c,img in enumerate(imgs[:COLS]):
        sheet.alpha_composite(img,(c*CW,r*CH))
    idx=list(range(r*COLS, r*COLS+len(frames)))
    entry={'frames':idx}
    if name=='idle':
        entry['frameDurationsMs']=durs
    else:
        entry['fps']=round(1000/max(durs),1) if len(set(durs))==1 else 8
        if len(set(durs))>1:
            entry['frameDurationsMs']=durs
            entry.pop('fps')
    manifest_anims[name]=entry

webp=OUT/'spritesheet.webp'
sheet.save(webp,'WEBP',lossless=True)
sha=hashlib.sha256(webp.read_bytes()).hexdigest()

pet={
  'id':'pi-orca',
  'displayName':'Pi',
  'description':'Pi-OverThink, the hovering studio companion — working, waiting and review states driven by live agent status.',
  'spritesheetPath':'spritesheet.webp',
  'kind':'robot',
  'frame':{'width':CW,'height':CH,'columns':COLS,'rows':len(ROWS)},
  'defaultAnimation':'idle',
  'animations':manifest_anims,
  'provenance':{
    'character':'pi-overthink',
    'faceAsset':'pi-faces.atlas (pi-atlas format v1)',
    'generator':'pets/pi-orca/generator (parametric, no model spend)',
    'sha256-spritesheet':sha,
  },
}
(OUT/'pet.json').write_text(json.dumps(pet,indent=2)+'\n',encoding='utf-8',newline='\n')
print('bundle written:',OUT)
print('sheet:',sheet.size,'sha256:',sha[:16])
print('anims:',{k:len(v['frames']) for k,v in manifest_anims.items()})

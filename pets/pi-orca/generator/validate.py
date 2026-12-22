"""Validate a .codex-pet bundle: manifest schema, sheet dimensions, animation coverage, hash binding."""
import json, sys, hashlib
from pathlib import Path
from PIL import Image

def validate(bundle):
    b=Path(bundle)
    errors=[]
    pet=json.loads((b/'pet.json').read_text(encoding='utf-8'))
    for key in ('id','displayName','spritesheetPath','frame','animations'):
        if key not in pet: errors.append(f'missing manifest key {key}')
    sheet_path=b/pet['spritesheetPath']
    if not sheet_path.is_file():
        errors.append('spritesheet missing'); return errors
    im=Image.open(sheet_path)
    fr=pet['frame']
    exp=(fr['width']*fr['columns'], fr['height']*fr['rows'])
    if im.size!=exp: errors.append(f'sheet {im.size} != manifest {exp}')
    required=['idle','running-right','running-left','waving','jumping','failed','waiting','running','review']
    cols=fr['columns']; rows=fr['rows']
    for name in required:
        a=pet['animations'].get(name)
        if not a: errors.append(f'missing animation {name}'); continue
        idx=a.get('frames',[])
        if not idx: errors.append(f'{name}: empty frames')
        for i in idx:
            if not (0<=i<cols*rows): errors.append(f'{name}: frame index {i} out of range')
        if not ('fps' in a or 'frameDurationsMs' in a):
            errors.append(f'{name}: no pacing (fps or frameDurationsMs)')
        if 'frameDurationsMs' in a and len(a['frameDurationsMs'])!=len(idx):
            errors.append(f'{name}: durations/frames length mismatch')
    # transparency: corners of sheet must be transparent
    px=im.convert('RGBA').load()
    for x,y in [(0,0),(im.size[0]-1,0),(0,im.size[1]-1)]:
        if px[x,y][3]!=0: errors.append(f'corner ({x},{y}) not transparent')
    sha=hashlib.sha256(sheet_path.read_bytes()).hexdigest()
    prov=pet.get('provenance',{})
    if prov.get('sha256-spritesheet') and prov['sha256-spritesheet']!=sha:
        errors.append('provenance hash mismatch')
    return errors

if __name__=='__main__':
    errs=validate(sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).resolve().parents[1]/'pi-orca.codex-pet'))
    print('VALID' if not errs else 'ERRORS:')
    for e in errs: print(' -',e)
    sys.exit(1 if errs else 0)

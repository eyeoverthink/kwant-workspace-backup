"""Create the local interactive preview from the canonical pet manifest only."""
import json
from pathlib import Path
HERE=Path(__file__).resolve().parent
manifest=json.loads((HERE/'Pi.codex-pet/pet.json').read_bytes())
template=(HERE/'preview.template.html').read_text(encoding='utf-8')
(HERE/'preview.html').write_bytes(template.replace('__MANIFEST__',json.dumps(manifest,separators=(',',':'))).encode('utf-8'))

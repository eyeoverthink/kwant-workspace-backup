"""Assemble the portable distribution from a fixed list. Never include imported inputs or local outputs."""
import json,hashlib,zipfile,subprocess
from pathlib import Path
here=Path(__file__).resolve().parents[1]
root=here.parent
media={}
for name in ['Agent-reply.mp4','Talking.mp4','Muse-voice.mp4','Muse.mp4','Welcome.mp4','Sol.gif','Flipbook.gif']:
    media[name]=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,sample_rate,duration:format=duration','-of','json',str(here/'examples'/name)]))
(here/'evidence'/'media.json').write_text(json.dumps(media,indent=2))
payload={}
def put(name,source):
    if not source.is_file() or source.is_symlink():raise ValueError(source)
    payload[name]=source.read_bytes()
for f in ['package.json','package-lock.json','NOTICE.txt','Pi Portrait Studio.blend','Pi Portrait Studio.html','assets/01_neutral.png','src/matte.js','src/filter.js','src/room.js','src/detector.json','review/room-layout.json','review/openings.json']:
    put(f,root/f)
for f in ['.gitignore','package.json','package-lock.json','Fraymus Character Studio.html','Fraymus Character Studio.blend','Muse - Performance.blend','Fraymus.mjs','inputs/README.md','README.md',
 'Talking - Performance.blend','src/speech.js','src/sound.js','tools/service.mjs','tools/voice.mjs',
 'tests/audio.mjs','tests/talking.mjs','tests/voice-agent.mjs','tests/talking_blend.py',
 'examples/Talking.glb','examples/Talking.wav','examples/Talking.mp4','examples/Muse-voice.mp4','examples/Agent-reply.mp4','examples/Talking.json','examples/Talking.cypher.json',
 'evidence/Speech.png','evidence/Talking.png','evidence/speech.json','evidence/talking-blender.json',
 'src/analysis.js','src/tiles.js','src/pipeline.js','src/actor.js','src/index.html','src/main.js','src/motion.js','src/runtime.js','src/stage.js','src/style.css',
 'tools/agent.mjs','tools/blender.py','tools/build.cjs','tools/check_blend.py','tools/driver.mjs','tools/examples.mjs','tools/ollama.mjs','tools/studio.mjs','tools/package.py',
 'tests/check.mjs','tests/flipbook.mjs','tests/grade.mjs','tests/local.mjs','tests/runtime.mjs','assets/Mira.jpg','assets/Studio.jpg',
 'examples/Flipbook.gif','examples/Muse-manifest.json','examples/Filtered.png','examples/Mira.glb','examples/Mira.json','examples/Muse-atlas.png','examples/Muse-sprites.zip','examples/Muse.glb','examples/Muse.json','examples/Muse.mp4','examples/Performance.png','examples/Pi-atlas.png','examples/Portrait.png','examples/Sol-atlas.png','examples/Sol.gif','examples/Sol.png','examples/Welcome.mp4',
 'evidence/Flipbook.png','evidence/QA.png','evidence/Grade.png','evidence/flipbook.json','evidence/grade.json','evidence/Agent.png','evidence/Designer.png','evidence/Editor.png','evidence/Phone.png','evidence/Portrait.png','evidence/Studio.png','evidence/blender.json','evidence/portrait.json','evidence/media.json','evidence/tests.json']:
    put('engine/'+f,here/f)
payload['START HERE.md']=b"""# Fraymus Character Studio

Open **engine/Fraymus Character Studio.html** in a WebGL 2 browser. See [the guide](engine/README.md) for the local AI, game engine and source build. Find three ready-to-play Blender files in **engine**, and movies, stickers, sprite sheets and GLBs in **engine/examples**.

Open **engine/examples/Talking.json** from the editor to replay the example with voice. Run **npm start** from engine for local speech and FFmpeg support. Watch **engine/examples/Muse-voice.mp4** or **engine/examples/Talking.mp4** in a media player.

Keep this directory structure for source builds. The original Pi portrait editor and Blender stage are included for manual cutout adjustments and scene rebuilding.
"""
dst=here/'Fraymus Character Studio - Complete.zip'
checks={name:hashlib.sha256(data).hexdigest() for name,data in payload.items()}
with zipfile.ZipFile(dst,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=4) as z:
    for name,b in payload.items():z.writestr(name,b)
    z.writestr('SHA256.json',json.dumps(checks,indent=2))
with zipfile.ZipFile(dst) as z:
    assert z.testzip() is None
    for name,h in checks.items():assert hashlib.sha256(z.read(name)).hexdigest()==h
    print('Verified',len(z.namelist()),'files,',dst.stat().st_size,'bytes')


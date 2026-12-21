"""Check the reopened Talking performance and render a camera still."""
import bpy, json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
s = bpy.context.scene
strip = next(x for x in s.sequence_editor.strips if x.type == 'SOUND')
assert strip.frame_start == 0 and strip.sound.packed_file and s.sync_mode == 'AUDIO_SYNC'
assert s.render.ffmpeg.audio_codec == 'AAC'
assert abs(strip.frame_final_duration-s.frame_end-1)<=1
def key(prefix, channel):
    return next(o.data.shape_keys.key_blocks[channel] for o in s.objects
                if o.name.startswith(prefix) and o.type=='MESH' and o.data.shape_keys and channel in o.data.shape_keys.key_blocks)
channels = [key('Eye_L','blink'),key('Lower_lip','open'),key('Face','cheek'),key('Lower_lip','round'),key('Lower_lip','wide')]
values = []
for frame in range(s.frame_end+1):
    s.frame_set(frame)
    values.append([k.value for k in channels])
ranges = {k.name:round(max(a)-min(a),4) for k,a in zip(channels,zip(*values))}
data={'frames':len(values),'fps':s.render.fps,'soundFrames':strip.frame_final_duration,'soundBytes':strip.sound.packed_file.size,'ranges':ranges}
print(data,flush=True)
assert min(ranges.values())>.22 and ranges['blink']>.94 and ranges['open']>.65
(root/'evidence'/'talking-blender.json').write_text(json.dumps(data,indent=2))
s.frame_set(next(i for i,v in enumerate(values) if v[1]>.63))
try:
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='CUDA'
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use=dev.type=='CUDA'
    if any(d.use for d in prefs.devices):
        s.cycles.device='GPU'
except Exception as e:print(e)
s.render.resolution_x=1000
s.render.resolution_y=625
s.render.filepath=str(root/'evidence'/'Talking.png')
s.cycles.samples=12
if hasattr(s.render.image_settings,'media_type'):
    s.render.image_settings.media_type='IMAGE'
s.render.image_settings.file_format='PNG'
bpy.ops.render.render(write_still=True)

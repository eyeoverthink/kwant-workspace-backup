"""Validate the saved file, including interpolated shape keys, then render a still."""
import bpy,json,sys
from pathlib import Path
p=Path(__file__).resolve().parents[1]
s=bpy.context.scene
assert s.render.fps==30
assert all(not i.filepath or i.packed_file for i in bpy.data.images if i.type=='IMAGE' and i.source=='FILE')
portrait = any(o.name.startswith('Portrait_top') for o in s.objects)
eye=next(o for o in s.objects if o.name.startswith('Portrait_top' if portrait else 'Eye_L') and o.data.shape_keys)
arm=next(o for o in s.objects if o.name.startswith('Head' if portrait else 'Shoulder_R'))
lip=next(o for o in s.objects if o.name.startswith('Portrait_jaw' if portrait else 'Lower_lip'))
s.frame_set(0)
rest=arm.rotation_quaternion.copy()
vals=[]
for i in range(0,s.frame_end+1):
    s.frame_set(i)
    vals.append([eye.data.shape_keys.key_blocks['blink'].value, lip.data.shape_keys.key_blocks['smile'].value,rest.rotation_difference(arm.rotation_quaternion).angle])
changes=[round(max(a)-min(a),3) for a in zip(*vals)]
report={'frames':len(vals),'fps':s.render.fps,'deltaBlinkSmileRotation':changes,'actions':len(bpy.data.actions),'packed':len([i for i in bpy.data.images if i.packed_file])}
print(report,flush=True)
assert min(changes[:2])>.3 and changes[2]>(.1 if portrait else .3)
(p/'evidence'/('portrait.json' if portrait else 'blender.json')).write_text(json.dumps(report,indent=2))
s.frame_set(round((.68 if portrait else .4)*s.frame_end))
try:
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='CUDA'
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use=dev.type=='CUDA'
    if any(d.use for d in prefs.devices):
        s.cycles.device='GPU'
except Exception as e:print(e)
s.render.resolution_x=1280
s.render.resolution_y=800
s.render.filepath=str(p/'examples'/('Portrait.png' if portrait else 'Performance.png'))
s.cycles.samples=16
bpy.ops.render.render(write_still=True)


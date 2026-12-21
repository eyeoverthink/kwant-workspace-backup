import bpy,sys,math,json
from pathlib import Path
from mathutils import Vector as V
ROOT=Path(bpy.data.filepath).parent
R=ROOT/'review'/'renders'/'blender'
S=bpy.context.scene
primary=S.camera
assert len([im for im in bpy.data.images if im.packed_file])==10
try:
 prefs=bpy.context.preferences.addons['cycles'].preferences
 prefs.compute_device_type='CUDA';prefs.get_devices()
 gpu=False
 for dev in prefs.devices:
  dev.use=dev.type=='CUDA'
  gpu|=dev.use
 if gpu:S.cycles.device='GPU'
except Exception as exc:print('Using CPU',exc)
print('Render device',S.cycles.device,flush=True)
def output(label,w,h,spp):
 S.render.resolution_x=w;S.render.resolution_y=h;S.cycles.samples=spp
 S.render.filepath=str(R/(label+'.png'));bpy.ops.render.render(write_still=True);print('Rendered',label,flush=True)
if '--quick' in sys.argv:output('quick',880,550,5)

if '--suite' in sys.argv or '--details' in sys.argv:
 def aim(label,loc,target,fov=74,w=704,h=440,samples=5,horiz=False):
  d=bpy.data.cameras.new('Check '+label);o=bpy.data.objects.new('Check '+label,d);S.collection.objects.link(o)
  o.location=loc;o.rotation_euler=(V(target)-V(loc)).to_track_quat('-Z','Y').to_euler()
  d.sensor_fit='HORIZONTAL' if horiz else 'VERTICAL'
  d.lens=(36 if horiz else 24)/(2*math.tan(math.radians(fov)/2));d.clip_start=.02
  S.camera=o;bpy.context.view_layer.update()
  output(label,w,h,samples)
 if '--details' in sys.argv:
  aim('ceiling-up',(0,0,2.87),(0,0,4.2),148,820,820,7)
  aim('overhead',(0,.36,4.01),(0,.36,0),106,700,700,7)
  aim('arrival',(-.52,-6.36,1.67),(0,-2.42,1.94),94,800,550,7)
  sys.exit(0)
 output('studio',1600,1000,24)
 S.camera=next(o for o in S.objects if o.name.startswith('03   |   Three'))
 bpy.context.view_layer.update()
 output('oblique',1120,700,12)
 for s,t,label in [(-1,-1,'sw'),(1,-1,'se'),(-1,1,'nw'),(1,1,'ne')]:
  aim('corner-'+label,(s*3.48,t*3.44,2.25),(0,0,1.88),120,768,480,6,True)
 aim('ceiling-up',(0,0,2.87),(0,0,4.2),148,820,820,7)
 aim('ceiling-a',(-3.4,-3.48,.9),(0,.12,4),80)
 aim('ceiling-b',(3.4,3.48,.9),(0,-.12,4),80)
 aim('arrival',(-.52,-6.36,1.67),(0,-2.42,1.94),94,800,550,7)
 aim('overhead',(0,.36,4.01),(0,.36,0),106,700,700,7)
 aim('contact',(1.17,-.76,.76),(0,1.45,.24),51)
 aim('floor',(-3.48,-3.11,1.69),(.32,1.14,.08),67)
 aim('wide',(0,-3.8,1.6),(0,1.55,1.75),76)
 # The sample socket also confirms that a different packed portrait survives reopening.
 bpy.data.materials['Pi  |  Choose portrait'].node_tree.nodes['Portrait'].image=bpy.data.images['09 Smiling']
 S.camera=next(o for o in S.objects if o.name.startswith('02   |   Portrait'))
 bpy.context.view_layer.update();output('smiling',1000,750,10)


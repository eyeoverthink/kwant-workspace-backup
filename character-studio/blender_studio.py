"""Run from Blender in background mode. All content is created in a fresh scene."""
import bpy,bmesh,sys,math,json,hashlib
from math import pi,sin,cos,tan,radians,sqrt
from pathlib import Path
from mathutils import Vector as V, Matrix, Quaternion
from mathutils.bvhtree import BVHTree
from bpy_extras.object_utils import world_to_camera_view

ROOT=Path(__file__).resolve().parent
P=ROOT/'review'
R=P/'renders'/'blender'
R.mkdir(exist_ok=True)
def read(n):return json.loads((P/(n+'.json')).read_text(encoding='utf-8-sig'))
assert read('local-check')['result']=='pass' and read('milestone-reviews')['function']['status']=='approved'
assert read('props')['generation']['provider']=='local-procedural'
assert read('openings')['openings'][0]['approved']
layout=read('room-layout')
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.name='Pi  |  Portrait Studio'
S.unit_settings.system='METRIC'
S.render.engine='CYCLES'
S.cycles.samples=32
S.cycles.use_denoising=True
S.cycles.max_bounces=5
S.cycles.diffuse_bounces=2
S.cycles.glossy_bounces=3
S.cycles.transparent_max_bounces=6
S.render.resolution_x=1600
S.render.resolution_y=1000
S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG'
S.view_settings.view_transform='Standard'
S.view_settings.exposure=0
S.world=bpy.data.worlds.new('Soft exterior')
S.world.color=(.055,.072,.092)
def collection(name):
 c=bpy.data.collections.new(name);S.collection.children.link(c);return c
portrait=collection('01   |   Portrait   •   switch the image here')
stage=collection('02   |   Projection stage')
cyclo=collection('03   |   Halo and backdrop')
key=collection('04   |   Key softbox')
fill=collection('05   |   Fill softbox')
wood=collection('06   |   Acoustic treatment')
roof=collection('07   |   Ceiling')
trim=collection('08   |   Threshold and inlays')
shell=collection('09   |   Shell   •   S01 exact opening')
lighting=collection('10   |   Photographic lighting')
cameras=collection('11   |   Cameras')
def srgb(code):
 return tuple((v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for v in [int(code[i:i+2],16)/255 for i in (0,2,4)])+(1,)
def mat(name,color,metal=0,rough=.5,em=0,grain=0):
 m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=srgb(color)
 t=m.node_tree;n=t.nodes;link=t.links.new
 b=n.get('Principled BSDF')
 b.inputs['Base Color'].default_value=srgb(color)
 b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
 if em:
  b.inputs['Emission Color'].default_value=srgb(color);b.inputs['Emission Strength'].default_value=em
 if grain:
  tex=n.new('ShaderNodeTexNoise');tex.location=(-680,-120);tex.inputs['Scale'].default_value=grain;tex.inputs['Detail'].default_value=3.2
  bump=n.new('ShaderNodeBump');bump.location=(-380,-140);bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.002
  geo=n.new('ShaderNodeTexCoord');geo.location=(-900,0)
  link(geo.outputs['Object'],tex.inputs['Vector']);link(tex.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],b.inputs['Normal'])
 return m
black=mat('Carbon • anodized','161a21',.55,.31)
rubber=mat('Matte rubber','111519',.05,.72)
cloth=mat('Charcoal woven canvas','34353c',.05,.68,grain=180)
thread=mat('Hood welt','595861',.18,.43)
brass=mat('Satin bronze','c79052',.82,.295,grain=135)
chrome=mat('Satin steel','a1a9b0',.93,.21)
dark=mat('Smoked nickel','373738',.73,.34)
amber=mat('Honey luminous strip','ffb66b',.23,.3,1.26)
teal=mat('Halo • light jade','8de6d8',.05,.3,1.55)
ivory=mat('Ceiling scrim','ffe0af',.01,.52,.97)
walnut=[mat('Walnut • '+str(i),c,.05,.52,grain=86) for i,c in enumerate(['845135','76412a','73442b'])]
panel=mat('Midnight felt','252a30',.06,.86,grain=110)
plaster=mat('Mineral paint','3d4146',.06,.73)
floor=mat('Polished basalt','494445',.21,.31,grain=48)
stageTop=mat('Graphite stage','41474a',.47,.41,grain=90)
def add(col,o):col.objects.link(o);return o
def obj(col,name,mesh,m,loc=(0,0,0),bevel=0):
 o=add(col,bpy.data.objects.new(name,mesh));o.location=loc
 if m:mesh.materials.append(m)
 if bevel>0:
  md=o.modifiers.new('Machined edges','BEVEL');md.width=bevel;md.segments=3;md.limit_method='ANGLE';md.angle_limit=.51;md.harden_normals=True
  wn=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');wn.keep_sharp=True
 return o
def bake(b,name):
 me=bpy.data.meshes.new(name);b.to_mesh(me);b.free();me.update();return me
def box(col,name,loc,dims,m,bevel=0):
 b=bmesh.new();bmesh.ops.create_cube(b,size=1)
 bmesh.ops.scale(b,vec=V(dims),verts=b.verts[:]);return obj(col,name,bake(b,name),m,loc,bevel)
def tube(col,name,a,b,r,m,res=16,end=None,bevel=0):
 a,b=V(a),V(b);d=b-a;bm=bmesh.new()
 bmesh.ops.create_cone(bm,cap_ends=True,cap_tris=False,segments=res,radius1=r,radius2=end or r,depth=d.length)
 if res>=16:
  for f in bm.faces:f.smooth=len(f.verts)==4
 o=obj(col,name,bake(bm,name),m,(a+b)/2,bevel)
 o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')
 return o
def disk(col,name,x,y,z,rad,depth,m,res=128,bevel=.004):
 return tube(col,name,(x,y,z-depth/2),(x,y,z+depth/2),rad,m,res,bevel=bevel)
def torus(col,name,loc,r,t,m,vertical=False):
 n,k=160,8;v=[];f=[]
 for i in range(n):
  for j in range(k):
   a=2*pi*i/n;b=2*pi*j/k
   v.append(((r+t*cos(b))*cos(a),(r+t*cos(b))*sin(a),t*sin(b)))
   f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+(j+1)%k,i*k+(j+1)%k))
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update()
 for poly in me.polygons:poly.use_smooth=True
 o=obj(col,name,me,m,loc)
 if vertical:o.rotation_euler.x=pi/2
 return o
def area(name,loc,target,color,power,size,shape='DISK',height=None):
 d=bpy.data.lights.new(name,'AREA');d.shape=shape;d.color=srgb(color)[:3];d.energy=power;d.size=size
 if height:d.size_y=height
 o=add(lighting,bpy.data.objects.new(name,d));o.location=loc;o.rotation_euler=(V(target)-V(loc)).to_track_quat('-Z','Y').to_euler()
 return o
def camera(name,loc,aim,fov):
 d=bpy.data.cameras.new(name);o=add(cameras,bpy.data.objects.new(name,d));o.location=loc
 o.rotation_euler=(V(aim)-V(loc)).to_track_quat('-Z','Y').to_euler()
 d.sensor_fit='VERTICAL';d.sensor_height=24;d.lens=12/tan(radians(fov)/2);d.clip_start=.025;d.clip_end=80;d.passepartout_alpha=1
 return o
cam=layout['productionCamera']
primary=camera('01   |   Studio',cam['location'],cam['target'],cam['verticalFovDegrees']);S.camera=primary
camera('02   |   Portrait',(0,-3.68,1.67),(0,1.45,1.67),27)
camera('03   |   Three quarter',(2.45,-3.08,2.05),(0,1.45,1.52),46)
camera('04   |   Approach',(0,-6.15,1.65),(0,1.45,1.6),53)
# Closed, thick shell. Apply the scheduled cut before any surround.
walls={}
for surf in layout['surfaces']:
 name=surf['id'];dims=surf['dimensionsMeters'];loc=surf['location']
 if name=='apron':dims=[3.2,2.2,.2];loc=[0,-5.3,-.1]
 o=box(shell,name.title()+' substrate',loc,dims,floor if surf['kind']=='floor' else plaster)
 o['room_surface_id']=name;o['room_surface_kind']=surf['kind'];walls[name]=o
wall=walls['south']
cut=read('masks/S01')
assert hashlib.sha256((P/'masks/S01.png').read_bytes()).hexdigest()==cut['sourceSha256']
# Trace coordinates are normalized to the wall image. Convert to interior wall units.
outline=[((a-.5)*8,b*4.2 if b>0 else -.06) for a,b in cut['contours'][0]['points']]
assert abs(max(x for x,z in outline)-min(x for x,z in outline)-cut['widthMeters'])<1e-5
assert abs(max(z for x,z in outline)-cut['heightMeters'])<1e-5
coords=[(x,y,z) for y in (-4.32,-3.88) for x,z in outline]
faces=[(0,1,2,3),(7,6,5,4)]+[(i,i+4,(i+1)%4+4,(i+1)%4) for i in range(4)]
mesh=bpy.data.meshes.new('S01 mask');mesh.from_pydata(coords,[],faces)
bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(mesh);bm.free()
cutter=obj(shell,'S01 temporary cutter',mesh,None)
md=wall.modifiers.new('S01 • door','BOOLEAN');md.operation='DIFFERENCE';md.solver='EXACT';md.object=cutter
bpy.context.view_layer.objects.active=wall;bpy.ops.object.modifier_apply(modifier=md.name)
bpy.data.objects.remove(cutter,do_unlink=True);wall['opening_id']='S01';wall['solver']='EXACT';wall['mask_sha256']=cut['sourceSha256']
for s in [-1,1]:
 box(trim,'S01 • flush jamb',(1.429*s,-4.105,1.55),(.056,.24,3.1),brass,.004)
 box(trim,'Walk line',(s*1.25,-3.2,.0015),(.021,6.3,.003),brass,.0006)
 for i in range(3):box(trim,'Approach tick',(s*1.25,-4.36-.31*i,.0045),(.046,.17,.003),amber,.001)
box(trim,'S01 • lintel',(0,-4.105,3.127),(2.91,.24,.052),brass,.005)
box(trim,'Sign • frame',(0,-4.222,3.55),(1.36,.048,.43),brass,.01)
box(trim,'Sign • enamel',(0,-4.25,3.55),(1.315,.014,.385),black,.004)
font=bpy.data.curves.new('Studio sign','FONT');font.body='P I    /    0 1';font.align_x='CENTER';font.align_y='CENTER';font.size=.208;font.extrude=.003;font.materials.append(amber)
label=add(trim,bpy.data.objects.new('Sign lettering',font));label.location=(0,-4.259,3.55);label.rotation_euler.x=pi/2
for i in range(-3,4):
 box(trim,'Stone joint',(i,0,.0003),(.005,8,.0006),rubber)
 box(trim,'Stone joint',(0,i,.0004),(8,.005,.0008),rubber)

# Solid acoustic backing, battens and a circular luminous field.
backdrop=mat('Lagoon • radial wash','16393b',0,.81)
nt=backdrop.node_tree;nd=nt.nodes;links=nt.links
coord=nd.new('ShaderNodeTexCoord');coord.location=(-890,80)
dist=nd.new('ShaderNodeVectorMath');dist.operation='DISTANCE';dist.location=(-670,90);dist.inputs[1].default_value=(0,-.03,-.255)
ramp=nd.new('ShaderNodeValToRGB');ramp.location=(-410,80);ramp.color_ramp.elements[0].color=srgb('81c4b7');ramp.color_ramp.elements[1].color=srgb('0c1b23')
scale=nd.new('ShaderNodeMath');scale.operation='MULTIPLY';scale.inputs[1].default_value=.523;scale.location=(-540,-110)
links.new(coord.outputs['Object'],dist.inputs[0]);links.new(dist.outputs['Value'],scale.inputs[0]);links.new(scale.outputs[0],ramp.inputs[0])
bs=nd.get('Principled BSDF');links.new(ramp.outputs[0],bs.inputs['Base Color']);links.new(ramp.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.64
box(cyclo,'Seamless • lagoon',(0,3.972,2.1),(4,.056,4.2),backdrop)
# Black track fixed to the backdrop. The luminous ring sits in its channel.
for radius in (1.685,1.714,1.737):
 torus(cyclo,'Halo • support',(0,3.924,1.84),radius,.0208,black,True)
for r,d,y,m in [(1.737,.013,3.900,brass),(1.714,.004,3.902,teal),(1.685,.009,3.900,teal)]:
 torus(cyclo,'Halo',(0,y,1.84),r,d,m,True)
for i in range(72):
 a=i*pi/36
 tick=box(cyclo,'Dial marking',(sin(a)*1.79,3.94,1.84+cos(a)*1.79),(.009,.012,.065 if i%6==0 else .024),amber if i%6==0 else brass,.001)
 tick.rotation_euler.y=a
for s in (-1,1):
 for i in range(14):
  y=-3.64+i*.554
  box(wood,'Felt bay',(s*3.949,y,2.05),(.105,.485,3.91),panel,.012)
  box(wood,'Bronze mullion',(s*3.937,y+.24,2.05),(.13,.027,4),brass,.004)
 for i in range(29):
  box(wood,'Walnut rib',(s*(1.99+i*.069),3.906,2.06),(.052,.19,4.05),walnut[i%3],.004)
 for x in [1.998,3.63]:
  box(wood,'Reveal',(s*x,3.79,2.05),(.074,.084,4),brass,.004)
  box(wood,'Vertical accent',(s*x,3.745,2.08),(.016,.018,3.84),amber,.003)
 box(wood,'Wall base',(s*2.99,3.805,.08),(1.9,.25,.16),black,.008)
 box(wood,'Grazing source',(s*2.99,3.792,.165),(1.9,.218,.012),amber,.002)
 area('Amber wall wash',(s*2.92,3.39,.24),(s*2.9,3.89,1.46),'ff9e53',24,1.35,'RECTANGLE',.16)
 box(roof,'Lighting rail',(s*2.74,0,4.13),(.23,7.98,.14),black,.007)
 for i in range(4):box(roof,'Linear scrim',(s*2.74,3-i*2,4.05),(.09,1.62,.022),ivory,.004)
cx,cy,z=layout['fixtures']['ceilingDisc']
rose=disk(roof,'Ceiling disc • ring',cx,cy,z-.03,1.41,.06,brass)
disk(roof,'Ceiling disc • frame',cx,cy,z-.071,1.33,.042,black)
scrim=disk(roof,'Ceiling disc • underside',cx,cy,z-.103,1.23,.025,ivory)
area('Overhead soft light',(0,1.45,4.07),(0,1.45,0),'ffead2',65,2.32)
sx,sy,_=layout['stage']['center']
for r,h,d,m in [(1.18,.045,.09,black),(1.174,.095,.012,amber),(1.119,.128,.054,brass),(1.096,.169,.028,ivory),(1.105,.212,.06,dark),(1.12,.248,.014,brass),(1.11,.271,.038,stageTop)]:
 disk(stage,'Projection base',sx,sy,h,r,d,m,144,min(.006,d/4))
torus(stage,'Jade inlay',(sx,sy,.29),1.018,.007,teal)
torus(stage,'Brass inlay',(sx,sy,.29),.9,.008,brass)
for i in range(48):
 a=i*pi/24
 o=box(stage,'Index',(sin(a)*.96,sy+cos(a)*.96,.29),(.009,.033 if i%4 else .07,.004),brass if i%4 else ivory,.001)
 o.rotation_euler.z=-a
# Tripods use the same sockets and rotations as the approved browser study.
handles=[]
for item,col in zip(layout['fixtures']['softboxes'],[key,fill]):
 sign=-1 if col==key else 1
 name=item['id'].title()
 root=add(col,bpy.data.objects.new(name+'  |  Move stand',None));root.empty_display_type='CIRCLE';root.empty_display_size=.35
 root['attachment']='floor';root['assetId']='octa';root['semanticFront']='+Y'
 base=V(item['location']);rot=Matrix.Rotation(radians(item['rotationDegrees'][2]),3,'Z')
 def xyz(x,y,z):return base+rot@V((x,y,z))
 def leg(n,a,b,r,m,bev=.001):return tube(col,name+' • '+n,xyz(*a),xyz(*b),r,m,20,bevel=bev)
 for i in range(3):
  a=pi*(.5+i*2/3);x=-sign*.51*sin(a);y=-.51*cos(a)
  leg('Foot',(x,y,0),(x,y,.048),.037,rubber,.003)
  leg('Folding leg',(0,0,.48),(x,y,.03),.022,black)
  leg('Brace',(0,0,.177),(x*.69,y*.69,.17),.011,chrome)
  leg('Pivot',(x*.69,y*.69,.15),(x*.69,y*.69,.19),.019,brass)
 for low,high,r,m in [(.142,.51,.038,black),(.48,1.07,.029,dark),(1.07,1.65,.021,chrome),(1.65,1.94,.019,black)]:
  leg('Telescoping stand',(0,0,low),(0,0,high),r,m)
  leg('Collar',(0,0,low-.022),(0,0,low+.023),r*1.42,brass,.002)
  leg('Lock screw',(0,0,low),(0,-.085,low),.014,black)
 for s in [-1,1]:
  leg('Yoke',(0,0,1.71),(s*.165,0,1.71),.021,black)
  leg('Yoke',(s*.165,0,1.71),(s*.165,0,1.94),.021,black)
  leg('Yoke pivot',(s*.104,0,1.94),(s*.196,0,1.94),.041,brass)
 def hood(x,y,z):return xyz(0,0,1.94)+rot@Matrix.Rotation(-.12,3,'X')@V((x,y,z))
 def shade(n,r1,r2,start,end,m,res=8):
  verts=[hood(rad*sin(i*2*pi/res+pi/8),y,rad*cos(i*2*pi/res+pi/8)) for rad,y in [(r1,start),(r2,end)] for i in range(res)]
  fs=[tuple(range(res)),tuple(range(res,2*res))]+[(i,(i+1)%res,(i+1)%res+res,i+res) for i in range(res)]
  data=bpy.data.meshes.new(n);data.from_pydata([v-hood(0,start,0) for v in verts],[],fs)
  b=bmesh.new();b.from_mesh(data);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.to_mesh(data);b.free()
  return obj(col,name+' • '+n,data,m,hood(0,start,0),.002)
 shade('Lamp housing',.107,.125,-.245,.039,black,32)
 shade('Lamp trim',.127,.127,-.19,-.174,brass,32)
 shade('Canvas',.15,.562,.035,.501,cloth)
 shade('Rim',.566,.566,.5,.56,black)
 diff=shade('Diffuser',.534,.534,.56,.565,mat(name+' silk','fff3dd' if sign<0 else 'e3ebf6',0,.55,.76*item['power']))
 for i in range(8):
  a=i*pi/4+pi/8
  tube(col,'Radial seam',hood(.15*sin(a),.035,.15*cos(a)),hood(.566*sin(a),.501,.566*cos(a)),.0045,thread,8)
 lamp=area(name+'  |  Softbox',hood(0,.58,0),(0,1.45,1.67),'ffe1c7' if sign<0 else 'c2dfff',72*item['power'],.91)
 for o in [*col.objects,lamp]:
  if o!=root:o.parent=root
 root.location=base
 for o in root.children:o.location-=base
 handles.append(root)
area('Camera bounce',(0,-2.9,3.45),(0,1.32,1.25),'ffe9d2',108,3.6,'RECTANGLE',1.85)
area('Teal rim',(0,3.64,2.8),(0,1.35,.23),'77ecd8',38,2.5,'RECTANGLE',.42)

# One editable, camera-facing RGBA print. The image picker contains all ten renders.
images=[]
for file in sorted((P/'images'/'portraits').glob('*.png')):
 image=bpy.data.images.load(str(file));image.name=file.stem;image.alpha_mode='STRAIGHT';image.pack();image.use_fake_user=True;image.filepath='//review/images/portraits/'+file.name;images.append(image)
assert len(images)==10
paper=bpy.data.materials.new('Pi  |  Choose portrait');paper.use_nodes=True
paper.surface_render_method='DITHERED'
nt=paper.node_tree;n=nt.nodes;n.clear()
tex=n.new('ShaderNodeTexImage');tex.name='Portrait';tex.label='Choose a packed expression or open your own PNG';tex.image=images[0];tex.location=(-510,190);tex.width=340;tex.extension='CLIP'
uv=n.new('ShaderNodeTexCoord');uv.location=(-740,160)
tr=n.new('ShaderNodeBsdfTransparent');tr.location=(-110,240)
em=n.new('ShaderNodeEmission');em.location=(-110,70)
mix=n.new('ShaderNodeMixShader');mix.location=(130,160)
end=n.new('ShaderNodeOutputMaterial');end.location=(365,160)
for src,dest in [(uv.outputs['UV'],tex.inputs[0]),(tex.outputs['Color'],em.inputs[0]),(tex.outputs['Alpha'],mix.inputs[0]),(tr.outputs[0],mix.inputs[1]),(em.outputs[0],mix.inputs[2]),(mix.outputs[0],end.inputs[0])]:nt.links.new(src,dest)
for nn in n:nn.select=False
tex.select=True;n.active=tex
half=layout['stage']['portraitHeight']/.83/2
me=bpy.data.meshes.new('Portrait • square UV')
me.from_pydata([(-half,0,-half),(half,0,-half),(half,0,half),(-half,0,half)],[],[(0,1,2,3)])
uvmap=me.uv_layers.new()
for i,coord in enumerate([(0,0),(1,0),(1,1),(0,1)]):uvmap.data[i].uv=coord
face=obj(portrait,'PI   |   Portrait • select to change image',me,paper,(0,1.45,1.67));face.visible_shadow=False
for attr in ['visible_diffuse','visible_glossy','visible_transmission']:
 setattr(face,attr,False)
# Read the active camera directly, including after the user changes shots.
face.rotation_mode='XYZ'
for i,expr in [(2,'atan2(x,1.45-y)'),(0,'-atan2(z-1.67,sqrt(x*x+(1.45-y)*(1.45-y)))')]:
 drv=face.driver_add('rotation_euler',i).driver;drv.type='SCRIPTED'
 for axis,k in enumerate('xyz'):
  v=drv.variables.new();v.name=k;v.type='SINGLE_PROP';v.targets[0].id_type='SCENE';v.targets[0].id=S;v.targets[0].data_path='camera.location['+str(axis)+']'
 drv.expression=expr
S['room_id']='pi-portrait'
S['studio_source']='Locally modeled from the approved Pi layout'
S['portrait_help']='Select the portrait, open Shading, and choose an image on the Portrait texture node.'
S.render.filepath='//Pi Studio.png'
guide=bpy.data.texts.new('START HERE • Pi Portrait Studio')
guide.write("""PI   /   PORTRAIT STUDIO

F12 renders the current studio camera. Numpad 0 toggles the camera view.
Use the Shading workspace with PI | Portrait selected. Choose the image in
the orange Portrait texture node. Nine Pi expressions and a sample are
packed into the file. Switch to rendered view to check transparency.

To use your own image, open Pi Portrait Studio.html in a browser. Apply
the filter and use Save PNG. Open that PNG on the same texture node.
Choose File > External Data > Pack Resources before moving your new scene.

The floating portrait is a camera-facing cutout. Switch cameras in the
Cameras collection with Ctrl + Numpad 0. The two circular stand controls
move their lamps and hardware together. The halo, acoustic panels, inlays,
lights, door and stage remain separate editable objects.
""")
bpy.context.view_layer.update()
for o in S.objects:o.select_set(False)
bpy.context.view_layer.objects.active=face;face.select_set(True)
for screen in bpy.data.screens:
 for a in screen.areas:
  if a.type=='VIEW_3D':
   s=a.spaces.active;s.overlay.show_overlays=False;s.region_3d.view_perspective='CAMERA';s.region_3d.view_camera_zoom=9
   s.shading.color_type='MATERIAL';s.shading.use_scene_lights=True;s.shading.use_scene_world=True
   if screen.name=='Layout':s.shading.type='MATERIAL'
  if a.type=='TEXT_EDITOR':a.spaces.active.text=guide
S.cycles.device='CPU'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'Pi Portrait Studio.blend'),compress=True,relative_remap=False)
print('SAVED STUDIO',flush=True)
if '--quick' in sys.argv:
 exec((ROOT/'blender_review.py').read_text(encoding='utf8'))


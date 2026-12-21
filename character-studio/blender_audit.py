"""Read-only scene audit. No saving the Blender state."""
import bpy, bmesh, json, hashlib, math
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree
from pathlib import Path
from bpy_extras.object_utils import world_to_camera_view
p=Path(bpy.data.filepath)
s=bpy.context.scene
view=bpy.context.view_layer
view.update()
deps=bpy.context.evaluated_depsgraph_get()
verts={};faces={};sets={};triangles=0;nonmanifold={};volumes={}
for o in s.objects:
 if o.type!='MESH':continue
 ev=o.evaluated_get(deps);m=ev.to_mesh()
 v=[ev.matrix_world@x.co for x in m.vertices];ff=[tuple(f.vertices) for f in m.polygons]
 verts[o.name]=v;faces[o.name]=ff
 group=o.users_collection[0].name[:2];sets.setdefault(group,[]).append(o.name)
 m.calc_loop_triangles();triangles+=len(m.loop_triangles)
 if group=='09':
  bm=bmesh.new();bm.from_mesh(m)
  nonmanifold[o.name]=sum(not e.is_manifold for e in bm.edges)
  volumes[o.name]=bm.calc_volume(signed=True);bm.free()
 ev.to_mesh_clear()
def bounds(names):
 v=[x for name in names for x in verts[name]]
 return [min(x[i] for x in v) for i in range(3)],[max(x[i] for x in v) for i in range(3)]
def bvh(names):
 vs=[];fs=[]
 for name in names:
  offset=len(vs);vs+=verts[name]
  fs.extend([i+offset for i in poly] for poly in faces[name])
 return BVHTree.FromPolygons(vs,fs)
def cast(t,xyz,direction,dist):return t.ray_cast(V(xyz),V(direction),dist)[0] is not None
def screen(names):
 vectors=[world_to_camera_view(s,s.camera,v) for name in names for v in verts[name]]
 return [min(p.x for p in vectors),min(p.y for p in vectors),max(p.x for p in vectors),max(p.y for p in vectors)]
wall=bvh(['South substrate'])
opening=all(not cast(wall,(x,-4.5,z),(0,1,0),1) for x in [-1.399,-.6,0,.6,1.399] for z in [.005,1.2,2.2,3.099])
edges=all(cast(wall,(x,-4.5,z),(0,1,0),1) for x,z in [(-1.401,1),(1.401,1),(0,3.101)])
area=8.4*4.2-volumes['South substrate']/.2
regions={k:bvh(sets[k]) for k in ['01','02','03','04','05','06']}
pairs=['01-04','01-05','01-02','01-03','02-04','02-05','04-05','04-06','05-06']
overlap={pair:len(regions[pair[:2]].overlap(regions[pair[-2:]])) for pair in pairs}
emptyRoute=all(not cast(regions[id],(x,-6,z),(0,1,0),6) for id in ['04','05','02'] for x in [-1.29,0,1.29] for z in [.1,1.,1.6,2.4])
seat=bounds(sets['02']);stands=[bounds(sets[g]) for g in ['04','05']]
feet=[round(bounds([o])[0][2],5) for o in verts if o.endswith('Foot') or 'Foot.' in o]
mirrored=max(abs(stands[0][i][0]+stands[1][1-i][0]) for i in range(2))<.001
sides=[screen(sets[g]) for g in ['04','05']]
hero=screen(sets['01'])
gap=min(hero[0]-sides[0][2],sides[1][0]-hero[2])
ceil=bounds(['Ceiling disc • ring'])
axis=s.objects['Ceiling disc • ring'].matrix_world.to_3x3().col[2].normalized()
roof=bvh(sets['07'])
under=bvh(['Ceiling disc • underside'])
up=(0,0,1)
clear=all(abs(roof.ray_cast(V((x,y,1)),V(up))[0].z-under.ray_cast(V((x,y,1)),V(up))[0].z)<1e-5 for x,y in [(0,1.45),(1,1.45),(-1,1.45),(0,.45),(0,2.45)])
cams={}
face=s.objects[sets['01'][0]]
for cam in [o for o in s.objects if o.type=='CAMERA']:
 s.camera=cam;cam.update_tag();s.update_tag();face.update_tag();s.frame_set(s.frame_current);view.update()
 forward=(face.evaluated_get(bpy.context.evaluated_depsgraph_get()).matrix_world.to_3x3()@V((0,-1,0))).normalized()
 cams[cam.name]=round(forward.dot((cam.location-face.location).normalized()),5)
images=[i.name for i in bpy.data.images if i.packed_file]
findings={'triangles':triangles,'meshObjects':len(verts),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'packedPortraits':images,
 'manifoldEdgeDefects':nonmanifold,'volumes':volumes,'clearOpeningAreaM2':area,'walkway':emptyRoute,'apertureClear':opening,'jambAndLintelPresent':edges,
 'standBounds':stands,'floorContactZ':feet,'stageBounds':seat,'mirror':mirrored,'bvhIntersections':overlap,'cameraAlignment':cams,'portraitUVBounds':hero,'horizontalSeparation':gap,
 'ceilingMountZ':ceil[1][2],'ceilingAxisZ':axis[2],'undersideVisible':clear}
checks={'geometry':triangles<140000 and max(nonmanifold.values())==0 and min(volumes.values())>0,
'opening':opening and edges and emptyRoute and abs(area-2.8*3.1)<.0001,'lights':len(feet)==6 and max(abs(z) for z in feet)<.001 and mirrored,
'clearance':not any(overlap.values()) and gap>.02 and min(hero)>0 and max(hero)<1,
'overhead':abs(ceil[1][2]-4.2)<.005 and abs(axis.z)>.95 and clear,'portrait':len(images)==10 and min(cams.values())>.999}
findings['checks']=checks
(p.parent/'review'/'blender-audit.json').write_text(json.dumps(findings,indent=2))
print(json.dumps(findings))
assert all(checks.values()),checks

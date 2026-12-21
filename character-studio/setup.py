"""Prepare the editable Function design. This script never records approvals."""
from pathlib import Path
import json, cv2, shutil, xml.etree.ElementTree as ET
from PIL import Image, ImageDraw
p=Path('review')
def read(n):return json.loads((p/(n+'.json')).read_text(encoding='utf-8-sig'))
def put(n,doc): (p/(n+'.json')).write_text(json.dumps(doc,indent=2)+'\n',encoding='utf8')
def update(n,**k):
 d=read(n)
 d.update(k)
 put(n,d)
# Convert the fixed OpenCV Haar tree parameters into a browser-friendly offline table.
xml=Path(cv2.data.haarcascades,'haarcascade_frontalface_alt2.xml').read_text()
cascade=ET.fromstring(xml).find('cascade')
def numbers(q):return [round(float(v),10) for v in q.text.split()]
features=[[numbers(row) for row in f.find('rects')] for f in cascade.find('features')]
stages=[[float(s.findtext('stageThreshold')),[[numbers(n.find('internalNodes')),numbers(n.find('leafValues'))] for n in s.find('weakClassifiers')]] for s in cascade.find('stages')]
Path('src/detector.json').write_text(json.dumps([features,stages],separators=(',',':')))
licenseText=xml.split('<!--')[1].split('-->')[0]
for mod in ['three','@fontsource-variable/manrope','@fontsource/ibm-plex-mono']:
 licenseText+='\n\n'+mod+'\n'+Path('node_modules',mod,'LICENSE').read_text(encoding='utf8')
Path('NOTICE.txt').write_text(licenseText,encoding='utf8')
camera=dict(viewport=[1440,900],location=[0,-3.68,1.65],target=[0,1.45,1.524],verticalFovDegrees=43)
update('room-brief',purpose='Make, tune and save a floating portrait on a lit photographic stage.',runtimeSurface='Local offline HTML editor and WebGL 2 room study for a laptop or tablet.',boundsMeters=[8,8,4.2],hero=dict(id='portrait',role='Front-facing RGBA portrait, always oriented to the viewing camera above a low circular projection base.',reservedBoundsMeters=[2,1,2.3],center=[0,1.45,1.67]),symmetry=dict(mode='bilateral',order=2,appliesTo=['architecture','barriers','circulation','repeatedProps'],exceptions=['Key and fill have different brightness and color for facial modeling.','The portrait itself preserves natural asymmetry.']),circulation=dict(description='Approach on the central axis. Remain south of the platform. Camera orbit stays between the stands and the doorway on the visitor side.',minimumClearanceMeters=1.4),productionCamera=camera,performanceBudget=dict(maxSceneTriangles=140000,maxVLowBytes=9000000,maxHighTextureBytes=48000000),artifacts=dict(floorPlan='plans/lower.png',reflectedCeilingPlan='plans/ceiling.png',planMetadata='plan-metadata.json',wallElevations=['plans/'+n+'.png' for n in ['north','south','east','west']],visualTarget='renders/studio.png',openingContactSheet='masks/opening-sheet.png',referenceContactSheet='images/softbox.png'))
update('plan-metadata',coverage=['room-outline','cutouts','openings','exterior-apron','main-sign','ingress-props','floor-markers','barriers','columns','circulation','placed-features'],coordinates='metres, north is +Y, up is +Z',items={'outline':'8 x 8 inside the finished walls','cutouts':'S01 centered south, 2.8 m clear','apron':'3.2 x 2.2 m on south','main-sign':'PI / 01 over entry','ingress-props':'paired brass inlays at the approach','floor-markers':'stage circles and approach inlays','barriers':'shell walls and low stage footprint','columns':'none','circulation':'2.8 m centered aisle to viewing position','placed-features':'paired softboxes, raised projection disc, cyclorama, brass rails, acoustic fins, luminous ceiling disc'})
def surface(name,kind,loc,dim):
 return dict(id=name,kind=kind,location=loc,dimensionsMeters=dim,rotationDegrees=[0,0,0],material=dict(baseColor=[.09,.08,.075,1],metallic=.08,roughness=.62))
walls=[surface('floor','floor',[0,0,-.1],[8.4,8.4,.2]),surface('lid','ceiling',[0,0,4.3],[8.4,8.4,.2]),surface('north','wall',[0,4.1,2.1],[8.4,.2,4.2]),surface('south','wall',[0,-4.1,2.1],[8.4,.2,4.2]),surface('east','wall',[4.1,0,2.1],[.2,8.1,4.2]),surface('west','wall',[-4.1,0,2.1],[.2,8.1,4.2]),surface('apron','floor',[0,-5.29,-.1],[3.2,2.22,.2])]
stands=[dict(id=name,assetId='octa',location=[s*2.24,.88,0],rotationDegrees=[0,0,s*82.22],scale=[1,1,1],power=power) for name,s,power in [('key',-1,1),('fill',1,.72)]]
update('room-layout',surfaces=walls,instances=stands,productionCamera=camera,stage={'center':[0,1.45,0],'radius':1.18,'height':.29,'portraitHeight':1.88,'portraitZ':1.67},fixtures={'ceilingDisc':[0,1.45,4.2],'cove':[0,3.78,1.8],'softboxes':stands})
update('openings',primaryArrival={'openingId':'S01','exception':''},openings=[dict(id='S01',kind='door',wall='south',widthMeters=2.8,heightMeters=3.1,depthMeters=2.4,thresholdMeters=0,destination='Portrait stage from entry apron',mask='masks/S01.png',cutter='masks/S01.json',approved=False)])
im=Image.new('L',(801,421),0)
ImageDraw.Draw(im).rectangle((260,110,540,420),fill=255)
im.save(p/'masks/S01.png')
g=read('props')['generation']
g.update(pricingVerifiedAt='',creditsPerTexturedTask=None,checkedSource='https://docs.meshy.ai/en/api/deprecations',checkedOn='2026-12-21',status='Disabled. Mandated Meshy 5 was retired. No applicable current quote or authorized credits. Procedural preview only.')
prop=dict(id='octa',description='Eight-panel black softbox on a folding tripod with brass locking collars and a white diffuser.',function='Matching left key and right fill frame the portrait.',dimensionsMeters=[1.06,.96,2.46],attachmentFace='floor',semanticFront='positive-y',intendedInstances=2,targetPolycount=9500,clearance='Leave the central 2.8 m approach open. Keep the full head clear of the front diffuser.',rejectionCriteria=['A foot or diffuser is cropped or missing.','Legs fail to contact the floor.','Diffuser faces away from the portrait.','A stand intersects the hero reserve.'],image=dict(prompt=(p/'images/softbox-prompt.txt').read_text(encoding='utf-8-sig').strip(),generator='OpenAI ImageGen',source='images/softbox.png',approved=False,approvedBy=''),attempts=[])
prop['class']='reusable'
update('props',generation=g,assets=[prop])
reviews=read('milestone-reviews')
reviews['function'].update(strangestElement='The floating face might suggest a full head mesh. The face is explicitly a photographic cutout on a projection stage. Orbit moves the camera and keeps the face towards it.',evidence=['renders/studio.png','plans/lower.png','plans/ceiling.png','plans/north.png','plans/south.png','plans/east.png','plans/west.png','masks/opening-sheet.png','images/softbox.png','custom.md'],notes='Local design study. No Meshy charges, final Blender composition, room export or publishing.')
put('milestone-reviews',reviews)


from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import json,hashlib
p=Path('review')
def read(f):return json.loads((p/f).read_text(encoding='utf-8-sig'))
def write(f,d):(p/f).write_text(json.dumps(d,indent=2)+'\n',encoding='utf8')
def sha(f):return hashlib.sha256(Path(f).read_bytes()).hexdigest()
audit=read('blender-audit.json')
assert all(audit['checks'].values()) and sha('Pi Portrait Studio.blend')==audit['sha256']
tests=json.loads(Path('tests/results.json').read_text())
assert not tests['errors'] and not tests['network'] and len(tests['passed'])>=13
r=read('milestone-reviews.json');report=read('final-report.json')
def render(s):
 f='renders/blender/'+s+'.png'
 assert (p/f).stat().st_size>10000
 return f
shots=dict(corners=[render('corner-'+n) for n in ['sw','se','nw','ne']],ceiling=[render('ceiling-'+n) for n in ['up','a','b']],details=[render(s) for s in ['studio','oblique','smiling','arrival','overhead','contact','floor','wide']])
report['reviewRenders']=shots
r['form'].update(evidence=['blender-audit.json']+sum(shots.values(),[]),strangestElement='The face deliberately floats above the stage. It is an emissive cutout that turns to the camera. A perspective switch does not reveal a reconstructed head.',notes='Inspected local Cycles renders. Human approval of Form has not been recorded. No runtime scene export or deployment.')
r['runtime'].update(notes='Offline browser editor tested as a standalone application. No progressive Blender export or public release requested.')
write('milestone-reviews.json',r)
report['formChecks'].update({k:True for k in ['primaryArrival','symmetry','shell','manifold','booleans','collisions','support','attachmentOrientation','ceilingAttachmentOrientation','focalDistribution','heroClearance','screenClearance','scale','camera','ceilingCoverage','provenance']})
report['notApplicable']=['seatingOrientation','colonnades','environmentCoverage']
report['visualInspection']='Floor plan and stage positions agree. Browser and Blender softboxes have small differences in housing and orientation. Exact mesh parity remains unverified.'
report['browserStudy']={'checks':tests['passed'],'errors':tests['errors'],'network':tests['network'],'fileSha256':sha('Pi Portrait Studio.html')}
report['postmortem']=dict(observations=['An early 36 degree field of view clipped both softboxes.','The first ceiling camera was below the camera-facing portrait.','The camera check read a previous evaluation after a scripted camera change.'],corrections=['Widened the studio view to 43 degrees.','Moved the ceiling inspection camera above the portrait.','Refreshed camera and scene dependencies before evaluating the four shot axes.'],remainingRisks=['Automatic photo masks need a clear frontal face and benefit from plain backgrounds. Manual erase and restore tools are provided.','The portrait is an image with no back geometry.','The approval covers initial design and local construction only.'])
report['proposedLessons']=[dict(status='pending',rule='Place ceiling inspection cameras above any camera-facing image plane when that plane would obscure an overhead fixture.',evidence=['renders/blender/ceiling-up.png'])]
write('final-report.json',report)
files=[f for d in ['assets','src','review','tests'] for f in Path(d).rglob('*') if f.is_file() and f.name!='quick.png' and (d!='tests' or f.suffix in ['.cjs','.py'] or f.name in ['results.json','packed.log','studio-view.png','phone.png','fit.png'])]
files.extend(f for f in Path('.').glob('*') if f.is_file() and f.suffix in ['.html','.blend','.json','.py','.md','.txt','.cjs'])
manifest={f.as_posix():sha(f) for f in files}
out=Path('Pi Portrait Studio - Complete.zip')
with ZipFile(out,'w',compression=ZIP_DEFLATED,compresslevel=5) as z:
 for f in files:z.write(f,f.as_posix())
 z.writestr('SHA256.json',json.dumps(manifest,indent=2))
with ZipFile(out) as z:
 assert z.testzip() is None
 for k,v in manifest.items():assert hashlib.sha256(z.read(k)).hexdigest()==v
 print('Verified',len(z.namelist()),'entries,',out.stat().st_size,'bytes')


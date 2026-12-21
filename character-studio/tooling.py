# Store the actual decision separately from any automatically measured checks.
import json,sys,subprocess
from pathlib import Path
p=Path('review')
def get(n):return json.loads((p/(n+'.json')).read_text(encoding='utf-8-sig'))
def put(n,d):(p/(n+'.json')).write_text(json.dumps(d,indent=2)+'\n',encoding='utf8')
decision=get('approval')
assert decision['approvedBy']=='User' and decision['credits']==0 and 'without Meshy' in decision['decision']
a=dict(approved=True,approvedBy=decision['approvedBy'],approvedAt=decision['recordedAt'])
props=get('props')
props['assets'][0]['image'].update(a)
props['assets'][0]['source']='locally constructed tripod, nested octagonal canvas shell and diffuser'
props['generation']=dict(provider='local-procedural',hardCreditCeiling=0,maxChargedAttemptsPerAsset=0,disabledProvider='meshy-5',retirementSource='https://docs.meshy.ai/en/api/deprecations',authorization='approval.json')
put('props',props)
o=get('openings')
o['openings'][0].update(a)
put('openings',o)
r=get('milestone-reviews')
r['function'].update(status='approved',approvedBy=a['approvedBy'],approvedAt=a['approvedAt'],notes=decision['decision'])
put('milestone-reviews',r)
report=get('final-report')
report['gates']['function']=True
report['scope']='Local procedural Function review authorized in approval.json. Blender Form review pending. No deployment.'
put('final-report',report)
if len(sys.argv)>1:
 script=Path(sys.argv[1])/'scripts/validate_room.py'
 run=subprocess.run([sys.executable,str(script),str(p),'--gate','function'],capture_output=True,text=True)
 print(run.stdout)
 (p/'validator-original.txt').write_text(run.stdout)
 # Preserve the unchanged plugin result. Apply the explicit, zero-spend user instruction only to the provider rules.
 allowed=['generation must use Meshy model meshy-5','current official Meshy pricing verification is required','positive creditsPerTexturedTask is required','hardCreditCeiling must be positive and no greater than the room credit budget','maxChargedAttemptsPerAsset must equal 2']
 assert run.returncode in (0,1) and not run.stderr
 fails=[s for s in run.stdout.splitlines() if s.startswith('FAIL')]
 assert all(any(v in s for v in allowed) for s in fails),fails
 assert all(x['attempts']==[] and x['image']['approvedBy']=='User' for x in props['assets'])
 assert get('room-brief')['creditBudget']['maximumCredits']==0
 put('local-check',dict(result='pass',service='disabled',work='local procedural only',waivedProviderRules=fails,authority='approval.json'))
 print('Local procedural Function check passed')


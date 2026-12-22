"""Animation spec: 9 rows x 8 columns, cell 192x208 -> sheet 1536x1872.
Rows follow the Codex v1 layout Orca drives from live agent state."""
import math

def idle_frames():
    # gentle hover bob, thruster pulse, occasional bulb blink; 6 poses, uneven holds
    fr=[]
    for i,(bob,th,bl) in enumerate([(0,0.6,1),(2,0.75,1),(3,0.85,1),(2,0.75,1),(0,0.6,1),(0,0.5,0.55)]):
        fr.append(dict(bob=bob,thruster=th,bulb=bl,eyes='neutral',mouth='neutral'))
    return fr, [1680,660,660,840,840,1920]

def fly_frames(direction):
    # leaning into flight, fast thruster, motion lines trailing; 8 frames
    fr=[]
    sgn=1 if direction=='right' else -1
    for i in range(8):
        ph=math.sin(i/8*2*math.pi)
        fr.append(dict(bob=ph*2.5,lean=sgn*1.6,tilt=sgn*4,thruster=0.9+0.1*ph,
                       eyes='determined',mouth='grit',motion=3,
                       arm_l=('fwd',0),arm_r=('fwd',0)))
    return fr, [110]*8

def waving_frames():
    fr=[]
    for i in range(8):
        ang=math.sin(i/8*2*math.pi)*40
        fr.append(dict(bob=1.5,eyes='happy',mouth='grin',arm_r=('wave',ang),thruster=0.7))
    return fr, [110]*8

def jumping_frames():
    # crouch, launch, apex, float, descend, land, recover
    poses=[(-3,0.3,'neutral','grit'),(2,1.0,'happy','open'),(6,0.85,'happy','grin'),(5,0.6,'happy','grin'),
           (2,0.5,'happy','grin'),(-2,0.35,'neutral','open'),(0,0.55,'happy','grin'),(1,0.6,'happy','grin')]
    return [dict(bob=b,thruster=t,eyes=e,mouth=m) for b,t,e,m in poses],[90,110,130,130,110,110,110,220]

def failed_frames():
    fr=[]
    for i in range(8):
        ph=math.sin(i/8*2*math.pi)
        fr.append(dict(bob=-2+ph,dim=0.55,bulb=0.35,thruster=0.25,
                       eyes='subdued',mouth='frown',extra='rain'))
    return fr, [140]*7+[400]

def waiting_frames():
    # patient subdued, slow bob, occasional glance sideways via eye x-shift approximated by small tilt
    fr=[]
    for i in range(8):
        ph=math.sin(i/8*2*math.pi)
        fr.append(dict(bob=ph*1.5,dim=0.8,thruster=0.4,eyes='subdued',mouth='small',tilt=(-3 if i in (3,4) else 0)))
    return fr, [150]*7+[500]

def working_frames():
    # determined scan: slight forward lean, quick small bob, grit concentration
    fr=[]
    for i in range(8):
        ph=math.sin(i/8*2*math.pi)
        fr.append(dict(bob=1+ph*1.5,lean=0.5,thruster=0.65,eyes='determined',mouth='grit',
                       tilt=(-2 if i<4 else 2)))
    return fr, [120]*7+[320]

def review_frames():
    # celebration: both arms up, big grin, confetti, bright bulb
    fr=[]
    for i in range(8):
        ph=math.sin(i/8*2*math.pi)
        fr.append(dict(bob=2+ph*2,eyes='happy',mouth='grin',bulb=1.2,thruster=0.8,
                       arm_l=('up',0),arm_r=('up',0),extra='confetti'))
    return fr, [120]*7+[480]

ROWS=[  # name, frame-builder, (durations patched below)
    ('idle',idle_frames),
    ('running-right',lambda:fly_frames('right')),
    ('running-left',lambda:fly_frames('left')),
    ('waving',waving_frames),
    ('jumping',jumping_frames),
    ('failed',failed_frames),
    ('waiting',waiting_frames),
    ('running',working_frames),
    ('review',review_frames),
]

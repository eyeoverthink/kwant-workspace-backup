"""Parametric Pi pet renderer — full-body hover-companion built on the canonical face asset.

Design truth: the pi-atlas face asset IS Pi — dark rounded-square head, glowing
chartreuse eyes/mouth, bulb antenna. The pet body is the minimal extension that
makes the head a companion: small hover pod, stubby arms, thruster glow.
Drawn at 2x and downscaled for smooth glow; transparent background.
"""
from PIL import Image, ImageDraw, ImageFilter
import math

LIME=(202,245,71)
LIME_DIM=(140,170,60)
SHELL=(22,27,38)        # dark navy-charcoal head
SHELL_EDGE=(52,61,76)   # lighter rim
METAL=(50,57,69)        # antenna/body metal
METAL_HI=(78,88,104)
SCALE=2                 # draw at 2x, downscale
CW,CH=192,208           # cell size

def hx(v): return int(round(v*SCALE))

def glow_layer(size):
    return Image.new('RGBA',size,(0,0,0,0))

def draw_pi(w=CW,h=CH,*,bob=0.0,tilt=0.0,lean=0.0,
            eyes='neutral',mouth='neutral',
            arm_l=('down',0),arm_r=('down',0),
            thruster=0.6,bulb=1.0,dim=1.0,
            motion=0,extra=None):
    """Render one Pi frame. All units in final cell pixels."""
    W,H=hx(w),hx(h)
    im=Image.new('RGBA',(W,H),(0,0,0,0))
    gl=glow_layer((W,H))  # lime glow drawn here, blurred, composited
    gd=ImageDraw.Draw(gl)
    d=ImageDraw.Draw(im)
    cx=hx(96)+hx(lean*6)   # character center x
    by=hx(bob)             # vertical bob offset (positive = up)

    # ---- geometry anchors ----
    hw,hh=hx(88),hx(76)    # head size
    hx0,hy0=cx-hw//2, hx(42)-by   # head top-left
    lime=tuple(int(c*dim) for c in LIME)

    # ---- thruster glow (under body) ----
    if thruster>0:
        ty=hy0+hh+hx(30)
        tw=hx(26)*thruster*dim
        th=hx(15)*thruster
        gd.ellipse([cx-tw,ty-th,cx+tw,ty+th],fill=lime+(110,))

    # ---- antenna ----
    ax=cx+int(math.sin(math.radians(tilt))*hx(10))
    atop=hy0-hx(26)
    d.line([cx,hy0+hx(2),ax,atop+hx(10)],fill=METAL_HI,width=hx(4))
    br=hx(9)*bulb
    if bulb>0.15:
        gd.ellipse([ax-br,atop+hx(2)-br,ax+br,atop+hx(2)+br],fill=lime+(200,))
    d.ellipse([ax-br*0.62,atop+hx(2)-br*0.62,ax+br*0.62,atop+hx(2)+br*0.62],fill=lime)

    # ---- arms (behind head) ----
    def arm(side,spec):
        pos,ang=spec
        sx=cx+side*hw//2
        sy=hy0+hh-hx(2)
        ln=hx(16)
        if pos=='down':  ex,ey=sx+side*hx(6),sy+ln
        elif pos=='up':  ex,ey=sx+side*hx(22),sy-ln-hx(4)
        elif pos=='wave':ex,ey=sx+side*hx(14)+int(math.sin(math.radians(ang))*hx(7)),sy-hx(20)
        elif pos=='fwd': ex,ey=sx+side*hx(4),sy+hx(8)
        else: ex,ey=sx,sy+ln
        d.line([sx,sy,ex,ey],fill=METAL,width=hx(8))
        d.ellipse([ex-hx(4),ey-hx(4),ex+hx(4),ey+hx(4)],fill=METAL_HI)
    arm(-1,arm_l); arm(1,arm_r)

    # ---- body pod ----
    bw,bh2=hx(58),hx(26)
    bx0,by0=cx-bw//2,hy0+hh-hx(2)
    d.rounded_rectangle([bx0,by0,bx0+bw,by0+bh2],radius=hx(10),fill=SHELL,outline=SHELL_EDGE,width=hx(2))
    # pod light
    gd.ellipse([cx-hx(5),by0+hx(8),cx+hx(5),by0+hx(14)],fill=lime+(150,))

    # ---- head ----
    head=Image.new('RGBA',(W,H),(0,0,0,0))
    hd=ImageDraw.Draw(head)
    hd.rounded_rectangle([hx0,hy0,hx0+hw,hy0+hh],radius=hx(16),fill=SHELL,outline=SHELL_EDGE,width=hx(2))
    # scanlines
    for yy in range(int(hy0)+int(hx(4)),int(hy0+hh)-int(hx(3)),int(hx(5))):
        hd.line([hx0+hx(3),yy,hx0+hw-hx(3),yy],fill=(255,255,255,10),width=1)
    im=Image.alpha_composite(im,head)

    # ---- face (glow) ----
    ex0=hx0+hw//2-hx(22); ex1=hx0+hw//2+hx(22)  # eye centers x
    eyy=hy0+hx(30)                              # eye line
    mww=hx(30); myy=hy0+hx(50)                  # mouth y
    def eye(ex,kind):
        r=hx(8)
        if kind=='neutral':
            gd.ellipse([ex-r,eyy-r,ex+r,eyy+r],fill=lime+(255,))
        elif kind=='happy':
            gd.arc([ex-r,eyy-r,ex+r,eyy+r],200,-20,fill=lime,width=hx(4))
        elif kind=='determined':
            gd.ellipse([ex-r,eyy-r+hx(2),ex+r,eyy+r],fill=lime+(255,))
            gd.line([ex-r-hx(2),eyy-r+hx(1),ex+r+hx(2),eyy-r+hx(4)],fill=lime,width=hx(3))
        elif kind=='subdued':
            gd.ellipse([ex-hx(3.5),eyy-hx(3.5),ex+hx(3.5),eyy+hx(3.5)],fill=lime+(220,))
        elif kind=='closed':
            gd.line([ex-hx(6),eyy,ex+hx(6),eyy],fill=lime,width=hx(3))
    eye(ex0,eyes); eye(ex1,eyes)
    # mouth
    if mouth=='neutral':
        gd.line([cx-mww//2,myy,cx+mww//2,myy],fill=lime,width=hx(4))
    elif mouth=='grin':
        gd.arc([cx-mww//2,myy-hx(10),cx+mww//2,myy+hx(8)],20,160,fill=lime,width=hx(4))
    elif mouth=='grit':
        gd.rounded_rectangle([cx-mww//2,myy-hx(5),cx+mww//2,myy+hx(5)],radius=hx(3),outline=lime,width=hx(2.5))
        for i in range(1,4):
            xx=cx-mww//2+mww*i//4
            gd.line([xx,myy-hx(5),xx,myy+hx(5)],fill=lime,width=hx(2))
    elif mouth=='small':
        gd.ellipse([cx-hx(4),myy-hx(3),cx+hx(4),myy+hx(3)],outline=lime,width=hx(2.5))
    elif mouth=='frown':
        gd.arc([cx-mww//2,myy-hx(2),cx+mww//2,myy+hx(14)],200,340,fill=lime,width=hx(4))
    elif mouth=='open':
        gd.ellipse([cx-hx(7),myy-hx(6),cx+hx(7),myy+hx(6)],fill=lime+(230,))

    # composite glow with blur
    glb=gl.filter(ImageFilter.GaussianBlur(hx(3)))
    im=Image.alpha_composite(im,glb)
    im=Image.alpha_composite(im,gl)   # sharp core on top
    d=ImageDraw.Draw(im)

    # ---- motion lines ----
    if motion:
        for i in range(motion):
            yy=hy0+hx(12+i*16); x0=cx-hw//2-hx(34)-(i%2)*hx(8)
            d.line([x0,yy,x0+hx(18),yy],fill=(160,170,190,120),width=hx(2.5))

    # ---- extras ----
    if extra=='rain':
        clx,cly=cx+hx(34),hy0-hx(30)
        d.ellipse([clx-hx(16),cly-hx(9),clx+hx(16),cly+hx(9)],fill=(70,80,96,255))
        d.ellipse([clx-hx(9),cly-hx(14),clx+hx(9),cly+hx(4)],fill=(70,80,96,255))
        for i in range(3):
            rx=clx-hx(10)+i*hx(10)
            d.line([rx,cly+hx(12),rx-hx(3),cly+hx(20)],fill=(120,150,200,160),width=hx(2))
    elif extra=='confetti':
        import random
        rnd=random.Random(7)
        for i in range(14):
            px_=cx-hx(60)+rnd.random()*hx(120)
            py_=hy0-hx(30)+rnd.random()*hx(70)
            col=[LIME,(120,200,255),(255,170,90),(255,120,150)][i%4]
            d.rectangle([px_,py_,px_+hx(3),py_+hx(5)],fill=col+(200,))

    if tilt or lean:
        im=im.rotate(-(tilt+lean*4),resample=Image.BICUBIC,center=(cx,hy0+hh//2))
    return im.resize((w,h),Image.LANCZOS)

if __name__=='__main__':
    import sys
    f=draw_pi(eyes='neutral',mouth='neutral',bob=0,thruster=0.6)
    f.save(sys.argv[1] if len(sys.argv)>1 else 'pi-idle-preview.png')
    print('rendered')

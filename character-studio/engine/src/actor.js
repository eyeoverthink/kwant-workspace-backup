import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {zero,clamp} from './motion.js'
export const V=(...v)=>new T.Vector3(...v)
const {sin,cos,sqrt,exp,PI,abs}=Math,TAU=PI*2,sq=x=>x*x,gauss=(x,y)=>exp(-x*x-y*y)
function mat(color,roughness=.54,metalness=.015){return new T.MeshStandardMaterial({color,roughness,metalness})}
function add(g,o,n,x=0,y=0,z=0){g.add(o);o.name=n;o.position.set(x,y,z);return o}
function group(g,n,...at){return add(g,new T.Group(),n,...at)}
function mesh(g,n,geo,m,...at){return add(g,new T.Mesh(geo,m),n,...at)}
function ball(g,n,m,at,r,size=24){
 const o=mesh(g,n,new T.SphereGeometry(1,size,Math.max(10,size*2/3|0)),m,...at);o.scale.set(...r);return o
}
function box(g,n,m,at,r,bevel=.06){return mesh(g,n,new RoundedBoxGeometry(...r,3,bevel),m,...at)}
function rod(g,n,m,a,b,r,rb=r){
 const A=V(...a),B=V(...b),o=mesh(g,n,new T.CylinderGeometry(rb,r,A.distanceTo(B),20),m,...A.clone().lerp(B,.5))
 o.quaternion.setFromUnitVectors(V(0,1,0),B.sub(A).normalize());return o
}
function loop(g,n,m,at,r,t,flat=true){
 const o=mesh(g,n,new T.TorusGeometry(r,t,9,64),m,...at);if(flat)o.rotation.x=PI/2;return o
}
function line(g,n,m,ps,r){return mesh(g,n,new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(p=>V(...p))),20,r,8),m)}
function colorScale(c,v){return new T.Color(c).multiplyScalar(v)}
// A patch has stable vertex ordering. Expressions are relative blend shapes,
// including the eyelid rim, upper and lower lip surfaces and cheek relief.
function patch(g,n,m,nx,ny,shape,keys=[],twoside=true,uvFn=null){
 const geo=new T.BufferGeometry(),idx=[],uv=[],pos=[],sets=keys.map(()=>[])
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const u=i/nx,v=j/ny,b=shape(u,v,zero)
   pos.push(...b);uv.push(...(uvFn?uvFn(u,v):[u,v]))
   keys.forEach((k,a)=>{const q=shape(u,v,{...zero,[k]:1});sets[a].push(q[0]-b[0],q[1]-b[1],q[2]-b[2])})
   if(i<nx&&j<ny){const h=i+j*(nx+1);idx.push(h,h+1,h+nx+1,h+1,h+nx+2,h+nx+1)}
 }
 geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 if(keys.length){
   geo.morphTargetsRelative=true;geo.morphAttributes.position=sets.map((a,i)=>{let b=new T.Float32BufferAttribute(a,3);b.name=keys[i];return b})
 }
 geo.computeVertexNormals()
 if(twoside)m.side=T.DoubleSide
 const o=mesh(g,n,geo,m)
 if(keys.length)o.frustumCulled=false
 return o
}
function gradientMap(c,seed=17){
 const a=document.createElement('canvas');a.width=a.height=512;const ctx=a.getContext('2d')
 const g=ctx.createRadialGradient(252,220,30,256,256,292)
 ;['#fffefd','#f9f4ed','#ceb8b2','#9f7970'].forEach((v,i)=>g.addColorStop([0,.59,.85,1][i],v));ctx.fillStyle=g;ctx.fillRect(0,0,512,512)
 function dot(x,y,r,t){ctx.fillStyle=t;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
 dot(256,252,155,'#1c1013');dot(256,252,143,c)
 for(let i=0;i<760;i++){
   seed=seed*16807%2147483647;const r=seed/2147483647,a=i*2.4
   ctx.strokeStyle=i%2?'#1b0a0150':'#ffcd7738';ctx.lineWidth=r*2;ctx.beginPath()
   ctx.moveTo(256+cos(a)*(61+45*r),252+sin(a)*(61+45*r));ctx.lineTo(256+cos(a+.034)*140,252+sin(a+.034)*140);ctx.stroke()
 }
 dot(256,252,87,'#100e14')
 let shade=ctx.createLinearGradient(0,63,0,375);shade.addColorStop(0,'#0e0309b0');shade.addColorStop(1,'#17091000')
 ctx.fillStyle=shade;ctx.fillRect(0,0,512,512)
 dot(210,188,31,'#fffdf9');dot(304,281,12,'#fff8e0');dot(172,209,7,'#ffffffbd')
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
export const catalog={
 mira:{name:'Mira',kind:'sculpt',skin:'#ad6848',hair:'#241a20',iris:'#864b27',hat:'knit',cap:'#343443',coat:'#157b75',eyes:1,face:1,scale:1,beard:false,earrings:true},
 pi:{name:'Pi',kind:'sculpt',skin:'#975031',hair:'#342725',iris:'#744320',hat:'fedora',cap:'#3a343b',coat:'#b5532b',eyes:.91,face:.96,scale:.97,beard:true,earrings:false},
 sol:{name:'Sol',kind:'emoji',skin:'#ffad21',hair:'#49200f',iris:'#593622',hat:'none',cap:'#494057',coat:'#604bb3',eyes:1.09,face:1,scale:1,beard:false,earrings:false},
 nova:{name:'Nova',kind:'sculpt',skin:'#df966f',hair:'#5b2834',iris:'#256963',hat:'curls',cap:'#743753',coat:'#7859c8',eyes:1.04,face:1.032,scale:.98,beard:false,earrings:true}
}
export function makeActor(opts,portrait){
 const root=new T.Group();root.name='Fraymus'
 const pivot=group(root,'Spine',0,.72,0),head=group(pivot,'Head',0,.76,0)
 const skin=mat(opts.skin,.65),ear=mat(colorScale(opts.skin,.62)),blush=mat(colorScale(opts.skin,.84)),hair=mat(opts.hair,.67)
 const gold=mat('#efb767',.29,.6),ink=mat('#21151b'),black=mat('#181d2a'),white=mat('#fff6e8'),cap=mat(opts.cap,.89),coat=mat(opts.coat,.74)
 const emoji=opts.kind==='emoji',links=[],updates=[]
 const moving=(o,fn)=>{links.push(o);updates.push(fn);return o}
 const eyeW=opts.eyes*(emoji?.225:.198),eyeH=eyeW*(emoji?1.21:.72),ec=emoji?.31:.294,ey=emoji?.095:.035
 const rad=.769,H=emoji?.80:.969
 function jaw(y){return emoji?1:1-.105*clamp(-y*1.75)}
 function width(y){return (emoji?.806:.785)*jaw(y)*sqrt(Math.max(.0001,1-sq(y/H)))}
 function depth(x,y){
   const w=width(y),core=rad*sqrt(Math.max(.0003,1-sq(y/H)-sq(x/((emoji?.806:.785)*jaw(y)))))
   if(emoji)return core
   return core+.077*gauss(x/.12,(y+.08)/.27)+.117*gauss(x/.132,(y+.184)/.112)
      +.044*gauss((abs(x)-.34)/.195,(y+.172)/.16)-.038*gauss((abs(x)-ec)/.16,(y-.055)/.122)
      +.049*gauss(x/.32,(y+.41)/.134)+.05*gauss(x/.23,(y+.705)/.161)
 }
 if(opts.kind==='portrait'){
   photoSculpt(head,portrait)
 }else{
  const base=patch(head,'Face',skin,100,86,(u,v,p)=>{
    const t=(u-.5)*TAU,y=H*sin((v-.5)*PI),x=width(y)*sin(t),a=Math.max(0,cos(t)),z=cos(t)>0?depth(x,y):rad*cos(t)*cos((v-.5)*PI)
    const c=gauss((abs(x)-.34)/.19,(y+.22)/.16)*a*(emoji?.08:1)
    return [x,y+p.cheek*c*.034-p.open*.052*gauss(x/.52,(y+.8)/.21)*a,z+c*(.048*p.cheek+.017*p.smile)]
  },['cheek','smile','open'],false)
  const colors=[],v=base.geometry.attributes.position
  for(let i=0;i<v.count;i++){
    const x=abs(v.getX(i)),y=v.getY(i),z=v.getZ(i),flush=gauss((x-.417)/.15,(y+.178)/.104)*clamp(z*3)
    colors.push(1,1-.32*flush,1-.28*flush)
  }
  base.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));skin.vertexColors=true
  const skin2=mat(opts.skin,.64)
  for(const sign of [-1,1]){
   if(!emoji){
    ball(head,'Ear',skin2,[sign*.731,-.122,0],[.133,.205,.113])
    ball(head,'Concha',ear,[sign*.766,-.12,.077],[.076,.129,.04])
    ball(head,'Ear ridge',skin2,[sign*.746,-.149,.111],[.049,.069,.033])
    if(opts.earrings){loop(head,'Gold hoop',gold,[sign*.79,-.365,.064],.095,.017,false);ball(head,'Stud',gold,[sign*.79,-.276,.084],[.03,.03,.025])}
    const x=sign*.082,y=-.233
    ball(head,'Nostril',mat(colorScale(opts.skin,.23)),[x,y,depth(x,y)+.003],[.034,.013,.009]).rotation.z=sign*.13
   }
   const named=sign<0?'L':'R',lids=['blink','squint','gaze',...(sign<0?['wink']:[])]
   function eye(u,v,p){
     let s=2*u-1
     s+=p.gaze*.272*(1-s*s)
     const arch=Math.pow(Math.max(0,1-s*s),emoji?.51:.72)
     const close=clamp(p.blink+(sign<0?p.wink:0))
     const top=eyeH*arch*(1-.53*p.squint),bottom=-eyeH*arch*(emoji?.92:.72)*(1-.37*p.squint)
     const x=sign*ec+s*eyeW,y=ey+(top*v+bottom*(1-v))*(1-close)+(.012*s*sign)-.23*close*eyeH*arch
     const z=depth(x,y)+(emoji?.031:.022)+.063*arch*(1-sq(v*2-1))*(1-close)
     return [x,y,z]
   }
   const emat=new T.MeshBasicMaterial({map:gradientMap(opts.iris)})
   patch(head,'Eye_'+named,emat,40,14,eye,lids,true,(u,v)=>[u,.5+(v-.5)*(emoji?.99:.668)*Math.pow(Math.max(0,1-sq(u*2-1)),.55)])
   patch(head,'Lash_'+named,ink,44,5,(u,v,p)=>{
    const [x,y,z]=eye(u,1,p),t=Math.pow(Math.max(.001,sin(PI*u)),.45)
    return [x,y+(.028*v-.008)*t,z+.004+.006*sin(v*PI)]
   },lids)
   if(!emoji&&!opts.beard){
    for(let j=0;j<3;j++)patch(head,'Lash_tip',ink,4,3,(u,v,p)=>{
     const [x,y,z]=eye(sign===1?.89+j*.042:.11-j*.042,1,p)
     return [x+sign*(v*.048+(u-.5)*.022*(1-v)),y+v*(.057-j*.009),z+v*.018]
    },lids)
   }
   patch(head,'Brow_'+named,hair,35,9,(u,v,p)=>{
    const x=sign*(ec+(u-.5)*eyeW*1.86),y=ey+eyeH+(.093+.052*sin(PI*(u-.07))-.026*u)+(v-.5)*(.069-.043*u)*Math.pow(sin(PI*u),.28)+.079*p.brow+.038*p.smirk*sign
    return [x,y,depth(x,y)+.02+.012*sin(v*PI)]
   },['brow','smirk'])
  }
  const lips=mat(emoji?'#51201e':opts.beard?'#6e392e':'#9b443d',.44)
  const mouthKeys=['smile','smirk','open','round','wide','frown']
  function mouth(u,v,p){
   const s=2*u-1,r=1-s*s,c=Math.pow(Math.max(.00001,r),.71)
   const x=s*((emoji?.266:.222)+.065*p.smile-.12*p.round+.061*p.wide)
   const center=(emoji?-.24:-.427)+(.038+p.smile*.089-p.frown*.105)*s*s+p.smirk*.056*s-.023*p.open
   const lo=center-(.008+.138*p.open+.029*p.smile+.017*p.wide)*c,hi=center+(.007+.022*p.open+.021*p.wide)*c
   return [x,lo+(hi-lo)*v,c]
  }
  const oral=color=>new T.MeshBasicMaterial({color}),inside=oral('#36101b'),tongue=oral('#ce605e')
  for(const [name,m,v0,v1,off] of [['Mouth',inside,0,1,.027],['Teeth',oral('#fff0dc'),.66,.96,.041],['Tongue',tongue,.05,.27,.04]]){
    patch(head,name,m,40,8,(u,v,p)=>{
      const isTooth=name==='Teeth',isTongue=name==='Tongue'
      let h=v0+v*(v1-v0)
      if(isTooth)h=1-(1-h)*clamp(p.open+p.wide+.25*p.smile)
      if(isTongue)h=h*clamp(p.open*1.45)
      const [x,y,c]=mouth(u,h,p)
      return [x,y,depth(x,y)+off+.008*c]
    },mouthKeys)
  }
  for(const top of [0,1]){
   patch(head,top?'Upper_lip':'Lower_lip',lips,48,8,(u,v,p)=>{
    let [x,y,c]=mouth(u,top,p)
    y+=(top?1:-1)*(v-.1)*c*(emoji?.015:top?.043+.012*sin(PI*u*3)**2:.065)
    return [x,y,depth(x,y)+.046+.024*sin(PI*v)*c]
   },mouthKeys)
  }
  if(opts.beard&&!emoji){
    for(const s of [-1,1]){
     line(head,'Moustache',hair,[[s*.002,-.329,.791],[s*.11,-.321,.773],[s*.212,-.346,.733],[s*.287,-.401,.684]],.031)
     for(let i=0;i<17;i++){
       const x=s*i*.014,y=-.805+.086*sq(x/.24),h=.151-.051*sq(x/.25)
       line(head,'Salt and pepper',i%4?hair:mat('#bfb1a4'),[[x,y,depth(x,y)+.008],[x*.96,y-h*.58,depth(x,y)-.05],[x*.84,y-h,depth(x,y)-.161]],.014)
     }
    }
  }
  if(!emoji&&opts.hat!=='none'){
    ball(head,'Hair',hair,[0,.15,-.202],[.829,.847,.677])
    for(const s of [-1,1]){
     for(let i=0;i<5;i++){
      const t=i*.31
      ball(head,'Curl',hair,[s*(.68-.12*t),-.18-.13*i,-.386],[.167,.222,.185],18)
     }
    }
  }
  if(opts.hat==='knit'){
    // Fine ribs are modeled in the folded cuff and the dome.
    function knit(n,lo,hi,fn,ribs){
     patch(head,n,cap,384,19,(u,v)=>{
       const t=TAU*u,r=fn(v)+.006*cos(ribs*t)*sin(PI*v)**.35
       return [sin(t)*r,lo+(hi-lo)*v+.035*cos(t)*(1-v),-cos(t)*r*.96-.055]
     },[],true)
    }
    knit('Knit crown',.515,1.17,v=>.863*Math.pow(Math.max(0,1-Math.pow(v,1.68)),.53),64)
    knit('Folded rib cuff',.385,.739,v=>.81+.104*Math.pow(sin(PI*v),.42)-.046*v,96)
    for(const [r,y] of [[.833,.414],[.827,.706]]){const b=loop(head,'Cuff seam',cap,[0,y,-.056],r,.024);b.scale.y=.96;b.rotation.x+=.04}
    ball(head,'Crown gather',cap,[0,1.152,-.055],[.084,.035,.081])
   }else if(opts.hat==='fedora'){
    const g=group(head,'Fedora',0,.46,-.033);g.rotation.z=-.048
    patch(g,'Felt',cap,80,24,(u,v)=>{const a=TAU*u,r=.87-.173*v-.081*v*v;return [r*sin(a),v*.635+.091*sq(sin(a))*v,-cos(a)*r*.96]},[],true)
    ball(g,'Crown top',cap,[0,.632,0],[.66,.11,.635])
    patch(g,'Sweep',cap,86,8,(u,v)=>{const t=TAU*u,r=.74+.44*v;return [r*sin(t),.08*sq(sin(t))*v+.054*sin(PI*v),r*cos(t)*.93]},[],true)
    loop(g,'Bound edge',cap,[0,.041,0],1.175,.025).scale.y=.93
    rod(g,'Ribbon',ink,[0,.06,0],[0,.206,0],.869,.833).scale.z=.963
   }else if(opts.hat==='curls'){
    for(let i=0;i<56;i++){
      const a=i*2.4,r=.17+.62*sqrt(i/56)
      ball(head,'Curl',hair,[sin(a)*r,.52+.42*sqrt(1-sq(r/.82))+.066*cos(3*a),cos(a)*r-.08],[.199,.194,.21],16)
    }
   }
 }

 // Articulated vinyl figure with independent shoulders, elbows, hips and knees.
 const body=group(pivot,'Outfit'),sole=mat('#e9e2d2'),pants=mat('#243045'),edge=mat(colorScale(opts.coat,.63)),warm=mat('#f99043')
 const neck=mat(opts.skin,.64)
 rod(body,'Neck',neck,[0,.06,0],[0,.43,0],.199)
 ball(body,'Hood',edge,[0,.237,-.128],[.467,.253,.35])
 box(body,'Puffer',coat,[0,-.087,0],[.807,.775,.529],.222)
 box(body,'Hem',edge,[0,-.431,0],[.727,.118,.46],.055)
 box(body,'Zipper',gold,[0,-.107,.268],[.019,.633,.02],.008)
 ball(body,'Collar',edge,[0,.203,0],[.346,.113,.316])
 box(body,'Zip tab',gold,[0,.12,.303],[.044,.083,.019],.008)
 for(const side of [-1,1]){
   line(body,'Hood cord',sole,[[side*.167,.191,.274],[side*.133,.083,.294],[side*.147,-.011,.311]],.012)
   rod(body,'Aglet',gold,[side*.147,-.011,.311],[side*.147,-.054,.311],.016)
   const seam=box(body,'Pocket',edge,[side*.237,-.253,.255],[.028,.156,.024],.01);seam.rotation.z=side*.6
 }
 ball(body,'Badge',warm,[.258,.057,.265],[.061,.06,.019])
 for(const s of [-1,1]){
   const tag=s<0?'L':'R',arm=group(body,'Shoulder_'+tag,s*.39,.084,0),
   elbow=group(arm,'Elbow_'+tag,0,-.327,0)
   ball(arm,'Sleeve',coat,[0,-.124,0],[.145,.25,.186]);ball(elbow,'Sleeve',coat,[0,-.049,0],[.139,.219,.157])
   rod(elbow,'Cuff',edge,[0,-.182,0],[0,-.266,0],.134,.112)
   const palm=group(elbow,'Hand_'+tag,0,-.321,0)
   ball(palm,'Palm',neck,[0,0,0],[.096,.105,.095])
   for(let j=-1.5;j<=1.5;j++)ball(palm,'Finger',neck,[j*.037,-.078+.011*abs(j),.012],[.025,.069-.009*abs(j),.048],14)
   ball(palm,'Thumb',neck,[-s*.078,-.015,.047],[.04,.074,.048],16).rotation.z=-s*.34
   const leg=group(body,'Hip_'+tag,s*.195,-.425,0),knee=group(leg,'Knee_'+tag,0,-.31,0)
   ball(leg,'Trouser',pants,[0,-.126,0],[.165,.241,.199]);ball(knee,'Trouser',pants,[0,-.07,-.002],[.154,.212,.179])
   rod(knee,'Ankle',black,[0,-.173,0],[0,-.233,0],.145)
   const shoe=group(knee,'Trainer_'+tag,0,-.275,.05)
   box(shoe,'Sneaker',sole,[0,0,.052],[.349,.222,.526],.103)
   box(shoe,'Sole',white,[0,-.096,.049],[.366,.081,.55],.039)
   box(shoe,'Heel',coat,[0,.038,-.148],[.33,.113,.087],.039)
   for(let j=0;j<3;j++)box(shoe,'Lace',edge,[0,.102,.033+j*.055],[.155,.023,.022],.009)
   moving(arm,(p,t)=>{
     const wave=s>0?p.wave:0
     arm.rotation.set(-.13+s*p.stride*.51-wave*.27,0,s*(.204+.16*abs(p.sway)+wave*1.62))
     elbow.rotation.set(-.21-wave*.12,0,s*(.04+wave*(.99+.34*sin(t*6))))
     palm.rotation.z=wave*.27*cos(t*6)
     leg.rotation.x=-s*p.stride*.54
     knee.rotation.x=Math.max(0,p.stride*s)*.55
     shoe.rotation.x=-leg.rotation.x-knee.rotation.x
   });links.push(elbow,palm,leg,knee,shoe)
 }
 const morphs=[]
 root.traverse(o=>{if(o.morphTargetInfluences?.length)morphs.push(o)})
 function pose(p,t=0){
   for(const f of updates)f(p,t)
   pivot.rotation.set(0,p.sway*.22,p.sway*.106)
   pivot.position.y=.72+.008*sin(t*2)+.026*sq(p.stride)
   head.rotation.set(p.nod*.17+p.open*.035,p.turn*.49+p.gaze*.058,-p.tilt*.26-p.smirk*.036)
   for(const m of morphs)for(const [k,i] of Object.entries(m.morphTargetDictionary))m.morphTargetInfluences[i]=p[k]||0
 }
 function frame(full){
   body.visible=full
   const scale=full?.57*opts.scale:opts.scale
   head.scale.set(scale*opts.face,scale,scale)
   head.position.y=full?.709:.76
   root.position.y=full?0:-1.48
 }
 function release(){
   const done=new Set()
   root.traverse(o=>{o.geometry?.dispose();if(o.material&&!done.has(o.material)){o.material.map?.dispose();o.material.dispose();done.add(o.material)}})
 }
 frame(false);pose(zero)
 return {root,head,body,pivot,links:[head,pivot,...links],morphs,pose,frame,release}
}
// Recover the visible profile from alpha. The posterior cranium is an estimate.
// Use separate loops at the lip seam so jaw opening reveals a modeled interior.
function photoSculpt(g,photo){
 const {frame,eyes,chin,mouth}=photo,W=frame.width,raw=frame.getContext('2d').getImageData(0,0,W,W).data
 const bounds=[]
 let a=W,b=0
 for(let y=0;y<W;y++){
   let l=W,r=0
   for(let x=0;x<W;x++)if(raw[4*(y*W+x)+3]>130){l=Math.min(l,x);r=x}
   if(r-l>6){a=Math.min(a,y);b=y;bounds[y]=[(l+1)/W,(r-1)/W]}
 }
 if(b-a<40)throw Error('The portrait has no usable silhouette.')
 const h=(b-a)/W,k=2.01/h,center=.5*(b+a)/W
 const ey=.5*(eyes[0][1]+eyes[1][1]),cx=(eyes[0][0]+eyes[1][0])*.5,D=eyes[1][0]-eyes[0][0]
 const my=mouth?.[1]||ey+(chin-ey)*.57, mx=mouth?.[0]||cx
 function boundary(y){
   const c=clamp(Math.round(y*W),a,b);let lo=0,hi=0,n=0
   for(let i=c-3;i<=c+3;i++)if(bounds[i]){lo+=bounds[i][0];hi+=bounds[i][1];n++}
   return n?[lo/n,hi/n]:[.25,.75]
 }
 const tex=new T.CanvasTexture(frame);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const m=new T.MeshBasicMaterial({map:tex,alphaTest:.23})
 const faceKeys=['blink','wink','smile','brow','round','wide','gaze','open','cheek','smirk','squint','frown']
 function surface(x,y,sign,p){
   const [l,r]=boundary(y),u=(x-l)/(r-l),uniform=(x-cx)/D,v=(y-ey)/D
   const eye=x<cx?eyes[0]:eyes[1],dx=(x-eye[0])/D,dy=(y-eye[1])/D
   const mask=exp(-Math.pow(dx/.283,4)-Math.pow(dy/.23,4))
   const blink=p.blink+p.squint*.45+(x<cx?p.wink:0)
   const eyelid=clamp((.423-abs(dx))/.116)*clamp((.316-abs(dy))/.124)
   let X=x+p.gaze*.058*D*mask,Y=y+blink*D*(.036-dy)*.998*eyelid
   Y-=p.brow*.073*D*gauss(dx/.31,(dy+.301)/.09)
   const ex=(x-mx)/D,eyy=(y-my)/D,lip=exp(-Math.pow(ex/.51,6)-sq(eyy/.29))
   const smile=p.smile-p.frown,open=(.144*p.open+.008*p.smile+.018*p.wide)
   X+=D*(.115*p.smile+.165*p.wide-.385*p.round)*ex*lip
   Y+=D*(open*(sign>0?1:-.11)*clamp(1-sq(ex/.44))-.49*sq(ex)*smile-p.smirk*ex*.128)*lip
   const cheek=gauss((abs(uniform)-.59)/.27,(v-.38)/.258)
   Y-=D*cheek*.044*p.cheek
   const z=.68*sqrt(Math.max(0,1-sq(2*u-1)))*sqrt(Math.max(.001,1-sq((y-center)/h*2)))+
   .168*gauss(uniform/.201,(v-.417)/.212)+.086*gauss(uniform/.128,(v-.159)/.396)+(.047+.037*p.cheek)*cheek-.047*mask+.064*lip
   return [(X-.5)*k,(center-Y)*k,z]
 }
 // A closing eyelid needs a visible lash even after the eye texture collapses.
 for(const [index,eye] of eyes.entries()){
   patch(g,'Portrait_lid_'+index,new T.MeshBasicMaterial({color:'#3f1c1a'}),38,3,(u,v,p)=>{
    const a=u*2-1,arch=1-a*a,closed=p.blink+(index===0?p.wink:0)
    const x=eye[0]+a*D*.281,y=eye[1]+D*.036
    const q=surface(x,y,-1,zero)
    q[1]+=D*k*(.031*a*a+(v-.5)*.026*arch)*closed
    q[2]+=.019
    return q
   },index===0?['blink','wink']:['blink'])
 }
 const seam=x=>my+.029*D*Math.cos((x-mx)/D*6)
 for(const sign of [-1,1]){
   function location(u,v){
     let y=sign<0?a/W+(my-a/W)*v:my+(b/W-my)*v
     let [l,r]=boundary(y),x=l+(r-l)*u
     y+=(seam(x)-my)*(sign<0?v:1-v)**9
     return [x,y]
   }
   patch(g,sign<0?'Portrait_top':'Portrait_jaw',m,108,sign<0?104:46,(u,v,p)=>surface(...location(u,v),sign,p),faceKeys,true,(u,v)=>{const [x,y]=location(u,v);return [x,1-y]})
 }
 for(const [name,color,start,end] of [['Cavity','#340f1c',0,1],['Teeth','#fff1df',.01,.32],['Tongue','#bf5d69',.79,.98]]){
  patch(g,name,new T.MeshBasicMaterial({color}),42,3,(u,v,p)=>{
    const x=mx+D*(u-.5)*.88,y=seam(x),top=surface(x,y,-1,p),lo=surface(x,y,1,p)
    return [top[0],top[1]+(lo[1]-top[1])*(start+v*(end-start)),top[2]-(name==='Cavity'?.006:.003)]
  },faceKeys)
 }
 patch(g,'Occiput',mat('#30262a',.83),56,86,(u,v)=>{
   const y=a/W+h*v,[l,r]=boundary(y),t=PI*u
   return [((r+l)/2-.5+(r-l)*.5*cos(t))*k,(center-y)*k,-.68*sin(t)*sqrt(Math.max(0,1-sq(2*v-1)))]
 })
}


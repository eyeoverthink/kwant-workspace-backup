import * as T from 'three'
import {canvas} from './matte.js'
import layout from '../review/room-layout.json'
import opening from '../review/openings.json'
const pi=Math.PI, V=(...a)=>new T.Vector3(...a), map=([x,y,z])=>[x,z,-y]
const basic=color=>new T.MeshBasicMaterial({color}), metal=(color,metalness=.4,roughness=.4)=>new T.MeshStandardMaterial({color,metalness,roughness})
function texture(d,paint) {
 const c=canvas(d);paint(c.getContext('2d'),d)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
function radial(stops,grain=0){
 return texture(768,(c,d)=>{
   const g=c.createRadialGradient(d/2,d/2,0,d/2,d/2,d*.5)
   for(const [t,v] of stops)g.addColorStop(t,v)
   c.fillStyle=g;c.fillRect(0,0,d,d)
   if(grain){
     const a=c.getImageData(0,0,d,d)
     let seed=7
     for(let i=0;i<a.data.length;i+=4){seed=seed*16807%2147483647
       const v=(seed/2147483647-.5)*grain
       for(let k=0;k<3;k++)a.data[i+k]+=v
     }
     c.putImageData(a,0,0)
   }
 })
}
const boxGeo=new T.BoxGeometry()
function mesh(parent,geometry,material,x,y,z){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m
}
function box(g,m,w,h,d,x,y,z){
 const b=mesh(g,boxGeo,m,x,y,z);b.scale.set(w,h,d);return b
}
function cyl(g,m,r,h,x,y,z,n=96,r2=r){
 return mesh(g,new T.CylinderGeometry(r,r2,h,n),m,x,y,z)
}
function link(g,m,a,b,r,n=12){
 const v=V(...a),w=V(...b),p=v.clone().lerp(w,.5)
 const tube=cyl(g,m,r,v.distanceTo(w),...p,n)
 tube.quaternion.setFromUnitVectors(V(0,1,0),w.sub(v).normalize());return tube
}
function ring(g,m,r,t,x,y,z,floor=false,start=0,length=2*pi){
 const b=mesh(g,new T.TorusGeometry(r,t,8,128,length),m,x,y,z);b.rotation.z=start
 if(floor)b.rotation.x=-pi/2
 return b
}
const plane=(g,m,w,h,...pos)=>mesh(g,new T.PlaneGeometry(w,h),m,...pos)
function group(parent,name,x=0,y=0,z=0){const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g}
function spotShadow(g,size,x,y,z,opacity=.8){
 const m=new T.MeshBasicMaterial({map:radial([[0,'#000'],[.48,'#000000cc'],[.8,'#00000038'],[1,'#00000000']]),transparent:true,depthWrite:false,opacity})
 const s=plane(g,m,size,size,x,y,z);s.rotation.x=-pi/2;s.userData.fx=true
}
const palettes=[
 ['#7ec1ba','#356862','#142d31','#0b181f','#bdf8de',0x6bf6ed],
 ['#ffbd84','#bc684b','#532d28','#21191b','#ffdab3',0xff7935],
 ['#b1abe0','#605c91','#2d294e','#151529','#e0d7ff',0x9691ff],
 ['#e4dfcc','#918d7f','#474743','#1d1e1d','#f8f4e4',0xfff0c9]]
export class Room {
 constructor(el,alpha=false){
  this.el=el
  const renderer=this.ren=new T.WebGLRenderer({canvas:el,antialias:true,alpha,preserveDrawingBuffer:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  const scene=this.scene=new T.Scene();scene.background=new T.Color('#101217')
  this.cam=new T.PerspectiveCamera(layout.productionCamera.verticalFovDegrees,1,.04,40)
  this.mode=0;this.yaw=0;this.pitch=0;this.zoom=1
  const shell=group(scene,'shell'),room=group(scene,'lower'),roof=group(scene,'roof')
  const dark=metal(0x191d22,.35),black=metal(0x10151a,.25),bronze=metal(0xbd8449,.66,.29),gold=basic(0xefad6c),hot=basic(0xffdda3),steel=metal(0x818889,.65,.28)
  const floor=metal(0x38342f,.28,.47),wall=metal(0x343133,.15,.83)
  const key=this.key=new T.DirectionalLight(0xffe4c2,2.15),fill=this.fill=new T.DirectionalLight(0xbedfff,1.48)
  key.position.set(-3,3,2);fill.position.set(3,2,-1);scene.add(key,fill,new T.HemisphereLight(0xfff4e1,0x8c7873,1.15))
  const back=this.back=new T.PointLight(0x6bf6ed,8,7,1.9)
  back.position.set(0,1.38,-2.68);scene.add(back)
  const up=new T.PointLight(0xffd3a2,9,7,2);up.position.set(0,3.57,-1.4);scene.add(up)
  for(const s of layout.surfaces){
    const [w,d,h]=s.dimensionsMeters
    let obj
    if(s.id==='south'){
     const o=opening.openings[0],half=o.widthMeters/2,a=o.heightMeters
     // Opening study. Split at the lintel so the horizontal section exposes the passage.
     const pier=w/2-half
     for(const sgn of [-1,1])box(shell,wall,pier,a,d,sgn*(half+pier/2),a/2,4+d/2).name='south'
     obj=box(shell,wall,w,h-a,d,0,(h+a)/2,4+d/2);obj.userData.header=true
    }else obj=box(shell,s.kind==='floor'?floor:wall,w,h,d,...map(s.location))
    obj.name=s.id
  }
  // Contrasting recessed floor joins and brass approach marks.
  for(let i=-3;i<=3;i++)box(room,black,.006,.002,8,i,.001,0)
  for(let i=-3;i<=3;i++)box(room,black,8,.002,.006,0,.001,i)
  for(const s of [-1,1]){
    box(room,bronze,.021,.004,6.3,1.25*s,.002,3.2)
    for(let i=0;i<3;i++)box(room,gold,.045,.006,.17,1.25*s,.003,4.36+i*.31)
    box(room,bronze,.045,3.13,.24,s*1.427,1.565,4.105)
    for(let i=0;i<14;i++){
      box(room,dark,.105,3.91,.485,s*3.95,2.05,3.64-i*.554)
      box(room,bronze,.074,4,.026,s*3.878,2.05,3.4-i*.554)
    }
    for(let i=0;i<29;i++){
      box(room,metal(i%2?0x5b3824:0x694733,.23,.52),.052,4.05,.14,s*(1.99+i*.069),2.06,-3.874)
    }
    for(const x of [1.998,3.63]){
      box(room,bronze,.073,4,.17,s*x,2.05,-3.796)
      box(room,hot,.016,3.84,.02,s*x,2.08,-3.706)
    }
    const light=new T.PointLight(0xff8d42,3.4,3.2,1.65);light.position.set(2.82*s,.53,-3.32);scene.add(light)
    box(room,black,1.9,.16,.25,s*2.99,.08,-3.83)
    box(room,gold,1.9,.023,.24,s*2.99,.15,-3.81)
  }
  box(room,bronze,2.9,.045,.24,0,3.125,4.105).userData.header=true
  const sign=texture(512,c=>{c.fillStyle='#111317';c.fillRect(0,0,512,512);c.fillStyle='#f0b76f';c.font='700 94px sans-serif';c.textAlign='center';c.fillText('PI   /   01',256,290)})
  sign.repeat.y=.29;sign.offset.y=.355
  box(room,bronze,1.36,.43,.047,0,3.55,4.222).name='sign plate'
  plane(room,new T.MeshBasicMaterial({map:sign}),1.3,.38,0,3.55,4.247).name='arrival sign'
  // Shallow ribbed architecture surrounds a fixed, luminous photographic sweep.
  this.sweep=new T.MeshBasicMaterial()
  const sweep=plane(room,this.sweep,3.99,4.19,0,2.095,-3.97)
  sweep.name='graded cyclorama'
  this.haloMat=basic(0xcaffea)
  const h=1.72
  ring(room,bronze,1.737,.018,0,h+.12,-3.91)
  ring(room,this.haloMat,1.685,.008,0,h+.12,-3.88)
  ring(room,this.haloMat,1.714,.003,0,h+.12,-3.89)
  for(let i=0;i<72;i++){
    const a=i*pi/36,ext=i%6===0?.069:.026
    const v=box(room,i%6===0?hot:bronze,.008,ext,.011,Math.sin(a)*1.79,h+.12+Math.cos(a)*1.79,-3.9)
    v.rotation.z=-a
  }
  const glow=new T.MeshBasicMaterial({map:radial([[0,'#00000000'],[.8,'#b4f4ff00'],[.855,'#b4f4ff28'],[.87,'#dcffff7c'],[.885,'#b4f4ff24'],[.97,'#b4f4ff00'],[1,'#00000000']]),transparent:true,opacity:.48,depthWrite:false,blending:T.AdditiveBlending})
  plane(room,glow,3.88,3.88,0,h+.12,-3.855).userData.fx=true
  const stage=group(room,'projection base',...map(layout.stage.center)),top=layout.stage.height
  spotShadow(stage,3.55,0,.007,0)
  for(const [r,y,d,m] of [[1.18,.045,.09,black],[1.174,.095,.012,gold],[1.119,.128,.054,bronze],[1.096,.169,.028,hot],[1.105,.212,.06,dark],[1.12,.248,.014,bronze],[1.11,.271,.038,metal(0x595854,.41)]]){
    cyl(stage,m,r,d,0,y,0,144)
  }
  ring(stage,this.haloMat,1.018,.008,0,top+.004,0,true);ring(stage,bronze,.9,.009,0,top+.003,0,true)
  for(let i=0;i<48;i++){
    const a=i*pi/24
    const r=box(stage,i%4?bronze:hot,.009,.004,i%4?.033:.07,.96*Math.sin(a),top+.002,.96*Math.cos(a))
    r.rotation.y=a
  }
  spotShadow(stage,1.48,0,top+.009,0,.74)
  const cover=group(roof,'overhead',...map(layout.fixtures.ceilingDisc))
  cyl(cover,bronze,1.41,.06,0,-.03,0);cyl(cover,black,1.33,.09,0,-.05,0);cyl(cover,hot,1.23,.04,0,-.096,0)
  for(const s of [-1,1]){
    box(roof,black,.23,.14,7.98,s*2.74,4.13,0)
    for(let i=0;i<4;i++)box(roof,hot,.09,.022,1.62,s*2.74,4.05,-3+2*i)
  }
  this.lamps=[]
  layout.instances.forEach(ins=>{
    const side=Math.sign(ins.location[0]),g=group(room,ins.id,...map(ins.location))
    // Mirroring the stands preserves the working clearance on both sides.
    g.rotation.y=-side*1.435
    spotShadow(g,1.52,0,.008,0)
    for(let i=0;i<3;i++){
      const a=pi*(.5+i*2/3),x=-side*.51*Math.sin(a),z=.51*Math.cos(a)
      link(g,dark,[0,.48,0],[x,.025,z],.024)
      link(g,steel,[0,.177,0],[x*.69,.173,z*.69],.012)
      cyl(g,black,.037,.045,x,.0225,z,12);spotShadow(g,.25,x,.01,z)
    }
    for(const [y,b,r,m] of [[.145,.51,.038,black],[.48,1.07,.029,dark],[1.07,1.65,.021,steel],[1.65,1.97,.019,dark]]){
      cyl(g,m,r,b-y,0,(b+y)/2,0,18)
      cyl(g,bronze,r*1.4,.052,0,y,0,18)
      link(g,dark,[0,y,0],[0,y,.085],.014)
    }
    const head=group(g,'hood',0,1.94,0);head.rotation.x=.12
    function disk(m,r,t,z,r2=r,n=8){
      const a=cyl(head,m,r,t,0,0,z,n,r2);a.rotation.x=pi/2;a.rotateY(pi/8);return a
    }
    disk(dark,.124,.265,-.113,.107,32)
    disk(bronze,.126,.016,-.19,.126,32)
    disk(black,.16,.056,.008,.134,24)
    disk(metal(0x242830,.14,.68),.562,.462,.268,.15)
    disk(black,.565,.065,.528)
    for(let i=0;i<8;i++){
      const a=i*pi*.25+pi/8,x=Math.sin(a),y=Math.cos(a)
      link(head,metal(0x454448,.47),[.15*x,.15*y,.036],[.566*x,.566*y,.505],.0048,6)
    }
    const cloth=new T.MeshBasicMaterial({map:radial([[0,'#fffbee'],[.58,'#fff6e5'],[.93,'#ddc9b7'],[1,'#b3a399']],9)})
    this.lamps.push(cloth)
    const face=mesh(head,new T.CircleGeometry(.535,8,pi/8),cloth,0,0,.564)
    for(const s of [-1,1]){
      link(g,dark,[0,1.71,0],[s*.165,1.71,0],.021)
      link(g,dark,[s*.165,1.71,0],[s*.165,1.94,0],.021)
      link(g,bronze,[s*.1,1.94,0],[s*.194,1.94,0],.041)
    }
  })
  this.screen=plane(scene,new T.MeshBasicMaterial({transparent:true,depthWrite:false}),1,1,0,layout.stage.portraitZ,-1.45)
  this.screen.scale.setScalar(layout.stage.portraitHeight/.83)
  this.screen.renderOrder=10;this.screen.name='portrait'
  this.palette(0);this.lighting(-.24)
 }
 palette(i){
  const [a,b,c,d,e,l]=palettes[i]
  this.sweep.map?.dispose()
  this.sweep.map=radial([[0,a],[.46,b],[.82,c],[1,d]],10)
  this.sweep.needsUpdate=true;this.haloMat.color.set(e);this.back.color.setHex(l)
 }
 lighting(dir){
   this.key.intensity=1.82-1.55*dir;this.fill.intensity=1.82+1.55*dir
   this.lamps.forEach((m,i)=>m.color.setScalar(.82+(i?1:-1)*dir*.62))
 }
 portrait(c){
   const m=this.screen.material
   if(!m.map){m.map=new T.CanvasTexture(c);m.map.colorSpace=T.SRGBColorSpace;m.needsUpdate=true}
   m.map.image=c;m.map.needsUpdate=true
 }
 resize(){
   const w=this.el.clientWidth,h=this.el.clientHeight
   if(!w||!h)return
   this.ren.setSize(w,h,false);this.cam.aspect=w/h
 }
 draw(){
   const c=this.cam, r=5.13
   c.position.set(Math.sin(this.yaw)*r,1.65+this.pitch,Math.cos(this.yaw)*r-1.45)
   c.lookAt(0,this.mode===1?1.67:layout.productionCamera.target[2],-1.45)
   c.fov=(this.mode===1?27:layout.productionCamera.verticalFovDegrees)/this.zoom
   if(c.aspect<1.6)c.fov=Math.max(c.fov,(this.mode===1?23:Math.min(52,65/c.aspect))/this.zoom)
   c.fov=Math.min(83,c.fov)
   c.updateProjectionMatrix();this.screen.quaternion.copy(c.quaternion)
   this.ren.render(this.scene,c)
 }
 // Orthographic review projections use the very same mesh buffers as the concept camera.
 plan(kind){
   const r=this.ren,vertical=['lower','ceiling'].includes(kind),cam=new T.OrthographicCamera(-4.7,4.7,vertical?5.75:2.65,vertical?-5.75:-2.65,.01,50)
   const side={north:[0,2.1,10],south:[0,2.1,10],east:[-10,2.1,0],west:[10,2.1,0]}[kind]
   if(vertical){cam.position.set(0,kind==='lower'?16:-16,1.1);cam.up.set(0,0,-1);cam.lookAt(0,0,1.1)}
   else{cam.position.set(...side);cam.lookAt(0,2.1,0)}
   const out=new T.Scene();out.background=new T.Color(0xffffff)
   const lines=new T.LineBasicMaterial({color:0x161616})
   const fills=[0xffffff,0xf0f0f0,0xb9b9b9,0xe1e1e1,0xd3d3d3].map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}))
   this.scene.updateMatrixWorld(true)
   this.scene.traverse(m=>{
     if(!m.isMesh||m===this.screen||m.userData.fx||m.name==='lid')return
     const roof=m.parent.name==='roof'||m.parent.name==='overhead'
     const wall=['north','south','east','west'].includes(m.name)
     if(vertical){
       if(kind==='lower'&&roof)return
       if(kind==='ceiling'&&!roof&&!wall)return
       if(m.userData.header&&kind==='lower')return
       if(kind==='ceiling'&&m.name==='south'&&!m.userData.header)return
     }else{
       if(wall&&m.name!==kind)return
       if(kind==='north'&&m.getWorldPosition(V()).z>3.7)return
       if(kind==='south'&&m.name==='apron')return
       if(m.name==='arrival sign'&&kind!=='south')return
       if(kind==='south'&&!wall&&m.name!=='arrival sign'&&m.getWorldPosition(V()).z<3.94)return
       if(kind==='east'&&m.getWorldPosition(V()).x<3.8)return
       if(kind==='west'&&m.getWorldPosition(V()).x>-3.8)return
     }
     const f=wall&&vertical?2:wall||['floor','apron'].includes(m.name)?0:roof?4:m.parent.name==='hood'?2:1
     const copy=new T.Mesh(m.geometry,fills[f]);copy.matrixAutoUpdate=false;copy.matrix.copy(m.matrixWorld);out.add(copy)
     const e=new T.LineSegments(new T.EdgesGeometry(m.geometry,27),lines);e.matrixAutoUpdate=false;e.matrix.copy(copy.matrix);out.add(e)
   })
   r.setPixelRatio(1);r.setSize(1504,vertical?1840:848,false);r.render(out,cam)
   const png=this.el.toDataURL()
   out.traverse(m=>{if(m.isLineSegments)m.geometry.dispose()});lines.dispose();fills.forEach(m=>m.dispose())
   r.setPixelRatio(Math.min(2,devicePixelRatio));this.resize();this.draw();return png
 }
}


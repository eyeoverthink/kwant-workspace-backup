import detector from './detector.json'
export const S=768
export function canvas(w=S,h=w) {
  const c=document.createElement('canvas')
  c.width=w;c.height=h;return c
}
const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
const avg=a=>a.reduce((s,v)=>s+v,0)/a.length
const median=a=>a.sort((a,b)=>a-b)[a.length>>1]
const sq=x=>x*x
// OpenCV frontalface_alt2. Each tree compares Haar rectangle sums against
// the variance in an 18x18 interior. All scales use the original 20x20 grid.
function frontal(lum) {
 const matches=[], [features,stages]=detector
 for(let side=23;side<=131;side=Math.ceil(side*1.09)){
   const k=S/side,d=side+1,a=new Float64Array(d*d),b=new Float64Array(d*d)
   for(let y=0;y<side;y++){
     let r=0,t=0
     for(let x=0;x<side;x++){
       const i=(y+1)*d+x+1
       let v=0
       for(const sy of [.2,.5,.8])for(const sx of [.2,.5,.8])v+=lum[Math.floor((y+sy)*k)*S+Math.floor((x+sx)*k)]
       v/=9;r+=v;t+=v*v;a[i]=a[i-d]+r;b[i]=b[i-d]+t
     }
   }
   function sum(a,o,w,h){return a[o]-a[o+w]-a[o+h*d]+a[o+w+h*d]}
   for(let y=0;y<=side-20;y++) scan:for(let x=0;x<=side-20;x++){
     const xy=y*d+x,off=xy+d+1
     const norm=Math.sqrt(Math.max(1,sum(b,off,18,18)*324-sq(sum(a,off,18,18))))
     if(norm<1650)continue
     for(const [threshold,trees] of stages){
       let score=0
       for(const [tree,leaves] of trees){
         let node=0
         do {
           const i=node*4
           let value=0
           for(const [rx,ry,w,h,v] of features[tree[i+2]])value+=sum(a,xy+rx+ry*d,w,h)*v
           node=tree[i+(value<tree[i+3]*norm?0:1)]
         }while(node>0)
         score+=leaves[-node]
       }
       if(score<threshold-1e-5)continue scan
     }
     matches.push([(x+10)*k,(y+10)*k,20*k])
   }
 }
 let best=[],weight=0
 for(const [x,y,w] of matches){
   const group=matches.filter(([u,v,z])=>Math.hypot(u-x,v-y)<w*.155 && Math.abs(w-z)<w*.27)
   const q=group.length*w/(1+sq((x-S/2)/S))
   if(q>weight){best=group;weight=q}
 }
 return best.length>1?[0,1,2].map(i=>avg(best.map(m=>m[i]))):null
}
const linear=Array.from({length:256},(_,x)=>x<=10?x/3294.6:((x/255+.055)/1.055)**2.4)
const labF=t=>t>.008856?Math.cbrt(t):7.787*t+16/116
export function lab(r,g,b){
 r=linear[r];g=linear[g];b=linear[b]
 const x=labF((.412456*r+.357576*g+.180437*b)/.95047),y=labF(.212673*r+.715152*g+.072175*b),z=labF((.019334*r+.119192*g+.950304*b)/1.08883)
 return [116*y-16,500*(x-y),200*(y-z)]
}
function iris(lum,x0,y0,w){
 const r=w*.039,scale=Math.max(1,Math.round(r/6))
 let peak=-1e7,out=[x0,y0]
 const at=(x,y)=>lum[clamp(Math.round(y),0,S-1)*S+clamp(Math.round(x),0,S-1)]
 for(let y=y0-w*.078;y<=y0+w*.078;y+=scale)for(let x=x0-w*.088;x<=x0+w*.088;x+=scale){
   let disk=0,side=0,lower=0
   for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
     disk+=at(x+r*i/4,y+r*j/4)
     side+=(at(x+r*(1.72+i/5),y+r*j/4)+at(x-r*(1.72+i/5),y+r*j/4))*.5
     lower+=at(x+r*i/4,y+r*(1.55+j/5))
   }
   const score=(.82*side+.18*lower-disk)/35-7*sq((x-x0)/r)-6*sq((y-y0)/r)
   if(score>peak){peak=score;out=[Math.round(x),Math.round(y)]}
 }
 return out
}
export function analyze(image,knownPNG=false) {
 const orig=canvas(), c=orig.getContext('2d',{willReadFrequently:true}),k=S/Math.max(image.width,image.height)
 const x0=Math.round((S-image.width*k)/2),y0=Math.round((S-image.height*k)/2)
 c.imageSmoothingQuality='high';c.drawImage(image,x0,y0,S-x0*2,S-y0*2)
 const data=c.getImageData(0,0,S,S).data,n=S*S,luma=new Float32Array(n),delta=new Float32Array(n)
 let minX=S,maxX=0,minY=S,maxY=0,clear=0
 const borders=[[],[],[]]
 for(let i=0;i<n;i++){
   const x=i%S,y=Math.floor(i/S),j=i*4
   luma[i]=.299*data[j]+.587*data[j+1]+.114*data[j+2]
   if(x<x0||x>=S-x0||y<y0||y>=S-y0)continue
   if(data[j+3]<16){clear++;continue}
   minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY)
   if(x===x0||y===y0||x===S-x0-1||y===S-y0-1)lab(...data.subarray(j,j+3)).forEach((q,i)=>borders[i].push(q))
 }
 if(minX>=maxX||minY>=maxY)throw Error('This image is empty.')
 const alpha=knownPNG||clear>.12*(S-2*x0)*(S-2*y0)
 const bg=borders.map(a=>median(a)||0)
 if(!alpha)for(let i=0;i<n;i++){
   const [l,a,b]=lab(data[4*i],data[4*i+1],data[4*i+2])
   delta[i]=Math.sqrt(sq(l-bg[0])+sq(a-bg[1])+sq(b-bg[2]))
 }
 const detected=knownPNG?null:frontal(luma)
 let [cx,cy,w]=detected||[(minX+maxX)/2,minY+(maxY-minY)*(alpha?.56:.49),alpha?(maxY-minY)*.63:Math.min(maxX-minX,maxY-minY)*.52]
 const eyeY=knownPNG?minY+(maxY-minY)*.505:cy-w*.105
 const eyes=[-1,1].map(s=>iris(luma,cx+s*w*(knownPNG?.205:.184),eyeY,w))
 const yc=(eyes[0][1]+eyes[1][1])/2
 cx=(eyes[0][0]+eyes[1][0])/2
 let chin=maxY,top=minY
 if(!alpha){
   const line=y=>{
     let v=0
     for(let x=-16;x<=16;x++)v+=luma[clamp(y,0,S-1)*S+clamp(Math.round(cx)+x,0,S-1)]
     return v/33
   }
   let best=-Infinity
   for(let y=Math.floor(yc+.52*w);y<Math.min(yc+.79*w,maxY-4);y++){
     const score=line(y-4)-line(y+4)-8*sq(((y-yc)/w-.65)/.12)
     if(score>best){best=score;chin=y+4}
   }
   top=Math.max(minY,Math.floor(yc-.94*w))
 }
 // The two side guides set the jaw width. Crown and chin can move independently.
 const guides={eyes,chin,top,cx,half:w*.478,threshold:13,alpha,strokes:[]}
 return {orig,data,delta,guides,detected:!!detected||alpha,initial:structuredClone(guides)}
}
export function envelope(g,y) {
 const eyeY=(g.eyes[0][1]+g.eyes[1][1])*.5
 const t=clamp((y-eyeY)/(g.chin-eyeY))
 if(y<eyeY) return g.half*(1+.52*clamp((eyeY-y)/(.48*g.half)))*Math.sqrt(Math.max(0,1-Math.pow((eyeY-y)/Math.max(1,eyeY-g.top),5)))
 // Keep ears, then narrow the contour towards the submandibular shadow.
 return g.half*(1-.155*clamp((t-.24)/.24))*Math.pow(1-Math.pow(t,2.08),1/2.08)
}
export function cutout(photo){
 const {data,delta,guides:g}=photo,n=S*S,mask=new Uint8Array(n),queue=new Int32Array(n)
 const c=canvas(),ctx=c.getContext('2d'),buf=ctx.createImageData(S,S),out=buf.data
 const [le,re]=g.eyes,ey=(le[1]+re[1])*.5
 let start=0,end=0
 function mark(i){
   if(mask[i])return
   if(data[i*4+3]>12 && delta[i]>=g.threshold)return
   mask[i]=1;queue[end++]=i
 }
 if(!g.alpha){
   for(let i=0;i<S;i++){mark(i);mark(n-i-1);mark(i*S);mark(i*S+S-1)}
   while(start<end){
     const i=queue[start++]
     if(i%S)mark(i-1);if(i%S!==S-1)mark(i+1);if(i>=S)mark(i-S);if(i<n-S)mark(i+S)
   }
 }
 // Only retain the part connected to the face inside the sculpted silhouette.
 const raw=new Uint8Array(n)
 for(let y=0;y<S;y++){
   const half=envelope(g,y)
   for(let x=0;x<S;x++){
     const i=y*S+x
     if(g.alpha){raw[i]=data[i*4+3];continue}
     if(y<g.top||y>g.chin||mask[i]||Math.abs(x-g.cx)>half)continue
     if(y<ey-g.half*.13 && (Math.abs(x-g.cx)>g.half*.76||y<ey-g.half*.82) && delta[i]<g.threshold+12)continue
     raw[i]=data[i*4+3]
   }
 }
 if(!g.alpha){
   start=end=0;mask.fill(0)
   function include(i){if(raw[i]&&!mask[i]){mask[i]=1;queue[end++]=i}}
   for(let y=0;y<40;y++)for(let x=-18;x<=18;x++)include(Math.floor(ey+y)*S+Math.round(g.cx+x))
   while(start<end){
     const i=queue[start++]
     if(i%S)include(i-1);if(i%S!==S-1)include(i+1);if(i>=S)include(i-S);if(i<n-S)include(i+S)
   }
   for(let i=0;i<n;i++)if(!mask[i])raw[i]=0
   const scratch=new Uint8Array(n)
   for(let i=S+1;i<n-S-1;i++)scratch[i]=Math.min(raw[i],raw[i-1],raw[i+1],raw[i-S],raw[i+S])
   for(let i=3;i<n-3;i++)raw[i]=(scratch[i-3]+4*scratch[i-2]+8*scratch[i-1]+10*scratch[i]+8*scratch[i+1]+4*scratch[i+2]+scratch[i+3])/36
   for(let i=3*S;i<n-3*S;i++)scratch[i]=(raw[i-3*S]+4*raw[i-2*S]+8*raw[i-S]+10*raw[i]+8*raw[i+S]+4*raw[i+2*S]+raw[i+3*S])/36
   raw.set(scratch)
 }
 // Refinement strokes stay in original, uncropped image space, so guide edits
 // can be made in either order. Never restore beyond the source alpha.
 if(g.strokes.length){
   const pen=canvas().getContext('2d')
   pen.lineCap=pen.lineJoin='round'
   for(const stroke of g.strokes){
     const {points,keep,size}=stroke
     pen.strokeStyle=keep?'white':'black';pen.lineWidth=size
     pen.beginPath();pen.moveTo(...points[0])
     for(const p of points)pen.lineTo(...p)
     pen.lineTo(points.at(-1)[0]+.01,points.at(-1)[1]);pen.stroke()
   }
   const marks=pen.getImageData(0,0,S,S).data
   for(let i=0;i<n;i++){
     const v=marks[4*i+3]/255
     if(v)raw[i]=Math.round((1-v)*raw[i]+v*data[4*i+3]*marks[4*i]/255)
   }
 }
 let x1=S,y1=S,x2=0,y2=0
 out.set(data)
 for(let i=0;i<n;i++){
   const a=raw[i],j=i*4;out[j+3]=a
   if(!a)continue
   const x=i%S,y=Math.floor(i/S)
   if(a>12){x1=Math.min(x1,x);x2=Math.max(x2,x);y1=Math.min(y1,y);y2=Math.max(y2,y)}
   if(a<=216&&!g.alpha){
     let dist=99,near=i
     for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){
       const k=i+dx+dy*S,d=dx*dx+dy*dy
       if(raw[k]>216 && delta[k]>g.threshold+10 && d<dist && x+dx>=0 && x+dx<S){near=k;dist=d}
     }
     for(let ch=0;ch<3;ch++)out[j+ch]=data[near*4+ch]
   }
 }
 if(x2-x1<16||y2-y1<16)throw Error('No head found. Lower the background tolerance and check the guides.')
 ctx.putImageData(buf,0,0)
 const span=Math.max(x2-x1+1,y2-y1+1)/.83,corner=[(x1+x2+1-span)/2,(y1+y2+1-span)/2]
 const norm=([x,y])=>[(x-corner[0])/span,(y-corner[1])/span]
 const frame=canvas(),fc=frame.getContext('2d')
 fc.imageSmoothingQuality='high';fc.drawImage(c,...corner,span,span,0,0,S,S)
 return {frame,originalMask:c,eyes:[norm(le),norm(re)],w:g.half*2/span,chin:norm([g.cx,g.chin])[1]}
}


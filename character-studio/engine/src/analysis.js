import {lab} from '../../src/matte.js'
const round=(x,p=6)=>Number(x.toFixed(p))
const swatches={foreheadOrHat:[.49,.145],forehead:[.5,.405],cheek:[.29,.648],rightCheek:[.71,.648],nose:[.5,.6],chin:[.5,.887]}
export const deltaE76=(a,b)=>round(Math.hypot(...a.map((v,i)=>v-b[i])),4)
export const atlasSchema='fraymus-atlas/2'
export function telemetry(c){
 const w=c.width,h=c.height,a=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data
 let minX=w,minY=h,maxX=-1,maxY=-1,solid=0,edge=0,border=0
 for(let i=0;i<w*h;i++){
   const alpha=a[i*4+3]
   if(alpha<32)continue
   const x=i%w,y=i/w|0
   minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY)
   if(alpha<240)edge++;else solid++
   if(x===0||y===0||x===w-1||y===h-1)border++
 }
 if(maxX<0)throw Error('No visible sprite pixels. Check the alpha channel.')
 const bbox=[minX,minY,maxX+1,maxY+1],bw=maxX-minX+1,bh=maxY-minY+1
 const normalizedBBox=bbox.map((v,i)=>round(v/(i%2?h:w)))
 const L=i=>lab(a[i],a[i+1],a[i+2])[0]/100
 function zone([u,v]){
  const x=Math.round(minX+(bw-1)*u),y=Math.round(minY+(bh-1)*v),r=Math.max(1,Math.round(Math.min(w,h)*.024))
  let n=0,nLap=0,sum=0,squares=0
  const rgb=[0,0,0],cie=[0,0,0]
  for(let j=Math.max(y-r,0);j<=Math.min(y+r,h-1);j++)for(let k=Math.max(x-r,0);k<=Math.min(x+r,w-1);k++){
   const i=4*(j*w+k)
   if(a[i+3]<240)continue
   const color=lab(a[i],a[i+1],a[i+2])
   for(let q=0;q<3;q++){rgb[q]+=a[i+q];cie[q]+=color[q]}
   n++
   if(!k||!j||k>=w-1||j>=h-1||[i-4,i+4,i-4*w,i+4*w].some(z=>a[z+3]<240))continue
   const lap=L(i-4)+L(i+4)+L(i-4*w)+L(i+4*w)-4*color[0]/100
   sum+=lap;squares+=lap*lap;nLap++
  }
  return {center:[x,y],radius:r,pixels:n,laplacianPixels:nLap,
   hex:n?'#'+rgb.map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join(''):null,
   lab:n?cie.map(v=>round(v/n,4)):null,
   detailRMS:nLap?round(Math.sqrt(squares/nLap)):null,
   laplacianStd:nLap?round(Math.sqrt(Math.max(0,squares/nLap-(sum/nLap)**2))):null}
 }
 const zones=Object.fromEntries(Object.entries(swatches).map(([k,p])=>[k,zone(p)]))
 return {schema:'fraymus-telemetry/2',size:[w,h],bbox,normalizedBBox,
   coordinates:'Top left, [left, top, right, bottom), normalized by width and height. Alpha >= 32.',
   colorSpace:'sRGB / CIELAB D65, 2 degree observer. Arithmetic means over alpha >= 240.',
   detail:'Four-neighbor Laplacian of L*/100. Population standard deviation on opaque neighborhoods.',
   coverage:round(solid/(w*h)),widthRatio:round(bw/w),heightRatio:round(bh/h),edgePixels:edge,borderPixels:border,
   ...zones,hatToCheekDetail:zones.cheek.laplacianStd&&zones.foreheadOrHat.laplacianStd!=null?
      round(zones.foreheadOrHat.laplacianStd/zones.cheek.laplacianStd,3):null}
}
export function compare(actual,target){
 if(!target||target.schema!=='fraymus-telemetry/2'||target.size?.some((v,i)=>v!==actual.size[i]))throw Error('Choose a reference report at the same resolution.')
 const zones={}
 for(const k of Object.keys(swatches)){
  const a=actual[k],b=target[k]
  zones[k]={deltaE76:a.lab&&b.lab?deltaE76(a.lab,b.lab):null,
   deltaDetail:a.laplacianStd!=null&&b.laplacianStd!=null?round(a.laplacianStd-b.laplacianStd):null}
 }
 return {reference:target.cell||'A1',bboxDelta:actual.normalizedBBox.map((v,i)=>round(v-target.normalizedBBox[i])),
   deltaHeight:round(actual.heightRatio-target.heightRatio),deltaCoverage:round(actual.coverage-target.coverage),zones}
}
export function atlasReport(c,ids){
 const tile=document.createElement('canvas'),size=c.width/4
 tile.width=tile.height=size
 const ctx=tile.getContext('2d',{willReadFrequently:true})
 let ref,base;const cells={}
 for(const [i,cell] of ids.entries()){
  ctx.clearRect(0,0,size,size)
  const rect=[i%4*size,(i>>2)*size,size,size]
  ctx.drawImage(c,...rect,0,0,size,size)
  const m={cell,...telemetry(tile)},pixels=ctx.getImageData(0,0,size,size).data
  if(!ref){ref=m;base=pixels}
  let count=0,alphaChanges=0
  for(let j=0;j<pixels.length;j+=4){
    if(Math.abs(pixels[j+3]-base[j+3])>3)alphaChanges++
    if(Math.max(pixels[j+3],base[j+3])>=32&&[0,1,2,3].some(k=>Math.abs(pixels[j+k]-base[j+k])>3))count++
  }
  cells[cell]={rect,...m,vsA1:{...compare(m,ref),changedPixels:count,alphaChanges}}
 }
 return {schema:'fraymus-atlas-qa/1',reference:'A1',size,threshold:3,cells}
}

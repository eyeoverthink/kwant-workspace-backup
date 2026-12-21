import {analyze,cutout,envelope,S} from './matte.js'
import {Room} from './room.js'
import {Filter} from './filter.js'
const $=id=>document.getElementById(id)
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
let room,filter,source,subject,index=0,mode=0,light=0,palette=0,preset=1,compare=false,renderId=0,toastId,ticket=0,flatZoom=1
const fields=[['eye','Eye scale',35],['smooth','Clay smooth',100],['sheen','Specular sheen',20],['warmth','Skin warmth',35]]
const profiles=[[[2,25,1,2],[10,66,6,11],[16,85,15,16]],[[6,38,2,4],[23,86,8.5,15],[29,96,16,22]]]
const values={}
const dirs=[-.24,0,.24]
function tell(s){clearTimeout(toastId);$('message').textContent=s;$('message').hidden=false;toastId=setTimeout(()=>$('message').hidden=true,4200)}
function check(id,i){Array.from($(id).children).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))}
function listen(id,cb){Array.from($(id).children).forEach((b,i)=>b.onclick=()=>cb(i))}
function stripe(el){el.style.setProperty('--v',100*(el.value-el.min)/(el.max-el.min)+'%')}
function format(){
 fields.forEach(([id])=>{const el=$(id);el.value=values[id];$(id+'Val').textContent=el.value+'%';stripe(el)})
 check('presets',preset);check('lights',light);check('colors',palette);check('frames',index);check('modes',mode)
 $('compare').setAttribute('aria-pressed',compare);$('before').hidden=!compare
}
function draw(){
 if(!subject)return
 if(mode===2){
   const ctx=$('view').getContext('2d')
   ctx.clearRect(0,0,S,S);ctx.drawImage(compare?subject.frame:filter.view,0,0)
   $('view').style.transform='scale('+flatZoom+')'
 }else room.draw()
}
function apply(){
 if(!subject)return
 cancelAnimationFrame(renderId)
 renderId=requestAnimationFrame(()=>{
   const filtered=filter.render({...values,light:dirs[light],amount:index>=0&&index<9?.53:1,shut:[1,5,7].includes(index)?1:0})
   room.portrait(compare?subject.frame:filtered);room.lighting(dirs[light]);draw()
   $('busy').hidden=true;$('save').disabled=false
   document.body.dataset.ready='yes'
 })
}
function choose(i){
 preset=i;const p=profiles[Number(index<0||index===9)][i]
 fields.forEach(([id],k)=>values[id]=p[k]);compare=false;format();apply()
}
function recenter(){
 room.yaw=0;room.pitch=0;room.zoom=1;flatZoom=1;draw()
}
function pickView(i){
 mode=i;room.mode=i;$('flat').hidden=i!==2;$('world').style.visibility=i===2?'hidden':'visible'
 $('capture').hidden=$('divider').hidden=i===2;$('hint').hidden=i===2;check('modes',i);recenter()
}
function zoom(step){
 if(mode===2)flatZoom=clamp(flatZoom+step,.55,2.25)
 else room.zoom=clamp(room.zoom+step,.72,1.65)
 draw()
}
function orbit(x,y){
 if(mode===2)return
 room.yaw=clamp(room.yaw+x,-.59,.59);room.pitch=clamp(room.pitch+y,-.6,1.22);draw()
}
function install(s){subject=s;filter.load(subject)}
async function load(url,i,name){
 const current=++ticket
 $('busy').textContent='Fitting portrait…';$('busy').hidden=false;$('save').disabled=true
 document.body.dataset.ready='no'
 try{
   const im=new Image();im.src=url;await im.decode()
   if(current!==ticket)return
   if(im.width*im.height>64000000||Math.min(im.width,im.height)<48)throw Error('Choose a photo between 48 pixels and 64 megapixels.')
   const isPi=i>=0&&i<9
   const a=analyze(im,isPi)
   let result
   try{result=cutout(a)}catch(e){a.guides.threshold=1;result=cutout(a);a.detected=false}
   const changeType=(index>=0&&index<9)!==isPi
   index=i;source=a;install(result)
   if(i===-1){previous={source:a,name};$('mine').hidden=false}
   $('title').textContent=name;$('index').textContent=isPi?'Pi  /  0'+(index+1):i===9?'SAMPLE PHOTO':'MY PHOTO'
   check('frames',index);compare=false
   if(changeType&&preset>=0)choose(preset)
   else {format();apply()}
   if(!a.detected){tell('Check the eye positions and head outline in Fit face.');openFit()}
 }catch(err){
   $('busy').hidden=true;$('save').disabled=!subject
   document.body.dataset.ready=subject?'yes':'no'
   tell(err.name==='EncodingError'?'That photo could not be opened. Try a PNG, JPEG or WebP.':err.message)
 }finally{if(url.startsWith('blob:'))URL.revokeObjectURL(url)}
}
function file(f){
 if(!f)return
 if(!['image/jpeg','image/webp','image/png','image/avif'].includes(f.type))return tell('Choose a PNG, JPEG, WebP or AVIF photo.')
 load(URL.createObjectURL(f),-1,f.name.replace(/\.[^.]+$/,''))
}
function save(){
 if(!subject)return
 if(compare){compare=false;format();apply()}
 requestAnimationFrame(()=>{
  filter.view.toBlob(blob=>{
    if(!blob)return tell('The PNG could not be created.')
    const a=document.createElement('a');a.download='Pi-'+$('title').textContent.replace(/[^a-z0-9_-]/gi,'-').slice(0,70)+'.png'
    a.href=URL.createObjectURL(blob);a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),5000)
    tell('Saved filtered portrait  ·  768 × 768 RGBA')
  },'image/png')
 })
}
let work,drag=-1,fitResult,previous,tool=0,painting=false,guideText
function handles(g){
 const [l,r]=g.eyes,ey=(l[1]+r[1])/2
 return g.alpha?[l,r]:[l,r,[g.cx,g.chin],[g.cx,g.top],[g.cx-g.half,ey],[g.cx+g.half,ey]]
}
function paintFit(proof=true){
 const c=$('fitCanvas').getContext('2d'),g=work.guides
 c.clearRect(0,0,S,S);c.drawImage(source.orig,0,0)
 if(tool){
   c.fillStyle='rgba(17,20,25,.66)';c.fillRect(0,0,S,S)
   if(fitResult?.originalMask)c.drawImage(fitResult.originalMask,0,0)
 }else if(!g.alpha){
   c.beginPath()
   for(const s of [1,-1])for(let i=0;i<=180;i++){
     const y=g.top+(g.chin-g.top)*(s===1?i:180-i)/180;c.lineTo(g.cx+s*envelope(g,y),y)
   }
   c.closePath();c.strokeStyle='#ffbf88';c.lineWidth=3;c.setLineDash([9,8]);c.stroke();c.setLineDash([])
 }
 if(!tool)handles(g).forEach(([x,y],i)=>{
  c.beginPath();c.arc(x,y,i<2?15:12,0,Math.PI*2);c.strokeStyle='#101214';c.lineWidth=8;c.stroke()
  c.strokeStyle=i<2?'#a6ffe9':'#ffbf88';c.lineWidth=5;c.stroke()
  c.beginPath();c.arc(x,y,2,0,Math.PI*2);c.fillStyle='white';c.fill()
 })
 $('level').textContent=g.threshold;$('tolerance').value=g.threshold;stripe($('tolerance'))
 if(!proof)return
 const q=$('proof').getContext('2d');q.clearRect(0,0,S,S)
 try{fitResult=cutout(work);if(tool)paintFit(false);q.drawImage(fitResult.frame,0,0);$('warn').textContent='';$('apply').disabled=false}
 catch(err){$('warn').textContent=err.message;$('apply').disabled=true}
}
function fitMode(i){
  tool=i;painting=false;drag=-1;check('tools',i)
  $('guideText').textContent=tool?'Paint on the left image. The darker area is outside your cutout. Check the preview after each stroke.':guideText
  $('brush').hidden=!tool;$('maskControls').hidden=work.guides.alpha||!!tool
  $('undoMark').disabled=!work.guides.strokes.length
  $('diameter').textContent=$('radius').value+' px';stripe($('radius'))
  paintFit()
}
function openFit(){
 if(!source)return
 work={...source,guides:structuredClone(source.guides)};drag=-1
 guideText=work.guides.alpha?'Drag the mint circles to the pupils. The original transparency defines the outline.':'Drag the mint circles to the pupils. Use the orange handles for the crown, chin and width. Lower the tolerance to bring back missing detail.'
 $('maskControls').hidden=work.guides.alpha
 $('fitBox').showModal();fitMode(0)
}
function fitting(){
 const el=$('fitCanvas')
 function pos(e){
   const b=el.getBoundingClientRect()
   return [clamp((e.clientX-b.x)*S/b.width,0,S-1),clamp((e.clientY-b.y)*S/b.height,0,S-1)]
 }
 function strokeTo(x,y){
   const stroke=work.guides.strokes.at(-1),c=el.getContext('2d')
   c.lineCap='round';c.lineWidth=stroke.size;c.strokeStyle=stroke.keep?'rgba(107,249,199,.8)':'rgba(253,134,94,.9)'
   c.beginPath();c.moveTo(...stroke.points.at(-1));c.lineTo(x+.01,y);c.stroke()
   stroke.points.push([x,y])
 }
 listen('tools',fitMode)
 $('radius').oninput=()=>{$('diameter').textContent=$('radius').value+' px';stripe($('radius'))}
 $('undoMark').onclick=()=>{work.guides.strokes.pop();fitMode(tool)}
 el.onpointerdown=e=>{
   const [x,y]=pos(e)
   if(tool){
     painting=true;el.setPointerCapture(e.pointerId)
     work.guides.strokes.push({points:[[x,y]],size:+$('radius').value,keep:tool===2})
     strokeTo(x,y);return
   }
   let near=65
   handles(work.guides).forEach(([u,v],i)=>{const d=Math.hypot(x-u,y-v);if(d<near){near=d;drag=i}})
   el.setPointerCapture(e.pointerId)
 }
 el.onpointermove=e=>{
   if(painting){strokeTo(...pos(e));return}
   if(drag<0)return
   const [x,y]=pos(e),g=work.guides
   if(drag<2){
     const xx=drag===0?Math.min(x,g.eyes[1][0]-15):Math.max(x,g.eyes[0][0]+15)
     g.eyes[drag]=[clamp(xx,0,S-1),clamp(y,g.top+10,g.chin-10)]
     if(g.alpha){g.cx=(g.eyes[1][0]+g.eyes[0][0])/2;g.half=(g.eyes[1][0]-g.eyes[0][0])*1.19}
   }else if(drag===2){g.chin=Math.max(y,Math.max(...g.eyes.map(p=>p[1]))+18);g.cx=x}
   else if(drag===3){g.top=Math.min(y,Math.min(...g.eyes.map(p=>p[1]))-10);g.cx=x}
   else g.half=clamp(Math.abs(x-g.cx),35,S*.52)
   paintFit(false)
 }
 el.onpointerup=el.onpointercancel=()=>{painting=false;drag=-1;$('undoMark').disabled=!work.guides.strokes.length;paintFit()}
 $('tolerance').oninput=e=>{work.guides.threshold=+e.target.value;paintFit()}
 $('refit').onclick=()=>{work.guides=structuredClone(source.initial);fitMode(0)}
 $('apply').onclick=()=>{source.guides=work.guides;install(fitResult);compare=false;format();apply();$('fitBox').close()}
 $('close').onclick=()=>$('fitBox').close()
 $('fit').onclick=openFit
}
function bind(){
 FACES.slice(0,9).forEach(({url,name},i)=>{
   const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name)
   const img=new Image();img.alt='';img.src=url;b.append(img);b.onclick=()=>load(url,i,name);$('frames').append(b)
 })
 fields.forEach(([id,name,max])=>{
   const field=document.createElement('div')
   field.innerHTML='<label for="'+id+'">'+name+'<output id="'+id+'Val"></output></label><input type="range" min="0" max="'+max+'" id="'+id+'" step="'+(id==='sheen'?.5:1)+'">'
   $('dials').append(field)
   $(id).oninput=e=>{values[id]=+e.target.value;compare=false;preset=-1;format();apply()}
 })
 listen('modes',pickView);listen('presets',choose)
 listen('lights',i=>{light=i;compare=false;format();apply()})
 listen('colors',i=>{palette=i;room.palette(i);if(mode===2)pickView(0);format();draw()})
 $('compare').onclick=()=>{compare=!compare;format();apply()}
 $('reset').onclick=()=>{light=0;palette=0;room.palette(0);choose(1)}
 $('file').onchange=e=>{file(e.target.files[0]);e.target.value=''}
 $('load').onclick=()=>$('file').click()
 $('save').onclick=save
 $('mine').onclick=()=>{
   if(!previous)return
   ++ticket;source=previous.source;index=-1;install(cutout(source))
   $('title').textContent=previous.name;$('index').textContent='MY PHOTO'
   if(preset>=0)choose(preset);else{compare=false;format();apply()}
 }
 $('capture').onclick=()=>{
   if(!subject)return
   room.draw();$('world').toBlob(blob=>{
     if(!blob)return tell('Could not save the room view.')
     const a=document.createElement('a');a.download='Pi-studio-view.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
     tell('Saved the studio view with the backdrop')
   })
 }
 $('demo').onclick=()=>load(FACES[9].url,9,'Studio test')
 document.ondragover=e=>{e.preventDefault();document.body.classList.add('drop')}
 document.ondragleave=e=>{if(!e.relatedTarget)document.body.classList.remove('drop')}
 document.ondrop=e=>{e.preventDefault();document.body.classList.remove('drop');if(!$('fitBox').open)file(e.dataTransfer.files[0])}
 $('in').onclick=()=>zoom(.1);$('out').onclick=()=>zoom(-.1);$('center').onclick=recenter
 $('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('viewport').requestFullscreen()}catch{tell('Full screen is unavailable in this browser.')}}
 let last=null
 $('world').onpointerdown=e=>{last=[e.clientX,e.clientY];$('world').setPointerCapture(e.pointerId);$('viewport').focus({preventScroll:true})}
 $('world').onpointermove=e=>{if(!last)return;orbit((last[0]-e.clientX)*.0025,(e.clientY-last[1])*.004);last=[e.clientX,e.clientY]}
 $('world').onpointerup=$('world').onpointercancel=()=>last=null
 $('viewport').onwheel=e=>{e.preventDefault();zoom(-Math.sign(e.deltaY)*.065)}
 $('viewport').onkeydown=e=>{
   const fn={ArrowRight:()=>orbit(.06,0),ArrowLeft:()=>orbit(-.06,0),ArrowUp:()=>orbit(0,.11),ArrowDown:()=>orbit(0,-.11),'+':()=>zoom(.1),'-':()=>zoom(-.1),'0':recenter}[e.key]
   if(fn){e.preventDefault();fn()}
 }
 new ResizeObserver(()=>{room.resize();draw()}).observe($('viewport'))
 fitting()
}
try{
 filter=new Filter();room=new Room($('world'));room.resize()
 bind();choose(1);load(FACES[0].url,0,FACES[0].name)
 if(TEST)window.study={room,get photo(){return source},get output(){return filter.view.toDataURL()},get matte(){return subject.frame.toDataURL()},get eyes(){return subject.eyes}}
}catch(e){$('busy').textContent=e.message;console.error(e)}


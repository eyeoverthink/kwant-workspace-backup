import {ids} from './motion.js'
import {decode} from './stage.js'
export function blank(size){
 const c=document.createElement('canvas');c.width=c.height=size;return c
}
export async function readTile(url){
 if(typeof url!=='string'||url.length>23000000||!/^data:image\/(png|jpeg|webp);base64,/.test(url))throw Error('Use a PNG, JPEG or WebP sprite.')
 const image=await decode(url),tile=blank(256),ctx=tile.getContext('2d')
 const scale=256/Math.max(image.width,image.height),w=image.width*scale,h=image.height*scale
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(image,(256-w)/2,(256-h)/2,w,h)
 if(!ctx.getImageData(0,0,256,256).data.some((v,i)=>i%4===3&&v>=32))throw Error('The sprite is completely transparent.')
 return tile
}
export function overrideSheet(canvas,overrides){
 const s=canvas.width/4,ctx=canvas.getContext('2d')
 for(const [name,tile] of Object.entries(overrides)){
   const i=ids.indexOf(name),x=i%4*s,y=(i>>2)*s
   ctx.clearRect(x,y,s,s);ctx.drawImage(tile,x,y,s,s)
 }
 return canvas
}
export function drawTile(c,sheet,name){
 const ctx=c.getContext('2d'),s=sheet.width/4,i=ids.indexOf(name)
 ctx.globalCompositeOperation='source-over'
 ctx.clearRect(0,0,c.width,c.height)
 ctx.drawImage(sheet,i%4*s,(i>>2)*s,s,s,0,0,c.width,c.height)
 return c
}

export const pipeline=[
 ['cutout','Cutout & fit',1,1],
 ['eye','Eyes & jaw',35,21],
 ['smooth','Skin smoothing',100,84],
 ['shade','Depth & shadow',100,100],
 ['sheen','Highlights',16,7],
 ['warmth','Skin warmth',35,12],
 ['detail','Fine detail',100,100]
]
export const defaultFx={stylize:true,stop:7,filterAlpha:false,...Object.fromEntries(pipeline.slice(1).map(([id,,,v])=>[id,v]))}
export function cleanFx(input={}){
 const out={...defaultFx,stylize:input.stylize!==false,filterAlpha:!!input.filterAlpha}
 out.stop=Number.isInteger(input.stop)&&input.stop>0&&input.stop<=7?input.stop:7
 if(pipeline.some(([key])=>key===input.only))out.only=input.only
 for(const [id,,max] of pipeline.slice(1))if(Number.isFinite(input[id]))out[id]=Math.round(Math.min(max,Math.max(0,input[id])))
 return out
}
export function filterConfig(input){
 const fx=cleanFx(input),stop=fx.stylize?fx.stop:1
 const active=i=>stop>=i&&(!fx.only||fx.only===pipeline[i-1][0])
 const value=i=>active(i)?fx[pipeline[i-1][0]]:0
 return {stop,steps:pipeline.map(([id,label],index)=>({id,label,enabled:index===0||active(index+1),value:index?value(index+1):1})),
  render:{eye:value(2),shape:active(2)?1:0,smooth:value(3),shade:value(4)/100,sheen:value(5),warmth:value(6),finishDetail:value(7)/100,light:-.24,amount:1,shut:0}}
}

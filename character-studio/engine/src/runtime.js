// Standalone ES module entry point for games and custom tools.
import {Stage,photoFit,telemetry} from './stage.js'
import {catalog} from './actor.js'
import {analyzeSpeech,mono} from './speech.js'
export * from './speech.js'
import {attachSpeech,clips,compile,defaults,sample,zero} from './motion.js'
export * from './motion.js'
export {compare,atlasReport} from './analysis.js'
export {pipeline,filterConfig} from './pipeline.js'
export {Stage,photoFit,telemetry,catalog}
export class Performer{
 constructor(canvas,preset='mira'){
  this.stage=new Stage(canvas)
  this.cells=defaults()
  this.strength=1
  this.smooth=true
  this.stage.resize()
  this.character(preset)
  this.cue('Idle')
 }
 character(name,changes={}){
  if(!Object.hasOwn(catalog,name))throw Error('Unknown preset')
  this.stage.build({...catalog[name],...changes})
  return this
 }
 async portrait(dataURL,settings={}){
  if(!/^data:image\/(jpeg|png|webp);base64,/.test(dataURL))throw Error('Supply a local image data URL')
  const photo=await photoFit(dataURL,'auto',settings)
  this.stage.build({...catalog.mira,kind:'portrait',hat:'none'},photo)
  return this
 }
 cue(mode,code=clips[mode]){
  this.take=compile(code,this.cells);this.mode=mode
  return this
 }
 speech(buffer,mode='Talk'){
  const track=analyzeSpeech(mono(buffer),buffer.sampleRate)
  this.cue(mode,track.code)
  attachSpeech(this.take,track)
  return this
 }
 render(milliseconds){
  const state=sample(milliseconds,this.take,this.cells,this.mode,this.strength,this.smooth)
  this.stage.render(state.pose,state.phase)
  return state
 }
 sheet(size=256){return this.stage.atlas(this.cells,size)}
 async glb(){
  return this.stage.glb(this.take,this.cells,this.mode,this.strength,this.smooth,this.stage.full)
 }
 dispose(){
  this.stage.actor.release()
  this.stage.room.scene.traverse(o=>{
    o.geometry?.dispose()
    if(o.material){o.material.map?.dispose();o.material.dispose()}
  })
  this.stage.renderer.dispose()
 }
}

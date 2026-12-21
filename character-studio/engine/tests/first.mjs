import {start} from '../tools/driver.mjs'
const d=await start()
try{
 await d.call('select','B2')
 await d.page.screenshot({path:'evidence/first.png'})
 await d.call('setView','body')
 await d.call('setTake','Welcome',null,false)
 console.log('GLB',await d.save('examples/Mira.glb','download','glb'))
 await d.save('outputs/full.png','frame',1700,510)
 await d.call('setView','room')
 await d.save('outputs/room.png','frame',1450,540)
 await d.call('setView','face')
 await d.call('choose','art')
 await d.save('outputs/atlas.png','sheet',145)
}finally{await d.close()}

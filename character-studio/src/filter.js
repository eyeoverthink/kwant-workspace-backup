import {canvas,S} from './matte.js'
// Source coordinates use the top left as origin. The last pass flips into the display buffer.
const vertex = '#version 300 es\n'+
'out vec2 uv; void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}'
const pre='#version 300 es\nprecision highp float;\nin vec2 uv;\nout vec4 frag;\nuniform sampler2D input0;\n'
const bilateral=pre+[
'uniform vec2 sigma;',
'void main(){',
' vec4 pix=texture(input0,uv);if(pix.a<.01){frag=pix;return;}',
' vec3 v=pix.rgb;float total=1.;',
' for(int i=0;i<32;i++){float t=float(i)+.5,angle=2.399963*t;float r=sqrt(t/32.)*2.1;',
' vec2 q=vec2(cos(angle),sin(angle))*r*sigma.x/768.;vec4 p=texture(input0,uv+q);',
' vec3 diff=p.rgb-pix.rgb;float w=exp(-.5*(r*r+dot(diff,diff)/(sigma.y*sigma.y)))*p.a;',
' v+=w*p.rgb;total+=w;}frag=vec4(v/total,pix.a);}'
].join('\n')
const finish=pre+[
'uniform sampler2D softened; uniform vec2 le,re; uniform vec4 dial;',
'uniform float width,chin,lightDir,amount,shut,shape,shade,finishDetail;',
'float bell(vec2 q){return exp(-dot(q,q));}',
'float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}',
'vec2 bulge(vec2 p,vec2 eye){vec2 d=p-eye;float r=length(d*vec2(1.,1.15))/(width*.207);float m=max(0.,1.-r*r);return p-d*dial.x*m*m;}',
'vec3 eyeDetail(vec3 c,vec2 d,float wr,float lum){',
' vec2 q=d/(wr*.042/(1.-dial.x*.75));float r=length(q);',
' float socket=1.-smoothstep(.85,1.12,length(q*vec2(.384,1.28)));',
' float white=smoothstep(.92,1.12,r)*smoothstep(.24,.67,lum)*(1.-smoothstep(.08,.32,c.r-c.b));',
' c=mix(c,.62*c+.36,.58*socket*white);',
' c*=1.-.36*exp(-pow(abs(r-.95)*9.,2.))*socket;',
' c*=1.+vec3(.28,.12,-.10)*exp(-pow(abs(r-.56)*5.,2.))*socket;',
' float glints=bell((q-vec2(-.28,-.18))/.145)+.7*bell((q-vec2(.30,.22))/.085);',
' return mix(c,vec3(1.,.99,.97),clamp(glints*1.29,0.,1.)*(1.-smoothstep(.4,.69,lum)));}',
'void main(){',
' vec2 dest=vec2(uv.x,1.-uv.y),o=(le+re)*.5;',
' vec2 p=bulge(bulge(dest,le),re);',
' float j=clamp((p.y-o.y-.14*width)/max(.05,chin-o.y-.14*width),0.,1.);',
' p.x+=(p.x-o.x)*.045*sin(3.14159*j)*exp(-pow(abs(p.x-o.x)/(.54*width),2.))*shape;',
' vec4 raw=textureLod(input0,p,0.);if(raw.a<.002){frag=vec4(0);return;}',
' vec3 c=raw.rgb;float lum=luma(c);vec2 f=(p-o)/width;',
' vec2 ed=(p-(p.x<o.x?le:re))/width;',
' float brow=bell((ed+vec2(0.,.155))/vec2(.16,.055));',
' float lips=bell((f-vec2(0.,.39))/vec2(.20,.055));',
' float nose=bell((f-vec2(0.,.25))/vec2(.116,.044));',
' float eyes=bell(ed/vec2(.15,.062));',
' float protect=clamp(max(max(nose,lips),max(brow,eyes))*1.48,0.,1.);',
' vec2 chroma=vec2(dot(c,vec3(-.168736,-.331264,.5)),dot(c,vec3(.5,-.418688,-.081312)))*255.+128.;',
' float skin=exp(-.5*dot(chroma-vec2(104.,151.),chroma-vec2(104.,151.))/(18.*18.))*smoothstep(.075,.22,lum)*(1.-smoothstep(.86,.97,lum))*smoothstep(.025,.12,c.r-c.b);',
' float mask=skin*(1.-.88*protect);',
' vec3 g1=textureLod(input0,p,1.6).rgb,g2=textureLod(input0,p,2.5).rgb;',
' float mid=luma(textureLod(input0,p,4.).rgb-textureLod(input0,p,5.55).rgb);',
' c=mix(c,texture(softened,p).rgb+mid*.42,dial.y*mask);',
' vec2 e=(f-vec2(.0,.063))/vec2(.535,.74);float rad=dot(e,e);',
' vec2 d=vec2(.013,0.);vec2 relief=vec2(luma(textureLod(input0,p-d,3.).rgb-textureLod(input0,p+d,3.).rgb),luma(textureLod(input0,p-d.yx,3.).rgb-textureLod(input0,p+d.yx,3.).rgb));',
' vec3 n=normalize(vec3(.68*e+relief*1.15,.55+.28*sqrt(max(0.,1.-rad))));',
' vec3 L=normalize(vec3(lightDir,-.32,.92)),H=normalize(L+vec3(0.,0.,1.));float nl=max(0.,dot(n,L));',
' float occlusion=.26*exp(-pow(abs(f.y+.32)*13.,2.))+.18*smoothstep(.62,1.,rad);',
' float satin=pow(max(0.,dot(n,H)),28.)*mask*smoothstep(.23,.56,lum)*dial.z;',
' c*=1.+(.84+.28*nl-1.-occlusion-.11*smoothstep(.54,.84,lum))*mask*shade;',
' c+=satin*vec3(1.,.94,.88)*(1.-smoothstep(.62,.94,lum)*.81);',
' float sss=exp(-pow(abs(nl-.50)/.23,2.));',
' c+=(c-vec3(luma(c)))*dial.w*.78*mask+vec3(.21,.015,-.132)*dial.w*mask*(1.+sss*1.75);',
' vec3 detail=eyeDetail(c,dest-(dest.x<o.x?le:re),width,lum);',
' c=mix(c,detail,finishDetail*(1.-shut));',
' c-=clamp(luma(g2)-lum,0.,.25)*max(brow,eyes)*.65*finishDetail;',
' c+=.70*(raw.rgb-g1)*raw.a*(1.-skin)*finishDetail*smoothstep(.94,1.,textureLod(input0,p,2.).a);',
' c+=.035*sin(6.283185*(c-.5))*finishDetail;',
' frag=vec4(clamp(c,0.,1.),raw.a);}'
].join('\n')
export class Filter{
 constructor(){
   this.view=canvas()
   const gl=this.gl=this.view.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false,depth:false})
   if(!gl)throw Error('WebGL 2 is unavailable. Enable graphics acceleration and reopen the studio.')
   function program(fs){
     const p=gl.createProgram()
     for(const [type,text] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fs]]){
       const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s)
       if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
       gl.attachShader(p,s)
     }
     gl.linkProgram(p)
     if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
     return p
   }
   this.blur=program(bilateral);this.finish=program(finish)
   this.fb=gl.createFramebuffer()
   this.textures=[0,1,2].map(()=>{
     const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex)
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
     for(const v of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,v,gl.CLAMP_TO_EDGE)
     return tex
   })
 }
 load(subject){
   this.subject=subject
   const g=this.gl,t=g.TEXTURE_2D
   g.activeTexture(g.TEXTURE0);g.bindTexture(t,this.textures[0])
   g.texImage2D(t,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,subject.frame)
   g.texParameteri(t,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.generateMipmap(t)
   g.useProgram(this.blur);g.bindFramebuffer(g.FRAMEBUFFER,this.fb)
   for(const [i,spatial,range] of [[0,4,.055],[1,7.5,.075]]){
     g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,t,this.textures[i+1],0)
     g.bindTexture(t,this.textures[i]);g.uniform2f(g.getUniformLocation(this.blur,'sigma'),spatial,range)
     g.drawArrays(g.TRIANGLES,0,3)
   }
   g.bindFramebuffer(g.FRAMEBUFFER,null)
 }
 render({eye,smooth,sheen,warmth,light,amount,shut,shape=amount,shade=amount,finishDetail=amount}){
   const g=this.gl,p=this.finish,loc=n=>g.getUniformLocation(p,n),s=this.subject
   g.useProgram(p)
   g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.textures[0])
   g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.textures[2]);g.uniform1i(loc('softened'),1)
   g.uniform2fv(loc('le'),s.eyes[0]);g.uniform2fv(loc('re'),s.eyes[1])
   g.uniform4f(loc('dial'),eye/100,smooth/100,sheen/100,warmth/100)
   for(const [name,v] of Object.entries({width:s.w,chin:s.chin,lightDir:light,amount,shut,shape,shade,finishDetail}))g.uniform1f(loc(name),v)
   g.drawArrays(g.TRIANGLES,0,3)
   return this.view
 }
}


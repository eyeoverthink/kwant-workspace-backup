/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pc=0,va=1,mc=2;var Ma=1,gc=2,Tt=3,kt=0,Oe=1,Pe=2,$t=0,yn=1,us=2,Sa=3,ba=4,_c=5,an=100,xc=101,yc=102,vc=103,Mc=104,Sc=200,bc=201,Tc=202,wc=203,tr=204,nr=205,Ec=206,Ac=207,Cc=208,Rc=209,Ic=210,Pc=211,Lc=212,Dc=213,Uc=214,Ar=0,Cr=1,Rr=2,vn=3,Ir=4,Pr=5,Lr=6,Dr=7,Ta=0,Nc=1,Fc=2,Kt=0,Oc=1,Bc=2,zc=3,kc=4,Vc=5,Hc=6,Gc=7;var wa=300,Ln=301,Dn=302,Ur=303,Nr=304,fs=306,fi=1e3,vt=1001,di=1002,Ve=1003,Fr=1004;var Un=1005;var Je=1006,Ti=1007;var wt=1008;var dt=1009,Ea=1010,Aa=1011,wi=1012,Or=1013,hn=1014,Et=1015,Ei=1016,Br=1017,zr=1018,Ai=1020,Ca=35902,Ra=35899,Ia=1021,Pa=1022,Ge=1023,pi=1026,Ci=1027,La=1028,kr=1029,Da=1030,Vr=1031;var Hr=1033,ds=33776,ps=33777,ms=33778,gs=33779,Gr=35840,Wr=35841,Xr=35842,qr=35843,Yr=36196,Zr=37492,Jr=37496,$r=37808,Kr=37809,jr=37810,Qr=37811,eo=37812,to=37813,no=37814,io=37815,so=37816,ro=37817,oo=37818,ao=37819,co=37820,lo=37821,ho=36492,uo=36494,fo=36495,po=36283,mo=36284,go=36285,_o=36286;var Vt=2300,mi=2301,er=2302,fa=2400,da=2401,pa=2402,Wc=2500;var Xc=3200,qc=3201;var Ua=0,Yc=1,pt="",me="srgb",Mn="srgb-linear",Wi="linear",se="srgb";var xn=7680;var ma=519,Zc=512,Jc=513,$c=514,Na=515,Kc=516,jc=517,Qc=518,el=519,ga=35044;var Fa="300 es",ct=2e3,Xi=2001;var Ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V1=1234567,hi=Math.PI/180,gi=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[e&255]+Re[e>>8&255]+"-"+Re[e>>16&15|64]+Re[e>>24&255]+"-"+Re[t&63|128]+Re[t>>8&255]+"-"+Re[t>>16&255]+Re[t>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Y0(i,e,t){return Math.max(e,Math.min(t,i))}function Oa(i,e){return(i%e+e)%e}function hh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function uh(i,e,t){return i!==e?(t-i)/(e-i):0}function Vi(i,e,t){return(1-t)*i+t*e}function fh(i,e,t,n){return Vi(i,e,1-Math.exp(-t*n))}function dh(i,e=1){return e-Math.abs(Oa(i,e*2)-e)}function ph(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _h(i,e){return i+Math.random()*(e-i)}function xh(i){return i*(.5-Math.random())}function yh(i){i!==void 0&&(V1=i);let e=V1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vh(i){return i*hi}function Mh(i){return i*gi}function Sh(i){return(i&i-1)===0&&i!==0}function bh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Th(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wh(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _s={DEG2RAD:hi,RAD2DEG:gi,generateUUID:Nn,clamp:Y0,euclideanModulo:Oa,mapLinear:hh,inverseLerp:uh,lerp:Vi,damp:fh,pingpong:dh,smoothstep:ph,smootherstep:mh,randInt:gh,randFloat:_h,randFloatSpread:xh,seededRandom:yh,degToRad:vh,radToDeg:Mh,isPowerOfTwo:Sh,ceilPowerOfTwo:bh,floorPowerOfTwo:Th,setQuaternionFromProperEuler:wh,normalize:Ne,denormalize:li},U0=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let C=Math.sqrt(E),A=Math.atan2(C,p*b);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let x=a*b;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Y0(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(H1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(H1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this.z=Y0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this.z=Y0(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new U,H1=new lt,W0=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],E=s[4],x=s[7],C=s[2],A=s[5],L=s[8];return r[0]=o*_+a*b+c*C,r[3]=o*m+a*E+c*A,r[6]=o*p+a*x+c*L,r[1]=l*_+h*b+u*C,r[4]=l*m+h*E+u*A,r[7]=l*p+h*x+u*L,r[2]=d*_+f*b+g*C,r[5]=d*m+f*E+g*A,r[8]=d*p+f*x+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zo.makeScale(e,t)),this}rotate(e){return this.premultiply(zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zo=new W0;function Ba(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tl(){let i=qi("canvas");return i.style.display="block",i}var G1={};function _i(i){i in G1||(G1[i]=!0,console.warn(i))}function nl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var W1=new W0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X1=new W0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eh(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=zt(s.r),s.g=zt(s.g),s.b=zt(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pt?Wi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:Wi,toXYZ:W1,fromXYZ:X1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:e,whitePoint:n,transfer:se,toXYZ:W1,fromXYZ:X1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var j0=Eh();function zt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kn,xi=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kn===void 0&&(Kn=qi("canvas")),Kn.width=e.width,Kn.height=e.height;let s=Kn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Kn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zt(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zt(t[n]/255)*255):t[n]=zt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ah=0,cn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ko(s[o].image)):r.push(ko(s[o]))}else r=ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xi.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ch=0,Vo=new U,Fe=class i extends Ht{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vt,s=vt,r=Je,o=wt,a=Ge,c=dt,l=i.DEFAULT_ANISOTROPY,h=pt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Nn(),this.name="",this.source=new cn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new U0(0,0),this.repeat=new U0(1,1),this.center=new U0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case vt:e.x=e.x<0?0:1;break;case di:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case vt:e.y=e.y<0?0:1;break;case di:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=wa;Fe.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(f+1)/2,C=(p+1)/2,A=(h+d)/4,L=(u+_)/4,D=(g+m)/4;return E>x&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=L/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=D/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this.z=Y0(this.z,e.z,t.z),this.w=Y0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this.z=Y0(this.z,e,t),this.w=Y0(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Ht{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ie(0,0,e,t),this.scissorTest=!1,this.viewport=new ie(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Fe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cn(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yi=class extends Fe{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sr=class extends Fe{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rt):rt.fromBufferAttribute(r,o),rt.applyMatrix4(e.matrixWorld),this.expandByPoint(rt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rt),rt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ni),Ps.subVectors(this.max,Ni),jn.subVectors(e.a,Ni),Qn.subVectors(e.b,Ni),ei.subVectors(e.c,Ni),en.subVectors(Qn,jn),tn.subVectors(ei,Qn),pn.subVectors(jn,ei);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-pn.z,pn.y,en.z,0,-en.x,tn.z,0,-tn.x,pn.z,0,-pn.x,-en.y,en.x,0,-tn.y,tn.x,0,-pn.y,pn.x,0];return!Ho(t,jn,Qn,ei,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,jn,Qn,ei,Ps))?!1:(Ls.crossVectors(en,tn),t=[Ls.x,Ls.y,Ls.z],Ho(t,jn,Qn,ei,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dt=[new U,new U,new U,new U,new U,new U,new U,new U],rt=new U,Is=new ln,jn=new U,Qn=new U,ei=new U,en=new U,tn=new U,pn=new U,Ni=new U,Ps=new U,Ls=new U,mn=new U;function Ho(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mn.fromArray(i,r);let a=s.x*Math.abs(mn.x)+s.y*Math.abs(mn.y)+s.z*Math.abs(mn.z),c=e.dot(mn),l=t.dot(mn),h=n.dot(mn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Rh=new ln,Fi=new U,Go=new U,Sn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fi.subVectors(e,this.center);let t=Fi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fi.copy(e.center).add(Go)),this.expandByPoint(Fi.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ut=new U,Wo=new U,Ds=new U,nn=new U,Xo=new U,Us=new U,qo=new U,Zi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ut)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ut.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ut.copy(this.origin).addScaledVector(this.direction,t),Ut.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wo.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),nn.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ds),a=nn.dot(this.direction),c=-nn.dot(Ds),l=nn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wo).addScaledVector(Ds,d),f}intersectSphere(e,t){Ut.subVectors(e.center,this.origin);let n=Ut.dot(this.direction),s=Ut.dot(Ut)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ut)!==null}intersectTriangle(e,t,n,s,r){Xo.subVectors(t,e),Us.subVectors(n,e),qo.crossVectors(Xo,Us);let o=this.direction.dot(qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nn.subVectors(this.origin,e);let c=a*this.direction.dot(Us.crossVectors(nn,Us));if(c<0)return null;let l=a*this.direction.dot(Xo.cross(nn));if(l<0||c+l>o)return null;let h=-a*nn.dot(qo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ti.setFromMatrixColumn(e,0).length(),r=1/ti.setFromMatrixColumn(e,1).length(),o=1/ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ih,e,Ph)}lookAt(e,t,n){let s=this.elements;return Ye.subVectors(e,t),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),sn.crossVectors(n,Ye),sn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),sn.crossVectors(n,Ye)),sn.normalize(),Ns.crossVectors(Ye,sn),s[0]=sn.x,s[4]=Ns.x,s[8]=Ye.x,s[1]=sn.y,s[5]=Ns.y,s[9]=Ye.y,s[2]=sn.z,s[6]=Ns.z,s[10]=Ye.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],E=n[7],x=n[11],C=n[15],A=s[0],L=s[4],D=s[8],M=s[12],S=s[1],v=s[5],R=s[9],w=s[13],N=s[2],O=s[6],V=s[10],q=s[14],B=s[3],J=s[7],t0=s[11],_0=s[15];return r[0]=o*A+a*S+c*N+l*B,r[4]=o*L+a*v+c*O+l*J,r[8]=o*D+a*R+c*V+l*t0,r[12]=o*M+a*w+c*q+l*_0,r[1]=h*A+u*S+d*N+f*B,r[5]=h*L+u*v+d*O+f*J,r[9]=h*D+u*R+d*V+f*t0,r[13]=h*M+u*w+d*q+f*_0,r[2]=g*A+_*S+m*N+p*B,r[6]=g*L+_*v+m*O+p*J,r[10]=g*D+_*R+m*V+p*t0,r[14]=g*M+_*w+m*q+p*_0,r[3]=b*A+E*S+x*N+C*B,r[7]=b*L+E*v+x*O+C*J,r[11]=b*D+E*R+x*V+C*t0,r[15]=b*M+E*w+x*q+C*_0,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,E=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,C=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,A=t*b+n*E+s*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=b*L,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*L,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*L,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*L,e[4]=E*L,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*L,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*L,e[8]=x*L,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*L,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*L,e[12]=C*L,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*L,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*L,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=c*l,E=c*h,x=c*u,C=n.x,A=n.y,L=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+x)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+E)*L,s[9]=(m-b)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ti.set(s[0],s[1],s[2]).length(),o=ti.set(s[4],s[5],s[6]).length(),a=ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ot.copy(this);let l=1/r,h=1/o,u=1/a;return ot.elements[0]*=l,ot.elements[1]*=l,ot.elements[2]*=l,ot.elements[4]*=h,ot.elements[5]*=h,ot.elements[6]*=h,ot.elements[8]*=u,ot.elements[9]*=u,ot.elements[10]*=u,t.setFromRotationMatrix(ot),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ct,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ct)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xi)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ct,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ct)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Xi)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ti=new U,ot=new ae,Ih=new U(0,0,0),Ph=new U(1,1,1),sn=new U,Ns=new U,Ye=new U,q1=new ae,Y1=new lt,ht=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Y0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Y0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Y0(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Y0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Y0(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Y0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return q1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Y1.setFromEuler(this),this.setFromQuaternion(Y1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ht.DEFAULT_ORDER="XYZ";var Ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lh=0,Z1=new U,ni=new lt,Nt=new ae,Fs=new U,Oi=new U,Dh=new U,Uh=new lt,J1=new U(1,0,0),$1=new U(0,1,0),K1=new U(0,0,1),j1={type:"added"},Nh={type:"removed"},ii={type:"childadded",child:null},Yo={type:"childremoved",child:null},we=class i extends Ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ht,n=new lt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new W0}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(J1,e)}rotateY(e){return this.rotateOnAxis($1,e)}rotateZ(e){return this.rotateOnAxis(K1,e)}translateOnAxis(e,t){return Z1.copy(e).applyQuaternion(this.quaternion),this.position.add(Z1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J1,e)}translateY(e){return this.translateOnAxis($1,e)}translateZ(e){return this.translateOnAxis(K1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nt.lookAt(Oi,Fs,this.up):Nt.lookAt(Fs,Oi,this.up),this.quaternion.setFromRotationMatrix(Nt),s&&(Nt.extractRotation(s.matrixWorld),ni.setFromRotationMatrix(Nt),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j1),ii.child=e,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nh),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j1),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,e,Dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Uh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new U(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var at=new U,Ft=new U,Zo=new U,Ot=new U,si=new U,ri=new U,Q1=new U,Jo=new U,$o=new U,Ko=new U,jo=new ie,Qo=new ie,ea=new ie,Bt=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),at.subVectors(e,t),s.cross(at);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){at.subVectors(s,t),Ft.subVectors(n,t),Zo.subVectors(e,t);let o=at.dot(at),a=at.dot(Ft),c=at.dot(Zo),l=Ft.dot(Ft),h=Ft.dot(Zo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ot)===null?!1:Ot.x>=0&&Ot.y>=0&&Ot.x+Ot.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ot)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ot.x),c.addScaledVector(o,Ot.y),c.addScaledVector(a,Ot.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return jo.setScalar(0),Qo.setScalar(0),ea.setScalar(0),jo.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),ea.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jo,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(ea,r.z),o}static isFrontFacing(e,t,n,s){return at.subVectors(n,t),Ft.subVectors(e,t),at.cross(Ft).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return at.subVectors(this.c,this.b),Ft.subVectors(this.a,this.b),at.cross(Ft).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;si.subVectors(s,n),ri.subVectors(r,n),Jo.subVectors(e,n);let c=si.dot(Jo),l=ri.dot(Jo);if(c<=0&&l<=0)return t.copy(n);$o.subVectors(e,s);let h=si.dot($o),u=ri.dot($o);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(si,o);Ko.subVectors(e,r);let f=si.dot(Ko),g=ri.dot(Ko);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ri,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Q1.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Q1,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(si,o).addScaledVector(ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var H0=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=me){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,j0.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=j0.workingColorSpace){return this.r=e,this.g=t,this.b=n,j0.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=j0.workingColorSpace){if(e=Oa(e,1),t=Y0(t,0,1),n=Y0(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ta(o,r,e+1/3),this.g=ta(o,r,e),this.b=ta(o,r,e-1/3)}return j0.colorSpaceToWorking(this,s),this}setStyle(e,t=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=me){let n=il[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=me){return j0.workingToColorSpace(Ie.copy(this),e),Math.round(Y0(Ie.r*255,0,255))*65536+Math.round(Y0(Ie.g*255,0,255))*256+Math.round(Y0(Ie.b*255,0,255))}getHexString(e=me){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=j0.workingColorSpace){j0.workingToColorSpace(Ie.copy(this),t);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=j0.workingColorSpace){return j0.workingToColorSpace(Ie.copy(this),t),e.r=Ie.r,e.g=Ie.g,e.b=Ie.b,e}getStyle(e=me){j0.workingToColorSpace(Ie.copy(this),e);let t=Ie.r,n=Ie.g,s=Ie.b;return e!==me?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rn),this.setHSL(rn.h+e,rn.s+t,rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rn),e.getHSL(Os);let n=Vi(rn.h,Os.h,t),s=Vi(rn.s,Os.s,t),r=Vi(rn.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new H0;H0.NAMES=il;var Fh=0,Gt=class extends Ht{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=yn,this.side=kt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tr,this.blendDst=nr,this.blendEquation=an,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H0(0,0,0),this.blendAlpha=0,this.depthFunc=vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xn,this.stencilZFail=xn,this.stencilZPass=xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yn&&(n.blending=this.blending),this.side!==kt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tr&&(n.blendSrc=this.blendSrc),this.blendDst!==nr&&(n.blendDst=this.blendDst),this.blendEquation!==an&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ma&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xe=class extends Gt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new H0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ht,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _e=new U,Bs=new U0,Oh=0,pe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=Et,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bs.fromBufferAttribute(this,t),Bs.applyMatrix3(e),this.setXY(t,Bs.x,Bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_e.fromBufferAttribute(this,t),_e.applyMatrix3(e),this.setXYZ(t,_e.x,_e.y,_e.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_e.fromBufferAttribute(this,t),_e.applyMatrix4(e),this.setXYZ(t,_e.x,_e.y,_e.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_e.fromBufferAttribute(this,t),_e.applyNormalMatrix(e),this.setXYZ(t,_e.x,_e.y,_e.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_e.fromBufferAttribute(this,t),_e.transformDirection(e),this.setXYZ(t,_e.x,_e.y,_e.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ne(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}};var $i=class extends pe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ki=class extends pe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Q0=class extends pe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bh=0,tt=new ae,na=new we,oi=new U,Ze=new ln,Bi=new ln,Te=new U,Ee=class i extends Ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ba(e)?Ki:$i)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new W0().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tt.makeRotationFromQuaternion(e),this.applyMatrix4(tt),this}rotateX(e){return tt.makeRotationX(e),this.applyMatrix4(tt),this}rotateY(e){return tt.makeRotationY(e),this.applyMatrix4(tt),this}rotateZ(e){return tt.makeRotationZ(e),this.applyMatrix4(tt),this}translate(e,t,n){return tt.makeTranslation(e,t,n),this.applyMatrix4(tt),this}scale(e,t,n){return tt.makeScale(e,t,n),this.applyMatrix4(tt),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Q0(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bi.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Ze.min,Bi.min),Ze.expandByPoint(Te),Te.addVectors(Ze.max,Bi.max),Ze.expandByPoint(Te)):(Ze.expandByPoint(Bi.min),Ze.expandByPoint(Bi.max))}Ze.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Te.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Te));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(oi.fromBufferAttribute(e,l),Te.add(oi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new U,c[D]=new U;let l=new U,h=new U,u=new U,d=new U0,f=new U0,g=new U0,_=new U,m=new U;function p(D,M,S){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let v=1/(f.x*g.y-g.x*f.y);isFinite(v)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(v),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(v),a[D].add(_),a[M].add(_),a[S].add(_),c[D].add(m),c[M].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,M=b.length;D<M;++D){let S=b[D],v=S.start,R=S.count;for(let w=v,N=v+R;w<N;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let E=new U,x=new U,C=new U,A=new U;function L(D){C.fromBufferAttribute(s,D),A.copy(C);let M=a[D];E.copy(M),E.sub(C.multiplyScalar(C.dot(M))).normalize(),x.crossVectors(A,M);let v=x.dot(c[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,v)}for(let D=0,M=b.length;D<M;++D){let S=b[D],v=S.start,R=S.count;for(let w=v,N=v+R;w<N;w+=3)L(e.getX(w+0)),L(e.getX(w+1)),L(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Te.fromBufferAttribute(e,t),Te.normalize(),e.setXYZ(t,Te.x,Te.y,Te.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=new ae,gn=new Zi,zs=new Sn,tc=new U,ks=new U,Vs=new U,Hs=new U,ia=new U,Gs=new U,nc=new U,Ws=new U,Ae=class extends we{constructor(e=new Ee,t=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Gs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ia.fromBufferAttribute(u,e),o?Gs.addScaledVector(ia,h):Gs.addScaledVector(ia.sub(t),h))}t.add(Gs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),gn.copy(e.ray).recast(e.near),!(zs.containsPoint(gn.origin)===!1&&(gn.intersectSphere(zs,tc)===null||gn.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(r).invert(),gn.copy(e.ray).applyMatrix4(ec),!(n.boundingBox!==null&&gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gn)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,C=E;x<C;x+=3){let A=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=Xs(this,p,e,n,l,h,u,A,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),E=a.getX(m+1),x=a.getX(m+2);s=Xs(this,o,e,n,l,h,u,b,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,C=E;x<C;x+=3){let A=x,L=x+1,D=x+2;s=Xs(this,p,e,n,l,h,u,A,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,E=m+1,x=m+2;s=Xs(this,o,e,n,l,h,u,b,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zh(i,e,t,n,s,r,o,a){let c;if(e.side===Oe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===kt,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ws);return l<t.near||l>t.far?null:{distance:l,point:Ws.clone(),object:i}}function Xs(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ks),i.getVertexPosition(c,Vs),i.getVertexPosition(l,Hs);let h=zh(i,e,t,n,ks,Vs,Hs,nc);if(h){let u=new U;Bt.getBarycoord(nc,ks,Vs,Hs,u),s&&(h.uv=Bt.getInterpolatedAttribute(s,a,c,l,u,new U0)),r&&(h.uv1=Bt.getInterpolatedAttribute(r,a,c,l,u,new U0)),o&&(h.normal=Bt.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Bt.getNormal(ks,Vs,Hs,d.normal),h.face=d,h.barycoord=u}return h}var St=class i extends Ee{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Q0(l,3)),this.setAttribute("normal",new Q0(h,3)),this.setAttribute("uv",new Q0(u,2));function g(_,m,p,b,E,x,C,A,L,D,M){let S=x/L,v=C/D,R=x/2,w=C/2,N=A/2,O=L+1,V=D+1,q=0,B=0,J=new U;for(let t0=0;t0<V;t0++){let _0=t0*v-w;for(let j=0;j<O;j++){let M0=j*S-R;J[_]=M0*b,J[m]=_0*E,J[p]=N,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(j/L),u.push(1-t0/D),q+=1}}for(let t0=0;t0<D;t0++)for(let _0=0;_0<L;_0++){let j=d+_0+O*t0,M0=d+_0+O*(t0+1),z0=d+(_0+1)+O*(t0+1),F0=d+(_0+1)+O*t0;c.push(j,M0,F0),c.push(M0,z0,F0),B+=6}a.addGroup(f,B,M),f+=B,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Le(i){let e={};for(let t=0;t<i.length;t++){let n=Fn(i[t]);for(let s in n)e[s]=n[s]}return e}function kh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function za(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:j0.workingColorSpace}var sl={clone:Fn,merge:Le},Vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Gt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fn(e.uniforms),this.uniformsGroups=kh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ji=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},on=new U,ic=new U0,sc=new U0,Me=class extends ji{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gi*2*Math.atan(Math.tan(hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){on.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(on.x,on.y).multiplyScalar(-e/on.z),on.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(on.x,on.y).multiplyScalar(-e/on.z)}getViewSize(e,t){return this.getViewBounds(e,ic,sc),t.subVectors(sc,ic)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ai=-90,ci=1,rr=class extends we{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Me(ai,ci,e,t);s.layers=this.layers,this.add(s);let r=new Me(ai,ci,e,t);r.layers=this.layers,this.add(r);let o=new Me(ai,ci,e,t);o.layers=this.layers,this.add(o);let a=new Me(ai,ci,e,t);a.layers=this.layers,this.add(a);let c=new Me(ai,ci,e,t);c.layers=this.layers,this.add(c);let l=new Me(ai,ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ct)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qi=class extends Fe{constructor(e=[],t=Ln,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qi(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new St(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Fn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:$t});r.uniforms.tEquirect.value=t;let o=new Ae(s,r),a=t.minFilter;return t.minFilter===wt&&(t.minFilter=Je),new rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},nt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ft=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ht,this.environmentIntensity=1,this.environmentRotation=new ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var sa=new U,Wh=new U,Xh=new W0,yt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sa.subVectors(n,t).cross(Wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xh.getNormalMatrix(e),s=this.coplanarPoint(sa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_n=new Sn,qh=new U0(.5,.5),qs=new U,vi=class{constructor(e=new yt,t=new yt,n=new yt,s=new yt,r=new yt,o=new yt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ct,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],E=r[13],x=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-g,C-b).normalize(),s[1].setComponents(l+o,f+h,p+g,C+b).normalize(),s[2].setComponents(l+a,f+u,p+_,C+E).normalize(),s[3].setComponents(l-a,f-u,p-_,C-E).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,C-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-x).normalize(),t===ct)s[5].setComponents(l+c,f+d,p+m,C+x).normalize();else if(t===Xi)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(e){_n.center.set(0,0,0);let t=qh.distanceTo(e.center);return _n.radius=.7071067811865476+t,_n.applyMatrix4(e.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qs.x=s.normal.x>0?e.max.x:e.min.x,qs.y=s.normal.y>0?e.max.y:e.min.y,qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mi=class extends Gt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new H0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ar=new U,cr=new U,rc=new ae,zi=new Zi,Ys=new Sn,ra=new U,oc=new U,lr=class extends we{constructor(e=new Ee,t=new Mi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ar.fromBufferAttribute(t,s-1),cr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ar.distanceTo(cr);e.setAttribute("lineDistance",new Q0(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),Ys.radius+=r,e.ray.intersectsSphere(Ys)===!1)return;rc.copy(s).invert(),zi.copy(e.ray).applyMatrix4(rc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),b=h.getX(_+1),E=Zs(this,e,zi,c,p,b,_);E&&t.push(E)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Zs(this,e,zi,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=Zs(this,e,zi,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Zs(this,e,zi,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zs(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ar.fromBufferAttribute(a,s),cr.fromBufferAttribute(a,r),t.distanceSqToSegment(ar,cr,ra,oc)>n)return;ra.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ra);if(!(l<e.near||l>e.far))return{distance:l,point:oc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ac=new U,cc=new U,es=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ac.fromBufferAttribute(t,s),cc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ac.distanceTo(cc);e.setAttribute("lineDistance",new Q0(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bn=class extends Fe{constructor(e,t,n,s,r,o,a,c,l,h,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Wt=class extends Fe{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Fe{constructor(e,t,n=hn,s,r,o,a=Ve,c=Ve,l,h=pi,u=1){if(h!==pi&&h!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ns=class extends Fe{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var is=class i extends Ee{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new U0;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Q0(o,3)),this.setAttribute("normal",new Q0(a,3)),this.setAttribute("uv",new Q0(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends Ee{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Q0(u,3)),this.setAttribute("normal",new Q0(d,3)),this.setAttribute("uv",new Q0(f,2));function b(){let x=new U,C=new U,A=0,L=(t-e)/n;for(let D=0;D<=r;D++){let M=[],S=D/r,v=S*(t-e)+e;for(let R=0;R<=s;R++){let w=R/s,N=w*c+a,O=Math.sin(N),V=Math.cos(N);C.x=v*O,C.y=-S*n+m,C.z=v*V,u.push(C.x,C.y,C.z),x.set(O,L,V).normalize(),d.push(x.x,x.y,x.z),f.push(w,1-S),M.push(g++)}_.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let S=_[M][D],v=_[M+1][D],R=_[M+1][D+1],w=_[M][D+1];(e>0||M!==0)&&(h.push(S,v,w),A+=3),(t>0||M!==r-1)&&(h.push(v,R,w),A+=3)}l.addGroup(p,A,0),p+=A}function E(x){let C=g,A=new U0,L=new U,D=0,M=x===!0?e:t,S=x===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let v=g;for(let R=0;R<=s;R++){let N=R/s*c+a,O=Math.cos(N),V=Math.sin(N);L.x=M*V,L.y=m*S,L.z=M*O,u.push(L.x,L.y,L.z),d.push(0,S,0),A.x=O*.5+.5,A.y=V*.5*S+.5,f.push(A.x,A.y),g++}for(let R=0;R<s;R++){let w=C+R,N=v+R;x===!0?h.push(N,N+1,w):h.push(N+1,N,w),D+=3}l.addGroup(p,D,x===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Js=new U,$s=new U,oa=new U,Ks=new Bt,ss=class extends Ee{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(hi*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:m,c:p}=Ks;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ks.getNormal(oa),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let E=(b+1)%3,x=u[b],C=u[E],A=Ks[h[b]],L=Ks[h[E]],D=`${x}_${C}`,M=`${C}_${x}`;M in d&&d[M]?(oa.dot(d[M].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(L.x,L.y,L.z)),d[M]=null):D in d||(d[D]={index0:l[b],index1:l[E],normal:oa.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];Js.fromBufferAttribute(a,_),$s.fromBufferAttribute(a,m),f.push(Js.x,Js.y,Js.z),f.push($s.x,$s.y,$s.z)}this.setAttribute("position",new Q0(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},it=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new U0:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new ae;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Y0(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Y0(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rs=class extends it{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new U0){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hr=class extends rs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ka(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var js=new U,aa=new ka,ca=new ka,la=new ka,Si=class extends it{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(js.subVectors(s[0],s[1]).add(s[0]),l=js);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(js.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),aa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),ca.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),la.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ca.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),la.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(aa.calc(c),ca.calc(c),la.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Yh(i,e){let t=1-i;return t*t*e}function Zh(i,e){return 2*(1-i)*i*e}function Jh(i,e){return i*i*e}function Hi(i,e,t,n){return Yh(i,e)+Zh(i,t)+Jh(i,n)}function $h(i,e){let t=1-i;return t*t*t*e}function Kh(i,e){let t=1-i;return 3*t*t*i*e}function jh(i,e){return 3*(1-i)*i*i*e}function Qh(i,e){return i*i*i*e}function Gi(i,e,t,n,s){return $h(i,e)+Kh(i,t)+jh(i,n)+Qh(i,s)}var ur=class extends it{constructor(e=new U0,t=new U0,n=new U0,s=new U0){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U0){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gi(e,s.x,r.x,o.x,a.x),Gi(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fr=class extends it{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gi(e,s.x,r.x,o.x,a.x),Gi(e,s.y,r.y,o.y,a.y),Gi(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dr=class extends it{constructor(e=new U0,t=new U0){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new U0){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U0){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends it{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends it{constructor(e=new U0,t=new U0,n=new U0){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U0){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hi(e,s.x,r.x,o.x),Hi(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends it{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hi(e,s.x,r.x,o.x),Hi(e,s.y,r.y,o.y),Hi(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends it{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new U0){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lc(a,c.x,l.x,h.x,u.x),lc(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U0().fromArray(s))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:hr,CatmullRomCurve3:Si,CubicBezierCurve:ur,CubicBezierCurve3:fr,EllipseCurve:rs,LineCurve:dr,LineCurve3:pr,QuadraticBezierCurve:mr,QuadraticBezierCurve3:os,SplineCurve:gr});var wn=class i extends Ee{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let E=0;E<l;E++){let x=E*u-r;g.push(x,-b,0),_.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let E=b+l*p,x=b+l*(p+1),C=b+1+l*(p+1),A=b+1+l*p;f.push(E,x,A),f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new Q0(g,3)),this.setAttribute("normal",new Q0(_,3)),this.setAttribute("uv",new Q0(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var as=class i extends Ee{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],E=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-E),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let E=h[p][b+1],x=h[p][b],C=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&f.push(E,x,A),(p!==n-1||c<Math.PI)&&f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new Q0(g,3)),this.setAttribute("normal",new Q0(_,3)),this.setAttribute("uv",new Q0(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var En=class i extends Ee{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Q0(a,3)),this.setAttribute("normal",new Q0(c,3)),this.setAttribute("uv",new Q0(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cs=class i extends Ee{constructor(e=new os(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new U0,h=new U,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Q0(u,3)),this.setAttribute("normal",new Q0(d,3)),this.setAttribute("uv",new Q0(f,2));function _(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),b(),p()}function m(E){h=e.getPointAt(E/t,h);let x=o.normals[E],C=o.binormals[E];for(let A=0;A<=s;A++){let L=A/s*Math.PI*2,D=Math.sin(L),M=-Math.cos(L);c.x=M*x.x+D*C.x,c.y=M*x.y+D*C.y,c.z=M*x.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let x=1;x<=s;x++){let C=(s+1)*(E-1)+(x-1),A=(s+1)*E+(x-1),L=(s+1)*E+x,D=(s+1)*(E-1)+x;g.push(C,A,D),g.push(A,L,D)}}function b(){for(let E=0;E<=t;E++)for(let x=0;x<=s;x++)l.x=E/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new eu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var An=class extends Gt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new H0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new U0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _r=class extends Gt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xr=class extends Gt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nu(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hc(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function rl(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Cn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fa,endingEnd:fa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case da:r=e,a=2*t-n;break;case pa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case da:o=e,c=2*n-t;break;case pa:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[l+C]+E*o[c+C]+x*o[u+C];return r}},vr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Mr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},He=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vt:t=this.InterpolantFactoryMethodDiscrete;break;case mi:t=this.InterpolantFactoryMethodLinear;break;case er:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vt;case this.InterpolantFactoryMethodLinear:return mi;case this.InterpolantFactoryMethodSmooth:return er}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===er,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};He.prototype.ValueTypeName="";He.prototype.TimeBufferType=Float32Array;He.prototype.ValueBufferType=Float32Array;He.prototype.DefaultInterpolation=mi;var Xt=class extends He{constructor(e,t,n){super(e,t,n)}};Xt.prototype.ValueTypeName="bool";Xt.prototype.ValueBufferType=Array;Xt.prototype.DefaultInterpolation=Vt;Xt.prototype.InterpolantFactoryMethodLinear=void 0;Xt.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends He{constructor(e,t,n,s){super(e,t,n,s)}};ls.prototype.ValueTypeName="color";var qt=class extends He{constructor(e,t,n,s){super(e,t,n,s)}};qt.prototype.ValueTypeName="number";var Sr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)lt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yt=class extends He{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sr(this.times,this.values,this.getValueSize(),e)}};Yt.prototype.ValueTypeName="quaternion";Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var Zt=class extends He{constructor(e,t,n){super(e,t,n)}};Zt.prototype.ValueTypeName="string";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=Vt;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends He{constructor(e,t,n,s){super(e,t,n,s)}};Jt.prototype.ValueTypeName="vector";var hs=class{constructor(e="",t=-1,n=[],s=Wc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(su(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(He.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=nu(c);c=hc(c,1,h),l=hc(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new qt(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];rl(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let E=d[g];m.push(E.time),p.push(E.morphTarget===_?1:0)}s.push(new qt(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Jt,f+".position",d,"pos",s),n(Yt,f+".quaternion",d,"rot",s),n(Jt,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function iu(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qt;case"vector":case"vector2":case"vector3":case"vector4":return Jt;case"color":return ls;case"quaternion":return Yt;case"bool":case"boolean":return Xt;case"string":return Zt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function su(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iu(i.type);if(i.times===void 0){let t=[],n=[];rl(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var br=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ol=new br,Tr=class{constructor(e){this.manager=e!==void 0?e:ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi=class extends we{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new H0(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rn=class extends bi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H0(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ha=new ae,uc=new U,fc=new U,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U0(512,512),this.mapType=dt,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new U0(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(uc),fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fc),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dc=new ae,ki=new U,ua=new U,_a=class extends wr{constructor(){super(new Me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new U0(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ki.setFromMatrixPosition(e.matrixWorld),n.position.copy(ki),ua.copy(n.position),ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ua),n.updateMatrixWorld(),s.makeTranslation(-ki.x,-ki.y,-ki.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,n.coordinateSystem,n.reversedDepth)}},In=class extends bi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _a}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pn=class extends ji{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xa=class extends wr{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bt=class extends bi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Er=class extends Me{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Va="\\[\\]\\.:\\/",ru=new RegExp("["+Va+"]","g"),Ha="[^"+Va+"]",ou="[^"+Va.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",Ha),cu=/(WCOD+)?/.source.replace("WCOD",ou),lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ha),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ha),uu=new RegExp("^"+au+cu+lu+hu+"$"),fu=["material","materials","bones","map"],ya=class{constructor(e,t,n){let s=n||ne.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ne=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ru,"")}static parseTrackName(e){let t=uu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=ya;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E3=new Float32Array(1);function Ga(i,e,t,n){let s=du(n);switch(t){case Ia:return i*e;case La:return i*e/s.components*s.byteLength;case kr:return i*e/s.components*s.byteLength;case Da:return i*e*2/s.components*s.byteLength;case Vr:return i*e*2/s.components*s.byteLength;case Pa:return i*e*3/s.components*s.byteLength;case Ge:return i*e*4/s.components*s.byteLength;case Hr:return i*e*4/s.components*s.byteLength;case ds:case ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wr:case qr:return Math.max(i,16)*Math.max(e,8)/4;case Gr:case Xr:return Math.max(i,8)*Math.max(e,8)/2;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case uo:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case po:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case go:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function du(i){switch(i){case dt:case Ea:return{byteLength:1,components:1};case wi:case Aa:case Ei:return{byteLength:2,components:1};case Br:case zr:return{byteLength:2,components:4};case hn:case Or:case Et:return{byteLength:4,components:1};case Ca:case Ra:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Il(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pu(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Au=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ru=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ku=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ed=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ld=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,md=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Md=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Td=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Id=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ld=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ud=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Od=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,q0={alphahash_fragment:mu,alphahash_pars_fragment:gu,alphamap_fragment:_u,alphamap_pars_fragment:xu,alphatest_fragment:yu,alphatest_pars_fragment:vu,aomap_fragment:Mu,aomap_pars_fragment:Su,batching_pars_vertex:bu,batching_vertex:Tu,begin_vertex:wu,beginnormal_vertex:Eu,bsdfs:Au,iridescence_fragment:Cu,bumpmap_pars_fragment:Ru,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Pu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Du,color_fragment:Uu,color_pars_fragment:Nu,color_pars_vertex:Fu,color_vertex:Ou,common:Bu,cube_uv_reflection_fragment:zu,defaultnormal_vertex:ku,displacementmap_pars_vertex:Vu,displacementmap_vertex:Hu,emissivemap_fragment:Gu,emissivemap_pars_fragment:Wu,colorspace_fragment:Xu,colorspace_pars_fragment:qu,envmap_fragment:Yu,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Ju,envmap_pars_vertex:$u,envmap_physical_pars_fragment:cf,envmap_vertex:Ku,fog_vertex:ju,fog_pars_vertex:Qu,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:of,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:ff,lights_physical_fragment:df,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:_f,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:Mf,map_fragment:Sf,map_pars_fragment:bf,map_particle_fragment:Tf,map_particle_pars_fragment:wf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Af,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:If,morphtarget_pars_vertex:Pf,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:Uf,normal_pars_fragment:Nf,normal_pars_vertex:Ff,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Hf,opaque_fragment:Gf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:qf,dithering_fragment:Yf,dithering_pars_fragment:Zf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:ed,skinbase_vertex:td,skinning_pars_vertex:nd,skinning_vertex:id,skinnormal_vertex:sd,specularmap_fragment:rd,specularmap_pars_fragment:od,tonemapping_fragment:ad,tonemapping_pars_fragment:cd,transmission_fragment:ld,transmission_pars_fragment:hd,uv_pars_fragment:ud,uv_pars_vertex:fd,uv_vertex:dd,worldpos_vertex:pd,background_vert:md,background_frag:gd,backgroundCube_vert:_d,backgroundCube_frag:xd,cube_vert:yd,cube_frag:vd,depth_vert:Md,depth_frag:Sd,distanceRGBA_vert:bd,distanceRGBA_frag:Td,equirect_vert:wd,equirect_frag:Ed,linedashed_vert:Ad,linedashed_frag:Cd,meshbasic_vert:Rd,meshbasic_frag:Id,meshlambert_vert:Pd,meshlambert_frag:Ld,meshmatcap_vert:Dd,meshmatcap_frag:Ud,meshnormal_vert:Nd,meshnormal_frag:Fd,meshphong_vert:Od,meshphong_frag:Bd,meshphysical_vert:zd,meshphysical_frag:kd,meshtoon_vert:Vd,meshtoon_frag:Hd,points_vert:Gd,points_frag:Wd,shadow_vert:Xd,shadow_frag:qd,sprite_vert:Yd,sprite_frag:Zd},g0={common:{diffuse:{value:new H0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W0},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W0}},envmap:{envMap:{value:null},envMapRotation:{value:new W0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W0},normalScale:{value:new U0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0},uvTransform:{value:new W0}},sprite:{diffuse:{value:new H0(16777215)},opacity:{value:1},center:{value:new U0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W0},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0}}},At={basic:{uniforms:Le([g0.common,g0.specularmap,g0.envmap,g0.aomap,g0.lightmap,g0.fog]),vertexShader:q0.meshbasic_vert,fragmentShader:q0.meshbasic_frag},lambert:{uniforms:Le([g0.common,g0.specularmap,g0.envmap,g0.aomap,g0.lightmap,g0.emissivemap,g0.bumpmap,g0.normalmap,g0.displacementmap,g0.fog,g0.lights,{emissive:{value:new H0(0)}}]),vertexShader:q0.meshlambert_vert,fragmentShader:q0.meshlambert_frag},phong:{uniforms:Le([g0.common,g0.specularmap,g0.envmap,g0.aomap,g0.lightmap,g0.emissivemap,g0.bumpmap,g0.normalmap,g0.displacementmap,g0.fog,g0.lights,{emissive:{value:new H0(0)},specular:{value:new H0(1118481)},shininess:{value:30}}]),vertexShader:q0.meshphong_vert,fragmentShader:q0.meshphong_frag},standard:{uniforms:Le([g0.common,g0.envmap,g0.aomap,g0.lightmap,g0.emissivemap,g0.bumpmap,g0.normalmap,g0.displacementmap,g0.roughnessmap,g0.metalnessmap,g0.fog,g0.lights,{emissive:{value:new H0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q0.meshphysical_vert,fragmentShader:q0.meshphysical_frag},toon:{uniforms:Le([g0.common,g0.aomap,g0.lightmap,g0.emissivemap,g0.bumpmap,g0.normalmap,g0.displacementmap,g0.gradientmap,g0.fog,g0.lights,{emissive:{value:new H0(0)}}]),vertexShader:q0.meshtoon_vert,fragmentShader:q0.meshtoon_frag},matcap:{uniforms:Le([g0.common,g0.bumpmap,g0.normalmap,g0.displacementmap,g0.fog,{matcap:{value:null}}]),vertexShader:q0.meshmatcap_vert,fragmentShader:q0.meshmatcap_frag},points:{uniforms:Le([g0.points,g0.fog]),vertexShader:q0.points_vert,fragmentShader:q0.points_frag},dashed:{uniforms:Le([g0.common,g0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q0.linedashed_vert,fragmentShader:q0.linedashed_frag},depth:{uniforms:Le([g0.common,g0.displacementmap]),vertexShader:q0.depth_vert,fragmentShader:q0.depth_frag},normal:{uniforms:Le([g0.common,g0.bumpmap,g0.normalmap,g0.displacementmap,{opacity:{value:1}}]),vertexShader:q0.meshnormal_vert,fragmentShader:q0.meshnormal_frag},sprite:{uniforms:Le([g0.sprite,g0.fog]),vertexShader:q0.sprite_vert,fragmentShader:q0.sprite_frag},background:{uniforms:{uvTransform:{value:new W0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q0.background_vert,fragmentShader:q0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W0}},vertexShader:q0.backgroundCube_vert,fragmentShader:q0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q0.cube_vert,fragmentShader:q0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q0.equirect_vert,fragmentShader:q0.equirect_frag},distanceRGBA:{uniforms:Le([g0.common,g0.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q0.distanceRGBA_vert,fragmentShader:q0.distanceRGBA_frag},shadow:{uniforms:Le([g0.lights,g0.fog,{color:{value:new H0(0)},opacity:{value:1}}]),vertexShader:q0.shadow_vert,fragmentShader:q0.shadow_frag}};At.physical={uniforms:Le([At.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W0},clearcoatNormalScale:{value:new U0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W0},sheen:{value:0},sheenColor:{value:new H0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W0},transmissionSamplerSize:{value:new U0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W0},attenuationDistance:{value:0},attenuationColor:{value:new H0(0)},specularColor:{value:new H0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W0},anisotropyVector:{value:new U0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W0}}]),vertexShader:q0.meshphysical_vert,fragmentShader:q0.meshphysical_frag};var xo={r:0,b:0,g:0},On=new ht,Jd=new ae;function $d(i,e,t,n,s,r,o){let a=new H0(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1,C=g(E);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===fs)?(h===void 0&&(h=new Ae(new St(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Fn(At.backgroundCube.uniforms),vertexShader:At.backgroundCube.vertexShader,fragmentShader:At.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),On.copy(x.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(On)),h.material.toneMapped=j0.getTransfer(C.colorSpace)!==se,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ae(new wn(2,2),new ut({name:"BackgroundMaterial",uniforms:Fn(At.background.uniforms),vertexShader:At.background.vertexShader,fragmentShader:At.background.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=j0.getTransfer(C.colorSpace)!==se,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(xo,za(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m,dispose:b}}function Kd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,v,R,w,N){let O=!1,V=u(w,R,v);r!==V&&(r=V,l(r.object)),O=f(S,w,R,N),O&&g(S,w,R,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(S,v,R,w),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,v,R){let w=R.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let O=N[v.id];O===void 0&&(O={},N[v.id]=O);let V=O[w];return V===void 0&&(V=d(c()),O[w]=V),V}function d(S){let v=[],R=[],w=[];for(let N=0;N<t;N++)v[N]=0,R[N]=0,w[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:R,attributeDivisors:w,object:S,attributes:{},index:null}}function f(S,v,R,w){let N=r.attributes,O=v.attributes,V=0,q=R.getAttributes();for(let B in q)if(q[B].location>=0){let t0=N[B],_0=O[B];if(_0===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(_0=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(_0=S.instanceColor)),t0===void 0||t0.attribute!==_0||_0&&t0.data!==_0.data)return!0;V++}return r.attributesNum!==V||r.index!==w}function g(S,v,R,w){let N={},O=v.attributes,V=0,q=R.getAttributes();for(let B in q)if(q[B].location>=0){let t0=O[B];t0===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(t0=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(t0=S.instanceColor));let _0={};_0.attribute=t0,t0&&t0.data&&(_0.data=t0.data),N[B]=_0,V++}r.attributes=N,r.attributesNum=V,r.index=w}function _(){let S=r.newAttributes;for(let v=0,R=S.length;v<R;v++)S[v]=0}function m(S){p(S,0)}function p(S,v){let R=r.newAttributes,w=r.enabledAttributes,N=r.attributeDivisors;R[S]=1,w[S]===0&&(i.enableVertexAttribArray(S),w[S]=1),N[S]!==v&&(i.vertexAttribDivisor(S,v),N[S]=v)}function b(){let S=r.newAttributes,v=r.enabledAttributes;for(let R=0,w=v.length;R<w;R++)v[R]!==S[R]&&(i.disableVertexAttribArray(R),v[R]=0)}function E(S,v,R,w,N,O,V){V===!0?i.vertexAttribIPointer(S,v,R,N,O):i.vertexAttribPointer(S,v,R,w,N,O)}function x(S,v,R,w){_();let N=w.attributes,O=R.getAttributes(),V=v.defaultAttributeValues;for(let q in O){let B=O[q];if(B.location>=0){let J=N[q];if(J===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let t0=J.normalized,_0=J.itemSize,j=e.get(J);if(j===void 0)continue;let M0=j.buffer,z0=j.type,F0=j.bytesPerElement,X=z0===i.INT||z0===i.UNSIGNED_INT||J.gpuType===Or;if(J.isInterleavedBufferAttribute){let $=J.data,p0=$.stride,A0=J.offset;if($.isInstancedInterleavedBuffer){for(let m0=0;m0<B.locationSize;m0++)p(B.location+m0,$.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let m0=0;m0<B.locationSize;m0++)m(B.location+m0);i.bindBuffer(i.ARRAY_BUFFER,M0);for(let m0=0;m0<B.locationSize;m0++)E(B.location+m0,_0/B.locationSize,z0,t0,p0*F0,(A0+_0/B.locationSize*m0)*F0,X)}else{if(J.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)p(B.location+$,J.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,M0);for(let $=0;$<B.locationSize;$++)E(B.location+$,_0/B.locationSize,z0,t0,_0*F0,_0/B.locationSize*$*F0,X)}}else if(V!==void 0){let t0=V[q];if(t0!==void 0)switch(t0.length){case 2:i.vertexAttrib2fv(B.location,t0);break;case 3:i.vertexAttrib3fv(B.location,t0);break;case 4:i.vertexAttrib4fv(B.location,t0);break;default:i.vertexAttrib1fv(B.location,t0)}}}}b()}function C(){D();for(let S in n){let v=n[S];for(let R in v){let w=v[R];for(let N in w)h(w[N].object),delete w[N];delete v[R]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let v=n[S.id];for(let R in v){let w=v[R];for(let N in w)h(w[N].object),delete w[N];delete v[R]}delete n[S.id]}function L(S){for(let v in n){let R=n[v];if(R[S.id]===void 0)continue;let w=R[S.id];for(let N in w)h(w[N].object),delete w[N];delete R[S.id]}}function D(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function jd(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Ge&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==dt&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Et&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function e2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yt,a=new W0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,E=b*4,x=p.clippingState||null;c.value=x,x=h(g,d,E,f);for(let C=0;C!==E;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=f;E!==_;++E,x+=4)o.copy(u[E]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function t2(i){let e=new WeakMap;function t(o,a){return a===Ur?o.mapping=Ln:a===Nr&&(o.mapping=Dn),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ur||a===Nr)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new or(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ii=4,al=[.125,.215,.35,.446,.526,.582],kn=20,Wa=new Pn,cl=new H0,Xa=null,qa=0,Ya=0,Za=!1,zn=(1+Math.sqrt(5))/2,Ri=1/zn,ll=[new U(-zn,Ri,0),new U(zn,Ri,0),new U(-Ri,0,zn),new U(Ri,0,zn),new U(0,zn,-Ri),new U(0,zn,Ri),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],n2=new U,Mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=n2}=r;Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=Za,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ln||e.mapping===Dn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Ei,format:Ge,colorSpace:Mn,depthBuffer:!1},s=hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i2(r)),this._blurMaterial=s2(r,e,t)}return s}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,s,r){let c=new Me(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(cl),u.toneMapping=Kt,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new xe({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new Ae(new St,_),p=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(cl),p=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):x===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let C=this._cubeSize;yo(s,x*C,E>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ln||e.mapping===Dn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;yo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ll[(s-r-1)%ll.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*kn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):kn;m>kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kn}`);let p=[],b=0;for(let L=0;L<kn;++L){let D=L/_,M=Math.exp(-D*D/2);p.push(M),L===0?b+=M:L<m&&(b+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let x=this._sizeLods[s],C=3*x*(s>E-Ii?s-E+Ii:0),A=4*(this._cubeSize-x);yo(t,C,A,3*x,2*x),c.setRenderTarget(t),c.render(u,Wa)}};function i2(i){let e=[],t=[],n=[],s=i,r=i-Ii+1+al.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ii?c=al[o-i+Ii-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),E=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let L=A%3*2/3-1,D=A>2?0:-1,M=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];b.set(M,_*g*A),E.set(d,m*g*A);let S=[A,A,A,A,A,A];x.set(S,p*g*A)}let C=new Ee;C.setAttribute("position",new pe(b,_)),C.setAttribute("uv",new pe(E,m)),C.setAttribute("faceIndex",new pe(x,p)),e.push(C),s>Ii&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hl(i,e,t){let n=new Mt(i,e,t);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function s2(i,e,t){let n=new Float32Array(kn),s=new U(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:r1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function ul(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:r1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function fl(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:r1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function r1(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function r2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ur||c===Nr,h=c===Ln||c===Dn;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Mo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Mo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function o2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a2(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let E=0,x=b.length;E<x;E+=3){let C=b[E+0],A=b[E+1],L=b[E+2];d.push(C,A,A,L,L,C)}}else if(g!==void 0){let b=g.array;_=g.version;for(let E=0,x=b.length/3-1;E<x;E+=3){let C=E+0,A=E+1,L=E+2;d.push(C,A,A,L,L,C)}}else return;let m=new(Ba(d)?Ki:$i)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function c2(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function h2(i,e,t){let n=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let x=a.attributes.position.count*E,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*C*4*u),L=new Yi(A,x,C,u);L.type=Et,L.needsUpdate=!0;let D=E*4;for(let S=0;S<u;S++){let v=m[S],R=p[S],w=b[S],N=x*C*4*S;for(let O=0;O<v.count;O++){let V=O*D;f===!0&&(s.fromBufferAttribute(v,O),A[N+V+0]=s.x,A[N+V+1]=s.y,A[N+V+2]=s.z,A[N+V+3]=0),g===!0&&(s.fromBufferAttribute(R,O),A[N+V+4]=s.x,A[N+V+5]=s.y,A[N+V+6]=s.z,A[N+V+7]=0),_===!0&&(s.fromBufferAttribute(w,O),A[N+V+8]=s.x,A[N+V+9]=s.y,A[N+V+10]=s.z,A[N+V+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new U0(x,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u2(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Pl=new Fe,dl=new ts(1,1),Ll=new Yi,Dl=new sr,Ul=new Qi,pl=[],ml=[],gl=new Float32Array(16),_l=new Float32Array(9),xl=new Float32Array(4);function Li(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pl[s];if(r===void 0&&(r=new Float32Array(s),pl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Se(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function be(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bo(i,e){let t=ml[e];t===void 0&&(t=new Int32Array(e),ml[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2fv(this.addr,e),be(t,e)}}function p2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Se(t,e))return;i.uniform3fv(this.addr,e),be(t,e)}}function m2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4fv(this.addr,e),be(t,e)}}function g2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;xl.set(n),i.uniformMatrix2fv(this.addr,!1,xl),be(t,n)}}function _2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;_l.set(n),i.uniformMatrix3fv(this.addr,!1,_l),be(t,n)}}function x2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;gl.set(n),i.uniformMatrix4fv(this.addr,!1,gl),be(t,n)}}function y2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2iv(this.addr,e),be(t,e)}}function M2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Se(t,e))return;i.uniform3iv(this.addr,e),be(t,e)}}function S2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4iv(this.addr,e),be(t,e)}}function b2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function T2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2uiv(this.addr,e),be(t,e)}}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Se(t,e))return;i.uniform3uiv(this.addr,e),be(t,e)}}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4uiv(this.addr,e),be(t,e)}}function A2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dl.compareFunction=Na,r=dl):r=Pl,t.setTexture2D(e||r,s)}function C2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dl,s)}function R2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ul,s)}function I2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ll,s)}function P2(i){switch(i){case 5126:return f2;case 35664:return d2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return _2;case 35676:return x2;case 5124:case 35670:return y2;case 35667:case 35671:return v2;case 35668:case 35672:return M2;case 35669:case 35673:return S2;case 5125:return b2;case 36294:return T2;case 36295:return w2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return I2}}function L2(i,e){i.uniform1fv(this.addr,e)}function D2(i,e){let t=Li(e,this.size,2);i.uniform2fv(this.addr,t)}function U2(i,e){let t=Li(e,this.size,3);i.uniform3fv(this.addr,t)}function N2(i,e){let t=Li(e,this.size,4);i.uniform4fv(this.addr,t)}function F2(i,e){let t=Li(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O2(i,e){let t=Li(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B2(i,e){let t=Li(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z2(i,e){i.uniform1iv(this.addr,e)}function k2(i,e){i.uniform2iv(this.addr,e)}function V2(i,e){i.uniform3iv(this.addr,e)}function H2(i,e){i.uniform4iv(this.addr,e)}function G2(i,e){i.uniform1uiv(this.addr,e)}function W2(i,e){i.uniform2uiv(this.addr,e)}function X2(i,e){i.uniform3uiv(this.addr,e)}function q2(i,e){i.uniform4uiv(this.addr,e)}function Y2(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Pl,r[o])}function Z2(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dl,r[o])}function J2(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ul,r[o])}function $2(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ll,r[o])}function K2(i){switch(i){case 5126:return L2;case 35664:return D2;case 35665:return U2;case 35666:return N2;case 35674:return F2;case 35675:return O2;case 35676:return B2;case 5124:case 35670:return z2;case 35667:case 35671:return k2;case 35668:case 35672:return V2;case 35669:case 35673:return H2;case 5125:return G2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return $2}}var $a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P2(t.type)}},Ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}},ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function yl(i,e){i.seq.push(e),i.map[e.id]=e}function j2(i,e,t){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),o=Ja.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yl(t,l===void 0?new $a(a,i,e):new Ka(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ja(a),yl(t,u)),t=u}}}var Pi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);j2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q2=37297,ep=0;function tp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ml=new W0;function np(i){j0._getMatrix(Ml,j0.workingColorSpace,i);let e=`mat3( ${Ml.elements.map(t=>t.toFixed(4))} )`;switch(j0.getTransfer(i)){case Wi:return[e,"LinearTransferOETF"];case se:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tp(i.getShaderSource(e),a)}else return r}function ip(i,e){let t=np(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sp(i,e){let t;switch(e){case Oc:t="Linear";break;case Bc:t="Reinhard";break;case zc:t="Cineon";break;case kc:t="ACESFilmic";break;case Hc:t="AgX";break;case Gc:t="Neutral";break;case Vc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vo=new U;function rp(){j0.getLuminanceCoefficients(vo);let i=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function op(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function ap(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xs(i){return i!==""}function bl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(lp,up)}var hp=new Map;function up(i,e){let t=q0[e];if(t===void 0){let n=hp.get(e);if(n!==void 0)t=q0[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}var fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(fp,dp)}function dp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function El(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ma?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tt&&(e="SHADOWMAP_TYPE_VSM"),e}function mp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ln:case Dn:e="ENVMAP_TYPE_CUBE";break;case fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dn:e="ENVMAP_MODE_REFRACTION";break}return e}function _p(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ta:e="ENVMAP_BLENDING_MULTIPLY";break;case Nc:e="ENVMAP_BLENDING_MIX";break;case Fc:e="ENVMAP_BLENDING_ADD";break}return e}function xp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yp(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=pp(t),l=mp(t),h=gp(t),u=_p(t),d=xp(t),f=op(t),g=ap(r),_=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kt?"#define TONE_MAPPING":"",t.toneMapping!==Kt?q0.tonemapping_pars_fragment:"",t.toneMapping!==Kt?sp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",q0.colorspace_pars_fragment,ip("linearToOutputTexel",t.outputColorSpace),rp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=Qa(o),o=bl(o,t),o=Tl(o,t),a=Qa(a),a=bl(a,t),a=Tl(a,t),o=wl(o),a=wl(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=b+m+o,x=b+p+a,C=vl(s,s.VERTEX_SHADER,E),A=vl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(v){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_)||"",w=s.getShaderInfoLog(C)||"",N=s.getShaderInfoLog(A)||"",O=R.trim(),V=w.trim(),q=N.trim(),B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,A);else{let t0=Sl(s,C,"vertex"),_0=Sl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+O+`
`+t0+`
`+_0)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||q==="")&&(J=!1);J&&(v.diagnostics={runnable:B,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(C),s.deleteShader(A),D=new Pi(s,_),M=cp(s,_)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Q2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ep++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var vp=0,e1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t1(e),t.set(e,n)),n}},t1=class{constructor(e){this.id=vp++,this.code=e,this.usedTimes=0}};function Mp(i,e,t,n,s,r,o){let a=new Ji,c=new e1,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,v,R,w){let N=R.fog,O=w.geometry,V=M.isMeshStandardMaterial?R.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),B=q&&q.mapping===fs?q.image.height:null,J=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let t0=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_0=t0!==void 0?t0.length:0,j=0;O.morphAttributes.position!==void 0&&(j=1),O.morphAttributes.normal!==void 0&&(j=2),O.morphAttributes.color!==void 0&&(j=3);let M0,z0,F0,X;if(J){let te=At[J];M0=te.vertexShader,z0=te.fragmentShader}else M0=M.vertexShader,z0=M.fragmentShader,c.update(M),F0=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);let $=i.getRenderTarget(),p0=i.state.buffers.depth.getReversed(),A0=w.isInstancedMesh===!0,m0=w.isBatchedMesh===!0,G0=!!M.map,a0=!!M.matcap,P=!!q,c0=!!M.aoMap,l0=!!M.lightMap,d0=!!M.bumpMap,e0=!!M.normalMap,L0=!!M.displacementMap,n0=!!M.emissiveMap,S0=!!M.metalnessMap,Z0=!!M.roughnessMap,K0=M.anisotropy>0,I=M.clearcoat>0,y=M.dispersion>0,H=M.iridescence>0,Z=M.sheen>0,Q=M.transmission>0,Y=K0&&!!M.anisotropyMap,P0=I&&!!M.clearcoatMap,h0=I&&!!M.clearcoatNormalMap,C0=I&&!!M.clearcoatRoughnessMap,R0=H&&!!M.iridescenceMap,r0=H&&!!M.iridescenceThicknessMap,v0=Z&&!!M.sheenColorMap,B0=Z&&!!M.sheenRoughnessMap,I0=!!M.specularMap,x0=!!M.specularColorMap,X0=!!M.specularIntensityMap,F=Q&&!!M.transmissionMap,o0=Q&&!!M.thicknessMap,f0=!!M.gradientMap,T0=!!M.alphaMap,i0=M.alphaTest>0,K=!!M.alphaHash,E0=!!M.extensions,V0=Kt;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(V0=i.toneMapping);let ce={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:M0,fragmentShader:z0,defines:M.defines,customVertexShaderID:F0,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:m0,batchingColor:m0&&w._colorsTexture!==null,instancing:A0,instancingColor:A0&&w.instanceColor!==null,instancingMorph:A0&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Mn,alphaToCoverage:!!M.alphaToCoverage,map:G0,matcap:a0,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:B,aoMap:c0,lightMap:l0,bumpMap:d0,normalMap:e0,displacementMap:d&&L0,emissiveMap:n0,normalMapObjectSpace:e0&&M.normalMapType===Yc,normalMapTangentSpace:e0&&M.normalMapType===Ua,metalnessMap:S0,roughnessMap:Z0,anisotropy:K0,anisotropyMap:Y,clearcoat:I,clearcoatMap:P0,clearcoatNormalMap:h0,clearcoatRoughnessMap:C0,dispersion:y,iridescence:H,iridescenceMap:R0,iridescenceThicknessMap:r0,sheen:Z,sheenColorMap:v0,sheenRoughnessMap:B0,specularMap:I0,specularColorMap:x0,specularIntensityMap:X0,transmission:Q,transmissionMap:F,thicknessMap:o0,gradientMap:f0,opaque:M.transparent===!1&&M.blending===yn&&M.alphaToCoverage===!1,alphaMap:T0,alphaTest:i0,alphaHash:K,combine:M.combine,mapUv:G0&&_(M.map.channel),aoMapUv:c0&&_(M.aoMap.channel),lightMapUv:l0&&_(M.lightMap.channel),bumpMapUv:d0&&_(M.bumpMap.channel),normalMapUv:e0&&_(M.normalMap.channel),displacementMapUv:L0&&_(M.displacementMap.channel),emissiveMapUv:n0&&_(M.emissiveMap.channel),metalnessMapUv:S0&&_(M.metalnessMap.channel),roughnessMapUv:Z0&&_(M.roughnessMap.channel),anisotropyMapUv:Y&&_(M.anisotropyMap.channel),clearcoatMapUv:P0&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:h0&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C0&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:R0&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:r0&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:v0&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:B0&&_(M.sheenRoughnessMap.channel),specularMapUv:I0&&_(M.specularMap.channel),specularColorMapUv:x0&&_(M.specularColorMap.channel),specularIntensityMapUv:X0&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:o0&&_(M.thicknessMap.channel),alphaMapUv:T0&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(e0||K0),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!O.attributes.uv&&(G0||T0),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:p0,skinning:w.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_0,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:V0,decodeVideoTexture:G0&&M.map.isVideoTexture===!0&&j0.getTransfer(M.map.colorSpace)===se,decodeVideoTextureEmissive:n0&&M.emissiveMap.isVideoTexture===!0&&j0.getTransfer(M.emissiveMap.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:E0&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(E0&&M.extensions.multiDraw===!0||m0)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let v in M.defines)S.push(v),S.push(M.defines[v]);return M.isRawShaderMaterial===!1&&(b(S,M),E(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function E(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let S=g[M.type],v;if(S){let R=At[S];v=sl.clone(R.uniforms)}else v=M.uniforms;return v}function C(M,S){let v;for(let R=0,w=h.length;R<w;R++){let N=h[R];if(N.cacheKey===S){v=N,++v.usedTimes;break}}return v===void 0&&(v=new yp(i,S,M,r),h.push(v)),v}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:D}}function Sp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Al(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||bp),n.length>1&&n.sort(d||Al),s.length>1&&s.sort(d||Al)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Tp(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cl,i.set(n,[o])):s>=r.length?(o=new Cl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new H0};break;case"SpotLight":t={position:new U,direction:new U,color:new H0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new H0,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new H0,groundColor:new H0};break;case"RectAreaLight":t={color:new H0,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ep(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ap=0;function Cp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rp(i){let e=new wp,t=Ep(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ae,o=new ae;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,E=0,x=0,C=0,A=0,L=0;l.sort(Cp);for(let M=0,S=l.length;M<S;M++){let v=l[M],R=v.color,w=v.intensity,N=v.distance,O=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=R.r*w,u+=R.g*w,d+=R.b*w;else if(v.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(v.sh.coefficients[V],w);L++}else if(v.isDirectionalLight){let V=e.get(v);if(V.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let q=v.shadow,B=t.get(v);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=v.shadow.matrix,b++}n.directional[f]=V,f++}else if(v.isSpotLight){let V=e.get(v);V.position.setFromMatrixPosition(v.matrixWorld),V.color.copy(R).multiplyScalar(w),V.distance=N,V.coneCos=Math.cos(v.angle),V.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),V.decay=v.decay,n.spot[_]=V;let q=v.shadow;if(v.map&&(n.spotLightMap[C]=v.map,C++,q.updateMatrices(v),v.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,v.castShadow){let B=t.get(v);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=O,x++}_++}else if(v.isRectAreaLight){let V=e.get(v);V.color.copy(R).multiplyScalar(w),V.halfWidth.set(v.width*.5,0,0),V.halfHeight.set(0,v.height*.5,0),n.rectArea[m]=V,m++}else if(v.isPointLight){let V=e.get(v);if(V.color.copy(v.color).multiplyScalar(v.intensity),V.distance=v.distance,V.decay=v.decay,v.castShadow){let q=v.shadow,B=t.get(v);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=v.shadow.matrix,E++}n.point[g]=V,g++}else if(v.isHemisphereLight){let V=e.get(v);V.skyColor.copy(v.color).multiplyScalar(w),V.groundColor.copy(v.groundColor).multiplyScalar(w),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=g0.LTC_FLOAT_1,n.rectAreaLTC2=g0.LTC_FLOAT_2):(n.rectAreaLTC1=g0.LTC_HALF_1,n.rectAreaLTC2=g0.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==C||D.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=C,D.numLightProbes=L,n.version=Ap++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let E=l[p];if(E.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Rl(i){let e=new Rp(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ip(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rl(i),e.set(s,[a])):r>=o.length?(a=new Rl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Dp(i,e,t){let n=new vi,s=new U0,r=new U0,o=new ie,a=new _r({depthPacking:qc}),c=new xr,l={},h=t.maxTextureSize,u={[kt]:Oe,[Oe]:kt,[Pe]:Pe},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U0},radius:{value:4}},vertexShader:Pp,fragmentShader:Lp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(A,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),R=i.state;R.setBlending($t),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let w=p!==Tt&&this.type===Tt,N=p===Tt&&this.type!==Tt;for(let O=0,V=A.length;O<V;O++){let q=A[O],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||w===!0||N===!0){let _0=this.type!==Tt?{minFilter:Ve,magFilter:Ve}:{};B.map!==null&&B.map.dispose(),B.map=new Mt(s.x,s.y,_0),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let t0=B.getViewportCount();for(let _0=0;_0<t0;_0++){let j=B.getViewport(_0);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(o),B.updateMatrices(q,_0),n=B.getFrustum(),x(L,D,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Tt&&b(B,D),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,v)};function b(A,L){let D=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mt(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(L,null,D,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(L,null,D,f,_,null)}function E(A,L,D,M){let S=null,v=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(v!==void 0)S=v;else if(S=D.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let R=S.uuid,w=L.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let O=N[w];O===void 0&&(O=S.clone(),N[w]=O,L.addEventListener("dispose",C)),S=O}if(S.visible=L.visible,S.wireframe=L.wireframe,M===Tt?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=i.properties.get(S);R.light=D}return S}function x(A,L,D,M,S){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Tt)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let w=e.update(A),N=A.material;if(Array.isArray(N)){let O=w.groups;for(let V=0,q=O.length;V<q;V++){let B=O[V],J=N[B.materialIndex];if(J&&J.visible){let t0=E(A,J,M,S);A.onBeforeShadow(i,A,L,D,w,t0,B),i.renderBufferDirect(D,null,w,t0,A,B),A.onAfterShadow(i,A,L,D,w,t0,B)}}}else if(N.visible){let O=E(A,N,M,S);A.onBeforeShadow(i,A,L,D,w,O,null),i.renderBufferDirect(D,null,w,O,A,null),A.onAfterShadow(i,A,L,D,w,O,null)}}let R=A.children;for(let w=0,N=R.length;w<N;w++)x(R[w],L,D,M,S)}function C(A){A.target.removeEventListener("dispose",C);for(let D in l){let M=l[D],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Up={[Ar]:Cr,[Rr]:Lr,[Ir]:Dr,[vn]:Pr,[Cr]:Ar,[Lr]:Rr,[Dr]:Ir,[Pr]:vn};function Np(i,e){function t(){let F=!1,o0=new ie,f0=null,T0=new ie(0,0,0,0);return{setMask:function(i0){f0!==i0&&!F&&(i.colorMask(i0,i0,i0,i0),f0=i0)},setLocked:function(i0){F=i0},setClear:function(i0,K,E0,V0,ce){ce===!0&&(i0*=V0,K*=V0,E0*=V0),o0.set(i0,K,E0,V0),T0.equals(o0)===!1&&(i.clearColor(i0,K,E0,V0),T0.copy(o0))},reset:function(){F=!1,f0=null,T0.set(-1,0,0,0)}}}function n(){let F=!1,o0=!1,f0=null,T0=null,i0=null;return{setReversed:function(K){if(o0!==K){let E0=e.get("EXT_clip_control");K?E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.ZERO_TO_ONE_EXT):E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.NEGATIVE_ONE_TO_ONE_EXT),o0=K;let V0=i0;i0=null,this.setClear(V0)}},getReversed:function(){return o0},setTest:function(K){K?$(i.DEPTH_TEST):p0(i.DEPTH_TEST)},setMask:function(K){f0!==K&&!F&&(i.depthMask(K),f0=K)},setFunc:function(K){if(o0&&(K=Up[K]),T0!==K){switch(K){case Ar:i.depthFunc(i.NEVER);break;case Cr:i.depthFunc(i.ALWAYS);break;case Rr:i.depthFunc(i.LESS);break;case vn:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Pr:i.depthFunc(i.GEQUAL);break;case Lr:i.depthFunc(i.GREATER);break;case Dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T0=K}},setLocked:function(K){F=K},setClear:function(K){i0!==K&&(o0&&(K=1-K),i.clearDepth(K),i0=K)},reset:function(){F=!1,f0=null,T0=null,i0=null,o0=!1}}}function s(){let F=!1,o0=null,f0=null,T0=null,i0=null,K=null,E0=null,V0=null,ce=null;return{setTest:function(te){F||(te?$(i.STENCIL_TEST):p0(i.STENCIL_TEST))},setMask:function(te){o0!==te&&!F&&(i.stencilMask(te),o0=te)},setFunc:function(te,Lt,xt){(f0!==te||T0!==Lt||i0!==xt)&&(i.stencilFunc(te,Lt,xt),f0=te,T0=Lt,i0=xt)},setOp:function(te,Lt,xt){(K!==te||E0!==Lt||V0!==xt)&&(i.stencilOp(te,Lt,xt),K=te,E0=Lt,V0=xt)},setLocked:function(te){F=te},setClear:function(te){ce!==te&&(i.clearStencil(te),ce=te)},reset:function(){F=!1,o0=null,f0=null,T0=null,i0=null,K=null,E0=null,V0=null,ce=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,E=null,x=null,C=null,A=null,L=new H0(0,0,0),D=0,M=!1,S=null,v=null,R=null,w=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=q>=2);let J=null,t0={},_0=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),M0=new ie().fromArray(_0),z0=new ie().fromArray(j);function F0(F,o0,f0,T0){let i0=new Uint8Array(4),K=i.createTexture();i.bindTexture(F,K),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let E0=0;E0<f0;E0++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(o0,0,i.RGBA,1,1,T0,0,i.RGBA,i.UNSIGNED_BYTE,i0):i.texImage2D(o0+E0,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,i0);return K}let X={};X[i.TEXTURE_2D]=F0(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=F0(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=F0(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=F0(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(vn),d0(!1),e0(va),$(i.CULL_FACE),c0($t);function $(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function p0(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function A0(F,o0){return u[F]!==o0?(i.bindFramebuffer(F,o0),u[F]=o0,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=o0),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=o0),!0):!1}function m0(F,o0){let f0=f,T0=!1;if(F){f0=d.get(o0),f0===void 0&&(f0=[],d.set(o0,f0));let i0=F.textures;if(f0.length!==i0.length||f0[0]!==i.COLOR_ATTACHMENT0){for(let K=0,E0=i0.length;K<E0;K++)f0[K]=i.COLOR_ATTACHMENT0+K;f0.length=i0.length,T0=!0}}else f0[0]!==i.BACK&&(f0[0]=i.BACK,T0=!0);T0&&i.drawBuffers(f0)}function G0(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let a0={[an]:i.FUNC_ADD,[xc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};a0[vc]=i.MIN,a0[Mc]=i.MAX;let P={[Sc]:i.ZERO,[bc]:i.ONE,[Tc]:i.SRC_COLOR,[tr]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Cc]:i.DST_COLOR,[Ec]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[nr]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Uc]:i.ONE_MINUS_CONSTANT_ALPHA};function c0(F,o0,f0,T0,i0,K,E0,V0,ce,te){if(F===$t){_===!0&&(p0(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),F!==_c){if(F!==m||te!==M){if((p!==an||x!==an)&&(i.blendEquation(i.FUNC_ADD),p=an,x=an),te)switch(F){case yn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Sa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ba:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ba:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,E=null,C=null,A=null,L.set(0,0,0),D=0,m=F,M=te}return}i0=i0||o0,K=K||f0,E0=E0||T0,(o0!==p||i0!==x)&&(i.blendEquationSeparate(a0[o0],a0[i0]),p=o0,x=i0),(f0!==b||T0!==E||K!==C||E0!==A)&&(i.blendFuncSeparate(P[f0],P[T0],P[K],P[E0]),b=f0,E=T0,C=K,A=E0),(V0.equals(L)===!1||ce!==D)&&(i.blendColor(V0.r,V0.g,V0.b,ce),L.copy(V0),D=ce),m=F,M=!1}function l0(F,o0){F.side===Pe?p0(i.CULL_FACE):$(i.CULL_FACE);let f0=F.side===Oe;o0&&(f0=!f0),d0(f0),F.blending===yn&&F.transparent===!1?c0($t):c0(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let T0=F.stencilWrite;a.setTest(T0),T0&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),n0(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):p0(i.SAMPLE_ALPHA_TO_COVERAGE)}function d0(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function e0(F){F!==pc?($(i.CULL_FACE),F!==v&&(F===va?i.cullFace(i.BACK):F===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):p0(i.CULL_FACE),v=F}function L0(F){F!==R&&(V&&i.lineWidth(F),R=F)}function n0(F,o0,f0){F?($(i.POLYGON_OFFSET_FILL),(w!==o0||N!==f0)&&(i.polygonOffset(o0,f0),w=o0,N=f0)):p0(i.POLYGON_OFFSET_FILL)}function S0(F){F?$(i.SCISSOR_TEST):p0(i.SCISSOR_TEST)}function Z0(F){F===void 0&&(F=i.TEXTURE0+O-1),J!==F&&(i.activeTexture(F),J=F)}function K0(F,o0,f0){f0===void 0&&(J===null?f0=i.TEXTURE0+O-1:f0=J);let T0=t0[f0];T0===void 0&&(T0={type:void 0,texture:void 0},t0[f0]=T0),(T0.type!==F||T0.texture!==o0)&&(J!==f0&&(i.activeTexture(f0),J=f0),i.bindTexture(F,o0||X[F]),T0.type=F,T0.texture=o0)}function I(){let F=t0[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function P0(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function h0(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function C0(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function R0(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function r0(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function v0(F){M0.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),M0.copy(F))}function B0(F){z0.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),z0.copy(F))}function I0(F,o0){let f0=l.get(o0);f0===void 0&&(f0=new WeakMap,l.set(o0,f0));let T0=f0.get(F);T0===void 0&&(T0=i.getUniformBlockIndex(o0,F.name),f0.set(F,T0))}function x0(F,o0){let T0=l.get(o0).get(F);c.get(o0)!==T0&&(i.uniformBlockBinding(o0,T0,F.__bindingPointIndex),c.set(o0,T0))}function X0(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,t0={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,E=null,x=null,C=null,A=null,L=new H0(0,0,0),D=0,M=!1,S=null,v=null,R=null,w=null,N=null,M0.set(0,0,i.canvas.width,i.canvas.height),z0.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:p0,bindFramebuffer:A0,drawBuffers:m0,useProgram:G0,setBlending:c0,setMaterial:l0,setFlipSided:d0,setCullFace:e0,setLineWidth:L0,setPolygonOffset:n0,setScissorTest:S0,activeTexture:Z0,bindTexture:K0,unbindTexture:I,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:R0,texImage3D:r0,updateUBOMapping:I0,uniformBlockBinding:x0,texStorage2D:h0,texStorage3D:C0,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:P0,scissor:v0,viewport:B0,reset:X0}}function Fp(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U0,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,y){return f?new OffscreenCanvas(I,y):qi("canvas")}function _(I,y,H){let Z=1,Q=K0(I);if((Q.width>H||Q.height>H)&&(Z=H/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(Z*Q.width),P0=Math.floor(Z*Q.height);u===void 0&&(u=g(Y,P0));let h0=y?g(Y,P0):u;return h0.width=Y,h0.height=P0,h0.getContext("2d").drawImage(I,0,0,Y,P0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+P0+")."),h0}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,y,H,Z,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=y;if(y===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let P0=Q?Wi:j0.getTransfer(Z);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=P0===se?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(I,y){let H;return I?y===null||y===hn||y===Ai?H=i.DEPTH24_STENCIL8:y===Et?H=i.DEPTH32F_STENCIL8:y===wi&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hn||y===Ai?H=i.DEPTH_COMPONENT24:y===Et?H=i.DEPTH_COMPONENT32F:y===wi&&(H=i.DEPTH_COMPONENT16),H}function C(I,y){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ve&&I.minFilter!==Je?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function A(I){let y=I.target;y.removeEventListener("dispose",A),D(y),y.isVideoTexture&&h.delete(y)}function L(I){let y=I.target;y.removeEventListener("dispose",L),S(y)}function D(I){let y=n.get(I);if(y.__webglInit===void 0)return;let H=I.source,Z=d.get(H);if(Z){let Q=Z[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(I),Object.keys(Z).length===0&&d.delete(H)}n.remove(I)}function M(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let H=I.source,Z=d.get(H);delete Z[y.__cacheKey],o.memory.textures--}function S(I){let y=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let Q=0;Q<y.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[Z]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=I.textures;for(let Z=0,Q=H.length;Z<Q;Z++){let Y=n.get(H[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[Z])}n.remove(I)}let v=0;function R(){v=0}function w(){let I=v;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),v+=1,I}function N(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function O(I,y){let H=n.get(I);if(I.isVideoTexture&&S0(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,I,y);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function V(I,y){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){X(H,I,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function q(I,y){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){X(H,I,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function B(I,y){let H=n.get(I);if(I.version>0&&H.__version!==I.version){$(H,I,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let J={[fi]:i.REPEAT,[vt]:i.CLAMP_TO_EDGE,[di]:i.MIRRORED_REPEAT},t0={[Ve]:i.NEAREST,[Fr]:i.NEAREST_MIPMAP_NEAREST,[Un]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Ti]:i.LINEAR_MIPMAP_NEAREST,[wt]:i.LINEAR_MIPMAP_LINEAR},_0={[Zc]:i.NEVER,[el]:i.ALWAYS,[Jc]:i.LESS,[Na]:i.LEQUAL,[$c]:i.EQUAL,[Qc]:i.GEQUAL,[Kc]:i.GREATER,[jc]:i.NOTEQUAL};function j(I,y){if(y.type===Et&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Je||y.magFilter===Ti||y.magFilter===Un||y.magFilter===wt||y.minFilter===Je||y.minFilter===Ti||y.minFilter===Un||y.minFilter===wt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,J[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,t0[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,t0[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_0[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==Un&&y.minFilter!==wt||y.type===Et&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function M0(I,y){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",A));let Z=y.source,Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));let Y=N(y);if(Y!==I.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[Y].usedTimes++;let P0=Q[I.__cacheKey];P0!==void 0&&(Q[I.__cacheKey].usedTimes--,P0.usedTimes===0&&M(y)),I.__cacheKey=Y,I.__webglTexture=Q[Y].texture}return H}function z0(I,y,H){return Math.floor(Math.floor(I/H)/y)}function F0(I,y,H,Z){let Y=I.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,Z,y.data);else{Y.sort((r0,v0)=>r0.start-v0.start);let P0=0;for(let r0=1;r0<Y.length;r0++){let v0=Y[P0],B0=Y[r0],I0=v0.start+v0.count,x0=z0(B0.start,y.width,4),X0=z0(v0.start,y.width,4);B0.start<=I0+1&&x0===X0&&z0(B0.start+B0.count-1,y.width,4)===x0?v0.count=Math.max(v0.count,B0.start+B0.count-v0.start):(++P0,Y[P0]=B0)}Y.length=P0+1;let h0=i.getParameter(i.UNPACK_ROW_LENGTH),C0=i.getParameter(i.UNPACK_SKIP_PIXELS),R0=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let r0=0,v0=Y.length;r0<v0;r0++){let B0=Y[r0],I0=Math.floor(B0.start/4),x0=Math.ceil(B0.count/4),X0=I0%y.width,F=Math.floor(I0/y.width),o0=x0,f0=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,X0),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,X0,F,o0,f0,H,Z,y.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,h0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,C0),i.pixelStorei(i.UNPACK_SKIP_ROWS,R0)}}function X(I,y,H){let Z=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=M0(I,y),Y=y.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+H);let P0=n.get(Y);if(Y.version!==P0.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let h0=j0.getPrimaries(j0.workingColorSpace),C0=y.colorSpace===pt?null:j0.getPrimaries(y.colorSpace),R0=y.colorSpace===pt||h0===C0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,R0);let r0=_(y.image,!1,s.maxTextureSize);r0=Z0(y,r0);let v0=r.convert(y.format,y.colorSpace),B0=r.convert(y.type),I0=E(y.internalFormat,v0,B0,y.colorSpace,y.isVideoTexture);j(Z,y);let x0,X0=y.mipmaps,F=y.isVideoTexture!==!0,o0=P0.__version===void 0||Q===!0,f0=Y.dataReady,T0=C(y,r0);if(y.isDepthTexture)I0=x(y.format===Ci,y.type),o0&&(F?t.texStorage2D(i.TEXTURE_2D,1,I0,r0.width,r0.height):t.texImage2D(i.TEXTURE_2D,0,I0,r0.width,r0.height,0,v0,B0,null));else if(y.isDataTexture)if(X0.length>0){F&&o0&&t.texStorage2D(i.TEXTURE_2D,T0,I0,X0[0].width,X0[0].height);for(let i0=0,K=X0.length;i0<K;i0++)x0=X0[i0],F?f0&&t.texSubImage2D(i.TEXTURE_2D,i0,0,0,x0.width,x0.height,v0,B0,x0.data):t.texImage2D(i.TEXTURE_2D,i0,I0,x0.width,x0.height,0,v0,B0,x0.data);y.generateMipmaps=!1}else F?(o0&&t.texStorage2D(i.TEXTURE_2D,T0,I0,r0.width,r0.height),f0&&F0(y,r0,v0,B0)):t.texImage2D(i.TEXTURE_2D,0,I0,r0.width,r0.height,0,v0,B0,r0.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&o0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,T0,I0,X0[0].width,X0[0].height,r0.depth);for(let i0=0,K=X0.length;i0<K;i0++)if(x0=X0[i0],y.format!==Ge)if(v0!==null)if(F){if(f0)if(y.layerUpdates.size>0){let E0=Ga(x0.width,x0.height,y.format,y.type);for(let V0 of y.layerUpdates){let ce=x0.data.subarray(V0*E0/x0.data.BYTES_PER_ELEMENT,(V0+1)*E0/x0.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,i0,0,0,V0,x0.width,x0.height,1,v0,ce)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,i0,0,0,0,x0.width,x0.height,r0.depth,v0,x0.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,i0,I0,x0.width,x0.height,r0.depth,0,x0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?f0&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,i0,0,0,0,x0.width,x0.height,r0.depth,v0,B0,x0.data):t.texImage3D(i.TEXTURE_2D_ARRAY,i0,I0,x0.width,x0.height,r0.depth,0,v0,B0,x0.data)}else{F&&o0&&t.texStorage2D(i.TEXTURE_2D,T0,I0,X0[0].width,X0[0].height);for(let i0=0,K=X0.length;i0<K;i0++)x0=X0[i0],y.format!==Ge?v0!==null?F?f0&&t.compressedTexSubImage2D(i.TEXTURE_2D,i0,0,0,x0.width,x0.height,v0,x0.data):t.compressedTexImage2D(i.TEXTURE_2D,i0,I0,x0.width,x0.height,0,x0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?f0&&t.texSubImage2D(i.TEXTURE_2D,i0,0,0,x0.width,x0.height,v0,B0,x0.data):t.texImage2D(i.TEXTURE_2D,i0,I0,x0.width,x0.height,0,v0,B0,x0.data)}else if(y.isDataArrayTexture)if(F){if(o0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,T0,I0,r0.width,r0.height,r0.depth),f0)if(y.layerUpdates.size>0){let i0=Ga(r0.width,r0.height,y.format,y.type);for(let K of y.layerUpdates){let E0=r0.data.subarray(K*i0/r0.data.BYTES_PER_ELEMENT,(K+1)*i0/r0.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,r0.width,r0.height,1,v0,B0,E0)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,r0.width,r0.height,r0.depth,v0,B0,r0.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I0,r0.width,r0.height,r0.depth,0,v0,B0,r0.data);else if(y.isData3DTexture)F?(o0&&t.texStorage3D(i.TEXTURE_3D,T0,I0,r0.width,r0.height,r0.depth),f0&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,r0.width,r0.height,r0.depth,v0,B0,r0.data)):t.texImage3D(i.TEXTURE_3D,0,I0,r0.width,r0.height,r0.depth,0,v0,B0,r0.data);else if(y.isFramebufferTexture){if(o0)if(F)t.texStorage2D(i.TEXTURE_2D,T0,I0,r0.width,r0.height);else{let i0=r0.width,K=r0.height;for(let E0=0;E0<T0;E0++)t.texImage2D(i.TEXTURE_2D,E0,I0,i0,K,0,v0,B0,null),i0>>=1,K>>=1}}else if(X0.length>0){if(F&&o0){let i0=K0(X0[0]);t.texStorage2D(i.TEXTURE_2D,T0,I0,i0.width,i0.height)}for(let i0=0,K=X0.length;i0<K;i0++)x0=X0[i0],F?f0&&t.texSubImage2D(i.TEXTURE_2D,i0,0,0,v0,B0,x0):t.texImage2D(i.TEXTURE_2D,i0,I0,v0,B0,x0);y.generateMipmaps=!1}else if(F){if(o0){let i0=K0(r0);t.texStorage2D(i.TEXTURE_2D,T0,I0,i0.width,i0.height)}f0&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,v0,B0,r0)}else t.texImage2D(i.TEXTURE_2D,0,I0,v0,B0,r0);m(y)&&p(Z),P0.__version=Y.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function $(I,y,H){if(y.image.length!==6)return;let Z=M0(I,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let Y=n.get(Q);if(Q.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+H);let P0=j0.getPrimaries(j0.workingColorSpace),h0=y.colorSpace===pt?null:j0.getPrimaries(y.colorSpace),C0=y.colorSpace===pt||P0===h0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C0);let R0=y.isCompressedTexture||y.image[0].isCompressedTexture,r0=y.image[0]&&y.image[0].isDataTexture,v0=[];for(let K=0;K<6;K++)!R0&&!r0?v0[K]=_(y.image[K],!0,s.maxCubemapSize):v0[K]=r0?y.image[K].image:y.image[K],v0[K]=Z0(y,v0[K]);let B0=v0[0],I0=r.convert(y.format,y.colorSpace),x0=r.convert(y.type),X0=E(y.internalFormat,I0,x0,y.colorSpace),F=y.isVideoTexture!==!0,o0=Y.__version===void 0||Z===!0,f0=Q.dataReady,T0=C(y,B0);j(i.TEXTURE_CUBE_MAP,y);let i0;if(R0){F&&o0&&t.texStorage2D(i.TEXTURE_CUBE_MAP,T0,X0,B0.width,B0.height);for(let K=0;K<6;K++){i0=v0[K].mipmaps;for(let E0=0;E0<i0.length;E0++){let V0=i0[E0];y.format!==Ge?I0!==null?F?f0&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0,0,0,V0.width,V0.height,I0,V0.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0,X0,V0.width,V0.height,0,V0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?f0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0,0,0,V0.width,V0.height,I0,x0,V0.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0,X0,V0.width,V0.height,0,I0,x0,V0.data)}}}else{if(i0=y.mipmaps,F&&o0){i0.length>0&&T0++;let K=K0(v0[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,T0,X0,K.width,K.height)}for(let K=0;K<6;K++)if(r0){F?f0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,v0[K].width,v0[K].height,I0,x0,v0[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,X0,v0[K].width,v0[K].height,0,I0,x0,v0[K].data);for(let E0=0;E0<i0.length;E0++){let ce=i0[E0].image[K].image;F?f0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0+1,0,0,ce.width,ce.height,I0,x0,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0+1,X0,ce.width,ce.height,0,I0,x0,ce.data)}}else{F?f0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,I0,x0,v0[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,X0,I0,x0,v0[K]);for(let E0=0;E0<i0.length;E0++){let V0=i0[E0];F?f0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0+1,0,0,I0,x0,V0.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,E0+1,X0,I0,x0,V0.image[K])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function p0(I,y,H,Z,Q,Y){let P0=r.convert(H.format,H.colorSpace),h0=r.convert(H.type),C0=E(H.internalFormat,P0,h0,H.colorSpace),R0=n.get(y),r0=n.get(H);if(r0.__renderTarget=y,!R0.__hasExternalTextures){let v0=Math.max(1,y.width>>Y),B0=Math.max(1,y.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,C0,v0,B0,y.depth,0,P0,h0,null):t.texImage2D(Q,Y,C0,v0,B0,0,P0,h0,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),n0(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,r0.__webglTexture,0,L0(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,r0.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A0(I,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let Z=y.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=x(y.stencilBuffer,Q),P0=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,h0=L0(y);n0(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,h0,Y,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,h0,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,P0,i.RENDERBUFFER,I)}else{let Z=y.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],P0=r.convert(Y.format,Y.colorSpace),h0=r.convert(Y.type),C0=E(Y.internalFormat,P0,h0,Y.colorSpace),R0=L0(y);H&&n0(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,R0,C0,y.width,y.height):n0(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R0,C0,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,C0,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function m0(I,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);let Q=Z.__webglTexture,Y=L0(y);if(y.depthTexture.format===pi)n0(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Ci)n0(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function G0(I){let y=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=Z}if(I.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?m0(y.__webglFramebuffer[0],I):m0(y.__webglFramebuffer,I)}else if(H){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=i.createRenderbuffer(),A0(y.__webglDepthbuffer[Z],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),A0(y.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function a0(I,y,H){let Z=n.get(I);y!==void 0&&p0(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&G0(I)}function P(I){let y=I.texture,H=n.get(I),Z=n.get(y);I.addEventListener("dispose",L);let Q=I.textures,Y=I.isWebGLCubeRenderTarget===!0,P0=Q.length>1;if(P0||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=y.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let h0=0;h0<6;h0++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[h0]=[];for(let C0=0;C0<y.mipmaps.length;C0++)H.__webglFramebuffer[h0][C0]=i.createFramebuffer()}else H.__webglFramebuffer[h0]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let h0=0;h0<y.mipmaps.length;h0++)H.__webglFramebuffer[h0]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(P0)for(let h0=0,C0=Q.length;h0<C0;h0++){let R0=n.get(Q[h0]);R0.__webglTexture===void 0&&(R0.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&n0(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let h0=0;h0<Q.length;h0++){let C0=Q[h0];H.__webglColorRenderbuffer[h0]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[h0]);let R0=r.convert(C0.format,C0.colorSpace),r0=r.convert(C0.type),v0=E(C0.internalFormat,R0,r0,C0.colorSpace,I.isXRRenderTarget===!0),B0=L0(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,B0,v0,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+h0,i.RENDERBUFFER,H.__webglColorRenderbuffer[h0])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),A0(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),j(i.TEXTURE_CUBE_MAP,y);for(let h0=0;h0<6;h0++)if(y.mipmaps&&y.mipmaps.length>0)for(let C0=0;C0<y.mipmaps.length;C0++)p0(H.__webglFramebuffer[h0][C0],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+h0,C0);else p0(H.__webglFramebuffer[h0],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+h0,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(P0){for(let h0=0,C0=Q.length;h0<C0;h0++){let R0=Q[h0],r0=n.get(R0),v0=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(v0=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(v0,r0.__webglTexture),j(v0,R0),p0(H.__webglFramebuffer,I,R0,i.COLOR_ATTACHMENT0+h0,v0,0),m(R0)&&p(v0)}t.unbindTexture()}else{let h0=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(h0=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(h0,Z.__webglTexture),j(h0,y),y.mipmaps&&y.mipmaps.length>0)for(let C0=0;C0<y.mipmaps.length;C0++)p0(H.__webglFramebuffer[C0],I,y,i.COLOR_ATTACHMENT0,h0,C0);else p0(H.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,h0,0);m(y)&&p(h0),t.unbindTexture()}I.depthBuffer&&G0(I)}function c0(I){let y=I.textures;for(let H=0,Z=y.length;H<Z;H++){let Q=y[H];if(m(Q)){let Y=b(I),P0=n.get(Q).__webglTexture;t.bindTexture(Y,P0),p(Y),t.unbindTexture()}}}let l0=[],d0=[];function e0(I){if(I.samples>0){if(n0(I)===!1){let y=I.textures,H=I.width,Z=I.height,Q=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P0=n.get(I),h0=y.length>1;if(h0)for(let R0=0;R0<y.length;R0++)t.bindFramebuffer(i.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R0,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,P0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R0,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,P0.__webglMultisampledFramebuffer);let C0=I.texture.mipmaps;C0&&C0.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P0.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P0.__webglFramebuffer);for(let R0=0;R0<y.length;R0++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),h0){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,P0.__webglColorRenderbuffer[R0]);let r0=n.get(y[R0]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r0,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,Q,i.NEAREST),c===!0&&(l0.length=0,d0.length=0,l0.push(i.COLOR_ATTACHMENT0+R0),I.depthBuffer&&I.resolveDepthBuffer===!1&&(l0.push(Y),d0.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,d0)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,l0))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),h0)for(let R0=0;R0<y.length;R0++){t.bindFramebuffer(i.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R0,i.RENDERBUFFER,P0.__webglColorRenderbuffer[R0]);let r0=n.get(y[R0]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,P0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R0,i.TEXTURE_2D,r0,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function L0(I){return Math.min(s.maxSamples,I.samples)}function n0(I){let y=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function S0(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Z0(I,y){let H=I.colorSpace,Z=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Mn&&H!==pt&&(j0.getTransfer(H)===se?(Z!==Ge||Q!==dt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function K0(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=a0,this.setupRenderTarget=P,this.updateRenderTargetMipmap=c0,this.updateMultisampleRenderTarget=e0,this.setupDepthRenderbuffer=G0,this.setupFrameBufferTexture=p0,this.useMultisampledRTT=n0}function Op(i,e){function t(n,s=pt){let r,o=j0.getTransfer(s);if(n===dt)return i.UNSIGNED_BYTE;if(n===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ca)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ra)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ea)return i.BYTE;if(n===Aa)return i.SHORT;if(n===wi)return i.UNSIGNED_SHORT;if(n===Or)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===Et)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Ia)return i.ALPHA;if(n===Pa)return i.RGB;if(n===Ge)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===kr)return i.RED_INTEGER;if(n===Da)return i.RG;if(n===Vr)return i.RG_INTEGER;if(n===Hr)return i.RGBA_INTEGER;if(n===ds||n===ps||n===ms||n===gs)if(o===se)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gr||n===Wr||n===Xr||n===qr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Zr||n===Jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yr||n===Zr)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$r||n===Kr||n===jr||n===Qr||n===eo||n===to||n===no||n===io||n===so||n===ro||n===oo||n===ao||n===co||n===lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$r)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kr)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qr)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===uo||n===fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:Bp,fragmentShader:zp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i1=class extends Ht{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new n1,p={},b=t.getContextAttributes(),E=null,x=null,C=[],A=[],L=new U0,D=null,M=new Me;M.viewport=new ie;let S=new Me;S.viewport=new ie;let v=[M,S],R=new Er,w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=C[X];return $===void 0&&($=new yi,C[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=C[X];return $===void 0&&($=new yi,C[X]=$),$.getGripSpace()},this.getHand=function(X){let $=C[X];return $===void 0&&($=new yi,C[X]=$),$.getHandSpace()};function O(X){let $=A.indexOf(X.inputSource);if($===-1)return;let p0=C[$];p0!==void 0&&(p0.update(X.inputSource,X.frame,l||o),p0.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let X=0;X<C.length;X++){let $=A[X];$!==null&&(A[X]=null,C[X].disconnect($))}w=null,N=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(E),f=null,d=null,u=null,s=null,x=null,F0.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let p0=null,A0=null,m0=null;b.depth&&(m0=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,p0=b.stencil?Ci:pi,A0=b.stencil?Ai:hn);let G0={colorFormat:t.RGBA8,depthFormat:m0,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(G0),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Mt(d.textureWidth,d.textureHeight,{format:Ge,type:dt,depthTexture:new ts(d.textureWidth,d.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,p0),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let p0={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,p0),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Mt(f.framebufferWidth,f.framebufferHeight,{format:Ge,type:dt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),F0.setContext(s),F0.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(X){for(let $=0;$<X.removed.length;$++){let p0=X.removed[$],A0=A.indexOf(p0);A0>=0&&(A[A0]=null,C[A0].disconnect(p0))}for(let $=0;$<X.added.length;$++){let p0=X.added[$],A0=A.indexOf(p0);if(A0===-1){for(let G0=0;G0<C.length;G0++)if(G0>=A.length){A.push(p0),A0=G0;break}else if(A[G0]===null){A[G0]=p0,A0=G0;break}if(A0===-1)break}let m0=C[A0];m0&&m0.connect(p0)}}let B=new U,J=new U;function t0(X,$,p0){B.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(p0.matrixWorld);let A0=B.distanceTo(J),m0=$.projectionMatrix.elements,G0=p0.projectionMatrix.elements,a0=m0[14]/(m0[10]-1),P=m0[14]/(m0[10]+1),c0=(m0[9]+1)/m0[5],l0=(m0[9]-1)/m0[5],d0=(m0[8]-1)/m0[0],e0=(G0[8]+1)/G0[0],L0=a0*d0,n0=a0*e0,S0=A0/(-d0+e0),Z0=S0*-d0;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Z0),X.translateZ(S0),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),m0[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let K0=a0+S0,I=P+S0,y=L0-Z0,H=n0+(A0-Z0),Z=c0*P/I*K0,Q=l0*P/I*K0;X.projectionMatrix.makePerspective(y,H,Z,Q,K0,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function _0(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let $=X.near,p0=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(p0=m.depthFar)),R.near=S.near=M.near=$,R.far=S.far=M.far=p0,(w!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),w=R.near,N=R.far),R.layers.mask=X.layers.mask|6,M.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let A0=X.parent,m0=R.cameras;_0(R,A0);for(let G0=0;G0<m0.length;G0++)_0(m0[G0],A0);m0.length===2?t0(R,M,S):R.projectionMatrix.copy(M.projectionMatrix),j(X,R,A0)};function j(X,$,p0){p0===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(p0.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(X){return p[X]};let M0=null;function z0(X,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let p0=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let A0=!1;p0.length!==R.cameras.length&&(R.cameras.length=0,A0=!0);for(let P=0;P<p0.length;P++){let c0=p0[P],l0=null;if(f!==null)l0=f.getViewport(c0);else{let e0=u.getViewSubImage(d,c0);l0=e0.viewport,P===0&&(e.setRenderTargetTextures(x,e0.colorTexture,e0.depthStencilTexture),e.setRenderTarget(x))}let d0=v[P];d0===void 0&&(d0=new Me,d0.layers.enable(P),d0.viewport=new ie,v[P]=d0),d0.matrix.fromArray(c0.transform.matrix),d0.matrix.decompose(d0.position,d0.quaternion,d0.scale),d0.projectionMatrix.fromArray(c0.projectionMatrix),d0.projectionMatrixInverse.copy(d0.projectionMatrix).invert(),d0.viewport.set(l0.x,l0.y,l0.width,l0.height),P===0&&(R.matrix.copy(d0.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),A0===!0&&R.cameras.push(d0)}let m0=s.enabledFeatures;if(m0&&m0.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let P=u.getDepthInformation(p0[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(m0&&m0.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<p0.length;P++){let c0=p0[P].camera;if(c0){let l0=p[c0];l0||(l0=new ns,p[c0]=l0);let d0=u.getCameraImage(c0);l0.sourceTexture=d0}}}}for(let p0=0;p0<C.length;p0++){let A0=A[p0],m0=C[p0];A0!==null&&m0!==void 0&&m0.update(A0,$,l||o)}M0&&M0(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let F0=new Il;F0.setAnimationLoop(z0),this.setAnimationLoop=function(X){M0=X},this.dispose=function(){}}},Bn=new ht,kp=new ae;function Vp(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,za(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),E=b.envMap,x=b.envMapRotation;E&&(m.envMap.value=E,Bn.copy(x),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),m.envMapRotation.value.setFromMatrix4(kp.makeRotationFromEuler(Bn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hp(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){let x=E.program;n.uniformBlockBinding(b,x)}function l(b,E){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let C=E.program;n.updateUBOMapping(b,C);let A=e.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){let E=u();b.__bindingPointIndex=E;let x=i.createBuffer(),C=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],x=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,L=x.length;A<L;A++){let D=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,S=D.length;M<S;M++){let v=D[M];if(f(v,A,M,C)===!0){let R=v.__offset,w=Array.isArray(v.value)?v.value:[v.value],N=0;for(let O=0;O<w.length;O++){let V=w[O],q=_(V);typeof V=="number"||typeof V=="boolean"?(v.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+N,v.__data)):V.isMatrix3?(v.__data[0]=V.elements[0],v.__data[1]=V.elements[1],v.__data[2]=V.elements[2],v.__data[3]=0,v.__data[4]=V.elements[3],v.__data[5]=V.elements[4],v.__data[6]=V.elements[5],v.__data[7]=0,v.__data[8]=V.elements[6],v.__data[9]=V.elements[7],v.__data[10]=V.elements[8],v.__data[11]=0):(V.toArray(v.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,E,x,C){let A=b.value,L=E+"_"+x;if(C[L]===void 0)return typeof A=="number"||typeof A=="boolean"?C[L]=A:C[L]=A.clone(),!0;{let D=C[L];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[L]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(b){let E=b.uniforms,x=0,C=16;for(let L=0,D=E.length;L<D;L++){let M=Array.isArray(E[L])?E[L]:[E[L]];for(let S=0,v=M.length;S<v;S++){let R=M[S],w=Array.isArray(R.value)?R.value:[R.value];for(let N=0,O=w.length;N<O;N++){let V=w[N],q=_(V),B=x%C,J=B%q.boundary,t0=B+J;x+=J,t0!==0&&C-t0<q.storage&&(x+=C-t0),R.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=q.storage}}}let A=x%C;return A>0&&(x+=C-A),b.__size=x,b.__cache={},this}function _(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var So=class{constructor(e={}){let{canvas:t=tl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=me;let A=0,L=0,D=null,M=-1,S=null,v=new ie,R=new ie,w=null,N=new H0(0),O=0,V=t.width,q=t.height,B=1,J=null,t0=null,_0=new ie(0,0,V,q),j=new ie(0,0,V,q),M0=!1,z0=new vi,F0=!1,X=!1,$=new ae,p0=new U,A0=new ie,m0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G0=!1;function a0(){return D===null?B:1}let P=n;function c0(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",f0,!1),t.addEventListener("webglcontextrestored",T0,!1),t.addEventListener("webglcontextcreationerror",i0,!1),P===null){let z="webgl2";if(P=c0(z,T),P===null)throw c0(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let l0,d0,e0,L0,n0,S0,Z0,K0,I,y,H,Z,Q,Y,P0,h0,C0,R0,r0,v0,B0,I0,x0,X0;function F(){l0=new o2(P),l0.init(),I0=new Op(P,l0),d0=new Qd(P,l0,e,I0),e0=new Np(P,l0),d0.reversedDepthBuffer&&d&&e0.buffers.depth.setReversed(!0),L0=new l2(P),n0=new Sp,S0=new Fp(P,l0,e0,n0,d0,I0,L0),Z0=new t2(x),K0=new r2(x),I=new pu(P),x0=new Kd(P,I),y=new a2(P,I,L0,x0),H=new u2(P,y,I,L0),r0=new h2(P,d0,S0),h0=new e2(n0),Z=new Mp(x,Z0,K0,l0,d0,x0,h0),Q=new Vp(x,n0),Y=new Tp,P0=new Ip(l0),R0=new $d(x,Z0,K0,e0,H,f,c),C0=new Dp(x,H,d0),X0=new Hp(P,L0,d0,e0),v0=new jd(P,l0,L0),B0=new c2(P,l0,L0),L0.programs=Z.programs,x.capabilities=d0,x.extensions=l0,x.properties=n0,x.renderLists=Y,x.shadowMap=C0,x.state=e0,x.info=L0}F();let o0=new i1(x,P);this.xr=o0,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=l0.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=l0.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(V,q,!1))},this.getSize=function(T){return T.set(V,q)},this.setSize=function(T,z,G=!0){if(o0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,q=z,t.width=Math.floor(T*B),t.height=Math.floor(z*B),G===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(V*B,q*B).floor()},this.setDrawingBufferSize=function(T,z,G){V=T,q=z,B=G,t.width=Math.floor(T*G),t.height=Math.floor(z*G),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(v)},this.getViewport=function(T){return T.copy(_0)},this.setViewport=function(T,z,G,W){T.isVector4?_0.set(T.x,T.y,T.z,T.w):_0.set(T,z,G,W),e0.viewport(v.copy(_0).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(j)},this.setScissor=function(T,z,G,W){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,z,G,W),e0.scissor(R.copy(j).multiplyScalar(B).round())},this.getScissorTest=function(){return M0},this.setScissorTest=function(T){e0.setScissorTest(M0=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){t0=T},this.getClearColor=function(T){return T.copy(R0.getClearColor())},this.setClearColor=function(){R0.setClearColor(...arguments)},this.getClearAlpha=function(){return R0.getClearAlpha()},this.setClearAlpha=function(){R0.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,G=!0){let W=0;if(T){let k=!1;if(D!==null){let s0=D.texture.format;k=s0===Hr||s0===Vr||s0===kr}if(k){let s0=D.texture.type,y0=s0===dt||s0===hn||s0===wi||s0===Ai||s0===Br||s0===zr,w0=R0.getClearColor(),b0=R0.getClearAlpha(),O0=w0.r,k0=w0.g,D0=w0.b;y0?(g[0]=O0,g[1]=k0,g[2]=D0,g[3]=b0,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=O0,_[1]=k0,_[2]=D0,_[3]=b0,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}z&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",f0,!1),t.removeEventListener("webglcontextrestored",T0,!1),t.removeEventListener("webglcontextcreationerror",i0,!1),R0.dispose(),Y.dispose(),P0.dispose(),n0.dispose(),Z0.dispose(),K0.dispose(),H.dispose(),x0.dispose(),X0.dispose(),Z.dispose(),o0.dispose(),o0.removeEventListener("sessionstart",xt),o0.removeEventListener("sessionend",N1),fn.stop()};function f0(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function T0(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=L0.autoReset,z=C0.enabled,G=C0.autoUpdate,W=C0.needsUpdate,k=C0.type;F(),L0.autoReset=T,C0.enabled=z,C0.autoUpdate=G,C0.needsUpdate=W,C0.type=k}function i0(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let z=T.target;z.removeEventListener("dispose",K),E0(z)}function E0(T){V0(T),n0.remove(T)}function V0(T){let z=n0.get(T).programs;z!==void 0&&(z.forEach(function(G){Z.releaseProgram(G)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,G,W,k,s0){z===null&&(z=m0);let y0=k.isMesh&&k.matrixWorld.determinant()<0,w0=sh(T,z,G,W,k);e0.setMaterial(W,y0);let b0=G.index,O0=1;if(W.wireframe===!0){if(b0=y.getWireframeAttribute(G),b0===void 0)return;O0=2}let k0=G.drawRange,D0=G.attributes.position,$0=k0.start*O0,re=(k0.start+k0.count)*O0;s0!==null&&($0=Math.max($0,s0.start*O0),re=Math.min(re,(s0.start+s0.count)*O0)),b0!==null?($0=Math.max($0,0),re=Math.min(re,b0.count)):D0!=null&&($0=Math.max($0,0),re=Math.min(re,D0.count));let de=re-$0;if(de<0||de===1/0)return;x0.setup(k,W,w0,G,b0);let le,oe=v0;if(b0!==null&&(le=I.get(b0),oe=B0,oe.setIndex(le)),k.isMesh)W.wireframe===!0?(e0.setLineWidth(W.wireframeLinewidth*a0()),oe.setMode(P.LINES)):oe.setMode(P.TRIANGLES);else if(k.isLine){let N0=W.linewidth;N0===void 0&&(N0=1),e0.setLineWidth(N0*a0()),k.isLineSegments?oe.setMode(P.LINES):k.isLineLoop?oe.setMode(P.LINE_LOOP):oe.setMode(P.LINE_STRIP)}else k.isPoints?oe.setMode(P.POINTS):k.isSprite&&oe.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)_i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(l0.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let N0=k._multiDrawStarts,he=k._multiDrawCounts,ee=k._multiDrawCount,Xe=b0?I.get(b0).bytesPerElement:1,$n=n0.get(W).currentProgram.getUniforms();for(let qe=0;qe<ee;qe++)$n.setValue(P,"_gl_DrawID",qe),oe.render(N0[qe]/Xe,he[qe])}else if(k.isInstancedMesh)oe.renderInstances($0,de,k.count);else if(G.isInstancedBufferGeometry){let N0=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,he=Math.min(G.instanceCount,N0);oe.renderInstances($0,de,he)}else oe.render($0,de)};function ce(T,z,G){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=Oe,T.needsUpdate=!0,Rs(T,z,G),T.side=kt,T.needsUpdate=!0,Rs(T,z,G),T.side=Pe):Rs(T,z,G)}this.compile=function(T,z,G=null){G===null&&(G=T),p=P0.get(G),p.init(z),E.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let s0=k.material;if(s0)if(Array.isArray(s0))for(let y0=0;y0<s0.length;y0++){let w0=s0[y0];ce(w0,G,k),W.add(w0)}else ce(s0,G,k),W.add(s0)}),p=E.pop(),W},this.compileAsync=function(T,z,G=null){let W=this.compile(T,z,G);return new Promise(k=>{function s0(){if(W.forEach(function(y0){n0.get(y0).currentProgram.isReady()&&W.delete(y0)}),W.size===0){k(T);return}setTimeout(s0,10)}l0.get("KHR_parallel_shader_compile")!==null?s0():setTimeout(s0,10)})};let te=null;function Lt(T){te&&te(T)}function xt(){fn.stop()}function N1(){fn.start()}let fn=new Il;fn.setAnimationLoop(Lt),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(T){te=T,o0.setAnimationLoop(T),T===null?fn.stop():fn.start()},o0.addEventListener("sessionstart",xt),o0.addEventListener("sessionend",N1),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),o0.enabled===!0&&o0.isPresenting===!0&&(o0.cameraAutoUpdate===!0&&o0.updateCamera(z),z=o0.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,z,D),p=P0.get(T,E.length),p.init(z),E.push(p),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z0.setFromProjectionMatrix($,ct,z.reversedDepth),X=this.localClippingEnabled,F0=h0.init(this.clippingPlanes,X),m=Y.get(T,b.length),m.init(),b.push(m),o0.enabled===!0&&o0.isPresenting===!0){let s0=x.xr.getDepthSensingMesh();s0!==null&&Fo(s0,z,-1/0,x.sortObjects)}Fo(T,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,t0),G0=o0.enabled===!1||o0.isPresenting===!1||o0.hasDepthSensing()===!1,G0&&R0.addToRenderList(m,T),this.info.render.frame++,F0===!0&&h0.beginShadows();let G=p.state.shadowsArray;C0.render(G,T,z),F0===!0&&h0.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let s0=z.cameras;if(k.length>0)for(let y0=0,w0=s0.length;y0<w0;y0++){let b0=s0[y0];O1(W,k,T,b0)}G0&&R0.render(T);for(let y0=0,w0=s0.length;y0<w0;y0++){let b0=s0[y0];F1(m,T,b0,b0.viewport)}}else k.length>0&&O1(W,k,T,z),G0&&R0.render(T),F1(m,T,z);D!==null&&L===0&&(S0.updateMultisampleRenderTarget(D),S0.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,z),x0.resetDefaultState(),M=-1,S=null,E.pop(),E.length>0?(p=E[E.length-1],F0===!0&&h0.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Fo(T,z,G,W){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||z0.intersectsSprite(T)){W&&A0.setFromMatrixPosition(T.matrixWorld).applyMatrix4($);let y0=H.update(T),w0=T.material;w0.visible&&m.push(T,y0,w0,G,A0.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||z0.intersectsObject(T))){let y0=H.update(T),w0=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),A0.copy(T.boundingSphere.center)):(y0.boundingSphere===null&&y0.computeBoundingSphere(),A0.copy(y0.boundingSphere.center)),A0.applyMatrix4(T.matrixWorld).applyMatrix4($)),Array.isArray(w0)){let b0=y0.groups;for(let O0=0,k0=b0.length;O0<k0;O0++){let D0=b0[O0],$0=w0[D0.materialIndex];$0&&$0.visible&&m.push(T,y0,$0,G,A0.z,D0)}}else w0.visible&&m.push(T,y0,w0,G,A0.z,null)}}let s0=T.children;for(let y0=0,w0=s0.length;y0<w0;y0++)Fo(s0[y0],z,G,W)}function F1(T,z,G,W){let k=T.opaque,s0=T.transmissive,y0=T.transparent;p.setupLightsView(G),F0===!0&&h0.setGlobalState(x.clippingPlanes,G),W&&e0.viewport(v.copy(W)),k.length>0&&Cs(k,z,G),s0.length>0&&Cs(s0,z,G),y0.length>0&&Cs(y0,z,G),e0.buffers.depth.setTest(!0),e0.buffers.depth.setMask(!0),e0.buffers.color.setMask(!0),e0.setPolygonOffset(!1)}function O1(T,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Mt(1,1,{generateMipmaps:!0,type:l0.has("EXT_color_buffer_half_float")||l0.has("EXT_color_buffer_float")?Ei:dt,minFilter:wt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:j0.workingColorSpace}));let s0=p.state.transmissionRenderTarget[W.id],y0=W.viewport||v;s0.setSize(y0.z*x.transmissionResolutionScale,y0.w*x.transmissionResolutionScale);let w0=x.getRenderTarget(),b0=x.getActiveCubeFace(),O0=x.getActiveMipmapLevel();x.setRenderTarget(s0),x.getClearColor(N),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),G0&&R0.render(G);let k0=x.toneMapping;x.toneMapping=Kt;let D0=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),F0===!0&&h0.setGlobalState(x.clippingPlanes,W),Cs(T,G,W),S0.updateMultisampleRenderTarget(s0),S0.updateRenderTargetMipmap(s0),l0.has("WEBGL_multisampled_render_to_texture")===!1){let $0=!1;for(let re=0,de=z.length;re<de;re++){let le=z[re],oe=le.object,N0=le.geometry,he=le.material,ee=le.group;if(he.side===Pe&&oe.layers.test(W.layers)){let Xe=he.side;he.side=Oe,he.needsUpdate=!0,B1(oe,G,W,N0,he,ee),he.side=Xe,he.needsUpdate=!0,$0=!0}}$0===!0&&(S0.updateMultisampleRenderTarget(s0),S0.updateRenderTargetMipmap(s0))}x.setRenderTarget(w0,b0,O0),x.setClearColor(N,O),D0!==void 0&&(W.viewport=D0),x.toneMapping=k0}function Cs(T,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let k=0,s0=T.length;k<s0;k++){let y0=T[k],w0=y0.object,b0=y0.geometry,O0=y0.group,k0=y0.material;k0.allowOverride===!0&&W!==null&&(k0=W),w0.layers.test(G.layers)&&B1(w0,z,G,b0,k0,O0)}}function B1(T,z,G,W,k,s0){T.onBeforeRender(x,z,G,W,k,s0),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,z,G,W,T,s0),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=Oe,k.needsUpdate=!0,x.renderBufferDirect(G,z,W,k,T,s0),k.side=kt,k.needsUpdate=!0,x.renderBufferDirect(G,z,W,k,T,s0),k.side=Pe):x.renderBufferDirect(G,z,W,k,T,s0),T.onAfterRender(x,z,G,W,k,s0)}function Rs(T,z,G){z.isScene!==!0&&(z=m0);let W=n0.get(T),k=p.state.lights,s0=p.state.shadowsArray,y0=k.state.version,w0=Z.getParameters(T,k.state,s0,z,G),b0=Z.getProgramCacheKey(w0),O0=W.programs;W.environment=T.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(T.isMeshStandardMaterial?K0:Z0).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,O0===void 0&&(T.addEventListener("dispose",K),O0=new Map,W.programs=O0);let k0=O0.get(b0);if(k0!==void 0){if(W.currentProgram===k0&&W.lightsStateVersion===y0)return k1(T,w0),k0}else w0.uniforms=Z.getUniforms(T),T.onBeforeCompile(w0,x),k0=Z.acquireProgram(w0,b0),O0.set(b0,k0),W.uniforms=w0.uniforms;let D0=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(D0.clippingPlanes=h0.uniform),k1(T,w0),W.needsLights=oh(T),W.lightsStateVersion=y0,W.needsLights&&(D0.ambientLightColor.value=k.state.ambient,D0.lightProbe.value=k.state.probe,D0.directionalLights.value=k.state.directional,D0.directionalLightShadows.value=k.state.directionalShadow,D0.spotLights.value=k.state.spot,D0.spotLightShadows.value=k.state.spotShadow,D0.rectAreaLights.value=k.state.rectArea,D0.ltc_1.value=k.state.rectAreaLTC1,D0.ltc_2.value=k.state.rectAreaLTC2,D0.pointLights.value=k.state.point,D0.pointLightShadows.value=k.state.pointShadow,D0.hemisphereLights.value=k.state.hemi,D0.directionalShadowMap.value=k.state.directionalShadowMap,D0.directionalShadowMatrix.value=k.state.directionalShadowMatrix,D0.spotShadowMap.value=k.state.spotShadowMap,D0.spotLightMatrix.value=k.state.spotLightMatrix,D0.spotLightMap.value=k.state.spotLightMap,D0.pointShadowMap.value=k.state.pointShadowMap,D0.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=k0,W.uniformsList=null,k0}function z1(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Pi.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function k1(T,z){let G=n0.get(T);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function sh(T,z,G,W,k){z.isScene!==!0&&(z=m0),S0.resetTextureUnits();let s0=z.fog,y0=W.isMeshStandardMaterial?z.environment:null,w0=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Mn,b0=(W.isMeshStandardMaterial?K0:Z0).get(W.envMap||y0),O0=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,k0=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),D0=!!G.morphAttributes.position,$0=!!G.morphAttributes.normal,re=!!G.morphAttributes.color,de=Kt;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=x.toneMapping);let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=le!==void 0?le.length:0,N0=n0.get(W),he=p.state.lights;if(F0===!0&&(X===!0||T!==S)){let Ue=T===S&&W.id===M;h0.setState(W,T,Ue)}let ee=!1;W.version===N0.__version?(N0.needsLights&&N0.lightsStateVersion!==he.state.version||N0.outputColorSpace!==w0||k.isBatchedMesh&&N0.batching===!1||!k.isBatchedMesh&&N0.batching===!0||k.isBatchedMesh&&N0.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&N0.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&N0.instancing===!1||!k.isInstancedMesh&&N0.instancing===!0||k.isSkinnedMesh&&N0.skinning===!1||!k.isSkinnedMesh&&N0.skinning===!0||k.isInstancedMesh&&N0.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&N0.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&N0.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&N0.instancingMorph===!1&&k.morphTexture!==null||N0.envMap!==b0||W.fog===!0&&N0.fog!==s0||N0.numClippingPlanes!==void 0&&(N0.numClippingPlanes!==h0.numPlanes||N0.numIntersection!==h0.numIntersection)||N0.vertexAlphas!==O0||N0.vertexTangents!==k0||N0.morphTargets!==D0||N0.morphNormals!==$0||N0.morphColors!==re||N0.toneMapping!==de||N0.morphTargetsCount!==oe)&&(ee=!0):(ee=!0,N0.__version=W.version);let Xe=N0.currentProgram;ee===!0&&(Xe=Rs(W,z,k));let $n=!1,qe=!1,Ui=!1,ue=Xe.getUniforms(),Qe=N0.uniforms;if(e0.useProgram(Xe.program)&&($n=!0,qe=!0,Ui=!0),W.id!==M&&(M=W.id,qe=!0),$n||S!==T){e0.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(P,"projectionMatrix",T.projectionMatrix),ue.setValue(P,"viewMatrix",T.matrixWorldInverse);let ke=ue.map.cameraPosition;ke!==void 0&&ke.setValue(P,p0.setFromMatrixPosition(T.matrixWorld)),d0.logarithmicDepthBuffer&&ue.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,qe=!0,Ui=!0)}if(k.isSkinnedMesh){ue.setOptional(P,k,"bindMatrix"),ue.setOptional(P,k,"bindMatrixInverse");let Ue=k.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ue.setValue(P,"boneTexture",Ue.boneTexture,S0))}k.isBatchedMesh&&(ue.setOptional(P,k,"batchingTexture"),ue.setValue(P,"batchingTexture",k._matricesTexture,S0),ue.setOptional(P,k,"batchingIdTexture"),ue.setValue(P,"batchingIdTexture",k._indirectTexture,S0),ue.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(P,"batchingColorTexture",k._colorsTexture,S0));let et=G.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&r0.update(k,G,Xe),(qe||N0.receiveShadow!==k.receiveShadow)&&(N0.receiveShadow=k.receiveShadow,ue.setValue(P,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qe.envMap.value=b0,Qe.flipEnvMap.value=b0.isCubeTexture&&b0.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),qe&&(ue.setValue(P,"toneMappingExposure",x.toneMappingExposure),N0.needsLights&&rh(Qe,Ui),s0&&W.fog===!0&&Q.refreshFogUniforms(Qe,s0),Q.refreshMaterialUniforms(Qe,W,B,q,p.state.transmissionRenderTarget[T.id]),Pi.upload(P,z1(N0),Qe,S0)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pi.upload(P,z1(N0),Qe,S0),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(P,"center",k.center),ue.setValue(P,"modelViewMatrix",k.modelViewMatrix),ue.setValue(P,"normalMatrix",k.normalMatrix),ue.setValue(P,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ue=W.uniformsGroups;for(let ke=0,Oo=Ue.length;ke<Oo;ke++){let dn=Ue[ke];X0.update(dn,Xe),X0.bind(dn,Xe)}}return Xe}function rh(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function oh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,z,G){let W=n0.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),n0.get(T.texture).__webglTexture=z,n0.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let G=n0.get(T);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let ah=P.createFramebuffer();this.setRenderTarget=function(T,z=0,G=0){D=T,A=z,L=G;let W=!0,k=null,s0=!1,y0=!1;if(T){let b0=n0.get(T);if(b0.__useDefaultFramebuffer!==void 0)e0.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(b0.__webglFramebuffer===void 0)S0.setupRenderTarget(T);else if(b0.__hasExternalTextures)S0.rebindTextures(T,n0.get(T.texture).__webglTexture,n0.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let D0=T.depthTexture;if(b0.__boundDepthTexture!==D0){if(D0!==null&&n0.has(D0)&&(T.width!==D0.image.width||T.height!==D0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S0.setupDepthRenderbuffer(T)}}let O0=T.texture;(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)&&(y0=!0);let k0=n0.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(k0[z])?k=k0[z][G]:k=k0[z],s0=!0):T.samples>0&&S0.useMultisampledRTT(T)===!1?k=n0.get(T).__webglMultisampledFramebuffer:Array.isArray(k0)?k=k0[G]:k=k0,v.copy(T.viewport),R.copy(T.scissor),w=T.scissorTest}else v.copy(_0).multiplyScalar(B).floor(),R.copy(j).multiplyScalar(B).floor(),w=M0;if(G!==0&&(k=ah),e0.bindFramebuffer(P.FRAMEBUFFER,k)&&W&&e0.drawBuffers(T,k),e0.viewport(v),e0.scissor(R),e0.setScissorTest(w),s0){let b0=n0.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,b0.__webglTexture,G)}else if(y0){let b0=z;for(let O0=0;O0<T.textures.length;O0++){let k0=n0.get(T.textures[O0]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+O0,k0.__webglTexture,G,b0)}}else if(T!==null&&G!==0){let b0=n0.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,b0.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(T,z,G,W,k,s0,y0,w0=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let b0=n0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&y0!==void 0&&(b0=b0[y0]),b0){e0.bindFramebuffer(P.FRAMEBUFFER,b0);try{let O0=T.textures[w0],k0=O0.format,D0=O0.type;if(!d0.textureFormatReadable(k0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!d0.textureTypeReadable(D0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-W&&G>=0&&G<=T.height-k&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+w0),P.readPixels(z,G,W,k,I0.convert(k0),I0.convert(D0),s0))}finally{let O0=D!==null?n0.get(D).__webglFramebuffer:null;e0.bindFramebuffer(P.FRAMEBUFFER,O0)}}},this.readRenderTargetPixelsAsync=async function(T,z,G,W,k,s0,y0,w0=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let b0=n0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&y0!==void 0&&(b0=b0[y0]),b0)if(z>=0&&z<=T.width-W&&G>=0&&G<=T.height-k){e0.bindFramebuffer(P.FRAMEBUFFER,b0);let O0=T.textures[w0],k0=O0.format,D0=O0.type;if(!d0.textureFormatReadable(k0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!d0.textureTypeReadable(D0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $0=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$0),P.bufferData(P.PIXEL_PACK_BUFFER,s0.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+w0),P.readPixels(z,G,W,k,I0.convert(k0),I0.convert(D0),0);let re=D!==null?n0.get(D).__webglFramebuffer:null;e0.bindFramebuffer(P.FRAMEBUFFER,re);let de=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nl(P,de,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$0),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,s0),P.deleteBuffer($0),P.deleteSync(de),s0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,G=0){let W=Math.pow(2,-G),k=Math.floor(T.image.width*W),s0=Math.floor(T.image.height*W),y0=z!==null?z.x:0,w0=z!==null?z.y:0;S0.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,y0,w0,k,s0),e0.unbindTexture()};let ch=P.createFramebuffer(),lh=P.createFramebuffer();this.copyTextureToTexture=function(T,z,G=null,W=null,k=0,s0=null){s0===null&&(k!==0?(_i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),s0=k,k=0):s0=0);let y0,w0,b0,O0,k0,D0,$0,re,de,le=T.isCompressedTexture?T.mipmaps[s0]:T.image;if(G!==null)y0=G.max.x-G.min.x,w0=G.max.y-G.min.y,b0=G.isBox3?G.max.z-G.min.z:1,O0=G.min.x,k0=G.min.y,D0=G.isBox3?G.min.z:0;else{let et=Math.pow(2,-k);y0=Math.floor(le.width*et),w0=Math.floor(le.height*et),T.isDataArrayTexture?b0=le.depth:T.isData3DTexture?b0=Math.floor(le.depth*et):b0=1,O0=0,k0=0,D0=0}W!==null?($0=W.x,re=W.y,de=W.z):($0=0,re=0,de=0);let oe=I0.convert(z.format),N0=I0.convert(z.type),he;z.isData3DTexture?(S0.setTexture3D(z,0),he=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(S0.setTexture2DArray(z,0),he=P.TEXTURE_2D_ARRAY):(S0.setTexture2D(z,0),he=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let ee=P.getParameter(P.UNPACK_ROW_LENGTH),Xe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$n=P.getParameter(P.UNPACK_SKIP_PIXELS),qe=P.getParameter(P.UNPACK_SKIP_ROWS),Ui=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,O0),P.pixelStorei(P.UNPACK_SKIP_ROWS,k0),P.pixelStorei(P.UNPACK_SKIP_IMAGES,D0);let ue=T.isDataArrayTexture||T.isData3DTexture,Qe=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let et=n0.get(T),Ue=n0.get(z),ke=n0.get(et.__renderTarget),Oo=n0.get(Ue.__renderTarget);e0.bindFramebuffer(P.READ_FRAMEBUFFER,ke.__webglFramebuffer),e0.bindFramebuffer(P.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let dn=0;dn<b0;dn++)ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n0.get(T).__webglTexture,k,D0+dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n0.get(z).__webglTexture,s0,de+dn)),P.blitFramebuffer(O0,k0,y0,w0,$0,re,y0,w0,P.DEPTH_BUFFER_BIT,P.NEAREST);e0.bindFramebuffer(P.READ_FRAMEBUFFER,null),e0.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||n0.has(T)){let et=n0.get(T),Ue=n0.get(z);e0.bindFramebuffer(P.READ_FRAMEBUFFER,ch),e0.bindFramebuffer(P.DRAW_FRAMEBUFFER,lh);for(let ke=0;ke<b0;ke++)ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,et.__webglTexture,k,D0+ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,et.__webglTexture,k),Qe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.__webglTexture,s0,de+ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ue.__webglTexture,s0),k!==0?P.blitFramebuffer(O0,k0,y0,w0,$0,re,y0,w0,P.COLOR_BUFFER_BIT,P.NEAREST):Qe?P.copyTexSubImage3D(he,s0,$0,re,de+ke,O0,k0,y0,w0):P.copyTexSubImage2D(he,s0,$0,re,O0,k0,y0,w0);e0.bindFramebuffer(P.READ_FRAMEBUFFER,null),e0.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qe?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(he,s0,$0,re,de,y0,w0,b0,oe,N0,le.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(he,s0,$0,re,de,y0,w0,b0,oe,le.data):P.texSubImage3D(he,s0,$0,re,de,y0,w0,b0,oe,N0,le):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,s0,$0,re,y0,w0,oe,N0,le.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,s0,$0,re,le.width,le.height,oe,le.data):P.texSubImage2D(P.TEXTURE_2D,s0,$0,re,y0,w0,oe,N0,le);P.pixelStorei(P.UNPACK_ROW_LENGTH,ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$n),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ui),s0===0&&z.generateMipmaps&&P.generateMipmap(he),e0.unbindTexture()},this.initRenderTarget=function(T){n0.get(T).__webglFramebuffer===void 0&&S0.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?S0.setTextureCube(T,0):T.isData3DTexture?S0.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?S0.setTexture2DArray(T,0):S0.setTexture2D(T,0),e0.unbindTexture()},this.resetState=function(){A=0,L=0,D=null,e0.reset(),x0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=j0._getDrawingBufferColorSpace(e),t.unpackColorSpace=j0._getUnpackColorSpace()}};var Nl={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Vn=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new h1(e)}),this.register(function(e){return new u1(e)}),this.register(function(e){return new m1(e)}),this.register(function(e){return new g1(e)}),this.register(function(e){return new _1(e)}),this.register(function(e){return new x1(e)}),this.register(function(e){return new f1(e)}),this.register(function(e){return new d1(e)}),this.register(function(e){return new p1(e)}),this.register(function(e){return new y1(e)}),this.register(function(e){return new v1(e)}),this.register(function(e){return new M1(e)}),this.register(function(e){return new S1(e)}),this.register(function(e){return new b1(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new l1,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},J0={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},a1="KHR_mesh_quantization",$e={};$e[Ve]=J0.NEAREST;$e[Fr]=J0.NEAREST_MIPMAP_NEAREST;$e[Un]=J0.NEAREST_MIPMAP_LINEAR;$e[Je]=J0.LINEAR;$e[Ti]=J0.LINEAR_MIPMAP_NEAREST;$e[wt]=J0.LINEAR_MIPMAP_LINEAR;$e[vt]=J0.CLAMP_TO_EDGE;$e[fi]=J0.REPEAT;$e[di]=J0.MIRRORED_REPEAT;var Fl={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Gp=new H0,Ol=12,Wp=1179937895,Xp=2,Bl=8,qp=1313821514,Yp=5130562;function ys(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function Zp(i){return new TextEncoder().encode(i).buffer}function Jp(i){return ys(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function $p(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=_s.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function kl(i){return Math.ceil(i/4)*4}function c1(i,e=0){let t=kl(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function zl(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Kp(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var l1=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){let f=c1(d.result),g=new DataView(new ArrayBuffer(Bl));g.setUint32(0,f.byteLength,!0),g.setUint32(4,Yp,!0);let _=c1(Zp(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(Bl));m.setUint32(0,_.byteLength,!0),m.setUint32(4,qp,!0);let p=new ArrayBuffer(Ol),b=new DataView(p);b.setUint32(0,Wp,!0),b.setUint32(4,Xp,!0);let E=Ol+m.byteLength+_.byteLength+g.byteLength+f.byteLength;b.setUint32(8,E,!0);let x=new Blob([p,m,_,g,f],{type:"application/octet-stream"}),C=new FileReader;C.readAsArrayBuffer(x),C.onloadend=function(){t(C.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){let f=d.result;o.buffers[0].uri=f,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new U;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new U;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===me?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof bn&&(e=await this.decompressTextureAsync(e)),t instanceof bn&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=zl();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let f=n(e),g=l.getImageData(0,0,o,a).data;for(let _=2;_<g.length;_+=4)h.data[_]=f(g[_]/256)*256}if(r){l.drawImage(r,0,0,o,a);let f=n(t),g=l.getImageData(0,0,o,a).data;for(let _=1;_<g.length;_+=4)h.data[_]=f(g[_]/256)*256}l.putImageData(h,0,0);let d=(e||t).clone();return d.source=new cn(c),d.colorSpace=pt,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case J0.BYTE:case J0.UNSIGNED_BYTE:a=1;break;case J0.SHORT:case J0.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===J0.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=kl(s*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let g=n;g<n+s;g++){for(let _=0;_<e.itemSize;_++){let m;e.itemSize>4?m=e.array[g*e.itemSize+_]:(_===0?m=e.getX(g):_===1?m=e.getY(g):_===2?m=e.getZ(g):_===3&&(m=e.getW(g)),e.normalized===!0&&(m=_s.normalize(m,e.array))),t===J0.FLOAT?h.setFloat32(u,m,!0):t===J0.INT?h.setInt32(u,m,!0):t===J0.UNSIGNED_INT?h.setUint32(u,m,!0):t===J0.SHORT?h.setInt16(u,m,!0):t===J0.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===J0.BYTE?h.setInt8(u,m):t===J0.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%c!==0&&(u+=c-u%c)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(d.target=r),r===J0.ARRAY_BUFFER&&(d.byteStride=c),this.byteOffset+=l,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=c1(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=J0.FLOAT;else if(e.array.constructor===Int32Array)a=J0.INT;else if(e.array.constructor===Uint32Array)a=J0.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=J0.SHORT;else if(e.array.constructor===Uint16Array)a=J0.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=J0.BYTE;else if(e.array.constructor===Uint8Array)a=J0.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=$p(e,n,s),l;t!==void 0&&(l=e===t.index?J0.ELEMENT_ARRAY_BUFFER:J0.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:s},f=zl();f.width=Math.min(e.width,c.maxTextureSize),f.height=Math.min(e.height,c.maxTextureSize);let g=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,f.height),g.scale(1,-1)),e.data!==void 0){t!==Ge&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=e.data[p+0],m[p+1]=e.data[p+1],m[p+2]=e.data[p+2],m[p+3]=e.data[p+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Kp(f,s).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=xi.getDataURL(f,s);let _=a.images.push(d)-1;return h[u]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:$e[e.magFilter],minFilter:$e[e.minFilter],wrapS:$e[e.wrapS],wrapT:$e[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof bn&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(ys(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===Pe&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=n.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,C=e.material.length;x<C;x++)s.push(e.material[x].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=J0.LINES:e.isLineLoop?a=J0.LINE_LOOP:e.isLine?a=J0.LINE_STRIP:e.isPoints?a=J0.POINTS:a=e.material.wireframe?J0.LINES:J0.TRIANGLES;let c={},l={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let g=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;let C=o.attributes[x];if(x=d[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),t.attributes.has(this.getUID(C))){l[x]=t.attributes.get(this.getUID(C));continue}g=null;let L=C.array;x==="JOINTS_0"&&!(L instanceof Uint16Array)&&!(L instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new pe(new Uint16Array(L),C.itemSize,C.normalized)):(L instanceof Uint32Array||L instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),g=Vn.Utils.toFloat32BufferAttribute(C));let D=this.processAccessor(g||C,o);D!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,C),l[x]=D,t.attributes.set(this.getUID(C),D))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let x=[],C=[],A={};if(e.morphTargetDictionary!==void 0)for(let L in e.morphTargetDictionary)A[e.morphTargetDictionary[L]]=L;for(let L=0;L<e.morphTargetInfluences.length;++L){let D={},M=!1;for(let S in o.morphAttributes){if(S!=="position"&&S!=="normal"){M||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),M=!0);continue}let v=o.morphAttributes[S][L],R=S.toUpperCase(),w=o.attributes[S];if(t.attributes.has(this.getUID(v,!0))){D[R]=t.attributes.get(this.getUID(v,!0));continue}let N=v.clone();if(!o.morphTargetsRelative)for(let O=0,V=v.count;O<V;O++)for(let q=0;q<v.itemSize;q++)q===0&&N.setX(O,v.getX(O)-w.getX(O)),q===1&&N.setY(O,v.getY(O)-w.getY(O)),q===2&&N.setZ(O,v.getZ(O)-w.getZ(O)),q===3&&N.setW(O,v.getW(O)-w.getW(O));D[R]=this.processAccessor(N,o),t.attributes.set(this.getUID(w,!0),D[R])}u.push(D),x.push(e.morphTargetInfluences[L]),e.morphTargetDictionary!==void 0&&C.push(A[L])}c.weights=x,C.length>0&&(c.extras={},c.extras.targetNames=C)}let _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let m=!1;if(_&&o.index===null){let x=[];for(let C=0,A=o.attributes.position.count;C<A;C++)x[C]=C;o.setIndex(x),m=!0}let p=_?e.material:[e.material],b=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,C=b.length;x<C;x++){let A={mode:a,attributes:l};if(this.serializeUserData(o,A),u.length>0&&(A.targets=u),o.index!==null){let D=this.getUID(o.index);(b[x].start!==void 0||b[x].count!==void 0)&&(D+=":"+b[x].start+":"+b[x].count),t.attributes.has(D)?A.indices=t.attributes.get(D):(A.indices=this.processAccessor(o.index,o,b[x].start,b[x].count),t.attributes.set(D,A.indices)),A.indices===null&&delete A.indices}let L=await this.processMaterialAsync(p[b[x].materialIndex]);L!==null&&(A.material=L),h.push(A)}m===!0&&o.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,c)});let E=n.meshes.push(c)-1;return t.meshes.set(r,E),E}detectMeshQuantization(e,t){if(this.extensionsUsed[a1])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];Nl[s]&&Nl[s].includes(n)&&(this.extensionsUsed[a1]=!0,this.extensionsRequired[a1]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:_s.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=Vn.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let h=r[l],u=ne.parseTrackName(h.name),d=ne.findNode(t,u.nodeName),f=Fl[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let g=1,_=h.values.length/h.times.length;f===Fl.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",_/=3):h.getInterpolation()===Vt?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new pe(h.times,g)),output:this.processAccessor(new pe(h.values,_)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(d),path:f}})}let c={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),n.animations.push(c),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new ae;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(e.bindMatrix).toArray(c,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new pe(c,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();ys(a,[0,0,0,1])||(r.rotation=a),ys(c,[0,0,0])||(r.translation=c),ys(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),Jp(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let h=e.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ft;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof ft?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},h1=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},u1=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},f1=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},d1=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},p1=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},m1=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},g1=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},_1=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},x1=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Gp)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},y1=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},v1=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},M1=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},S1=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},b1=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new ae,l=new U,h=new lt,u=new U;for(let f=0;f<s.count;f++)s.getMatrixAt(f,c),c.decompose(l,h,u),l.toArray(r,f*3),h.toArray(o,f*4),u.toArray(a,f*3);let d={TRANSLATION:n.processAccessor(new pe(r,3)),ROTATION:n.processAccessor(new pe(o,4)),SCALE:n.processAccessor(new pe(a,3))};s.instanceColor&&(d._COLOR_0=n.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Vn.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let c=0;c<n;c++)r[c]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-e)<.001)return c;if(i.times[c]<e&&i.times[c+1]>e){s.set(i.times.slice(0,c+1),0),s[c+1]=e,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(o.evaluate(e),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),a=c+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=ne.parseTrackName(o.name),c=ne.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(mi)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[c.uuid]===void 0){u=o.clone();let f=new u.ValueBufferType(l*u.times.length);for(let g=0;g<u.times.length;g++)f[g*l+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=f,n[c.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[c.uuid];for(let f=0;f<u.times.length;f++)u.values[f*l+h]=d.evaluate(u.times[f]);for(let f=0;f<o.times.length;f++){let g=this.insertKeyframe(u,o.times[f]);u.values[g*l+h]=o.values[f]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new pe(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let s=0;s<i.itemSize;s++)e.setComponent(t,s,i.getComponent(t,s));return e}};var vs=new U;function st(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;vs.copy(e),vs[n]=0,vs.normalize();let l=.5*o/(o+a),h=1-vs.angleTo(i)/c;return Math.sign(vs[t])===1?h*l:a/(o+a)+l+l*(1-h)}var To=class i extends St{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new U,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=st(_,l,"z","y",r,n),f[b+1]=1-st(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[b+0]=1-st(_,l,"z","y",r,n),f[b+1]=1-st(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[b+0]=1-st(_,l,"x","z",r,e),f[b+1]=st(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[b+0]=1-st(_,l,"x","z",r,e),f[b+1]=1-st(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[b+0]=1-st(_,l,"x","y",r,e),f[b+1]=1-st(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[b+0]=st(_,l,"x","y",r,e),f[b+1]=1-st(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var T1=i=>Math.max(0,Math.min(1,i)),Hn=i=>T1(i)**2*(3-2*T1(i));var jp=Float64Array.from({length:512},(i,e)=>.5-.5*Math.cos(2*Math.PI*e/511)),Qp=Array.from({length:512/2},(i,e)=>[Math.cos(2*Math.PI*e/512),-Math.sin(2*Math.PI*e/512)]);function e3(i,e){for(let t=1,n=0;t<512;t++){let s=256;for(;n&s;s>>=1)n^=s;if(n^=s,t<n){let r=i[t];i[t]=i[n],i[n]=r}}for(let t=2;t<=512;t*=2)for(let n=0;n<512;n+=t)for(let s=0;s<t/2;s++){let[r,o]=Qp[s*512/t],a=n+s,c=a+t/2,l=r*i[c]-o*e[c],h=o*i[c]+r*e[c];i[c]=i[a]-l,e[c]=e[a]-h,i[a]+=l,e[a]+=h}}function t3(i,e){let t=new Float32Array(Math.ceil(i.length*16e3/e));for(let o=0;o<t.length;o++){let a=Math.floor(o*e/16e3),c=Math.min(i.length,Math.max(a+1,Math.floor((o+1)*e/16e3)));for(let l=a;l<c;l++)t[o]+=i[l]/(c-a)}let n=new Float64Array(512),s=new Float64Array(512),r=[];for(let o=0;o<t.length;o+=16e3*20/1e3){let a=0;s.fill(0);for(let h=0;h<512;h++){let u=o+h-256,d=t[u]||0;a+=d*d,n[h]=jp[h]*(d-.94*(t[u-1]||0))}e3(n,s);let c=[0,0,0,0];for(let h=3;h<232;h++){let u=h*16e3/512;c[u<475?0:u<1300?1:u<3e3?2:3]+=n[h]**2+s[h]**2}let l=c.reduce((h,u)=>h+u,1e-12);r.push([Math.sqrt(a/512),...c.map(h=>h/l)])}return r}function Vl(i,e){let t=Math.round(1e3*i.length/e);if(!Number.isFinite(e)||e<8e3||e>192e3||t<40||t>6e4)throw Error("Choose 0.04 to 60 seconds of audio at 8\u2013192 kHz.");let n=t3(i,e),s=n.map(d=>d[0]).sort((d,f)=>d-f),r=Math.max(2e-4,s[Math.floor(.95*s.length)],s.at(-1)*.28),o=Math.max(15e-5,r*.039,Math.min(r*.17,s[Math.floor(.08*s.length)]*1.8)),a=0,c=n.map(([d,f,g,_,m])=>{let p=T1((d-o)/(r-o)),b=Math.sqrt(p),E=Hn((m-.27)*2.3),x=Hn((f+.37*g-.36)*2.1)*(1-E),C=Math.max(E*.76,Hn((_-.24)*2.25))*(1-x),A=(.13+.87*b)*Hn(b*4)*(1-.7*E-.47*C-.23*x);return a+=(b-a)*(b>a?.2:.085),[A,x*b,C*Math.sqrt(b),a,p]}),l=c.map((d,f)=>d.map((g,_)=>{if(_>=3)return+g.toFixed(4);let m=p=>c[Math.max(0,Math.min(c.length-1,f+p))][_];return+(.16*m(-1)+.45*g+.29*m(1)+.1*m(2)).toFixed(4)})),h=[];for(let d=Math.min(1450,t*.54);d<t-140;d+=3e3+580*Math.sin(d*.0017)){let f=1/0,g=d;for(let _=Math.max(5,Math.round((d-360)/20));_<l.length&&_*20<Math.min(t-140,d+360);_++){let m=l[_][4]+Math.abs(_*20-d)/950;m<f&&(f=m,g=_*20)}h.push(Math.round(g))}let u=[];for(let d=0;d<t;){let f=t-d<80?t-d:60,[g,_,m]=l[Math.min(l.length-1,Math.round((d+f*.4)/20))],p=Math.max(_,m,g)<.089?"D1":m>.19&&m>_?"D4":_>.21?"D3":"D2",b=u.at(-1);b?.id===p&&b.ms+f<=1e4?b.ms+=f:u.push({id:p,ms:f}),d+=f}return{schema:"fraymus/speech-1",duration:t,hop:20,blinks:h,columns:["open","round","wide","emphasis","energy"],rows:l,code:u.map(d=>d.id+":"+d.ms).join(" ")}}function Hl(i,e){let t=Math.max(0,Math.min(i.rows.length-1,e/i.hop)),n=Math.floor(t),[s,r,o,a,c]=i.rows[n].map((d,f)=>d+((i.rows[n+1]?.[f]??d)-d)*(t-n)),l=0;for(let d of i.blinks)l=Math.max(l,Hn((e-d+74)/69)*(1-Hn((e-d-24)/112)));let h=Math.sin(.0047*e),u=Hn((Math.sin(.0025*e)-.7)*4);return{open:s,round:r,wide:o,blink:l,cheek:.06+.47*a+.28*o+.08*r,smile:.055+.16*a+.15*o-.08*r,brow:.08+.26*a+.105*h,squint:.08*a,gaze:.22*u-.09*Math.sin(.0036*e),tilt:.095*Math.sin(.0022*e),nod:.095*h+.24*(a-.32)+.075*l,turn:.09*Math.sin(.00165*e)+.06*u,sway:.055*Math.sin(.002*e),energy:c}}function Gl(i){if(i.numberOfChannels===1)return i.getChannelData(0);let e=new Float32Array(i.length);for(let t=0;t<i.numberOfChannels;t++){let n=i.getChannelData(t);for(let s=0;s<e.length;s++)e[s]+=n[s]/i.numberOfChannels}return e}var wo="A1 A2 A3 A4 B1 B2 B3 B4 C1 C2 C3 C4 D1 D2 D3 D4".split(" "),Ms=["blink","wink","smile","open","round","wide","brow","gaze","nod","tilt","turn","smirk","squint","cheek","frown","wave","stride","sway"],Ct=Object.fromEntries(Ms.map(i=>[i,0])),De=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),n3=[["Neutral",{}],["Half drop",{blink:.48}],["Blink",{blink:1}],["Squint",{squint:.78,smile:.25}],["Lift",{smile:.32,cheek:.25}],["Smile",{smile:.74,cheek:.62}],["Joy",{smile:1,open:.43,cheek:1,squint:.34,brow:.28}],["Smirk",{smirk:.86,smile:.25,tilt:.28}],["Left",{gaze:-1,turn:-.38}],["Right",{gaze:1,turn:.38}],["Brow up",{brow:.96,open:.14}],["Nod",{nod:.94}],["M \xB7 B \xB7 P",{round:.15,smile:-.12}],["Ah",{open:.9}],["Oh",{open:.72,round:.92}],["Ee",{wide:.92,open:.22}]],Eo=()=>Object.fromEntries(n3.map(([i,e],t)=>[wo[t],{label:i,pose:{...Ct,...e}}])),Wl={Idle:"A1:850 C1:360 A1:530 A2:60 A3:90 A2:65 A1:530 B1:620 B2:800 B1:430 C2:420 A1:960",Welcome:"A1:400 C3:350 B2:610 B3:630 B2:390 A2:55 A3:85 A2:55 B2:420 C4:330 B1:540 A1:520",Smile:"A1:360 B1:310 B2:430 B3:730 B2:540 B4:570 A1:500",Talk:"D1:180 D2:140 D4:150 D3:175 D1:140 D2:150 D4:160 A1:230 C4:320 B2:460",Dance:"B1:300 B2:280 B3:380 B4:280 C3:310 B2:320 C4:260 B3:430",Walk:"A1:520 C1:480 B1:480 A1:520 C2:480 B2:520",Wink:"B1:280 B4:420 B2:580 A1:370",Sad:"A1:280 C4:600 A4:520 A1:670",Surprise:"C3:310 D3:470 C3:380 B2:380 A1:390"};function w1(i,e=Eo(),t=256){if(typeof i!="string"||i.length>1e4)throw Error("Use a short list of poses.");let n=i.trim().toUpperCase().split(/(?:\s+|,|->|→)+/).filter(Boolean);if(!n.length||n.length>1024)throw Error("Enter 1 to 1024 cues.");let s=0,r=n.map((o,a)=>{let c=/^([A-D][1-4])(?::([0-9]+))?$/.exec(o);if(!c)throw Error("Cue "+(a+1)+" needs a cell and duration, like B2:400.");let l=c[1],h=Number(c[2]||180),u=wo.indexOf(l);if(h<20||h>1e4)throw Error("Each cue must last 20\u201310,000 ms.");let d={id:l,start:s,ms:h,rect:[u%4*t,Math.floor(u/4)*t,t,t],label:e[l].label};return s+=h,d});if(s>6e4)throw Error("Keep one take under 60 seconds.");return{code:r.map(o=>o.id+":"+o.ms).join(" "),duration:s,frames:r}}function B5(i){let e=["A1:150"];for(let t of i.toLowerCase().slice(0,160).match(/th|sh|ch|ou|oo|ee|[a-z]|[,.!?:; ]/g)||[]){let n=/^[mbpfv]$/.test(t)?"D1:100":/^(o|u|w|ou|oo)$/.test(t)?"D3:142":/^(e|i|y|ee)$/.test(t)?"D4:114":/^[ah]$/.test(t)?"D2:127":t===" "?"A1:72":/[.,!?:;]/.test(t)?"A1:260":"D4:61";n!==e.at(-1)&&e.push(n)}return[...e,"B2:410","A1:280"].join(" ")}var i3=(i,e,t)=>Object.fromEntries(Ms.map(n=>[n,(i[n]||0)*(1-t)+(e[n]||0)*t])),s3=i=>i*i*(3-2*i),r3=Eo();function Xl(i,e){if(i.duration!==e.duration)throw Error("Keep the sound duration at "+e.duration+" ms or detach the voice first.");return i.speech=e,i.code!==e.code&&(i.original=w1(e.code).frames),i}function Ao(i,e,t,n="Custom",s=1,r=!0){let o=e.speech?De(i,0,e.duration-.001):(i%e.duration+e.duration)%e.duration,a=e.frames.findIndex(_=>o<_.start+_.ms);a<0&&(a=0);let c=e.frames[a],l=e.frames[(a+e.frames.length-1)%e.frames.length],h=r?s3(De((o-c.start)/Math.min(c.ms*.65,255))):1,u=i3(t[l.id].pose,t[c.id].pose,h),d=o/e.duration,f=d*Math.PI*2,g=Math.sin;if(e.speech){let{energy:_,...m}=Hl(e.speech,o),p=e.original?.find(b=>o<b.start+b.ms)?.id||c.id;if(c.id===p)for(let b of Ms)u[b]=(m[b]||0)+t[c.id].pose[b]-r3[c.id].pose[b];else for(let b of Ms)u[b]=c.id.startsWith("D")&&["open","round","wide"].includes(b)?t[c.id].pose[b]:(m[b]||0)+t[c.id].pose[b];n==="Welcome"&&(u.wave=.5-.5*Math.cos(f)),n==="Walk"&&(u.stride=g(f*3),u.sway=.24*g(f*3)),n==="Dance"&&(u.sway=g(f*2),u.stride=.54*g(f*4),u.wave=.64+.35*g(f*3)),n==="Smile"&&(u.smile+=.32,u.cheek+=.18),n==="Sad"&&(u.frown=.54,u.smile=0,u.brow=-.25),n==="Wink"&&(u.wink=De(1-Math.abs(d-.38)*8)),n==="Surprise"&&(u.brow+=.46)}else n!=="Custom"&&(u.tilt+=.09*g(f),u.turn+=.105*g(f*2),u.nod+=.105*g(f*2+.6),n==="Welcome"&&(u.wave=.5-.5*Math.cos(f)),n==="Walk"&&(u.stride=g(f*3),u.sway=.24*g(f*3)),n==="Dance"&&(u.sway=g(f*2),u.stride=.54*g(f*4),u.wave=.64+.35*g(f*3),u.tilt+=.39*g(f*2+.72)),n==="Wink"&&(u.wink=De(1-Math.abs(d-.38)*8)*1.5),n==="Sad"&&(u.frown=.93,u.smile=0,u.brow=-.4,u.tilt=.4),n==="Surprise"&&(u.brow=Math.max(u.brow,.8),u.round=.52),n==="Talk"&&(u.brow=.26*g(f*3),u.smile+=.18,u.turn+=.21*g(f),u.blink=Math.max(u.blink,De(1-Math.abs(o-1540)/93))));for(let _ of Ms)u[_]=De(u[_]*s,-1,1);return{pose:u,index:a,phase:f}}function z5(i){let e=i.toLowerCase();return[[/dance|groove|party|music/,"Dance"],[/walk|stride|march/,"Walk"],[/wink|flirt|😉/,"Wink"],[/sorry|cry|sad|hurt|lonely/,"Sad"],[/shock|wow|amaze|surpris/,"Surprise"],[/grin|smile|laugh|happy|joy|😊/,"Smile"],[/talk|say|speak/,"Talk"],[/\bhello|\bhi\b|wave|welcome/,"Welcome"]].find(([n])=>n.test(e))?.[1]||"Idle"}var Wn=(...i)=>new U(...i),{sin:fe,cos:Be,sqrt:Gn,exp:C1,PI:ze,abs:It}=Math,bs=ze*2,Ce=i=>i*i,Ke=(i,e)=>C1(-i*i-e*e);function ve(i,e=.54,t=.015){return new An({color:i,roughness:e,metalness:t})}function ql(i,e,t,n=0,s=0,r=0){return i.add(e),e.name=t,e.position.set(n,s,r),e}function Rt(i,e,...t){return ql(i,new nt,e,...t)}function Di(i,e,t,n,...s){return ql(i,new Ae(t,n),e,...s)}function ye(i,e,t,n,s,r=24){let o=Di(i,e,new as(1,r,Math.max(10,r*2/3|0)),t,...n);return o.scale.set(...s),o}function jt(i,e,t,n,s,r=.06){return Di(i,e,new To(...s,3,r),t,...n)}function Ss(i,e,t,n,s,r,o=r){let a=Wn(...n),c=Wn(...s),l=Di(i,e,new Tn(o,r,a.distanceTo(c),20),t,...a.clone().lerp(c,.5));return l.quaternion.setFromUnitVectors(Wn(0,1,0),c.sub(a).normalize()),l}function E1(i,e,t,n,s,r,o=!0){let a=Di(i,e,new En(s,r,9,64),t,...n);return o&&(a.rotation.x=ze/2),a}function A1(i,e,t,n,s){return Di(i,e,new cs(new Si(n.map(r=>Wn(...r))),20,s,8),t)}function Co(i,e){return new H0(i).multiplyScalar(e)}function We(i,e,t,n,s,r,o=[],a=!0,c=null){let l=new Ee,h=[],u=[],d=[],f=o.map(()=>[]);for(let _=0;_<=s;_++)for(let m=0;m<=n;m++){let p=m/n,b=_/s,E=r(p,b,Ct);if(d.push(...E),u.push(...c?c(p,b):[p,b]),o.forEach((x,C)=>{let A=r(p,b,{...Ct,[x]:1});f[C].push(A[0]-E[0],A[1]-E[1],A[2]-E[2])}),m<n&&_<s){let x=m+_*(n+1);h.push(x,x+1,x+n+1,x+1,x+n+2,x+n+1)}}l.setIndex(h),l.setAttribute("position",new Q0(d,3)),l.setAttribute("uv",new Q0(u,2)),o.length&&(l.morphTargetsRelative=!0,l.morphAttributes.position=f.map((_,m)=>{let p=new Q0(_,3);return p.name=o[m],p})),l.computeVertexNormals(),a&&(t.side=Pe);let g=Di(i,e,l,t);return o.length&&(g.frustumCulled=!1),g}function o3(i,e=17){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),s=n.createRadialGradient(252,220,30,256,256,292);["#fffefd","#f9f4ed","#ceb8b2","#9f7970"].forEach((c,l)=>s.addColorStop([0,.59,.85,1][l],c)),n.fillStyle=s,n.fillRect(0,0,512,512);function r(c,l,h,u){n.fillStyle=u,n.beginPath(),n.arc(c,l,h,0,bs),n.fill()}r(256,252,155,"#1c1013"),r(256,252,143,i);for(let c=0;c<760;c++){e=e*16807%2147483647;let l=e/2147483647,h=c*2.4;n.strokeStyle=c%2?"#1b0a0150":"#ffcd7738",n.lineWidth=l*2,n.beginPath(),n.moveTo(256+Be(h)*(61+45*l),252+fe(h)*(61+45*l)),n.lineTo(256+Be(h+.034)*140,252+fe(h+.034)*140),n.stroke()}r(256,252,87,"#100e14");let o=n.createLinearGradient(0,63,0,375);o.addColorStop(0,"#0e0309b0"),o.addColorStop(1,"#17091000"),n.fillStyle=o,n.fillRect(0,0,512,512),r(210,188,31,"#fffdf9"),r(304,281,12,"#fff8e0"),r(172,209,7,"#ffffffbd");let a=new Wt(t);return a.colorSpace=me,a.anisotropy=4,a}var Ro={mira:{name:"Mira",kind:"sculpt",skin:"#ad6848",hair:"#241a20",iris:"#864b27",hat:"knit",cap:"#343443",coat:"#157b75",eyes:1,face:1,scale:1,beard:!1,earrings:!0},pi:{name:"Pi",kind:"sculpt",skin:"#975031",hair:"#342725",iris:"#744320",hat:"fedora",cap:"#3a343b",coat:"#b5532b",eyes:.91,face:.96,scale:.97,beard:!0,earrings:!1},sol:{name:"Sol",kind:"emoji",skin:"#ffad21",hair:"#49200f",iris:"#593622",hat:"none",cap:"#494057",coat:"#604bb3",eyes:1.09,face:1,scale:1,beard:!1,earrings:!1},nova:{name:"Nova",kind:"sculpt",skin:"#df966f",hair:"#5b2834",iris:"#256963",hat:"curls",cap:"#743753",coat:"#7859c8",eyes:1.04,face:1.032,scale:.98,beard:!1,earrings:!0}};function Yl(i,e){let t=new nt;t.name="Fraymus";let n=Rt(t,"Spine",0,.72,0),s=Rt(n,"Head",0,.76,0),r=ve(i.skin,.65),o=ve(Co(i.skin,.62)),a=ve(Co(i.skin,.84)),c=ve(i.hair,.67),l=ve("#efb767",.29,.6),h=ve("#21151b"),u=ve("#181d2a"),d=ve("#fff6e8"),f=ve(i.cap,.89),g=ve(i.coat,.74),_=i.kind==="emoji",m=[],p=[],b=(j,M0)=>(m.push(j),p.push(M0),j),E=i.eyes*(_?.225:.198),x=E*(_?1.21:.72),C=_?.31:.294,A=_?.095:.035,L=.769,D=_?.8:.969;function M(j){return _?1:1-.105*De(-j*1.75)}function S(j){return(_?.806:.785)*M(j)*Gn(Math.max(1e-4,1-Ce(j/D)))}function v(j,M0){let z0=S(M0),F0=L*Gn(Math.max(3e-4,1-Ce(M0/D)-Ce(j/((_?.806:.785)*M(M0)))));return _?F0:F0+.077*Ke(j/.12,(M0+.08)/.27)+.117*Ke(j/.132,(M0+.184)/.112)+.044*Ke((It(j)-.34)/.195,(M0+.172)/.16)-.038*Ke((It(j)-C)/.16,(M0-.055)/.122)+.049*Ke(j/.32,(M0+.41)/.134)+.05*Ke(j/.23,(M0+.705)/.161)}if(i.kind==="portrait")a3(s,e);else{let p0=function(a0,P,c0){let l0=2*a0-1,d0=1-l0*l0,e0=Math.pow(Math.max(1e-5,d0),.71),L0=l0*((_?.266:.222)+.065*c0.smile-.12*c0.round+.061*c0.wide),n0=(_?-.24:-.427)+(.038+c0.smile*.089-c0.frown*.105)*l0*l0+c0.smirk*.056*l0-.023*c0.open,S0=n0-(.008+.138*c0.open+.029*c0.smile+.017*c0.wide)*e0,Z0=n0+(.007+.022*c0.open+.021*c0.wide)*e0;return[L0,S0+(Z0-S0)*P,e0]},j=We(s,"Face",r,100,86,(a0,P,c0)=>{let l0=(a0-.5)*bs,d0=D*fe((P-.5)*ze),e0=S(d0)*fe(l0),L0=Math.max(0,Be(l0)),n0=Be(l0)>0?v(e0,d0):L*Be(l0)*Be((P-.5)*ze),S0=Ke((It(e0)-.34)/.19,(d0+.22)/.16)*L0*(_?.08:1);return[e0,d0+c0.cheek*S0*.034-c0.open*.052*Ke(e0/.52,(d0+.8)/.21)*L0,n0+S0*(.048*c0.cheek+.017*c0.smile)]},["cheek","smile","open"],!1),M0=[],z0=j.geometry.attributes.position;for(let a0=0;a0<z0.count;a0++){let P=It(z0.getX(a0)),c0=z0.getY(a0),l0=z0.getZ(a0),d0=Ke((P-.417)/.15,(c0+.178)/.104)*De(l0*3);M0.push(1,1-.32*d0,1-.28*d0)}j.geometry.setAttribute("color",new Q0(M0,3)),r.vertexColors=!0;let F0=ve(i.skin,.64);for(let a0 of[-1,1]){let l0=function(e0,L0,n0){let S0=2*e0-1;S0+=n0.gaze*.272*(1-S0*S0);let Z0=Math.pow(Math.max(0,1-S0*S0),_?.51:.72),K0=De(n0.blink+(a0<0?n0.wink:0)),I=x*Z0*(1-.53*n0.squint),y=-x*Z0*(_?.92:.72)*(1-.37*n0.squint),H=a0*C+S0*E,Z=A+(I*L0+y*(1-L0))*(1-K0)+.012*S0*a0-.23*K0*x*Z0,Q=v(H,Z)+(_?.031:.022)+.063*Z0*(1-Ce(L0*2-1))*(1-K0);return[H,Z,Q]};if(!_){ye(s,"Ear",F0,[a0*.731,-.122,0],[.133,.205,.113]),ye(s,"Concha",o,[a0*.766,-.12,.077],[.076,.129,.04]),ye(s,"Ear ridge",F0,[a0*.746,-.149,.111],[.049,.069,.033]),i.earrings&&(E1(s,"Gold hoop",l,[a0*.79,-.365,.064],.095,.017,!1),ye(s,"Stud",l,[a0*.79,-.276,.084],[.03,.03,.025]));let e0=a0*.082,L0=-.233;ye(s,"Nostril",ve(Co(i.skin,.23)),[e0,L0,v(e0,L0)+.003],[.034,.013,.009]).rotation.z=a0*.13}let P=a0<0?"L":"R",c0=["blink","squint","gaze",...a0<0?["wink"]:[]],d0=new xe({map:o3(i.iris)});if(We(s,"Eye_"+P,d0,40,14,l0,c0,!0,(e0,L0)=>[e0,.5+(L0-.5)*(_?.99:.668)*Math.pow(Math.max(0,1-Ce(e0*2-1)),.55)]),We(s,"Lash_"+P,h,44,5,(e0,L0,n0)=>{let[S0,Z0,K0]=l0(e0,1,n0),I=Math.pow(Math.max(.001,fe(ze*e0)),.45);return[S0,Z0+(.028*L0-.008)*I,K0+.004+.006*fe(L0*ze)]},c0),!_&&!i.beard)for(let e0=0;e0<3;e0++)We(s,"Lash_tip",h,4,3,(L0,n0,S0)=>{let[Z0,K0,I]=l0(a0===1?.89+e0*.042:.11-e0*.042,1,S0);return[Z0+a0*(n0*.048+(L0-.5)*.022*(1-n0)),K0+n0*(.057-e0*.009),I+n0*.018]},c0);We(s,"Brow_"+P,c,35,9,(e0,L0,n0)=>{let S0=a0*(C+(e0-.5)*E*1.86),Z0=A+x+(.093+.052*fe(ze*(e0-.07))-.026*e0)+(L0-.5)*(.069-.043*e0)*Math.pow(fe(ze*e0),.28)+.079*n0.brow+.038*n0.smirk*a0;return[S0,Z0,v(S0,Z0)+.02+.012*fe(L0*ze)]},["brow","smirk"])}let X=ve(_?"#51201e":i.beard?"#6e392e":"#9b443d",.44),$=["smile","smirk","open","round","wide","frown"],A0=a0=>new xe({color:a0}),m0=A0("#36101b"),G0=A0("#ce605e");for(let[a0,P,c0,l0,d0]of[["Mouth",m0,0,1,.027],["Teeth",A0("#fff0dc"),.66,.96,.041],["Tongue",G0,.05,.27,.04]])We(s,a0,P,40,8,(e0,L0,n0)=>{let S0=a0==="Teeth",Z0=a0==="Tongue",K0=c0+L0*(l0-c0);S0&&(K0=1-(1-K0)*De(n0.open+n0.wide+.25*n0.smile)),Z0&&(K0=K0*De(n0.open*1.45));let[I,y,H]=p0(e0,K0,n0);return[I,y,v(I,y)+d0+.008*H]},$);for(let a0 of[0,1])We(s,a0?"Upper_lip":"Lower_lip",X,48,8,(P,c0,l0)=>{let[d0,e0,L0]=p0(P,a0,l0);return e0+=(a0?1:-1)*(c0-.1)*L0*(_?.015:a0?.043+.012*fe(ze*P*3)**2:.065),[d0,e0,v(d0,e0)+.046+.024*fe(ze*c0)*L0]},$);if(i.beard&&!_)for(let a0 of[-1,1]){A1(s,"Moustache",c,[[a0*.002,-.329,.791],[a0*.11,-.321,.773],[a0*.212,-.346,.733],[a0*.287,-.401,.684]],.031);for(let P=0;P<17;P++){let c0=a0*P*.014,l0=-.805+.086*Ce(c0/.24),d0=.151-.051*Ce(c0/.25);A1(s,"Salt and pepper",P%4?c:ve("#bfb1a4"),[[c0,l0,v(c0,l0)+.008],[c0*.96,l0-d0*.58,v(c0,l0)-.05],[c0*.84,l0-d0,v(c0,l0)-.161]],.014)}}if(!_&&i.hat!=="none"){ye(s,"Hair",c,[0,.15,-.202],[.829,.847,.677]);for(let a0 of[-1,1])for(let P=0;P<5;P++){let c0=P*.31;ye(s,"Curl",c,[a0*(.68-.12*c0),-.18-.13*P,-.386],[.167,.222,.185],18)}}if(i.hat==="knit"){let a0=function(P,c0,l0,d0,e0){We(s,P,f,384,19,(L0,n0)=>{let S0=bs*L0,Z0=d0(n0)+.006*Be(e0*S0)*fe(ze*n0)**.35;return[fe(S0)*Z0,c0+(l0-c0)*n0+.035*Be(S0)*(1-n0),-Be(S0)*Z0*.96-.055]},[],!0)};a0("Knit crown",.515,1.17,P=>.863*Math.pow(Math.max(0,1-Math.pow(P,1.68)),.53),64),a0("Folded rib cuff",.385,.739,P=>.81+.104*Math.pow(fe(ze*P),.42)-.046*P,96);for(let[P,c0]of[[.833,.414],[.827,.706]]){let l0=E1(s,"Cuff seam",f,[0,c0,-.056],P,.024);l0.scale.y=.96,l0.rotation.x+=.04}ye(s,"Crown gather",f,[0,1.152,-.055],[.084,.035,.081])}else if(i.hat==="fedora"){let a0=Rt(s,"Fedora",0,.46,-.033);a0.rotation.z=-.048,We(a0,"Felt",f,80,24,(P,c0)=>{let l0=bs*P,d0=.87-.173*c0-.081*c0*c0;return[d0*fe(l0),c0*.635+.091*Ce(fe(l0))*c0,-Be(l0)*d0*.96]},[],!0),ye(a0,"Crown top",f,[0,.632,0],[.66,.11,.635]),We(a0,"Sweep",f,86,8,(P,c0)=>{let l0=bs*P,d0=.74+.44*c0;return[d0*fe(l0),.08*Ce(fe(l0))*c0+.054*fe(ze*c0),d0*Be(l0)*.93]},[],!0),E1(a0,"Bound edge",f,[0,.041,0],1.175,.025).scale.y=.93,Ss(a0,"Ribbon",h,[0,.06,0],[0,.206,0],.869,.833).scale.z=.963}else if(i.hat==="curls")for(let a0=0;a0<56;a0++){let P=a0*2.4,c0=.17+.62*Gn(a0/56);ye(s,"Curl",c,[fe(P)*c0,.52+.42*Gn(1-Ce(c0/.82))+.066*Be(3*P),Be(P)*c0-.08],[.199,.194,.21],16)}}let R=Rt(n,"Outfit"),w=ve("#e9e2d2"),N=ve("#243045"),O=ve(Co(i.coat,.63)),V=ve("#f99043"),q=ve(i.skin,.64);Ss(R,"Neck",q,[0,.06,0],[0,.43,0],.199),ye(R,"Hood",O,[0,.237,-.128],[.467,.253,.35]),jt(R,"Puffer",g,[0,-.087,0],[.807,.775,.529],.222),jt(R,"Hem",O,[0,-.431,0],[.727,.118,.46],.055),jt(R,"Zipper",l,[0,-.107,.268],[.019,.633,.02],.008),ye(R,"Collar",O,[0,.203,0],[.346,.113,.316]),jt(R,"Zip tab",l,[0,.12,.303],[.044,.083,.019],.008);for(let j of[-1,1]){A1(R,"Hood cord",w,[[j*.167,.191,.274],[j*.133,.083,.294],[j*.147,-.011,.311]],.012),Ss(R,"Aglet",l,[j*.147,-.011,.311],[j*.147,-.054,.311],.016);let M0=jt(R,"Pocket",O,[j*.237,-.253,.255],[.028,.156,.024],.01);M0.rotation.z=j*.6}ye(R,"Badge",V,[.258,.057,.265],[.061,.06,.019]);for(let j of[-1,1]){let M0=j<0?"L":"R",z0=Rt(R,"Shoulder_"+M0,j*.39,.084,0),F0=Rt(z0,"Elbow_"+M0,0,-.327,0);ye(z0,"Sleeve",g,[0,-.124,0],[.145,.25,.186]),ye(F0,"Sleeve",g,[0,-.049,0],[.139,.219,.157]),Ss(F0,"Cuff",O,[0,-.182,0],[0,-.266,0],.134,.112);let X=Rt(F0,"Hand_"+M0,0,-.321,0);ye(X,"Palm",q,[0,0,0],[.096,.105,.095]);for(let m0=-1.5;m0<=1.5;m0++)ye(X,"Finger",q,[m0*.037,-.078+.011*It(m0),.012],[.025,.069-.009*It(m0),.048],14);ye(X,"Thumb",q,[-j*.078,-.015,.047],[.04,.074,.048],16).rotation.z=-j*.34;let $=Rt(R,"Hip_"+M0,j*.195,-.425,0),p0=Rt($,"Knee_"+M0,0,-.31,0);ye($,"Trouser",N,[0,-.126,0],[.165,.241,.199]),ye(p0,"Trouser",N,[0,-.07,-.002],[.154,.212,.179]),Ss(p0,"Ankle",u,[0,-.173,0],[0,-.233,0],.145);let A0=Rt(p0,"Trainer_"+M0,0,-.275,.05);jt(A0,"Sneaker",w,[0,0,.052],[.349,.222,.526],.103),jt(A0,"Sole",d,[0,-.096,.049],[.366,.081,.55],.039),jt(A0,"Heel",g,[0,.038,-.148],[.33,.113,.087],.039);for(let m0=0;m0<3;m0++)jt(A0,"Lace",O,[0,.102,.033+m0*.055],[.155,.023,.022],.009);b(z0,(m0,G0)=>{let a0=j>0?m0.wave:0;z0.rotation.set(-.13+j*m0.stride*.51-a0*.27,0,j*(.204+.16*It(m0.sway)+a0*1.62)),F0.rotation.set(-.21-a0*.12,0,j*(.04+a0*(.99+.34*fe(G0*6)))),X.rotation.z=a0*.27*Be(G0*6),$.rotation.x=-j*m0.stride*.54,p0.rotation.x=Math.max(0,m0.stride*j)*.55,A0.rotation.x=-$.rotation.x-p0.rotation.x}),m.push(F0,X,$,p0,A0)}let B=[];t.traverse(j=>{j.morphTargetInfluences?.length&&B.push(j)});function J(j,M0=0){for(let z0 of p)z0(j,M0);n.rotation.set(0,j.sway*.22,j.sway*.106),n.position.y=.72+.008*fe(M0*2)+.026*Ce(j.stride),s.rotation.set(j.nod*.17+j.open*.035,j.turn*.49+j.gaze*.058,-j.tilt*.26-j.smirk*.036);for(let z0 of B)for(let[F0,X]of Object.entries(z0.morphTargetDictionary))z0.morphTargetInfluences[X]=j[F0]||0}function t0(j){R.visible=j;let M0=j?.57*i.scale:i.scale;s.scale.set(M0*i.face,M0,M0),s.position.y=j?.709:.76,t.position.y=j?0:-1.48}function _0(){let j=new Set;t.traverse(M0=>{M0.geometry?.dispose(),M0.material&&!j.has(M0.material)&&(M0.material.map?.dispose(),M0.material.dispose(),j.add(M0.material))})}return t0(!1),J(Ct),{root:t,head:s,body:R,pivot:n,links:[s,n,...m],morphs:B,pose:J,frame:t0,release:_0}}function a3(i,e){let{frame:t,eyes:n,chin:s,mouth:r}=e,o=t.width,a=t.getContext("2d").getImageData(0,0,o,o).data,c=[],l=o,h=0;for(let M=0;M<o;M++){let S=o,v=0;for(let R=0;R<o;R++)a[4*(M*o+R)+3]>130&&(S=Math.min(S,R),v=R);v-S>6&&(l=Math.min(l,M),h=M,c[M]=[(S+1)/o,(v-1)/o])}if(h-l<40)throw Error("The portrait has no usable silhouette.");let u=(h-l)/o,d=2.01/u,f=.5*(h+l)/o,g=.5*(n[0][1]+n[1][1]),_=(n[0][0]+n[1][0])*.5,m=n[1][0]-n[0][0],p=r?.[1]||g+(s-g)*.57,b=r?.[0]||_;function E(M){let S=De(Math.round(M*o),l,h),v=0,R=0,w=0;for(let N=S-3;N<=S+3;N++)c[N]&&(v+=c[N][0],R+=c[N][1],w++);return w?[v/w,R/w]:[.25,.75]}let x=new Wt(t);x.colorSpace=me,x.anisotropy=4;let C=new xe({map:x,alphaTest:.23}),A=["blink","wink","smile","brow","round","wide","gaze","open","cheek","smirk","squint","frown"];function L(M,S,v,R){let[w,N]=E(S),O=(M-w)/(N-w),V=(M-_)/m,q=(S-g)/m,B=M<_?n[0]:n[1],J=(M-B[0])/m,t0=(S-B[1])/m,_0=C1(-Math.pow(J/.283,4)-Math.pow(t0/.23,4)),j=R.blink+R.squint*.45+(M<_?R.wink:0),M0=De((.423-It(J))/.116)*De((.316-It(t0))/.124),z0=M+R.gaze*.058*m*_0,F0=S+j*m*(.036-t0)*.998*M0;F0-=R.brow*.073*m*Ke(J/.31,(t0+.301)/.09);let X=(M-b)/m,$=(S-p)/m,p0=C1(-Math.pow(X/.51,6)-Ce($/.29)),A0=R.smile-R.frown,m0=.144*R.open+.008*R.smile+.018*R.wide;z0+=m*(.115*R.smile+.165*R.wide-.385*R.round)*X*p0,F0+=m*(m0*(v>0?1:-.11)*De(1-Ce(X/.44))-.49*Ce(X)*A0-R.smirk*X*.128)*p0;let G0=Ke((It(V)-.59)/.27,(q-.38)/.258);F0-=m*G0*.044*R.cheek;let a0=.68*Gn(Math.max(0,1-Ce(2*O-1)))*Gn(Math.max(.001,1-Ce((S-f)/u*2)))+.168*Ke(V/.201,(q-.417)/.212)+.086*Ke(V/.128,(q-.159)/.396)+(.047+.037*R.cheek)*G0-.047*_0+.064*p0;return[(z0-.5)*d,(f-F0)*d,a0]}for(let[M,S]of n.entries())We(i,"Portrait_lid_"+M,new xe({color:"#3f1c1a"}),38,3,(v,R,w)=>{let N=v*2-1,O=1-N*N,V=w.blink+(M===0?w.wink:0),q=S[0]+N*m*.281,B=S[1]+m*.036,J=L(q,B,-1,Ct);return J[1]+=m*d*(.031*N*N+(R-.5)*.026*O)*V,J[2]+=.019,J},M===0?["blink","wink"]:["blink"]);let D=M=>p+.029*m*Math.cos((M-b)/m*6);for(let M of[-1,1]){let S=function(v,R){let w=M<0?l/o+(p-l/o)*R:p+(h/o-p)*R,[N,O]=E(w),V=N+(O-N)*v;return w+=(D(V)-p)*(M<0?R:1-R)**9,[V,w]};We(i,M<0?"Portrait_top":"Portrait_jaw",C,108,M<0?104:46,(v,R,w)=>L(...S(v,R),M,w),A,!0,(v,R)=>{let[w,N]=S(v,R);return[w,1-N]})}for(let[M,S,v,R]of[["Cavity","#340f1c",0,1],["Teeth","#fff1df",.01,.32],["Tongue","#bf5d69",.79,.98]])We(i,M,new xe({color:S}),42,3,(w,N,O)=>{let V=b+m*(w-.5)*.88,q=D(V),B=L(V,q,-1,O),J=L(V,q,1,O);return[B[0],B[1]+(J[1]-B[1])*(v+N*(R-v)),B[2]-(M==="Cavity"?.006:.003)]},A);We(i,"Occiput",ve("#30262a",.83),56,86,(M,S)=>{let v=l/o+u*S,[R,w]=E(v),N=ze*M;return[((w+R)/2-.5+(w-R)*.5*Be(N))*d,(f-v)*d,-.68*fe(N)*Gn(Math.max(0,1-Ce(2*S-1)))]})}var Zl=[[[[2,7,16,4,-1],[2,9,16,2,2]],[[8,4,3,14,-1],[8,11,3,7,2]],[[13,6,1,6,-1],[13,9,1,3,2]],[[4,2,12,8,-1],[8,2,4,8,3]],[[6,3,1,9,-1],[6,6,1,3,3]],[[3,7,14,9,-1],[3,10,14,3,3]],[[4,7,4,4,-1],[4,9,4,2,2]],[[9,4,2,16,-1],[9,12,2,8,2]],[[1,1,18,5,-1],[7,1,6,5,3]],[[4,5,13,8,-1],[4,9,13,4,2]],[[1,7,16,9,-1],[1,10,16,3,3]],[[2,0,15,4,-1],[2,2,15,2,2]],[[7,5,6,4,-1],[9,5,2,4,3]],[[6,3,8,9,-1],[6,6,8,3,3]],[[8,12,3,8,-1],[8,16,3,4,2]],[[3,16,2,2,-1],[3,17,2,1,2]],[[14,1,6,12,-1],[14,1,3,12,2]],[[4,4,12,6,-1],[8,4,4,6,3]],[[0,2,6,15,-1],[3,2,3,15,2]],[[5,4,9,6,-1],[5,6,9,2,3]],[[13,11,6,3,-1],[13,12,6,1,3]],[[12,12,6,4,-1],[12,14,6,2,2]],[[1,11,6,3,-1],[1,12,6,1,3]],[[2,5,5,8,-1],[2,9,5,4,2]],[[5,4,10,4,-1],[5,6,10,2,2]],[[2,4,16,12,-1],[2,8,16,4,3]],[[4,5,12,6,-1],[8,5,4,6,3]],[[13,7,2,9,-1],[13,10,2,3,3]],[[5,7,2,9,-1],[5,10,2,3,3]],[[7,1,6,8,-1],[9,1,2,8,3]],[[12,0,4,12,-1],[14,0,2,6,2],[12,6,2,6,2]],[[5,8,10,2,-1],[5,9,10,1,2]],[[5,1,6,4,-1],[7,1,2,4,3]],[[0,3,9,12,-1],[3,3,3,12,3]],[[9,8,3,12,-1],[9,12,3,4,3]],[[0,5,20,15,-1],[0,10,20,5,3]],[[2,2,6,8,-1],[2,2,3,4,2],[5,6,3,4,2]],[[2,1,6,2,-1],[2,2,6,1,2]],[[10,15,6,4,-1],[13,15,3,2,2],[10,17,3,2,2]],[[12,14,2,6,-1],[12,16,2,2,3]],[[5,15,4,4,-1],[5,15,2,2,2],[7,17,2,2,2]],[[7,18,1,2,-1],[7,19,1,1,2]],[[4,5,12,10,-1],[10,5,6,5,2],[4,10,6,5,2]],[[7,4,8,12,-1],[11,4,4,6,2],[7,10,4,6,2]],[[9,11,2,3,-1],[9,12,2,1,3]],[[3,3,12,12,-1],[3,3,6,6,2],[9,9,6,6,2]],[[15,11,5,3,-1],[15,12,5,1,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[0,11,5,3,-1],[0,12,5,1,3]],[[7,18,3,2,-1],[8,18,1,2,3]],[[2,8,16,2,-1],[2,9,16,1,2]],[[9,6,5,12,-1],[9,12,5,6,2]],[[6,3,8,6,-1],[6,6,8,3,2]],[[4,7,12,2,-1],[8,7,4,2,3]],[[10,9,6,8,-1],[10,13,6,4,2]],[[12,5,3,10,-1],[12,10,3,5,2]],[[4,6,3,9,-1],[4,9,3,3,3]],[[7,4,6,4,-1],[9,4,2,4,3]],[[12,3,8,3,-1],[12,3,4,3,2]],[[15,0,3,6,-1],[15,3,3,3,2]],[[2,12,10,8,-1],[2,12,5,4,2],[7,16,5,4,2]],[[5,5,6,8,-1],[5,9,6,4,2]],[[12,3,8,3,-1],[12,3,4,3,2]],[[15,0,3,6,-1],[15,3,3,3,2]],[[0,3,8,3,-1],[4,3,4,3,2]],[[2,1,4,4,-1],[2,3,4,2,2]],[[10,2,3,2,-1],[11,2,1,2,3]],[[10,3,3,1,-1],[11,3,1,1,3]],[[7,15,3,4,-1],[7,17,3,2,2]],[[4,13,3,6,-1],[4,15,3,2,3]],[[10,5,1,14,-1],[10,12,1,7,2]],[[5,4,10,6,-1],[5,6,10,2,3]],[[5,0,6,3,-1],[7,0,2,3,3]],[[6,0,3,5,-1],[7,0,1,5,3]],[[7,15,6,5,-1],[9,15,2,5,3]],[[9,10,2,6,-1],[9,12,2,2,3]],[[8,17,3,2,-1],[9,17,1,2,3]],[[1,12,7,6,-1],[1,14,7,2,3]],[[9,6,3,7,-1],[10,6,1,7,3]],[[16,3,4,9,-1],[16,6,4,3,3]],[[8,6,3,7,-1],[9,6,1,7,3]],[[0,5,18,8,-1],[0,5,9,4,2],[9,9,9,4,2]],[[13,5,2,10,-1],[13,10,2,5,2]],[[12,10,2,6,-1],[12,13,2,3,2]],[[7,0,3,5,-1],[8,0,1,5,3]],[[6,5,8,6,-1],[6,7,8,2,3]],[[10,3,6,14,-1],[13,3,3,7,2],[10,10,3,7,2]],[[13,5,1,8,-1],[13,9,1,4,2]],[[4,3,6,14,-1],[4,3,3,7,2],[7,10,3,7,2]],[[6,5,1,8,-1],[6,9,1,4,2]],[[8,1,1,6,-1],[8,3,1,2,3]],[[2,0,15,2,-1],[2,1,15,1,2]],[[0,7,20,6,-1],[0,9,20,2,3]],[[10,10,6,8,-1],[10,14,6,4,2]],[[7,1,3,2,-1],[8,1,1,2,3]],[[8,1,2,2,-1],[9,1,1,2,2]],[[4,3,12,9,-1],[4,6,12,3,3]],[[6,5,9,5,-1],[9,5,3,5,3]],[[5,5,9,5,-1],[8,5,3,5,3]],[[4,6,6,12,-1],[4,10,6,4,3]],[[13,0,6,18,-1],[13,0,3,18,2]],[[10,8,1,12,-1],[10,12,1,4,3]],[[3,2,6,10,-1],[3,2,3,5,2],[6,7,3,5,2]],[[1,2,4,6,-1],[3,2,2,6,2]],[[9,18,3,2,-1],[10,18,1,2,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[2,8,2,6,-1],[2,10,2,2,3]],[[7,5,6,6,-1],[7,7,6,2,3]],[[7,19,6,1,-1],[9,19,2,1,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[8,3,3,1,-1],[9,3,1,1,3]],[[2,2,16,2,-1],[2,2,8,1,2],[10,3,8,1,2]],[[8,11,5,3,-1],[8,12,5,1,3]],[[7,13,6,3,-1],[7,14,6,1,3]],[[0,1,6,15,-1],[2,1,2,15,3]],[[2,12,2,3,-1],[2,13,2,1,3]],[[16,13,1,3,-1],[16,14,1,1,3]],[[13,7,6,4,-1],[16,7,3,2,2],[13,9,3,2,2]],[[7,13,3,6,-1],[7,16,3,3,2]],[[7,5,1,14,-1],[7,12,1,7,2]],[[15,12,2,3,-1],[15,13,2,1,3]],[[10,5,3,14,-1],[10,12,3,7,2]],[[6,10,2,6,-1],[6,13,2,3,2]],[[6,5,1,8,-1],[6,9,1,4,2]],[[13,11,2,1,-1],[13,11,1,1,2]],[[12,1,6,10,-1],[15,1,3,5,2],[12,6,3,5,2]],[[3,12,2,3,-1],[3,13,2,1,3]],[[9,18,2,1,-1],[10,18,1,1,2]],[[1,0,17,9,-1],[1,3,17,3,3]],[[1,2,8,8,-1],[1,2,4,4,2],[5,6,4,4,2]],[[9,5,6,4,-1],[9,5,3,4,2]],[[10,9,7,10,-1],[10,14,7,5,2]],[[5,5,6,4,-1],[8,5,3,4,2]],[[0,7,20,6,-1],[0,9,20,2,3]],[[6,5,9,10,-1],[6,10,9,5,2]],[[8,4,4,12,-1],[8,10,4,6,2]],[[6,6,8,3,-1],[6,7,8,1,3]],[[3,13,10,6,-1],[3,13,5,3,2],[8,16,5,3,2]],[[15,1,4,11,-1],[15,1,2,11,2]],[[5,7,10,10,-1],[10,7,5,5,2],[5,12,5,5,2]],[[1,1,4,11,-1],[3,1,2,11,2]],[[1,5,8,12,-1],[1,11,8,6,2]],[[13,7,6,4,-1],[16,7,3,2,2],[13,9,3,2,2]],[[11,10,7,4,-1],[11,12,7,2,2]],[[0,4,20,12,-1],[0,4,10,6,2],[10,10,10,6,2]],[[1,5,6,15,-1],[1,10,6,5,3]],[[11,10,3,8,-1],[11,14,3,4,2]],[[11,12,7,6,-1],[11,14,7,2,3]],[[9,11,2,3,-1],[9,12,2,1,3]],[[8,13,4,3,-1],[8,14,4,1,3]],[[3,14,14,4,-1],[10,14,7,2,2],[3,16,7,2,2]],[[18,7,2,4,-1],[18,9,2,2,2]],[[3,12,6,6,-1],[3,14,6,2,3]],[[0,4,3,6,-1],[0,6,3,2,3]],[[9,14,3,3,-1],[9,15,3,1,3]],[[10,7,10,4,-1],[15,7,5,2,2],[10,9,5,2,2]],[[7,2,6,8,-1],[7,6,6,4,2]],[[6,3,6,2,-1],[8,3,2,2,3]],[[10,6,3,5,-1],[11,6,1,5,3]],[[9,0,6,19,-1],[11,0,2,19,3]],[[3,12,1,2,-1],[3,13,1,1,2]],[[7,14,5,3,-1],[7,15,5,1,3]],[[2,1,18,4,-1],[11,1,9,2,2],[2,3,9,2,2]],[[10,5,3,8,-1],[11,5,1,8,3]],[[0,1,18,4,-1],[0,1,9,2,2],[9,3,9,2,2]],[[7,5,3,8,-1],[8,5,1,8,3]],[[9,5,2,6,-1],[9,7,2,2,3]],[[10,8,5,2,-1],[10,9,5,1,2]],[[2,10,15,1,-1],[7,10,5,1,3]],[[2,7,2,6,-1],[2,9,2,2,3]],[[9,14,3,3,-1],[9,15,3,1,3]],[[9,7,4,10,-1],[9,12,4,5,2]],[[0,8,8,2,-1],[0,8,4,1,2],[4,9,4,1,2]],[[5,9,10,8,-1],[5,9,5,4,2],[10,13,5,4,2]],[[9,7,2,4,-1],[9,7,1,4,2]],[[9,6,3,4,-1],[10,6,1,4,3]],[[8,3,2,1,-1],[9,3,1,1,2]],[[8,6,3,4,-1],[9,6,1,4,3]],[[12,0,4,14,-1],[14,0,2,7,2],[12,7,2,7,2]],[[12,5,6,9,-1],[12,5,3,9,2]],[[0,2,6,16,-1],[3,2,3,16,2]],[[1,12,4,2,-1],[1,13,4,1,2]],[[7,7,6,1,-1],[9,7,2,1,3]],[[8,3,4,9,-1],[8,6,4,3,3]],[[12,10,4,6,-1],[12,13,4,3,2]],[[8,1,8,16,-1],[12,1,4,8,2],[8,9,4,8,2]],[[4,6,3,6,-1],[4,9,3,3,2]],[[1,3,6,2,-1],[4,3,3,2,2]],[[9,8,3,12,-1],[9,12,3,4,3]],[[10,9,7,10,-1],[10,14,7,5,2]],[[3,9,7,10,-1],[3,14,7,5,2]],[[7,5,1,14,-1],[7,12,1,7,2]],[[13,14,1,6,-1],[13,16,1,2,3]],[[14,12,3,6,-1],[14,14,3,2,3]],[[6,14,1,6,-1],[6,16,1,2,3]],[[3,12,3,6,-1],[3,14,3,2,3]],[[8,13,5,3,-1],[8,14,5,1,3]],[[9,14,2,3,-1],[9,15,2,1,3]],[[5,1,10,8,-1],[5,1,5,4,2],[10,5,5,4,2]],[[6,4,5,4,-1],[6,6,5,2,2]],[[1,10,18,1,-1],[7,10,6,1,3]],[[11,10,4,3,-1],[11,10,2,3,2]],[[5,11,6,1,-1],[7,11,2,1,3]],[[3,13,2,3,-1],[3,14,2,1,3]],[[12,12,3,4,-1],[12,14,3,2,2]],[[11,10,5,6,-1],[11,12,5,2,3]],[[0,8,16,2,-1],[0,9,16,1,2]],[[2,1,3,4,-1],[2,3,3,2,2]],[[9,7,3,3,-1],[10,7,1,3,3]],[[5,6,12,6,-1],[9,6,4,6,3]],[[8,7,3,3,-1],[9,7,1,3,3]],[[3,6,12,6,-1],[7,6,4,6,3]],[[10,5,6,5,-1],[12,5,2,5,3]],[[5,7,10,2,-1],[5,7,5,2,2]],[[4,5,6,5,-1],[6,5,2,5,3]],[[9,3,2,10,-1],[9,8,2,5,2]],[[3,1,16,2,-1],[11,1,8,1,2],[3,2,8,1,2]],[[9,9,3,2,-1],[9,10,3,1,2]],[[1,1,16,2,-1],[1,1,8,1,2],[9,2,8,1,2]],[[8,14,1,3,-1],[8,15,1,1,3]],[[4,5,12,10,-1],[10,5,6,5,2],[4,10,6,5,2]],[[7,13,6,6,-1],[10,13,3,3,2],[7,16,3,3,2]],[[8,9,3,2,-1],[8,10,3,1,2]],[[7,2,6,4,-1],[9,2,2,4,3]],[[6,6,9,3,-1],[6,7,9,1,3]],[[10,7,6,1,-1],[12,7,2,1,3]],[[0,0,18,6,-1],[6,0,6,6,3]],[[6,10,2,6,-1],[6,13,2,3,2]],[[11,12,3,6,-1],[11,15,3,3,2]],[[4,4,12,12,-1],[10,4,6,6,2],[4,10,6,6,2]],[[1,2,3,6,-1],[2,2,1,6,3]],[[1,5,3,7,-1],[2,5,1,7,3]],[[4,13,12,4,-1],[10,13,6,2,2],[4,15,6,2,2]],[[3,3,17,12,-1],[3,9,17,6,2]],[[3,3,14,12,-1],[3,3,7,6,2],[10,9,7,6,2]],[[2,11,16,9,-1],[2,14,16,3,3]],[[9,14,3,6,-1],[9,17,3,3,2]],[[8,14,4,6,-1],[10,14,2,3,2],[8,17,2,3,2]],[[6,2,6,1,-1],[8,2,2,1,3]],[[9,5,2,5,-1],[10,5,1,5,2]],[[9,8,3,5,-1],[10,8,1,5,3]],[[9,12,6,1,-1],[9,12,3,1,2]],[[8,8,3,5,-1],[9,8,1,5,3]],[[6,10,4,3,-1],[8,10,2,3,2]],[[0,4,20,6,-1],[0,6,20,2,3]],[[1,3,8,6,-1],[1,3,4,3,2],[5,6,4,3,2]],[[7,15,6,4,-1],[7,17,6,2,2]],[[3,10,14,10,-1],[3,15,14,5,2]],[[6,4,4,4,-1],[8,4,2,4,2]],[[0,4,20,10,-1],[0,9,20,5,2]],[[9,4,2,14,-1],[9,11,2,7,2]],[[2,0,16,4,-1],[2,2,16,2,2]],[[4,12,6,8,-1],[4,12,3,4,2],[7,16,3,4,2]],[[0,5,6,7,-1],[3,5,3,7,2]],[[10,7,10,4,-1],[15,7,5,2,2],[10,9,5,2,2]],[[5,8,12,1,-1],[9,8,4,1,3]],[[9,9,2,2,-1],[9,10,2,1,2]],[[9,4,2,4,-1],[9,6,2,2,2]],[[9,6,3,6,-1],[10,6,1,6,3]],[[12,7,6,4,-1],[15,7,3,2,2],[12,9,3,2,2]],[[8,6,3,6,-1],[9,6,1,6,3]],[[1,6,18,6,-1],[1,6,9,3,2],[10,9,9,3,2]],[[9,1,3,3,-1],[10,1,1,3,3]],[[10,8,5,2,-1],[10,9,5,1,2]],[[8,1,3,3,-1],[9,1,1,3,3]],[[5,8,5,2,-1],[5,9,5,1,2]],[[8,6,8,8,-1],[12,6,4,4,2],[8,10,4,4,2]],[[5,7,10,2,-1],[5,7,5,2,2]],[[4,5,12,10,-1],[4,5,6,5,2],[10,10,6,5,2]],[[5,5,2,3,-1],[5,6,2,1,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[9,14,3,3,-1],[9,15,3,1,3]],[[8,14,3,3,-1],[8,15,3,1,3]],[[1,10,8,9,-1],[1,13,8,3,3]],[[9,7,2,3,-1],[9,8,2,1,3]],[[12,3,3,3,-1],[13,3,1,3,3]],[[5,3,3,3,-1],[6,3,1,3,3]],[[5,6,2,12,-1],[5,10,2,4,3]],[[1,11,18,4,-1],[10,11,9,2,2],[1,13,9,2,2]],[[7,12,6,2,-1],[7,13,6,1,2]],[[6,0,3,6,-1],[7,0,1,6,3]],[[0,11,18,4,-1],[0,11,9,2,2],[9,13,9,2,2]],[[7,12,6,2,-1],[7,13,6,1,2]],[[9,12,3,3,-1],[9,13,3,1,3]],[[9,12,2,3,-1],[9,13,2,1,3]],[[8,11,4,3,-1],[8,12,4,1,3]],[[13,3,4,2,-1],[13,4,4,1,2]],[[4,0,12,2,-1],[4,1,12,1,2]],[[6,9,8,8,-1],[6,9,4,4,2],[10,13,4,4,2]],[[1,11,6,2,-1],[1,12,6,1,2]],[[2,5,18,8,-1],[11,5,9,4,2],[2,9,9,4,2]],[[7,1,6,10,-1],[7,6,6,5,2]],[[0,3,3,6,-1],[0,5,3,2,3]],[[4,5,4,3,-1],[4,6,4,1,3]],[[19,3,1,6,-1],[19,5,1,2,3]],[[6,15,8,2,-1],[6,16,8,1,2]],[[0,3,1,6,-1],[0,5,1,2,3]],[[5,5,3,3,-1],[5,6,3,1,3]],[[8,8,4,3,-1],[8,9,4,1,3]],[[10,6,6,3,-1],[12,6,2,3,3]],[[8,13,2,6,-1],[8,16,2,3,2]],[[9,11,2,8,-1],[9,15,2,4,2]],[[10,6,6,3,-1],[12,6,2,3,3]],[[5,15,15,5,-1],[10,15,5,5,3]],[[2,14,2,2,-1],[2,15,2,1,2]],[[4,7,6,2,-1],[6,7,2,2,3]],[[8,3,6,1,-1],[10,3,2,1,3]],[[1,0,18,12,-1],[7,0,6,12,3]],[[0,14,8,6,-1],[4,14,4,6,2]],[[0,15,15,5,-1],[5,15,5,5,3]],[[8,3,6,1,-1],[10,3,2,1,3]],[[11,11,3,6,-1],[11,14,3,3,2]],[[6,3,6,1,-1],[8,3,2,1,3]],[[6,11,3,6,-1],[6,14,3,3,2]],[[9,6,3,4,-1],[10,6,1,4,3]],[[12,10,4,7,-1],[12,10,2,7,2]],[[8,6,3,4,-1],[9,6,1,4,3]],[[4,6,4,7,-1],[6,6,2,7,2]],[[10,3,4,12,-1],[10,3,2,12,2]],[[10,8,3,4,-1],[11,8,1,4,3]],[[1,0,18,14,-1],[7,0,6,14,3]],[[2,8,6,11,-1],[5,8,3,11,2]],[[1,4,15,4,-1],[1,6,15,2,2]],[[5,5,10,8,-1],[5,9,10,4,2]],[[14,2,6,8,-1],[14,2,3,8,2]],[[11,6,6,14,-1],[14,6,3,7,2],[11,13,3,7,2]],[[9,5,2,12,-1],[9,11,2,6,2]],[[3,7,4,6,-1],[3,9,4,2,3]],[[14,3,6,6,-1],[14,3,3,6,2]],[[15,2,4,4,-1],[15,4,4,2,2]],[[0,2,6,7,-1],[3,2,3,7,2]],[[3,6,6,14,-1],[3,6,3,7,2],[6,13,3,7,2]],[[4,6,16,8,-1],[4,10,16,4,2]],[[10,12,2,8,-1],[10,16,2,4,2]],[[7,0,6,20,-1],[9,0,2,20,3]],[[1,7,16,12,-1],[1,7,8,6,2],[9,13,8,6,2]],[[9,11,3,3,-1],[9,12,3,1,3]],[[11,9,4,5,-1],[11,9,2,5,2]],[[3,3,1,2,-1],[3,4,1,1,2]],[[7,17,5,3,-1],[7,18,5,1,3]],[[8,12,4,8,-1],[10,12,2,4,2],[8,16,2,4,2]],[[7,4,10,12,-1],[12,4,5,6,2],[7,10,5,6,2]],[[8,14,4,3,-1],[8,15,4,1,3]],[[5,9,4,5,-1],[7,9,2,5,2]],[[9,9,8,2,-1],[9,9,4,2,2]],[[14,15,5,2,-1],[14,16,5,1,2]],[[9,14,2,3,-1],[9,15,2,1,3]],[[1,7,8,4,-1],[1,7,4,2,2],[5,9,4,2,2]],[[19,3,1,2,-1],[19,4,1,1,2]],[[9,12,2,3,-1],[9,13,2,1,3]],[[3,14,14,4,-1],[3,14,7,2,2],[10,16,7,2,2]],[[5,0,10,2,-1],[5,1,10,1,2]],[[11,14,4,6,-1],[11,16,4,2,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[7,13,6,6,-1],[7,13,3,3,2],[10,16,3,3,2]],[[0,2,1,6,-1],[0,4,1,2,3]],[[6,7,8,2,-1],[6,8,8,1,2]],[[9,7,6,1,-1],[9,7,3,1,2]],[[7,1,6,10,-1],[7,6,6,5,2]],[[0,2,6,2,-1],[0,3,6,1,2]],[[11,4,2,4,-1],[11,4,1,4,2]],[[11,10,3,6,-1],[11,13,3,3,2]],[[3,9,8,2,-1],[7,9,4,2,2]],[[0,0,4,6,-1],[2,0,2,6,2]],[[7,0,6,2,-1],[9,0,2,2,3]],[[9,15,2,3,-1],[9,16,2,1,3]],[[3,12,1,2,-1],[3,13,1,1,2]],[[4,5,11,3,-1],[4,6,11,1,3]],[[11,4,2,4,-1],[11,4,1,4,2]],[[8,3,6,3,-1],[10,3,2,3,3]],[[7,4,2,4,-1],[8,4,1,4,2]],[[6,3,6,3,-1],[8,3,2,3,3]],[[11,4,4,3,-1],[11,5,4,1,3]],[[11,8,2,8,-1],[11,12,2,4,2]],[[8,7,3,5,-1],[9,7,1,5,3]],[[9,7,2,5,-1],[10,7,1,5,2]],[[14,11,1,6,-1],[14,13,1,2,3]],[[8,8,4,3,-1],[8,9,4,1,3]],[[0,3,2,2,-1],[0,4,2,1,2]],[[4,14,5,6,-1],[4,16,5,2,3]],[[11,4,4,3,-1],[11,5,4,1,3]],[[12,4,3,3,-1],[12,5,3,1,3]],[[5,4,4,3,-1],[5,5,4,1,3]],[[5,15,4,2,-1],[7,15,2,2,2]],[[15,1,5,9,-1],[15,4,5,3,3]],[[9,10,3,3,-1],[9,11,3,1,3]],[[1,6,2,6,-1],[1,8,2,2,3]],[[2,4,8,15,-1],[2,9,8,5,3]],[[9,12,3,2,-1],[9,13,3,1,2]],[[9,12,3,3,-1],[9,13,3,1,3]],[[7,6,3,5,-1],[8,6,1,5,3]],[[5,3,6,2,-1],[7,3,2,2,3]],[[6,1,8,10,-1],[10,1,4,5,2],[6,6,4,5,2]],[[0,0,20,10,-1],[10,0,10,5,2],[0,5,10,5,2]],[[6,3,3,1,-1],[7,3,1,1,3]],[[0,2,6,8,-1],[2,2,2,8,3]],[[11,10,3,4,-1],[11,12,3,2,2]],[[12,6,3,8,-1],[12,10,3,4,2]],[[6,10,3,4,-1],[6,12,3,2,2]],[[5,6,3,8,-1],[5,10,3,4,2]],[[2,6,18,6,-1],[11,6,9,3,2],[2,9,9,3,2]],[[7,14,7,3,-1],[7,15,7,1,3]],[[0,0,2,12,-1],[1,0,1,12,2]],[[1,2,18,16,-1],[1,10,18,8,2]],[[9,13,5,3,-1],[9,14,5,1,3]],[[8,13,4,3,-1],[8,14,4,1,3]],[[0,6,18,6,-1],[0,6,9,3,2],[9,9,9,3,2]],[[7,13,6,3,-1],[7,14,6,1,3]],[[17,4,1,3,-1],[17,5,1,1,3]],[[12,11,1,9,-1],[12,14,1,3,3]],[[2,4,1,3,-1],[2,5,1,1,3]],[[5,4,2,3,-1],[5,5,2,1,3]],[[1,2,18,3,-1],[7,2,6,3,3]],[[0,1,20,6,-1],[0,3,20,2,3]],[[7,5,6,3,-1],[9,5,2,3,3]],[[13,7,6,4,-1],[16,7,3,2,2],[13,9,3,2,2]],[[3,1,4,10,-1],[3,1,2,5,2],[5,6,2,5,2]],[[0,4,19,10,-1],[0,9,19,5,2]],[[9,8,3,12,-1],[9,12,3,4,3]],[[11,18,5,2,-1],[11,19,5,1,2]],[[5,16,6,4,-1],[5,16,3,2,2],[8,18,3,2,2]],[[5,18,3,2,-1],[5,19,3,1,2]],[[13,11,3,2,-1],[13,12,3,1,2]],[[8,5,8,4,-1],[8,5,4,4,2]],[[1,2,18,6,-1],[1,2,9,3,2],[10,5,9,3,2]],[[3,5,14,6,-1],[3,7,14,2,3]],[[18,1,2,6,-1],[18,3,2,2,3]],[[9,11,6,1,-1],[11,11,2,1,3]],[[0,2,6,11,-1],[3,2,3,11,2]],[[4,12,2,3,-1],[4,13,2,1,3]],[[6,12,9,2,-1],[9,12,3,2,3]],[[9,4,6,15,-1],[9,4,3,15,2]],[[5,11,6,1,-1],[7,11,2,1,3]],[[5,4,6,15,-1],[8,4,3,15,2]],[[14,12,6,7,-1],[14,12,3,7,2]],[[18,3,2,9,-1],[18,6,2,3,3]],[[8,1,3,1,-1],[9,1,1,1,3]],[[0,12,6,7,-1],[3,12,3,7,2]],[[13,7,6,4,-1],[16,7,3,2,2],[13,9,3,2,2]],[[8,0,10,2,-1],[8,1,10,1,2]],[[1,7,6,4,-1],[1,7,3,2,2],[4,9,3,2,2]],[[1,2,3,3,-1],[1,3,3,1,3]],[[9,13,4,3,-1],[9,14,4,1,3]],[[12,13,7,2,-1],[12,14,7,1,2]],[[5,12,9,2,-1],[8,12,3,2,3]],[[6,10,4,8,-1],[6,14,4,4,2]],[[1,0,18,4,-1],[7,0,6,4,3]],[[12,0,5,2,-1],[12,1,5,1,2]],[[7,7,1,12,-1],[7,13,1,6,2]],[[6,2,3,4,-1],[7,2,1,4,3]],[[0,13,20,6,-1],[0,15,20,2,3]],[[8,5,12,2,-1],[14,5,6,1,2],[8,6,6,1,2]],[[8,14,2,3,-1],[8,15,2,1,3]],[[8,14,4,3,-1],[8,15,4,1,3]],[[12,13,7,6,-1],[12,15,7,2,3]],[[6,0,8,12,-1],[10,0,4,6,2],[6,6,4,6,2]],[[0,15,9,4,-1],[0,17,9,2,2]],[[9,0,2,5,-1],[10,0,1,5,2]],[[9,5,2,6,-1],[9,5,1,6,2]],[[17,2,3,6,-1],[17,4,3,2,3]],[[3,11,2,3,-1],[3,12,2,1,3]],[[7,13,3,3,-1],[7,14,3,1,3]],[[14,12,5,3,-1],[14,13,5,1,3]],[[4,8,14,3,-1],[4,9,14,1,3]],[[1,12,5,3,-1],[1,13,5,1,3]],[[1,15,12,2,-1],[1,15,6,1,2],[7,16,6,1,2]],[[12,11,4,2,-1],[12,12,4,1,2]],[[9,8,3,5,-1],[10,8,1,5,3]],[[9,5,2,6,-1],[10,5,1,6,2]],[[0,2,3,6,-1],[0,4,3,2,3]],[[12,11,4,2,-1],[12,12,4,1,2]],[[9,7,3,5,-1],[10,7,1,5,3]],[[4,11,4,2,-1],[4,12,4,1,2]],[[8,8,3,5,-1],[9,8,1,5,3]],[[9,3,3,1,-1],[10,3,1,1,3]],[[16,5,3,8,-1],[17,5,1,8,3]],[[8,3,3,1,-1],[9,3,1,1,3]],[[1,5,3,8,-1],[2,5,1,8,3]],[[10,1,3,3,-1],[11,1,1,3,3]],[[17,5,2,4,-1],[17,5,1,4,2]],[[2,8,14,3,-1],[2,9,14,1,3]],[[9,7,1,3,-1],[9,8,1,1,3]],[[6,1,8,10,-1],[6,6,8,5,2]],[[13,0,6,8,-1],[16,0,3,4,2],[13,4,3,4,2]],[[1,5,2,4,-1],[2,5,1,4,2]],[[4,2,12,2,-1],[4,3,12,1,2]],[[8,8,4,4,-1],[8,10,4,2,2]],[[5,6,12,4,-1],[9,6,4,4,3]],[[1,2,8,1,-1],[5,2,4,1,2]],[[1,1,6,10,-1],[3,1,2,10,3]],[[8,6,8,2,-1],[8,6,4,2,2]],[[10,7,6,6,-1],[12,7,2,6,3]],[[4,6,8,2,-1],[8,6,4,2,2]],[[4,7,6,6,-1],[6,7,2,6,3]],[[3,14,16,4,-1],[3,16,16,2,2]],[[8,12,4,2,-1],[8,13,4,1,2]],[[8,12,3,3,-1],[8,13,3,1,3]],[[5,12,6,1,-1],[8,12,3,1,2]],[[18,10,2,3,-1],[18,11,2,1,3]],[[16,8,4,6,-1],[16,10,4,2,3]],[[8,3,2,1,-1],[9,3,1,1,2]],[[7,1,3,9,-1],[8,1,1,9,3]],[[5,11,11,6,-1],[5,14,11,3,2]],[[12,2,3,14,-1],[12,9,3,7,2]],[[8,7,3,3,-1],[9,7,1,3,3]],[[3,5,12,5,-1],[7,5,4,5,3]],[[1,2,6,3,-1],[4,2,3,3,2]],[[5,5,6,10,-1],[5,5,3,5,2],[8,10,3,5,2]],[[16,18,2,2,-1],[16,18,1,2,2]],[[16,18,2,2,-1],[16,18,1,2,2]],[[8,4,2,5,-1],[9,4,1,5,2]],[[8,4,1,4,-1],[8,6,1,2,2]],[[7,15,12,4,-1],[13,15,6,2,2],[7,17,6,2,2]],[[11,18,6,2,-1],[11,19,6,1,2]],[[7,7,4,10,-1],[7,12,4,5,2]],[[5,6,10,8,-1],[5,10,10,4,2]],[[11,1,6,12,-1],[14,1,3,6,2],[11,7,3,6,2]],[[5,8,12,1,-1],[9,8,4,1,3]],[[4,7,3,6,-1],[4,9,3,2,3]],[[4,11,3,4,-1],[4,13,3,2,2]],[[14,16,2,2,-1],[14,17,2,1,2]],[[15,15,2,2,-1],[15,16,2,1,2]],[[7,12,6,2,-1],[7,13,6,1,2]],[[8,13,4,2,-1],[8,14,4,1,2]],[[11,1,6,12,-1],[14,1,3,6,2],[11,7,3,6,2]],[[12,2,4,2,-1],[12,3,4,1,2]],[[3,10,12,6,-1],[3,10,6,3,2],[9,13,6,3,2]],[[3,1,6,12,-1],[3,1,3,6,2],[6,7,3,6,2]],[[16,6,4,14,-1],[18,6,2,7,2],[16,13,2,7,2]],[[5,1,10,8,-1],[10,1,5,4,2],[5,5,5,4,2]],[[0,6,4,14,-1],[0,6,2,7,2],[2,13,2,7,2]],[[1,15,12,4,-1],[1,15,6,2,2],[7,17,6,2,2]],[[10,17,3,3,-1],[11,17,1,3,3]],[[11,2,2,6,-1],[12,2,1,3,2],[11,5,1,3,2]],[[7,17,3,3,-1],[8,17,1,3,3]],[[8,15,4,3,-1],[8,16,4,1,3]],[[10,15,4,2,-1],[12,15,2,1,2],[10,16,2,1,2]],[[13,13,4,3,-1],[13,14,4,1,3]],[[3,13,4,3,-1],[3,14,4,1,3]],[[7,2,2,6,-1],[7,2,1,3,2],[8,5,1,3,2]],[[2,1,16,3,-1],[2,2,16,1,3]],[[10,15,4,2,-1],[12,15,2,1,2],[10,16,2,1,2]],[[6,15,4,2,-1],[6,15,2,1,2],[8,16,2,1,2]],[[3,0,13,3,-1],[3,1,13,1,3]],[[0,9,20,3,-1],[0,10,20,1,3]],[[6,7,9,2,-1],[6,8,9,1,2]],[[8,14,3,6,-1],[9,14,1,6,3]],[[9,10,2,2,-1],[9,11,2,1,2]],[[9,7,2,5,-1],[9,7,1,5,2]],[[5,6,10,3,-1],[5,6,5,3,2]],[[9,7,2,5,-1],[10,7,1,5,2]],[[5,6,10,3,-1],[10,6,5,3,2]],[[13,9,2,2,-1],[13,9,1,2,2]],[[4,3,12,11,-1],[8,3,4,11,3]],[[7,1,2,7,-1],[8,1,1,7,2]],[[7,4,3,8,-1],[8,4,1,8,3]],[[13,9,2,2,-1],[13,9,1,2,2]],[[11,6,2,2,-1],[12,6,1,1,2],[11,7,1,1,2]],[[5,4,2,3,-1],[5,5,2,1,3]],[[6,5,1,3,-1],[6,6,1,1,3]],[[13,9,2,2,-1],[13,9,1,2,2]],[[16,14,3,3,-1],[16,15,3,1,3]],[[5,9,2,2,-1],[6,9,1,2,2]],[[1,14,3,3,-1],[1,15,3,1,3]],[[13,1,1,6,-1],[13,3,1,2,3]],[[13,3,7,2,-1],[13,4,7,1,2]],[[0,6,20,14,-1],[0,13,20,7,2]],[[0,4,3,6,-1],[0,6,3,2,3]],[[10,1,9,6,-1],[10,3,9,2,3]],[[8,0,12,5,-1],[8,0,6,5,2]],[[0,0,18,5,-1],[6,0,6,5,3]],[[1,1,9,6,-1],[1,3,9,2,3]],[[15,15,2,2,-1],[15,16,2,1,2]],[[13,16,3,4,-1],[13,18,3,2,2]],[[3,15,2,2,-1],[3,16,2,1,2]],[[4,16,3,4,-1],[4,18,3,2,2]],[[11,14,1,3,-1],[11,15,1,1,3]],[[9,13,5,3,-1],[9,14,5,1,3]],[[0,0,3,6,-1],[0,2,3,2,3]],[[4,1,6,3,-1],[6,1,2,3,3]],[[9,13,4,3,-1],[9,14,4,1,3]],[[8,15,5,3,-1],[8,16,5,1,3]],[[8,3,3,2,-1],[9,3,1,2,3]],[[1,8,18,2,-1],[1,9,18,1,2]],[[11,14,1,3,-1],[11,15,1,1,3]],[[8,13,6,3,-1],[8,14,6,1,3]],[[8,14,1,3,-1],[8,15,1,1,3]],[[4,13,12,4,-1],[4,13,6,2,2],[10,15,6,2,2]],[[10,7,2,2,-1],[10,7,1,2,2]],[[13,4,2,8,-1],[14,4,1,4,2],[13,8,1,4,2]],[[0,5,4,6,-1],[0,7,4,2,3]],[[8,7,2,2,-1],[9,7,1,2,2]],[[13,0,3,7,-1],[14,0,1,7,3]],[[11,2,2,14,-1],[11,2,1,14,2]],[[4,0,3,7,-1],[5,0,1,7,3]],[[5,5,8,12,-1],[5,5,4,6,2],[9,11,4,6,2]],[[11,4,6,3,-1],[11,5,6,1,3]],[[12,3,4,3,-1],[12,4,4,1,3]],[[5,5,10,12,-1],[5,5,5,6,2],[10,11,5,6,2]],[[3,6,12,3,-1],[9,6,6,3,2]],[[9,6,2,7,-1],[9,6,1,7,2]],[[9,5,2,4,-1],[9,5,1,4,2]],[[8,7,3,3,-1],[9,7,1,3,3]],[[5,1,6,4,-1],[7,1,2,4,3]],[[13,16,7,3,-1],[13,17,7,1,3]],[[12,4,3,3,-1],[12,5,3,1,3]],[[0,16,7,3,-1],[0,17,7,1,3]],[[5,4,3,3,-1],[5,5,3,1,3]],[[12,9,8,10,-1],[12,9,4,10,2]],[[8,10,12,5,-1],[12,10,4,5,3]],[[0,9,8,10,-1],[4,9,4,10,2]],[[0,10,12,5,-1],[4,10,4,5,3]],[[2,3,6,2,-1],[5,3,3,2,2]],[[0,0,17,9,-1],[0,3,17,3,3]],[[4,7,12,2,-1],[8,7,4,2,3]],[[10,4,6,4,-1],[12,4,2,4,3]],[[0,10,20,4,-1],[0,12,20,2,2]],[[4,3,6,5,-1],[6,3,2,5,3]],[[1,1,18,4,-1],[7,1,6,4,3]],[[13,9,2,3,-1],[13,9,1,3,2]],[[6,15,7,4,-1],[6,17,7,2,2]],[[3,17,4,2,-1],[3,18,4,1,2]],[[9,4,8,10,-1],[9,9,8,5,2]],[[9,17,3,2,-1],[10,17,1,2,3]],[[8,2,4,8,-1],[8,6,4,4,2]],[[3,4,14,12,-1],[3,4,7,6,2],[10,10,7,6,2]],[[7,7,6,4,-1],[9,7,2,4,3]],[[6,7,9,4,-1],[6,9,9,2,2]],[[2,10,3,3,-1],[2,11,3,1,3]],[[4,6,2,9,-1],[4,9,2,3,3]],[[9,11,3,3,-1],[9,12,3,1,3]],[[3,1,15,2,-1],[3,2,15,1,2]],[[9,8,2,3,-1],[9,9,2,1,3]],[[9,6,2,5,-1],[10,6,1,5,2]],[[9,7,2,3,-1],[9,8,2,1,3]],[[4,10,12,10,-1],[4,15,12,5,2]],[[0,10,4,2,-1],[0,11,4,1,2]],[[5,15,9,2,-1],[5,16,9,1,2]],[[8,14,6,3,-1],[8,15,6,1,3]],[[8,16,4,3,-1],[8,17,4,1,3]],[[8,9,4,2,-1],[8,10,4,1,2]],[[3,3,14,2,-1],[3,4,14,1,2]],[[11,12,1,2,-1],[11,13,1,1,2]],[[4,12,12,1,-1],[8,12,4,1,3]],[[0,2,1,2,-1],[0,3,1,1,2]],[[7,4,4,6,-1],[9,4,2,6,2]],[[0,2,20,14,-1],[10,2,10,7,2],[0,9,10,7,2]],[[14,6,1,3,-1],[14,7,1,1,3]],[[0,4,20,12,-1],[0,4,10,6,2],[10,10,10,6,2]],[[8,12,1,2,-1],[8,13,1,1,2]],[[9,18,3,2,-1],[10,18,1,2,3]],[[9,17,6,2,-1],[11,17,2,2,3]],[[5,6,2,3,-1],[5,7,2,1,3]],[[5,4,3,3,-1],[5,5,3,1,3]],[[14,15,3,2,-1],[14,16,3,1,2]],[[11,3,3,4,-1],[12,3,1,4,3]],[[3,15,3,2,-1],[3,16,3,1,2]],[[9,12,2,3,-1],[9,13,2,1,3]],[[9,13,3,7,-1],[10,13,1,7,3]],[[12,12,5,3,-1],[12,13,5,1,3]],[[8,18,3,2,-1],[9,18,1,2,3]],[[4,7,12,4,-1],[4,7,6,2,2],[10,9,6,2,2]],[[6,19,14,1,-1],[6,19,7,1,2]],[[16,14,3,2,-1],[16,15,3,1,2]],[[1,0,6,10,-1],[1,0,3,5,2],[4,5,3,5,2]],[[1,0,4,10,-1],[1,0,2,5,2],[3,5,2,5,2]],[[15,3,5,6,-1],[15,5,5,2,3]],[[9,5,2,15,-1],[9,10,2,5,3]],[[0,3,5,6,-1],[0,5,5,2,3]],[[6,0,3,2,-1],[7,0,1,2,3]],[[12,8,8,2,-1],[16,8,4,1,2],[12,9,4,1,2]],[[5,8,12,1,-1],[9,8,4,1,3]],[[3,13,3,3,-1],[3,14,3,1,3]],[[5,13,3,2,-1],[5,14,3,1,2]],[[9,15,3,3,-1],[9,16,3,1,3]],[[7,15,7,3,-1],[7,16,7,1,3]],[[3,14,11,6,-1],[3,16,11,2,3]],[[0,19,14,1,-1],[7,19,7,1,2]],[[9,17,6,2,-1],[11,17,2,2,3]],[[12,11,6,2,-1],[14,11,2,2,3]],[[5,17,6,2,-1],[7,17,2,2,3]],[[0,1,9,10,-1],[3,1,3,10,3]],[[10,1,3,3,-1],[11,1,1,3,3]],[[9,5,6,4,-1],[9,5,3,4,2]],[[7,1,3,3,-1],[8,1,1,3,3]],[[0,4,4,11,-1],[2,4,2,11,2]],[[9,5,6,4,-1],[9,5,3,4,2]],[[6,0,8,10,-1],[10,0,4,5,2],[6,5,4,5,2]],[[6,6,5,14,-1],[6,13,5,7,2]],[[8,5,4,14,-1],[8,12,4,7,2]],[[7,7,6,5,-1],[9,7,2,5,3]],[[9,3,3,9,-1],[9,6,3,3,3]],[[8,1,3,3,-1],[9,1,1,3,3]],[[9,6,2,4,-1],[10,6,1,4,2]],[[10,8,6,9,-1],[10,8,3,9,2]],[[16,4,3,8,-1],[17,4,1,8,3]],[[5,9,10,6,-1],[5,9,5,3,2],[10,12,5,3,2]],[[5,5,6,4,-1],[8,5,3,4,2]],[[9,8,4,2,-1],[9,9,4,1,2]],[[11,7,2,2,-1],[11,7,1,2,2]],[[8,12,4,8,-1],[8,12,2,4,2],[10,16,2,4,2]],[[0,1,4,9,-1],[0,4,4,3,3]],[[9,10,3,3,-1],[9,11,3,1,3]],[[8,11,4,2,-1],[8,12,4,1,2]],[[7,8,4,2,-1],[7,9,4,1,2]],[[7,8,6,1,-1],[9,8,2,1,3]],[[16,0,4,9,-1],[16,0,2,9,2]],[[16,0,3,6,-1],[16,3,3,3,2]],[[0,0,4,9,-1],[2,0,2,9,2]],[[1,0,3,6,-1],[1,3,3,3,2]],[[9,7,6,9,-1],[11,7,2,9,3]],[[10,6,3,6,-1],[11,6,1,6,3]],[[1,2,18,2,-1],[1,2,9,1,2],[10,3,9,1,2]],[[5,8,6,8,-1],[7,8,2,8,3]],[[9,0,6,16,-1],[11,0,2,16,3]],[[14,1,6,18,-1],[17,1,3,9,2],[14,10,3,9,2]],[[2,9,2,3,-1],[2,10,2,1,3]],[[0,1,6,18,-1],[0,1,3,9,2],[3,10,3,9,2]],[[11,8,4,12,-1],[11,8,2,12,2]],[[2,1,18,18,-1],[2,10,18,9,2]],[[6,3,3,1,-1],[7,3,1,1,3]],[[4,12,2,2,-1],[4,13,2,1,2]],[[8,13,5,3,-1],[8,14,5,1,3]],[[8,14,4,3,-1],[8,15,4,1,3]],[[3,12,5,3,-1],[3,13,5,1,3]],[[6,3,3,4,-1],[7,3,1,4,3]],[[11,10,2,2,-1],[12,10,1,1,2],[11,11,1,1,2]],[[5,8,12,1,-1],[9,8,4,1,3]],[[8,4,4,8,-1],[10,4,2,8,2]],[[6,6,8,5,-1],[10,6,4,5,2]],[[10,4,6,4,-1],[12,4,2,4,3]],[[12,7,2,2,-1],[13,7,1,1,2],[12,8,1,1,2]],[[3,5,10,8,-1],[3,9,10,4,2]],[[7,1,2,12,-1],[7,7,2,6,2]],[[12,7,2,2,-1],[13,7,1,1,2],[12,8,1,1,2]],[[11,13,1,6,-1],[11,16,1,3,2]],[[5,1,6,15,-1],[7,1,2,15,3]],[[6,7,2,2,-1],[6,7,1,1,2],[7,8,1,1,2]],[[17,5,2,2,-1],[17,6,2,1,2]],[[10,3,4,10,-1],[12,3,2,5,2],[10,8,2,5,2]],[[1,5,2,2,-1],[1,6,2,1,2]],[[7,10,2,2,-1],[7,10,1,1,2],[8,11,1,1,2]],[[3,12,14,4,-1],[10,12,7,2,2],[3,14,7,2,2]],[[9,15,3,2,-1],[9,16,3,1,2]],[[1,13,3,3,-1],[1,14,3,1,3]],[[0,3,1,2,-1],[0,4,1,1,2]],[[7,7,6,1,-1],[9,7,2,1,3]],[[0,4,16,6,-1],[0,6,16,2,3]],[[9,3,2,14,-1],[9,10,2,7,2]],[[12,0,4,3,-1],[12,0,2,3,2]],[[4,18,12,2,-1],[8,18,4,2,3]],[[4,10,12,4,-1],[8,10,4,4,3]],[[9,9,2,2,-1],[9,10,2,1,2]],[[14,1,2,8,-1],[15,1,1,4,2],[14,5,1,4,2]],[[3,4,9,1,-1],[6,4,3,1,3]],[[3,3,4,2,-1],[3,4,4,1,2]],[[11,15,2,4,-1],[11,17,2,2,2]],[[14,13,2,6,-1],[14,15,2,2,3]],[[6,6,1,6,-1],[6,9,1,3,2]],[[6,10,8,8,-1],[6,14,8,4,2]],[[8,13,4,3,-1],[8,14,4,1,3]],[[10,11,4,8,-1],[10,15,4,4,2]],[[5,11,6,1,-1],[7,11,2,1,3]],[[5,4,6,10,-1],[8,4,3,10,2]],[[14,2,6,3,-1],[14,3,6,1,3]],[[9,12,3,2,-1],[9,13,3,1,2]],[[8,1,4,6,-1],[8,3,4,2,3]],[[3,5,13,8,-1],[3,9,13,4,2]],[[12,5,5,3,-1],[12,6,5,1,3]],[[5,14,15,6,-1],[5,16,15,2,3]],[[3,5,5,3,-1],[3,6,5,1,3]],[[9,14,2,6,-1],[9,14,1,3,2],[10,17,1,3,2]],[[9,12,3,2,-1],[9,13,3,1,2]],[[9,13,3,2,-1],[9,14,3,1,2]],[[0,2,6,3,-1],[0,3,6,1,3]],[[0,1,9,11,-1],[3,1,3,11,3]],[[8,13,4,6,-1],[10,13,2,3,2],[8,16,2,3,2]],[[7,13,6,3,-1],[7,14,6,1,3]],[[3,12,14,4,-1],[3,12,7,2,2],[10,14,7,2,2]],[[7,14,1,4,-1],[7,16,1,2,2]],[[8,13,4,6,-1],[10,13,2,3,2],[8,16,2,3,2]],[[10,14,1,3,-1],[10,15,1,1,3]],[[8,13,4,6,-1],[8,13,2,3,2],[10,16,2,3,2]],[[9,14,1,3,-1],[9,15,1,1,3]],[[10,15,2,3,-1],[10,16,2,1,3]],[[11,16,1,2,-1],[11,17,1,1,2]],[[9,0,2,2,-1],[9,1,2,1,2]],[[0,1,5,8,-1],[0,5,5,4,2]],[[10,14,2,3,-1],[10,15,2,1,3]],[[10,13,2,3,-1],[10,14,2,1,3]],[[0,3,16,6,-1],[0,6,16,3,2]],[[4,1,2,2,-1],[5,1,1,2,2]],[[9,7,2,3,-1],[9,8,2,1,3]],[[10,8,2,12,-1],[10,12,2,4,3]],[[9,7,2,2,-1],[10,7,1,2,2]],[[5,0,6,8,-1],[7,0,2,8,3]],[[9,7,3,6,-1],[10,7,1,6,3]],[[8,12,10,8,-1],[8,16,10,4,2]],[[8,7,3,6,-1],[9,7,1,6,3]],[[4,7,12,2,-1],[10,7,6,2,2]],[[8,6,8,3,-1],[8,6,4,3,2]],[[16,15,3,3,-1],[16,16,3,1,3]],[[4,6,12,3,-1],[10,6,6,3,2]],[[7,8,3,5,-1],[8,8,1,5,3]],[[0,10,20,2,-1],[10,10,10,1,2],[0,11,10,1,2]],[[11,16,9,4,-1],[14,16,3,4,3]],[[0,5,3,4,-1],[1,5,1,4,3]],[[8,15,4,2,-1],[8,15,2,1,2],[10,16,2,1,2]],[[1,8,19,3,-1],[1,9,19,1,3]],[[15,16,3,3,-1],[15,17,3,1,3]],[[0,4,20,10,-1],[0,4,10,5,2],[10,9,10,5,2]],[[2,14,7,6,-1],[2,16,7,2,3]],[[8,6,6,6,-1],[10,6,2,6,3]],[[16,4,4,6,-1],[16,6,4,2,3]],[[7,13,6,3,-1],[7,14,6,1,3]],[[7,13,4,3,-1],[7,14,4,1,3]],[[13,13,6,2,-1],[13,14,6,1,2]],[[14,12,2,3,-1],[14,13,2,1,3]],[[1,13,6,2,-1],[1,14,6,1,2]],[[4,12,2,3,-1],[4,13,2,1,3]],[[17,4,3,5,-1],[18,4,1,5,3]],[[5,5,14,8,-1],[12,5,7,4,2],[5,9,7,4,2]],[[6,8,6,5,-1],[8,8,2,5,3]],[[0,4,4,6,-1],[0,6,4,2,3]],[[9,1,3,6,-1],[10,1,1,6,3]],[[10,4,6,3,-1],[10,5,6,1,3]],[[8,1,3,6,-1],[9,1,1,6,3]],[[4,4,6,3,-1],[4,5,6,1,3]],[[12,4,3,3,-1],[12,5,3,1,3]],[[12,11,4,2,-1],[12,12,4,1,2]],[[0,2,20,6,-1],[0,2,10,3,2],[10,5,10,3,2]],[[5,4,3,3,-1],[5,5,3,1,3]],[[2,10,16,4,-1],[10,10,8,2,2],[2,12,8,2,2]],[[3,10,16,6,-1],[11,10,8,3,2],[3,13,8,3,2]],[[1,10,16,6,-1],[1,10,8,3,2],[9,13,8,3,2]],[[4,7,2,4,-1],[5,7,1,4,2]],[[11,16,9,4,-1],[14,16,3,4,3]],[[3,16,14,4,-1],[10,16,7,2,2],[3,18,7,2,2]],[[0,16,9,4,-1],[3,16,3,4,3]],[[1,14,6,6,-1],[1,14,3,3,2],[4,17,3,3,2]],[[9,0,2,1,-1],[9,0,1,1,2]],[[6,7,8,10,-1],[10,7,4,5,2],[6,12,4,5,2]],[[2,15,1,2,-1],[2,16,1,1,2]],[[0,14,7,6,-1],[0,16,7,2,3]],[[7,8,6,2,-1],[7,9,6,1,2]],[[9,2,2,15,-1],[9,7,2,5,3]],[[5,6,2,2,-1],[5,7,2,1,2]],[[6,6,8,3,-1],[6,7,8,1,3]],[[12,13,5,6,-1],[12,15,5,2,3]],[[0,0,20,18,-1],[0,9,20,9,2]],[[5,1,6,6,-1],[7,1,2,6,3]],[[5,1,4,9,-1],[7,1,2,9,2]],[[1,19,18,1,-1],[7,19,6,1,3]],[[14,16,5,2,-1],[14,17,5,1,2]],[[0,5,15,10,-1],[0,10,15,5,2]],[[7,15,4,2,-1],[7,15,2,1,2],[9,16,2,1,2]],[[14,11,2,2,-1],[14,12,2,1,2]],[[9,8,3,3,-1],[9,9,3,1,3]],[[4,11,2,2,-1],[4,12,2,1,2]],[[8,8,3,3,-1],[8,9,3,1,3]],[[9,10,2,3,-1],[9,11,2,1,3]],[[8,8,4,3,-1],[8,9,4,1,3]],[[1,9,4,10,-1],[1,9,2,5,2],[3,14,2,5,2]],[[0,12,6,8,-1],[2,12,2,8,3]],[[9,1,4,2,-1],[11,1,2,1,2],[9,2,2,1,2]],[[12,13,7,6,-1],[12,15,7,2,3]],[[7,0,2,3,-1],[7,1,2,1,3]],[[7,14,6,3,-1],[9,14,2,3,3]],[[9,6,6,4,-1],[11,6,2,4,3]],[[8,10,8,3,-1],[8,10,4,3,2]],[[6,10,4,3,-1],[8,10,2,3,2]],[[6,8,3,5,-1],[7,8,1,5,3]],[[0,4,8,1,-1],[4,4,4,1,2]],[[8,2,2,6,-1],[8,2,1,3,2],[9,5,1,3,2]],[[0,7,20,6,-1],[0,9,20,2,3]],[[12,10,3,6,-1],[12,13,3,3,2]],[[8,15,1,4,-1],[8,17,1,2,2]],[[5,16,2,4,-1],[5,18,2,2,2]],[[6,2,8,12,-1],[6,6,8,4,3]],[[4,7,12,2,-1],[8,7,4,2,3]],[[7,0,6,1,-1],[9,0,2,1,3]],[[8,11,3,3,-1],[8,12,3,1,3]],[[12,11,3,6,-1],[12,14,3,3,2]],[[11,2,6,10,-1],[14,2,3,5,2],[11,7,3,5,2]],[[5,7,10,12,-1],[5,7,5,6,2],[10,13,5,6,2]],[[4,4,2,10,-1],[4,9,2,5,2]],[[9,7,2,3,-1],[9,7,1,3,2]],[[11,9,6,2,-1],[11,9,3,2,2]],[[4,7,2,2,-1],[5,7,1,2,2]],[[0,2,4,6,-1],[0,4,4,2,3]],[[10,7,3,4,-1],[11,7,1,4,3]],[[9,7,3,5,-1],[10,7,1,5,3]],[[9,1,1,3,-1],[9,2,1,1,3]],[[0,6,16,6,-1],[0,6,8,3,2],[8,9,8,3,2]],[[10,15,3,3,-1],[10,16,3,1,3]],[[9,14,4,3,-1],[9,15,4,1,3]],[[3,2,6,10,-1],[3,2,3,5,2],[6,7,3,5,2]],[[3,0,14,2,-1],[3,1,14,1,2]],[[9,14,3,3,-1],[9,15,3,1,3]],[[10,15,3,3,-1],[10,16,3,1,3]],[[9,13,2,6,-1],[9,16,2,3,2]],[[7,13,6,3,-1],[7,14,6,1,3]],[[12,11,3,6,-1],[12,14,3,3,2]],[[8,12,5,2,-1],[8,13,5,1,2]],[[5,11,3,6,-1],[5,14,3,3,2]],[[8,12,3,2,-1],[8,13,3,1,2]],[[11,13,7,6,-1],[11,15,7,2,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[3,13,14,4,-1],[3,13,7,2,2],[10,15,7,2,2]],[[8,14,4,6,-1],[8,14,2,3,2],[10,17,2,3,2]],[[8,15,4,3,-1],[8,16,4,1,3]],[[7,16,6,2,-1],[9,16,2,2,3]],[[7,7,6,2,-1],[7,8,6,1,2]],[[3,9,13,3,-1],[3,10,13,1,3]],[[9,8,3,4,-1],[9,10,3,2,2]],[[8,10,4,3,-1],[8,11,4,1,3]],[[7,7,3,4,-1],[8,7,1,4,3]],[[8,7,3,5,-1],[9,7,1,5,3]],[[12,3,3,4,-1],[13,3,1,4,3]],[[9,7,2,3,-1],[9,7,1,3,2]],[[5,3,3,4,-1],[6,3,1,4,3]],[[3,7,12,1,-1],[7,7,4,1,3]],[[12,5,3,3,-1],[12,6,3,1,3]],[[11,2,6,2,-1],[11,3,6,1,2]],[[3,2,14,2,-1],[3,2,7,1,2],[10,3,7,1,2]],[[6,1,7,14,-1],[6,8,7,7,2]],[[8,0,12,5,-1],[8,0,6,5,2]],[[1,9,18,1,-1],[7,9,6,1,3]],[[0,0,10,5,-1],[5,0,5,5,2]],[[2,5,8,15,-1],[2,10,8,5,3]],[[12,5,3,3,-1],[12,6,3,1,3]],[[13,4,2,3,-1],[13,5,2,1,3]],[[2,15,4,3,-1],[2,16,4,1,3]],[[5,6,10,3,-1],[10,6,5,3,2]],[[11,6,2,2,-1],[12,6,1,1,2],[11,7,1,1,2]],[[12,4,4,3,-1],[12,5,4,1,3]],[[7,6,2,2,-1],[7,6,1,1,2],[8,7,1,1,2]],[[4,4,4,3,-1],[4,5,4,1,3]],[[11,4,3,3,-1],[12,4,1,3,3]],[[9,3,2,1,-1],[9,3,1,1,2]],[[4,5,5,3,-1],[4,6,5,1,3]],[[4,6,4,3,-1],[4,7,4,1,3]],[[11,4,3,3,-1],[12,4,1,3,3]],[[8,8,4,3,-1],[8,9,4,1,3]],[[6,4,3,3,-1],[7,4,1,3,3]],[[4,14,1,3,-1],[4,15,1,1,3]],[[9,7,2,3,-1],[9,7,1,3,2]],[[17,0,3,2,-1],[17,1,3,1,2]],[[8,10,2,9,-1],[8,13,2,3,3]],[[0,8,18,2,-1],[0,9,18,1,2]],[[9,15,2,3,-1],[9,16,2,1,3]],[[8,7,4,3,-1],[8,8,4,1,3]],[[1,14,6,6,-1],[1,14,3,3,2],[4,17,3,3,2]],[[0,18,6,2,-1],[0,19,6,1,2]],[[12,9,4,3,-1],[12,9,2,3,2]],[[9,8,3,8,-1],[10,8,1,8,3]],[[4,9,4,3,-1],[6,9,2,3,2]],[[4,18,6,1,-1],[6,18,2,1,3]],[[9,7,3,2,-1],[10,7,1,2,3]],[[6,7,8,12,-1],[10,7,4,6,2],[6,13,4,6,2]],[[8,7,3,2,-1],[9,7,1,2,3]],[[8,7,3,6,-1],[9,7,1,6,3]],[[3,16,14,4,-1],[10,16,7,2,2],[3,18,7,2,2]],[[1,14,18,4,-1],[10,14,9,2,2],[1,16,9,2,2]],[[8,7,3,3,-1],[8,8,3,1,3]],[[0,4,20,12,-1],[0,4,10,6,2],[10,10,10,6,2]],[[5,5,10,12,-1],[10,5,5,6,2],[5,11,5,6,2]],[[10,2,4,7,-1],[10,2,2,7,2]],[[8,11,4,3,-1],[8,12,4,1,3]],[[8,12,3,3,-1],[8,13,3,1,3]],[[13,13,5,6,-1],[13,15,5,2,3]],[[7,0,6,6,-1],[9,0,2,6,3]],[[2,13,5,6,-1],[2,15,5,2,3]],[[0,4,2,12,-1],[0,4,1,6,2],[1,10,1,6,2]],[[9,19,3,1,-1],[10,19,1,1,3]],[[18,0,2,6,-1],[18,2,2,2,3]],[[0,3,1,6,-1],[0,5,1,2,3]],[[0,0,3,6,-1],[0,2,3,2,3]],[[17,2,3,7,-1],[18,2,1,7,3]],[[10,3,4,7,-1],[10,3,2,7,2]],[[0,2,3,7,-1],[1,2,1,7,3]],[[6,2,4,8,-1],[8,2,2,8,2]],[[13,0,1,4,-1],[13,2,1,2,2]],[[5,1,12,5,-1],[9,1,4,5,3]],[[6,0,1,4,-1],[6,2,1,2,2]],[[3,1,12,5,-1],[7,1,4,5,3]],[[9,12,3,8,-1],[10,12,1,8,3]],[[7,13,6,1,-1],[9,13,2,1,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[5,16,7,3,-1],[5,17,7,1,3]],[[0,12,20,6,-1],[0,14,20,2,3]],[[4,18,14,2,-1],[4,19,14,1,2]],[[8,12,3,8,-1],[9,12,1,8,3]],[[7,13,3,3,-1],[7,14,3,1,3]],[[5,5,12,10,-1],[11,5,6,5,2],[5,10,6,5,2]],[[8,1,5,10,-1],[8,6,5,5,2]],[[5,4,9,12,-1],[5,10,9,6,2]],[[7,13,6,6,-1],[7,15,6,2,3]],[[8,4,5,16,-1],[8,12,5,8,2]],[[8,12,4,6,-1],[8,15,4,3,2]],[[7,13,2,2,-1],[7,13,1,1,2],[8,14,1,1,2]],[[7,12,2,2,-1],[7,12,1,1,2],[8,13,1,1,2]],[[18,0,2,14,-1],[18,0,1,14,2]],[[12,11,7,2,-1],[12,12,7,1,2]],[[1,18,1,2,-1],[1,19,1,1,2]],[[2,18,1,2,-1],[2,19,1,1,2]],[[9,7,2,1,-1],[9,7,1,1,2]],[[9,6,2,3,-1],[9,6,1,3,2]],[[3,1,2,2,-1],[4,1,1,2,2]],[[3,0,3,2,-1],[3,1,3,1,2]],[[12,10,3,4,-1],[12,12,3,2,2]],[[7,7,8,2,-1],[7,8,8,1,2]],[[8,8,3,4,-1],[8,10,3,2,2]],[[7,12,6,3,-1],[7,13,6,1,3]],[[0,2,10,3,-1],[5,2,5,3,2]],[[0,1,20,6,-1],[0,3,20,2,3]],[[7,6,6,3,-1],[9,6,2,3,3]],[[3,7,14,4,-1],[3,9,14,2,2]],[[5,7,3,6,-1],[5,9,3,2,3]],[[8,8,3,12,-1],[8,12,3,4,3]],[[9,17,6,2,-1],[12,17,3,1,2],[9,18,3,1,2]],[[10,17,4,3,-1],[10,18,4,1,3]],[[4,2,4,2,-1],[4,3,4,1,2]],[[7,3,6,14,-1],[9,3,2,14,3]],[[15,13,1,6,-1],[15,16,1,3,2]],[[13,14,2,6,-1],[13,16,2,2,3]],[[4,11,5,6,-1],[4,14,5,3,2]],[[4,17,4,2,-1],[6,17,2,2,2]],[[0,6,20,2,-1],[0,6,10,2,2]],[[6,5,10,12,-1],[11,5,5,6,2],[6,11,5,6,2]],[[4,0,2,12,-1],[4,0,1,6,2],[5,6,1,6,2]],[[4,1,6,2,-1],[6,1,2,2,3]],[[13,7,2,1,-1],[13,7,1,1,2]],[[5,5,15,6,-1],[5,7,15,2,3]],[[1,10,18,2,-1],[1,10,9,1,2],[10,11,9,1,2]],[[1,6,15,7,-1],[6,6,5,7,3]],[[8,14,4,3,-1],[8,15,4,1,3]],[[9,14,3,3,-1],[9,15,3,1,3]],[[8,14,4,3,-1],[8,15,4,1,3]],[[8,13,3,2,-1],[8,14,3,1,2]],[[15,14,5,3,-1],[15,15,5,1,3]],[[0,14,20,1,-1],[0,14,10,1,2]],[[0,14,6,3,-1],[0,15,6,1,3]],[[5,3,4,2,-1],[5,4,4,1,2]],[[0,6,20,1,-1],[0,6,10,1,2]],[[6,3,10,14,-1],[11,3,5,7,2],[6,10,5,7,2]],[[8,12,4,2,-1],[8,13,4,1,2]],[[6,3,8,6,-1],[6,3,4,3,2],[10,6,4,3,2]],[[13,7,2,1,-1],[13,7,1,1,2]],[[6,3,10,14,-1],[11,3,5,7,2],[6,10,5,7,2]],[[5,7,2,1,-1],[6,7,1,1,2]],[[4,3,10,14,-1],[4,3,5,7,2],[9,10,5,7,2]],[[9,7,2,2,-1],[9,7,1,2,2]],[[0,3,20,1,-1],[0,3,10,1,2]],[[2,1,10,3,-1],[2,2,10,1,3]],[[9,7,2,2,-1],[10,7,1,2,2]],[[9,17,3,2,-1],[10,17,1,2,3]],[[9,7,3,6,-1],[10,7,1,6,3]],[[8,17,3,2,-1],[9,17,1,2,3]],[[8,7,3,6,-1],[9,7,1,6,3]],[[16,3,4,6,-1],[16,5,4,2,3]],[[15,6,2,12,-1],[16,6,1,6,2],[15,12,1,6,2]],[[1,4,18,10,-1],[1,4,9,5,2],[10,9,9,5,2]],[[9,4,2,4,-1],[9,6,2,2,2]],[[12,5,3,2,-1],[12,6,3,1,2]],[[5,12,10,4,-1],[5,14,10,2,2]],[[5,5,3,2,-1],[5,6,3,1,2]],[[4,6,12,6,-1],[8,6,4,6,3]],[[14,4,6,6,-1],[14,6,6,2,3]],[[16,0,4,6,-1],[18,0,2,3,2],[16,3,2,3,2]],[[0,4,6,6,-1],[0,6,6,2,3]],[[0,0,4,6,-1],[0,0,2,3,2],[2,3,2,3,2]],[[12,0,8,5,-1],[12,0,4,5,2]],[[16,0,4,17,-1],[16,0,2,17,2]],[[1,0,18,20,-1],[7,0,6,20,3]],[[6,0,2,5,-1],[7,0,1,5,2]],[[0,6,20,1,-1],[0,6,10,1,2]],[[8,7,6,4,-1],[10,7,2,4,3]],[[1,1,16,4,-1],[1,1,8,2,2],[9,3,8,2,2]],[[7,2,4,2,-1],[7,2,2,1,2],[9,3,2,1,2]],[[7,4,9,3,-1],[7,5,9,1,3]],[[10,4,5,12,-1],[10,10,5,6,2]],[[3,12,2,3,-1],[3,13,2,1,3]],[[8,8,3,5,-1],[9,8,1,5,3]],[[13,9,2,3,-1],[13,9,1,3,2]],[[15,11,2,2,-1],[15,12,2,1,2]],[[5,6,2,3,-1],[5,7,2,1,3]],[[2,11,6,2,-1],[2,12,6,1,2]],[[15,11,4,3,-1],[15,12,4,1,3]],[[16,0,4,17,-1],[16,0,2,17,2]],[[1,11,4,3,-1],[1,12,4,1,3]],[[9,11,1,3,-1],[9,12,1,1,3]],[[10,9,6,7,-1],[10,9,3,7,2]],[[8,15,4,2,-1],[8,16,4,1,2]],[[4,9,6,7,-1],[7,9,3,7,2]],[[9,14,2,3,-1],[9,15,2,1,3]],[[0,2,20,2,-1],[10,2,10,1,2],[0,3,10,1,2]],[[6,7,8,2,-1],[6,8,8,1,2]],[[0,2,20,2,-1],[0,2,10,1,2],[10,3,10,1,2]],[[3,1,2,10,-1],[3,1,1,5,2],[4,6,1,5,2]],[[13,4,1,10,-1],[13,9,1,5,2]],[[9,8,4,3,-1],[9,9,4,1,3]],[[2,11,16,4,-1],[2,11,8,2,2],[10,13,8,2,2]],[[5,1,3,5,-1],[6,1,1,5,3]],[[9,10,2,3,-1],[9,11,2,1,3]],[[9,11,2,2,-1],[9,12,2,1,2]],[[0,10,20,2,-1],[0,11,20,1,2]],[[1,7,6,4,-1],[1,7,3,2,2],[4,9,3,2,2]],[[12,0,8,8,-1],[16,0,4,4,2],[12,4,4,4,2]],[[14,1,6,4,-1],[16,1,2,4,3]],[[6,3,2,14,-1],[6,10,2,7,2]],[[6,1,7,12,-1],[6,7,7,6,2]],[[5,0,15,5,-1],[10,0,5,5,3]],[[15,0,4,10,-1],[15,0,2,10,2]],[[1,0,18,3,-1],[7,0,6,3,3]],[[0,0,17,2,-1],[0,1,17,1,2]],[[10,0,3,3,-1],[11,0,1,3,3]],[[10,0,3,12,-1],[11,0,1,12,3]],[[1,3,4,16,-1],[1,3,2,8,2],[3,11,2,8,2]],[[7,0,3,3,-1],[8,0,1,3,3]],[[9,13,2,6,-1],[9,16,2,3,2]],[[9,0,6,13,-1],[11,0,2,13,3]],[[7,7,3,2,-1],[8,7,1,2,3]],[[8,2,1,12,-1],[8,6,1,4,3]],[[4,10,12,6,-1],[10,10,6,3,2],[4,13,6,3,2]],[[13,5,2,3,-1],[13,6,2,1,3]],[[4,10,12,6,-1],[4,10,6,3,2],[10,13,6,3,2]],[[5,5,2,3,-1],[5,6,2,1,3]],[[8,6,6,7,-1],[10,6,2,7,3]],[[9,6,2,4,-1],[9,6,1,4,2]],[[6,6,6,7,-1],[8,6,2,7,3]],[[9,6,2,4,-1],[10,6,1,4,2]],[[12,9,2,3,-1],[12,9,1,3,2]],[[0,6,20,1,-1],[0,6,10,1,2]],[[5,7,10,2,-1],[10,7,5,2,2]],[[1,16,4,3,-1],[1,17,4,1,3]],[[12,4,3,3,-1],[12,5,3,1,3]],[[10,3,5,3,-1],[10,4,5,1,3]],[[3,9,14,8,-1],[3,9,7,4,2],[10,13,7,4,2]],[[6,8,8,10,-1],[6,8,4,5,2],[10,13,4,5,2]],[[12,4,3,3,-1],[12,5,3,1,3]],[[10,3,5,3,-1],[10,4,5,1,3]],[[5,4,3,3,-1],[5,5,3,1,3]],[[5,3,5,3,-1],[5,4,5,1,3]],[[13,16,2,3,-1],[13,17,2,1,3]],[[0,5,20,6,-1],[0,7,20,2,3]],[[3,14,3,3,-1],[3,15,3,1,3]],[[7,15,5,3,-1],[7,16,5,1,3]],[[12,9,2,3,-1],[12,9,1,3,2]],[[15,13,2,6,-1],[15,13,1,6,2]],[[6,9,2,3,-1],[7,9,1,3,2]],[[3,13,2,6,-1],[4,13,1,6,2]],[[11,4,2,4,-1],[11,4,1,4,2]],[[13,4,2,5,-1],[13,4,1,5,2]],[[7,4,2,4,-1],[8,4,1,4,2]],[[5,4,2,5,-1],[6,4,1,5,2]],[[19,6,1,2,-1],[19,7,1,1,2]],[[12,7,8,13,-1],[12,7,4,13,2]],[[0,6,1,2,-1],[0,7,1,1,2]],[[6,15,4,3,-1],[6,16,4,1,3]],[[11,8,2,2,-1],[11,9,2,1,2]],[[11,7,2,4,-1],[11,7,1,4,2]],[[4,13,2,3,-1],[4,14,2,1,3]],[[0,17,18,3,-1],[6,17,6,3,3]],[[1,0,18,5,-1],[7,0,6,5,3]],[[5,7,3,4,-1],[5,9,3,2,2]],[[10,6,2,2,-1],[10,6,1,2,2]],[[6,4,14,4,-1],[13,4,7,2,2],[6,6,7,2,2]],[[5,16,6,4,-1],[5,16,3,2,2],[8,18,3,2,2]],[[7,15,2,4,-1],[7,17,2,2,2]],[[8,5,5,14,-1],[8,12,5,7,2]],[[9,9,2,2,-1],[9,10,2,1,2]],[[7,5,3,7,-1],[8,5,1,7,3]],[[0,0,3,9,-1],[0,3,3,3,3]],[[8,6,8,8,-1],[12,6,4,4,2],[8,10,4,4,2]],[[4,8,13,2,-1],[4,9,13,1,2]],[[4,3,6,1,-1],[6,3,2,1,3]],[[9,1,2,6,-1],[9,3,2,2,3]],[[10,5,6,4,-1],[12,5,2,4,3]],[[9,5,2,12,-1],[9,9,2,4,3]],[[8,14,4,3,-1],[8,15,4,1,3]],[[8,12,4,3,-1],[8,13,4,1,3]],[[10,3,6,7,-1],[12,3,2,7,3]],[[3,10,16,6,-1],[3,12,16,2,3]],[[5,5,3,10,-1],[5,10,3,5,2]],[[6,10,3,6,-1],[6,13,3,3,2]],[[17,2,2,12,-1],[17,2,1,12,2]],[[16,6,2,14,-1],[16,13,2,7,2]],[[3,11,12,9,-1],[3,14,12,3,3]],[[0,2,4,12,-1],[2,2,2,12,2]],[[18,0,2,18,-1],[18,0,1,18,2]],[[16,12,3,2,-1],[16,13,3,1,2]],[[0,2,2,15,-1],[1,2,1,15,2]],[[1,10,2,4,-1],[1,12,2,2,2]],[[11,1,2,18,-1],[11,1,1,18,2]],[[3,2,14,2,-1],[10,2,7,1,2],[3,3,7,1,2]],[[7,1,2,18,-1],[8,1,1,18,2]],[[6,1,8,12,-1],[6,7,8,6,2]],[[8,14,4,3,-1],[8,15,4,1,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[0,13,5,2,-1],[0,14,5,1,2]],[[9,0,2,6,-1],[9,0,1,3,2],[10,3,1,3,2]],[[9,0,2,6,-1],[10,0,1,3,2],[9,3,1,3,2]],[[9,7,3,6,-1],[10,7,1,6,3]],[[9,0,2,6,-1],[9,0,1,3,2],[10,3,1,3,2]],[[8,7,3,6,-1],[9,7,1,6,3]],[[9,6,2,6,-1],[9,6,1,6,2]],[[9,4,4,3,-1],[9,4,2,3,2]],[[0,4,4,3,-1],[0,5,4,1,3]],[[8,7,4,2,-1],[8,8,4,1,2]],[[10,6,6,3,-1],[12,6,2,3,3]],[[9,6,3,12,-1],[9,10,3,4,3]],[[5,4,2,3,-1],[5,5,2,1,3]],[[5,6,1,3,-1],[5,7,1,1,3]],[[9,17,3,2,-1],[10,17,1,2,3]],[[0,7,20,2,-1],[0,8,20,1,2]],[[4,3,6,7,-1],[6,3,2,7,3]],[[5,10,6,10,-1],[5,10,3,5,2],[8,15,3,5,2]],[[9,17,3,2,-1],[10,17,1,2,3]],[[9,10,2,2,-1],[9,11,2,1,2]],[[8,17,3,2,-1],[9,17,1,2,3]],[[5,6,1,3,-1],[5,7,1,1,3]],[[0,1,20,2,-1],[10,1,10,1,2],[0,2,10,1,2]],[[14,2,6,9,-1],[14,5,6,3,3]],[[5,3,3,2,-1],[5,4,3,1,2]],[[5,4,4,2,-1],[7,4,2,2,2]],[[14,2,6,9,-1],[14,5,6,3,3]],[[0,12,20,6,-1],[0,14,20,2,3]],[[2,2,16,4,-1],[2,2,8,2,2],[10,4,8,2,2]],[[7,12,5,3,-1],[7,13,5,1,3]],[[14,9,6,10,-1],[14,9,3,10,2]],[[16,6,3,2,-1],[16,7,3,1,2]],[[0,9,6,10,-1],[3,9,3,10,2]],[[0,16,5,2,-1],[0,17,5,1,2]],[[9,12,2,3,-1],[9,13,2,1,3]],[[9,7,2,12,-1],[9,11,2,4,3]],[[3,2,6,2,-1],[5,2,2,2,3]],[[4,1,1,2,-1],[4,2,1,1,2]],[[11,15,1,2,-1],[11,16,1,1,2]],[[3,1,16,2,-1],[11,1,8,1,2],[3,2,8,1,2]],[[3,6,2,2,-1],[3,6,1,1,2],[4,7,1,1,2]],[[5,11,10,6,-1],[5,11,5,3,2],[10,14,5,3,2]],[[10,11,4,6,-1],[10,14,4,3,2]],[[14,9,6,11,-1],[16,9,2,11,3]],[[0,9,6,11,-1],[2,9,2,11,3]],[[2,11,16,6,-1],[2,11,8,3,2],[10,14,8,3,2]],[[12,0,8,10,-1],[16,0,4,5,2],[12,5,4,5,2]],[[14,2,6,4,-1],[16,2,2,4,3]],[[0,0,8,10,-1],[0,0,4,5,2],[4,5,4,5,2]],[[0,2,6,4,-1],[2,2,2,4,3]],[[4,9,15,2,-1],[9,9,5,2,3]],[[12,3,4,8,-1],[14,3,2,4,2],[12,7,2,4,2]],[[9,2,2,9,-1],[10,2,1,9,2]],[[0,2,20,1,-1],[10,2,10,1,2]],[[16,1,4,5,-1],[16,1,2,5,2]],[[16,0,4,6,-1],[16,3,4,3,2]],[[4,3,6,4,-1],[6,3,2,4,3]],[[0,0,18,5,-1],[6,0,6,5,3]],[[6,2,12,14,-1],[12,2,6,7,2],[6,9,6,7,2]],[[11,8,3,5,-1],[12,8,1,5,3]],[[5,12,2,2,-1],[5,13,2,1,2]],[[5,10,4,3,-1],[7,10,2,3,2]],[[4,9,15,2,-1],[9,9,5,2,3]],[[10,7,6,2,-1],[12,7,2,2,3]],[[1,9,15,2,-1],[6,9,5,2,3]],[[5,0,2,10,-1],[5,0,1,5,2],[6,5,1,5,2]],[[0,0,20,14,-1],[0,7,20,7,2]],[[12,7,8,4,-1],[12,7,4,4,2]],[[0,7,8,4,-1],[4,7,4,4,2]],[[8,1,3,3,-1],[9,1,1,3,3]],[[9,7,3,4,-1],[10,7,1,4,3]],[[9,9,3,1,-1],[10,9,1,1,3]],[[8,9,3,2,-1],[8,10,3,1,2]],[[8,4,2,8,-1],[8,4,1,4,2],[9,8,1,4,2]],[[5,8,12,3,-1],[5,9,12,1,3]],[[11,14,1,3,-1],[11,15,1,1,3]],[[6,10,3,6,-1],[6,12,3,2,3]],[[4,17,8,3,-1],[4,18,8,1,3]],[[17,6,2,3,-1],[17,7,2,1,3]],[[9,12,2,2,-1],[10,12,1,1,2],[9,13,1,1,2]],[[9,13,2,4,-1],[9,13,1,2,2],[10,15,1,2,2]],[[9,11,2,3,-1],[9,12,2,1,3]],[[5,5,12,10,-1],[11,5,6,5,2],[5,10,6,5,2]],[[6,3,12,12,-1],[12,3,6,6,2],[6,9,6,6,2]],[[5,7,2,2,-1],[5,7,1,1,2],[6,8,1,1,2]],[[4,3,3,2,-1],[5,3,1,2,3]],[[6,2,12,14,-1],[12,2,6,7,2],[6,9,6,7,2]],[[5,2,12,3,-1],[9,2,4,3,3]],[[1,1,18,17,-1],[7,1,6,17,3]],[[0,9,10,1,-1],[5,9,5,1,2]],[[16,8,4,3,-1],[16,9,4,1,3]],[[7,13,6,6,-1],[7,16,6,3,2]],[[6,14,1,6,-1],[6,16,1,2,3]],[[6,17,4,2,-1],[6,18,4,1,2]],[[10,18,6,2,-1],[13,18,3,1,2],[10,19,3,1,2]],[[16,8,1,3,-1],[16,9,1,1,3]],[[8,13,4,3,-1],[8,14,4,1,3]],[[9,15,1,2,-1],[9,16,1,1,2]],[[13,0,3,12,-1],[14,0,1,12,3]],[[15,11,1,3,-1],[15,12,1,1,3]],[[8,15,3,3,-1],[8,16,3,1,3]],[[4,0,3,12,-1],[5,0,1,12,3]],[[9,7,3,3,-1],[10,7,1,3,3]],[[9,9,3,1,-1],[10,9,1,1,3]],[[2,2,12,14,-1],[2,2,6,7,2],[8,9,6,7,2]],[[4,2,12,3,-1],[8,2,4,3,3]],[[18,18,2,2,-1],[18,18,1,2,2]],[[17,2,3,8,-1],[18,2,1,8,3]],[[0,18,2,2,-1],[1,18,1,2,2]],[[6,11,2,6,-1],[6,14,2,3,2]],[[13,10,5,6,-1],[13,12,5,2,3]],[[5,8,15,3,-1],[5,9,15,1,3]],[[2,10,5,6,-1],[2,12,5,2,3]],[[0,8,15,3,-1],[0,9,15,1,3]],[[16,2,3,1,-1],[17,2,1,1,3]],[[17,4,3,2,-1],[18,4,1,2,3]],[[0,8,8,12,-1],[0,8,4,6,2],[4,14,4,6,2]],[[1,7,8,6,-1],[1,7,4,3,2],[5,10,4,3,2]],[[14,1,6,2,-1],[16,1,2,2,3]],[[15,0,4,4,-1],[17,0,2,2,2],[15,2,2,2,2]],[[1,1,4,11,-1],[3,1,2,11,2]],[[5,5,1,8,-1],[5,9,1,4,2]],[[7,7,6,1,-1],[9,7,2,1,3]],[[4,7,12,2,-1],[8,7,4,2,3]],[[8,4,4,4,-1],[8,6,4,2,2]],[[2,4,9,1,-1],[5,4,3,1,3]],[[9,12,2,8,-1],[9,16,2,4,2]],[[3,8,14,12,-1],[3,14,14,6,2]],[[6,13,7,3,-1],[6,14,7,1,3]],[[5,9,6,3,-1],[7,9,2,3,3]],[[12,1,6,3,-1],[12,2,6,1,3]],[[8,12,6,2,-1],[8,13,6,1,2]],[[0,2,18,2,-1],[0,2,9,1,2],[9,3,9,1,2]],[[6,10,3,6,-1],[6,13,3,3,2]],[[14,0,6,6,-1],[14,0,3,6,2]],[[15,0,5,8,-1],[15,4,5,4,2]],[[7,16,6,4,-1],[9,16,2,4,3]],[[2,11,14,4,-1],[2,11,7,2,2],[9,13,7,2,2]],[[14,10,6,10,-1],[14,10,3,10,2]],[[9,8,10,12,-1],[14,8,5,6,2],[9,14,5,6,2]],[[0,10,6,10,-1],[3,10,3,10,2]],[[1,8,10,12,-1],[1,8,5,6,2],[6,14,5,6,2]],[[9,3,6,1,-1],[11,3,2,1,3]],[[7,4,6,3,-1],[9,4,2,3,3]],[[5,3,6,1,-1],[7,3,2,1,3]],[[4,5,6,3,-1],[6,5,2,3,3]],[[9,16,3,3,-1],[9,17,3,1,3]],[[8,14,6,3,-1],[8,15,6,1,3]],[[6,0,8,12,-1],[6,0,4,6,2],[10,6,4,6,2]],[[4,12,2,3,-1],[4,13,2,1,3]],[[12,16,6,3,-1],[12,17,6,1,3]],[[7,12,7,2,-1],[7,13,7,1,2]],[[2,16,6,3,-1],[2,17,6,1,3]],[[0,7,16,6,-1],[0,10,16,3,2]],[[9,7,3,3,-1],[10,7,1,3,3]],[[9,7,3,5,-1],[10,7,1,5,3]],[[0,5,20,10,-1],[0,5,10,5,2],[10,10,10,5,2]],[[3,1,4,2,-1],[5,1,2,2,2]],[[7,6,8,10,-1],[11,6,4,5,2],[7,11,4,5,2]],[[17,6,3,2,-1],[17,7,3,1,2]],[[5,6,8,10,-1],[5,6,4,5,2],[9,11,4,5,2]],[[5,12,10,6,-1],[5,14,10,2,3]],[[9,7,3,3,-1],[10,7,1,3,3]],[[10,3,2,6,-1],[11,3,1,3,2],[10,6,1,3,2]],[[0,4,3,3,-1],[0,5,3,1,3]],[[3,16,8,4,-1],[3,16,4,2,2],[7,18,4,2,2]],[[8,13,5,2,-1],[8,14,5,1,2]],[[8,7,4,12,-1],[8,11,4,4,3]],[[5,9,2,2,-1],[6,9,1,2,2]],[[9,15,2,3,-1],[9,16,2,1,3]],[[13,9,2,3,-1],[13,9,1,3,2]],[[14,0,6,17,-1],[16,0,2,17,3]],[[5,10,2,2,-1],[6,10,1,2,2]],[[2,9,9,1,-1],[5,9,3,1,3]],[[9,11,2,3,-1],[9,12,2,1,3]],[[7,11,6,3,-1],[7,12,6,1,3]],[[0,6,3,2,-1],[0,7,3,1,2]],[[7,0,6,1,-1],[9,0,2,1,3]],[[9,16,3,3,-1],[9,17,3,1,3]],[[2,13,17,6,-1],[2,16,17,3,2]],[[1,3,3,7,-1],[2,3,1,7,3]],[[1,1,6,4,-1],[3,1,2,4,3]],[[14,1,6,5,-1],[14,1,3,5,2]],[[13,2,3,2,-1],[13,3,3,1,2]],[[0,1,6,5,-1],[3,1,3,5,2]],[[2,3,2,6,-1],[2,5,2,2,3]],[[9,10,3,2,-1],[9,11,3,1,2]],[[8,13,4,3,-1],[8,14,4,1,3]],[[6,3,3,1,-1],[7,3,1,1,3]],[[8,2,3,12,-1],[8,6,3,4,3]],[[11,12,1,2,-1],[11,13,1,1,2]],[[11,12,2,2,-1],[12,12,1,1,2],[11,13,1,1,2]],[[5,5,2,2,-1],[5,6,2,1,2]],[[5,4,1,3,-1],[5,5,1,1,3]],[[3,11,16,4,-1],[11,11,8,2,2],[3,13,8,2,2]],[[0,10,20,3,-1],[0,11,20,1,3]],[[1,11,16,4,-1],[1,11,8,2,2],[9,13,8,2,2]],[[4,2,4,2,-1],[4,3,4,1,2]],[[12,6,2,2,-1],[13,6,1,1,2],[12,7,1,1,2]],[[12,11,6,6,-1],[12,13,6,2,3]],[[6,6,2,2,-1],[6,6,1,1,2],[7,7,1,1,2]],[[6,4,4,16,-1],[8,4,2,16,2]],[[11,18,3,2,-1],[11,19,3,1,2]],[[9,17,6,2,-1],[12,17,3,1,2],[9,18,3,1,2]],[[2,13,5,2,-1],[2,14,5,1,2]],[[3,15,2,2,-1],[3,16,2,1,2]],[[9,7,3,3,-1],[10,7,1,3,3]],[[9,6,2,6,-1],[9,6,1,6,2]],[[1,14,7,6,-1],[1,16,7,2,3]],[[8,1,2,11,-1],[9,1,1,11,2]],[[9,7,2,4,-1],[9,7,1,4,2]],[[11,10,2,1,-1],[11,10,1,1,2]],[[0,3,3,9,-1],[1,3,1,9,3]],[[0,3,3,6,-1],[0,5,3,2,3]],[[11,15,2,2,-1],[12,15,1,1,2],[11,16,1,1,2]],[[11,14,2,2,-1],[12,14,1,1,2],[11,15,1,1,2]],[[7,15,2,2,-1],[7,15,1,1,2],[8,16,1,1,2]],[[7,14,2,2,-1],[7,14,1,1,2],[8,15,1,1,2]],[[8,13,4,6,-1],[10,13,2,3,2],[8,16,2,3,2]],[[2,14,16,4,-1],[10,14,8,2,2],[2,16,8,2,2]],[[9,8,2,2,-1],[9,9,2,1,2]],[[7,7,5,3,-1],[7,8,5,1,3]],[[7,5,6,2,-1],[9,5,2,2,3]],[[9,1,6,18,-1],[11,1,2,18,3]],[[8,6,3,4,-1],[9,6,1,4,3]],[[8,5,2,4,-1],[8,5,1,2,2],[9,7,1,2,2]],[[9,13,2,6,-1],[10,13,1,3,2],[9,16,1,3,2]],[[11,0,3,18,-1],[12,0,1,18,3]],[[6,0,3,18,-1],[7,0,1,18,3]],[[5,15,4,2,-1],[7,15,2,2,2]],[[1,9,18,1,-1],[7,9,6,1,3]],[[0,0,20,3,-1],[0,1,20,1,3]],[[9,6,2,4,-1],[10,6,1,4,2]],[[6,10,6,2,-1],[8,10,2,2,3]],[[0,7,20,1,-1],[0,7,10,1,2]],[[11,3,5,4,-1],[11,5,5,2,2]],[[5,7,10,1,-1],[10,7,5,1,2]],[[8,10,3,3,-1],[8,11,3,1,3]],[[2,0,16,8,-1],[10,0,8,4,2],[2,4,8,4,2]],[[11,0,9,10,-1],[11,5,9,5,2]],[[0,2,8,18,-1],[4,2,4,18,2]],[[0,0,2,6,-1],[0,2,2,2,3]],[[6,0,9,2,-1],[6,1,9,1,2]],[[4,1,12,2,-1],[4,2,12,1,2]],[[2,1,16,14,-1],[2,8,16,7,2]],[[5,1,8,12,-1],[5,7,8,6,2]],[[9,11,2,2,-1],[9,12,2,1,2]],[[9,10,5,6,-1],[9,12,5,2,3]],[[3,0,13,8,-1],[3,4,13,4,2]],[[6,7,5,8,-1],[6,11,5,4,2]],[[9,5,2,3,-1],[9,6,2,1,3]],[[6,8,8,3,-1],[6,9,8,1,3]],[[2,2,7,6,-1],[2,5,7,3,2]],[[2,1,14,4,-1],[2,1,7,2,2],[9,3,7,2,2]],[[11,14,1,3,-1],[11,15,1,1,3]],[[6,15,8,2,-1],[6,16,8,1,2]],[[8,14,1,3,-1],[8,15,1,1,3]],[[8,11,2,8,-1],[8,15,2,4,2]],[[6,15,8,2,-1],[6,16,8,1,2]],[[7,16,8,3,-1],[7,17,8,1,3]],[[0,16,2,2,-1],[0,17,2,1,2]],[[1,16,8,4,-1],[1,16,4,2,2],[5,18,4,2,2]],[[2,9,16,3,-1],[2,10,16,1,3]],[[13,11,2,4,-1],[13,11,1,4,2]],[[0,13,16,6,-1],[0,15,16,2,3]],[[5,11,2,4,-1],[6,11,1,4,2]],[[18,2,2,18,-1],[19,2,1,9,2],[18,11,1,9,2]],[[19,7,1,9,-1],[19,10,1,3,3]],[[0,2,2,18,-1],[0,2,1,9,2],[1,11,1,9,2]],[[0,7,1,9,-1],[0,10,1,3,3]],[[14,12,2,2,-1],[14,13,2,1,2]],[[11,14,2,3,-1],[11,15,2,1,3]],[[7,8,6,2,-1],[7,9,6,1,2]],[[7,12,4,6,-1],[7,12,2,3,2],[9,15,2,3,2]],[[8,13,5,3,-1],[8,14,5,1,3]],[[12,14,2,2,-1],[13,14,1,1,2],[12,15,1,1,2]],[[7,13,6,3,-1],[7,14,6,1,3]],[[7,13,5,2,-1],[7,14,5,1,2]],[[2,10,16,4,-1],[10,10,8,2,2],[2,12,8,2,2]],[[7,0,6,6,-1],[9,0,2,6,3]],[[7,1,6,3,-1],[7,2,6,1,3]],[[0,12,6,2,-1],[0,13,6,1,2]],[[6,3,11,2,-1],[6,4,11,1,2]],[[12,0,8,6,-1],[16,0,4,3,2],[12,3,4,3,2]],[[8,12,1,2,-1],[8,13,1,1,2]],[[8,8,1,12,-1],[8,12,1,4,3]],[[11,11,2,2,-1],[12,11,1,1,2],[11,12,1,1,2]],[[12,7,3,13,-1],[13,7,1,13,3]],[[7,11,2,2,-1],[7,11,1,1,2],[8,12,1,1,2]],[[3,13,1,3,-1],[3,14,1,1,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[11,11,2,1,-1],[11,11,1,1,2]],[[1,10,5,9,-1],[1,13,5,3,3]],[[4,8,6,4,-1],[6,8,2,4,3]],[[13,12,1,4,-1],[13,14,1,2,2]],[[11,3,4,14,-1],[13,3,2,7,2],[11,10,2,7,2]],[[6,12,1,4,-1],[6,14,1,2,2]],[[5,3,4,14,-1],[5,3,2,7,2],[7,10,2,7,2]],[[10,18,3,2,-1],[11,18,1,2,3]],[[9,12,3,3,-1],[9,13,3,1,3]],[[2,2,12,6,-1],[2,2,6,3,2],[8,5,6,3,2]],[[6,6,6,2,-1],[9,6,3,2,2]],[[1,0,18,12,-1],[7,0,6,12,3]],[[5,7,6,4,-1],[5,7,3,2,2],[8,9,3,2,2]],[[5,7,10,4,-1],[5,9,10,2,2]],[[7,7,6,4,-1],[9,7,2,4,3]],[[9,5,2,2,-1],[9,6,2,1,2]],[[9,9,2,2,-1],[9,10,2,1,2]],[[6,17,8,3,-1],[6,18,8,1,3]],[[9,17,6,2,-1],[12,17,3,1,2],[9,18,3,1,2]],[[4,12,2,2,-1],[4,13,2,1,2]],[[3,12,9,2,-1],[3,13,9,1,2]],[[8,3,6,1,-1],[10,3,2,1,3]],[[9,3,4,6,-1],[11,3,2,3,2],[9,6,2,3,2]],[[0,3,6,5,-1],[3,3,3,5,2]],[[2,0,2,18,-1],[2,6,2,6,3]],[[14,2,4,9,-1],[14,5,4,3,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[2,2,4,9,-1],[2,5,4,3,3]],[[7,18,3,2,-1],[8,18,1,2,3]],[[10,14,3,3,-1],[10,15,3,1,3]],[[10,12,2,6,-1],[10,15,2,3,2]],[[7,5,3,6,-1],[7,7,3,2,3]],[[3,3,6,2,-1],[3,4,6,1,2]],[[8,4,7,3,-1],[8,5,7,1,3]],[[13,6,2,3,-1],[13,7,2,1,3]],[[8,8,2,12,-1],[8,12,2,4,3]],[[5,4,8,14,-1],[5,4,4,7,2],[9,11,4,7,2]],[[0,1,20,8,-1],[10,1,10,4,2],[0,5,10,4,2]],[[4,0,12,2,-1],[4,1,12,1,2]],[[0,1,20,8,-1],[0,1,10,4,2],[10,5,10,4,2]],[[4,0,12,2,-1],[4,1,12,1,2]],[[9,5,6,3,-1],[9,5,3,3,2]],[[8,13,10,6,-1],[8,15,10,2,3]],[[5,5,6,3,-1],[8,5,3,3,2]],[[6,3,6,1,-1],[8,3,2,1,3]],[[11,18,9,2,-1],[14,18,3,2,3]],[[13,11,6,7,-1],[13,11,3,7,2]],[[4,6,12,10,-1],[4,6,6,5,2],[10,11,6,5,2]],[[8,17,3,3,-1],[9,17,1,3,3]],[[11,18,9,2,-1],[14,18,3,2,3]],[[13,11,6,8,-1],[13,11,3,8,2]],[[4,16,2,2,-1],[4,17,2,1,2]],[[7,15,4,4,-1],[7,17,4,2,2]],[[12,4,3,3,-1],[12,5,3,1,3]],[[13,6,2,3,-1],[13,7,2,1,3]],[[5,11,6,1,-1],[7,11,2,1,3]],[[7,10,3,1,-1],[8,10,1,1,3]],[[0,12,20,4,-1],[0,14,20,2,2]],[[10,2,3,2,-1],[10,3,3,1,2]],[[5,4,3,3,-1],[5,5,3,1,3]],[[5,5,4,3,-1],[5,6,4,1,3]],[[8,8,4,3,-1],[8,9,4,1,3]],[[10,4,2,12,-1],[10,8,2,4,3]],[[0,3,4,3,-1],[0,4,4,1,3]],[[1,3,2,3,-1],[1,4,2,1,3]],[[16,1,4,11,-1],[16,1,2,11,2]],[[18,2,2,16,-1],[19,2,1,8,2],[18,10,1,8,2]],[[1,8,6,12,-1],[3,8,2,12,3]],[[7,2,6,2,-1],[7,2,3,1,2],[10,3,3,1,2]],[[12,4,8,2,-1],[16,4,4,1,2],[12,5,4,1,2]],[[10,6,6,2,-1],[12,6,2,2,3]],[[0,4,8,2,-1],[0,4,4,1,2],[4,5,4,1,2]],[[1,3,3,5,-1],[2,3,1,5,3]],[[16,3,4,6,-1],[16,5,4,2,3]],[[8,6,4,3,-1],[8,7,4,1,3]],[[8,14,1,3,-1],[8,15,1,1,3]],[[4,11,1,2,-1],[4,12,1,1,2]],[[8,14,6,3,-1],[8,15,6,1,3]],[[7,15,7,3,-1],[7,16,7,1,3]],[[9,12,2,8,-1],[9,16,2,4,2]],[[4,6,6,2,-1],[6,6,2,2,3]],[[12,7,4,2,-1],[12,8,4,1,2]],[[5,3,13,10,-1],[5,8,13,5,2]],[[4,7,4,2,-1],[4,8,4,1,2]],[[0,8,16,2,-1],[0,8,8,1,2],[8,9,8,1,2]],[[11,8,2,5,-1],[11,8,1,5,2]],[[10,0,6,13,-1],[10,0,3,13,2]],[[1,6,4,2,-1],[1,7,4,1,2]],[[4,3,2,1,-1],[5,3,1,1,2]],[[11,8,2,5,-1],[11,8,1,5,2]],[[12,10,4,8,-1],[12,10,2,8,2]],[[7,8,2,5,-1],[8,8,1,5,2]],[[4,10,4,8,-1],[6,10,2,8,2]],[[6,7,9,12,-1],[9,7,3,12,3]],[[11,13,2,3,-1],[11,13,1,3,2]],[[7,10,6,10,-1],[10,10,3,10,2]],[[8,11,4,8,-1],[8,11,2,4,2],[10,15,2,4,2]],[[16,1,4,11,-1],[16,1,2,11,2]],[[18,2,2,4,-1],[18,2,1,4,2]],[[5,6,6,2,-1],[5,6,3,1,2],[8,7,3,1,2]],[[5,4,1,3,-1],[5,5,1,1,3]],[[11,1,4,14,-1],[11,1,2,14,2]],[[4,2,12,3,-1],[8,2,4,3,3]],[[5,1,4,14,-1],[7,1,2,14,2]],[[7,3,6,2,-1],[9,3,2,2,3]],[[2,0,18,4,-1],[8,0,6,4,3]],[[9,5,2,10,-1],[9,10,2,5,2]],[[8,6,3,4,-1],[9,6,1,4,3]],[[5,5,9,11,-1],[8,5,3,11,3]],[[10,6,3,5,-1],[11,6,1,5,3]],[[8,9,6,5,-1],[8,9,3,5,2]],[[7,6,3,5,-1],[8,6,1,5,3]],[[6,10,6,3,-1],[9,10,3,3,2]],[[10,0,3,7,-1],[11,0,1,7,3]],[[0,3,20,12,-1],[0,9,20,6,2]],[[9,7,2,2,-1],[10,7,1,2,2]],[[5,9,4,1,-1],[7,9,2,1,2]],[[13,13,3,2,-1],[13,14,3,1,2]],[[16,9,4,6,-1],[16,9,2,6,2]],[[7,15,6,3,-1],[7,16,6,1,3]],[[6,16,7,3,-1],[6,17,7,1,3]],[[11,14,9,6,-1],[11,16,9,2,3]],[[19,14,1,3,-1],[19,15,1,1,3]],[[0,9,6,6,-1],[3,9,3,6,2]],[[0,19,9,1,-1],[3,19,3,1,3]],[[11,14,9,6,-1],[11,16,9,2,3]],[[12,12,6,6,-1],[12,14,6,2,3]],[[1,14,8,6,-1],[1,16,8,2,3]],[[8,1,3,2,-1],[9,1,1,2,3]],[[18,2,2,4,-1],[18,2,1,4,2]],[[14,0,6,3,-1],[16,0,2,3,3]],[[0,2,2,4,-1],[1,2,1,4,2]],[[0,0,6,3,-1],[2,0,2,3,3]],[[9,0,3,2,-1],[10,0,1,2,3]],[[12,1,2,2,-1],[12,1,1,2,2]],[[8,0,3,2,-1],[9,0,1,2,3]],[[6,1,2,2,-1],[7,1,1,2,2]],[[10,8,2,3,-1],[10,9,2,1,3]],[[13,15,6,2,-1],[13,16,6,1,2]],[[8,12,2,2,-1],[8,12,1,1,2],[9,13,1,1,2]],[[8,15,3,5,-1],[9,15,1,5,3]],[[8,6,4,12,-1],[8,12,4,6,2]],[[7,6,7,8,-1],[7,10,7,4,2]],[[0,11,8,2,-1],[0,12,8,1,2]],[[8,11,2,2,-1],[8,11,1,1,2],[9,12,1,1,2]],[[7,7,12,1,-1],[11,7,4,1,3]],[[10,8,3,2,-1],[11,8,1,2,3]],[[1,7,12,1,-1],[5,7,4,1,3]],[[6,5,8,2,-1],[6,5,4,1,2],[10,6,4,1,2]],[[9,10,3,10,-1],[10,10,1,10,3]],[[16,0,2,4,-1],[16,0,1,4,2]],[[8,10,3,10,-1],[9,10,1,10,3]],[[9,10,2,3,-1],[9,11,2,1,3]],[[8,9,4,2,-1],[10,9,2,1,2],[8,10,2,1,2]],[[12,14,7,6,-1],[12,16,7,2,3]],[[6,1,3,1,-1],[7,1,1,1,3]],[[2,0,2,4,-1],[3,0,1,4,2]],[[11,11,2,2,-1],[12,11,1,1,2],[11,12,1,1,2]],[[12,12,6,6,-1],[12,14,6,2,3]],[[1,0,6,10,-1],[1,0,3,5,2],[4,5,3,5,2]],[[3,0,2,9,-1],[3,3,2,3,3]],[[14,13,3,2,-1],[14,14,3,1,2]],[[15,2,3,2,-1],[15,3,3,1,2]],[[2,13,5,2,-1],[2,14,5,1,2]],[[3,4,12,10,-1],[3,4,6,5,2],[9,9,6,5,2]],[[5,1,14,6,-1],[5,3,14,2,3]],[[15,3,3,2,-1],[15,4,3,1,2]],[[7,11,2,2,-1],[7,11,1,1,2],[8,12,1,1,2]],[[2,14,6,6,-1],[2,16,6,2,3]],[[6,13,8,3,-1],[6,14,8,1,3]],[[1,19,18,1,-1],[7,19,6,1,3]],[[8,12,1,6,-1],[8,15,1,3,2]],[[0,0,14,15,-1],[0,5,14,5,3]],[[3,0,16,8,-1],[3,4,16,4,2]],[[6,1,8,12,-1],[6,7,8,6,2]],[[5,3,3,3,-1],[6,3,1,3,3]],[[5,1,3,4,-1],[6,1,1,4,3]],[[15,14,4,6,-1],[17,14,2,3,2],[15,17,2,3,2]],[[12,11,6,8,-1],[15,11,3,4,2],[12,15,3,4,2]],[[8,7,2,4,-1],[9,7,1,4,2]],[[6,11,3,1,-1],[7,11,1,1,3]],[[12,3,2,14,-1],[12,3,1,14,2]],[[12,11,6,2,-1],[15,11,3,1,2],[12,12,3,1,2]],[[0,2,5,2,-1],[0,3,5,1,2]],[[0,0,15,1,-1],[5,0,5,1,3]],[[12,11,6,2,-1],[15,11,3,1,2],[12,12,3,1,2]],[[10,5,2,2,-1],[10,5,1,2,2]],[[9,7,2,2,-1],[10,7,1,2,2]],[[9,0,2,10,-1],[9,0,1,5,2],[10,5,1,5,2]],[[18,14,2,2,-1],[18,15,2,1,2]],[[13,11,4,9,-1],[13,14,4,3,3]],[[8,13,2,2,-1],[8,13,1,1,2],[9,14,1,1,2]],[[7,8,4,3,-1],[7,9,4,1,3]],[[8,9,4,2,-1],[8,10,4,1,2]],[[13,12,4,2,-1],[13,13,4,1,2]],[[6,14,2,2,-1],[6,14,1,1,2],[7,15,1,1,2]],[[0,14,2,2,-1],[0,15,2,1,2]],[[7,13,6,3,-1],[7,14,6,1,3]],[[7,9,10,6,-1],[7,11,10,2,3]],[[2,9,12,4,-1],[6,9,4,4,3]],[[7,9,6,11,-1],[10,9,3,11,2]],[[9,7,2,3,-1],[9,8,2,1,3]],[[9,14,4,3,-1],[9,15,4,1,3]],[[2,3,3,17,-1],[3,3,1,17,3]],[[0,11,6,3,-1],[0,12,6,1,3]],[[4,3,11,9,-1],[4,6,11,3,3]],[[0,2,6,11,-1],[3,2,3,11,2]],[[13,0,4,5,-1],[13,0,2,5,2]],[[9,7,6,4,-1],[12,7,3,2,2],[9,9,3,2,2]],[[5,7,8,2,-1],[9,7,4,2,2]],[[1,8,15,1,-1],[6,8,5,1,3]],[[4,12,12,2,-1],[8,12,4,2,3]],[[13,0,4,10,-1],[15,0,2,5,2],[13,5,2,5,2]],[[9,9,2,2,-1],[9,10,2,1,2]],[[3,9,6,2,-1],[6,9,3,2,2]],[[8,17,4,3,-1],[8,18,4,1,3]],[[8,3,9,2,-1],[11,3,3,2,3]],[[3,3,9,2,-1],[6,3,3,2,3]],[[5,0,9,14,-1],[8,0,3,14,3]],[[7,3,7,10,-1],[7,8,7,5,2]],[[4,8,13,3,-1],[4,9,13,1,3]],[[3,12,14,4,-1],[3,12,7,2,2],[10,14,7,2,2]],[[8,12,4,2,-1],[8,13,4,1,2]],[[6,10,9,8,-1],[6,14,9,4,2]],[[9,12,2,8,-1],[9,16,2,4,2]],[[8,12,3,3,-1],[8,13,3,1,3]],[[5,5,4,10,-1],[7,5,2,10,2]],[[14,15,3,3,-1],[14,16,3,1,3]],[[4,6,13,3,-1],[4,7,13,1,3]],[[3,15,3,3,-1],[3,16,3,1,3]],[[3,9,4,2,-1],[3,9,2,1,2],[5,10,2,1,2]],[[0,11,20,4,-1],[10,11,10,2,2],[0,13,10,2,2]],[[8,15,4,3,-1],[8,16,4,1,3]],[[0,11,20,4,-1],[0,11,10,2,2],[10,13,10,2,2]],[[8,15,4,3,-1],[8,16,4,1,3]],[[10,13,1,6,-1],[10,16,1,3,2]],[[2,1,18,2,-1],[11,1,9,1,2],[2,2,9,1,2]],[[8,14,3,3,-1],[8,15,3,1,3]],[[4,1,6,1,-1],[6,1,2,1,3]],[[11,13,1,3,-1],[11,14,1,1,3]],[[13,5,2,12,-1],[13,11,2,6,2]],[[1,14,18,6,-1],[1,16,18,2,3]],[[8,13,1,3,-1],[8,14,1,1,3]],[[7,13,6,3,-1],[7,14,6,1,3]],[[9,10,3,2,-1],[9,11,3,1,2]],[[5,1,3,3,-1],[6,1,1,3,3]],[[5,5,6,5,-1],[8,5,3,5,2]],[[7,5,6,14,-1],[7,12,6,7,2]],[[7,16,6,2,-1],[9,16,2,2,3]],[[0,2,2,12,-1],[1,2,1,12,2]],[[1,0,5,3,-1],[1,1,5,1,3]],[[12,4,3,3,-1],[12,5,3,1,3]],[[12,6,3,3,-1],[12,7,3,1,3]],[[5,4,3,3,-1],[5,5,3,1,3]],[[5,6,3,3,-1],[5,7,3,1,3]],[[8,12,4,8,-1],[10,12,2,4,2],[8,16,2,4,2]],[[2,17,18,2,-1],[11,17,9,1,2],[2,18,9,1,2]],[[9,3,2,2,-1],[9,4,2,1,2]],[[8,5,4,6,-1],[8,7,4,2,3]],[[9,0,8,6,-1],[9,2,8,2,3]],[[1,0,18,4,-1],[7,0,6,4,3]],[[0,0,4,8,-1],[2,0,2,8,2]],[[0,4,6,9,-1],[2,4,2,9,3]],[[1,4,18,2,-1],[7,4,6,2,3]],[[8,16,12,4,-1],[14,16,6,2,2],[8,18,6,2,2]],[[0,0,18,2,-1],[0,0,9,1,2],[9,1,9,1,2]],[[3,0,3,18,-1],[4,0,1,18,3]],[[14,9,4,7,-1],[14,9,2,7,2]],[[15,14,2,2,-1],[15,15,2,1,2]],[[2,9,4,7,-1],[4,9,2,7,2]],[[3,14,2,2,-1],[3,15,2,1,2]],[[11,0,6,6,-1],[11,2,6,2,3]],[[14,0,2,6,-1],[15,0,1,3,2],[14,3,1,3,2]],[[7,11,2,2,-1],[7,11,1,1,2],[8,12,1,1,2]],[[7,10,2,2,-1],[8,10,1,2,2]],[[9,14,2,6,-1],[9,17,2,3,2]],[[12,18,4,2,-1],[12,19,4,1,2]],[[8,17,4,3,-1],[8,18,4,1,3]],[[2,18,8,2,-1],[2,19,8,1,2]],[[2,9,16,3,-1],[2,10,16,1,3]],[[9,9,2,2,-1],[9,10,2,1,2]],[[5,14,2,4,-1],[5,14,1,2,2],[6,16,1,2,2]],[[8,9,4,2,-1],[8,9,2,1,2],[10,10,2,1,2]],[[9,5,2,5,-1],[9,5,1,5,2]],[[9,9,3,2,-1],[10,9,1,2,3]],[[8,9,3,2,-1],[9,9,1,2,3]],[[8,8,3,6,-1],[9,8,1,6,3]],[[8,12,4,8,-1],[10,12,2,4,2],[8,16,2,4,2]],[[2,17,16,2,-1],[10,17,8,1,2],[2,18,8,1,2]],[[8,12,3,8,-1],[9,12,1,8,3]],[[3,10,1,3,-1],[3,11,1,1,3]],[[9,14,10,6,-1],[14,14,5,3,2],[9,17,5,3,2]],[[14,13,3,6,-1],[14,15,3,2,3]],[[1,19,18,1,-1],[7,19,6,1,3]],[[2,10,15,2,-1],[7,10,5,2,3]],[[4,17,16,3,-1],[4,18,16,1,3]],[[8,6,4,9,-1],[8,9,4,3,3]],[[9,16,2,4,-1],[9,16,1,2,2],[10,18,1,2,2]],[[5,5,10,8,-1],[5,9,10,4,2]],[[13,1,4,2,-1],[13,1,2,2,2]],[[14,0,3,6,-1],[14,2,3,2,3]],[[6,7,2,2,-1],[6,7,1,1,2],[7,8,1,1,2]],[[7,1,6,1,-1],[9,1,2,1,3]],[[9,11,3,3,-1],[9,12,3,1,3]],[[12,9,3,3,-1],[13,9,1,3,3]],[[8,11,3,3,-1],[8,12,3,1,3]],[[5,9,3,3,-1],[6,9,1,3,3]],[[10,11,1,3,-1],[10,12,1,1,3]],[[7,9,6,4,-1],[10,9,3,2,2],[7,11,3,2,2]],[[4,7,2,2,-1],[4,7,1,1,2],[5,8,1,1,2]],[[5,7,3,1,-1],[6,7,1,1,3]],[[18,3,2,3,-1],[18,4,2,1,3]],[[13,1,4,2,-1],[13,1,2,2,2]],[[3,1,4,2,-1],[5,1,2,2,2]],[[3,0,5,2,-1],[3,1,5,1,2]],[[14,7,6,4,-1],[17,7,3,2,2],[14,9,3,2,2]],[[4,8,16,2,-1],[4,9,16,1,2]],[[2,11,5,6,-1],[2,13,5,2,3]],[[5,16,2,4,-1],[5,16,1,2,2],[6,18,1,2,2]],[[15,6,2,12,-1],[16,6,1,6,2],[15,12,1,6,2]],[[13,3,6,16,-1],[15,3,2,16,3]],[[4,5,12,12,-1],[4,5,6,6,2],[10,11,6,6,2]],[[5,1,10,13,-1],[10,1,5,13,2]],[[11,5,2,2,-1],[12,5,1,1,2],[11,6,1,1,2]],[[13,5,1,3,-1],[13,6,1,1,3]],[[7,4,2,4,-1],[7,4,1,2,2],[8,6,1,2,2]],[[7,5,6,4,-1],[10,5,3,4,2]],[[12,4,4,6,-1],[14,4,2,3,2],[12,7,2,3,2]],[[12,11,7,6,-1],[12,13,7,2,3]],[[5,6,6,6,-1],[7,6,2,6,3]],[[9,8,2,2,-1],[9,9,2,1,2]],[[15,6,2,2,-1],[16,6,1,1,2],[15,7,1,1,2]],[[14,7,4,4,-1],[16,7,2,2,2],[14,9,2,2,2]],[[5,5,6,2,-1],[7,5,2,2,3]],[[1,19,18,1,-1],[7,19,6,1,3]],[[12,3,3,3,-1],[12,4,3,1,3]],[[16,0,2,3,-1],[16,1,2,1,3]],[[5,3,3,3,-1],[5,4,3,1,3]],[[2,0,2,3,-1],[2,1,2,1,3]],[[15,6,2,2,-1],[16,6,1,1,2],[15,7,1,1,2]],[[10,13,1,6,-1],[10,16,1,3,2]],[[0,7,10,2,-1],[0,7,5,1,2],[5,8,5,1,2]],[[3,10,6,2,-1],[3,11,6,1,2]],[[12,18,4,2,-1],[12,19,4,1,2]],[[12,18,2,2,-1],[13,18,1,1,2],[12,19,1,1,2]],[[6,19,2,1,-1],[7,19,1,1,2]],[[0,4,2,16,-1],[0,4,1,8,2],[1,12,1,8,2]],[[16,1,4,9,-1],[16,4,4,3,3]],[[10,2,1,2,-1],[10,3,1,1,2]],[[4,14,4,6,-1],[4,14,2,3,2],[6,17,2,3,2]],[[4,15,1,4,-1],[4,17,1,2,2]],[[0,2,20,4,-1],[10,2,10,2,2],[0,4,10,2,2]],[[14,5,2,8,-1],[14,9,2,4,2]],[[5,12,4,5,-1],[7,12,2,5,2]],[[0,13,9,6,-1],[0,15,9,2,3]],[[9,14,11,3,-1],[9,15,11,1,3]],[[7,14,7,3,-1],[7,15,7,1,3]],[[3,6,2,2,-1],[3,6,1,1,2],[4,7,1,1,2]],[[6,7,2,7,-1],[7,7,1,7,2]],[[14,5,1,3,-1],[14,6,1,1,3]],[[13,4,4,3,-1],[13,5,4,1,3]],[[2,7,4,4,-1],[2,7,2,2,2],[4,9,2,2,2]],[[2,9,13,6,-1],[2,12,13,3,2]],[[10,1,3,4,-1],[11,1,1,4,3]],[[9,8,5,2,-1],[9,9,5,1,2]],[[0,14,11,3,-1],[0,15,11,1,3]],[[8,11,2,8,-1],[8,15,2,4,2]],[[5,11,10,6,-1],[5,14,10,3,2]],[[5,13,15,5,-1],[10,13,5,5,3]],[[8,10,1,10,-1],[8,15,1,5,2]],[[4,14,6,2,-1],[6,14,2,2,3]],[[7,14,7,3,-1],[7,15,7,1,3]],[[7,16,9,3,-1],[7,17,9,1,3]],[[8,7,3,3,-1],[8,8,3,1,3]],[[3,5,1,6,-1],[3,8,1,3,2]],[[6,5,11,2,-1],[6,6,11,1,2]],[[9,0,3,2,-1],[10,0,1,2,3]],[[5,5,1,3,-1],[5,6,1,1,3]],[[8,7,3,2,-1],[9,7,1,2,3]],[[5,2,10,6,-1],[10,2,5,3,2],[5,5,5,3,2]],[[8,4,6,4,-1],[8,4,3,4,2]],[[8,16,3,4,-1],[9,16,1,4,3]],[[9,13,2,6,-1],[9,13,1,3,2],[10,16,1,3,2]],[[9,8,3,1,-1],[10,8,1,1,3]],[[2,5,18,15,-1],[2,10,18,5,3]],[[1,3,6,2,-1],[4,3,3,2,2]],[[7,6,6,2,-1],[9,6,2,2,3]],[[8,17,4,3,-1],[8,18,4,1,3]],[[10,13,2,3,-1],[10,14,2,1,3]],[[0,10,20,4,-1],[0,12,20,2,2]],[[5,7,6,4,-1],[5,7,3,2,2],[8,9,3,2,2]],[[11,12,1,2,-1],[11,13,1,1,2]],[[10,10,2,3,-1],[10,11,2,1,3]],[[9,5,2,2,-1],[9,6,2,1,2]],[[4,4,1,10,-1],[4,9,1,5,2]],[[11,18,4,2,-1],[11,18,2,2,2]],[[12,18,3,2,-1],[12,19,3,1,2]],[[0,6,16,6,-1],[0,6,8,3,2],[8,9,8,3,2]],[[7,6,4,12,-1],[7,12,4,6,2]],[[11,18,4,2,-1],[11,18,2,2,2]],[[12,18,3,2,-1],[12,19,3,1,2]],[[8,12,1,2,-1],[8,13,1,1,2]],[[8,13,1,3,-1],[8,14,1,1,3]],[[11,18,4,2,-1],[11,18,2,2,2]],[[14,12,4,6,-1],[14,12,2,6,2]],[[6,0,3,4,-1],[7,0,1,4,3]],[[4,0,2,8,-1],[4,0,1,4,2],[5,4,1,4,2]],[[11,17,9,3,-1],[14,17,3,3,3]],[[16,2,4,5,-1],[16,2,2,5,2]],[[0,2,5,9,-1],[0,5,5,3,3]],[[7,2,3,2,-1],[8,2,1,2,3]],[[11,17,9,3,-1],[14,17,3,3,3]],[[16,2,4,5,-1],[16,2,2,5,2]],[[0,17,9,3,-1],[3,17,3,3,3]],[[0,2,4,5,-1],[2,2,2,5,2]],[[5,11,10,9,-1],[5,14,10,3,3]],[[9,6,3,3,-1],[9,7,3,1,3]],[[3,17,5,3,-1],[3,18,5,1,3]],[[7,5,4,7,-1],[9,5,2,7,2]],[[9,8,2,5,-1],[9,8,1,5,2]],[[2,2,18,2,-1],[2,3,18,1,2]],[[2,8,15,6,-1],[7,8,5,6,3]],[[9,8,2,5,-1],[10,8,1,5,2]],[[12,10,4,6,-1],[12,12,4,2,3]],[[14,3,6,2,-1],[14,4,6,1,2]],[[5,5,2,3,-1],[5,6,2,1,3]],[[4,6,3,3,-1],[4,7,3,1,3]],[[14,12,3,3,-1],[14,13,3,1,3]],[[6,12,11,3,-1],[6,13,11,1,3]],[[1,2,3,6,-1],[1,4,3,2,3]],[[1,0,4,7,-1],[3,0,2,7,2]],[[9,8,3,4,-1],[10,8,1,4,3]],[[10,9,2,2,-1],[10,10,2,1,2]],[[8,8,3,4,-1],[9,8,1,4,3]],[[4,4,10,10,-1],[4,9,10,5,2]],[[9,10,3,2,-1],[10,10,1,2,3]],[[9,10,3,2,-1],[9,11,3,1,2]],[[8,10,3,2,-1],[9,10,1,2,3]],[[2,4,14,12,-1],[2,4,7,6,2],[9,10,7,6,2]],[[10,12,1,6,-1],[10,15,1,3,2]],[[7,3,8,16,-1],[11,3,4,8,2],[7,11,4,8,2]],[[5,6,8,10,-1],[5,6,4,5,2],[9,11,4,5,2]],[[6,2,8,8,-1],[6,2,4,4,2],[10,6,4,4,2]],[[10,5,4,2,-1],[12,5,2,1,2],[10,6,2,1,2]],[[12,4,3,3,-1],[12,5,3,1,3]],[[4,19,12,1,-1],[8,19,4,1,3]],[[8,2,3,1,-1],[9,2,1,1,3]],[[13,17,4,3,-1],[13,18,4,1,3]],[[7,14,6,3,-1],[7,15,6,1,3]],[[9,14,2,3,-1],[9,15,2,1,3]],[[7,15,6,3,-1],[7,16,6,1,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[14,12,2,3,-1],[14,13,2,1,3]],[[4,10,4,6,-1],[4,12,4,2,3]],[[4,13,3,2,-1],[4,14,3,1,2]],[[9,16,2,3,-1],[9,17,2,1,3]],[[10,18,3,2,-1],[11,18,1,2,3]],[[7,18,3,2,-1],[8,18,1,2,3]],[[1,10,4,2,-1],[1,11,4,1,2]],[[12,4,6,3,-1],[12,5,6,1,3]],[[14,4,1,3,-1],[14,5,1,1,3]],[[2,4,6,3,-1],[2,5,6,1,3]],[[5,4,1,3,-1],[5,5,1,1,3]],[[14,12,3,3,-1],[14,13,3,1,3]],[[15,12,2,3,-1],[15,13,2,1,3]],[[3,16,4,3,-1],[3,17,4,1,3]],[[8,0,4,2,-1],[8,1,4,1,2]],[[0,0,20,1,-1],[0,0,10,1,2]],[[9,7,3,4,-1],[10,7,1,4,3]],[[0,0,20,1,-1],[10,0,10,1,2]],[[8,7,3,4,-1],[9,7,1,4,3]],[[1,6,19,3,-1],[1,7,19,1,3]],[[12,7,4,2,-1],[12,8,4,1,2]],[[7,8,3,3,-1],[7,9,3,1,3]],[[7,7,3,3,-1],[8,7,1,3,3]],[[2,9,16,3,-1],[2,10,16,1,3]],[[9,4,2,12,-1],[9,8,2,4,3]],[[7,3,2,5,-1],[8,3,1,5,2]],[[9,7,2,3,-1],[9,8,2,1,3]],[[9,14,4,3,-1],[9,15,4,1,3]],[[7,8,6,4,-1],[10,8,3,2,2],[7,10,3,2,2]],[[9,7,2,2,-1],[10,7,1,2,2]],[[5,5,6,6,-1],[7,5,2,6,3]],[[9,1,3,6,-1],[10,1,1,6,3]],[[4,5,12,2,-1],[8,5,4,2,3]],[[4,2,6,4,-1],[6,2,2,4,3]],[[4,7,8,2,-1],[4,8,8,1,2]],[[3,6,14,6,-1],[10,6,7,3,2],[3,9,7,3,2]],[[3,6,14,3,-1],[3,6,7,3,2]],[[0,5,2,2,-1],[0,6,2,1,2]],[[8,13,4,3,-1],[8,14,4,1,3]],[[13,0,3,20,-1],[14,0,1,20,3]],[[10,8,10,3,-1],[10,9,10,1,3]],[[4,0,3,20,-1],[5,0,1,20,3]],[[0,8,10,3,-1],[0,9,10,1,3]],[[12,5,3,4,-1],[13,5,1,4,3]],[[6,7,12,4,-1],[10,7,4,4,3]],[[1,14,6,6,-1],[1,14,3,3,2],[4,17,3,3,2]],[[1,17,6,2,-1],[1,18,6,1,2]],[[14,8,6,12,-1],[17,8,3,6,2],[14,14,3,6,2]],[[18,5,2,2,-1],[18,6,2,1,2]],[[3,16,4,2,-1],[3,16,2,1,2],[5,17,2,1,2]],[[2,16,6,2,-1],[4,16,2,2,3]],[[14,8,6,12,-1],[17,8,3,6,2],[14,14,3,6,2]],[[18,5,2,2,-1],[18,6,2,1,2]],[[5,16,9,2,-1],[8,16,3,2,3]],[[3,14,6,6,-1],[3,14,3,3,2],[6,17,3,3,2]],[[14,8,6,12,-1],[17,8,3,6,2],[14,14,3,6,2]],[[11,7,2,12,-1],[11,11,2,4,3]],[[0,8,6,12,-1],[0,8,3,6,2],[3,14,3,6,2]],[[7,7,2,12,-1],[7,11,2,4,3]],[[14,12,1,2,-1],[14,13,1,1,2]],[[12,13,8,1,-1],[12,13,4,1,2]],[[0,3,16,6,-1],[0,6,16,3,2]],[[1,4,8,2,-1],[1,4,4,1,2],[5,5,4,1,2]],[[14,12,1,2,-1],[14,13,1,1,2]],[[15,12,2,3,-1],[15,13,2,1,3]],[[8,16,3,3,-1],[8,17,3,1,3]],[[5,12,1,2,-1],[5,13,1,1,2]],[[13,4,3,15,-1],[14,4,1,15,3]],[[17,3,2,6,-1],[18,3,1,3,2],[17,6,1,3,2]],[[4,4,3,15,-1],[5,4,1,15,3]],[[1,3,2,6,-1],[1,3,1,3,2],[2,6,1,3,2]],[[7,15,12,4,-1],[7,17,12,2,2]],[[1,0,19,3,-1],[1,1,19,1,3]],[[3,17,10,2,-1],[3,17,5,1,2],[8,18,5,1,2]],[[2,5,10,15,-1],[2,10,10,5,3]],[[13,8,3,4,-1],[13,10,3,2,2]],[[19,13,1,2,-1],[19,14,1,1,2]],[[4,8,3,4,-1],[4,10,3,2,2]],[[0,13,1,2,-1],[0,14,1,1,2]],[[12,7,2,12,-1],[12,13,2,6,2]],[[14,7,2,2,-1],[15,7,1,1,2],[14,8,1,1,2]],[[5,3,8,2,-1],[5,4,8,1,2]],[[0,2,2,6,-1],[0,4,2,2,3]],[[18,2,2,12,-1],[19,2,1,6,2],[18,8,1,6,2]],[[18,1,1,2,-1],[18,2,1,1,2]],[[0,2,2,12,-1],[0,2,1,6,2],[1,8,1,6,2]],[[1,1,1,2,-1],[1,2,1,1,2]],[[16,4,4,14,-1],[18,4,2,7,2],[16,11,2,7,2]],[[10,14,1,6,-1],[10,17,1,3,2]],[[0,4,4,14,-1],[0,4,2,7,2],[2,11,2,7,2]],[[9,14,1,6,-1],[9,17,1,3,2]],[[9,14,4,3,-1],[9,15,4,1,3]],[[4,7,12,2,-1],[8,7,4,2,3]],[[0,8,4,3,-1],[0,9,4,1,3]],[[4,7,2,2,-1],[4,7,1,1,2],[5,8,1,1,2]],[[13,7,2,1,-1],[13,7,1,1,2]],[[11,4,4,5,-1],[11,4,2,5,2]],[[4,8,3,3,-1],[5,8,1,3,3]],[[0,3,8,1,-1],[4,3,4,1,2]],[[13,7,2,1,-1],[13,7,1,1,2]],[[14,7,3,2,-1],[15,7,1,2,3]],[[5,7,2,1,-1],[6,7,1,1,2]],[[3,7,3,2,-1],[4,7,1,2,3]],[[18,5,2,2,-1],[18,6,2,1,2]],[[12,14,2,2,-1],[13,14,1,1,2],[12,15,1,1,2]],[[0,5,2,2,-1],[0,6,2,1,2]],[[6,14,2,2,-1],[6,14,1,1,2],[7,15,1,1,2]],[[7,12,6,5,-1],[9,12,2,5,3]],[[12,17,5,2,-1],[12,18,5,1,2]],[[1,11,6,3,-1],[4,11,3,3,2]],[[1,9,6,3,-1],[4,9,3,3,2]],[[12,7,2,12,-1],[12,13,2,6,2]],[[8,7,5,3,-1],[8,8,5,1,3]],[[6,7,2,12,-1],[6,13,2,6,2]],[[1,2,9,18,-1],[4,2,3,18,3]],[[12,17,5,2,-1],[12,18,5,1,2]],[[4,7,12,2,-1],[4,7,6,2,2]],[[6,7,6,1,-1],[8,7,2,1,3]],[[7,3,3,2,-1],[8,3,1,2,3]],[[9,4,3,1,-1],[10,4,1,1,3]],[[11,11,3,1,-1],[12,11,1,1,3]],[[8,4,3,1,-1],[9,4,1,1,3]],[[6,11,3,1,-1],[7,11,1,1,3]],[[12,13,6,6,-1],[12,15,6,2,3]],[[14,13,1,6,-1],[14,15,1,2,3]],[[2,13,6,6,-1],[2,15,6,2,3]],[[1,5,18,1,-1],[7,5,6,1,3]],[[4,7,12,2,-1],[10,7,6,1,2],[4,8,6,1,2]],[[6,1,8,10,-1],[10,1,4,5,2],[6,6,4,5,2]],[[3,13,4,3,-1],[3,14,4,1,3]],[[6,13,4,3,-1],[6,14,4,1,3]],[[9,14,4,3,-1],[9,15,4,1,3]],[[12,9,2,3,-1],[12,10,2,1,3]],[[7,14,4,3,-1],[7,15,4,1,3]],[[9,0,2,1,-1],[10,0,1,1,2]],[[5,0,10,5,-1],[5,0,5,5,2]],[[6,6,8,7,-1],[6,6,4,7,2]],[[5,0,10,5,-1],[10,0,5,5,2]],[[6,6,8,7,-1],[10,6,4,7,2]],[[5,9,10,8,-1],[10,9,5,4,2],[5,13,5,4,2]],[[10,0,4,10,-1],[12,0,2,5,2],[10,5,2,5,2]],[[1,4,8,3,-1],[1,5,8,1,3]],[[4,4,8,3,-1],[4,5,8,1,3]],[[9,7,4,3,-1],[9,8,4,1,3]],[[12,8,3,12,-1],[12,14,3,6,2]],[[7,7,4,3,-1],[7,8,4,1,3]],[[5,8,3,12,-1],[5,14,3,6,2]],[[10,0,7,6,-1],[10,2,7,2,3]],[[2,1,18,1,-1],[8,1,6,1,3]],[[5,0,3,8,-1],[6,0,1,8,3]],[[4,7,4,2,-1],[4,8,4,1,2]]],[[.3506923019886017,[[[0,1,0,.0043272329,-1,-2,1,.0130761601],[.0383819006,.896525681,.2629314065]],[[0,1,2,524346e-9,-1,-2,3,.0044573001],[.1021663025,.1238401979,.6910383105]],[[1,0,4,-.0009270826,-1,-2,5,.0003398911],[.1953697056,.2101441026,.8258674741]]]],[3.4721779823303223,[[[0,1,6,.002302574,-1,-2,7,.0044174339],[.1018375978,.8219057918,.1956554949]],[[0,1,8,.0222032107,-1,-2,9,-.0001728311],[.2205407023,.0732632577,.5931484103]],[[0,1,10,.004356727,-1,-2,11,-.002603289],[.1844114959,.4032213986,.8066521287]],[[0,1,12,.001730963,-1,-2,13,-.0078146402],[.2548328042,.6057069898,.277906388]],[[0,1,14,-.0087343417,-1,-2,15,.0009452232],[.2889980078,.7616587281,.3495643139]],[[1,0,16,.0494148582,-1,-2,17,.004489175],[.8151652813,.2808783054,.6027774811]],[[1,0,18,.0603136197,-1,-2,19,-.001076285],[.7607501745,.4444035888,.1437312067]],[[1,0,20,-.0095083239,-1,-2,21,.007660131],[.531817019,.5411052108,.218068704]],[[1,0,22,.0076467679,-1,-2,23,-.0008466293],[.1158960015,.234067902,.5990381837]]]],[5.9844889640808105,[[[1,0,24,-.0048506218,-1,-2,25,-.0046141651],[.1805496067,.2177893966,.8018236756]],[[0,1,26,-.002430131,-1,-2,27,.0004178796],[.1141354963,.1203093976,.610853076]],[[0,1,28,.001001093,-1,-2,29,.00105771],[.2079959959,.3302054107,.7511094213]],[[1,0,30,.0012376549,-1,-2,31,.0003531504],[.2768222094,.1668293029,.5829476714]],[[0,1,32,-.0119536603,-1,-2,33,.0014183],[.1508788019,.4391227961,.764659524]],[[1,0,34,.0034642981,-1,-2,35,-.0149489501],[.2651556134,.2298053056,.5442165732]],[[1,0,36,-.001050685,-1,-2,37,-.0040782918],[.3622843921,.2601259947,.7233657837]],[[0,1,38,.0005424283,-1,-2,39,-.0073204059],[.3849678934,.2965512872,.5480309129]],[[0,1,40,.001142129,-1,-2,41,.0011783401],[.4104770124,.7239024043,.2787283957]],[[0,1,42,.0440771095,-1,-2,43,.0037900091],[.5640516281,.5947548151,.3312020004]],[[0,1,44,-.0024291419,-1,-2,45,.0094262324],[.6603232026,.4680665135,.2064338028]],[[0,1,46,.0080630258,-1,-2,47,.0052240812],[.5298851132,.528160274,.1909549981]],[[0,1,48,-.0070630568,-1,-2,49,.0056897542],[.1380645931,.5490636826,.1260281056]],[[0,1,50,.001247293,-1,-2,51,.0495434888],[.2372663021,.5240166187,.1769216061]]]],[8.511786460876465,[[[1,0,52,-.004932615,-1,-2,53,279181e-10],[.1998064965,.2299380004,.7393211126]],[[1,0,54,.00308762,-1,-2,55,7467e-9],[.1533840001,.2036858946,.5854915977]],[[0,1,56,.0018739729,-1,-2,57,.0009338025],[.2049895972,.3234199882,.732301414]],[[0,1,58,.001915185,-1,-2,59,-.0059683798],[.3045149148,.2932133973,.5621296167]],[[0,1,60,-721156e-9,-1,-2,61,-.0059663118],[.3658036888,.2712155879,.722633481]],[[0,1,62,.0308741797,-1,-2,63,-.0110997101],[.4419837892,.3612976968,.5251451135]],[[0,1,64,.002116418,-1,-2,65,-.009431744],[.3628616929,.1601095051,.7052276731]],[[0,1,66,-.0035266019,-1,-2,67,-.0016907559],[.1301288009,.1786323935,.5521529913]],[[0,1,68,.0004647093,-1,-2,69,-.0102155702],[.3487383127,.2673991024,.6667919159]],[[1,0,70,.001263471,-1,-2,71,-.0118752997],[.3437863886,.5995336175,.3497717977]],[[0,1,72,-.0107323397,-1,-2,73,.0071836482],[.2150489986,.6271436214,.2519541979]],[[0,1,74,-.0283408891,-1,-2,75,-.0004581323],[.0824118927,.5910056829,.3705201149]],[[1,0,76,.0042940341,-1,-2,77,.0107510798],[.1594727933,.5980480909,.2832508087]],[[1,0,78,.0224651191,-1,-2,79,-.0579885393],[.7877091169,.1555740982,.5239657164]],[[1,0,80,.0072110891,-1,-2,81,-.0483675711],[.6620365977,.1424719989,.4429833889]],[[0,1,82,-.01441806,-1,-2,83,-.0231563896],[.1588540971,.237579897,.5217134953]],[[1,0,84,.0076985341,-1,-2,85,-.0056248619],[.1941725016,.6278405786,.3746044934]],[[1,0,86,-.0007293675,-1,-2,87,617839e-9],[.3840922117,.3106493056,.5537847281]],[[1,0,88,-458039e-10,-1,-2,89,-147194e-10],[.3444449008,.272955209,.6428951025]]]],[8.468015670776367,[[[0,1,90,-.001346937,-1,-2,91,-.0024774789],[.1657086015,.2273851037,.6989349723]],[[0,1,92,.0052632778,-1,-2,93,.004907534],[.1512074023,.5564470291,.1605442017]],[[0,1,94,-.0023254349,-1,-2,95,-.001466548],[.1880259067,.3122498989,.7165396214]],[[1,0,96,-.123116903,-1,-2,97,.0022108341],[.3859583139,.2455293983,.5695710182]],[[0,1,98,.0020661531,-1,-2,99,.0003613028],[.2716520131,.2293362021,.7208629847]],[[1,0,100,.0799578726,-1,-2,101,.002606472],[.7833620906,.5545232296,.2550689876]],[[1,0,102,.006569901,-1,-2,103,.001625961],[.1819390059,.3529875875,.6552819014]],[[0,1,104,.0036204981,-1,-2,105,-.0044391952],[.5462309718,.1359843016,.5415815115]],[[0,1,106,-.0090540946,-1,-2,107,-.0004606748],[.1115119979,.5846719742,.2598348856]],[[0,1,108,-.0056621041,-1,-2,109,.0051165838],[.161056906,.5376678705,.1739455014]],[[0,1,110,-.002136234,-1,-2,111,-.0054809921],[.1902073026,.3272008002,.6364840865]],[[0,1,112,-.0081061907,-1,-2,113,.0060048709],[.6914852858,.4327326119,.6963843107]],[[0,1,114,-.0870285481,-1,-2,115,-.004780964],[.8594133854,.0973944664,.4587030113]],[[0,1,116,-.002216666,-1,-2,117,.001364273],[.2554625869,.3319090903,.5964102745]],[[0,1,118,-.0090077864,-1,-2,119,-.0154941203],[.2666594982,.1848185956,.6245970726]],[[1,0,120,-.0042165029,-1,-2,121,.0432497598],[.5379927158,.5183029175,.2170419991]],[[1,0,122,.0002878651,-1,-2,123,.001237315],[.2613384128,.2786532044,.5908988118]],[[1,0,124,.00195283,-1,-2,125,-.001494706],[.2612869143,.5915412903,.3455781937]],[[1,0,126,.0035878681,-1,-2,127,-.0025938691],[.1587052047,.1270411015,.5979428887]]]],[12.578499794006348,[[[0,1,128,.003581068,-1,-2,129,-.002855235],[.1995104998,.7373070121,.2921737134]],[[0,1,130,.0019758539,-1,-2,131,.0032583119],[.1956419945,.5692046881,.1839064956]],[[0,1,132,.0002371168,-1,-2,133,.00259425],[.2171667069,.2719989121,.7150244117]],[[0,1,134,-.0250324495,-1,-2,135,.006308795],[.1825183928,.5699837804,.3509852886]],[[1,0,136,-.003249492,-1,-2,137,-.0148857301],[.4023926854,.3604095876,.7291995287]],[[1,0,138,.0080623217,-1,-2,139,.0274056792],[.6491490006,.5518993139,.2659681141]],[[1,0,140,.0343686007,-1,-2,141,-.0272929706],[.671251297,.1691378057,.4326277971]],[[0,1,142,.0007445212,-1,-2,143,.0007033628],[.3405100107,.5516793132,.3311387897]],[[0,1,144,-.1227546036,-1,-2,145,.0032559929],[.1675315052,.3615751863,.6420782804]],[[0,1,146,-.0320903994,-1,-2,147,.0032958],[.2921079099,.5613031983,.3357860148]],[[0,1,148,-.003227317,-1,-2,149,.0011171669],[.6970642805,.3541150093,.6144006252]],[[1,0,150,-.0172799509,-1,-2,151,.0117412005],[.5537180901,.5341957211,.2757104933]],[[1,0,152,.0046405229,-1,-2,153,-.0169130303],[.2489521056,.1711928993,.5523952842]],[[1,0,154,.0100601697,-1,-2,155,-.0006071549],[.8273450732,.377939105,.5476251841]],[[1,0,156,-.0010865401,-1,-2,157,.0089362077],[.3296540976,.6062883735,.2434220016]],[[1,0,158,-.0002637266,-1,-2,159,.01311005],[.3814094961,.5517616272,.3726893067]],[[0,1,160,-.0029806281,-1,-2,161,-.0041619572],[.1229664013,.7252274752,.4973455071]],[[0,1,162,.0338423289,-1,-2,163,-.001256456],[.5348312855,.5851914883,.4384166896]],[[0,1,164,-.0196352303,-1,-2,165,-996255e-9],[.2297834009,.6295937896,.4131599069]],[[0,1,166,-.0231271107,-1,-2,167,.0235257093],[.1695459038,.5174130201,.0595193915]],[[0,1,168,-.0193565208,-1,-2,169,-.0041787112],[.1357247978,.2996628881,.5791695118]],[[1,0,170,.003148878,-1,-2,171,.0073972279],[.6592589021,.5307171941,.3795121014]],[[0,1,172,71955e-10,-1,-2,173,.0471144095],[.3128314912,.5537893176,.1027309]],[[0,1,174,.0072878711,-1,-2,175,-.0061887512],[.4660859108,.715885818,.4724448919]],[[1,0,176,.0029757321,-1,-2,177,-.001844981],[.0593456887,.7027301788,.4718731046]],[[0,1,178,.0001023954,-1,-2,179,.0024277009],[.5894734263,.4862355888,.5247588158]],[[0,1,180,-.0647513121,-1,-2,181,.0003938015],[.691747129,.4669617116,.2382405996]]]],[14.54675006866455,[[[0,1,182,.001439744,-1,-2,183,-.0005406856],[.2773470879,.7427154779,.2479735017]],[[1,0,184,-71238e-10,-1,-2,185,-.0023661039],[.2199503034,.5889989734,.2595716119]],[[0,1,186,.0017343269,-1,-2,187,.001587459],[.1860125959,.4151870906,.710347414]],[[1,0,188,.0037285639,-1,-2,189,-.1288381964],[.2527967095,.1393000931,.5254514813]],[[1,0,190,.0079412181,-1,-2,191,-.0126617299],[.2487729043,.2710700035,.6618837714]],[[0,1,192,301468e-10,-1,-2,193,-.0163301602],[.3812825978,.2326432019,.5263010859]],[[0,1,194,146228e-10,-1,-2,195,-.0208586603],[.42933321,.1600403935,.6782314777]],[[1,0,196,.0028194559,-1,-2,197,.0037899369],[.6679294109,.4587705135,.7176238894]],[[1,0,198,.0353446417,-1,-2,199,-.00115716],[.1864075065,.5538259745,.3150450885]],[[0,1,200,-.0058742752,-1,-2,201,-152018e-10],[.2828791142,.5870224237,.3704823852]],[[1,0,202,-.0002268188,-1,-2,203,.003784569],[.42189309,.6667001247,.2461182028]],[[1,0,204,-85296e-9,-1,-2,205,-.0443948917],[.3557587862,.1665547043,.5234848857]],[[0,1,206,.0010126031,-1,-2,207,-.007632778],[.2884612978,.2969340086,.6080111265]],[[0,1,208,.0040330412,-1,-2,209,.1367668957],[.4536390007,.5177264214,.1449182034]],[[0,1,210,-.0050060479,-1,-2,211,-.0124758398],[.7616909742,.2159706056,.5460187793]],[[1,0,212,-.0009401226,-1,-2,213,-.0121919801],[.3926295936,.3478881121,.554266274]],[[0,1,214,-.0005495948,-1,-2,215,-.0002180243],[.6064276099,.5697407126,.1779713929]],[[0,1,216,.00691158,-1,-2,217,-976317e-9],[.5379372239,.3327839077,.5461531281]],[[0,1,218,-.0087870173,-1,-2,219,-.001676103],[.2116160989,.663582325,.4365859032]],[[1,0,220,-.0556949489,-1,-2,221,-.0198443793],[.5387424827,.1602804959,.5330458879]],[[0,1,222,-.0007475161,-1,-2,223,.0230328906],[.2917476892,.5608124137,.1997981071]],[[1,0,224,-.003070028,-1,-2,225,-.0011636839],[.3938314021,.5757436156,.4239456952]],[[1,0,226,.2246433944,-1,-2,227,.001441211],[.767655313,.535386622,.2514776886]],[[0,1,228,-.0300112497,-1,-2,229,-.0530789606],[.2364903986,.238586396,.5414664745]],[[1,0,230,.0020800929,-1,-2,231,-.0040738182],[.6511614919,.6030414104,.3587701023]],[[1,0,232,-.0195293706,-1,-2,233,-.0533094704],[.5423592925,.2360953987,.5401757956]],[[0,1,234,-.0348495618,-1,-2,235,-.1265845001],[.2836985886,.1813516021,.5421046019]],[[0,1,236,73325e-10,-1,-2,237,-.0118438704],[.3980365992,.2616384923,.5237730145]],[[0,1,238,-.0048470679,-1,-2,239,.0081693977],[.2438108027,.5327146053,.8190376759]],[[1,0,240,-.0064716791,-1,-2,241,-151885e-10],[.4679693878,.5563911796,.4367586076]],[[1,0,242,.0030696711,-1,-2,243,-.0001629672],[.6664348841,.5594611168,.3042711914]]]],[18.572250366210938,[[[1,0,244,-.0098275859,-1,-2,245,-.0041693859],[.2116018981,.692468524,.3043777049]],[[0,1,246,.0003534132,-1,-2,247,.004805455],[.3183285892,.5456559062,.2522268891]],[[0,1,248,.0002107118,-1,-2,249,-.002831887],[.2902618051,.3130455911,.6884937286]],[[1,0,250,-75634e-10,-1,-2,251,-.0008288814],[.2962465882,.3099626005,.5752515197]],[[0,1,252,.001620926,-1,-2,253,.0091338959],[.3993195891,.4827372134,.7537832856]],[[0,1,254,-.0041212291,-1,-2,255,-.002544729],[.2616927028,.3108702898,.5491235852]],[[0,1,256,-.0006265278,-1,-2,257,-365963e-10],[.3239691854,.6517410874,.4178912044]],[[1,0,258,.0138827199,-1,-2,259,.00104937],[.6771203876,.415951103,.5652891994]],[[1,0,260,.0182153601,-1,-2,261,-.0113345804],[.7689601183,.2873323858,.4988932908]],[[1,0,262,-.0041097561,-1,-2,263,.0004261289],[.5463008285,.3631235063,.5512552261]],[[1,0,264,.0060301549,-1,-2,265,.0003358771],[.1143767014,.2891078889,.54473418]],[[1,0,266,.0006227951,-1,-2,267,-.0258371197],[.3023431897,.2167005986,.5278152823]],[[1,0,268,.0217749104,-1,-2,269,.00176823],[.3254834116,.5263050795,.752632916]],[[0,1,270,-.0137938103,-1,-2,271,-.005085283],[.7410330176,.683660984,.4579071105]],[[1,0,272,.0061795018,-1,-2,273,.0100303199],[.7449936271,.4860779941,.236145705]],[[0,1,274,-.0064201928,-1,-2,275,-.0056961281],[.1467327029,.2347819954,.5323377252]],[[0,1,276,-.007149816,-1,-2,277,.002445074],[.147705704,.3498533964,.5803561807]],[[1,0,278,-.0375034101,-1,-2,279,.0004779944],[.525955081,.4362882972,.6208922863]],[[0,1,280,-.007080608,-1,-2,281,.0328180008],[.2039460987,.5198358893,.1371196061]],[[1,0,282,.0006518899,-1,-2,283,.0046485588],[.6323429942,.4720163047,.6567087173]],[[0,1,284,-.001982793,-1,-2,285,-.0016011311],[.6053060293,.509051919,.3116933107]],[[0,1,286,-.0030539939,-1,-2,287,.0004321204],[.3429804146,.3838402927,.5775598288]],[[0,1,288,-.0274521206,-1,-2,289,.0009309944],[.2143469006,.5952966213,.3760158122]],[[0,1,290,.006714419,-1,-2,291,-.0033701691],[.5692626834,.5784304142,.3974282146]],[[0,1,292,-.0189039595,-1,-2,293,-.0065850872],[.1818892956,.6849110126,.4351584017]],[[1,0,294,.0058810501,-1,-2,295,.0008009208],[.2726660967,.4236431122,.5844675899]],[[1,0,296,.001851058,-1,-2,297,.0063273651],[.3371320963,.5270221829,.8053650856]],[[0,1,298,-.003382093,-1,-2,299,-.001929297],[.2866018116,.5888946056,.3895787001]],[[1,0,300,.0149952201,-1,-2,301,-.0263307504],[.2177816927,.1775317043,.5671470165]],[[1,0,302,-.0041734222,-1,-2,303,.0272683501],[.4652962089,.4768311083,.5695238709]],[[1,0,304,.0009888026,-1,-2,305,-.001052885],[.3397401869,.6250041127,.4288412035]],[[0,1,306,.0052288072,-1,-2,307,.0303954594],[.5347762108,.4115518928,.5660753846]],[[0,1,308,-.0791139305,-1,-2,309,.0182316694],[.7881323099,.3604339957,.5569505095]],[[0,1,310,.0052288072,-1,-2,311,.0004392283],[.5416644216,.5507156849,.3882277012]],[[0,1,312,-.0008650196,-1,-2,313,.001032698],[.3185850978,.5578364134,.321924597]],[[0,1,314,-.0072997748,-1,-2,315,-.0009362904],[.7073233128,.5558015704,.461384207]],[[0,1,316,-.0060483231,-1,-2,317,.0067529222],[.6869289875,.4870317876,.2650370896]],[[0,1,318,.0530780293,-1,-2,319,-.001022581],[.5281515121,.6085882187,.4304867983]],[[1,0,320,.0312706493,-1,-2,321,-.0063522169],[.5445832014,.5328335762,.2364324033]]]],[21.5781192779541,[[[1,0,322,-.0062215631,-1,-2,323,.002109739],[.2625581026,.1564992964,.6792883277]],[[0,1,324,.0108458595,-1,-2,325,642304e-9],[.3485808969,.3698255122,.5921658278]],[[1,0,326,.0007331172,-1,-2,327,.0010134201],[.3007084131,.3624922931,.7072426081]],[[0,1,328,.0110935597,-1,-2,329,-.0079127531],[.4416702092,.30287081,.5417376161]],[[0,1,330,.0129053099,-1,-2,331,-.0042430912],[.4374504089,.440158993,.7565190792]],[[0,1,332,-.0002130431,-1,-2,333,-.002230864],[.2310786992,.3568195999,.5749999285]],[[0,1,334,.002640052,-1,-2,335,.0751010329],[.3593688905,.636356771,.232702896]],[[0,1,336,-.0077012968,-1,-2,337,.001558837],[.7074623704,.5700237155,.3590450883]],[[0,1,338,-.0004768794,-1,-2,339,.0008423473],[.2805441022,.4125418961,.6177995801]],[[1,0,340,-.01282511,-1,-2,341,-.0006515657],[.5403078198,.5633643866,.3356539011]],[[0,1,342,-.0120061599,-1,-2,343,.001321342],[.7109510899,.4903850853,.2824583054]],[[0,1,344,-.0203074403,-1,-2,345,.004018093],[.1891369969,.5377966166,.3119494915]],[[1,0,346,.0045315311,-1,-2,347,-.004438174],[.7206758261,.1854667962,.4981732965]],[[1,0,348,.001569201,-1,-2,349,-.0049516442],[.2638274133,.6871067286,.4714686871]],[[0,1,350,-.0274296794,-1,-2,351,.0014181969],[.1548285037,.4376842976,.6327368021]],[[0,1,352,-.0130789401,-1,-2,353,-.0035092779],[.3166814148,.6199743748,.4379687011]],[[1,0,354,.0189207308,-1,-2,355,.002168335],[.1470714062,.580945909,.3431949019]],[[0,1,356,.0016401591,-1,-2,357,.0001400592],[.3959457874,.3240025043,.5646647215]],[[1,0,358,-.0033137591,-1,-2,359,-.002945903],[.4274528027,.334166795,.6627960205]],[[0,1,360,.0001361223,-1,-2,361,.0006051203],[.4046927989,.5484058261,.3569940925]],[[0,1,362,-.0175139904,-1,-2,363,-.0187350307],[.182415098,.7971820235,.5068569183]],[[1,0,364,.01206565,-1,-2,365,-.0026544179],[.2167007029,.6584178805,.4628243148]],[[1,0,366,.001450129,-1,-2,367,.0109540196],[.2090252042,.5112305284,.778457582]],[[0,1,368,.0157717094,-1,-2,369,-.0142526897],[.5132359266,.1742414981,.5267148018]],[[0,1,370,304119e-10,-1,-2,371,.0234862994],[.3418447971,.5631265044,.2006393969]],[[1,0,372,.005220545,-1,-2,373,-.0258124303],[.6249648929,.3203228116,.5199329853]],[[0,1,374,-.001952665,-1,-2,375,-.008147005],[.6140705943,.6592895985,.3711124957]],[[1,0,376,.0032962449,-1,-2,377,-.001396131],[.2952111959,.332080394,.5528414845]],[[0,1,378,-.0041055442,-1,-2,379,-.0108887795],[.171055004,.3359434903,.5674905181]],[[1,0,380,-.0076768422,-1,-2,381,-.0097729787],[.4773241878,.8081045151,.4845828116]],[[1,0,382,.0060439711,-1,-2,383,-.0004613464],[.6784002185,.551463902,.3642359972]],[[1,0,384,.0579923615,-1,-2,385,.0005938498],[.1254435033,.4424878955,.5728461742]],[[0,1,386,-.0062353481,-1,-2,387,-.0127849299],[.2805041969,.1950912029,.5652924776]],[[1,0,388,.0004197367,-1,-2,389,806468e-9],[.616648376,.4526579976,.5944486856]],[[1,0,390,-.001633901,-1,-2,391,-.00483],[.4086942077,.2793526947,.6444935203]],[[1,0,392,-.0063992068,-1,-2,393,.1081919968],[.5671656132,.5311812162,.2614356875]],[[1,0,394,.0006505656,-1,-2,395,.0206112508],[.2996774018,.4489943087,.6888279915]],[[1,0,396,-.02512905,-1,-2,397,.001792294],[.5196864009,.3466995955,.5533587933]],[[1,0,398,.001562622,-1,-2,399,-.0006189873],[.3081440032,.2693870962,.5544489026]],[[0,1,400,.0048111421,-1,-2,401,.0022484229],[.5587847829,.4672113061,.60908252]],[[0,1,402,-.0301472396,-1,-2,403,.2754867971],[.9027591944,.4719834924,.2196920067]],[[1,0,404,.003689463,-1,-2,405,.0072957701],[.6273009181,.4839217961,.6909062266]],[[0,1,406,-.0562110692,-1,-2,407,-.002647856],[.1738487929,.6304144859,.4474301934]],[[1,0,408,-.0014534,-1,-2,409,.002854092],[.5302538276,.5338397026,.3796882927]],[[1,0,410,.0005824302,-1,-2,411,.0009250948],[.3269836903,.4554812014,.6358348131]]]],[22.585290908813477,[[[0,1,412,.0198064409,-1,-2,413,.0007039561],[.2809725106,.3119826019,.7090306282]],[[0,1,414,.002556378,-1,-2,415,.001082416],[.2981947958,.3020560145,.5808811188]],[[1,0,416,-.0009289377,-1,-2,417,-.0180097297],[.3738102913,.2163126022,.6619253755]],[[1,0,418,.0023500191,-1,-2,419,.0008182249],[.2910403907,.5578622818,.3366627991]],[[0,1,420,.0006209532,-1,-2,421,.0009678097],[.4072425961,.6859595776,.3105461895]],[[1,0,422,.0004800021,-1,-2,423,905386e-10],[.3337332904,.3370958865,.5451210737]],[[0,1,424,-.0439147986,-1,-2,425,-.0056501338],[.2625670135,.6050462723,.323241502]],[[1,0,426,.0038661491,-1,-2,427,-630694e-10],[.3262613118,.581730783,.4164389968]],[[1,0,428,.0525337383,-1,-2,429,.0013818661],[.7095398903,.5292875767,.2541388869]],[[1,0,430,-.0008926407,-1,-2,431,.0855795071],[.4085341096,.5263236165,.3003202975]],[[1,0,432,-.0001834334,-1,-2,433,-.0097924815],[.4029205143,.3521319926,.6664004922]],[[0,1,434,.0144286202,-1,-2,435,-.0456870012],[.459356606,.1474756002,.517863214]],[[0,1,436,-.002576309,-1,-2,437,-.0383018591],[.1837278008,.8082658052,.5166687965]],[[0,1,438,.0028978291,-1,-2,439,-.002516506],[.4798013866,.3346295953,.5444449186]],[[0,1,440,.0005628198,-1,-2,441,.0036684391],[.3589026928,.598312974,.2983964086]],[[1,0,442,.002131979,-1,-2,443,.007603731],[.6163223982,.5217130184,.2054159045]],[[1,0,444,-.0001166808,-1,-2,445,.003165951],[.3446668983,.5597484708,.2673786879]],[[0,1,446,-.0225694999,-1,-2,447,271296e-9],[.6900268197,.4486638904,.5508785248]],[[0,1,448,-.0154344598,-1,-2,449,-.0084861657],[.2048323005,.1254952997,.5060356259]],[[0,1,450,-.1180747002,-1,-2,451,-.001230008],[.0676330626,.5660700798,.4292201102]],[[0,1,452,-.0070290351,-1,-2,453,.0089325206],[.7136403918,.4338876009,.7060875297]],[[1,0,454,-.0477359816,-1,-2,455,-.0441555791],[.5268685222,.2580580115,.5406960845]],[[0,1,456,-.0259834807,-1,-2,457,-.0047885831],[.1905054003,.2551892996,.5339077115]],[[0,1,458,.0067423452,-1,-2,459,.0116547504],[.4693309963,.5261964202,.3145434856]],[[0,1,460,-.005698273,-1,-2,461,-.007298335],[.1756853014,.7774729729,.512429297]],[[0,1,462,.0079091778,-1,-2,463,-.0001587498],[.5284559727,.3887802064,.5501173735]],[[0,1,464,-.0062235878,-1,-2,465,.001330886],[.2489829063,.4262146056,.593506217]],[[1,0,466,.0052055279,-1,-2,467,.0140651697],[.2545222938,.4851990044,.702141881]],[[0,1,468,-.006738415,-1,-2,469,.0033406781],[.7143270969,.5175725222,.2808643878]],[[1,0,470,-.0118806995,-1,-2,471,.001422638],[.5173221827,.450286597,.5795695186]],[[1,0,472,.002985813,-1,-2,473,-.0020481581],[.1915116012,.6502432227,.4559315145]],[[0,1,474,.001712273,-1,-2,475,-.0169808697],[.5376247168,.7056233287,.4914605916]],[[0,1,476,-.001129047,-1,-2,477,.002862006],[.267870605,.4410853982,.6368319988]],[[0,1,478,-.0038065759,-1,-2,479,.0059090271],[.2763563991,.4867301881,.6728776097]],[[0,1,480,.001100437,-1,-2,481,-.0023396299],[.4070514143,.2604948878,.6154860258]],[[0,1,482,-.0036068161,-1,-2,483,.0408311896],[.5731999874,.4973376989,.7387006879]],[[0,1,484,-.007108225,-1,-2,485,-.0009375973],[.6984751225,.2691167891,.4741779864]],[[0,1,486,-.001674082,-1,-2,487,.0882877037],[.3551014066,.5244613886,.2096650004]],[[0,1,488,.0008200963,-1,-2,489,-.0007662462],[.41310969,.4620293081,.6775410175]],[[1,0,490,.0006576967,-1,-2,491,-.0021304791],[.5628275275,.5576859713,.457765013]],[[1,0,492,-.0003731705,-1,-2,493,-.0111722304],[.4959256053,.5625635982,.2047107965]],[[1,0,494,.0434352197,-1,-2,495,.0009673616],[.2242148072,.4533343911,.6199932098]],[[0,1,496,-.0031452889,-1,-2,497,.001523313],[.6662756205,.5007988214,.2384992987]],[[1,0,498,.002085428,-1,-2,499,.0360982008],[.3753500879,.517717123,.1634493023]],[[1,0,500,.001617957,-1,-2,501,-621323e-9],[.2587381899,.6299533844,.4658789933]],[[1,0,502,.0007187854,-1,-2,503,-.03933952],[.3354076147,.2154128999,.523571372]],[[0,1,504,-.001098883,-1,-2,505,.0021191421],[.6468896866,.2893089056,.5254815817]]]],[25.60930061340332,[[[0,1,506,.0052359891,-1,-2,507,-.0022169889],[.3299711049,.7041593194,.3235465884]],[[1,0,508,-.0082303593,-1,-2,509,-.0082303593],[.4961170852,.7128043175,.4961170852]],[[0,1,510,.0004534326,-1,-2,511,-.0004177706],[.3208472133,.6613916755,.3551332951]],[[0,1,512,.0027823769,-1,-2,513,-603619e-10],[.3710134923,.57463938,.3894880116]],[[1,0,514,.003506179,-1,-2,515,.0001701312],[.3054102957,.2885577977,.6487745047]],[[1,0,516,-.002337893,-1,-2,517,-.0021369171],[.3174431026,.3820919991,.5232893229]],[[0,1,518,.0010250401,-1,-2,519,-447262e-10],[.3622795045,.6538959146,.4003680944]],[[1,0,520,.0005710229,-1,-2,521,.0005774301],[.3893173039,.5614532828,.3687644005]],[[1,0,522,.0007969209,-1,-2,523,.0003594595],[.6443027854,.3380852938,.5824648142]],[[1,0,524,439739e-9,-1,-2,525,-.0008906143],[.3938767016,.3427971005,.5515698791]],[[1,0,526,.0054110242,-1,-2,527,-.0008576491],[.3803538084,.6439505219,.4168345928]],[[0,1,528,-.0220006499,-1,-2,529,-.0078731682],[.6654601097,.4182722867,.5604724288]],[[0,1,530,-.0274444595,-1,-2,531,.0019792269],[.6586862803,.3244912028,.4882870018]],[[0,1,532,-.0056783692,-1,-2,533,150572e-10],[.2229079008,.4107285142,.5747591257]],[[0,1,534,-.005413671,-1,-2,535,.005367924],[.2065797001,.4926423132,.7139484882]],[[0,1,536,-.0031426661,-1,-2,537,.0109073902],[.6780086756,.5214930177,.114399597]],[[1,0,538,.0058436762,-1,-2,539,905072e-10],[.1937526017,.3812577128,.5514187813]],[[0,1,540,-.0163457897,-1,-2,541,.00159875],[.2474023998,.4817782938,.5923079848]],[[0,1,542,-.0040257978,-1,-2,543,-.0067750472],[.7508208752,.2879810929,.519969523]],[[0,1,544,-.003247069,-1,-2,545,.001540962],[.3044910133,.4063482881,.5676562786]],[[0,1,546,-.0128581198,-1,-2,547,-.0001482467],[.0967175588,.4537833035,.6115375161]],[[1,0,548,-.009021081,-1,-2,549,-.02879503],[.4807750881,.3403795063,.5255529284]],[[1,0,550,.009021081,-1,-2,551,.0074121179],[.7505835891,.5455446839,.3226068914]],[[0,1,552,-.0037217529,-1,-2,553,.1986588985],[.2311848998,.527104795,.1469929963]],[[0,1,554,152087e-10,-1,-2,555,-.0039089918],[.3678138852,.7131929994,.499386698]],[[0,1,556,.0025106289,-1,-2,557,.0002392166],[.5312054157,.4689378142,.5714021921]],[[1,0,558,.0069443132,-1,-2,559,.001206563],[.6948797703,.4004504979,.5874881744]],[[0,1,560,.0025106289,-1,-2,561,.001751404],[.5329571962,.5545849204,.3449581861]],[[0,1,562,-.004197821,-1,-2,563,.0013092851],[.1217183024,.537504971,.3415625095]],[[0,1,564,.0006739618,-1,-2,565,-.0105307102],[.4195179045,.3460753858,.5155860186]],[[0,1,566,-.4067229927,-1,-2,567,-.0263145491],[.0580656789,.1473449022,.5559378266]],[[1,0,568,.002255715,-1,-2,569,.0121548604],[.5477715135,.420779109,.5621880889]],[[0,1,570,-.0184365399,-1,-2,571,.0005367615],[.6447147131,.2765127122,.4888595939]],[[1,0,572,-.0026265541,-1,-2,573,-.0005111981],[.5264691114,.5785310268,.4291102886]],[[1,0,574,.0004145484,-1,-2,575,-.0005502875],[.3455410898,.6026918888,.4143893123]],[[0,1,576,-.001034772,-1,-2,577,-.0033966631],[.609529376,.6108282208,.4707720876]],[[1,0,578,.0031795909,-1,-2,579,-.0001652895],[.3244366944,.3830757141,.5734326243]],[[1,0,580,.008372521,-1,-2,581,-.002579981],[.6610919237,.6139307022,.4686149955]],[[1,0,582,.0009019439,-1,-2,583,.0003695221],[.3520022035,.2578754127,.5467242002]],[[0,1,584,.0009974614,-1,-2,585,-.003668804],[.4820146859,.5710150003,.4831911027]],[[0,1,586,-.0008950103,-1,-2,587,.0051904921],[.6133679152,.4928582907,.258130908]],[[0,1,588,.0004227444,-1,-2,589,.0085176714],[.4471124113,.5161024928,.3316533864]],[[0,1,590,-.0366236083,-1,-2,591,-.0041103712],[.0926062167,.8522114754,.5137907863]],[[1,0,592,-.0066017332,-1,-2,593,.0255786404],[.5459060073,.5219352841,.1927185953]],[[1,0,594,.0114474399,-1,-2,595,724275e-9],[.1916002035,.5231571198,.353534013]],[[1,0,596,.0097127501,-1,-2,597,-.0113375699],[.6464101076,.7383037806,.4964743853]],[[0,1,598,-.0081453882,-1,-2,599,-.0085570756],[.3611705899,.3421907127,.5943511724]],[[0,1,600,.0022993309,-1,-2,601,.0038430931],[.4550104141,.4716862142,.6656190753]],[[1,0,602,-.0009911654,-1,-2,603,.0254964698],[.4592716992,.6563401222,.1258835047]],[[1,0,604,-.0157483593,-1,-2,605,-.0180461202],[.5239502192,.8015851974,.5007957816]],[[1,0,606,.0103233904,-1,-2,607,.0016452241],[.227482006,.4351946115,.5867627859]],[[0,1,608,.0158811491,-1,-2,609,.0105865197],[.4465051889,.4544458091,.5707110763]],[[0,1,610,-.0215316899,-1,-2,611,.0052480469],[.65276438,.3444727957,.5324636102]]]],[32.64712905883789,[[[0,1,612,.001821934,-1,-2,613,.0081313942],[.3108788133,.3133237064,.6645867229]],[[0,1,614,.001705598,-1,-2,615,-744835e-10],[.2640131116,.5647205114,.3485372961]],[[1,0,616,.0003834239,-1,-2,617,.0031868911],[.3140654862,.6489198804,.3887729049]],[[1,0,618,.1604432017,-1,-2,619,-.006728556],[.7216529846,.1653137952,.513982594]],[[0,1,620,72638e-10,-1,-2,621,555512e-9],[.3140619993,.5993698835,.3317398131]],[[0,1,622,-.0108223204,-1,-2,623,-.0045834021],[.2652938068,.1849568933,.531395793]],[[1,0,624,-.0030205071,-1,-2,625,.0778646171],[.4040099978,.6158189774,.1786486953]],[[0,1,626,.0264943801,-1,-2,627,.0369121097],[.4511089921,.4528219998,.5972282887]],[[1,0,628,.0057857791,-1,-2,629,.0009384977],[.2533892095,.3410412073,.5923643708]],[[0,1,630,-.0110032,-1,-2,631,-.001173764],[.6958044171,.3851084113,.5408189297]],[[0,1,632,-.003659667,-1,-2,633,-.002482275],[.2009308934,.6295393109,.439504087]],[[0,1,634,-.0044606072,-1,-2,635,-.003596965],[.2405299991,.5450174212,.3782357872]],[[0,1,636,-.003622256,-1,-2,637,.001205934],[.3033896983,.463377893,.6335952282]],[[1,0,638,.0043124938,-1,-2,639,-.004496125],[.6598826051,.6621696949,.4755246937]],[[0,1,640,-.001386069,-1,-2,641,-.0005158846],[.2801201046,.3829489052,.5623626709]],[[0,1,642,7033e-8,-1,-2,643,-.0002097655],[.4536342919,.5608139038,.4265779853]],[[1,0,644,.001364226,-1,-2,645,.001548366],[.2637091875,.4170750976,.5932987928]],[[0,1,646,.1917960942,-1,-2,647,-.0044776909],[.5256764293,.6632621884,.4892588854]],[[0,1,648,-.1264918,-1,-2,649,652533e-10],[.1499778926,.4233320057,.5756040215]],[[0,1,650,.0041856421,-1,-2,651,.0002747823],[.5288826823,.452401787,.5604125261]],[[0,1,652,-.002290681,-1,-2,653,.00167445],[.5578274131,.332305789,.555878818]],[[1,0,654,.001234976,-1,-2,655,-.0087158754],[.3653947115,.1924533993,.5313649774]],[[1,0,656,.0046613622,-1,-2,657,-.0085815992],[.2027730942,.7636060119,.5140826106]],[[0,1,658,.0143521205,-1,-2,659,-.0077948719],[.5252975821,.2632937133,.5328689218]],[[0,1,660,-.003415568,-1,-2,661,-.0042639091],[.2416087985,.3936544955,.5478742123]],[[0,1,662,.0087177698,-1,-2,663,-.003223263],[.4788199067,.3631612062,.5288316011]],[[0,1,664,-.0421883687,-1,-2,665,.0198757499],[.6931139231,.4520100057,.6855055094]],[[1,0,666,-.0311345104,-1,-2,667,.0057032388],[.5300424099,.5606892109,.4230622947]],[[1,0,668,.0052733682,-1,-2,669,-.0031231069],[.3247228861,.1985695958,.5349872708]],[[0,1,670,.0004645385,-1,-2,671,.0303558894],[.4207508862,.5153458714,.311810106]],[[0,1,672,-.004299277,-1,-2,673,195092e-9],[.3274506927,.595307827,.4225521088]],[[0,1,674,-.0077784481,-1,-2,675,.0169175994],[.7211179733,.4936591983,.7030277252]],[[0,1,676,-.0519485697,-1,-2,677,-.005475122],[.1425534934,.6059331894,.4393995106]],[[0,1,678,152108e-10,-1,-2,679,.001023558],[.4488849938,.4256550074,.579543829]],[[0,1,680,-.0001042772,-1,-2,681,.0087853782],[.4246039987,.4958009124,.6759430766]],[[0,1,682,.0034012699,-1,-2,683,.0005858238],[.5423480868,.3636542857,.5464348793]],[[0,1,684,-.002297336,-1,-2,685,-.0143301897],[.2548818886,.6587656736,.4532802105]],[[0,1,686,.0009856597,-1,-2,687,-.0466407612],[.3822771013,.3077321947,.5244132876]],[[0,1,688,-.1190730035,-1,-2,689,.0193332806],[.1033862978,.5554745197,.3221316934]],[[0,1,690,.0314278491,-1,-2,691,.0002008213],[.4682379067,.537307024,.3800666928]],[[0,1,692,-.00625849,-1,-2,693,.0082861045],[.1799207032,.5095068812,.7544605136]],[[0,1,694,.0020529709,-1,-2,695,.0032524869],[.5628644824,.4801689088,.5802102089]],[[0,1,696,-.0318849012,-1,-2,697,.001837934],[.1742745042,.3466596901,.5107154846]],[[1,0,698,-.0004851268,-1,-2,699,-.0025407879],[.5326086283,.6342775226,.4992693067]],[[0,1,700,-.0051559061,-1,-2,701,-.0449687503],[.3433429003,.1868136972,.521546483]],[[1,0,702,.0058984281,-1,-2,703,.003276312],[.6229305267,.4935772121,.721794486]],[[1,0,704,-.0001016152,-1,-2,705,-162903e-9],[.5007976294,.602414906,.2329508066]],[[0,1,706,.0090541365,-1,-2,707,.0353984907],[.4510416985,.5141996741,.2860291898]],[[0,1,708,.0056469352,-1,-2,709,-.002480719],[.470492512,.4179851115,.6726647019]],[[0,1,710,-.0041088788,-1,-2,711,-.002071447],[.5809801817,.6074783802,.4524059892]],[[0,1,712,-.0028939061,-1,-2,713,.0013467279],[.3383519948,.5696910024,.3970845044]],[[0,1,714,-.0907791331,-1,-2,715,-.0831717625],[.1502701938,.7573670745,.4936437011]],[[0,1,716,-.0014107,-1,-2,717,.0556687601],[.3390932977,.5025097132,.742208302]],[[0,1,718,.0577015392,-1,-2,719,-.4250329137],[.519737184,.0973469168,.5185739994]],[[0,1,720,-.0004438072,-1,-2,721,.0001792477],[.3649350107,.5619279146,.3760297]],[[1,0,722,.005038247,-1,-2,723,.0151911704],[.6328445077,.4936082065,.7426524758]],[[0,1,724,-.0123003898,-1,-2,725,.0015168031],[.1389349997,.5091962218,.3482648134]],[[1,0,726,.0009575455,-1,-2,727,-.0189622007],[.6036316752,.2319173068,.5116652846]],[[0,1,728,-.0222722609,-1,-2,729,-.0251452308],[.6555022001,.1326071024,.4674034119]],[[0,1,730,.0195339005,-1,-2,731,-.001123135],[.5182027221,.6318243146,.4825519025]],[[0,1,732,-.001486114,-1,-2,733,.0003500289],[.2918671072,.5621371269,.424921304]],[[1,0,734,-.001123135,-1,-2,735,.0104097398],[.4813745022,.5184006095,.2051223069]],[[0,1,736,-.0878325626,-1,-2,737,.0016584879],[.1179922,.4987811148,.6973755956]],[[1,0,738,-.002300875,-1,-2,739,.03302617],[.5339831114,.5033289194,.6851906776]],[[0,1,740,-.001358507,-1,-2,741,.0007806749],[.3002822101,.4593083858,.6440045238]],[[1,0,742,-.0180257596,-1,-2,743,.001235491],[.5311291218,.4729106128,.5721461177]],[[0,1,744,-.0009258303,-1,-2,745,80124e-8],[.3662332892,.5361989737,.3008632958]]]],[30.672130584716797,[[[0,1,746,.0024914839,-1,-2,747,-.0504885986],[.342238903,.7703458071,.451639086]],[[1,0,748,-.0007783835,-1,-2,749,.0002357289],[.3256342113,.3406555951,.5897027254]],[[0,1,750,.0045575071,-1,-2,751,.0081241988],[.4306578934,.7149587274,.4345684946]],[[0,1,752,-.0004461216,-1,-2,753,-.0002897294],[.3295974135,.5845620036,.352668792]],[[0,1,754,71605e-10,-1,-2,755,-.0003849771],[.4081954956,.4203113019,.6634126902]],[[0,1,756,.0001948986,-1,-2,757,-.0170838498],[.3942466974,.2294072062,.5238960981]],[[0,1,758,835137e-9,-1,-2,759,.0007549961],[.3026031852,.6032196283,.3412458897]],[[1,0,760,.0080216713,-1,-2,761,-.0389305092],[.7306240797,.359932512,.523438096]],[[1,0,762,-703488e-10,-1,-2,763,-.0085350573],[.3493758142,.2746109068,.562658608]],[[0,1,764,.0108544501,-1,-2,765,453295e-9],[.5282226205,.4522049129,.6054301858]],[[0,1,766,.0001811715,-1,-2,767,.0004664156],[.3306862116,.1455000043,.5384927988]],[[1,0,768,-.0084854793,-1,-2,769,-.0189343095],[.4814155996,.3563741148,.5405145288]],[[1,0,770,.0049814549,-1,-2,771,.003428678],[.6957743168,.505089283,.2316994965]],[[1,0,772,.0004420379,-1,-2,773,.0002382255],[.6018581986,.475508213,.5585237741]],[[0,1,774,-.0064261639,-1,-2,775,.0099637769],[.2282465994,.404058814,.5650169849]],[[0,1,776,.0136540504,-1,-2,777,-.0099892877],[.5267739296,.679404974,.4797033966]],[[1,0,778,.0365586318,-1,-2,779,489994e-10],[.0884257331,.4020788074,.5457332134]],[[0,1,780,.0136540504,-1,-2,781,.001880278],[.5267612934,.4806052148,.6394364834]],[[0,1,782,-.0136540504,-1,-2,783,.00127787],[.1724810004,.4479824007,.6310008764]],[[1,0,784,988434e-9,-1,-2,785,145115e-10],[.5948169231,.4854174852,.5309361219]],[[0,1,786,-.0002277543,-1,-2,787,-.0147537403],[.3183631897,.3084976077,.5352026224]],[[0,1,788,-.0034148251,-1,-2,789,.0075806682],[.6115326881,.495164603,.7061331272]],[[1,0,790,-.0057734689,-1,-2,791,740337e-10],[.3754220903,.4115517139,.5889444947]],[[0,1,792,-.0082278084,-1,-2,793,.0053380909],[.0956105664,.5300508738,.3961898088]],[[0,1,794,-.0027049109,-1,-2,795,.0077341339],[.6481869221,.5110440254,.3121519089]],[[0,1,796,.0108866096,-1,-2,797,.0110386601],[.4801428914,.542971015,.4162363112]],[[0,1,798,-.0100542,-1,-2,799,.007707288],[.7329335213,.5356872082,.3455547094]],[[0,1,800,-582781e-9,-1,-2,801,-.002573922],[.3655022085,.3776760101,.5391774774]],[[0,1,802,-.0070167761,-1,-2,803,-.001772729],[.4039304852,.6950443983,.4981116951]],[[1,0,804,-.0163182896,-1,-2,805,-.0116630001],[.5296732783,.5842639804,.4789502919]],[[1,0,806,.0025881489,-1,-2,807,-.0037328999],[.6092178822,.6721742749,.4066894054]],[[0,1,808,-.001435593,-1,-2,809,.00183409],[.3585087955,.5371158123,.4033507109]],[[1,0,810,.1228028983,-1,-2,811,.0502287],[.1547572017,.5433843732,.0842926726]],[[1,0,812,-.0214370005,-1,-2,813,-.0310096201],[.4860053957,.1833010018,.5207554102]],[[0,1,814,-.0129737202,-1,-2,815,.001581802],[.70482409,.4170587063,.5865163803]],[[1,0,816,-.0097806249,-1,-2,817,.001173574],[.5307918191,.5522453189,.3507165015]],[[1,0,818,.001465163,-1,-2,819,.0023532149],[.3042651117,.5339323282,.2806236148]],[[0,1,820,-.0061809681,-1,-2,821,.0006568865],[.6410133243,.5620871186,.439031899]],[[1,0,822,.0262280107,-1,-2,823,-.0179581102],[.6445556879,.2002713978,.4624665082]],[[1,0,824,-.0076468722,-1,-2,825,-.002748281],[.5263200998,.5873981118,.4836600125]],[[1,0,826,.0138518503,-1,-2,827,.002636919],[.1566130966,.4270178974,.5806660056]],[[0,1,828,-.00315136,-1,-2,829,-147885e-10],[.6215866208,.5576642752,.4122002125]],[[0,1,830,-.0736769885,-1,-2,831,-.003091278],[.1536709964,.6344268918,.4507412016]],[[0,1,832,.0079240967,-1,-2,833,.0085778041],[.5457975268,.5401657224,.389079988]],[[1,0,834,.0055403169,-1,-2,835,-.0001188651],[.3555611074,.5836750269,.4274316132]],[[0,1,836,-.0184083693,-1,-2,837,-.0023490579],[.5860440135,.4498957992,.5498198867]],[[1,0,838,-.0076157399,-1,-2,839,-.003319097],[.4100992978,.6701378822,.4353001118]],[[1,0,840,-.0009464298,-1,-2,841,.008785855],[.5391176939,.5504050255,.3990935087]],[[1,0,842,.0001639546,-1,-2,843,-.002350894],[.3592933118,.4034172893,.5806077123]],[[1,0,844,7545e-8,-1,-2,845,.0270184893],[.5412384868,.4944922924,.5589436293]],[[1,0,846,.0008456121,-1,-2,847,-.001168711],[.5809218287,.4746957123,.2845895886]],[[1,0,848,.0228975005,-1,-2,849,.7087926269],[.2414411008,.5195764899,.1030092016]],[[1,0,850,.03748383,-1,-2,851,.00128275],[.1814638972,.4246071875,.5707973242]],[[0,1,852,-.0051718312,-1,-2,853,.002754594],[.6143323183,.5205671191,.4220441878]],[[0,1,854,-.003607292,-1,-2,855,-.0002525875],[.3182592094,.5710468292,.4226093888]],[[1,0,856,-.0070514749,-1,-2,857,-.0054323762],[.5162829757,.2666288912,.5214679837]],[[1,0,858,-146529e-10,-1,-2,859,-.001855692],[.3981761038,.3322763145,.5705834031]],[[1,0,860,.0047609541,-1,-2,861,.001567626],[.6636558175,.5505567789,.4420661926]],[[1,0,862,.0054239919,-1,-2,863,-.0064692399],[.5959938169,.5369594097,.3744339943]],[[0,1,864,-.0007803854,-1,-2,865,.0450864509],[.4103595018,.5177506804,.1878100038]],[[0,1,866,-.0051405388,-1,-2,867,-.0212361291],[.2352892011,.1708751023,.5424973965]],[[0,1,868,-.002376334,-1,-2,869,.0541225895],[.5836530924,.5117433071,.1865931004]],[[0,1,870,-.0005349298,-1,-2,871,-.0005845405],[.5108693242,.4775491059,.2439853996]]]],[34.67707824707031,[[[0,1,872,.003003194,-1,-2,873,.0006916121],[.3349649906,.4518367946,.7289354205]],[[0,1,874,.0112127904,-1,-2,875,-761082e-9],[.2950800955,.5669054985,.2830851078]],[[0,1,876,.0001198458,-1,-2,877,-.0001972535],[.409057796,.6951494217,.4637868106]],[[1,0,878,-.005518042,-1,-2,879,.001214825],[.3167675138,.3316706121,.539639771]],[[0,1,880,-.0042497441,-1,-2,881,-.0094915722],[.2600573897,.7484294772,.507319212]],[[1,0,882,653786e-9,-1,-2,883,-497411e-9],[.395201087,.5880274773,.355212003]],[[0,1,884,-.0430792496,-1,-2,885,-.0005199909],[.2434878051,.3195562959,.5585454702]],[[1,0,886,-.0045451629,-1,-2,887,-.0079610404],[.4845289886,.3801181018,.5358511806]],[[1,0,888,-.0003191934,-1,-2,889,-.0192238893],[.4356329143,.2613066137,.615549624]],[[0,1,890,-.001307699,-1,-2,891,.0198250394],[.594206214,.4945428073,.7384855151]],[[0,1,892,-.0022013281,-1,-2,893,-.0078596706],[.221448198,.3600977063,.5298550129]],[[1,0,894,.00141422,-1,-2,895,-.0112327598],[.5776566267,.6934456825,.4827207029]],[[1,0,896,.0029746301,-1,-2,897,.0005328383],[.321667701,.3962500095,.5680363774]],[[1,0,898,.0101052597,-1,-2,899,-.0116536999],[.7567418218,.6523556709,.5027053952]],[[0,1,900,-.0070609981,-1,-2,901,.0022343141],[.2538770139,.4387277067,.6177632213]],[[1,0,902,-.0298022795,-1,-2,903,.001161184],[.5201140046,.4647909999,.6184254885]],[[1,0,904,.0009482445,-1,-2,905,.0004128463],[.3040994108,.4518808126,.6245782971]],[[0,1,906,-.03120354,-1,-2,907,.0027652881],[.27889359,.4698500037,.6502454281]],[[1,0,908,.0256447792,-1,-2,909,-.0075331531],[.1805171072,.3208068907,.5522022843]],[[1,0,910,.003204715,-1,-2,911,-.0002428248],[.6436933875,.5676705241,.4509103894]],[[0,1,912,-.0006197934,-1,-2,913,-.0008010103],[.312214613,.2965193987,.5230494738]],[[1,0,914,-.0009181684,-1,-2,915,.001223953],[.5464711785,.4618502855,.5679548979]],[[0,1,916,-.0006874373,-1,-2,917,-.001825247],[.5430880189,.5433623195,.3385221064]],[[1,0,918,-.0074570789,-1,-2,919,.0053775748],[.5265594721,.4857215881,.6815124154]],[[1,0,920,.003760231,-1,-2,921,.0008775222],[.283216089,.3966830969,.5512480736]],[[1,0,922,.005508448,-1,-2,923,-.0007594905],[.6784620285,.3906503022,.5457202792]],[[1,0,924,.001635266,-1,-2,925,-.0001275085],[.3640204072,.5829724073,.4194979966]],[[0,1,926,.0220676102,-1,-2,927,-.0192037895],[.4606702924,.3261483014,.5236080885]],[[0,1,928,-.0129981097,-1,-2,929,-.003133269],[.7022112012,.2870470881,.5076476932]],[[1,0,930,-.0052937558,-1,-2,931,.002185707],[.4709520936,.4708291888,.6169841886]],[[0,1,932,-.0045750709,-1,-2,933,-.0451521389],[.3114252985,.1851435006,.5504814982]],[[1,0,934,-.002778356,-1,-2,935,-.002575248],[.4937348068,.6152948141,.4735499918]],[[1,0,936,.001161413,-1,-2,937,.0023350189],[.6510571837,.4088341892,.5684152246]],[[1,0,938,.003849929,-1,-2,939,.002452963],[.3025828898,.5232502818,.2017620951]],[[1,0,940,.003673139,-1,-2,941,.0021937101],[.6428425908,.4328865111,.6420509815]],[[1,0,942,-.0064666872,-1,-2,943,-.0057186252],[.525406599,.2490984052,.5287619233]],[[1,0,944,.0009994188,-1,-2,945,-782765e-9],[.3329795897,.3598344922,.5498340726]],[[0,1,946,.0043231188,-1,-2,947,.004083829],[.4818705022,.5266330242,.3105789125]],[[1,0,948,305159e-9,-1,-2,949,.001264028],[.3995291889,.3228437901,.5819215178]],[[0,1,950,-.0101526603,-1,-2,951,-.002686369],[.8026071191,.3875617087,.5466570854]],[[1,0,952,-.0090515614,-1,-2,953,-.0063204211],[.4372057915,.1126551032,.639541626]],[[0,1,954,.00261173,-1,-2,955,.0143390195],[.5423989296,.4979273081,.604223609]],[[1,0,956,.002845278,-1,-2,957,147833e-10],[.3491092026,.4195067883,.5775966048]],[[0,1,958,.0081814555,-1,-2,959,.006632199],[.4885987043,.544446826,.4420995116]],[[0,1,960,-.0022483461,-1,-2,961,.0123745603],[.6699792147,.4478605986,.6564893723]],[[1,0,962,-.0066516688,-1,-2,963,-.0085750613],[.5511878729,.4017445147,.5405536294]],[[1,0,964,.0065078442,-1,-2,965,.0286752097],[.2294393033,.5177900195,.3567756116]],[[0,1,966,.0070673861,-1,-2,967,.001236783],[.5564699769,.3627698123,.5572413802]],[[1,0,968,.0074818679,-1,-2,969,.004710984],[.6784911156,.4121252894,.6072235703]],[[1,0,970,-.006940579,-1,-2,971,.0333020985],[.5459766984,.5276706815,.2374915928]],[[1,0,972,.0361046307,-1,-2,973,.0196746495],[.0724927932,.4626345932,.8208963275]],[[0,1,974,.0034766151,-1,-2,975,.001398737],[.520873189,.5484414101,.4230034947]],[[1,0,976,.0040974249,-1,-2,977,.0026973791],[.2780553102,.5403831005,.3790988922]],[[1,0,978,-.00565917,-1,-2,979,.0003946097],[.4798336029,.3766950071,.542922914]],[[1,0,980,.0021750571,-1,-2,981,.001461444],[.6207162738,.3357945085,.5142632127]],[[1,0,982,-.0005300657,-1,-2,983,.1486930996],[.5344640017,.5159608126,.256182313]],[[1,0,984,-588165e-10,-1,-2,985,-.001627537],[.5123091936,.6017646194,.310937196]],[[0,1,986,-.0128818098,-1,-2,987,.0009498292],[.2712287009,.5442442298,.4028888047]],[[1,0,988,-.0123159997,-1,-2,989,.0090286601],[.4736065865,.7451434731,.3487991989]],[[0,1,990,-.0868761167,-1,-2,991,-151076e-10],[.2290333062,.5517889857,.4393149018]],[[0,1,992,-.0174576603,-1,-2,993,-.002521947],[.0901679024,.6233540177,.4789459109]],[[0,1,994,.001065652,-1,-2,995,-.0042540301],[.5489696264,.557980895,.4375877976]],[[0,1,996,-.0090349102,-1,-2,997,-.0015231],[.3579156101,.5613660216,.393904388]],[[1,0,998,.002844115,-1,-2,999,-.0032824429],[.3901554942,.4528619051,.5441343188]],[[1,0,1e3,321617e-10,-1,-2,1001,301184e-10],[.5803111792,.3336850107,.550485611]],[[0,1,1002,-.0056150099,-1,-2,1003,-.0173892099],[.6124789119,.0872716308,.5204588175]],[[0,1,1004,-443611e-10,-1,-2,1005,103549e-9],[.393532902,.5918853879,.4119614065]],[[0,1,1006,.001593963,-1,-2,1007,.002544079],[.4839623868,.47873649,.6360663176]],[[0,1,1008,150832e-10,-1,-2,1009,-992822e-10],[.423111707,.4274589121,.6094048023]],[[1,0,1010,.0005537171,-1,-2,1011,.001918676],[.4271987975,.4497107863,.5549122095]],[[1,0,1012,-.0005076422,-1,-2,1013,.001723648],[.5477195978,.2882922888,.5615127087]]]],[36.72650146484375,[[[0,1,1014,.0130921695,-1,-2,1015,.0004144648],[.3338870108,.3099352121,.6677492261]],[[0,1,1016,.0218357295,-1,-2,1017,.0483239405],[.4369049072,.4301724136,.6153885126]],[[0,1,1018,.001609195,-1,-2,1019,.001346976],[.3387326002,.6248713732,.3594130874]],[[0,1,1020,.0001772906,-1,-2,1021,.0003674362],[.3868424892,.440934509,.5476474166]],[[0,1,1022,-.001235212,-1,-2,1023,.001170553],[.3260171115,.4111348987,.6088163853]],[[1,0,1024,-296954e-10,-1,-2,1025,.0002705074],[.4269422889,.4306466877,.5810514092]],[[1,0,1026,-796262e-10,-1,-2,1027,.0003315244],[.3669143021,.461066395,.6290590167]],[[1,0,1028,-.0523058288,-1,-2,1029,.0268804692],[.5328689814,.5213261247,.3231219947]],[[1,0,1030,-24203e-8,-1,-2,1031,-.001642464],[.3568570018,.3440661132,.5625604987]],[[1,0,1032,-.0002683029,-1,-2,1033,-.002264963],[.4561173022,.5321351886,.3674154878]],[[1,0,1034,.0156272091,-1,-2,1035,.1621132046],[.2029353976,.5563033223,.2618849874]],[[0,1,1036,-.0037391691,-1,-2,1037,-.002087842],[.6062194705,.5950763822,.4545117021]],[[1,0,1038,.002333421,-1,-2,1039,651164e-10],[.6435524225,.3520734012,.5179778934]],[[0,1,1040,.0074625718,-1,-2,1041,-.0220326893],[.532668829,.349198103,.5429236889]],[[0,1,1042,-.0083081611,-1,-2,1043,-.0004325937],[.2084023058,.3965272009,.5425453782]],[[1,0,1044,-.0322092287,-1,-2,1045,-.0009042484],[.5306411982,.5450385809,.4256696999]],[[1,0,1046,.00227275,-1,-2,1047,.0059820008],[.596861124,.4758140147,.3150944114]],[[1,0,1048,-.0005885662,-1,-2,1049,-.0008822719],[.4847748876,.5426316261,.4338341057]],[[1,0,1050,-744735e-10,-1,-2,1051,.0003914898],[.4287509918,.6345185041,.4101851881]],[[1,0,1052,-.0036939629,-1,-2,1053,-.0112078497],[.4849104881,.4146336913,.5471264124]],[[0,1,1054,-.0103374096,-1,-2,1055,.0036883641],[.2877183855,.5101901889,.7216951251]],[[1,0,1056,-.0038984281,-1,-2,1057,-.0059986729],[.5276182294,.6618459821,.4841631055]],[[1,0,1058,.0045043682,-1,-2,1059,.0177995302],[.1874157935,.4616934955,.7088965774]],[[0,1,1060,-.0184625704,-1,-2,1061,149313e-10],[.3001979887,.4561808109,.5610787868]],[[0,1,1062,-.0860212296,-1,-2,1063,-608188e-10],[.2341700941,.5672286153,.4199964106]],[[1,0,1064,.001267068,-1,-2,1065,.001369988],[.6207482219,.5394958854,.382386297]],[[1,0,1066,.0033162781,-1,-2,1067,-.001453204],[.7061681151,.3065513074,.4827373028]],[[1,0,1068,-.071492061,-1,-2,1069,.0019857979],[.5193122029,.4642435014,.5807694793]],[[1,0,1070,.0062516499,-1,-2,1071,.00270055],[.2949813902,.4585886896,.6022353768]],[[0,1,1072,.0111303898,-1,-2,1073,.0150928497],[.4357841015,.4561539888,.6119061708]],[[0,1,1074,-.0279433001,-1,-2,1075,44037e-9],[.6537144184,.3474723101,.5336967707]],[[0,1,1076,-.0122327702,-1,-2,1077,-.0006859141],[.3731676042,.5717229247,.4793379009]],[[0,1,1078,-.0038992991,-1,-2,1079,.0004911391],[.4056436121,.6174048185,.4471754134]],[[1,0,1080,.0082117748,-1,-2,1081,-.0455644801],[.617969811,.2285494953,.524956584]],[[0,1,1082,-.005363191,-1,-2,1083,-.0122749703],[.1784950048,.7261952758,.4550398886]],[[0,1,1084,.0054185991,-1,-2,1085,.0008184696],[.5252990723,.5445222259,.3272218108]],[[1,0,1086,.004135814,-1,-2,1087,.0003957801],[.7013831735,.4965943992,.329559803]],[[0,1,1088,.0046887691,-1,-2,1089,-.0182554405],[.5362641811,.649610877,.4757137001]],[[0,1,1090,-.0062736468,-1,-2,1091,.0024320169],[.2343741059,.4620118141,.6898419261]],[[0,1,1092,-.0496176295,-1,-2,1093,.001170121],[.2100719959,.4621528983,.579713583]],[[0,1,1094,-.0452372916,-1,-2,1095,.0047563422],[.2118262053,.4884614944,.6872498989]],[[1,0,1096,-.0148359695,-1,-2,1097,.0007743661],[.5275105834,.4172320962,.5491139889]],[[1,0,1098,.0148359695,-1,-2,1099,-.0008089254],[.2124876976,.5495215058,.4207795858]],[[0,1,1100,.0007751767,-1,-2,1101,-.0067618978],[.3321942091,.2212958038,.5232653022]],[[0,1,1102,-.0401358604,-1,-2,1103,-.0033651469],[.1101796031,.3810100853,.5617291927]],[[1,0,1104,.0007471301,-1,-2,1105,-.0042727389],[.579505682,.6392269135,.4711438119]],[[1,0,1106,.0036202511,-1,-2,1107,.0004730762],[.3409883976,.365930289,.5388171077]],[[1,0,1108,.033094909,-1,-2,1109,-.0115441196],[.7170385718,.638681829,.4681304097]],[[0,1,1110,-.007423447,-1,-2,1111,-.004225295],[.3263700902,.5767819285,.4346418083]],[[0,1,1112,.0181331094,-1,-2,1113,.007090305],[.4697827995,.4437389076,.6061668992]],[[0,1,1114,-.0132729402,-1,-2,1115,146322e-9],[.6558511257,.3376353979,.5091655254]],[[0,1,1116,-.0035790191,-1,-2,1117,-469971e-9],[.2947883904,.555698216,.4665456116]],[[0,1,1118,-.0481794402,-1,-2,1119,-.0009258136],[.733835578,.3543871939,.5285149813]],[[0,1,1120,-.01478073,-1,-2,1121,-.1002745032],[.1944441944,.0990492925,.5139853954]],[[0,1,1122,-938481e-9,-1,-2,1123,-.0028861361],[.5827109814,.3441427946,.5148838758]],[[1,0,1124,-.0436827615,-1,-2,1125,.0026115701],[.5207998157,.4835503101,.6322219968]],[[1,0,1126,.0436827615,-1,-2,1127,.001717953],[.1364538074,.4537320137,.6066750884]],[[1,0,1128,-.0339649096,-1,-2,1129,-.001099359],[.4968374968,.5831680894,.4688239992]],[[1,0,1130,.0543010794,-1,-2,1131,.001099359],[.7568289042,.4330148101,.5768468976]],[[1,0,1132,-149541e-10,-1,-2,1133,.0314158686],[.4443281889,.5274472833,.3037855923]],[[1,0,1134,.0108318496,-1,-2,1135,.0008654571],[.3581720889,.5937584043,.4294629991]],[[1,0,1136,.002274316,-1,-2,1137,.0039340821],[.5954576731,.4792222977,.5856133103]],[[1,0,1138,.0081451908,-1,-2,1139,-.0052763289],[.3573477864,.4026022851,.576474309]],[[1,0,1140,-.0083787851,-1,-2,1141,.0015621911],[.4981333017,.4736588001,.558360815]],[[1,0,1142,.003231874,-1,-2,1143,.006680402],[.6167436838,.4131424129,.62806952]],[[0,1,1144,-.003339648,-1,-2,1145,-.2093348056],[.3446358144,.1038658023,.5204489231]],[[1,0,1146,.0063805822,-1,-2,1147,-.0060137799],[.2167402059,.6738399267,.489665091]],[[1,0,1148,-.0081756078,-1,-2,1149,.0006395178],[.5177915096,.4819645882,.54644382]],[[1,0,1150,.001012776,-1,-2,1151,497846e-9],[.3423596025,.4488461018,.5912671089]],[[1,0,1152,.0001359649,-1,-2,1153,.01357166],[.5568863153,.5161067843,.1713000983]],[[1,0,1154,302591e-10,-1,-2,1155,-.0032625841],[.4916203916,.6404662728,.2859084904]],[[1,0,1156,-.0001921701,-1,-2,1157,.0219938792],[.5459282994,.4715713859,.5690075159]],[[1,0,1158,.0007890778,-1,-2,1159,.0005089389],[.3279826939,.4302007854,.569604516]],[[1,0,1160,.0001166271,-1,-2,1161,.0080604078],[.5387235284,.5021423101,.5965322256]],[[1,0,1162,.0009592597,-1,-2,1163,-.0195261296],[.3473494053,.6475545168,.4643782079]]]],[38.23603820800781,[[[0,1,1164,.0412424393,-1,-2,1165,.0156267099],[.3393315077,.5104100108,.7772815228]],[[0,1,1166,.0002994719,-1,-2,1167,-.001003761],[.3664673865,.5405650735,.3926205039]],[[0,1,1168,.0006812824,-1,-2,1169,13099e-8],[.4251519144,.4135144949,.6925746202]],[[1,0,1170,.0031696721,-1,-2,1171,-.002058737],[.3455873132,.2234193981,.5286118984]],[[1,0,1172,-.0004639504,-1,-2,1173,.003508948],[.4206520021,.6502981782,.4117597938]],[[1,0,1174,-.002397598,-1,-2,1175,.001090128],[.3673301041,.2906238139,.544511199]],[[0,1,1176,-.0001652437,-1,-2,1177,-.0004160232],[.4233515859,.3886361122,.6269165874]],[[0,1,1178,-.0002373991,-1,-2,1179,.0247397609],[.5524451137,.4960095882,.5373491049]],[[0,1,1180,-.01534284,-1,-2,1181,.0115404697],[.6849405169,.4037235081,.6786940098]],[[1,0,1182,.0064230622,-1,-2,1183,.0129778096],[.3814676106,.552705884,.3744955957]],[[0,1,1184,.00110634,-1,-2,1185,.001374369],[.3520928919,.5641903281,.3075025976]],[[0,1,1186,.0162337795,-1,-2,1187,-.0008151935],[.4888828099,.5456321239,.4743550122]],[[0,1,1188,-.0907824934,-1,-2,1189,.0116652101],[.2925248146,.4688454866,.6230347753]],[[0,1,1190,-.0232864097,-1,-2,1191,.002155934],[.6895843148,.5355802178,.3423466086]],[[0,1,1192,-.004316722,-1,-2,1193,.00156106],[.5937076211,.4708659947,.2736997008]],[[0,1,1194,.0140766399,-1,-2,1195,.007101859],[.5287156105,.5336192846,.3224813938]],[[0,1,1196,-.0048221648,-1,-2,1197,-.0053852899],[.2983910143,.5623999238,.4295912087]],[[1,0,1198,.0073483279,-1,-2,1199,-.003570752],[.6813961267,.5857968926,.4603429139]],[[1,0,1200,.0023340101,-1,-2,1201,.004743278],[.2744851112,.5047526956,.2362741977]],[[0,1,1202,.006505549,-1,-2,1203,.0125892498],[.5242248178,.4823690951,.6752536893]],[[0,1,1204,-.0063358368,-1,-2,1205,-.0057639652],[.1734634936,.6354380846,.4587475061]],[[0,1,1206,.001359975,-1,-2,1207,.0284042601],[.4580380917,.5176380873,.1204385012]],[[0,1,1208,-.0092958156,-1,-2,1209,-.001180032],[.2337957025,.390281409,.565293014]],[[0,1,1210,-.0020948141,-1,-2,1211,.0041679959],[.5512028933,.5455976129,.4798949063]],[[1,0,1212,.0054458892,-1,-2,1213,-.001276651],[.6127086878,.5317131877,.3850932121]],[[0,1,1214,.0005940427,-1,-2,1215,.0423096083],[.5446437001,.5234643817,.2213044018]],[[0,1,1216,.0056189671,-1,-2,1217,.0072401199],[.4916197956,.1471475959,.4852893949]],[[0,1,1218,-.0045610671,-1,-2,1219,455062e-10],[.2773773968,.4626461864,.5768079162]],[[0,1,1220,-.0061903792,-1,-2,1221,.0008118646],[.1644289941,.4778591096,.6261864901]],[[0,1,1222,.0137798097,-1,-2,1223,.001129032],[.5257307887,.5498048067,.3983106911]],[[0,1,1224,-.0001061035,-1,-2,1225,.0001669579],[.403351903,.4149340093,.5795341134]],[[1,0,1226,.001129032,-1,-2,1227,-.1201934963],[.3934114873,.0734004825,.5202586055]],[[0,1,1228,-.0152307404,-1,-2,1229,.003575983],[.3749505877,.5078150034,.6606066227]],[[0,1,1230,.01347946,-1,-2,1231,-.002116295],[.4547711015,.3311006129,.5384259224]],[[0,1,1232,-.0178777091,-1,-2,1233,.001093197],[.6513252854,.5264765024,.3456991017]],[[0,1,1234,-.0030553159,-1,-2,1235,.003636505],[.6268613935,.5399212837,.4345397055]],[[0,1,1236,978965e-10,-1,-2,1237,-.0003271445],[.3835605979,.3337667882,.5539165735]],[[1,0,1238,.0004342503,-1,-2,1239,.01400558],[.5788270235,.527507782,.2701125145]],[[0,1,1240,-.0009265493,-1,-2,1241,.0039504268],[.5852280259,.472833693,.3313918114]],[[1,0,1242,-.0005808687,-1,-2,1243,-.0120180203],[.4258810878,.5609787107,.4895192087]],[[0,1,1244,-.145215407,-1,-2,1245,-.006604902],[.0438944809,.4229170978,.5616292953]],[[1,0,1246,-.0349097513,-1,-2,1247,.003747842],[.4788128138,.4800282121,.5801389217]],[[1,0,1248,.0330380313,-1,-2,1249,.00368726],[.7078176141,.4449624121,.5957731009]],[[0,1,1250,-.004531194,-1,-2,1251,.0041058511],[.4177047014,.537294805,.3736926913]],[[0,1,1252,-.0087599847,-1,-2,1253,-.02300331],[.6658807993,.2647922039,.5101817846]],[[0,1,1254,.0053664818,-1,-2,1255,.0389717706],[.4548634887,.5157061815,.3436439037]],[[0,1,1256,-.0277671907,-1,-2,1257,-.0098894089],[.2354391068,.6887741089,.5111051798]],[[0,1,1258,-.0032073141,-1,-2,1259,-.0006748498],[.5438867807,.5451148748,.4831353128]],[[0,1,1260,-.005194752,-1,-2,1261,-261699e-9],[.2113419026,.5273681879,.399258703]],[[0,1,1262,.0022421479,-1,-2,1263,-.001213977],[.4688260853,.5504235029,.4384871125]],[[0,1,1264,-.002946977,-1,-2,1265,-.0003929183],[.3892847002,.6001722813,.4561662972]],[[1,0,1266,.6255072951,-1,-2,1267,.0097744521],[.068125613,.4813025892,.5620657206]],[[1,0,1268,.0943782479,-1,-2,1269,-.001956091],[.0666322932,.3588232994,.5295407176]],[[0,1,1270,.0090652769,-1,-2,1271,.0004213807],[.4822688103,.4670332968,.5683112741]],[[1,0,1272,-.0004422019,-1,-2,1273,-.0047313501],[.5360795259,.6137245893,.3188089132]],[[0,1,1274,.001539551,-1,-2,1275,.0024315],[.4487720132,.4894166887,.6716653705]],[[0,1,1276,-.0155816199,-1,-2,1277,.0010816921],[.3336741924,.4718219936,.5960627198]],[[0,1,1278,-.0022197659,-1,-2,1279,-.0009304867],[.3588554859,.6218712926,.4817300141]],[[0,1,1280,-.0047418708,-1,-2,1281,-.006295037],[.2550027072,.6728078723,.5051063895]],[[0,1,1282,.0035216049,-1,-2,1283,-.0024289379],[.5401909947,.5419461727,.4347142875]],[[0,1,1284,-.0025261471,-1,-2,1285,-.001481734],[.6970624924,.3263416886,.4917873144]],[[0,1,1286,-.2247453034,-1,-2,1287,.0028342509],[.0072937291,.4579229951,.5379881263]],[[0,1,1288,-.0208216105,-1,-2,1289,.0001489634],[.602408886,.333614409,.496281594]],[[0,1,1290,-.00335245,-1,-2,1291,-.0372798815],[.3558751047,.169856295,.5208985806]],[[1,0,1292,.0001389677,-1,-2,1293,-.0003191262],[.5590686202,.5848733783,.3795836866]],[[1,0,1294,.0005400346,-1,-2,1295,.0038956851],[.5670288205,.5182694793,.3327709138]],[[1,0,1296,.001608453,-1,-2,1297,-.0005747459],[.5410485864,.6022642255,.3644644022]],[[1,0,1298,.0134350397,-1,-2,1299,.0021368139],[.3441281915,.5292434096,.2747075856]],[[1,0,1300,.0141576296,-1,-2,1301,.0053884392],[.8027868271,.5222315192,.3586727977]],[[0,1,1302,.0088013411,-1,-2,1303,.0003885885],[.490038693,.4681056142,.5721952915]],[[0,1,1304,-.0022143589,-1,-2,1305,-.0084642973],[.5388805866,.6675537825,.3448441923]],[[1,0,1306,.0150443902,-1,-2,1307,.0076346402],[.923961401,.4884896874,.6306052804]],[[1,0,1308,.0003389512,-1,-2,1309,.0002115761],[.3997431099,.5663982034,.3972980976]],[[1,0,1310,-.0275149494,-1,-2,1311,.0516030602],[.5201063752,.5140730143,.1245130971]],[[1,0,1312,.0037510651,-1,-2,1313,-.002145764],[.3802095056,.3309448063,.5474538803]],[[1,0,1314,-.0005817801,-1,-2,1315,-.0009363854],[.4892601967,.5937399268,.4664669037]],[[1,0,1316,.0416674912,-1,-2,1317,-.006776378],[.7021353245,.3222751021,.5068395138]],[[1,0,1318,-.0029170581,-1,-2,1319,.0003278953],[.4717701077,.4509383142,.5651162863]]]],[44.68296813964844,[[[0,1,1320,.0117298001,-1,-2,1321,.001171218],[.3805224895,.3140017986,.6858146191]],[[1,0,1322,.0093555097,-1,-2,1323,.001657061],[.6834673285,.2992472947,.5475677848]],[[1,0,1324,-.001338781,-1,-2,1325,.0001758055],[.2941406965,.3896977901,.5872970819]],[[0,1,1326,-.0029473249,-1,-2,1327,.0083220899],[.3576571941,.5232400894,.3231087923]],[[1,0,1328,.007436669,-1,-2,1329,-.0002132289],[.6715673208,.5470541716,.3863396049]],[[0,1,1330,-.0078024631,-1,-2,1331,.0005661123],[.2771460116,.4689136147,.5851963758]],[[0,1,1332,-.0092346501,-1,-2,1333,-146765e-10],[.2704397142,.5622550249,.3579317033]],[[0,1,1334,.0097007938,-1,-2,1335,-.0035320651],[.4173871875,.4195013046,.5549468994]],[[1,0,1336,.0216164105,-1,-2,1337,.0034567609],[.285739094,.6024532914,.4377507865]],[[0,1,1338,.0229143202,-1,-2,1339,.0034328911],[.4689350128,.4664604962,.5762562156]],[[0,1,1340,-.0086510833,-1,-2,1341,.0014510039],[.6381739974,.3711487949,.5530750751]],[[0,1,1342,.007819172,-1,-2,1343,.0002079855],[.5264362097,.3730512857,.5445731282]],[[0,1,1344,-.0039962218,-1,-2,1345,-150101e-10],[.2438170016,.5324671268,.3682988882]],[[0,1,1346,-.0042428789,-1,-2,1347,.0091374982],[.6481474042,.4896158874,.6558843255]],[[1,0,1348,.0088254586,-1,-2,1349,.0009409221],[.3613870144,.5502895713,.3632518053]],[[0,1,1350,-.0125033502,-1,-2,1351,.0086759645],[.2261132002,.4987890124,.6847196221]],[[0,1,1352,-.0104167601,-1,-2,1353,.002743246],[.2446299046,.3511525095,.5399826765]],[[0,1,1354,-.0042385692,-1,-2,1355,.0183258709],[.6823673248,.4891580045,.7135618925]],[[0,1,1356,-.0243345406,-1,-2,1357,.0004646936],[.3522521853,.4049868882,.5515825748]],[[1,0,1358,.0034260009,-1,-2,1359,-.0025827319],[.41267699,.2899428904,.5386431813]],[[1,0,1360,.00105457,-1,-2,1361,-.0009125769],[.3771344125,.5827386975,.4267556965]],[[0,1,1362,.002658901,-1,-2,1363,.0048598358],[.4688124955,.4853922129,.6163644791]],[[1,0,1364,.0080638677,-1,-2,1365,-.0075898371],[.1749195009,.6826189756,.4894070029]],[[0,1,1366,.0003636807,-1,-2,1367,.0625949502],[.4614596069,.5183017254,.2686696053]],[[0,1,1368,-.0049753208,-1,-2,1369,-.0020880119],[.1758466959,.6369382143,.4930044115]],[[1,0,1370,.0009564451,-1,-2,1371,-.0317214616],[.4139398932,.6045557261,.481636405]],[[0,1,1372,.001289869,-1,-2,1373,.0098405164],[.545081079,.2924000919,.669960618]],[[1,0,1374,.001223709,-1,-2,1375,-.0084232586],[.6282836795,.598657012,.485258013]],[[0,1,1376,-.0007272632,-1,-2,1377,.0046842932],[.3340049088,.5168923736,.2679480016]],[[0,1,1378,-.001037958,-1,-2,1379,.009134273],[.592579186,.5437728167,.4346800148]],[[0,1,1380,.001497112,-1,-2,1381,.001576232],[.4129500985,.4522874057,.6556292176]],[[0,1,1382,.0087496247,-1,-2,1383,-851036e-9],[.4532034099,.378598392,.5416975021]],[[0,1,1384,-.0173255708,-1,-2,1385,-.0083266441],[.6884248257,.3091326058,.5243654847]],[[0,1,1386,151579e-10,-1,-2,1387,.001804147],[.4765793979,.4725385904,.5716555119]],[[1,0,1388,.0030691561,-1,-2,1389,-522255e-10],[.2143359929,.5653210282,.4385111034]],[[1,0,1390,.0001007217,-1,-2,1391,135737e-9],[.5924776196,.4573448896,.5769382715]],[[1,0,1392,.0009213788,-1,-2,1393,.0003031658],[.5992609262,.3610081077,.5049325824]],[[1,0,1394,.0395824797,-1,-2,1395,.0475196801],[.1538489014,.5216140747,.1428391039]],[[1,0,1396,.01887176,-1,-2,1397,-.0003987646],[.2825506926,.4035016894,.5437793136]],[[0,1,1398,465566e-9,-1,-2,1399,.0067090611],[.466899693,.5331354737,.4136571884]],[[0,1,1400,-.001893116,-1,-2,1401,-.0130569497],[.7155163288,.3117899895,.5208439827]],[[1,0,1402,-.0001948412,-1,-2,1403,150932e-10],[.4637658894,.4561653137,.5445234179]],[[1,0,1404,-71618e-10,-1,-2,1405,.0003016468],[.4193108082,.5966237783,.4100500047]],[[0,1,1406,.0044195182,-1,-2,1407,-.0073984182],[.4845055938,.6206846237,.4931209087]],[[1,0,1408,-.0078031202,-1,-2,1409,-.0107314298],[.5282462835,.9104834199,.3455922008]],[[0,1,1410,.001424678,-1,-2,1411,-827176e-10],[.4708554149,.5651623011,.4731023908]],[[1,0,1412,.004480341,-1,-2,1413,.003078914],[.6175886989,.5139533281,.3423087895]],[[1,0,1414,-.001131029,-1,-2,1415,-.001041069],[.4918282032,.5942087173,.4923042953]],[[1,0,1416,.001164854,-1,-2,1417,.0009005736],[.6405271888,.4504396915,.6192076802]],[[0,1,1418,.0068781539,-1,-2,1419,-.0352839008],[.537481308,.2247101068,.5217170715]],[[0,1,1420,-.00133202,-1,-2,1421,-.0023177571],[.2554703057,.3792515993,.5243226886]],[[0,1,1422,.0002133294,-1,-2,1423,.0134679005],[.3860337138,.5380687714,.4178363979]],[[0,1,1424,-.001282917,-1,-2,1425,.0005157164],[.6133623123,.4028537869,.5536851883]],[[0,1,1426,.0039254199,-1,-2,1427,-.0337805897],[.5279921293,.2334675044,.5175911784]],[[0,1,1428,-.0378537215,-1,-2,1429,-407529e-9],[.1074853018,.5345929861,.4198938012]],[[0,1,1430,-.0031193809,-1,-2,1431,-.0157149695],[.3855825067,.3335190117,.526320219]],[[0,1,1432,-785257e-9,-1,-2,1433,-287505e-9],[.586039722,.5437784791,.3716104925]],[[1,0,1434,.0280168597,-1,-2,1435,-.001901884],[.3330754936,.5366597772,.4693793952]],[[1,0,1436,.0206475593,-1,-2,1437,.0043002572],[.1006956026,.4816035926,.6215677261]],[[0,1,1438,.0134591404,-1,-2,1439,-.0103200404],[.5461953878,.4578453004,.5419309735]],[[1,0,1440,.3199074864,-1,-2,1441,921988e-9],[.2008046955,.5193281174,.3912194073]],[[0,1,1442,.0004185254,-1,-2,1443,.0003589111],[.429974407,.4344502985,.5531973839]],[[0,1,1444,-.2099243999,-1,-2,1445,-.0049328152],[.1075721011,.5762796998,.457464397]],[[1,0,1446,.0023409131,-1,-2,1447,.004712027],[.7476807833,.5261765122,.4505550861]],[[0,1,1448,.0287131909,-1,-2,1449,-.0026156551],[.4407103062,.4244270921,.6892976761]],[[0,1,1450,-.0135589698,-1,-2,1451,-303318e-9],[.1252267957,.407779187,.5442817807]],[[0,1,1452,-.0005560176,-1,-2,1453,.0024025331],[.5378003716,.3166579902,.5285738111]],[[1,0,1454,-.0034089901,-1,-2,1455,800196e-9],[.4905214906,.4522736073,.5580614209]],[[1,0,1456,.002190107,-1,-2,1457,.003374537],[.6612681746,.5107765198,.3386929929]],[[1,0,1458,800196e-9,-1,-2,1459,.0173460692],[.5707560182,.5016021132,.6306459904]],[[0,1,1460,-.0019568449,-1,-2,1461,-.0112290196],[.3017806113,.6293851137,.4520488977]],[[0,1,1462,-.0026608389,-1,-2,1463,-.0116151003],[.3344007134,.2825379074,.5150970817]],[[0,1,1464,-.0952486023,-1,-2,1465,.0073701781],[.1398265064,.5293998718,.2331728041]],[[1,0,1466,-.0149539001,-1,-2,1467,.0005703879],[.4940465987,.5466570854,.4626767933]],[[1,0,1468,.0058516199,-1,-2,1469,.0002115055],[.627004087,.5508140922,.4061872959]],[[1,0,1470,-69679e-10,-1,-2,1471,-.0007967739],[.4096567929,.5615556836,.4666886032]],[[1,0,1472,.0194594804,-1,-2,1473,-.01116083],[.2311480939,.3087011874,.5514662266]],[[1,0,1474,.0140561499,-1,-2,1475,-.0003295835],[.7005056143,.5797485709,.4691650867]],[[0,1,1476,-.0054636421,-1,-2,1477,588817e-10],[.5928595066,.3741397858,.5170168877]],[[0,1,1478,.0066343429,-1,-2,1479,.0452634096],[.5414987803,.5180327296,.1529684067]],[[0,1,1480,-.0080646127,-1,-2,1481,.0004738955],[.2515468001,.5121998787,.372594893]],[[1,0,1482,148774e-10,-1,-2,1483,.0243211593],[.5532435775,.4960766137,.598331511]],[[0,1,1484,699314e-10,-1,-2,1485,.002628776],[.4163953066,.5880144835,.3399662971]],[[1,0,1486,.003819054,-1,-2,1487,-.0259891506],[.7846621275,.3288114071,.5155087709]],[[0,1,1488,.00120624,-1,-2,1489,-.00155574],[.4596059918,.3126986921,.71833992]],[[1,0,1490,-.0022691931,-1,-2,1491,.0002328725],[.5274006128,.4878666103,.5615152717]],[[1,0,1492,-.00559997,-1,-2,1493,-.0104961898],[.516081214,.5701614022,.3204850852]],[[0,1,1494,-148149e-10,-1,-2,1495,-.0006428708],[.553883791,.534942925,.4472151101]],[[0,1,1496,-.0001889195,-1,-2,1497,-.0090413522],[.5012837052,.2562935948,.450338304]],[[1,0,1498,.0079534706,-1,-2,1499,-.0027908999],[.2630499899,.5756508708,.4854863882]],[[1,0,1500,.00328571,-1,-2,1501,.0007706301],[.4084751904,.4073356092,.5920240879]]]],[47.763450622558594,[[[0,1,1502,.063021943,-1,-2,1503,-.002837461],[.341938287,.6829563975,.4404523075]],[[0,1,1504,.046461951,-1,-2,1505,.0291525405],[.4391745031,.4601063132,.6357936859]],[[1,0,1506,-140003e-10,-1,-2,1507,-.001275708],[.3730010092,.3093824089,.5901370049]],[[0,1,1508,.001359653,-1,-2,1509,.0001799193],[.4337565005,.4217503965,.5846847892]],[[1,0,1510,-141666e-10,-1,-2,1511,602524e-10],[.4084691107,.508728683,.7277184129]],[[1,0,1512,.0064320369,-1,-2,1513,.0004668232],[.2967903018,.4110462964,.5581219792]],[[0,1,1514,.0057436279,-1,-2,1515,.003201924],[.4287309945,.4266195893,.6444045901]],[[1,0,1516,-.0005763794,-1,-2,1517,-.0037901921],[.408482492,.3181920946,.5230693221]],[[1,0,1518,.0048914109,-1,-2,1519,.0046459292],[.3548356891,.561059773,.2693848908]],[[0,1,1520,-.0068799369,-1,-2,1521,-.0181474704],[.6235408187,.2861981988,.5226848125]],[[1,0,1522,.0001140922,-1,-2,1523,-.0005433427],[.3257833123,.3882969022,.5341166258]],[[0,1,1524,-.002760249,-1,-2,1525,-.0019730569],[.6353965998,.5880761147,.4593090117]],[[1,0,1526,.0024565239,-1,-2,1527,.0001939201],[.3134010136,.5277131796,.3604106903]],[[0,1,1528,.0786430165,-1,-2,1529,.006527687],[.5290341973,.4654479921,.6044905186]],[[0,1,1530,-.0787167996,-1,-2,1531,.0057298499],[.2541126907,.43669191,.5822886229]],[[1,0,1532,.0006238656,-1,-2,1533,-.0852672309],[.5472692251,.1461607963,.5181810856]],[[1,0,1534,.0409811102,-1,-2,1535,.0077135749],[.1270135045,.4832684994,.222357899]],[[0,1,1536,-.0068663941,-1,-2,1537,.0145596396],[.5918928981,.4761506915,.5727223754]],[[0,1,1538,-.0100643104,-1,-2,1539,.0036274081],[.3636730909,.5271731019,.2740525007]],[[0,1,1540,-.002342154,-1,-2,1541,-.0246864092],[.5497784019,.6059895158,.4960314035]],[[1,0,1542,.0001945612,-1,-2,1543,.0003171421],[.3769465089,.4062362015,.5668215156]],[[0,1,1544,.0020793991,-1,-2,1545,.001798271],[.4618656933,.4867505133,.6518449783]],[[0,1,1546,-.0002228706,-1,-2,1547,.0003262392],[.5677595735,.371073395,.5676605105]],[[0,1,1548,-.0667926818,-1,-2,1549,-.001486989],[.2511521876,.3886750937,.5262253881]],[[0,1,1550,-.0050454871,-1,-2,1551,-.0048297588],[.6557472944,.5934106112,.428592205]],[[1,0,1552,-.00107226,-1,-2,1553,.0087901196],[.5426058769,.535130322,.4834277928]],[[0,1,1554,-.0071750381,-1,-2,1555,.001125123],[.2067168951,.5112252235,.3468714058]],[[0,1,1556,.0106347101,-1,-2,1557,-.0117632197],[.4479008019,.625390172,.4968987107]],[[1,0,1558,.0923240632,-1,-2,1559,.0018991081],[.2031303942,.5618721843,.4046572149]],[[1,0,1560,-.0105103403,-1,-2,1561,-.0007453131],[.4943264127,.5613427758,.3845331967]],[[1,0,1562,.0080041001,-1,-2,1563,.0058110529],[.7759842277,.4624733031,.6286277175]],[[0,1,1564,-.0279185809,-1,-2,1565,.00217394],[.2409314066,.534550488,.3507958055]],[[0,1,1566,-.0040639588,-1,-2,1567,.0006001714],[.6647101045,.4998509884,.3022165]],[[1,0,1568,.001921477,-1,-2,1569,-.0138608301],[.591915071,.6351767778,.4993310869]],[[1,0,1570,.0230068509,-1,-2,1571,-.001385793],[.1902336031,.5253369212,.398586005]],[[0,1,1572,.0012637411,-1,-2,1573,-.0146752102],[.4666104019,.3823164999,.5326632857]],[[0,1,1574,-.002953507,-1,-2,1575,-.001718977],[.7063655853,.3813462853,.5246735215]],[[1,0,1576,-.0004248409,-1,-2,1577,-.0008524866],[.4791638851,.449121803,.5370901227]],[[1,0,1578,.0089034569,-1,-2,1579,148956e-10],[.2076473981,.4447635114,.5667163134]],[[0,1,1580,-470916e-9,-1,-2,1581,.0004308481],[.5465071201,.5493261814,.4580708146]],[[0,1,1582,-.0006389396,-1,-2,1583,-737337e-10],[.5501571894,.5085790753,.3305698037]],[[0,1,1584,-.0088991486,-1,-2,1585,-.0102533503],[.4276469052,.1123218015,.5152723193]],[[0,1,1586,-.0596374907,-1,-2,1587,.0217071995],[.7386772037,.4996291995,.1339413971]],[[0,1,1588,.0099107046,-1,-2,1589,-.0109983003],[.4679012001,.6928656101,.5012068152]],[[1,0,1590,.0007460889,-1,-2,1591,.0002953917],[.5833582282,.3826391101,.5566350818]],[[1,0,1592,.0500541292,-1,-2,1593,-.007233066],[.3002721071,.5908042789,.5000870824]],[[0,1,1594,-.002686338,-1,-2,1595,-.0010195849],[.3975034952,.3697685897,.5756192803]],[[0,1,1596,-.0202049203,-1,-2,1597,.0021340379],[.6375268102,.5363265872,.4433170855]],[[0,1,1598,-.0018348889,-1,-2,1599,-.0059489468],[.5828999281,.2680670917,.4642885923]],[[0,1,1600,-.0002303012,-1,-2,1601,.0050581009],[.547532022,.5320833921,.4646492898]],[[0,1,1602,-.0005195001,-1,-2,1603,-.0006862095],[.5232744813,.4935086071,.3103117943]],[[0,1,1604,-.0074936268,-1,-2,1605,-.0156829301],[.2883046865,.3640313148,.5368754864]],[[0,1,1606,-.003264975,-1,-2,1607,.0003846393],[.6468631029,.5259659886,.3831427991]],[[1,0,1608,.004449239,-1,-2,1609,.0231183209],[.2086818963,.4978533089,.5961257219]],[[1,0,1610,.002083516,-1,-2,1611,.0011513151],[.5746421814,.35868451,.5363473892]],[[1,0,1612,.0361047089,-1,-2,1613,362562e-9],[.2833136916,.5477722287,.4110532105]],[[0,1,1614,-.003463547,-1,-2,1615,-.0028796829],[.5990386009,.5725253224,.4149512053]],[[1,0,1616,-.00811195,-1,-2,1617,.004593208],[.5396351814,.5379704237,.3891302943]],[[1,0,1618,.007001474,-1,-2,1619,.0008016954],[.3714671135,.5529567003,.3755804896]],[[1,0,1620,-.0086652329,-1,-2,1621,-.0027315051],[.5025773048,.5850322247,.4617573917]],[[1,0,1622,.001330159,-1,-2,1623,-.0042648241],[.5937700868,.5645368099,.3937624991]],[[0,1,1624,.0063251499,-1,-2,1625,-.0030753741],[.5182105899,.3007416129,.5196403861]],[[0,1,1626,-.0007362214,-1,-2,1627,300825e-10],[.3697580099,.4327593148,.5715808868]],[[0,1,1628,-.003872273,-1,-2,1629,.0006287906],[.34737131,.5438259244,.4453906119]],[[1,0,1630,.0013411579,-1,-2,1631,-.0083681922],[.6511713862,.1443295032,.4888199866]],[[1,0,1632,.0009330575,-1,-2,1633,-.001074651],[.3951109052,.3910265863,.5349503756]],[[0,1,1634,-.0186100509,-1,-2,1635,.0013651419],[.1275743991,.5038288832,.6951304078]],[[0,1,1636,.0073744422,-1,-2,1637,.0084163323],[.5253443122,.501124382,.7311332822]],[[0,1,1638,.0051413989,-1,-2,1639,.0045847031],[.4953536093,.2535555959,.6462442875]],[[1,0,1640,.0285652392,-1,-2,1641,439588e-9],[.2330722064,.4702244103,.5544549227]],[[1,0,1642,.0314594582,-1,-2,1643,.005601163],[.0336896889,.4787121117,.6338351965]],[[0,1,1644,.0007183567,-1,-2,1645,-.0055303089],[.5431486964,.4105832875,.5403990746]],[[1,0,1646,.001412928,-1,-2,1647,.0002553071],[.3105539978,.4254471958,.5447154045]],[[1,0,1648,.0003196641,-1,-2,1649,.0050411392],[.611836195,.5290042162,.4224787056]],[[0,1,1650,.0077617881,-1,-2,1651,.0029374631],[.4315345883,.6629263163,.3028964996]],[[1,0,1652,-.001649772,-1,-2,1653,-.0058834418],[.549185276,.3188554049,.5184289217]],[[1,0,1654,.0008745919,-1,-2,1655,-.0153087797],[.3328830898,.3923608065,.5235139132]],[[1,0,1656,.0322924517,-1,-2,1657,-.0004384252],[.5977646708,.4541687965,.5369428992]],[[1,0,1658,.001542953,-1,-2,1659,-.0024733029],[.6318141222,.349063307,.4759024978]],[[1,0,1660,.002099494,-1,-2,1661,-.0057541109],[.5887197852,.5961331725,.484198302]],[[0,1,1662,-.0102331303,-1,-2,1663,.2255450934],[.1705404073,.4779379964,.0978796631]],[[1,0,1664,.0296665598,-1,-2,1665,-.002851845],[.5822224021,.5459626913,.4610066116]],[[1,0,1666,.0009746533,-1,-2,1667,140447e-10],[.3670322895,.4302386045,.5691710711]],[[0,1,1668,-.0175794307,-1,-2,1669,-.0523816794],[.6917321086,.7110040188,.5060154796]],[[0,1,1670,-.0112421103,-1,-2,1671,-.0036728401],[.8769189119,.6519191861,.4546068907]],[[0,1,1672,.0035082761,-1,-2,1673,.0061679711],[.5329865813,.5220459104,.2953518927]],[[1,0,1674,-970099e-9,-1,-2,1675,-.0109570101],[.5048633218,.5837358236,.302008599]],[[0,1,1676,-.0083272513,-1,-2,1677,297984e-10],[.3158063889,.4386389852,.5443211198]],[[1,0,1678,.0002824404,-1,-2,1679,-.0008136412],[.5625395775,.5281198025,.3401407897]],[[1,0,1680,.001800804,-1,-2,1681,-.0069944779],[.3471659124,.4481697083,.5385770202]],[[0,1,1682,456254e-10,-1,-2,1683,-.0007318992],[.4492512941,.4167312086,.6021102071]],[[0,1,1684,-.0002998022,-1,-2,1685,-290609e-10],[.4148428142,.5592089891,.4073210955]],[[0,1,1686,-.0005974269,-1,-2,1687,.0001483183],[.6088914275,.5298305154,.3761950135]],[[1,0,1688,-.002944103,-1,-2,1689,.137412101],[.4716084898,.5101336837,.0467468016]],[[0,1,1690,-.0884141773,-1,-2,1691,.0706102774],[.1181868985,.5119063258,.7778441906]],[[0,1,1692,-.0077188979,-1,-2,1693,.0151153998],[.1874134988,.4980027974,.700581789]],[[0,1,1694,.001067188,-1,-2,1695,.0007048791],[.4482238889,.6265752912,.4402655065]]]],[44.25128173828125,[[[1,0,1696,-.0986907333,-1,-2,1697,.0623734184],[.3999474943,.5247784853,.819357574]],[[0,1,1698,.001949652,-1,-2,1699,-.0008913915],[.3529816866,.585272789,.3245978057]],[[0,1,1700,-.0005515041,-1,-2,1701,-.001172195],[.3892816901,.4335052073,.6520624161]],[[1,0,1702,-.0007448064,-1,-2,1703,-.002626484],[.4041135013,.5624982119,.3967525065]],[[0,1,1704,-.0003971269,-1,-2,1705,.0035984949],[.3856112063,.5997889042,.4241614044]],[[1,0,1706,.0053080618,-1,-2,1707,.0009631988],[.6660168767,.4481379092,.5583487749]],[[0,1,1708,.0005077647,-1,-2,1709,.0036223161],[.3535459042,.3409807086,.5420687795]],[[0,1,1710,-.0620614104,-1,-2,1711,.0006438719],[.1934083998,.4083626866,.5490221977]],[[1,0,1712,.0262399092,-1,-2,1713,819403e-9],[.228570804,.4648667872,.6017355919]],[[1,0,1714,.0002383312,-1,-2,1715,-.001586976],[.3598038852,.4259651005,.5476434827]],[[0,1,1716,-.0067263418,-1,-2,1717,.0110061103],[.650723815,.5149409771,.3362984955]],[[1,0,1718,.007144582,-1,-2,1719,-.0047233799],[.2672930062,.5652182102,.4298144877]],[[1,0,1720,.0098437406,-1,-2,1721,151246e-10],[.1151885986,.4373598099,.5612128973]],[[0,1,1722,.0399088711,-1,-2,1723,.0053903679],[.5204648972,.481346786,.6361209154]],[[0,1,1724,-.0399088711,-1,-2,1725,.0053903679],[.1506870985,.4581694901,.620024085]],[[1,0,1726,.006700519,-1,-2,1727,-.0126237897],[.3432235122,.3088226914,.5226737857]],[[1,0,1728,.01180661,-1,-2,1729,-.0034257229],[.7187939286,.312081486,.5065844059]],[[0,1,1730,393853e-9,-1,-2,1731,.0343881883],[.4754584134,.5261657834,.3350174129]],[[0,1,1732,-.0750099868,-1,-2,1733,.0004902249],[.1713480949,.4725801945,.5956469178]],[[0,1,1734,-.0085525289,-1,-2,1735,.0001313552],[.6558222771,.4835400879,.5586913824]],[[1,0,1736,.0047948658,-1,-2,1737,.0020124691],[.2645705938,.3657945096,.5124772191]],[[0,1,1738,-.1178547964,-1,-2,1739,.001557502],[.2385654002,.5490474105,.4274747968]],[[0,1,1740,-.0155737596,-1,-2,1741,-.002185479],[.6938900948,.3645988107,.5092526078]],[[0,1,1742,.0029272339,-1,-2,1743,.0064663668],[.4685808122,.497341007,.7726097107]],[[0,1,1744,-.0076140361,-1,-2,1745,.0041512572],[.6877465844,.4788525105,.692165792]],[[0,1,1746,.0027711641,-1,-2,1747,-.0128361098],[.5481839776,.3800162971,.5204492807]],[[0,1,1748,-.0024380051,-1,-2,1749,.0021713329],[.2582435012,.4961163104,.3215202987]],[[1,0,1750,.0006280073,-1,-2,1751,-.009798239],[.5460423827,.6046543717,.4939922094]],[[1,0,1752,.0073543829,-1,-2,1753,-.0146650402],[.5291094184,.5446122885,.356736213]],[[0,1,1754,.0302445106,-1,-2,1755,-.0566602089],[.5518329144,.6930978894,.5093387961]],[[0,1,1756,-.0056967479,-1,-2,1757,.0308067705],[.3201526105,.498924613,.2277054042]],[[0,1,1758,.0022748769,-1,-2,1759,.0020436901],[.4810931087,.5283867121,.3255924881]],[[0,1,1760,-.0086277956,-1,-2,1761,.0006511338],[.6266536117,.5097137094,.3191910088]],[[0,1,1762,.0008818826,-1,-2,1763,-.0145949097],[.4549585879,.2645038962,.5153868198]],[[0,1,1764,-.001230458,-1,-2,1765,-218673e-9],[.6197584867,.5469198823,.4206855893]],[[0,1,1766,-.001090996,-1,-2,1767,.0003521038],[.4140760005,.5476608872,.4155021012]],[[0,1,1768,-.007256378,-1,-2,1769,.001470185],[.7160469294,.5240808129,.3729662895]],[[0,1,1770,.0001147272,-1,-2,1771,.003050647],[.4033798873,.5263985991,.3560093045]],[[0,1,1772,.0002626995,-1,-2,1773,-.003636555],[.45697999,.3042570949,.5868253708]],[[1,0,1774,-.0084893294,-1,-2,1775,.0058107409],[.4914157093,.4918529987,.6266962886]],[[1,0,1776,.0007558395,-1,-2,1777,-.002201769],[.563323617,.5553916097,.3827646077]],[[0,1,1778,.0027908939,-1,-2,1779,-.001822857],[.5498697758,.4382283092,.5424032807]],[[0,1,1780,-.0072495509,-1,-2,1781,-.0006874452],[.2888121903,.3472655118,.5076370835]],[[0,1,1782,.0025174441,-1,-2,1783,-.0101513797],[.4661205113,.3744775057,.5294001102]],[[1,0,1784,-.0041399952,-1,-2,1785,-.0047078552],[.4660485089,.4175061882,.6916306019]],[[1,0,1786,.0419810414,-1,-2,1787,-.0142729999],[.201821506,.7511197925,.5032083988]],[[1,0,1788,.0040869522,-1,-2,1789,.00176068],[.250451386,.3301401138,.5218337178]],[[0,1,1790,.0001255055,-1,-2,1791,-.002950321],[.4614442885,.4619950056,.5247030258]],[[0,1,1792,-.001131242,-1,-2,1793,-.0016983181],[.6314368248,.3401306868,.5055527091]],[[1,0,1794,-.0114578204,-1,-2,1795,-.0084962565],[.4939996004,.2965450883,.5194367766]],[[1,0,1796,.0119190896,-1,-2,1797,.0064416421],[.7886998057,.5106986761,.2967146039]],[[0,1,1798,-.0008785781,-1,-2,1799,-.0020312711],[.5714371204,.4481200874,.5384911895]],[[0,1,1800,-.0015262431,-1,-2,1801,.004286088],[.6193568707,.4339885116,.7697299123]],[[1,0,1802,.0035010921,-1,-2,1803,.0125876702],[.3171389103,.5246698856,.4241208136]],[[0,1,1804,.0002620749,-1,-2,1805,447017e-10],[.4231899977,.4174138904,.5919603705]],[[0,1,1806,780847e-9,-1,-2,1807,.0008885121],[.427738905,.3720161021,.5226818919]],[[0,1,1808,.002336907,-1,-2,1809,.001668836],[.5478066802,.3628678918,.6150004864]],[[0,1,1810,.0003084447,-1,-2,1811,.003461756],[.474707514,.4580138028,.5585681796]],[[0,1,1812,.0189613104,-1,-2,1813,.1734731048],[.5298801064,.369838506,.8498619795]],[[1,0,1814,.0002002055,-1,-2,1815,.001096706],[.5565661788,.4795713127,.628625989]],[[0,1,1816,151071e-9,-1,-2,1817,-.0034463501],[.4052405953,.6173015237,.4414263964]],[[1,0,1818,.0085176621,-1,-2,1819,-.0358121097],[.3570570946,.3151328862,.5252702832]],[[0,1,1820,-.0211554002,-1,-2,1821,.0008989094],[.6124721169,.5169975758,.3596271873]],[[1,0,1822,-.001561376,-1,-2,1823,.0006712086],[.4914987981,.4546211064,.5395811796]],[[0,1,1824,-.0215970296,-1,-2,1825,-.0249472298],[.1903133988,.6974077225,.4967716038]],[[0,1,1826,.001872598,-1,-2,1827,.0063912719],[.4748947918,.5180178285,.292432189]],[[0,1,1828,-.0091552399,-1,-2,1829,.002171566],[.766587019,.5215551257,.336571902]],[[1,0,1830,.001233037,-1,-2,1831,-407859e-9],[.6260957718,.453350991,.5386489034]],[[0,1,1832,.0004643761,-1,-2,1833,-116002e-9],[.4103496075,.5830391049,.4304105937]],[[0,1,1834,-.0127187204,-1,-2,1835,894319e-10],[.2132582963,.4872891009,.5458915234]],[[0,1,1836,-.0003391369,-1,-2,1837,-.0180263408],[.3974364996,.7568550706,.5045611858]],[[1,0,1838,.0069179181,-1,-2,1839,-.0001183968],[.3966299891,.4198082983,.5435804129]],[[0,1,1840,-.0039474182,-1,-2,1841,600509e-10],[.6369457841,.5269566774,.3812243044]],[[1,0,1842,.0091423644,-1,-2,1843,.0002130544],[.4156762958,.3523533046,.5349454284]],[[1,0,1844,-.0002085585,-1,-2,1845,.001313039],[.4403322041,.6058161259,.4468218982]],[[1,0,1846,-.0029134769,-1,-2,1847,.0029645769],[.4825705886,.4835998118,.6039277911]],[[1,0,1848,.001777255,-1,-2,1849,-.007713635],[.6871827245,.2842220962,.5145428181]],[[1,0,1850,.0005102748,-1,-2,1851,.001746063],[.6024426222,.4756610096,.5721154213]],[[1,0,1852,.0003806828,-1,-2,1853,.002822889],[.4931069016,.3311698139,.622759819]],[[1,0,1854,-.0053000478,-1,-2,1855,449513e-10],[.5232092738,.3995231986,.5314797759]],[[0,1,1856,.0032752459,-1,-2,1857,-.002816258],[.4481619895,.3907971978,.6671640873]],[[0,1,1858,.001411228,-1,-2,1859,.0083062034],[.5357010961,.4770965874,.557009995]],[[0,1,1860,.0022164839,-1,-2,1861,-.0049868631],[.4947124124,.524130702,.251265496]],[[1,0,1862,-.0036664261,-1,-2,1863,-.0105812298],[.4619553983,.630171895,.4973031878]],[[1,0,1864,.0073366491,-1,-2,1865,-.0003931894],[.287097007,.4252805114,.5579246879]],[[0,1,1866,-.0081375334,-1,-2,1867,.002480915],[.5747315884,.5203374028,.3903566897]],[[1,0,1868,.0008874978,-1,-2,1869,-.0004219492],[.553432107,.5338044167,.3925840855]],[[0,1,1870,-.0079790112,-1,-2,1871,.001143963],[.4144316018,.4701372981,.5281736255]],[[1,0,1872,.0075542131,-1,-2,1873,.00102884],[.2527256012,.5605146289,.4297856092]],[[1,0,1874,-.001723467,-1,-2,1875,.5758669972],[.4839682877,.5110502839,.08048933]]]],[53.75556945800781,[[[0,1,1876,.0066640521,-1,-2,1877,.0089905523],[.3828920126,.4858429134,.7354959249]],[[1,0,1878,.00571542,-1,-2,1879,.001125793],[.6723223925,.4429577887,.6070777774]],[[1,0,1880,-.0009178901,-1,-2,1881,-.001049286],[.3076345026,.5593643785,.3651022911]],[[0,1,1882,354539e-10,-1,-2,1883,.0002901571],[.4277968109,.4583545029,.5284683108]],[[1,0,1884,.0001607166,-1,-2,1885,-.0005296111],[.3798192143,.3850437105,.5939688087]],[[0,1,1886,.0002668257,-1,-2,1887,-.0001349254],[.412302494,.5760599971,.4237645864]],[[0,1,1888,-.0108416798,-1,-2,1889,.0120778298],[.3929921091,.5761923194,.278044492]],[[0,1,1890,.0022128869,-1,-2,1891,-.0152661903],[.4794507027,.0740558803,.5153577924]],[[1,0,1892,679295e-10,-1,-2,1893,.0001763359],[.5858737826,.3567610979,.5598962903]],[[1,0,1894,.0008131138,-1,-2,1895,.0032630451],[.5346850753,.4782536924,.5456753969]],[[0,1,1896,-.0039503919,-1,-2,1897,-.0003986458],[.2831811905,.5485215783,.415969789]],[[0,1,1898,-.0114325201,-1,-2,1899,.0053339172],[.5639101267,.4596984088,.5931242704]],[[1,0,1900,.0083193257,-1,-2,1901,-.0004247992],[.3230620027,.3795293868,.5408611298]],[[0,1,1902,-.1118943021,-1,-2,1903,-.0075553781],[.1132297963,.6339370012,.4838770926]],[[0,1,1904,-.0070337029,-1,-2,1905,-.0148336804],[.5665255189,.6751418114,.4140945077]],[[1,0,1906,.0087506725,-1,-2,1907,.001664501],[.3561258912,.5347279906,.3649779856]],[[1,0,1908,.009490082,-1,-2,1909,.001113311],[.2754656076,.4225992858,.5629178882]],[[0,1,1910,.0094940756,-1,-2,1911,-.001539662],[.4906036854,.4007051885,.5380709171]],[[1,0,1912,.1343495995,-1,-2,1913,-.0094940756],[.2214671969,.7353156209,.5005033016]],[[1,0,1914,.0200117901,-1,-2,1915,-.001887501],[.3327906132,.3915289044,.5401849747]],[[1,0,1916,.0071842782,-1,-2,1917,.001697697],[.7176604867,.4526978135,.607691288]],[[1,0,1918,.0049219979,-1,-2,1919,.0118031995],[.2569833994,.4999637902,.5958228111]],[[0,1,1920,-.0097703449,-1,-2,1921,.0021174899],[.3459093869,.4515126944,.5829715729]],[[0,1,1922,.0094801411,-1,-2,1923,-.002607879],[.4807392061,.3462216854,.520159483]],[[0,1,1924,-.0057252748,-1,-2,1925,-.0082325619],[.6599853039,.2821828127,.5125284791]],[[0,1,1926,.0008957195,-1,-2,1927,-.0001502157],[.4883818924,.4829918146,.5428717136]],[[0,1,1928,.0004848966,-1,-2,1929,-.0961926505],[.4434598982,.2256636024,.5956227779]],[[0,1,1930,-.001105352,-1,-2,1931,-.102150403],[.4527224004,.2844349146,.5186452866]],[[1,0,1932,.003014789,-1,-2,1933,.0076131648],[.3808999062,.5718699098,.4262563884]],[[1,0,1934,.001519763,-1,-2,1935,-.0141972797],[.5942718983,.7731103897,.4997653961]],[[0,1,1936,-.0138188796,-1,-2,1937,-.0005070133],[.6681138277,.3305608034,.4749974906]],[[0,1,1938,-.0093537532,-1,-2,1939,-.0094771059],[.2860932946,.6188883185,.4842100143]],[[1,0,1940,.001692365,-1,-2,1941,.0005865254],[.6070249081,.3782689869,.5368196964]],[[0,1,1942,-.002582662,-1,-2,1943,-.002730764],[.3690209985,.3857114911,.5318108797]],[[1,0,1944,.0218715705,-1,-2,1945,-150103e-10],[.2327008992,.5560722947,.4301410019]],[[1,0,1946,.00535837,-1,-2,1947,.005005755],[.676763773,.5194904208,.3612853885]],[[0,1,1948,-.001903007,-1,-2,1949,-.0078506693],[.3237845004,.1194851995,.4991723895]],[[1,0,1950,-.0027093671,-1,-2,1951,.001413808],[.4854960144,.4872322977,.5903577805]],[[1,0,1952,.0090300199,-1,-2,1953,-.0009792568],[.6547315717,.5849273205,.4554230869]],[[1,0,1954,.0013984439,-1,-2,1955,.0008337211],[.4064626098,.5399543047,.4152809978]],[[1,0,1956,.0105510596,-1,-2,1957,883441e-10],[.1796680987,.4251863062,.541352272]],[[1,0,1958,-.0410223082,-1,-2,1959,.0075065629],[.5228124857,.4853743017,.6093444228]],[[1,0,1960,.0410223082,-1,-2,1961,-.0005396138],[.2205024064,.5692731738,.4468756914]],[[0,1,1962,-.0686960369,-1,-2,1963,-.001844794],[.1483314037,.6211283803,.4966601133]],[[0,1,1964,-.0060959919,-1,-2,1965,-.0042068302],[.2294671983,.6407091022,.4748562872]],[[1,0,1966,-.0007133279,-1,-2,1967,.1175678],[.5354936123,.513697803,.0105957398]],[[0,1,1968,593543e-10,-1,-2,1969,-.0063173692],[.3711803854,.1712073982,.5061758161]],[[1,0,1970,.0149414996,-1,-2,1971,-.0020789399],[.6729118824,.4410645962,.5444027781]],[[0,1,1972,-.0007073622,-1,-2,1973,-.0031247111],[.5568910837,.5023869276,.3562405109]],[[1,0,1974,-.0007891938,-1,-2,1975,.0101795802],[.5456786156,.5545138717,.4622310996]],[[1,0,1976,-.0027506109,-1,-2,1977,.0106013296],[.4942536056,.2961233854,.5964338779]],[[0,1,1978,.0051466781,-1,-2,1979,.0763211474],[.5495228767,.5173959136,.2940216959]],[[0,1,1980,-.001502769,-1,-2,1981,.0122666704],[.3106299937,.4651150107,.6846613884]],[[1,0,1982,-.0311185792,-1,-2,1983,.0289055891],[.5226057172,.5182244182,.2705428004]],[[1,0,1984,.0475983806,-1,-2,1985,.0308085494],[.1109512001,.4938625097,.1404110938]],[[1,0,1986,-.0002127781,-1,-2,1987,.0789699629],[.4392356873,.5216552019,.2294113934]],[[0,1,1988,-.0102579501,-1,-2,1989,.001260489],[.6176652908,.5236222744,.3328965902]],[[1,0,1990,-.0334904604,-1,-2,1991,-.0005920277],[.4866186976,.4116407037,.5395640135]],[[1,0,1992,303208e-10,-1,-2,1993,-.0005436968],[.5610736012,.5621389151,.3461203873]],[[1,0,1994,-.0334904604,-1,-2,1995,-.0005920277],[.4896762073,.4305404127,.5340713859]],[[0,1,1996,.002055089,-1,-2,1997,-.0044353572],[.5544999838,.6038540006,.3746592999]],[[1,0,1998,-.0841704234,-1,-2,1999,.0067419028],[.5007348061,.5298097134,.4716145098]],[[1,0,2e3,.0102781504,-1,-2,2001,.0058800862],[.6269375086,.5154827833,.3813040853]],[[1,0,2002,-69679e-10,-1,-2,2003,.0008241953],[.4440239966,.4697534144,.548550427]],[[0,1,2004,-.0055268318,-1,-2,2005,.0009612867],[.5513604879,.3618639112,.583845675]],[[1,0,2006,.002481051,-1,-2,2007,-.001048059],[.2523222864,.4117257893,.5392996073]],[[0,1,2008,-.0061287908,-1,-2,2009,.0001168233],[.6726329923,.504119277,.3607729077]],[[0,1,2010,-.0399094783,-1,-2,2011,.001585946],[.1563739032,.4891980886,.5779845119]],[[0,1,2012,-.0226902291,-1,-2,2013,.0020916071],[.2186879069,.477157712,.6099231243]],[[0,1,2014,-.0247154199,-1,-2,2015,-.0134194503],[.3463996947,.3630692959,.5252196193]],[[0,1,2016,-.0060629472,-1,-2,2017,-.002092103],[.6666321754,.339954704,.5035697818]],[[0,1,2018,.0259618592,-1,-2,2019,.0001790867],[.5036802888,.5418530703,.4318976998]],[[0,1,2020,-.003154685,-1,-2,2021,-.001139776],[.7221025229,.3320972919,.5024433732]],[[0,1,2022,-.0478402115,-1,-2,2023,.0004157709],[.1938765049,.4802188873,.5730714798]],[[0,1,2024,-.0004424704,-1,-2,2025,.001447935],[.4262515008,.5719171166,.4064153135]],[[0,1,2026,.01570151,-1,-2,2027,.0002780573],[.4995726049,.5289286971,.4581728876]],[[0,1,2028,-.002901051,-1,-2,2029,.0002083052],[.6012148261,.5057976842,.3599432111]],[[1,0,2030,-.0515300296,-1,-2,2031,.0001716345],[.4991796911,.4675469995,.5374773145]],[[1,0,2032,.0236142799,-1,-2,2033,-564278e-9],[.6586478949,.3853296041,.5196040273]],[[1,0,2034,.006690396,-1,-2,2035,-.0048789531],[.6004235744,.3293227851,.5245236754]],[[0,1,2036,-.0068537332,-1,-2,2037,.0009989381],[.2565914094,.4615494013,.5942432284]],[[0,1,2038,-133547e-9,-1,-2,2039,.001016511],[.5487375855,.4578359127,.5426927805]],[[1,0,2040,.0009121677,-1,-2,2041,.001008026],[.3939461112,.4049789906,.5520703793]],[[1,0,2042,-.0001310249,-1,-2,2043,.0005522875],[.4879088998,.4844943881,.5512825847]],[[1,0,2044,-.0001213097,-1,-2,2045,-15113e-9],[.4367971122,.6425955296,.4881826937]],[[1,0,2046,-.0004012583,-1,-2,2047,-.0006576685],[.537209928,.5834553242,.48690781]],[[1,0,2048,.0006222042,-1,-2,2049,.001466336],[.3824636936,.4813488126,.6966739297]],[[0,1,2050,-.0495477095,-1,-2,2051,.0013017569],[.05392766,.5337455869,.4160748124]],[[0,1,2052,-.0044914531,-1,-2,2053,.001659237],[.5997437239,.372718513,.5115634203]],[[0,1,2054,.0064695459,-1,-2,2055,.004981027],[.525203526,.5256717801,.3934406042]],[[0,1,2056,-.0385369807,-1,-2,2057,-.2827565074],[.2061924934,.0618832111,.4925057888]],[[0,1,2058,-.0090301828,-1,-2,2059,-.0438662693],[.3157590032,.2033682019,.5164769888]],[[0,1,2060,-.004570107,-1,-2,2061,-.0023362411],[.6611183286,.2807789147,.4962876141]],[[0,1,2062,.0053960332,-1,-2,2063,-.0026297609],[.5146387815,.6284487844,.4955588877]],[[0,1,2064,-.0038577479,-1,-2,2065,.00139638],[.148674801,.4701338112,.6320971847]],[[1,0,2066,-.0088699469,-1,-2,2067,-.0007062629],[.5286818147,.4648370147,.533321023]],[[0,1,2068,.004264581,-1,-2,2069,.061572101],[.5084878206,.3629625142,.875715673]],[[1,0,2070,-.004538198,-1,-2,2071,-.0040877899],[.4856696129,.4584116042,.542024076]],[[1,0,2072,.0064308601,-1,-2,2073,.0070455261],[.2707302868,.5057486892,.7026523948]],[[1,0,2074,-.002324644,-1,-2,2075,602766e-10],[.4827278852,.4247249067,.5508763194]],[[1,0,2076,.0180845596,-1,-2,2077,.0008469352],[.8104801178,.5154619217,.3514379859]],[[1,0,2078,-.02693104,-1,-2,2079,-.0042346641],[.4886888862,.4622378051,.5382478237]],[[1,0,2080,.0269471109,-1,-2,2081,.0046446882],[.6366596222,.5368506908,.3765429854]],[[0,1,2082,-.0069577661,-1,-2,2083,.0008760971],[.423468709,.4672406018,.5350683928]],[[1,0,2084,.001610333,-1,-2,2085,-.001284859],[.5732762814,.5481799245,.3784593046]],[[0,1,2086,.0102435397,-1,-2,2087,.0002688935],[.5155907273,.5353189707,.4387153983]],[[0,1,2088,.003790366,-1,-2,2089,-.0293696802],[.5032002926,.5873538852,.2215445042]],[[1,0,2090,.0060743089,-1,-2,2091,-.0127107203],[.5417029858,.6056511998,.4985181987]],[[0,1,2092,-.0059445449,-1,-2,2093,-.002892748],[.3352069855,.6929240823,.4778220057]]]]]];var u0=768;function mt(i=u0,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Xn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),l3=i=>i.reduce((e,t)=>e+t,0)/i.length,h3=i=>i.sort((e,t)=>e-t)[i.length>>1],un=i=>i*i;function u3(i){let e=[],[t,n]=Zl;for(let o=23;o<=131;o=Math.ceil(o*1.09)){let u=function(d,f,g,_){return d[f]-d[f+g]-d[f+_*c]+d[f+g+_*c]},a=u0/o,c=o+1,l=new Float64Array(c*c),h=new Float64Array(c*c);for(let d=0;d<o;d++){let f=0,g=0;for(let _=0;_<o;_++){let m=(d+1)*c+_+1,p=0;for(let b of[.2,.5,.8])for(let E of[.2,.5,.8])p+=i[Math.floor((d+b)*a)*u0+Math.floor((_+E)*a)];p/=9,f+=p,g+=p*p,l[m]=l[m-c]+f,h[m]=h[m-c]+g}}for(let d=0;d<=o-20;d++)e:for(let f=0;f<=o-20;f++){let g=d*c+f,_=g+c+1,m=Math.sqrt(Math.max(1,u(h,_,18,18)*324-un(u(l,_,18,18))));if(!(m<1650)){for(let[p,b]of n){let E=0;for(let[x,C]of b){let A=0;do{let L=A*4,D=0;for(let[M,S,v,R,w]of t[x[L+2]])D+=u(l,g+M+S*c,v,R)*w;A=x[L+(D<x[L+3]*m?0:1)]}while(A>0);E+=C[-A]}if(E<p-1e-5)continue e}e.push([(f+10)*a,(d+10)*a,20*a])}}}let s=[],r=0;for(let[o,a,c]of e){let l=e.filter(([u,d,f])=>Math.hypot(u-o,d-a)<c*.155&&Math.abs(c-f)<c*.27),h=l.length*c/(1+un((o-u0/2)/u0));h>r&&(s=l,r=h)}return s.length>1?[0,1,2].map(o=>l3(s.map(a=>a[o]))):null}var R1=Array.from({length:256},(i,e)=>e<=10?e/3294.6:((e/255+.055)/1.055)**2.4),I1=i=>i>.008856?Math.cbrt(i):7.787*i+16/116;function Ts(i,e,t){i=R1[i],e=R1[e],t=R1[t];let n=I1((.412456*i+.357576*e+.180437*t)/.95047),s=I1(.212673*i+.715152*e+.072175*t),r=I1((.019334*i+.119192*e+.950304*t)/1.08883);return[116*s-16,500*(n-s),200*(s-r)]}function f3(i,e,t,n){let s=n*.039,r=Math.max(1,Math.round(s/6)),o=-1e7,a=[e,t],c=(l,h)=>i[Xn(Math.round(h),0,u0-1)*u0+Xn(Math.round(l),0,u0-1)];for(let l=t-n*.078;l<=t+n*.078;l+=r)for(let h=e-n*.088;h<=e+n*.088;h+=r){let u=0,d=0,f=0;for(let _=-3;_<=3;_++)for(let m=-2;m<=2;m++)u+=c(h+s*_/4,l+s*m/4),d+=(c(h+s*(1.72+_/5),l+s*m/4)+c(h-s*(1.72+_/5),l+s*m/4))*.5,f+=c(h+s*_/4,l+s*(1.55+m/5));let g=(.82*d+.18*f-u)/35-7*un((h-e)/s)-6*un((l-t)/s);g>o&&(o=g,a=[Math.round(h),Math.round(l)])}return a}function Jl(i,e=!1){let t=mt(),n=t.getContext("2d",{willReadFrequently:!0}),s=u0/Math.max(i.width,i.height),r=Math.round((u0-i.width*s)/2),o=Math.round((u0-i.height*s)/2);n.imageSmoothingQuality="high",n.drawImage(i,r,o,u0-r*2,u0-o*2);let a=n.getImageData(0,0,u0,u0).data,c=u0*u0,l=new Float32Array(c),h=new Float32Array(c),u=u0,d=0,f=u0,g=0,_=0,m=[[],[],[]];for(let w=0;w<c;w++){let N=w%u0,O=Math.floor(w/u0),V=w*4;if(l[w]=.299*a[V]+.587*a[V+1]+.114*a[V+2],!(N<r||N>=u0-r||O<o||O>=u0-o)){if(a[V+3]<16){_++;continue}u=Math.min(N,u),d=Math.max(N,d),f=Math.min(O,f),g=Math.max(O,g),(N===r||O===o||N===u0-r-1||O===u0-o-1)&&Ts(...a.subarray(V,V+3)).forEach((q,B)=>m[B].push(q))}}if(u>=d||f>=g)throw Error("This image is empty.");let p=e||_>.12*(u0-2*r)*(u0-2*o),b=m.map(w=>h3(w)||0);if(!p)for(let w=0;w<c;w++){let[N,O,V]=Ts(a[4*w],a[4*w+1],a[4*w+2]);h[w]=Math.sqrt(un(N-b[0])+un(O-b[1])+un(V-b[2]))}let E=e?null:u3(l),[x,C,A]=E||[(u+d)/2,f+(g-f)*(p?.56:.49),p?(g-f)*.63:Math.min(d-u,g-f)*.52],L=e?f+(g-f)*.505:C-A*.105,D=[-1,1].map(w=>f3(l,x+w*A*(e?.205:.184),L,A)),M=(D[0][1]+D[1][1])/2;x=(D[0][0]+D[1][0])/2;let S=g,v=f;if(!p){let w=O=>{let V=0;for(let q=-16;q<=16;q++)V+=l[Xn(O,0,u0-1)*u0+Xn(Math.round(x)+q,0,u0-1)];return V/33},N=-1/0;for(let O=Math.floor(M+.52*A);O<Math.min(M+.79*A,g-4);O++){let V=w(O-4)-w(O+4)-8*un(((O-M)/A-.65)/.12);V>N&&(N=V,S=O+4)}v=Math.max(f,Math.floor(M-.94*A))}let R={eyes:D,chin:S,top:v,cx:x,half:A*.478,threshold:13,alpha:p,strokes:[]};return{orig:t,data:a,delta:h,guides:R,detected:!!E||p,initial:structuredClone(R)}}function d3(i,e){let t=(i.eyes[0][1]+i.eyes[1][1])*.5,n=Xn((e-t)/(i.chin-t));return e<t?i.half*(1+.52*Xn((t-e)/(.48*i.half)))*Math.sqrt(Math.max(0,1-Math.pow((t-e)/Math.max(1,t-i.top),5))):i.half*(1-.155*Xn((n-.24)/.24))*Math.pow(1-Math.pow(n,2.08),1/2.08)}function $l(i){let{data:e,delta:t,guides:n}=i,s=u0*u0,r=new Uint8Array(s),o=new Int32Array(s),a=mt(),c=a.getContext("2d"),l=c.createImageData(u0,u0),h=l.data,[u,d]=n.eyes,f=(u[1]+d[1])*.5,g=0,_=0;function m(v){r[v]||e[v*4+3]>12&&t[v]>=n.threshold||(r[v]=1,o[_++]=v)}if(!n.alpha){for(let v=0;v<u0;v++)m(v),m(s-v-1),m(v*u0),m(v*u0+u0-1);for(;g<_;){let v=o[g++];v%u0&&m(v-1),v%u0!==u0-1&&m(v+1),v>=u0&&m(v-u0),v<s-u0&&m(v+u0)}}let p=new Uint8Array(s);for(let v=0;v<u0;v++){let R=d3(n,v);for(let w=0;w<u0;w++){let N=v*u0+w;if(n.alpha){p[N]=e[N*4+3];continue}v<n.top||v>n.chin||r[N]||Math.abs(w-n.cx)>R||v<f-n.half*.13&&(Math.abs(w-n.cx)>n.half*.76||v<f-n.half*.82)&&t[N]<n.threshold+12||(p[N]=e[N*4+3])}}if(!n.alpha){let v=function(w){p[w]&&!r[w]&&(r[w]=1,o[_++]=w)};g=_=0,r.fill(0);for(let w=0;w<40;w++)for(let N=-18;N<=18;N++)v(Math.floor(f+w)*u0+Math.round(n.cx+N));for(;g<_;){let w=o[g++];w%u0&&v(w-1),w%u0!==u0-1&&v(w+1),w>=u0&&v(w-u0),w<s-u0&&v(w+u0)}for(let w=0;w<s;w++)r[w]||(p[w]=0);let R=new Uint8Array(s);for(let w=u0+1;w<s-u0-1;w++)R[w]=Math.min(p[w],p[w-1],p[w+1],p[w-u0],p[w+u0]);for(let w=3;w<s-3;w++)p[w]=(R[w-3]+4*R[w-2]+8*R[w-1]+10*R[w]+8*R[w+1]+4*R[w+2]+R[w+3])/36;for(let w=3*u0;w<s-3*u0;w++)R[w]=(p[w-3*u0]+4*p[w-2*u0]+8*p[w-u0]+10*p[w]+8*p[w+u0]+4*p[w+2*u0]+p[w+3*u0])/36;p.set(R)}if(n.strokes.length){let v=mt().getContext("2d");v.lineCap=v.lineJoin="round";for(let w of n.strokes){let{points:N,keep:O,size:V}=w;v.strokeStyle=O?"white":"black",v.lineWidth=V,v.beginPath(),v.moveTo(...N[0]);for(let q of N)v.lineTo(...q);v.lineTo(N.at(-1)[0]+.01,N.at(-1)[1]),v.stroke()}let R=v.getImageData(0,0,u0,u0).data;for(let w=0;w<s;w++){let N=R[4*w+3]/255;N&&(p[w]=Math.round((1-N)*p[w]+N*e[4*w+3]*R[4*w]/255))}}let b=u0,E=u0,x=0,C=0;h.set(e);for(let v=0;v<s;v++){let R=p[v],w=v*4;if(h[w+3]=R,!R)continue;let N=v%u0,O=Math.floor(v/u0);if(R>12&&(b=Math.min(b,N),x=Math.max(x,N),E=Math.min(E,O),C=Math.max(C,O)),R<=216&&!n.alpha){let V=99,q=v;for(let B=-5;B<=5;B++)for(let J=-5;J<=5;J++){let t0=v+J+B*u0,_0=J*J+B*B;p[t0]>216&&t[t0]>n.threshold+10&&_0<V&&N+J>=0&&N+J<u0&&(q=t0,V=_0)}for(let B=0;B<3;B++)h[w+B]=e[q*4+B]}}if(x-b<16||C-E<16)throw Error("No head found. Lower the background tolerance and check the guides.");c.putImageData(l,0,0);let A=Math.max(x-b+1,C-E+1)/.83,L=[(b+x+1-A)/2,(E+C+1-A)/2],D=([v,R])=>[(v-L[0])/A,(R-L[1])/A],M=mt(),S=M.getContext("2d");return S.imageSmoothingQuality="high",S.drawImage(a,...L,A,A,0,0,u0,u0),{frame:M,originalMask:a,eyes:[D(u),D(d)],w:n.half*2/A,chin:D([n.cx,n.chin])[1]}}var gt={schema:"game-room.layout.v1",roomId:"pi-portrait",units:"meters",surfaces:[{id:"floor",kind:"floor",location:[0,0,-.1],dimensionsMeters:[8.4,8.4,.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"lid",kind:"ceiling",location:[0,0,4.3],dimensionsMeters:[8.4,8.4,.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"north",kind:"wall",location:[0,4.1,2.1],dimensionsMeters:[8.4,.2,4.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"south",kind:"wall",location:[0,-4.1,2.1],dimensionsMeters:[8.4,.2,4.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"east",kind:"wall",location:[4.1,0,2.1],dimensionsMeters:[.2,8.1,4.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"west",kind:"wall",location:[-4.1,0,2.1],dimensionsMeters:[.2,8.1,4.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}},{id:"apron",kind:"floor",location:[0,-5.29,-.1],dimensionsMeters:[3.2,2.22,.2],rotationDegrees:[0,0,0],material:{baseColor:[.09,.08,.075,1],metallic:.08,roughness:.62}}],instances:[{id:"key",assetId:"octa",location:[-2.24,.88,0],rotationDegrees:[0,0,-82.22],scale:[1,1,1],power:1},{id:"fill",assetId:"octa",location:[2.24,.88,0],rotationDegrees:[0,0,82.22],scale:[1,1,1],power:.72}],productionCamera:{viewport:[1440,900],location:[0,-3.68,1.65],target:[0,1.45,1.524],verticalFovDegrees:43},stage:{center:[0,1.45,0],radius:1.18,height:.29,portraitHeight:1.88,portraitZ:1.67},fixtures:{ceilingDisc:[0,1.45,4.2],cove:[0,3.78,1.8],softboxes:[{id:"key",assetId:"octa",location:[-2.24,.88,0],rotationDegrees:[0,0,-82.22],scale:[1,1,1],power:1},{id:"fill",assetId:"octa",location:[2.24,.88,0],rotationDegrees:[0,0,82.22],scale:[1,1,1],power:.72}]}};var Kl={schema:"game-room.opening-schedule.v1",roomId:"pi-portrait",primaryArrival:{openingId:"S01",exception:""},openings:[{id:"S01",kind:"door",wall:"south",widthMeters:2.8,heightMeters:3.1,depthMeters:2.4,thresholdMeters:0,destination:"Portrait stage from entry apron",mask:"masks/S01.png",cutter:"masks/S01.json",approved:!0,approvedBy:"User",approvedAt:"2026-12-21T14:17:26Z"}]};var _t=Math.PI,Zn=(...i)=>new U(...i),Io=([i,e,t])=>[i,t,-e],P1=i=>new xe({color:i}),Pt=(i,e=.4,t=.4)=>new An({color:i,metalness:e,roughness:t});function jl(i,e){let t=mt(i);e(t.getContext("2d"),i);let n=new Wt(t);return n.colorSpace=me,n.anisotropy=4,n}function Lo(i,e=0){return jl(768,(t,n)=>{let s=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n*.5);for(let[r,o]of i)s.addColorStop(r,o);if(t.fillStyle=s,t.fillRect(0,0,n,n),e){let r=t.getImageData(0,0,n,n),o=7;for(let a=0;a<r.data.length;a+=4){o=o*16807%2147483647;let c=(o/2147483647-.5)*e;for(let l=0;l<3;l++)r.data[a+l]+=c}t.putImageData(r,0,0)}})}var g3=new St;function As(i,e,t,n,s,r){let o=new Ae(e,t);return o.position.set(n,s,r),i.add(o),o}function ge(i,e,t,n,s,r,o,a){let c=As(i,g3,e,r,o,a);return c.scale.set(t,n,s),c}function Qt(i,e,t,n,s,r,o,a=96,c=t){return As(i,new Tn(t,c,n,a),e,s,r,o)}function qn(i,e,t,n,s,r=12){let o=Zn(...t),a=Zn(...n),c=o.clone().lerp(a,.5),l=Qt(i,e,s,o.distanceTo(a),...c,r);return l.quaternion.setFromUnitVectors(Zn(0,1,0),a.sub(o).normalize()),l}function ws(i,e,t,n,s,r,o,a=!1,c=0,l=2*_t){let h=As(i,new En(t,n,8,128,l),e,s,r,o);return h.rotation.z=c,a&&(h.rotation.x=-_t/2),h}var Es=(i,e,t,n,...s)=>As(i,new wn(t,n),e,...s);function Yn(i,e,t=0,n=0,s=0){let r=new nt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Po(i,e,t,n,s,r=.8){let o=new xe({map:Lo([[0,"#000"],[.48,"#000000cc"],[.8,"#00000038"],[1,"#00000000"]]),transparent:!0,depthWrite:!1,opacity:r}),a=Es(i,o,e,e,t,n,s);a.rotation.x=-_t/2,a.userData.fx=!0}var _3=[["#7ec1ba","#356862","#142d31","#0b181f","#bdf8de",7075565],["#ffbd84","#bc684b","#532d28","#21191b","#ffdab3",16742709],["#b1abe0","#605c91","#2d294e","#151529","#e0d7ff",9867775],["#e4dfcc","#918d7f","#474743","#1d1e1d","#f8f4e4",16773321]],Do=class{constructor(e,t=!1){this.el=e,(this.ren=new So({canvas:e,antialias:!0,alpha:t,preserveDrawingBuffer:!0,powerPreference:"high-performance"})).setPixelRatio(Math.min(2,devicePixelRatio));let s=this.scene=new ft;s.background=new H0("#101217"),this.cam=new Me(gt.productionCamera.verticalFovDegrees,1,.04,40),this.mode=0,this.yaw=0,this.pitch=0,this.zoom=1;let r=Yn(s,"shell"),o=Yn(s,"lower"),a=Yn(s,"roof"),c=Pt(1645858,.35),l=Pt(1053978,.25),h=Pt(12420169,.66,.29),u=P1(15707500),d=P1(16768419),f=Pt(8489097,.65,.28),g=Pt(3683375,.28,.47),_=Pt(3420467,.15,.83),m=this.key=new bt(16770242,2.15),p=this.fill=new bt(12509183,1.48);m.position.set(-3,3,2),p.position.set(3,2,-1),s.add(m,p,new Rn(16774369,9205875,1.15));let b=this.back=new In(7075565,8,7,1.9);b.position.set(0,1.38,-2.68),s.add(b);let E=new In(16765858,9,7,2);E.position.set(0,3.57,-1.4),s.add(E);for(let v of gt.surfaces){let[R,w,N]=v.dimensionsMeters,O;if(v.id==="south"){let V=Kl.openings[0],q=V.widthMeters/2,B=V.heightMeters,J=R/2-q;for(let t0 of[-1,1])ge(r,_,J,B,w,t0*(q+J/2),B/2,4+w/2).name="south";O=ge(r,_,R,N-B,w,0,(N+B)/2,4+w/2),O.userData.header=!0}else O=ge(r,v.kind==="floor"?g:_,R,N,w,...Io(v.location));O.name=v.id}for(let v=-3;v<=3;v++)ge(o,l,.006,.002,8,v,.001,0);for(let v=-3;v<=3;v++)ge(o,l,8,.002,.006,0,.001,v);for(let v of[-1,1]){ge(o,h,.021,.004,6.3,1.25*v,.002,3.2);for(let w=0;w<3;w++)ge(o,u,.045,.006,.17,1.25*v,.003,4.36+w*.31);ge(o,h,.045,3.13,.24,v*1.427,1.565,4.105);for(let w=0;w<14;w++)ge(o,c,.105,3.91,.485,v*3.95,2.05,3.64-w*.554),ge(o,h,.074,4,.026,v*3.878,2.05,3.4-w*.554);for(let w=0;w<29;w++)ge(o,Pt(w%2?5978148:6899507,.23,.52),.052,4.05,.14,v*(1.99+w*.069),2.06,-3.874);for(let w of[1.998,3.63])ge(o,h,.073,4,.17,v*w,2.05,-3.796),ge(o,d,.016,3.84,.02,v*w,2.08,-3.706);let R=new In(16747842,3.4,3.2,1.65);R.position.set(2.82*v,.53,-3.32),s.add(R),ge(o,l,1.9,.16,.25,v*2.99,.08,-3.83),ge(o,u,1.9,.023,.24,v*2.99,.15,-3.81)}ge(o,h,2.9,.045,.24,0,3.125,4.105).userData.header=!0;let x=jl(512,v=>{v.fillStyle="#111317",v.fillRect(0,0,512,512),v.fillStyle="#f0b76f",v.font="700 94px sans-serif",v.textAlign="center",v.fillText("PI   /   01",256,290)});x.repeat.y=.29,x.offset.y=.355,ge(o,h,1.36,.43,.047,0,3.55,4.222).name="sign plate",Es(o,new xe({map:x}),1.3,.38,0,3.55,4.247).name="arrival sign",this.sweep=new xe;let C=Es(o,this.sweep,3.99,4.19,0,2.095,-3.97);C.name="graded cyclorama",this.haloMat=P1(13303786);let A=1.72;ws(o,h,1.737,.018,0,A+.12,-3.91),ws(o,this.haloMat,1.685,.008,0,A+.12,-3.88),ws(o,this.haloMat,1.714,.003,0,A+.12,-3.89);for(let v=0;v<72;v++){let R=v*_t/36,w=v%6===0?.069:.026,N=ge(o,v%6===0?d:h,.008,w,.011,Math.sin(R)*1.79,A+.12+Math.cos(R)*1.79,-3.9);N.rotation.z=-R}let L=new xe({map:Lo([[0,"#00000000"],[.8,"#b4f4ff00"],[.855,"#b4f4ff28"],[.87,"#dcffff7c"],[.885,"#b4f4ff24"],[.97,"#b4f4ff00"],[1,"#00000000"]]),transparent:!0,opacity:.48,depthWrite:!1,blending:us});Es(o,L,3.88,3.88,0,A+.12,-3.855).userData.fx=!0;let D=Yn(o,"projection base",...Io(gt.stage.center)),M=gt.stage.height;Po(D,3.55,0,.007,0);for(let[v,R,w,N]of[[1.18,.045,.09,l],[1.174,.095,.012,u],[1.119,.128,.054,h],[1.096,.169,.028,d],[1.105,.212,.06,c],[1.12,.248,.014,h],[1.11,.271,.038,Pt(5855316,.41)]])Qt(D,N,v,w,0,R,0,144);ws(D,this.haloMat,1.018,.008,0,M+.004,0,!0),ws(D,h,.9,.009,0,M+.003,0,!0);for(let v=0;v<48;v++){let R=v*_t/24,w=ge(D,v%4?h:d,.009,.004,v%4?.033:.07,.96*Math.sin(R),M+.002,.96*Math.cos(R));w.rotation.y=R}Po(D,1.48,0,M+.009,0,.74);let S=Yn(a,"overhead",...Io(gt.fixtures.ceilingDisc));Qt(S,h,1.41,.06,0,-.03,0),Qt(S,l,1.33,.09,0,-.05,0),Qt(S,d,1.23,.04,0,-.096,0);for(let v of[-1,1]){ge(a,l,.23,.14,7.98,v*2.74,4.13,0);for(let R=0;R<4;R++)ge(a,d,.09,.022,1.62,v*2.74,4.05,-3+2*R)}this.lamps=[],gt.instances.forEach(v=>{let R=Math.sign(v.location[0]),w=Yn(o,v.id,...Io(v.location));w.rotation.y=-R*1.435,Po(w,1.52,0,.008,0);for(let B=0;B<3;B++){let J=_t*(.5+B*2/3),t0=-R*.51*Math.sin(J),_0=.51*Math.cos(J);qn(w,c,[0,.48,0],[t0,.025,_0],.024),qn(w,f,[0,.177,0],[t0*.69,.173,_0*.69],.012),Qt(w,l,.037,.045,t0,.0225,_0,12),Po(w,.25,t0,.01,_0)}for(let[B,J,t0,_0]of[[.145,.51,.038,l],[.48,1.07,.029,c],[1.07,1.65,.021,f],[1.65,1.97,.019,c]])Qt(w,_0,t0,J-B,0,(J+B)/2,0,18),Qt(w,h,t0*1.4,.052,0,B,0,18),qn(w,c,[0,B,0],[0,B,.085],.014);let N=Yn(w,"hood",0,1.94,0);N.rotation.x=.12;function O(B,J,t0,_0,j=J,M0=8){let z0=Qt(N,B,J,t0,0,0,_0,M0,j);return z0.rotation.x=_t/2,z0.rotateY(_t/8),z0}O(c,.124,.265,-.113,.107,32),O(h,.126,.016,-.19,.126,32),O(l,.16,.056,.008,.134,24),O(Pt(2369584,.14,.68),.562,.462,.268,.15),O(l,.565,.065,.528);for(let B=0;B<8;B++){let J=B*_t*.25+_t/8,t0=Math.sin(J),_0=Math.cos(J);qn(N,Pt(4539464,.47),[.15*t0,.15*_0,.036],[.566*t0,.566*_0,.505],.0048,6)}let V=new xe({map:Lo([[0,"#fffbee"],[.58,"#fff6e5"],[.93,"#ddc9b7"],[1,"#b3a399"]],9)});this.lamps.push(V);let q=As(N,new is(.535,8,_t/8),V,0,0,.564);for(let B of[-1,1])qn(w,c,[0,1.71,0],[B*.165,1.71,0],.021),qn(w,c,[B*.165,1.71,0],[B*.165,1.94,0],.021),qn(w,h,[B*.1,1.94,0],[B*.194,1.94,0],.041)}),this.screen=Es(s,new xe({transparent:!0,depthWrite:!1}),1,1,0,gt.stage.portraitZ,-1.45),this.screen.scale.setScalar(gt.stage.portraitHeight/.83),this.screen.renderOrder=10,this.screen.name="portrait",this.palette(0),this.lighting(-.24)}palette(e){let[t,n,s,r,o,a]=_3[e];this.sweep.map?.dispose(),this.sweep.map=Lo([[0,t],[.46,n],[.82,s],[1,r]],10),this.sweep.needsUpdate=!0,this.haloMat.color.set(o),this.back.color.setHex(a)}lighting(e){this.key.intensity=1.82-1.55*e,this.fill.intensity=1.82+1.55*e,this.lamps.forEach((t,n)=>t.color.setScalar(.82+(n?1:-1)*e*.62))}portrait(e){let t=this.screen.material;t.map||(t.map=new Wt(e),t.map.colorSpace=me,t.needsUpdate=!0),t.map.image=e,t.map.needsUpdate=!0}resize(){let e=this.el.clientWidth,t=this.el.clientHeight;!e||!t||(this.ren.setSize(e,t,!1),this.cam.aspect=e/t)}draw(){let e=this.cam,t=5.13;e.position.set(Math.sin(this.yaw)*t,1.65+this.pitch,Math.cos(this.yaw)*t-1.45),e.lookAt(0,this.mode===1?1.67:gt.productionCamera.target[2],-1.45),e.fov=(this.mode===1?27:gt.productionCamera.verticalFovDegrees)/this.zoom,e.aspect<1.6&&(e.fov=Math.max(e.fov,(this.mode===1?23:Math.min(52,65/e.aspect))/this.zoom)),e.fov=Math.min(83,e.fov),e.updateProjectionMatrix(),this.screen.quaternion.copy(e.quaternion),this.ren.render(this.scene,e)}plan(e){let t=this.ren,n=["lower","ceiling"].includes(e),s=new Pn(-4.7,4.7,n?5.75:2.65,n?-5.75:-2.65,.01,50),r={north:[0,2.1,10],south:[0,2.1,10],east:[-10,2.1,0],west:[10,2.1,0]}[e];n?(s.position.set(0,e==="lower"?16:-16,1.1),s.up.set(0,0,-1),s.lookAt(0,0,1.1)):(s.position.set(...r),s.lookAt(0,2.1,0));let o=new ft;o.background=new H0(16777215);let a=new Mi({color:1447446}),c=[16777215,15790320,12171705,14803425,13882323].map(h=>new xe({color:h,side:Pe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.scene.updateMatrixWorld(!0),this.scene.traverse(h=>{if(!h.isMesh||h===this.screen||h.userData.fx||h.name==="lid")return;let u=h.parent.name==="roof"||h.parent.name==="overhead",d=["north","south","east","west"].includes(h.name);if(n){if(e==="lower"&&u||e==="ceiling"&&!u&&!d||h.userData.header&&e==="lower"||e==="ceiling"&&h.name==="south"&&!h.userData.header)return}else if(d&&h.name!==e||e==="north"&&h.getWorldPosition(Zn()).z>3.7||e==="south"&&h.name==="apron"||h.name==="arrival sign"&&e!=="south"||e==="south"&&!d&&h.name!=="arrival sign"&&h.getWorldPosition(Zn()).z<3.94||e==="east"&&h.getWorldPosition(Zn()).x<3.8||e==="west"&&h.getWorldPosition(Zn()).x>-3.8)return;let f=d&&n?2:d||["floor","apron"].includes(h.name)?0:u?4:h.parent.name==="hood"?2:1,g=new Ae(h.geometry,c[f]);g.matrixAutoUpdate=!1,g.matrix.copy(h.matrixWorld),o.add(g);let _=new es(new ss(h.geometry,27),a);_.matrixAutoUpdate=!1,_.matrix.copy(g.matrix),o.add(_)}),t.setPixelRatio(1),t.setSize(1504,n?1840:848,!1),t.render(o,s);let l=this.el.toDataURL();return o.traverse(h=>{h.isLineSegments&&h.geometry.dispose()}),a.dispose(),c.forEach(h=>h.dispose()),t.setPixelRatio(Math.min(2,devicePixelRatio)),this.resize(),this.draw(),l}};var x3=`#version 300 es
out vec2 uv; void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,Ql=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform sampler2D input0;
`,y3=Ql+["uniform vec2 sigma;","void main(){"," vec4 pix=texture(input0,uv);if(pix.a<.01){frag=pix;return;}"," vec3 v=pix.rgb;float total=1.;"," for(int i=0;i<32;i++){float t=float(i)+.5,angle=2.399963*t;float r=sqrt(t/32.)*2.1;"," vec2 q=vec2(cos(angle),sin(angle))*r*sigma.x/768.;vec4 p=texture(input0,uv+q);"," vec3 diff=p.rgb-pix.rgb;float w=exp(-.5*(r*r+dot(diff,diff)/(sigma.y*sigma.y)))*p.a;"," v+=w*p.rgb;total+=w;}frag=vec4(v/total,pix.a);}"].join(`
`),v3=Ql+["uniform sampler2D softened; uniform vec2 le,re; uniform vec4 dial;","uniform float width,chin,lightDir,amount,shut,shape,shade,finishDetail;","float bell(vec2 q){return exp(-dot(q,q));}","float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}","vec2 bulge(vec2 p,vec2 eye){vec2 d=p-eye;float r=length(d*vec2(1.,1.15))/(width*.207);float m=max(0.,1.-r*r);return p-d*dial.x*m*m;}","vec3 eyeDetail(vec3 c,vec2 d,float wr,float lum){"," vec2 q=d/(wr*.042/(1.-dial.x*.75));float r=length(q);"," float socket=1.-smoothstep(.85,1.12,length(q*vec2(.384,1.28)));"," float white=smoothstep(.92,1.12,r)*smoothstep(.24,.67,lum)*(1.-smoothstep(.08,.32,c.r-c.b));"," c=mix(c,.62*c+.36,.58*socket*white);"," c*=1.-.36*exp(-pow(abs(r-.95)*9.,2.))*socket;"," c*=1.+vec3(.28,.12,-.10)*exp(-pow(abs(r-.56)*5.,2.))*socket;"," float glints=bell((q-vec2(-.28,-.18))/.145)+.7*bell((q-vec2(.30,.22))/.085);"," return mix(c,vec3(1.,.99,.97),clamp(glints*1.29,0.,1.)*(1.-smoothstep(.4,.69,lum)));}","void main(){"," vec2 dest=vec2(uv.x,1.-uv.y),o=(le+re)*.5;"," vec2 p=bulge(bulge(dest,le),re);"," float j=clamp((p.y-o.y-.14*width)/max(.05,chin-o.y-.14*width),0.,1.);"," p.x+=(p.x-o.x)*.045*sin(3.14159*j)*exp(-pow(abs(p.x-o.x)/(.54*width),2.))*shape;"," vec4 raw=textureLod(input0,p,0.);if(raw.a<.002){frag=vec4(0);return;}"," vec3 c=raw.rgb;float lum=luma(c);vec2 f=(p-o)/width;"," vec2 ed=(p-(p.x<o.x?le:re))/width;"," float brow=bell((ed+vec2(0.,.155))/vec2(.16,.055));"," float lips=bell((f-vec2(0.,.39))/vec2(.20,.055));"," float nose=bell((f-vec2(0.,.25))/vec2(.116,.044));"," float eyes=bell(ed/vec2(.15,.062));"," float protect=clamp(max(max(nose,lips),max(brow,eyes))*1.48,0.,1.);"," vec2 chroma=vec2(dot(c,vec3(-.168736,-.331264,.5)),dot(c,vec3(.5,-.418688,-.081312)))*255.+128.;"," float skin=exp(-.5*dot(chroma-vec2(104.,151.),chroma-vec2(104.,151.))/(18.*18.))*smoothstep(.075,.22,lum)*(1.-smoothstep(.86,.97,lum))*smoothstep(.025,.12,c.r-c.b);"," float mask=skin*(1.-.88*protect);"," vec3 g1=textureLod(input0,p,1.6).rgb,g2=textureLod(input0,p,2.5).rgb;"," float mid=luma(textureLod(input0,p,4.).rgb-textureLod(input0,p,5.55).rgb);"," c=mix(c,texture(softened,p).rgb+mid*.42,dial.y*mask);"," vec2 e=(f-vec2(.0,.063))/vec2(.535,.74);float rad=dot(e,e);"," vec2 d=vec2(.013,0.);vec2 relief=vec2(luma(textureLod(input0,p-d,3.).rgb-textureLod(input0,p+d,3.).rgb),luma(textureLod(input0,p-d.yx,3.).rgb-textureLod(input0,p+d.yx,3.).rgb));"," vec3 n=normalize(vec3(.68*e+relief*1.15,.55+.28*sqrt(max(0.,1.-rad))));"," vec3 L=normalize(vec3(lightDir,-.32,.92)),H=normalize(L+vec3(0.,0.,1.));float nl=max(0.,dot(n,L));"," float occlusion=.26*exp(-pow(abs(f.y+.32)*13.,2.))+.18*smoothstep(.62,1.,rad);"," float satin=pow(max(0.,dot(n,H)),28.)*mask*smoothstep(.23,.56,lum)*dial.z;"," c*=1.+(.84+.28*nl-1.-occlusion-.11*smoothstep(.54,.84,lum))*mask*shade;"," c+=satin*vec3(1.,.94,.88)*(1.-smoothstep(.62,.94,lum)*.81);"," float sss=exp(-pow(abs(nl-.50)/.23,2.));"," c+=(c-vec3(luma(c)))*dial.w*.78*mask+vec3(.21,.015,-.132)*dial.w*mask*(1.+sss*1.75);"," vec3 detail=eyeDetail(c,dest-(dest.x<o.x?le:re),width,lum);"," c=mix(c,detail,finishDetail*(1.-shut));"," c-=clamp(luma(g2)-lum,0.,.25)*max(brow,eyes)*.65*finishDetail;"," c+=.70*(raw.rgb-g1)*raw.a*(1.-skin)*finishDetail*smoothstep(.94,1.,textureLod(input0,p,2.).a);"," c+=.035*sin(6.283185*(c-.5))*finishDetail;"," frag=vec4(clamp(c,0.,1.),raw.a);}"].join(`
`),Uo=class{constructor(){this.view=mt();let e=this.gl=this.view.getContext("webgl2",{premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1});if(!e)throw Error("WebGL 2 is unavailable. Enable graphics acceleration and reopen the studio.");function t(n){let s=e.createProgram();for(let[r,o]of[[e.VERTEX_SHADER,x3],[e.FRAGMENT_SHADER,n]]){let a=e.createShader(r);if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(a));e.attachShader(s,a)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw Error(e.getProgramInfoLog(s));return s}this.blur=t(y3),this.finish=t(v3),this.fb=e.createFramebuffer(),this.textures=[0,1,2].map(()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,u0,u0,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);for(let s of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,s,e.CLAMP_TO_EDGE);return n})}load(e){this.subject=e;let t=this.gl,n=t.TEXTURE_2D;t.activeTexture(t.TEXTURE0),t.bindTexture(n,this.textures[0]),t.texImage2D(n,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.frame),t.texParameteri(n,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(n),t.useProgram(this.blur),t.bindFramebuffer(t.FRAMEBUFFER,this.fb);for(let[s,r,o]of[[0,4,.055],[1,7.5,.075]])t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,n,this.textures[s+1],0),t.bindTexture(n,this.textures[s]),t.uniform2f(t.getUniformLocation(this.blur,"sigma"),r,o),t.drawArrays(t.TRIANGLES,0,3);t.bindFramebuffer(t.FRAMEBUFFER,null)}render({eye:e,smooth:t,sheen:n,warmth:s,light:r,amount:o,shut:a,shape:c=o,shade:l=o,finishDetail:h=o}){let u=this.gl,d=this.finish,f=_=>u.getUniformLocation(d,_),g=this.subject;u.useProgram(d),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.textures[0]),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,this.textures[2]),u.uniform1i(f("softened"),1),u.uniform2fv(f("le"),g.eyes[0]),u.uniform2fv(f("re"),g.eyes[1]),u.uniform4f(f("dial"),e/100,t/100,n/100,s/100);for(let[_,m]of Object.entries({width:g.w,chin:g.chin,lightDir:r,amount:o,shut:a,shape:c,shade:l,finishDetail:h}))u.uniform1f(f(_),m);return u.drawArrays(u.TRIANGLES,0,3),this.view}};var Jn=[["cutout","Cutout & fit",1,1],["eye","Eyes & jaw",35,21],["smooth","Skin smoothing",100,84],["shade","Depth & shadow",100,100],["sheen","Highlights",16,7],["warmth","Skin warmth",35,12],["detail","Fine detail",100,100]],M3={stylize:!0,stop:7,filterAlpha:!1,...Object.fromEntries(Jn.slice(1).map(([i,,,e])=>[i,e]))};function S3(i={}){let e={...M3,stylize:i.stylize!==!1,filterAlpha:!!i.filterAlpha};e.stop=Number.isInteger(i.stop)&&i.stop>0&&i.stop<=7?i.stop:7,Jn.some(([t])=>t===i.only)&&(e.only=i.only);for(let[t,,n]of Jn.slice(1))Number.isFinite(i[t])&&(e[t]=Math.round(Math.min(n,Math.max(0,i[t]))));return e}function L1(i){let e=S3(i),t=e.stylize?e.stop:1,n=r=>t>=r&&(!e.only||e.only===Jn[r-1][0]),s=r=>n(r)?e[Jn[r-1][0]]:0;return{stop:t,steps:Jn.map(([r,o],a)=>({id:r,label:o,enabled:a===0||n(a+1),value:a?s(a+1):1})),render:{eye:s(2),shape:n(2)?1:0,smooth:s(3),shade:s(4)/100,sheen:s(5),warmth:s(6),finishDetail:s(7)/100,light:-.24,amount:1,shut:0}}}var je=(i,e=6)=>Number(i.toFixed(e)),eh={foreheadOrHat:[.49,.145],forehead:[.5,.405],cheek:[.29,.648],rightCheek:[.71,.648],nose:[.5,.6],chin:[.5,.887]},b3=(i,e)=>je(Math.hypot(...i.map((t,n)=>t-e[n])),4);function D1(i){let e=i.width,t=i.height,n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e,t).data,s=e,r=t,o=-1,a=-1,c=0,l=0,h=0;for(let b=0;b<e*t;b++){let E=n[b*4+3];if(E<32)continue;let x=b%e,C=b/e|0;s=Math.min(x,s),o=Math.max(x,o),r=Math.min(C,r),a=Math.max(C,a),E<240?l++:c++,(x===0||C===0||x===e-1||C===t-1)&&h++}if(o<0)throw Error("No visible sprite pixels. Check the alpha channel.");let u=[s,r,o+1,a+1],d=o-s+1,f=a-r+1,g=u.map((b,E)=>je(b/(E%2?t:e))),_=b=>Ts(n[b],n[b+1],n[b+2])[0]/100;function m([b,E]){let x=Math.round(s+(d-1)*b),C=Math.round(r+(f-1)*E),A=Math.max(1,Math.round(Math.min(e,t)*.024)),L=0,D=0,M=0,S=0,v=[0,0,0],R=[0,0,0];for(let w=Math.max(C-A,0);w<=Math.min(C+A,t-1);w++)for(let N=Math.max(x-A,0);N<=Math.min(x+A,e-1);N++){let O=4*(w*e+N);if(n[O+3]<240)continue;let V=Ts(n[O],n[O+1],n[O+2]);for(let B=0;B<3;B++)v[B]+=n[O+B],R[B]+=V[B];if(L++,!N||!w||N>=e-1||w>=t-1||[O-4,O+4,O-4*e,O+4*e].some(B=>n[B+3]<240))continue;let q=_(O-4)+_(O+4)+_(O-4*e)+_(O+4*e)-4*V[0]/100;M+=q,S+=q*q,D++}return{center:[x,C],radius:A,pixels:L,laplacianPixels:D,hex:L?"#"+v.map(w=>Math.round(w/L).toString(16).padStart(2,"0")).join(""):null,lab:L?R.map(w=>je(w/L,4)):null,detailRMS:D?je(Math.sqrt(S/D)):null,laplacianStd:D?je(Math.sqrt(Math.max(0,S/D-(M/D)**2))):null}}let p=Object.fromEntries(Object.entries(eh).map(([b,E])=>[b,m(E)]));return{schema:"fraymus-telemetry/2",size:[e,t],bbox:u,normalizedBBox:g,coordinates:"Top left, [left, top, right, bottom), normalized by width and height. Alpha >= 32.",colorSpace:"sRGB / CIELAB D65, 2 degree observer. Arithmetic means over alpha >= 240.",detail:"Four-neighbor Laplacian of L*/100. Population standard deviation on opaque neighborhoods.",coverage:je(c/(e*t)),widthRatio:je(d/e),heightRatio:je(f/t),edgePixels:l,borderPixels:h,...p,hatToCheekDetail:p.cheek.laplacianStd&&p.foreheadOrHat.laplacianStd!=null?je(p.foreheadOrHat.laplacianStd/p.cheek.laplacianStd,3):null}}function th(i,e){if(!e||e.schema!=="fraymus-telemetry/2"||e.size?.some((n,s)=>n!==i.size[s]))throw Error("Choose a reference report at the same resolution.");let t={};for(let n of Object.keys(eh)){let s=i[n],r=e[n];t[n]={deltaE76:s.lab&&r.lab?b3(s.lab,r.lab):null,deltaDetail:s.laplacianStd!=null&&r.laplacianStd!=null?je(s.laplacianStd-r.laplacianStd):null}}return{reference:e.cell||"A1",bboxDelta:i.normalizedBBox.map((n,s)=>je(n-e.normalizedBBox[s])),deltaHeight:je(i.heightRatio-e.heightRatio),deltaCoverage:je(i.coverage-e.coverage),zones:t}}function T3(i,e){let t=document.createElement("canvas"),n=i.width/4;t.width=t.height=n;let s=t.getContext("2d",{willReadFrequently:!0}),r,o,a={};for(let[c,l]of e.entries()){s.clearRect(0,0,n,n);let h=[c%4*n,(c>>2)*n,n,n];s.drawImage(i,...h,0,0,n,n);let u={cell:l,...D1(t)},d=s.getImageData(0,0,n,n).data;r||(r=u,o=d);let f=0,g=0;for(let _=0;_<d.length;_+=4)Math.abs(d[_+3]-o[_+3])>3&&g++,Math.max(d[_+3],o[_+3])>=32&&[0,1,2,3].some(m=>Math.abs(d[_+m]-o[_+m])>3)&&f++;a[l]={rect:h,...u,vsA1:{...th(u,r),changedPixels:f,alphaChanges:g}}}return{schema:"fraymus-atlas-qa/1",reference:"A1",size:n,threshold:3,cells:a}}async function w3(i){let e=new Image;if(e.src=i,await e.decode(),e.width*e.height>4e7||Math.min(e.width,e.height)<48)throw Error("Choose a photo between 48 px and 40 megapixels.");return e}var U1;async function nh(i,e="auto",t={}){let n=await w3(i),s=Jl(n,e==="art");if(e==="art"){let{data:a,guides:c}=s,l=a.length/4,h=[0],u=new Uint8Array(l);for(let d=0;d<h.length;d++){let f=h[d];f<0||f>=l||u[f]||(u[f]=1,!(Math.max(...a.subarray(f*4,f*4+3))>14)&&(a[f*4+3]=0,h.push(f+1,f-1,f-768,f+768)))}c.eyes=[[290,378],[477,378]],c.chin=693,c.cx=384,c.half=202}t.guides&&Object.assign(s.guides,t.guides);let r=$l(s);e==="art"&&(r.mouth=[.5,.746],r.eyes=[[.38,.5],[.62,.5]]),r.preserveAlpha=s.guides.alpha;let o=L1(t);if(e!=="art"&&e!=="original"&&o.stop>1&&(!s.guides.alpha||t.filterAlpha)){U1??=new Uo,U1.load(r);let a=U1.render(o.render);r.frame.getContext("2d").clearRect(0,0,768,768),r.frame.getContext("2d").drawImage(a,0,0)}return r.mouth??=[(r.eyes[0][0]+r.eyes[1][0])/2,r.eyes[0][1]*.44+r.chin*.56],r}var No=class{constructor(e){this.room=new Do(e,!0),this.room.screen.visible=!1;let t=this.renderer=this.room.ren;t.setClearColor(0,0),t.setPixelRatio(1),this.el=e,this.scene=new ft,this.cam=new Me(27,1,.04,80),this.sun=new bt(16772054,2.2),this.sun.position.set(-3,4,4);let n=new bt(14674943,.94);n.position.set(3,1,3);let s=new bt(10944505,2.44);s.position.set(2,2,-3),this.scene.add(new Rn(16774894,16171434,1.23),this.sun,n,s),this.light=[this.sun,n,s],this.stage="dusk",this.yaw=0,this.pitch=0,this.zoom=1,this.full=!1}build(e,t){let n=Yl(e,t);this.actor&&(this.actor.root.removeFromParent(),this.actor.release()),this.actor=n,this.opts=e}resize(){let{width:e,height:t}=this.el.getBoundingClientRect(),n=Math.min(1.65,devicePixelRatio);this.w=Math.max(4,Math.round(e*n)),this.h=Math.max(4,Math.round(t*n)),this.renderer.setSize(this.w,this.h,!1)}render(e=Ct,t=0,{icon:n=!1,full:s=this.full,room:r=!n&&this.stage==="studio",front:o=n}={}){let a=this.actor,c=this.cam,l=r?this.room.scene:this.scene;if(!a)return;a.frame(s),a.pose(e,t),a.root.parent!==l&&l.add(a.root);let h=this.renderer;c.aspect=h.domElement.width/h.domElement.height;let u=o?1:this.zoom;if(r){let _=s?.876:.86;a.root.scale.setScalar(_),a.root.position.set(0,s?.668:1.67-1.48*_,-1.45),c.position.set(0,1.65,3.68),c.lookAt(0,1.53,-1.45),c.fov=Math.max(42,40/c.aspect)/u}else{a.root.scale.setScalar(1),a.root.position.set(0,s?0:-1.48,0);let _=s?.81:this.opts.kind==="emoji"?0:.082,m=s?6.37:this.opts.kind==="emoji"?4.18:5.57;c.position.set(0,_+.016,m),c.lookAt(0,_,0);let p=(n?s?29:this.opts.hat==="fedora"?28.6:25.9:29.2)*Math.max(1,.86/c.aspect);c.fov=p/u}a.root.rotation.set(0,0,0);let d=s?.73:1.48,f=o?0:this.pitch;a.root.rotation.set(f,o?0:this.yaw,0,"YXZ");let g=Wn(0,d,0).sub(Wn(0,d,0).applyQuaternion(a.root.quaternion)).multiplyScalar(a.root.scale.x);a.root.position.add(g),c.updateProjectionMatrix(),h.render(l,c)}capture(e,t,n=512,s={icon:!0}){this.renderer.setSize(n,n,!1),this.render(e,t,s);let r=mt(n);return r.getContext("2d").drawImage(this.el,0,0),r}restore(){this.renderer.setSize(this.w,this.h,!1)}atlas(e,t=256){let n=mt(t*4),s=n.getContext("2d");return this.renderer.setSize(t,t,!1),wo.forEach((r,o)=>{this.render(e[r].pose,0,{icon:!0,full:!1}),s.drawImage(this.el,o%4*t,(o>>2)*t)}),this.restore(),n}async glb(e,t,n,s,r,o=!0){let a=this.actor;a.frame(o),a.pose(Ct),a.root.rotation.set(0,0,0),a.root.position.set(0,o?.426:-1.48,0),a.root.scale.setScalar(1);let c=[],l=[],h=o?a.links:[a.head,a.pivot],u=Math.max(2,Math.ceil(e.duration*30/1e3)),d=[...h.map(g=>[g,"quaternion",[]]),[a.pivot,"position",[]],...a.morphs.map(g=>[g,"morphTargetInfluences",[]])];for(let g=0;g<=u;g++){let _=e.duration*g/u,{pose:m,phase:p}=Ao(_,e,t,n,s,r);a.pose(m,p),l.push(_/1e3);for(let[b,E,x]of d)x.push(...E==="morphTargetInfluences"?b[E]:b[E].toArray())}for(let[g,_,m]of d){let p=_==="quaternion"?Yt:_==="position"?Jt:qt,b=new p(g.uuid+"."+_,l,m);r||b.setInterpolation(Vt),c.push(b)}let f=new hs(n,e.duration/1e3,c);return a.pose(Ct),a.root.updateMatrixWorld(!0),await new Vn().parseAsync(a.root,{binary:!0,trs:!0,animations:[f],onlyVisible:!0,maxTextureSize:1024})}};var ih=class{constructor(e,t="mira"){this.stage=new No(e),this.cells=Eo(),this.strength=1,this.smooth=!0,this.stage.resize(),this.character(t),this.cue("Idle")}character(e,t={}){if(!Object.hasOwn(Ro,e))throw Error("Unknown preset");return this.stage.build({...Ro[e],...t}),this}async portrait(e,t={}){if(!/^data:image\/(jpeg|png|webp);base64,/.test(e))throw Error("Supply a local image data URL");let n=await nh(e,"auto",t);return this.stage.build({...Ro.mira,kind:"portrait",hat:"none"},n),this}cue(e,t=Wl[e]){return this.take=w1(t,this.cells),this.mode=e,this}speech(e,t="Talk"){let n=Vl(Gl(e),e.sampleRate);return this.cue(t,n.code),Xl(this.take,n),this}render(e){let t=Ao(e,this.take,this.cells,this.mode,this.strength,this.smooth);return this.stage.render(t.pose,t.phase),t}sheet(e=256){return this.stage.atlas(this.cells,e)}async glb(){return this.stage.glb(this.take,this.cells,this.mode,this.strength,this.smooth,this.stage.full)}dispose(){this.stage.actor.release(),this.stage.room.scene.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose())}),this.stage.renderer.dispose()}};export{ih as Performer,No as Stage,Vl as analyzeSpeech,T3 as atlasReport,Xl as attachSpeech,z5 as automatic,Ro as catalog,Ms as channels,De as clamp,Wl as clips,th as compare,w1 as compile,Eo as defaults,L1 as filterConfig,wo as ids,i3 as mix,Gl as mono,nh as photoFit,Jn as pipeline,Ao as sample,B5 as say,Hl as speechPose,D1 as telemetry,Ct as zero};
/*

    Tree-based 20x20 gentle adaboost frontal face detector.
    Created by Rainer Lienhart.

////////////////////////////////////////////////////////////////////////////////////////

  IMPORTANT: READ BEFORE DOWNLOADING, COPYING, INSTALLING OR USING.

  By downloading, copying, installing or using the software you agree to this license.
  If you do not agree to this license, do not download, install,
  copy or use the software.


                        Intel License Agreement
                For Open Source Computer Vision Library

 Copyright (C) 2000, Intel Corporation, all rights reserved.
 Third party copyrights are property of their respective owners.

 Redistribution and use in source and binary forms, with or without modification,
 are permitted provided that the following conditions are met:

   * Redistribution's of source code must retain the above copyright notice,
     this list of conditions and the following disclaimer.

   * Redistribution's in binary form must reproduce the above copyright notice,
     this list of conditions and the following disclaimer in the documentation
     and/or other materials provided with the distribution.

   * The name of Intel Corporation may not be used to endorse or promote products
     derived from this software without specific prior written permission.

 This software is provided by the copyright holders and contributors "as is" and
 any express or implied warranties, including, but not limited to, the implied
 warranties of merchantability and fitness for a particular purpose are disclaimed.
 In no event shall the Intel Corporation or contributors be liable for any direct,
 indirect, incidental, special, exemplary, or consequential damages
 (including, but not limited to, procurement of substitute goods or services;
 loss of use, data, or profits; or business interruption) however caused
 and on any theory of liability, whether in contract, strict liability,
 or tort (including negligence or otherwise) arising in any way out of
 the use of this software, even if advised of the possibility of such damage.


three
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


@fontsource-variable/manrope
Copyright 2019 The Manrope Project Authors (https://github.com/googlefonts/manrope)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.


@fontsource/ibm-plex-mono
Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLight.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Light.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-LightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Regular.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Italic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Medium.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-MediumItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Bold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-BoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The MIT License (MIT) (for portions derived from Feather)

Copyright (c) 2013-2023 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The MIT License (MIT)
Copyright (c) 2017 Matt DesLauriers

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE
OR OTHER DEALINGS IN THE SOFTWARE.


MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
Mozilla Public License Version 2.0
==================================

1. Definitions
--------------

1.1. "Contributor"
    means each individual or legal entity that creates, contributes to
    the creation of, or owns Covered Software.

1.2. "Contributor Version"
    means the combination of the Contributions of others (if any) used
    by a Contributor and that particular Contributor's Contribution.

1.3. "Contribution"
    means Covered Software of a particular Contributor.

1.4. "Covered Software"
    means Source Code Form to which the initial Contributor has attached
    the notice in Exhibit A, the Executable Form of such Source Code
    Form, and Modifications of such Source Code Form, in each case
    including portions thereof.

1.5. "Incompatible With Secondary Licenses"
    means

    (a) that the initial Contributor has attached the notice described
        in Exhibit B to the Covered Software; or

    (b) that the Covered Software was made available under the terms of
        version 1.1 or earlier of the License, but not also under the
        terms of a Secondary License.

1.6. "Executable Form"
    means any form of the work other than Source Code Form.

1.7. "Larger Work"
    means a work that combines Covered Software with other material, in
    a separate file or files, that is not Covered Software.

1.8. "License"
    means this document.

1.9. "Licensable"
    means having the right to grant, to the maximum extent possible,
    whether at the time of the initial grant or subsequently, any and
    all of the rights conveyed by this License.

1.10. "Modifications"
    means any of the following:

    (a) any file in Source Code Form that results from an addition to,
        deletion from, or modification of the contents of Covered
        Software; or

    (b) any new file in Source Code Form that contains any Covered
        Software.

1.11. "Patent Claims" of a Contributor
    means any patent claim(s), including without limitation, method,
    process, and apparatus claims, in any patent Licensable by such
    Contributor that would be infringed, but for the grant of the
    License, by the making, using, selling, offering for sale, having
    made, import, or transfer of either its Contributions or its
    Contributor Version.

1.12. "Secondary License"
    means either the GNU General Public License, Version 2.0, the GNU
    Lesser General Public License, Version 2.1, the GNU Affero General
    Public License, Version 3.0, or any later versions of those
    licenses.

1.13. "Source Code Form"
    means the form of the work preferred for making modifications.

1.14. "You" (or "Your")
    means an individual or a legal entity exercising rights under this
    License. For legal entities, "You" includes any entity that
    controls, is controlled by, or is under common control with You. For
    purposes of this definition, "control" means (a) the power, direct
    or indirect, to cause the direction or management of such entity,
    whether by contract or otherwise, or (b) ownership of more than
    fifty percent (50%) of the outstanding shares or beneficial
    ownership of such entity.

2. License Grants and Conditions
--------------------------------

2.1. Grants

Each Contributor hereby grants You a world-wide, royalty-free,
non-exclusive license:

(a) under intellectual property rights (other than patent or trademark)
    Licensable by such Contributor to use, reproduce, make available,
    modify, display, perform, distribute, and otherwise exploit its
    Contributions, either on an unmodified basis, with Modifications, or
    as part of a Larger Work; and

(b) under Patent Claims of such Contributor to make, use, sell, offer
    for sale, have made, import, and otherwise transfer either its
    Contributions or its Contributor Version.

2.2. Effective Date

The licenses granted in Section 2.1 with respect to any Contribution
become effective for each Contribution on the date the Contributor first
distributes such Contribution.

2.3. Limitations on Grant Scope

The licenses granted in this Section 2 are the only rights granted under
this License. No additional rights or licenses will be implied from the
distribution or licensing of Covered Software under this License.
Notwithstanding Section 2.1(b) above, no patent license is granted by a
Contributor:

(a) for any code that a Contributor has removed from Covered Software;
    or

(b) for infringements caused by: (i) Your and any other third party's
    modifications of Covered Software, or (ii) the combination of its
    Contributions with other software (except as part of its Contributor
    Version); or

(c) under Patent Claims infringed by Covered Software in the absence of
    its Contributions.

This License does not grant any rights in the trademarks, service marks,
or logos of any Contributor (except as may be necessary to comply with
the notice requirements in Section 3.4).

2.4. Subsequent Licenses

No Contributor makes additional grants as a result of Your choice to
distribute the Covered Software under a subsequent version of this
License (see Section 10.2) or under the terms of a Secondary License (if
permitted under the terms of Section 3.3).

2.5. Representation

Each Contributor represents that the Contributor believes its
Contributions are its original creation(s) or it has sufficient rights
to grant the rights to its Contributions conveyed by this License.

2.6. Fair Use

This License is not intended to limit any rights You have under
applicable copyright doctrines of fair use, fair dealing, or other
equivalents.

2.7. Conditions

Sections 3.1, 3.2, 3.3, and 3.4 are conditions of the licenses granted
in Section 2.1.

3. Responsibilities
-------------------

3.1. Distribution of Source Form

All distribution of Covered Software in Source Code Form, including any
Modifications that You create or to which You contribute, must be under
the terms of this License. You must inform recipients that the Source
Code Form of the Covered Software is governed by the terms of this
License, and how they can obtain a copy of this License. You may not
attempt to alter or restrict the recipients' rights in the Source Code
Form.

3.2. Distribution of Executable Form

If You distribute Covered Software in Executable Form then:

(a) such Covered Software must also be made available in Source Code
    Form, as described in Section 3.1, and You must inform recipients of
    the Executable Form how they can obtain a copy of such Source Code
    Form by reasonable means in a timely manner, at a charge no more
    than the cost of distribution to the recipient; and

(b) You may distribute such Executable Form under the terms of this
    License, or sublicense it under different terms, provided that the
    license for the Executable Form does not attempt to limit or alter
    the recipients' rights in the Source Code Form under this License.

3.3. Distribution of a Larger Work

You may create and distribute a Larger Work under terms of Your choice,
provided that You also comply with the requirements of this License for
the Covered Software. If the Larger Work is a combination of Covered
Software with a work governed by one or more Secondary Licenses, and the
Covered Software is not Incompatible With Secondary Licenses, this
License permits You to additionally distribute such Covered Software
under the terms of such Secondary License(s), so that the recipient of
the Larger Work may, at their option, further distribute the Covered
Software under the terms of either this License or such Secondary
License(s).

3.4. Notices

You may not remove or alter the substance of any license notices
(including copyright notices, patent notices, disclaimers of warranty,
or limitations of liability) contained within the Source Code Form of
the Covered Software, except that You may alter any license notices to
the extent required to remedy known factual inaccuracies.

3.5. Application of Additional Terms

You may choose to offer, and to charge a fee for, warranty, support,
indemnity or liability obligations to one or more recipients of Covered
Software. However, You may do so only on Your own behalf, and not on
behalf of any Contributor. You must make it absolutely clear that any
such warranty, support, indemnity, or liability obligation is offered by
You alone, and You hereby agree to indemnify every Contributor for any
liability incurred by such Contributor as a result of warranty, support,
indemnity or liability terms You offer. You may include additional
disclaimers of warranty and limitations of liability specific to any
jurisdiction.

4. Inability to Comply Due to Statute or Regulation
---------------------------------------------------

If it is impossible for You to comply with any of the terms of this
License with respect to some or all of the Covered Software due to
statute, judicial order, or regulation then You must: (a) comply with
the terms of this License to the maximum extent possible; and (b)
describe the limitations and the code they affect. Such description must
be placed in a text file included with all distributions of the Covered
Software under this License. Except to the extent prohibited by statute
or regulation, such description must be sufficiently detailed for a
recipient of ordinary skill to be able to understand it.

5. Termination
--------------

5.1. The rights granted under this License will terminate automatically
if You fail to comply with any of its terms. However, if You become
compliant, then the rights granted under this License from a particular
Contributor are reinstated (a) provisionally, unless and until such
Contributor explicitly and finally terminates Your grants, and (b) on an
ongoing basis, if such Contributor fails to notify You of the
non-compliance by some reasonable means prior to 60 days after You have
come back into compliance. Moreover, Your grants from a particular
Contributor are reinstated on an ongoing basis if such Contributor
notifies You of the non-compliance by some reasonable means, this is the
first time You have received notice of non-compliance with this License
from such Contributor, and You become compliant prior to 30 days after
Your receipt of the notice.

5.2. If You initiate litigation against any entity by asserting a patent
infringement claim (excluding declaratory judgment actions,
counter-claims, and cross-claims) alleging that a Contributor Version
directly or indirectly infringes any patent, then the rights granted to
You by any and all Contributors for the Covered Software under Section
2.1 of this License shall terminate.

5.3. In the event of termination under Sections 5.1 or 5.2 above, all
end user license agreements (excluding distributors and resellers) which
have been validly granted by You or Your distributors under this License
prior to termination shall survive termination.

************************************************************************
*                                                                      *
*  6. Disclaimer of Warranty                                           *
*  -------------------------                                           *
*                                                                      *
*  Covered Software is provided under this License on an "as is"       *
*  basis, without warranty of any kind, either expressed, implied, or  *
*  statutory, including, without limitation, warranties that the       *
*  Covered Software is free of defects, merchantable, fit for a        *
*  particular purpose or non-infringing. The entire risk as to the     *
*  quality and performance of the Covered Software is with You.        *
*  Should any Covered Software prove defective in any respect, You     *
*  (not any Contributor) assume the cost of any necessary servicing,   *
*  repair, or correction. This disclaimer of warranty constitutes an   *
*  essential part of this License. No use of any Covered Software is   *
*  authorized under this License except under this disclaimer.         *
*                                                                      *
************************************************************************

************************************************************************
*                                                                      *
*  7. Limitation of Liability                                          *
*  --------------------------                                          *
*                                                                      *
*  Under no circumstances and under no legal theory, whether tort      *
*  (including negligence), contract, or otherwise, shall any           *
*  Contributor, or anyone who distributes Covered Software as          *
*  permitted above, be liable to You for any direct, indirect,         *
*  special, incidental, or consequential damages of any character      *
*  including, without limitation, damages for lost profits, loss of    *
*  goodwill, work stoppage, computer failure or malfunction, or any    *
*  and all other commercial damages or losses, even if such party      *
*  shall have been informed of the possibility of such damages. This   *
*  limitation of liability shall not apply to liability for death or   *
*  personal injury resulting from such party's negligence to the       *
*  extent applicable law prohibits such limitation. Some               *
*  jurisdictions do not allow the exclusion or limitation of           *
*  incidental or consequential damages, so this exclusion and          *
*  limitation may not apply to You.                                    *
*                                                                      *
************************************************************************

8. Litigation
-------------

Any litigation relating to this License may be brought only in the
courts of a jurisdiction where the defendant maintains its principal
place of business and such litigation shall be governed by laws of that
jurisdiction, without reference to its conflict-of-law provisions.
Nothing in this Section shall prevent a party's ability to bring
cross-claims or counter-claims.

9. Miscellaneous
----------------

This License represents the complete agreement concerning the subject
matter hereof. If any provision of this License is held to be
unenforceable, such provision shall be reformed only to the extent
necessary to make it enforceable. Any law or regulation which provides
that the language of a contract shall be construed against the drafter
shall not be used to construe this License against a Contributor.

10. Versions of the License
---------------------------

10.1. New Versions

Mozilla Foundation is the license steward. Except as provided in Section
10.3, no one other than the license steward has the right to modify or
publish new versions of this License. Each version will be given a
distinguishing version number.

10.2. Effect of New Versions

You may distribute the Covered Software under the terms of the version
of the License under which You originally received the Covered Software,
or under the terms of any subsequent version published by the license
steward.

10.3. Modified Versions

If you create software not governed by this License, and you want to
create a new license for such software, you may create and use a
modified version of this License if you rename the license and remove
any references to the name of the license steward (except to note that
such modified license differs from this License).

10.4. Distributing Source Code Form that is Incompatible With Secondary
Licenses

If You choose to distribute Source Code Form that is Incompatible With
Secondary Licenses under the terms of this version of the License, the
notice described in Exhibit B of this License must be attached.

Exhibit A - Source Code Form License Notice
-------------------------------------------

  This Source Code Form is subject to the terms of the Mozilla Public
  License, v. 2.0. If a copy of the MPL was not distributed with this
  file, You can obtain one at https://mozilla.org/MPL/2.0/.

If it is not possible or desirable to put the notice in a particular
file, then You may include the notice in a location (such as a LICENSE
file in a relevant directory) where a recipient would be likely to look
for such a notice.

You may add additional accurate notices of copyright ownership.

Exhibit B - "Incompatible With Secondary Licenses" Notice
---------------------------------------------------------

  This Source Code Form is "Incompatible With Secondary Licenses", as
  defined by the Mozilla Public License, v. 2.0.

*/

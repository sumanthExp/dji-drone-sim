var ql=Object.defineProperty;var Yl=(s,t,e)=>t in s?ql(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var C=(s,t,e)=>Yl(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const go="174",$l=0,Ho=1,jl=2,Za=1,Qa=2,fn=3,Pn=0,Ue=1,He=2,Cn=0,gi=1,Go=2,Vo=3,Wo=4,Jl=5,Wn=100,Kl=101,Zl=102,Ql=103,tc=104,ec=200,nc=201,ic=202,sc=203,Rr=204,Pr=205,rc=206,oc=207,ac=208,lc=209,cc=210,hc=211,dc=212,uc=213,fc=214,Lr=0,Dr=1,Ir=2,_i=3,Ur=4,Nr=5,Fr=6,Or=7,tl=0,pc=1,mc=2,Rn=0,gc=1,vc=2,xc=3,el=4,_c=5,yc=6,Sc=7,nl=300,yi=301,Si=302,zr=303,Br=304,Vs=306,_e=1e3,Yn=1001,kr=1002,tn=1003,Mc=1004,Zi=1005,sn=1006,js=1007,$n=1008,xn=1009,il=1010,sl=1011,Wi=1012,vo=1013,jn=1014,mn=1015,Yi=1016,xo=1017,_o=1018,Mi=1020,rl=35902,ol=1021,al=1022,Qe=1023,ll=1024,cl=1025,vi=1026,bi=1027,hl=1028,yo=1029,dl=1030,So=1031,Mo=1033,Rs=33776,Ps=33777,Ls=33778,Ds=33779,Hr=35840,Gr=35841,Vr=35842,Wr=35843,Xr=36196,qr=37492,Yr=37496,$r=37808,jr=37809,Jr=37810,Kr=37811,Zr=37812,Qr=37813,to=37814,eo=37815,no=37816,io=37817,so=37818,ro=37819,oo=37820,ao=37821,Is=36492,lo=36494,co=36495,ul=36283,ho=36284,uo=36285,fo=36286,bc=3200,wc=3201,fl=0,Tc=1,An="",ve="srgb",wi="srgb-linear",Ns="linear",Qt="srgb",Qn=7680,Xo=519,Ec=512,Ac=513,Cc=514,pl=515,Rc=516,Pc=517,Lc=518,Dc=519,qo=35044,Yo="300 es",gn=2e3,Fs=2001;class Ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $o=1234567;const Bi=Math.PI/180,Xi=180/Math.PI;function Ci(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function zt(s,t,e){return Math.max(t,Math.min(e,s))}function bo(s,t){return(s%t+t)%t}function Ic(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Uc(s,t,e){return s!==t?(e-s)/(t-s):0}function ki(s,t,e){return(1-e)*s+e*t}function Nc(s,t,e,n){return ki(s,t,1-Math.exp(-e*n))}function Fc(s,t=1){return t-Math.abs(bo(s,t*2)-t)}function Oc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function kc(s,t){return s+Math.random()*(t-s)}function Hc(s){return s*(.5-Math.random())}function Gc(s){s!==void 0&&($o=s);let t=$o+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vc(s){return s*Bi}function Wc(s){return s*Xi}function Xc(s){return(s&s-1)===0&&s!==0}function qc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $c(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*d,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const j={DEG2RAD:Bi,RAD2DEG:Xi,generateUUID:Ci,clamp:zt,euclideanModulo:bo,mapLinear:Ic,inverseLerp:Uc,lerp:ki,damp:Nc,pingpong:Fc,smoothstep:Oc,smootherstep:zc,randInt:Bc,randFloat:kc,randFloatSpread:Hc,seededRandom:Gc,degToRad:Vc,radToDeg:Wc,isPowerOfTwo:Xc,ceilPowerOfTwo:qc,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:$c,normalize:Pe,denormalize:pi};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,r,o,a,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],u=i[6],y=i[1],S=i[4],x=i[7],P=i[2],A=i[5],R=i[8];return r[0]=o*v+a*y+l*P,r[3]=o*m+a*S+l*A,r[6]=o*u+a*x+l*R,r[1]=c*v+d*y+h*P,r[4]=c*m+d*S+h*A,r[7]=c*u+d*x+h*R,r[2]=f*v+p*y+g*P,r[5]=f*m+p*S+g*A,r[8]=f*u+p*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,f=a*l-d*r,p=c*r-o*l,g=e*h+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(d*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Js.makeScale(t,e)),this}rotate(t){return this.premultiply(Js.makeRotation(-t)),this}translate(t,e){return this.premultiply(Js.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Js=new Nt;function ml(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jc(){const s=Os("canvas");return s.style.display="block",s}const jo={};function Hn(s){s in jo||(jo[s]=!0,console.warn(s))}function Jc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jo=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ko=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qc(){const s={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qt&&(i.r=vn(i.r),i.g=vn(i.g),i.b=vn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qt&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?Ns:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wi]:{primaries:t,whitePoint:n,transfer:Ns,toXYZ:Jo,fromXYZ:Ko,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:Jo,fromXYZ:Ko,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),s}const Yt=Qc();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ti;class th{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ti===void 0&&(ti=Os("canvas")),ti.width=t.width,ti.height=t.height;const n=ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ti}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eh=0;class wo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ks(i[o].image)):r.push(Ks(i[o]))}else r=Ks(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ks(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?th.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nh=0;class Ne extends Ai{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Yn,i=Yn,r=sn,o=$n,a=Qe,l=xn,c=Ne.DEFAULT_ANISOTROPY,d=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ci(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _e:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _e:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=nl;Ne.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(p+1)/2,P=(u+1)/2,A=(d+f)/4,R=(h+v)/4,L=(g+m)/4;return S>x&&S>P?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=R/n):x>P?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=R/r,i=L/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-d)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ih extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ne(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new wo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gl extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sh extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class en{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==p||d!==g){let m=1-a;const u=l*f+c*p+d*g+h*v,y=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const P=Math.sqrt(S),A=Math.atan2(P,u*y);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}const x=a*y;if(l=l*m+f*x,c=c*m+p*x,d=d*m+g*x,h=h*m+v*x,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+d*h+l*p-c*f,t[e+1]=l*g+d*f+c*h-a*p,t[e+2]=c*g+d*p+a*f-l*h,t[e+3]=d*g-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),d=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zs.copy(this).projectOnVector(t),this.sub(Zs)}reflect(t){return this.sub(Zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zs=new _,Zo=new en;class $i{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(r,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qi.copy(n.boundingBox)),Qi.applyMatrix4(t.matrixWorld),this.union(Qi)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Li),ts.subVectors(this.max,Li),ei.subVectors(t.a,Li),ni.subVectors(t.b,Li),ii.subVectors(t.c,Li),yn.subVectors(ni,ei),Sn.subVectors(ii,ni),Nn.subVectors(ei,ii);let e=[0,-yn.z,yn.y,0,-Sn.z,Sn.y,0,-Nn.z,Nn.y,yn.z,0,-yn.x,Sn.z,0,-Sn.x,Nn.z,0,-Nn.x,-yn.y,yn.x,0,-Sn.y,Sn.x,0,-Nn.y,Nn.x,0];return!Qs(e,ei,ni,ii,ts)||(e=[1,0,0,0,1,0,0,0,1],!Qs(e,ei,ni,ii,ts))?!1:(es.crossVectors(yn,Sn),e=[es.x,es.y,es.z],Qs(e,ei,ni,ii,ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const an=[new _,new _,new _,new _,new _,new _,new _,new _],je=new _,Qi=new $i,ei=new _,ni=new _,ii=new _,yn=new _,Sn=new _,Nn=new _,Li=new _,ts=new _,es=new _,Fn=new _;function Qs(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Fn.fromArray(s,r);const a=i.x*Math.abs(Fn.x)+i.y*Math.abs(Fn.y)+i.z*Math.abs(Fn.z),l=t.dot(Fn),c=e.dot(Fn),d=n.dot(Fn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const rh=new $i,Di=new _,tr=new _;class ji{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Di.subVectors(t,this.center);const e=Di.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Di,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Di.copy(t.center).add(tr)),this.expandByPoint(Di.copy(t.center).sub(tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new _,er=new _,ns=new _,Mn=new _,nr=new _,is=new _,ir=new _;class To{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){er.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(er);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ns),a=Mn.dot(this.direction),l=-Mn.dot(ns),c=Mn.lengthSq(),d=Math.abs(1-o*o);let h,f,p,g;if(d>0)if(h=o*l-a,f=o*a-l,g=r*d,h>=0)if(f>=-g)if(f<=g){const v=1/d;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(er).addScaledVector(ns,f),p}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){nr.subVectors(e,t),is.subVectors(n,t),ir.crossVectors(nr,is);let o=this.direction.dot(ir),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);const l=a*this.direction.dot(is.crossVectors(Mn,is));if(l<0)return null;const c=a*this.direction.dot(nr.cross(Mn));if(c<0||l+c>o)return null;const d=-a*Mn.dot(ir);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,o,a,l,c,d,h,f,p,g,v,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,d,h,f,p,g,v,m)}set(t,e,n,i,r,o,a,l,c,d,h,f,p,g,v,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/si.setFromMatrixColumn(t,0).length(),r=1/si.setFromMatrixColumn(t,1).length(),o=1/si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*d,p=l*h,g=c*d,v=c*h;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*d,p=l*h,g=c*d,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=v-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+v,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oh,t,ah)}lookAt(t,e,n){const i=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),bn.crossVectors(n,Be),bn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),bn.crossVectors(n,Be)),bn.normalize(),ss.crossVectors(Be,bn),i[0]=bn.x,i[4]=ss.x,i[8]=Be.x,i[1]=bn.y,i[5]=ss.y,i[9]=Be.y,i[2]=bn.z,i[6]=ss.z,i[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],y=n[3],S=n[7],x=n[11],P=n[15],A=i[0],R=i[4],L=i[8],T=i[12],b=i[1],D=i[5],z=i[9],O=i[13],X=i[2],q=i[6],V=i[10],Z=i[14],G=i[3],nt=i[7],st=i[11],_t=i[15];return r[0]=o*A+a*b+l*X+c*G,r[4]=o*R+a*D+l*q+c*nt,r[8]=o*L+a*z+l*V+c*st,r[12]=o*T+a*O+l*Z+c*_t,r[1]=d*A+h*b+f*X+p*G,r[5]=d*R+h*D+f*q+p*nt,r[9]=d*L+h*z+f*V+p*st,r[13]=d*T+h*O+f*Z+p*_t,r[2]=g*A+v*b+m*X+u*G,r[6]=g*R+v*D+m*q+u*nt,r[10]=g*L+v*z+m*V+u*st,r[14]=g*T+v*O+m*Z+u*_t,r[3]=y*A+S*b+x*X+P*G,r[7]=y*R+S*D+x*q+P*nt,r[11]=y*L+S*z+x*V+P*st,r[15]=y*T+S*O+x*Z+P*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+v*(+e*l*p-e*c*f+r*o*f-i*o*p+i*c*d-r*l*d)+m*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*d-n*c*d)+u*(-i*a*d-e*l*h+e*a*f+i*o*h-n*o*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],u=t[15],y=h*m*c-v*f*c+v*l*p-a*m*p-h*l*u+a*f*u,S=g*f*c-d*m*c-g*l*p+o*m*p+d*l*u-o*f*u,x=d*v*c-g*h*c+g*a*p-o*v*p-d*a*u+o*h*u,P=g*h*l-d*v*l-g*a*f+o*v*f+d*a*m-o*h*m,A=e*y+n*S+i*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(v*f*r-h*m*r-v*i*p+n*m*p+h*i*u-n*f*u)*R,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*u+n*l*u)*R,t[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*R,t[4]=S*R,t[5]=(d*m*r-g*f*r+g*i*p-e*m*p-d*i*u+e*f*u)*R,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*u-e*l*u)*R,t[7]=(o*f*r-d*l*r+d*i*c-e*f*c-o*i*p+e*l*p)*R,t[8]=x*R,t[9]=(g*h*r-d*v*r-g*n*p+e*v*p+d*n*u-e*h*u)*R,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*u+e*a*u)*R,t[11]=(d*a*r-o*h*r-d*n*c+e*h*c+o*n*p-e*a*p)*R,t[12]=P*R,t[13]=(d*v*i-g*h*i+g*n*f-e*v*f-d*n*m+e*h*m)*R,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*R,t[15]=(o*h*i-d*a*i+d*n*l-e*h*l-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,f=r*c,p=r*d,g=r*h,v=o*d,m=o*h,u=a*h,y=l*c,S=l*d,x=l*h,P=n.x,A=n.y,R=n.z;return i[0]=(1-(v+u))*P,i[1]=(p+x)*P,i[2]=(g-S)*P,i[3]=0,i[4]=(p-x)*A,i[5]=(1-(f+u))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(g+S)*R,i[9]=(m-y)*R,i[10]=(1-(f+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=si.set(i[0],i[1],i[2]).length();const o=si.set(i[4],i[5],i[6]).length(),a=si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const c=1/r,d=1/o,h=1/a;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=d,Je.elements[5]*=d,Je.elements[6]*=d,Je.elements[8]*=h,Je.elements[9]*=h,Je.elements[10]*=h,e.setFromRotationMatrix(Je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=gn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i);let p,g;if(a===gn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fs)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=gn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-r),f=(e+t)*c,p=(n+i)*d;let g,v;if(a===gn)g=(o+r)*h,v=-2*h;else if(a===Fs)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const si=new _,Je=new ie,oh=new _(0,0,0),ah=new _(1,1,1),bn=new _,ss=new _,Be=new _,Qo=new ie,ta=new en;class me{constructor(t=0,e=0,n=0,i=me.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ta.setFromEuler(this),this.setFromQuaternion(ta,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}me.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lh=0;const ea=new _,ri=new en,cn=new ie,rs=new _,Ii=new _,ch=new _,hh=new en,na=new _(1,0,0),ia=new _(0,1,0),sa=new _(0,0,1),ra={type:"added"},dh={type:"removed"},oi={type:"childadded",child:null},sr={type:"childremoved",child:null};class xe extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new _,e=new me,n=new en,i=new _(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Nt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.multiply(ri),this}rotateOnWorldAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.premultiply(ri),this}rotateX(t){return this.rotateOnAxis(na,t)}rotateY(t){return this.rotateOnAxis(ia,t)}rotateZ(t){return this.rotateOnAxis(sa,t)}translateOnAxis(t,e){return ea.copy(t).applyQuaternion(this.quaternion),this.position.add(ea.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(na,t)}translateY(t){return this.translateOnAxis(ia,t)}translateZ(t){return this.translateOnAxis(sa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rs.copy(t):rs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Ii,rs,this.up):cn.lookAt(rs,Ii,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),ri.setFromRotationMatrix(cn),this.quaternion.premultiply(ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ra),oi.child=t,this.dispatchEvent(oi),oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dh),sr.child=t,this.dispatchEvent(sr),sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ra),oi.child=t,this.dispatchEvent(oi),oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,t,ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,hh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new _(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new _,hn=new _,rr=new _,dn=new _,ai=new _,li=new _,oa=new _,or=new _,ar=new _,lr=new _,cr=new oe,hr=new oe,dr=new oe;class Ze{constructor(t=new _,e=new _,n=new _){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ke.subVectors(t,e),i.cross(Ke);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ke.subVectors(i,e),hn.subVectors(n,e),rr.subVectors(t,e);const o=Ke.dot(Ke),a=Ke.dot(hn),l=Ke.dot(rr),c=hn.dot(hn),d=hn.dot(rr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(o,dn.y),l.addScaledVector(a,dn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return cr.setScalar(0),hr.setScalar(0),dr.setScalar(0),cr.fromBufferAttribute(t,e),hr.fromBufferAttribute(t,n),dr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cr,r.x),o.addScaledVector(hr,r.y),o.addScaledVector(dr,r.z),o}static isFrontFacing(t,e,n,i){return Ke.subVectors(n,e),hn.subVectors(t,e),Ke.cross(hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Ke.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ze.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ai.subVectors(i,n),li.subVectors(r,n),or.subVectors(t,n);const l=ai.dot(or),c=li.dot(or);if(l<=0&&c<=0)return e.copy(n);ar.subVectors(t,i);const d=ai.dot(ar),h=li.dot(ar);if(d>=0&&h<=d)return e.copy(i);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(ai,o);lr.subVectors(t,r);const p=ai.dot(lr),g=li.dot(lr);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(li,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return oa.subVectors(r,i),a=(h-d)/(h-d+(p-g)),e.copy(i).addScaledVector(oa,a);const u=1/(m+v+f);return o=v*u,a=f*u,e.copy(n).addScaledVector(ai,o).addScaledVector(li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},os={h:0,s:0,l:0};function ur(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=bo(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ur(o,r,t+1/3),this.g=ur(o,r,t),this.b=ur(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Yt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(zt(Ae.r*255,0,255))*65536+Math.round(zt(Ae.g*255,0,255))*256+Math.round(zt(Ae.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=ve){Yt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(os);const n=ki(wn.h,os.h,e),i=ki(wn.s,os.s,e),r=ki(wn.l,os.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Lt;Lt.NAMES=xl;let uh=0;class Kn extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=gi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rr,this.blendDst=Pr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rr&&(n.blendSrc=this.blendSrc),this.blendDst!==Pr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class we extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new me,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new _,as=new St;let fh=0;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix3(t),this.setXY(e,as.x,as.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class _l extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yl extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ph=0;const Xe=new ie,fr=new xe,ci=new _,ke=new $i,Ui=new $i,Me=new _;class ge extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ml(t)?yl:_l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return fr.lookAt(t),fr.updateMatrix(),this.applyMatrix4(fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ui.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(ke.min,Ui.min),ke.expandByPoint(Me),Me.addVectors(ke.max,Ui.max),ke.expandByPoint(Me)):(ke.expandByPoint(Ui.min),ke.expandByPoint(Ui.max))}ke.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Me.fromBufferAttribute(a,c),l&&(ci.fromBufferAttribute(t,c),Me.add(ci)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new _,l[L]=new _;const c=new _,d=new _,h=new _,f=new St,p=new St,g=new St,v=new _,m=new _;function u(L,T,b){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(D),a[L].add(v),a[T].add(v),a[b].add(v),l[L].add(m),l[T].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,T=y.length;L<T;++L){const b=y[L],D=b.start,z=b.count;for(let O=D,X=D+z;O<X;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new _,x=new _,P=new _,A=new _;function R(L){P.fromBufferAttribute(i,L),A.copy(P);const T=a[L];S.copy(T),S.sub(P.multiplyScalar(P.dot(T))).normalize(),x.crossVectors(A,T);const D=x.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,D)}for(let L=0,T=y.length;L<T;++L){const b=y[L],D=b.start,z=b.count;for(let O=D,X=D+z;O<X;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new _,r=new _,o=new _,a=new _,l=new _,c=new _,d=new _,h=new _;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new Fe(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const aa=new ie,On=new To,ls=new ji,la=new _,cs=new _,hs=new _,ds=new _,pr=new _,us=new _,ca=new _,fs=new _;class ft extends xe{constructor(t=new ge,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){us.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(pr.fromBufferAttribute(h,t),o?us.addScaledVector(pr,d):us.addScaledVector(pr.sub(e),d))}e.add(us)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(r),On.copy(t.ray).recast(t.near),!(ls.containsPoint(On.origin)===!1&&(On.intersectSphere(ls,la)===null||On.origin.distanceToSquared(la)>(t.far-t.near)**2))&&(aa.copy(r).invert(),On.copy(t.ray).applyMatrix4(aa),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,P=S;x<P;x+=3){const A=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);i=ps(this,u,t,n,c,d,h,A,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const y=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);i=ps(this,o,t,n,c,d,h,y,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,P=S;x<P;x+=3){const A=x,R=x+1,L=x+2;i=ps(this,u,t,n,c,d,h,A,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const y=m,S=m+1,x=m+2;i=ps(this,o,t,n,c,d,h,y,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function mh(s,t,e,n,i,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Pn,a),l===null)return null;fs.copy(a),fs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(fs);return c<e.near||c>e.far?null:{distance:c,point:fs.clone(),object:s}}function ps(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,cs),s.getVertexPosition(l,hs),s.getVertexPosition(c,ds);const d=mh(s,t,e,n,cs,hs,ds,ca);if(d){const h=new _;Ze.getBarycoord(ca,cs,hs,ds,h),i&&(d.uv=Ze.getInterpolatedAttribute(i,a,l,c,h,new St)),r&&(d.uv1=Ze.getInterpolatedAttribute(r,a,l,c,h,new St)),o&&(d.normal=Ze.getInterpolatedAttribute(o,a,l,c,h,new _),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new _,materialIndex:0};Ze.getNormal(cs,hs,ds,f.normal),d.face=f,d.barycoord=h}return d}class he extends ge{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(h,2));function g(v,m,u,y,S,x,P,A,R,L,T){const b=x/R,D=P/L,z=x/2,O=P/2,X=A/2,q=R+1,V=L+1;let Z=0,G=0;const nt=new _;for(let st=0;st<V;st++){const _t=st*D-O;for(let It=0;It<q;It++){const te=It*b-z;nt[v]=te*y,nt[m]=_t*S,nt[u]=X,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[u]=A>0?1:-1,d.push(nt.x,nt.y,nt.z),h.push(It/R),h.push(1-st/L),Z+=1}}for(let st=0;st<L;st++)for(let _t=0;_t<R;_t++){const It=f+_t+q*st,te=f+_t+q*(st+1),$=f+(_t+1)+q*(st+1),it=f+(_t+1)+q*st;l.push(It,te,it),l.push(te,$,it),G+=6}a.addGroup(p,G,T),p+=G,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ti(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Le(s){const t={};for(let e=0;e<s.length;e++){const n=Ti(s[e]);for(const i in n)t[i]=n[i]}return t}function gh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const vh={clone:Ti,merge:Le};var xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ml extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new _,ha=new St,da=new St;class qe extends Ml{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(Bi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,ha,da),e.subVectors(da,ha)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hi=-90,di=1;class yh extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qe(hi,di,t,e);i.layers=this.layers,this.add(i);const r=new qe(hi,di,t,e);r.layers=this.layers,this.add(r);const o=new qe(hi,di,t,e);o.layers=this.layers,this.add(o);const a=new qe(hi,di,t,e);a.layers=this.layers,this.add(a);const l=new qe(hi,di,t,e);l.layers=this.layers,this.add(l);const c=new qe(hi,di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bl extends Ne{constructor(t,e,n,i,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:yi,super(t,e,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sh extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new bl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new he(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Cn});r.uniforms.tEquirect.value=e;const o=new ft(i,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=sn),new yh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ie extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mh={type:"move"};class mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mh)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new pn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bh extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new me,this.environmentIntensity=1,this.environmentRotation=new me,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gr=new _,wh=new _,Th=new Nt;class Gn{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=gr.subVectors(n,e).cross(wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(gr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Th.getNormalMatrix(t),i=this.coplanarPoint(gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new ji,ms=new _;class Eo{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],f=i[7],p=i[8],g=i[9],v=i[10],m=i[11],u=i[12],y=i[13],S=i[14],x=i[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+o,f+d,m+g,x+y).normalize(),n[3].setComponents(l-o,f-d,m-g,x-y).normalize(),n[4].setComponents(l-a,f-h,m-v,x-S).normalize(),e===gn)n[5].setComponents(l+a,f+h,m+v,x+S).normalize();else if(e===Fs)n[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ms.x=i.normal.x>0?t.max.x:t.min.x,ms.y=i.normal.y>0?t.max.y:t.min.y,ms.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ms)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ao extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zs=new _,Bs=new _,ua=new ie,Ni=new To,gs=new ji,vr=new _,fa=new _;class wl extends xe{constructor(t=new ge,e=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zs.fromBufferAttribute(e,i-1),Bs.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zs.distanceTo(Bs);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(i),gs.radius+=r,t.ray.intersectsSphere(gs)===!1)return;ua.copy(i).invert(),Ni.copy(t.ray).applyMatrix4(ua);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const u=d.getX(v),y=d.getX(v+1),S=vs(this,t,Ni,l,u,y,v);S&&e.push(S)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(p),u=vs(this,t,Ni,l,v,m,g-1);u&&e.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const u=vs(this,t,Ni,l,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){const v=vs(this,t,Ni,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vs(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(zs.fromBufferAttribute(a,i),Bs.fromBufferAttribute(a,r),e.distanceSqToSegment(zs,Bs,vr,fa)>n)return;vr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(vr);if(!(c<t.near||c>t.far))return{distance:c,point:fa.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const pa=new _,ma=new _;class Eh extends wl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)pa.fromBufferAttribute(e,i),ma.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pa.distanceTo(ma);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Co extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ga=new ie,po=new To,xs=new ji,_s=new _;class Tl extends xe{constructor(t=new ge,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(i),xs.radius+=r,t.ray.intersectsSphere(xs)===!1)return;ga.copy(i).invert(),po.copy(t.ray).applyMatrix4(ga);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);_s.fromBufferAttribute(h,m),va(_s,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,v=p;g<v;g++)_s.fromBufferAttribute(h,g),va(_s,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function va(s,t,e,n,i,r,o){const a=po.distanceSqToPoint(s);if(a<e){const l=new _;po.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class rn extends Ne{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class El extends Ne{constructor(t,e,n,i,r,o,a,l,c,d=vi){if(d!==vi&&d!==bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===vi&&(n=jn),n===void 0&&d===bi&&(n=Mi),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],f=n[i+1]-d,p=(o-d)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new St:new _);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new _,i=[],r=[],o=[],a=new _,l=new ie;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(zt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(zt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Al extends _n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ah extends Al{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,p*=d,i(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const ys=new _,xr=new Ro,_r=new Ro,yr=new Ro;class Po extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new _){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(ys.subVectors(i[0],i[1]).add(i[0]),c=ys);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(ys.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=ys),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xr.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,v,m),_r.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,v,m),yr.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(xr.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),_r.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),yr.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(xr.calc(l),_r.calc(l),yr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new _().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xa(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ch(s,t){const e=1-s;return e*e*t}function Rh(s,t){return 2*(1-s)*s*t}function Ph(s,t){return s*s*t}function Hi(s,t,e,n){return Ch(s,t)+Rh(s,e)+Ph(s,n)}function Lh(s,t){const e=1-s;return e*e*e*t}function Dh(s,t){const e=1-s;return 3*e*e*s*t}function Ih(s,t){return 3*(1-s)*s*s*t}function Uh(s,t){return s*s*s*t}function Gi(s,t,e,n,i){return Lh(s,t)+Dh(s,e)+Ih(s,n)+Uh(s,i)}class Nh extends _n{constructor(t=new St,e=new St,n=new St,i=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new St){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gi(t,i.x,r.x,o.x,a.x),Gi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fh extends _n{constructor(t=new _,e=new _,n=new _,i=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gi(t,i.x,r.x,o.x,a.x),Gi(t,i.y,r.y,o.y,a.y),Gi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oh extends _n{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zh extends _n{constructor(t=new _,e=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new _){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends _n{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Hi(t,i.x,r.x,o.x),Hi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends _n{constructor(t=new _,e=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Hi(t,i.x,r.x,o.x),Hi(t,i.y,r.y,o.y),Hi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(xa(a,l.x,c.x,d.x,h.x),xa(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new St().fromArray(i))}return this}}var Hh=Object.freeze({__proto__:null,ArcCurve:Ah,CatmullRomCurve3:Po,CubicBezierCurve:Nh,CubicBezierCurve3:Fh,EllipseCurve:Al,LineCurve:Oh,LineCurve3:zh,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Cl,SplineCurve:kh});class qi extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new _,d=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const p=n+h/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends ge{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const v=[],m=n/2;let u=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function y(){const x=new _,P=new _;let A=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const T=[],b=L/r,D=b*(e-t)+t;for(let z=0;z<=i;z++){const O=z/i,X=O*l+a,q=Math.sin(X),V=Math.cos(X);P.x=D*q,P.y=-b*n+m,P.z=D*V,h.push(P.x,P.y,P.z),x.set(q,R,V).normalize(),f.push(x.x,x.y,x.z),p.push(O,1-b),T.push(g++)}v.push(T)}for(let L=0;L<i;L++)for(let T=0;T<r;T++){const b=v[T][L],D=v[T+1][L],z=v[T+1][L+1],O=v[T][L+1];(t>0||T!==0)&&(d.push(b,D,O),A+=3),(e>0||T!==r-1)&&(d.push(D,z,O),A+=3)}c.addGroup(u,A,0),u+=A}function S(x){const P=g,A=new St,R=new _;let L=0;const T=x===!0?t:e,b=x===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=i;z++){const X=z/i*l+a,q=Math.cos(X),V=Math.sin(X);R.x=T*V,R.y=m*b,R.z=T*q,h.push(R.x,R.y,R.z),f.push(0,b,0),A.x=q*.5+.5,A.y=V*.5*b+.5,p.push(A.x,A.y),g++}for(let z=0;z<i;z++){const O=P+z,X=D+z;x===!0?d.push(X,X+1,O):d.push(X+1,X,O),L+=3}c.addGroup(u,L,x===!0?1:2),u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends De{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ws extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),d(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new _,x=new _,P=new _;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],x),p(e[A+2],P),l(S,x,P,y)}function l(y,S,x,P){const A=P+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const T=y.clone().lerp(x,L/A),b=S.clone().lerp(x,L/A),D=A-L;for(let z=0;z<=D;z++)z===0&&L===A?R[L][z]=T:R[L][z]=T.clone().lerp(b,z/D)}for(let L=0;L<A;L++)for(let T=0;T<2*(A-L)-1;T++){const b=Math.floor(T/2);T%2===0?(f(R[L][b+1]),f(R[L+1][b]),f(R[L][b])):(f(R[L][b+1]),f(R[L+1][b+1]),f(R[L+1][b]))}}function c(y){const S=new _;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(y),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function d(){const y=new _;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const x=m(y)/2/Math.PI+.5,P=u(y)/Math.PI+.5;o.push(x,1-P)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const S=o[y+0],x=o[y+2],P=o[y+4],A=Math.max(S,x,P),R=Math.min(S,x,P);A>.9&&R<.1&&(S<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,S){const x=y*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const y=new _,S=new _,x=new _,P=new _,A=new St,R=new St,L=new St;for(let T=0,b=0;T<r.length;T+=9,b+=6){y.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),P.copy(y).add(S).add(x).divideScalar(3);const D=m(P);v(A,b+0,y,D),v(R,b+2,S,D),v(L,b+4,x,D)}}function v(y,S,x,P){P<0&&y.x===1&&(o[S]=y.x-1),x.x===0&&x.z===0&&(o[S]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.vertices,t.indices,t.radius,t.details)}}class ks extends Ws{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ks(t.radius,t.detail)}}class Lo extends Ws{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class Ei extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let u=0;u<d;u++){const y=u*f-o;for(let S=0;S<c;S++){const x=S*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(S/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){const S=y+c*u,x=y+c*(u+1),P=y+1+c*(u+1),A=y+1+c*u;p.push(S,x,A),p.push(x,P,A)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Do extends ge{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],d=[];let h=t;const f=(e-t)/i,p=new _,g=new St;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const u=r+m/n*o;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let u=0;u<n;u++){const y=u+m,S=y,x=y+n+1,P=y+n+2,A=y+1;a.push(S,x,A),a.push(x,P,A)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Dn extends ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new _,f=new _,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){const y=[],S=u/n;let x=0;u===0&&o===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;h.x=-t*Math.cos(i+A*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(i+A*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-S),y.push(c++)}d.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){const S=d[u][y+1],x=d[u][y],P=d[u+1][y],A=d[u+1][y+1];(u!==0||o>0)&&p.push(S,x,A),(u!==n-1||l<Math.PI)&&p.push(x,P,A)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hs extends ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new _,h=new _,f=new _;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,u=(i+1)*(p-1)+g,y=(i+1)*p+g;o.push(v,m,y),o.push(m,u,y)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xs extends ge{constructor(t=new Cl(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new _,l=new _,c=new St;let d=new _;const h=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),u()}function m(S){d=t.getPointAt(S/e,d);const x=o.normals[S],P=o.binormals[S];for(let A=0;A<=i;A++){const R=A/i*Math.PI*2,L=Math.sin(R),T=-Math.cos(R);l.x=T*x.x+L*P.x,l.y=T*x.y+L*P.y,l.z=T*x.z+L*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=e;S++)for(let x=1;x<=i;x++){const P=(i+1)*(S-1)+(x-1),A=(i+1)*S+(x-1),R=(i+1)*S+x,L=(i+1)*(S-1)+x;g.push(P,A,L),g.push(A,R,L)}}function y(){for(let S=0;S<=e;S++)for(let x=0;x<=i;x++)c.x=S/e,c.y=x/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xs(new Hh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bt extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new me,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gh extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vh extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Rl extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wh extends Rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sr=new ie,_a=new _,ya=new _;class Xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_a.setFromMatrixPosition(t.matrixWorld),e.position.copy(_a),ya.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ya),e.updateMatrixWorld(),Sr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pl extends Ml{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qh extends Xh{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $h extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Sa(s,t,e,n){const i=jh(n);switch(e){case ol:return s*t;case ll:return s*t;case cl:return s*t*2;case hl:return s*t/i.components*i.byteLength;case yo:return s*t/i.components*i.byteLength;case dl:return s*t*2/i.components*i.byteLength;case So:return s*t*2/i.components*i.byteLength;case al:return s*t*3/i.components*i.byteLength;case Qe:return s*t*4/i.components*i.byteLength;case Mo:return s*t*4/i.components*i.byteLength;case Rs:case Ps:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ds:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gr:case Wr:return Math.max(s,16)*Math.max(t,8)/4;case Hr:case Vr:return Math.max(s,8)*Math.max(t,8)/2;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Is:case lo:case co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ul:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*8;case uo:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jh(s){switch(s){case xn:case il:return{byteLength:1,components:1};case Wi:case sl:case Yi:return{byteLength:2,components:1};case xo:case _o:return{byteLength:2,components:4};case jn:case vo:case mn:return{byteLength:4,components:1};case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ll(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jh(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zh=`#ifdef USE_ALPHAHASH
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
#endif`,Qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rd=`#ifdef USE_BATCHING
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
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,Sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,jd=`struct PhysicalMaterial {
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
}`,Jd=`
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ru=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ou=`#if defined( USE_POINTS_UV )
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
#endif`,au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,du=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uu=`#ifdef USE_MORPHTARGETS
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
#endif`,fu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_u=`#ifdef USE_NORMALMAP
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
#endif`,yu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Au=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ru=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nu=`float getShadowMask() {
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
}`,Fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ou=`#ifdef USE_SKINNING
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
#endif`,zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wu=`#ifdef USE_TRANSMISSION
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
#endif`,Xu=`#ifdef USE_TRANSMISSION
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
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ju=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ju=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ku=`uniform sampler2D t2D;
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
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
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
}`,sf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rf=`#define DISTANCE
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
}`,of=`#define DISTANCE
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`uniform float scale;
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
}`,hf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,uf=`uniform vec3 diffuse;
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define LAMBERT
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
}`,mf=`#define MATCAP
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
}`,gf=`#define MATCAP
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
}`,vf=`#define NORMAL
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
}`,xf=`#define NORMAL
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
}`,_f=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,Sf=`#define STANDARD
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
}`,Mf=`#define STANDARD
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
}`,bf=`#define TOON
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
}`,wf=`#define TOON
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
}`,Tf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Cf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Kh,alphahash_pars_fragment:Zh,alphamap_fragment:Qh,alphamap_pars_fragment:td,alphatest_fragment:ed,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:rd,batching_vertex:od,begin_vertex:ad,beginnormal_vertex:ld,bsdfs:cd,iridescence_fragment:hd,bumpmap_pars_fragment:dd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:fd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:vd,color_pars_vertex:xd,color_vertex:_d,common:yd,cube_uv_reflection_fragment:Sd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:wd,emissivemap_fragment:Td,emissivemap_pars_fragment:Ed,colorspace_fragment:Ad,colorspace_pars_fragment:Cd,envmap_fragment:Rd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Vd,envmap_vertex:Id,fog_vertex:Ud,fog_pars_vertex:Nd,fog_fragment:Fd,fog_pars_fragment:Od,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Bd,lights_lambert_fragment:kd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Gd,lights_toon_fragment:Wd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Yd,lights_physical_fragment:$d,lights_physical_pars_fragment:jd,lights_fragment_begin:Jd,lights_fragment_maps:Kd,lights_fragment_end:Zd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:tu,logdepthbuf_pars_vertex:eu,logdepthbuf_vertex:nu,map_fragment:iu,map_pars_fragment:su,map_particle_fragment:ru,map_particle_pars_fragment:ou,metalnessmap_fragment:au,metalnessmap_pars_fragment:lu,morphinstance_vertex:cu,morphcolor_vertex:hu,morphnormal_vertex:du,morphtarget_pars_vertex:uu,morphtarget_vertex:fu,normal_fragment_begin:pu,normal_fragment_maps:mu,normal_pars_fragment:gu,normal_pars_vertex:vu,normal_vertex:xu,normalmap_pars_fragment:_u,clearcoat_normal_fragment_begin:yu,clearcoat_normal_fragment_maps:Su,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:bu,opaque_fragment:wu,packing:Tu,premultiplied_alpha_fragment:Eu,project_vertex:Au,dithering_fragment:Cu,dithering_pars_fragment:Ru,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Lu,shadowmap_pars_fragment:Du,shadowmap_pars_vertex:Iu,shadowmap_vertex:Uu,shadowmask_pars_fragment:Nu,skinbase_vertex:Fu,skinning_pars_vertex:Ou,skinning_vertex:zu,skinnormal_vertex:Bu,specularmap_fragment:ku,specularmap_pars_fragment:Hu,tonemapping_fragment:Gu,tonemapping_pars_fragment:Vu,transmission_fragment:Wu,transmission_pars_fragment:Xu,uv_pars_fragment:qu,uv_pars_vertex:Yu,uv_vertex:$u,worldpos_vertex:ju,background_vert:Ju,background_frag:Ku,backgroundCube_vert:Zu,backgroundCube_frag:Qu,cube_vert:tf,cube_frag:ef,depth_vert:nf,depth_frag:sf,distanceRGBA_vert:rf,distanceRGBA_frag:of,equirect_vert:af,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:hf,meshbasic_vert:df,meshbasic_frag:uf,meshlambert_vert:ff,meshlambert_frag:pf,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:vf,meshnormal_frag:xf,meshphong_vert:_f,meshphong_frag:yf,meshphysical_vert:Sf,meshphysical_frag:Mf,meshtoon_vert:bf,meshtoon_frag:wf,points_vert:Tf,points_frag:Ef,shadow_vert:Af,shadow_frag:Cf,sprite_vert:Rf,sprite_frag:Pf},rt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},nn={basic:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Le([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Le([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Le([rt.points,rt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Le([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Le([rt.common,rt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Le([rt.sprite,rt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Le([rt.common,rt.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Le([rt.lights,rt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};nn.physical={uniforms:Le([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Ss={r:0,b:0,g:0},Bn=new me,Lf=new ie;function Df(s,t,e,n,i,r,o){const a=new Lt(0);let l=r===!0?0:1,c,d,h=null,f=0,p=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const P=g(S);P===null?u(a,l):P&&P.isColor&&(u(P,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===Vs)?(d===void 0&&(d=new ft(new he(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ti(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Bn.copy(x.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lf.makeRotationFromEuler(Bn)),d.material.toneMapped=Yt.getTransfer(P.colorSpace)!==Qt,(h!==P||f!==P.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new ft(new Ei(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ti(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(P.colorSpace)!==Qt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function u(S,x){S.getRGB(Ss,Sl(s)),n.buffers.color.setClear(Ss.r,Ss.g,Ss.b,x,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,u(a,l)},render:v,addToRenderList:m,dispose:y}}function If(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,D,z,O,X){let q=!1;const V=h(O,z,D);r!==V&&(r=V,c(r.object)),q=p(b,O,z,X),q&&g(b,O,z,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(b,D,z,O),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function d(b){return s.deleteVertexArray(b)}function h(b,D,z){const O=z.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let q=X[D.id];q===void 0&&(q={},X[D.id]=q);let V=q[O];return V===void 0&&(V=f(l()),q[O]=V),V}function f(b){const D=[],z=[],O=[];for(let X=0;X<e;X++)D[X]=0,z[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,D,z,O){const X=r.attributes,q=D.attributes;let V=0;const Z=z.getAttributes();for(const G in Z)if(Z[G].location>=0){const st=X[G];let _t=q[G];if(_t===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),st===void 0||st.attribute!==_t||_t&&st.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(b,D,z,O){const X={},q=D.attributes;let V=0;const Z=z.getAttributes();for(const G in Z)if(Z[G].location>=0){let st=q[G];st===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));const _t={};_t.attribute=st,st&&st.data&&(_t.data=st.data),X[G]=_t,V++}r.attributes=X,r.attributesNum=V,r.index=O}function v(){const b=r.newAttributes;for(let D=0,z=b.length;D<z;D++)b[D]=0}function m(b){u(b,0)}function u(b,D){const z=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;z[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),X[b]!==D&&(s.vertexAttribDivisor(b,D),X[b]=D)}function y(){const b=r.newAttributes,D=r.enabledAttributes;for(let z=0,O=D.length;z<O;z++)D[z]!==b[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function S(b,D,z,O,X,q,V){V===!0?s.vertexAttribIPointer(b,D,z,X,q):s.vertexAttribPointer(b,D,z,O,X,q)}function x(b,D,z,O){v();const X=O.attributes,q=z.getAttributes(),V=D.defaultAttributeValues;for(const Z in q){const G=q[Z];if(G.location>=0){let nt=X[Z];if(nt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){const st=nt.normalized,_t=nt.itemSize,It=t.get(nt);if(It===void 0)continue;const te=It.buffer,$=It.type,it=It.bytesPerElement,xt=$===s.INT||$===s.UNSIGNED_INT||nt.gpuType===vo;if(nt.isInterleavedBufferAttribute){const lt=nt.data,Et=lt.stride,$t=nt.offset;if(lt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<G.locationSize;Ct++)u(G.location+Ct,lt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ct=0;Ct<G.locationSize;Ct++)S(G.location+Ct,_t/G.locationSize,$,st,Et*it,($t+_t/G.locationSize*Ct)*it,xt)}else{if(nt.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)u(G.location+lt,nt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let lt=0;lt<G.locationSize;lt++)S(G.location+lt,_t/G.locationSize,$,st,_t*it,_t/G.locationSize*lt*it,xt)}}else if(V!==void 0){const st=V[Z];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(G.location,st);break;case 3:s.vertexAttrib3fv(G.location,st);break;case 4:s.vertexAttrib4fv(G.location,st);break;default:s.vertexAttrib1fv(G.location,st)}}}}y()}function P(){L();for(const b in n){const D=n[b];for(const z in D){const O=D[z];for(const X in O)d(O[X].object),delete O[X];delete D[z]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const z in D){const O=D[z];for(const X in O)d(O[X].object),delete O[X];delete D[z]}delete n[b.id]}function R(b){for(const D in n){const z=n[D];if(z[b.id]===void 0)continue;const O=z[b.id];for(const X in O)d(O[X].object),delete O[X];delete z[b.id]}}function L(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Uf(s,t,e){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function l(c,d,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Qe&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mn&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function Ff(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Gn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,u=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{const y=r?0:n,S=y*4;let x=u.clippingState||null;l.value=x,x=d(g,f,S,p);for(let P=0;P!==S;++P)x[P]=e[P];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const u=p+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,x=p;S!==v;++S,x+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Of(s){let t=new WeakMap;function e(o,a){return a===zr?o.mapping=yi:a===Br&&(o.mapping=Si),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===zr||a===Br)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Sh(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const mi=4,Ma=[.125,.215,.35,.446,.526,.582],qn=20,Mr=new Pl,ba=new Lt;let br=null,wr=0,Tr=0,Er=!1;const Vn=(1+Math.sqrt(5))/2,ui=1/Vn,wa=[new _(-Vn,ui,0),new _(Vn,ui,0),new _(-ui,0,Vn),new _(ui,0,Vn),new _(0,Vn,-ui),new _(0,Vn,ui),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],zf=new _;class Ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=zf}=r;br=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ca(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Aa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(br,wr,Tr),this._renderer.xr.enabled=Er,t.scissorTest=!1,Ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yi||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),br=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Yi,format:Qe,colorSpace:wi,depthBuffer:!1},i=Ea(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ea(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bf(r)),this._blurMaterial=kf(r,t,e)}return i}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Mr)}_sceneToCubeUV(t,e,n,i,r){const l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(ba),h.toneMapping=Rn,h.autoClear=!1;const g=new we({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),v=new ft(new he,g);let m=!1;const u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,m=!0):(g.color.copy(ba),m=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[y],r.y,r.z)):S===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[y]));const x=this._cubeSize;Ms(i,S*x,y>2?x:0,x,x),h.setRenderTarget(i),m&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===yi||t.mapping===Si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ca()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Aa());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ms(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wa[(i-r-1)%wa.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new ft(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qn-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):qn;m>qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qn}`);const u=[];let y=0;for(let R=0;R<qn;++R){const L=R/v,T=Math.exp(-L*L/2);u.push(T),R===0?y+=T:R<m&&(y+=2*T)}for(let R=0;R<u.length;R++)u[R]=u[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[i],P=3*x*(i>S-mi?i-S+mi:0),A=4*(this._cubeSize-x);Ms(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(h,Mr)}}function Bf(s){const t=[],e=[],n=[];let i=s;const r=s-mi+1+Ma.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-mi?l=Ma[o-s+mi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,v=3,m=2,u=1,y=new Float32Array(v*g*p),S=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,L=A>2?0:-1,T=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(T,v*g*A),S.set(f,m*g*A);const b=[A,A,A,A,A,A];x.set(b,u*g*A)}const P=new ge;P.setAttribute("position",new Fe(y,v)),P.setAttribute("uv",new Fe(S,m)),P.setAttribute("faceIndex",new Fe(x,u)),t.push(P),i>mi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ea(s,t,e){const n=new Jn(s,t,e);return n.texture.mapping=Vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ms(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function kf(s,t,e){const n=new Float32Array(qn),i=new _(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Io(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Aa(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Io(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ca(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Io(){return`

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
	`}function Hf(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===zr||l===Br,d=l===yi||l===Si;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ta(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new Ta(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vf(s,t,e,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let S=0,x=y.length;S<x;S+=3){const P=y[S+0],A=y[S+1],R=y[S+2];f.push(P,A,A,R,R,P)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,x=y.length/3-1;S<x;S+=3){const P=S+0,A=S+1,R=S+2;f.push(P,A,A,R,R,P)}}else return;const m=new(ml(f)?yl:_l)(f,1);m.version=v;const u=r.get(h);u&&t.remove(u),r.set(h,m)}function d(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Wf(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function h(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*v[y];e.update(u,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Xf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qf(s,t,e){const n=new WeakMap,i=new oe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=a.attributes.position.count*x,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*A*4*h),L=new gl(R,P,A,h);L.type=mn,L.needsUpdate=!0;const T=x*4;for(let D=0;D<h;D++){const z=u[D],O=y[D],X=S[D],q=P*A*4*D;for(let V=0;V<z.count;V++){const Z=V*T;g===!0&&(i.fromBufferAttribute(z,V),R[q+Z+0]=i.x,R[q+Z+1]=i.y,R[q+Z+2]=i.z,R[q+Z+3]=0),v===!0&&(i.fromBufferAttribute(O,V),R[q+Z+4]=i.x,R[q+Z+5]=i.y,R[q+Z+6]=i.z,R[q+Z+7]=0),m===!0&&(i.fromBufferAttribute(X,V),R[q+Z+8]=i.x,R[q+Z+9]=i.y,R[q+Z+10]=i.z,R[q+Z+11]=X.itemSize===4?i.w:1)}}f={count:h,texture:L,size:new St(P,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Yf(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Dl=new Ne,Ra=new El(1,1),Il=new gl,Ul=new sh,Nl=new bl,Pa=[],La=[],Da=new Float32Array(16),Ia=new Float32Array(9),Ua=new Float32Array(4);function Ri(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Pa[i];if(r===void 0&&(r=new Float32Array(i),Pa[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qs(s,t){let e=La[t];e===void 0&&(e=new Int32Array(t),La[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $f(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function Jf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function Kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function Zf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Ua.set(n),s.uniformMatrix2fv(this.addr,!1,Ua),Se(e,n)}}function Qf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Ia.set(n),s.uniformMatrix3fv(this.addr,!1,Ia),Se(e,n)}}function tp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Da.set(n),s.uniformMatrix4fv(this.addr,!1,Da),Se(e,n)}}function ep(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function rp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ra.compareFunction=pl,r=Ra):r=Dl,e.setTexture2D(t||r,i)}function hp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ul,i)}function dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Nl,i)}function up(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Il,i)}function fp(s){switch(s){case 5126:return $f;case 35664:return jf;case 35665:return Jf;case 35666:return Kf;case 35674:return Zf;case 35675:return Qf;case 35676:return tp;case 5124:case 35670:return ep;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return op;case 36295:return ap;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return up}}function pp(s,t){s.uniform1fv(this.addr,t)}function mp(s,t){const e=Ri(t,this.size,2);s.uniform2fv(this.addr,e)}function gp(s,t){const e=Ri(t,this.size,3);s.uniform3fv(this.addr,e)}function vp(s,t){const e=Ri(t,this.size,4);s.uniform4fv(this.addr,e)}function xp(s,t){const e=Ri(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _p(s,t){const e=Ri(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yp(s,t){const e=Ri(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sp(s,t){s.uniform1iv(this.addr,t)}function Mp(s,t){s.uniform2iv(this.addr,t)}function bp(s,t){s.uniform3iv(this.addr,t)}function wp(s,t){s.uniform4iv(this.addr,t)}function Tp(s,t){s.uniform1uiv(this.addr,t)}function Ep(s,t){s.uniform2uiv(this.addr,t)}function Ap(s,t){s.uniform3uiv(this.addr,t)}function Cp(s,t){s.uniform4uiv(this.addr,t)}function Rp(s,t,e){const n=this.cache,i=t.length,r=qs(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Dl,r[o])}function Pp(s,t,e){const n=this.cache,i=t.length,r=qs(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ul,r[o])}function Lp(s,t,e){const n=this.cache,i=t.length,r=qs(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Nl,r[o])}function Dp(s,t,e){const n=this.cache,i=t.length,r=qs(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Il,r[o])}function Ip(s){switch(s){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return vp;case 35674:return xp;case 35675:return _p;case 35676:return yp;case 5124:case 35670:return Sp;case 35667:case 35671:return Mp;case 35668:case 35672:return bp;case 35669:case 35673:return wp;case 5125:return Tp;case 36294:return Ep;case 36295:return Ap;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Dp}}class Up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fp(e.type)}}class Np{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ip(e.type)}}class Fp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ar=/(\w+)(\])?(\[|\.)?/g;function Na(s,t){s.seq.push(t),s.map[t.id]=t}function Op(s,t,e){const n=s.name,i=n.length;for(Ar.lastIndex=0;;){const r=Ar.exec(n),o=Ar.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Na(e,c===void 0?new Up(a,s,t):new Np(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Fp(a),Na(e,h)),e=h}}}class Us{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Op(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Fa(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const zp=37297;let Bp=0;function kp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Oa=new Nt;function Hp(s){Yt._getMatrix(Oa,Yt.workingColorSpace,s);const t=`mat3( ${Oa.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Ns:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function za(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+kp(s.getShaderSource(t),o)}else return i}function Gp(s,t){const e=Hp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vp(s,t){let e;switch(t){case gc:e="Linear";break;case vc:e="Reinhard";break;case xc:e="Cineon";break;case el:e="ACESFilmic";break;case yc:e="AgX";break;case Sc:e="Neutral";break;case _c:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bs=new _;function Wp(){Yt.getLuminanceCoefficients(bs);const s=bs.x.toFixed(4),t=bs.y.toFixed(4),e=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zi).join(`
`)}function qp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function zi(s){return s!==""}function Ba(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ka(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $p=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(s){return s.replace($p,Jp)}const jp=new Map;function Jp(s,t){let e=Ot[t];if(e===void 0){const n=jp.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mo(e)}const Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ha(s){return s.replace(Kp,Zp)}function Zp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ga(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Za?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function tm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case yi:case Si:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function em(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Si:t="ENVMAP_MODE_REFRACTION";break}return t}function nm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tl:t="ENVMAP_BLENDING_MULTIPLY";break;case pc:t="ENVMAP_BLENDING_MIX";break;case mc:t="ENVMAP_BLENDING_ADD";break}return t}function im(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Qp(e),c=tm(e),d=em(e),h=nm(e),f=im(e),p=Xp(e),g=qp(r),v=i.createProgram();let m,u,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),u.length>0&&(u+=`
`)):(m=[Ga(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),u=[Ga(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Gp("linearToOutputTexel",e.outputColorSpace),Wp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zi).join(`
`)),o=mo(o),o=Ba(o,e),o=ka(o,e),a=mo(a),a=Ba(a,e),a=ka(a,e),o=Ha(o),a=Ha(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=y+m+o,x=y+u+a,P=Fa(i,i.VERTEX_SHADER,S),A=Fa(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(D){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),X=i.getShaderInfoLog(A).trim();let q=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,A);else{const Z=za(i,P,"vertex"),G=za(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+Z+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||X==="")&&(V=!1);V&&(D.diagnostics={runnable:q,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:u}})}i.deleteShader(P),i.deleteShader(A),L=new Us(i,v),T=Yp(i,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,zp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let rm=0;class om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new am(t),e.set(t,n)),n}}class am{constructor(t){this.id=rm++,this.code=t,this.usedTimes=0}}function lm(s,t,e,n,i,r,o){const a=new vl,l=new om,c=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,D,z,O){const X=z.fog,q=O.geometry,V=T.isMeshStandardMaterial?z.environment:null,Z=(T.isMeshStandardMaterial?e:t).get(T.envMap||V),G=Z&&Z.mapping===Vs?Z.image.height:null,nt=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=st!==void 0?st.length:0;let It=0;q.morphAttributes.position!==void 0&&(It=1),q.morphAttributes.normal!==void 0&&(It=2),q.morphAttributes.color!==void 0&&(It=3);let te,$,it,xt;if(nt){const Zt=nn[nt];te=Zt.vertexShader,$=Zt.fragmentShader}else te=T.vertexShader,$=T.fragmentShader,l.update(T),it=l.getVertexShaderID(T),xt=l.getFragmentShaderID(T);const lt=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),$t=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,de=!!T.map,ae=!!T.matcap,kt=!!Z,I=!!T.aoMap,Ge=!!T.lightMap,Ht=!!T.bumpMap,Gt=!!T.normalMap,bt=!!T.displacementMap,ne=!!T.emissiveMap,Mt=!!T.metalnessMap,E=!!T.roughnessMap,M=T.anisotropy>0,B=T.clearcoat>0,J=T.dispersion>0,Q=T.iridescence>0,Y=T.sheen>0,yt=T.transmission>0,ct=M&&!!T.anisotropyMap,pt=B&&!!T.clearcoatMap,Wt=B&&!!T.clearcoatNormalMap,et=B&&!!T.clearcoatRoughnessMap,mt=Q&&!!T.iridescenceMap,At=Q&&!!T.iridescenceThicknessMap,Rt=Y&&!!T.sheenColorMap,gt=Y&&!!T.sheenRoughnessMap,Vt=!!T.specularMap,Ft=!!T.specularColorMap,ee=!!T.specularIntensityMap,U=yt&&!!T.transmissionMap,ot=yt&&!!T.thicknessMap,W=!!T.gradientMap,K=!!T.alphaMap,dt=T.alphaTest>0,ht=!!T.alphaHash,Ut=!!T.extensions;let le=Rn;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(le=s.toneMapping);const Te={shaderID:nt,shaderType:T.type,shaderName:T.name,vertexShader:te,fragmentShader:$,defines:T.defines,customVertexShaderID:it,customFragmentShaderID:xt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:$t,instancingColor:$t&&O.instanceColor!==null,instancingMorph:$t&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:wi,alphaToCoverage:!!T.alphaToCoverage,map:de,matcap:ae,envMap:kt,envMapMode:kt&&Z.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ge,bumpMap:Ht,normalMap:Gt,displacementMap:f&&bt,emissiveMap:ne,normalMapObjectSpace:Gt&&T.normalMapType===Tc,normalMapTangentSpace:Gt&&T.normalMapType===fl,metalnessMap:Mt,roughnessMap:E,anisotropy:M,anisotropyMap:ct,clearcoat:B,clearcoatMap:pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:et,dispersion:J,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:gt,specularMap:Vt,specularColorMap:Ft,specularIntensityMap:ee,transmission:yt,transmissionMap:U,thicknessMap:ot,gradientMap:W,opaque:T.transparent===!1&&T.blending===gi&&T.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:ht,combine:T.combine,mapUv:de&&v(T.map.channel),aoMapUv:I&&v(T.aoMap.channel),lightMapUv:Ge&&v(T.lightMap.channel),bumpMapUv:Ht&&v(T.bumpMap.channel),normalMapUv:Gt&&v(T.normalMap.channel),displacementMapUv:bt&&v(T.displacementMap.channel),emissiveMapUv:ne&&v(T.emissiveMap.channel),metalnessMapUv:Mt&&v(T.metalnessMap.channel),roughnessMapUv:E&&v(T.roughnessMap.channel),anisotropyMapUv:ct&&v(T.anisotropyMap.channel),clearcoatMapUv:pt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(T.sheenRoughnessMap.channel),specularMapUv:Vt&&v(T.specularMap.channel),specularColorMapUv:Ft&&v(T.specularColorMap.channel),specularIntensityMapUv:ee&&v(T.specularIntensityMap.channel),transmissionMapUv:U&&v(T.transmissionMap.channel),thicknessMapUv:ot&&v(T.thicknessMap.channel),alphaMapUv:K&&v(T.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Gt||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(de||K),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:It,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:de&&T.map.isVideoTexture===!0&&Yt.getTransfer(T.map.colorSpace)===Qt,decodeVideoTextureEmissive:ne&&T.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(T.emissiveMap.colorSpace)===Qt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===He,flipSided:T.side===Ue,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ut&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&T.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function u(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)b.push(D),b.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(y(b,T),S(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function S(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const b=g[T.type];let D;if(b){const z=nn[b];D=vh.clone(z.uniforms)}else D=T.uniforms;return D}function P(T,b){let D;for(let z=0,O=d.length;z<O;z++){const X=d[z];if(X.cacheKey===b){D=X,++D.usedTimes;break}}return D===void 0&&(D=new sm(s,b,T,r),d.push(D)),D}function A(T){if(--T.usedTimes===0){const b=d.indexOf(T);d[b]=d[d.length-1],d.pop(),T.destroy()}}function R(T){l.remove(T)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:d,dispose:L}}function cm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Va(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wa(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,p,g,v,m){let u=s[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=v,u.group=m),t++,u}function a(h,f,p,g,v,m){const u=o(h,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):e.push(u)}function l(h,f,p,g,v,m){const u=o(h,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):e.unshift(u)}function c(h,f){e.length>1&&e.sort(h||hm),n.length>1&&n.sort(f||Va),i.length>1&&i.sort(f||Va)}function d(){for(let h=t,f=s.length;h<f;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function dm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Wa,s.set(n,[o])):i>=r.length?(o=new Wa,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function um(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new _,color:new Lt};break;case"SpotLight":e={position:new _,direction:new _,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new _,halfWidth:new _,halfHeight:new _};break}return s[t.id]=e,e}}}function fm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let pm=0;function mm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gm(s){const t=new um,e=fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);const i=new _,r=new ie,o=new ie;function a(c){let d=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,y=0,S=0,x=0,P=0,A=0,R=0;c.sort(mm);for(let T=0,b=c.length;T<b;T++){const D=c[T],z=D.color,O=D.intensity,X=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=z.r*O,h+=z.g*O,f+=z.b*O;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],O);R++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,G=e.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=D.shadow.matrix,y++}n.directional[p]=V,p++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(z).multiplyScalar(O),V.distance=X,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;const Z=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,Z.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[v]=Z.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=q,x++}v++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(z).multiplyScalar(O),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const Z=D.shadow,G=e.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=V,g++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(O),V.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[u]=V,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==x||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=x,L.numSpotMaps=P,L.numLightProbes=R,n.version=pm++)}function l(c,d){let h=0,f=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){const S=c[u];if(S.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(S.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Xa(s){const t=new gm(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Xa(s),t.set(i,[a])):r>=o.length?(a=new Xa(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`;function ym(s,t,e){let n=new Eo;const i=new St,r=new St,o=new oe,a=new Gh({depthPacking:wc}),l=new Vh,c={},d=e.maxTextureSize,h={[Pn]:Ue,[Ue]:Pn,[He]:He},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:xm,fragmentShader:_m}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let u=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const T=s.getRenderTarget(),b=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Cn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=u!==fn&&this.type===fn,X=u===fn&&this.type!==fn;for(let q=0,V=A.length;q<V;q++){const Z=A[q],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const nt=G.getFrameExtents();if(i.multiply(nt),r.copy(G.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/nt.x),i.x=r.x*nt.x,G.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/nt.y),i.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||O===!0||X===!0){const _t=this.type!==fn?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new Jn(i.x,i.y,_t),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const st=G.getViewportCount();for(let _t=0;_t<st;_t++){const It=G.getViewport(_t);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),z.viewport(o),G.updateMatrices(Z,_t),n=G.getFrustum(),x(R,L,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===fn&&y(G,L),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(T,b,D)};function y(A,R){const L=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Jn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,L,p,v,null)}function S(A,R,L,T){let b=null;const D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=b.uuid,O=R.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let q=X[O];q===void 0&&(q=b.clone(),X[O]=q,R.addEventListener("dispose",P)),b=q}if(b.visible=R.visible,b.wireframe=R.wireframe,T===fn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=s.properties.get(b);z.light=L}return b}function x(A,R,L,T,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===fn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const O=t.update(A),X=A.material;if(Array.isArray(X)){const q=O.groups;for(let V=0,Z=q.length;V<Z;V++){const G=q[V],nt=X[G.materialIndex];if(nt&&nt.visible){const st=S(A,nt,T,b);A.onBeforeShadow(s,A,R,L,O,st,G),s.renderBufferDirect(L,null,O,st,A,G),A.onAfterShadow(s,A,R,L,O,st,G)}}}else if(X.visible){const q=S(A,X,T,b);A.onBeforeShadow(s,A,R,L,O,q,null),s.renderBufferDirect(L,null,O,q,A,null),A.onAfterShadow(s,A,R,L,O,q,null)}}const z=A.children;for(let O=0,X=z.length;O<X;O++)x(z[O],R,L,T,b)}function P(A){A.target.removeEventListener("dispose",P);for(const L in c){const T=c[L],b=A.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Sm={[Lr]:Dr,[Ir]:Fr,[Ur]:Or,[_i]:Nr,[Dr]:Lr,[Fr]:Ir,[Or]:Ur,[Nr]:_i};function Mm(s,t){function e(){let U=!1;const ot=new oe;let W=null;const K=new oe(0,0,0,0);return{setMask:function(dt){W!==dt&&!U&&(s.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){U=dt},setClear:function(dt,ht,Ut,le,Te){Te===!0&&(dt*=le,ht*=le,Ut*=le),ot.set(dt,ht,Ut,le),K.equals(ot)===!1&&(s.clearColor(dt,ht,Ut,le),K.copy(ot))},reset:function(){U=!1,W=null,K.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,W=null,K=null,dt=null;return{setReversed:function(ht){if(ot!==ht){const Ut=t.get("EXT_clip_control");ot?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const le=dt;dt=null,this.setClear(le)}ot=ht},getReversed:function(){return ot},setTest:function(ht){ht?lt(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(ht){W!==ht&&!U&&(s.depthMask(ht),W=ht)},setFunc:function(ht){if(ot&&(ht=Sm[ht]),K!==ht){switch(ht){case Lr:s.depthFunc(s.NEVER);break;case Dr:s.depthFunc(s.ALWAYS);break;case Ir:s.depthFunc(s.LESS);break;case _i:s.depthFunc(s.LEQUAL);break;case Ur:s.depthFunc(s.EQUAL);break;case Nr:s.depthFunc(s.GEQUAL);break;case Fr:s.depthFunc(s.GREATER);break;case Or:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ht}},setLocked:function(ht){U=ht},setClear:function(ht){dt!==ht&&(ot&&(ht=1-ht),s.clearDepth(ht),dt=ht)},reset:function(){U=!1,W=null,K=null,dt=null,ot=!1}}}function i(){let U=!1,ot=null,W=null,K=null,dt=null,ht=null,Ut=null,le=null,Te=null;return{setTest:function(Zt){U||(Zt?lt(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(Zt){ot!==Zt&&!U&&(s.stencilMask(Zt),ot=Zt)},setFunc:function(Zt,Ye,on){(W!==Zt||K!==Ye||dt!==on)&&(s.stencilFunc(Zt,Ye,on),W=Zt,K=Ye,dt=on)},setOp:function(Zt,Ye,on){(ht!==Zt||Ut!==Ye||le!==on)&&(s.stencilOp(Zt,Ye,on),ht=Zt,Ut=Ye,le=on)},setLocked:function(Zt){U=Zt},setClear:function(Zt){Te!==Zt&&(s.clearStencil(Zt),Te=Zt)},reset:function(){U=!1,ot=null,W=null,K=null,dt=null,ht=null,Ut=null,le=null,Te=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,y=null,S=null,x=null,P=null,A=null,R=new Lt(0,0,0),L=0,T=!1,b=null,D=null,z=null,O=null,X=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Z>=2);let nt=null,st={};const _t=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),te=new oe().fromArray(_t),$=new oe().fromArray(It);function it(U,ot,W,K){const dt=new Uint8Array(4),ht=s.createTexture();s.bindTexture(U,ht),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(ot+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ht}const xt={};xt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(_i),Ht(!1),Gt(Ho),lt(s.CULL_FACE),I(Cn);function lt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Et(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function $t(U,ot){return h[U]!==ot?(s.bindFramebuffer(U,ot),h[U]=ot,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ot),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ct(U,ot){let W=p,K=!1;if(U){W=f.get(ot),W===void 0&&(W=[],f.set(ot,W));const dt=U.textures;if(W.length!==dt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ut=dt.length;ht<Ut;ht++)W[ht]=s.COLOR_ATTACHMENT0+ht;W.length=dt.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function de(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const ae={[Wn]:s.FUNC_ADD,[Kl]:s.FUNC_SUBTRACT,[Zl]:s.FUNC_REVERSE_SUBTRACT};ae[Ql]=s.MIN,ae[tc]=s.MAX;const kt={[ec]:s.ZERO,[nc]:s.ONE,[ic]:s.SRC_COLOR,[Rr]:s.SRC_ALPHA,[cc]:s.SRC_ALPHA_SATURATE,[ac]:s.DST_COLOR,[rc]:s.DST_ALPHA,[sc]:s.ONE_MINUS_SRC_COLOR,[Pr]:s.ONE_MINUS_SRC_ALPHA,[lc]:s.ONE_MINUS_DST_COLOR,[oc]:s.ONE_MINUS_DST_ALPHA,[hc]:s.CONSTANT_COLOR,[dc]:s.ONE_MINUS_CONSTANT_COLOR,[uc]:s.CONSTANT_ALPHA,[fc]:s.ONE_MINUS_CONSTANT_ALPHA};function I(U,ot,W,K,dt,ht,Ut,le,Te,Zt){if(U===Cn){v===!0&&(Et(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),U!==Jl){if(U!==m||Zt!==T){if((u!==Wn||x!==Wn)&&(s.blendEquation(s.FUNC_ADD),u=Wn,x=Wn),Zt)switch(U){case gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Go:s.blendFunc(s.ONE,s.ONE);break;case Vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Go:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Vo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,P=null,A=null,R.set(0,0,0),L=0,m=U,T=Zt}return}dt=dt||ot,ht=ht||W,Ut=Ut||K,(ot!==u||dt!==x)&&(s.blendEquationSeparate(ae[ot],ae[dt]),u=ot,x=dt),(W!==y||K!==S||ht!==P||Ut!==A)&&(s.blendFuncSeparate(kt[W],kt[K],kt[ht],kt[Ut]),y=W,S=K,P=ht,A=Ut),(le.equals(R)===!1||Te!==L)&&(s.blendColor(le.r,le.g,le.b,Te),R.copy(le),L=Te),m=U,T=!1}function Ge(U,ot){U.side===He?Et(s.CULL_FACE):lt(s.CULL_FACE);let W=U.side===Ue;ot&&(W=!W),Ht(W),U.blending===gi&&U.transparent===!1?I(Cn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){b!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),b=U)}function Gt(U){U!==$l?(lt(s.CULL_FACE),U!==D&&(U===Ho?s.cullFace(s.BACK):U===jl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),D=U}function bt(U){U!==z&&(V&&s.lineWidth(U),z=U)}function ne(U,ot,W){U?(lt(s.POLYGON_OFFSET_FILL),(O!==ot||X!==W)&&(s.polygonOffset(ot,W),O=ot,X=W)):Et(s.POLYGON_OFFSET_FILL)}function Mt(U){U?lt(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function E(U){U===void 0&&(U=s.TEXTURE0+q-1),nt!==U&&(s.activeTexture(U),nt=U)}function M(U,ot,W){W===void 0&&(nt===null?W=s.TEXTURE0+q-1:W=nt);let K=st[W];K===void 0&&(K={type:void 0,texture:void 0},st[W]=K),(K.type!==U||K.texture!==ot)&&(nt!==W&&(s.activeTexture(W),nt=W),s.bindTexture(U,ot||xt[U]),K.type=U,K.texture=ot)}function B(){const U=st[nt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(U){te.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function gt(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Vt(U,ot){let W=c.get(ot);W===void 0&&(W=new WeakMap,c.set(ot,W));let K=W.get(U);K===void 0&&(K=s.getUniformBlockIndex(ot,U.name),W.set(U,K))}function Ft(U,ot){const K=c.get(ot).get(U);l.get(ot)!==K&&(s.uniformBlockBinding(ot,K,U.__bindingPointIndex),l.set(ot,K))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},nt=null,st={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,y=null,S=null,x=null,P=null,A=null,R=new Lt(0,0,0),L=0,T=!1,b=null,D=null,z=null,O=null,X=null,te.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Et,bindFramebuffer:$t,drawBuffers:Ct,useProgram:de,setBlending:I,setMaterial:Ge,setFlipSided:Ht,setCullFace:Gt,setLineWidth:bt,setPolygonOffset:ne,setScissorTest:Mt,activeTexture:E,bindTexture:M,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:mt,texImage3D:At,updateUBOMapping:Vt,uniformBlockBinding:Ft,texStorage2D:Wt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:yt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Rt,viewport:gt,reset:ee}}function bm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):Os("canvas")}function v(E,M,B){let J=1;const Q=Mt(E);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(J*Q.width),yt=Math.floor(J*Q.height);h===void 0&&(h=g(Y,yt));const ct=M?g(Y,yt):h;return ct.width=Y,ct.height=yt,ct.getContext("2d").drawImage(E,0,0,Y,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+yt+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,M,B,J,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),M===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),M===s.RGBA){const yt=Q?Ns:Yt.getTransfer(J);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=yt===Qt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(E,M){let B;return E?M===null||M===jn||M===Mi?B=s.DEPTH24_STENCIL8:M===mn?B=s.DEPTH32F_STENCIL8:M===Wi&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===Mi?B=s.DEPTH_COMPONENT24:M===mn?B=s.DEPTH_COMPONENT32F:M===Wi&&(B=s.DEPTH_COMPONENT16),B}function P(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==tn&&E.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&d.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),b(M)}function L(E){const M=n.get(E);if(M.__webglInit===void 0)return;const B=E.source,J=f.get(B);if(J){const Q=J[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(E),Object.keys(J).length===0&&f.delete(B)}n.remove(E)}function T(E){const M=n.get(E);s.deleteTexture(M.__webglTexture);const B=E.source,J=f.get(B);delete J[M.__cacheKey],o.memory.textures--}function b(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let Q=0;Q<M.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=E.textures;for(let J=0,Q=B.length;J<Q;J++){const Y=n.get(B[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[J])}n.remove(E)}let D=0;function z(){D=0}function O(){const E=D;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),D+=1,E}function X(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function q(E,M){const B=n.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,E,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function V(E,M){const B=n.get(E);if(E.version>0&&B.__version!==E.version){$(B,E,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function Z(E,M){const B=n.get(E);if(E.version>0&&B.__version!==E.version){$(B,E,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function G(E,M){const B=n.get(E);if(E.version>0&&B.__version!==E.version){it(B,E,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const nt={[_e]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[kr]:s.MIRRORED_REPEAT},st={[tn]:s.NEAREST,[Mc]:s.NEAREST_MIPMAP_NEAREST,[Zi]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[js]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},_t={[Ec]:s.NEVER,[Dc]:s.ALWAYS,[Ac]:s.LESS,[pl]:s.LEQUAL,[Cc]:s.EQUAL,[Lc]:s.GEQUAL,[Rc]:s.GREATER,[Pc]:s.NOTEQUAL};function It(E,M){if(M.type===mn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===js||M.magFilter===Zi||M.magFilter===$n||M.minFilter===sn||M.minFilter===js||M.minFilter===Zi||M.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,nt[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,nt[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,nt[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,st[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==Zi&&M.minFilter!==$n||M.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function te(E,M){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const J=M.source;let Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));const Y=X(M);if(Y!==E.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[Y].usedTimes++;const yt=Q[E.__cacheKey];yt!==void 0&&(Q[E.__cacheKey].usedTimes--,yt.usedTimes===0&&T(M)),E.__cacheKey=Y,E.__webglTexture=Q[Y].texture}return B}function $(E,M,B){let J=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=s.TEXTURE_3D);const Q=te(E,M),Y=M.source;e.bindTexture(J,E.__webglTexture,s.TEXTURE0+B);const yt=n.get(Y);if(Y.version!==yt.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);const ct=Yt.getPrimaries(Yt.workingColorSpace),pt=M.colorSpace===An?null:Yt.getPrimaries(M.colorSpace),Wt=M.colorSpace===An||ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let et=v(M.image,!1,i.maxTextureSize);et=ne(M,et);const mt=r.convert(M.format,M.colorSpace),At=r.convert(M.type);let Rt=S(M.internalFormat,mt,At,M.colorSpace,M.isVideoTexture);It(J,M);let gt;const Vt=M.mipmaps,Ft=M.isVideoTexture!==!0,ee=yt.__version===void 0||Q===!0,U=Y.dataReady,ot=P(M,et);if(M.isDepthTexture)Rt=x(M.format===bi,M.type),ee&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,mt,At,null));else if(M.isDataTexture)if(Vt.length>0){Ft&&ee&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Vt[0].width,Vt[0].height);for(let W=0,K=Vt.length;W<K;W++)gt=Vt[W],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,gt.width,gt.height,0,mt,At,gt.data);M.generateMipmaps=!1}else Ft?(ee&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,et.width,et.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,mt,At,et.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,mt,At,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,Vt[0].width,Vt[0].height,et.depth);for(let W=0,K=Vt.length;W<K;W++)if(gt=Vt[W],M.format!==Qe)if(mt!==null)if(Ft){if(U)if(M.layerUpdates.size>0){const dt=Sa(gt.width,gt.height,M.format,M.type);for(const ht of M.layerUpdates){const Ut=gt.data.subarray(ht*dt/gt.data.BYTES_PER_ELEMENT,(ht+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ht,gt.width,gt.height,1,mt,Ut)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Rt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,et.depth,mt,At,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Rt,gt.width,gt.height,et.depth,0,mt,At,gt.data)}else{Ft&&ee&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Vt[0].width,Vt[0].height);for(let W=0,K=Vt.length;W<K;W++)gt=Vt[W],M.format!==Qe?mt!==null?Ft?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,gt.width,gt.height,0,mt,At,gt.data)}else if(M.isDataArrayTexture)if(Ft){if(ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,et.width,et.height,et.depth),U)if(M.layerUpdates.size>0){const W=Sa(et.width,et.height,M.format,M.type);for(const K of M.layerUpdates){const dt=et.data.subarray(K*W/et.data.BYTES_PER_ELEMENT,(K+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,mt,At,dt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,At,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,mt,At,et.data);else if(M.isData3DTexture)Ft?(ee&&e.texStorage3D(s.TEXTURE_3D,ot,Rt,et.width,et.height,et.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,At,et.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,mt,At,et.data);else if(M.isFramebufferTexture){if(ee)if(Ft)e.texStorage2D(s.TEXTURE_2D,ot,Rt,et.width,et.height);else{let W=et.width,K=et.height;for(let dt=0;dt<ot;dt++)e.texImage2D(s.TEXTURE_2D,dt,Rt,W,K,0,mt,At,null),W>>=1,K>>=1}}else if(Vt.length>0){if(Ft&&ee){const W=Mt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,ot,Rt,W.width,W.height)}for(let W=0,K=Vt.length;W<K;W++)gt=Vt[W],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,mt,At,gt):e.texImage2D(s.TEXTURE_2D,W,Rt,mt,At,gt);M.generateMipmaps=!1}else if(Ft){if(ee){const W=Mt(et);e.texStorage2D(s.TEXTURE_2D,ot,Rt,W.width,W.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,At,et)}else e.texImage2D(s.TEXTURE_2D,0,Rt,mt,At,et);m(M)&&u(J),yt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function it(E,M,B){if(M.image.length!==6)return;const J=te(E,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+B);const Y=n.get(Q);if(Q.version!==Y.__version||J===!0){e.activeTexture(s.TEXTURE0+B);const yt=Yt.getPrimaries(Yt.workingColorSpace),ct=M.colorSpace===An?null:Yt.getPrimaries(M.colorSpace),pt=M.colorSpace===An||yt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Wt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!Wt&&!et?mt[K]=v(M.image[K],!0,i.maxCubemapSize):mt[K]=et?M.image[K].image:M.image[K],mt[K]=ne(M,mt[K]);const At=mt[0],Rt=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),Vt=S(M.internalFormat,Rt,gt,M.colorSpace),Ft=M.isVideoTexture!==!0,ee=Y.__version===void 0||J===!0,U=Q.dataReady;let ot=P(M,At);It(s.TEXTURE_CUBE_MAP,M);let W;if(Wt){Ft&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Vt,At.width,At.height);for(let K=0;K<6;K++){W=mt[K].mipmaps;for(let dt=0;dt<W.length;dt++){const ht=W[dt];M.format!==Qe?Rt!==null?Ft?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ht.width,ht.height,Rt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Vt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ht.width,ht.height,Rt,gt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Vt,ht.width,ht.height,0,Rt,gt,ht.data)}}}else{if(W=M.mipmaps,Ft&&ee){W.length>0&&ot++;const K=Mt(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(et){Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Rt,gt,mt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,mt[K].width,mt[K].height,0,Rt,gt,mt[K].data);for(let dt=0;dt<W.length;dt++){const Ut=W[dt].image[K].image;Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Ut.width,Ut.height,Rt,gt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Vt,Ut.width,Ut.height,0,Rt,gt,Ut.data)}}else{Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,gt,mt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Rt,gt,mt[K]);for(let dt=0;dt<W.length;dt++){const ht=W[dt];Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Rt,gt,ht.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Vt,Rt,gt,ht.image[K])}}}m(M)&&u(s.TEXTURE_CUBE_MAP),Y.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function xt(E,M,B,J,Q,Y){const yt=r.convert(B.format,B.colorSpace),ct=r.convert(B.type),pt=S(B.internalFormat,yt,ct,B.colorSpace),Wt=n.get(M),et=n.get(B);if(et.__renderTarget=M,!Wt.__hasExternalTextures){const mt=Math.max(1,M.width>>Y),At=Math.max(1,M.height>>Y);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,pt,mt,At,M.depth,0,yt,ct,null):e.texImage2D(Q,Y,pt,mt,At,0,yt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Gt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,et.__webglTexture,0,Ht(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,et.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(E,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){const J=M.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=x(M.stencilBuffer,Q),yt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Ht(M);Gt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Y,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Y,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Y,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,E)}else{const J=M.textures;for(let Q=0;Q<J.length;Q++){const Y=J[Q],yt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),pt=S(Y.internalFormat,yt,ct,Y.colorSpace),Wt=Ht(M);B&&Gt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,pt,M.width,M.height):Gt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,pt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,pt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const Q=J.__webglTexture,Y=Ht(M);if(M.depthTexture.format===vi)Gt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===bi)Gt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function $t(E){const M=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=J}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Et(M.__webglFramebuffer,E)}else if(B){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=s.createRenderbuffer(),lt(M.__webglDepthbuffer[J],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),lt(M.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(E,M,B){const J=n.get(E);M!==void 0&&xt(J.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&$t(E)}function de(E){const M=E.texture,B=n.get(E),J=n.get(M);E.addEventListener("dispose",R);const Q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=M.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let pt=0;pt<M.mipmaps.length;pt++)B.__webglFramebuffer[ct][pt]=s.createFramebuffer()}else B.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)B.__webglFramebuffer[ct]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ct=0,pt=Q.length;ct<pt;ct++){const Wt=n.get(Q[ct]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Gt(E)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const pt=Q[ct];B.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);const Wt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),mt=S(pt.internalFormat,Wt,et,pt.colorSpace,E.isXRRenderTarget===!0),At=Ht(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,mt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),It(s.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)xt(B.__webglFramebuffer[ct][pt],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else xt(B.__webglFramebuffer[ct],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ct=0,pt=Q.length;ct<pt;ct++){const Wt=Q[ct],et=n.get(Wt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),It(s.TEXTURE_2D,Wt),xt(B.__webglFramebuffer,E,Wt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Wt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),It(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)xt(B.__webglFramebuffer[pt],E,M,s.COLOR_ATTACHMENT0,ct,pt);else xt(B.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,ct,0);m(M)&&u(ct),e.unbindTexture()}E.depthBuffer&&$t(E)}function ae(E){const M=E.textures;for(let B=0,J=M.length;B<J;B++){const Q=M[B];if(m(Q)){const Y=y(E),yt=n.get(Q).__webglTexture;e.bindTexture(Y,yt),u(Y),e.unbindTexture()}}}const kt=[],I=[];function Ge(E){if(E.samples>0){if(Gt(E)===!1){const M=E.textures,B=E.width,J=E.height;let Q=s.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(E),ct=M.length>1;if(ct)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);const Wt=n.get(M[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,B,J,0,0,B,J,Q,s.NEAREST),l===!0&&(kt.length=0,I.length=0,kt.push(s.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(Y),I.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);const Wt=n.get(M[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ht(E){return Math.min(i.maxSamples,E.samples)}function Gt(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(E){const M=o.render.frame;d.get(E)!==M&&(d.set(E,M),E.update())}function ne(E,M){const B=E.colorSpace,J=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==wi&&B!==An&&(Yt.getTransfer(B)===Qt?(J!==Qe||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Mt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Ct,this.setupRenderTarget=de,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Gt}function wm(s,t){function e(n,i=An){let r;const o=Yt.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===xo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===il)return s.BYTE;if(n===sl)return s.SHORT;if(n===Wi)return s.UNSIGNED_SHORT;if(n===vo)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Yi)return s.HALF_FLOAT;if(n===ol)return s.ALPHA;if(n===al)return s.RGB;if(n===Qe)return s.RGBA;if(n===ll)return s.LUMINANCE;if(n===cl)return s.LUMINANCE_ALPHA;if(n===vi)return s.DEPTH_COMPONENT;if(n===bi)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===yo)return s.RED_INTEGER;if(n===dl)return s.RG;if(n===So)return s.RG_INTEGER;if(n===Mo)return s.RGBA_INTEGER;if(n===Rs||n===Ps||n===Ls||n===Ds)if(o===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hr||n===Gr||n===Vr||n===Wr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xr||n===qr||n===Yr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xr||n===qr)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$r||n===jr||n===Jr||n===Kr||n===Zr||n===Qr||n===to||n===eo||n===no||n===io||n===so||n===ro||n===oo||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$r)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qr)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Is||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Is)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===ho||n===uo||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Is)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Em=`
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

}`;class Am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ne,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:Tm,fragmentShader:Em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cm extends Ai{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const v=new Am,m=e.getContextAttributes();let u=null,y=null;const S=[],x=[],P=new St;let A=null;const R=new qe;R.viewport=new oe;const L=new qe;L.viewport=new oe;const T=[R,L],b=new $h;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=S[$];return it===void 0&&(it=new mr,S[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=S[$];return it===void 0&&(it=new mr,S[$]=it),it.getGripSpace()},this.getHand=function($){let it=S[$];return it===void 0&&(it=new mr,S[$]=it),it.getHandSpace()};function O($){const it=x.indexOf($.inputSource);if(it===-1)return;const xt=S[it];xt!==void 0&&(xt.update($.inputSource,$.frame,c||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",q);for(let $=0;$<S.length;$++){const it=x[$];it!==null&&(x[$]=null,S[$].disconnect(it))}D=null,z=null,v.reset(),t.setRenderTarget(u),p=null,f=null,h=null,i=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",X),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,lt=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?bi:vi,lt=m.stencil?Mi:jn);const $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer($t),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Jn(f.textureWidth,f.textureHeight,{format:Qe,type:xn,depthTexture:new El(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Jn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q($){for(let it=0;it<$.removed.length;it++){const xt=$.removed[it],lt=x.indexOf(xt);lt>=0&&(x[lt]=null,S[lt].disconnect(xt))}for(let it=0;it<$.added.length;it++){const xt=$.added[it];let lt=x.indexOf(xt);if(lt===-1){for(let $t=0;$t<S.length;$t++)if($t>=x.length){x.push(xt),lt=$t;break}else if(x[$t]===null){x[$t]=xt,lt=$t;break}if(lt===-1)break}const Et=S[lt];Et&&Et.connect(xt)}}const V=new _,Z=new _;function G($,it,xt){V.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(xt.matrixWorld);const lt=V.distanceTo(Z),Et=it.projectionMatrix.elements,$t=xt.projectionMatrix.elements,Ct=Et[14]/(Et[10]-1),de=Et[14]/(Et[10]+1),ae=(Et[9]+1)/Et[5],kt=(Et[9]-1)/Et[5],I=(Et[8]-1)/Et[0],Ge=($t[8]+1)/$t[0],Ht=Ct*I,Gt=Ct*Ge,bt=lt/(-I+Ge),ne=bt*-I;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ne),$.translateZ(bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Mt=Ct+bt,E=de+bt,M=Ht-ne,B=Gt+(lt-ne),J=ae*de/E*Mt,Q=kt*de/E*Mt;$.projectionMatrix.makePerspective(M,B,J,Q,Mt,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function nt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let it=$.near,xt=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),b.near=L.near=R.near=it,b.far=L.far=R.far=xt,(D!==b.near||z!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,z=b.far),R.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,b.layers.mask=R.layers.mask|L.layers.mask;const lt=$.parent,Et=b.cameras;nt(b,lt);for(let $t=0;$t<Et.length;$t++)nt(Et[$t],lt);Et.length===2?G(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),st($,b,lt)};function st($,it,xt){xt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Xi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let _t=null;function It($,it){if(d=it.getViewerPose(c||o),g=it,d!==null){const xt=d.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let lt=!1;xt.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let Ct=0;Ct<xt.length;Ct++){const de=xt[Ct];let ae=null;if(p!==null)ae=p.getViewport(de);else{const I=h.getViewSubImage(f,de);ae=I.viewport,Ct===0&&(t.setRenderTargetTextures(y,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(y))}let kt=T[Ct];kt===void 0&&(kt=new qe,kt.layers.enable(Ct),kt.viewport=new oe,T[Ct]=kt),kt.matrix.fromArray(de.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(de.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ae.x,ae.y,ae.width,ae.height),Ct===0&&(b.matrix.copy(kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push(kt)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Ct=h.getDepthInformation(xt[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,i.renderState)}}for(let xt=0;xt<S.length;xt++){const lt=x[xt],Et=S[xt];lt!==null&&Et!==void 0&&Et.update(lt,it,c||o)}_t&&_t($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const te=new Ll;te.setAnimationLoop(It),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}}const kn=new me,Rm=new ie;function Pm(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Sl(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,y,S,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),h(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ue&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ue&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const y=t.get(u),S=y.envMap,x=y.envMapRotation;S&&(m.envMap.value=S,kn.copy(x),kn.x*=-1,kn.y*=-1,kn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(kn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ue&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const x=S.program;n.uniformBlockBinding(y,x)}function c(y,S){let x=i[y.id];x===void 0&&(g(y),x=d(y),i[y.id]=x,y.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(y,P);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function d(y){const S=h();y.__bindingPointIndex=S;const x=s.createBuffer(),P=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const S=i[y.id],x=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,R=x.length;A<R;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,b=L.length;T<b;T++){const D=L[T];if(p(D,A,T,P)===!0){const z=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let q=0;q<O.length;q++){const V=O[q],Z=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+X,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,S,x,P){const A=y.value,R=S+"_"+x;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const L=P[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){const S=y.uniforms;let x=0;const P=16;for(let R=0,L=S.length;R<L;R++){const T=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,D=T.length;b<D;b++){const z=T[b],O=Array.isArray(z.value)?z.value:[z.value];for(let X=0,q=O.length;X<q;X++){const V=O[X],Z=v(V),G=x%P,nt=G%Z.boundary,st=G+nt;x+=nt,st!==0&&P-st<Z.storage&&(x+=P-st),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=Z.storage}}}const A=x%P;return A>0&&(x+=P-A),y.__size=x,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function u(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:u}}class Dm{constructor(t={}){const{canvas:e=jc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,u=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Rn,this.toneMappingExposure=1;const x=this;let P=!1,A=0,R=0,L=null,T=-1,b=null;const D=new oe,z=new oe;let O=null;const X=new Lt(0);let q=0,V=e.width,Z=e.height,G=1,nt=null,st=null;const _t=new oe(0,0,V,Z),It=new oe(0,0,V,Z);let te=!1;const $=new Eo;let it=!1,xt=!1;this.transmissionResolutionScale=1;const lt=new ie,Et=new ie,$t=new _,Ct=new oe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function kt(){return L===null?G:1}let I=n;function Ge(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${go}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const N="webgl2";if(I=Ge(N,w),I===null)throw Ge(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Gt,bt,ne,Mt,E,M,B,J,Q,Y,yt,ct,pt,Wt,et,mt,At,Rt,gt,Vt,Ft,ee,U;function ot(){Ht=new Gf(I),Ht.init(),Ft=new wm(I,Ht),Gt=new Nf(I,Ht,t,Ft),bt=new Mm(I,Ht),Gt.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),ne=new Xf(I),Mt=new cm,E=new bm(I,Ht,bt,Mt,Gt,Ft,ne),M=new Of(x),B=new Hf(x),J=new Jh(I),ee=new If(I,J),Q=new Vf(I,J,ne,ee),Y=new Yf(I,Q,J,ne),Rt=new qf(I,Gt,E),et=new Ff(Mt),yt=new lm(x,M,B,Ht,Gt,ee,et),ct=new Pm(x,Mt),pt=new dm,Wt=new vm(Ht),At=new Df(x,M,B,bt,Y,p,l),mt=new ym(x,Y,Gt),U=new Lm(I,ne,Gt,bt),gt=new Uf(I,Ht,ne),Vt=new Wf(I,Ht,ne),ne.programs=yt.programs,x.capabilities=Gt,x.extensions=Ht,x.properties=Mt,x.renderLists=pt,x.shadowMap=mt,x.state=bt,x.info=ne}ot();const W=new Cm(x,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(V,Z,!1))},this.getSize=function(w){return w.set(V,Z)},this.setSize=function(w,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Z=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(V*G,Z*G).floor()},this.setDrawingBufferSize=function(w,N,k){V=w,Z=N,G=k,e.width=Math.floor(w*k),e.height=Math.floor(N*k),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,N,k,H){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,N,k,H),bt.viewport(D.copy(_t).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,N,k,H){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,N,k,H),bt.scissor(z.copy(It).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(w){bt.setScissorTest(te=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,k=!0){let H=0;if(w){let F=!1;if(L!==null){const tt=L.texture.format;F=tt===Mo||tt===So||tt===yo}if(F){const tt=L.texture.type,at=tt===xn||tt===jn||tt===Wi||tt===Mi||tt===xo||tt===_o,ut=At.getClearColor(),vt=At.getClearAlpha(),Pt=ut.r,Dt=ut.g,wt=ut.b;at?(g[0]=Pt,g[1]=Dt,g[2]=wt,g[3]=vt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Pt,v[1]=Dt,v[2]=wt,v[3]=vt,I.clearBufferiv(I.COLOR,0,v))}else H|=I.COLOR_BUFFER_BIT}N&&(H|=I.DEPTH_BUFFER_BIT),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),At.dispose(),pt.dispose(),Wt.dispose(),Mt.dispose(),M.dispose(),B.dispose(),Y.dispose(),ee.dispose(),U.dispose(),yt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Uo),W.removeEventListener("sessionend",No),In.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=ne.autoReset,N=mt.enabled,k=mt.autoUpdate,H=mt.needsUpdate,F=mt.type;ot(),ne.autoReset=w,mt.enabled=N,mt.autoUpdate=k,mt.needsUpdate=H,mt.type=F}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){const N=w.target;N.removeEventListener("dispose",Ut),le(N)}function le(w){Te(w),Mt.remove(w)}function Te(w){const N=Mt.get(w).programs;N!==void 0&&(N.forEach(function(k){yt.releaseProgram(k)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,k,H,F,tt){N===null&&(N=de);const at=F.isMesh&&F.matrixWorld.determinant()<0,ut=kl(w,N,k,H,F);bt.setMaterial(H,at);let vt=k.index,Pt=1;if(H.wireframe===!0){if(vt=Q.getWireframeAttribute(k),vt===void 0)return;Pt=2}const Dt=k.drawRange,wt=k.attributes.position;let Xt=Dt.start*Pt,jt=(Dt.start+Dt.count)*Pt;tt!==null&&(Xt=Math.max(Xt,tt.start*Pt),jt=Math.min(jt,(tt.start+tt.count)*Pt)),vt!==null?(Xt=Math.max(Xt,0),jt=Math.min(jt,vt.count)):wt!=null&&(Xt=Math.max(Xt,0),jt=Math.min(jt,wt.count));const fe=jt-Xt;if(fe<0||fe===1/0)return;ee.setup(F,H,ut,k,vt);let ce,qt=gt;if(vt!==null&&(ce=J.get(vt),qt=Vt,qt.setIndex(ce)),F.isMesh)H.wireframe===!0?(bt.setLineWidth(H.wireframeLinewidth*kt()),qt.setMode(I.LINES)):qt.setMode(I.TRIANGLES);else if(F.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),bt.setLineWidth(Tt*kt()),F.isLineSegments?qt.setMode(I.LINES):F.isLineLoop?qt.setMode(I.LINE_LOOP):qt.setMode(I.LINE_STRIP)}else F.isPoints?qt.setMode(I.POINTS):F.isSprite&&qt.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Hn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))qt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Tt=F._multiDrawStarts,be=F._multiDrawCounts,Jt=F._multiDrawCount,$e=vt?J.get(vt).bytesPerElement:1,Zn=Mt.get(H).currentProgram.getUniforms();for(let ze=0;ze<Jt;ze++)Zn.setValue(I,"_gl_DrawID",ze),qt.render(Tt[ze]/$e,be[ze])}else if(F.isInstancedMesh)qt.renderInstances(Xt,fe,F.count);else if(k.isInstancedBufferGeometry){const Tt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,be=Math.min(k.instanceCount,Tt);qt.renderInstances(Xt,fe,be)}else qt.render(Xt,fe)};function Zt(w,N,k){w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,Ki(w,N,k),w.side=Pn,w.needsUpdate=!0,Ki(w,N,k),w.side=He):Ki(w,N,k)}this.compile=function(w,N,k=null){k===null&&(k=w),u=Wt.get(k),u.init(N),S.push(u),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const tt=F.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){const ut=tt[at];Zt(ut,k,F),H.add(ut)}else Zt(tt,k,F),H.add(tt)}),u=S.pop(),H},this.compileAsync=function(w,N,k=null){const H=this.compile(w,N,k);return new Promise(F=>{function tt(){if(H.forEach(function(at){Mt.get(at).currentProgram.isReady()&&H.delete(at)}),H.size===0){F(w);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ye=null;function on(w){Ye&&Ye(w)}function Uo(){In.stop()}function No(){In.start()}const In=new Ll;In.setAnimationLoop(on),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(w){Ye=w,W.setAnimationLoop(w),w===null?In.stop():In.start()},W.addEventListener("sessionstart",Uo),W.addEventListener("sessionend",No),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,L),u=Wt.get(w,S.length),u.init(N),S.push(u),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Et),xt=this.localClippingEnabled,it=et.init(this.clippingPlanes,xt),m=pt.get(w,y.length),m.init(),y.push(m),W.enabled===!0&&W.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Ys(tt,N,-1/0,x.sortObjects)}Ys(w,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,st),ae=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ae&&At.addToRenderList(m,w),this.info.render.frame++,it===!0&&et.beginShadows();const k=u.state.shadowsArray;mt.render(k,w,N),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(u.setupLights(),N.isArrayCamera){const tt=N.cameras;if(F.length>0)for(let at=0,ut=tt.length;at<ut;at++){const vt=tt[at];Oo(H,F,w,vt)}ae&&At.render(w);for(let at=0,ut=tt.length;at<ut;at++){const vt=tt[at];Fo(m,w,vt,vt.viewport)}}else F.length>0&&Oo(H,F,w,N),ae&&At.render(w),Fo(m,w,N);L!==null&&R===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,N),ee.resetDefaultState(),T=-1,b=null,S.pop(),S.length>0?(u=S[S.length-1],it===!0&&et.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ys(w,N,k,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){H&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);const at=Y.update(w),ut=w.material;ut.visible&&m.push(w,at,ut,k,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const at=Y.update(w),ut=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ct.copy(at.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(ut)){const vt=at.groups;for(let Pt=0,Dt=vt.length;Pt<Dt;Pt++){const wt=vt[Pt],Xt=ut[wt.materialIndex];Xt&&Xt.visible&&m.push(w,at,Xt,k,Ct.z,wt)}}else ut.visible&&m.push(w,at,ut,k,Ct.z,null)}}const tt=w.children;for(let at=0,ut=tt.length;at<ut;at++)Ys(tt[at],N,k,H)}function Fo(w,N,k,H){const F=w.opaque,tt=w.transmissive,at=w.transparent;u.setupLightsView(k),it===!0&&et.setGlobalState(x.clippingPlanes,k),H&&bt.viewport(D.copy(H)),F.length>0&&Ji(F,N,k),tt.length>0&&Ji(tt,N,k),at.length>0&&Ji(at,N,k),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Oo(w,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[H.id]===void 0&&(u.state.transmissionRenderTarget[H.id]=new Jn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Yi:xn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const tt=u.state.transmissionRenderTarget[H.id],at=H.viewport||D;tt.setSize(at.z*x.transmissionResolutionScale,at.w*x.transmissionResolutionScale);const ut=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(X),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),ae&&At.render(k);const vt=x.toneMapping;x.toneMapping=Rn;const Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),u.setupLightsView(H),it===!0&&et.setGlobalState(x.clippingPlanes,H),Ji(w,k,H),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let wt=0,Xt=N.length;wt<Xt;wt++){const jt=N[wt],fe=jt.object,ce=jt.geometry,qt=jt.material,Tt=jt.group;if(qt.side===He&&fe.layers.test(H.layers)){const be=qt.side;qt.side=Ue,qt.needsUpdate=!0,zo(fe,k,H,ce,qt,Tt),qt.side=be,qt.needsUpdate=!0,Dt=!0}}Dt===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}x.setRenderTarget(ut),x.setClearColor(X,q),Pt!==void 0&&(H.viewport=Pt),x.toneMapping=vt}function Ji(w,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,tt=w.length;F<tt;F++){const at=w[F],ut=at.object,vt=at.geometry,Pt=H===null?at.material:H,Dt=at.group;ut.layers.test(k.layers)&&zo(ut,N,k,vt,Pt,Dt)}}function zo(w,N,k,H,F,tt){w.onBeforeRender(x,N,k,H,F,tt),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,N,k,H,w,tt),F.transparent===!0&&F.side===He&&F.forceSinglePass===!1?(F.side=Ue,F.needsUpdate=!0,x.renderBufferDirect(k,N,H,F,w,tt),F.side=Pn,F.needsUpdate=!0,x.renderBufferDirect(k,N,H,F,w,tt),F.side=He):x.renderBufferDirect(k,N,H,F,w,tt),w.onAfterRender(x,N,k,H,F,tt)}function Ki(w,N,k){N.isScene!==!0&&(N=de);const H=Mt.get(w),F=u.state.lights,tt=u.state.shadowsArray,at=F.state.version,ut=yt.getParameters(w,F.state,tt,N,k),vt=yt.getProgramCacheKey(ut);let Pt=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",Ut),Pt=new Map,H.programs=Pt);let Dt=Pt.get(vt);if(Dt!==void 0){if(H.currentProgram===Dt&&H.lightsStateVersion===at)return ko(w,ut),Dt}else ut.uniforms=yt.getUniforms(w),w.onBeforeCompile(ut,x),Dt=yt.acquireProgram(ut,vt),Pt.set(vt,Dt),H.uniforms=ut.uniforms;const wt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=et.uniform),ko(w,ut),H.needsLights=Gl(w),H.lightsStateVersion=at,H.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMap.value=F.state.directionalShadowMap,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotShadowMap.value=F.state.spotShadowMap,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMap.value=F.state.pointShadowMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Dt,H.uniformsList=null,Dt}function Bo(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Us.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function ko(w,N){const k=Mt.get(w);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function kl(w,N,k,H,F){N.isScene!==!0&&(N=de),E.resetTextureUnits();const tt=N.fog,at=H.isMeshStandardMaterial?N.environment:null,ut=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wi,vt=(H.isMeshStandardMaterial?B:M).get(H.envMap||at),Pt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Dt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),wt=!!k.morphAttributes.position,Xt=!!k.morphAttributes.normal,jt=!!k.morphAttributes.color;let fe=Rn;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=x.toneMapping);const ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,qt=ce!==void 0?ce.length:0,Tt=Mt.get(H),be=u.state.lights;if(it===!0&&(xt===!0||w!==b)){const Ce=w===b&&H.id===T;et.setState(H,w,Ce)}let Jt=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==be.state.version||Tt.outputColorSpace!==ut||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==vt||H.fog===!0&&Tt.fog!==tt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==Pt||Tt.vertexTangents!==Dt||Tt.morphTargets!==wt||Tt.morphNormals!==Xt||Tt.morphColors!==jt||Tt.toneMapping!==fe||Tt.morphTargetsCount!==qt)&&(Jt=!0):(Jt=!0,Tt.__version=H.version);let $e=Tt.currentProgram;Jt===!0&&($e=Ki(H,N,F));let Zn=!1,ze=!1,Pi=!1;const se=$e.getUniforms(),Ve=Tt.uniforms;if(bt.useProgram($e.program)&&(Zn=!0,ze=!0,Pi=!0),H.id!==T&&(T=H.id,ze=!0),Zn||b!==w){bt.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),Kc(lt),Zc(lt),se.setValue(I,"projectionMatrix",lt)):se.setValue(I,"projectionMatrix",w.projectionMatrix),se.setValue(I,"viewMatrix",w.matrixWorldInverse);const Oe=se.map.cameraPosition;Oe!==void 0&&Oe.setValue(I,$t.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&se.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&se.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,ze=!0,Pi=!0)}if(F.isSkinnedMesh){se.setOptional(I,F,"bindMatrix"),se.setOptional(I,F,"bindMatrixInverse");const Ce=F.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),se.setValue(I,"boneTexture",Ce.boneTexture,E))}F.isBatchedMesh&&(se.setOptional(I,F,"batchingTexture"),se.setValue(I,"batchingTexture",F._matricesTexture,E),se.setOptional(I,F,"batchingIdTexture"),se.setValue(I,"batchingIdTexture",F._indirectTexture,E),se.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&se.setValue(I,"batchingColorTexture",F._colorsTexture,E));const We=k.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&Rt.update(F,k,$e),(ze||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,se.setValue(I,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ve.envMap.value=vt,Ve.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Ve.envMapIntensity.value=N.environmentIntensity),ze&&(se.setValue(I,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&Hl(Ve,Pi),tt&&H.fog===!0&&ct.refreshFogUniforms(Ve,tt),ct.refreshMaterialUniforms(Ve,H,G,Z,u.state.transmissionRenderTarget[w.id]),Us.upload(I,Bo(Tt),Ve,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Us.upload(I,Bo(Tt),Ve,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&se.setValue(I,"center",F.center),se.setValue(I,"modelViewMatrix",F.modelViewMatrix),se.setValue(I,"normalMatrix",F.normalMatrix),se.setValue(I,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ce=H.uniformsGroups;for(let Oe=0,$s=Ce.length;Oe<$s;Oe++){const Un=Ce[Oe];U.update(Un,$e),U.bind(Un,$e)}}return $e}function Hl(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Gl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,k){Mt.get(w.texture).__webglTexture=N,Mt.get(w.depthTexture).__webglTexture=k;const H=Mt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const k=Mt.get(w);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const Vl=I.createFramebuffer();this.setRenderTarget=function(w,N=0,k=0){L=w,A=N,R=k;let H=!0,F=null,tt=!1,at=!1;if(w){const vt=Mt.get(w);if(vt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(vt.__hasExternalTextures)E.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const wt=w.depthTexture;if(vt.__boundDepthTexture!==wt){if(wt!==null&&Mt.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(at=!0);const Dt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?F=Dt[N][k]:F=Dt[N],tt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[k]:F=Dt,D.copy(w.viewport),z.copy(w.scissor),O=w.scissorTest}else D.copy(_t).multiplyScalar(G).floor(),z.copy(It).multiplyScalar(G).floor(),O=te;if(k!==0&&(F=Vl),bt.bindFramebuffer(I.FRAMEBUFFER,F)&&H&&bt.drawBuffers(w,F),bt.viewport(D),bt.scissor(z),bt.setScissorTest(O),tt){const vt=Mt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,k)}else if(at){const vt=Mt.get(w.texture),Pt=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,k,Pt)}else if(w!==null&&k!==0){const vt=Mt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,k)}T=-1},this.readRenderTargetPixels=function(w,N,k,H,F,tt,at){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&at!==void 0&&(ut=ut[at]),ut){bt.bindFramebuffer(I.FRAMEBUFFER,ut);try{const vt=w.texture,Pt=vt.format,Dt=vt.type;if(!Gt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&k>=0&&k<=w.height-F&&I.readPixels(N,k,H,F,Ft.convert(Pt),Ft.convert(Dt),tt)}finally{const vt=L!==null?Mt.get(L).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,N,k,H,F,tt,at){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&at!==void 0&&(ut=ut[at]),ut){const vt=w.texture,Pt=vt.format,Dt=vt.type;if(!Gt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-H&&k>=0&&k<=w.height-F){bt.bindFramebuffer(I.FRAMEBUFFER,ut);const wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),I.readPixels(N,k,H,F,Ft.convert(Pt),Ft.convert(Dt),0);const Xt=L!==null?Mt.get(L).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Xt);const jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jc(I,jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(wt),I.deleteSync(jt),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,k=0){w.isTexture!==!0&&(Hn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-k),F=Math.floor(w.image.width*H),tt=Math.floor(w.image.height*H),at=N!==null?N.x:0,ut=N!==null?N.y:0;E.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,at,ut,F,tt),bt.unbindTexture()};const Wl=I.createFramebuffer(),Xl=I.createFramebuffer();this.copyTextureToTexture=function(w,N,k=null,H=null,F=0,tt=null){w.isTexture!==!0&&(Hn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],N=arguments[2],tt=arguments[3]||0,k=null),tt===null&&(F!==0?(Hn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let at,ut,vt,Pt,Dt,wt,Xt,jt,fe;const ce=w.isCompressedTexture?w.mipmaps[tt]:w.image;if(k!==null)at=k.max.x-k.min.x,ut=k.max.y-k.min.y,vt=k.isBox3?k.max.z-k.min.z:1,Pt=k.min.x,Dt=k.min.y,wt=k.isBox3?k.min.z:0;else{const We=Math.pow(2,-F);at=Math.floor(ce.width*We),ut=Math.floor(ce.height*We),w.isDataArrayTexture?vt=ce.depth:w.isData3DTexture?vt=Math.floor(ce.depth*We):vt=1,Pt=0,Dt=0,wt=0}H!==null?(Xt=H.x,jt=H.y,fe=H.z):(Xt=0,jt=0,fe=0);const qt=Ft.convert(N.format),Tt=Ft.convert(N.type);let be;N.isData3DTexture?(E.setTexture3D(N,0),be=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),be=I.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),be=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zn=I.getParameter(I.UNPACK_SKIP_PIXELS),ze=I.getParameter(I.UNPACK_SKIP_ROWS),Pi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wt);const se=w.isDataArrayTexture||w.isData3DTexture,Ve=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const We=Mt.get(w),Ce=Mt.get(N),Oe=Mt.get(We.__renderTarget),$s=Mt.get(Ce.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Oe.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Un=0;Un<vt;Un++)se&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,F,wt+Un),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,tt,fe+Un)),I.blitFramebuffer(Pt,Dt,at,ut,Xt,jt,at,ut,I.DEPTH_BUFFER_BIT,I.NEAREST);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Mt.has(w)){const We=Mt.get(w),Ce=Mt.get(N);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Wl),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xl);for(let Oe=0;Oe<vt;Oe++)se?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,F,wt+Oe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,F),Ve?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.__webglTexture,tt,fe+Oe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ce.__webglTexture,tt),F!==0?I.blitFramebuffer(Pt,Dt,at,ut,Xt,jt,at,ut,I.COLOR_BUFFER_BIT,I.NEAREST):Ve?I.copyTexSubImage3D(be,tt,Xt,jt,fe+Oe,Pt,Dt,at,ut):I.copyTexSubImage2D(be,tt,Xt,jt,Pt,Dt,at,ut);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ve?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(be,tt,Xt,jt,fe,at,ut,vt,qt,Tt,ce.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(be,tt,Xt,jt,fe,at,ut,vt,qt,ce.data):I.texSubImage3D(be,tt,Xt,jt,fe,at,ut,vt,qt,Tt,ce):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Xt,jt,at,ut,qt,Tt,ce.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Xt,jt,ce.width,ce.height,qt,ce.data):I.texSubImage2D(I.TEXTURE_2D,tt,Xt,jt,at,ut,qt,Tt,ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pi),tt===0&&N.generateMipmaps&&I.generateMipmap(be),bt.unbindTexture()},this.copyTextureToTexture3D=function(w,N,k=null,H=null,F=0){return w.isTexture!==!0&&(Hn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Hn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,k,H,F)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,bt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Im{constructor(){C(this,"ctx",null);C(this,"masterGain",null);C(this,"motorOscs",[]);C(this,"motorGain",null);C(this,"motorFilter",null);C(this,"windGain",null);C(this,"windFilter",null);C(this,"initialized",!1);C(this,"lowBattBeepTimer",0)}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=.35,n.connect(e.destination),this.masterGain=n;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=340,i.Q.value=1.4;const r=e.createGain();r.gain.value=0,i.connect(r),r.connect(n),this.motorOscs=[];const o=["sawtooth","triangle","sawtooth","triangle"];for(let p=0;p<4;p++){const g=e.createOscillator();g.type=o[p],g.frequency.value=110+p*3,g.connect(i),g.start(),this.motorOscs.push(g)}this.motorFilter=i,this.motorGain=r;const a=e.sampleRate*2,l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let p=0;p<a;p++)c[p]=Math.random()*2-1;const d=e.createBufferSource();d.buffer=l,d.loop=!0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=480,h.Q.value=.8;const f=e.createGain();f.gain.value=0,d.connect(h),h.connect(f),f.connect(n),d.start(),this.windFilter=h,this.windGain=f,this.initialized=!0}catch{}}update(t,e,n,i,r=0){if(!this.initialized||!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime,a=e.soundEnabled&&!i;if(this.masterGain.gain.setTargetAtTime(a?e.soundVolume*.45:0,o,.05),!a)return;const l=(t.motorRpms[0]+t.motorRpms[1]+t.motorRpms[2]+t.motorRpms[3])*.25;if(this.motorOscs.length===4&&this.motorFilter&&this.motorGain)if(t.crashed||!t.armed||l<.02)this.motorGain.gain.setTargetAtTime(0,o,.04);else{const c=t.flightMode==="acro"?1.38:t.flightMode==="sport"?1.15:.92,d=[1,1.018,1.99,2.025];for(let f=0;f<4;f++){const p=t.motorRpms[f],g=r*Math.sin(o*(34+f*7))*18,v=(92+p*355)*c*d[f]+g;this.motorOscs[f].frequency.setTargetAtTime(Math.max(40,v),o,.025)}this.motorFilter.frequency.setTargetAtTime(220+l*1550*c+r*320,o,.04);const h=t.grounded?.03:.065+l*.12+r*.03;this.motorGain.gain.setTargetAtTime(h,o,.04)}if(this.windGain&&this.windFilter){const c=t.velocity.clone().sub(t.windVector).length(),d=Math.min(1,c/30);this.windGain.gain.setTargetAtTime(d*.14,o,.06),this.windFilter.frequency.setTargetAtTime(300+d*1100,o,.06)}if(e.batterySimulation&&!t.crashed&&!t.grounded&&t.batteryPercent<20){this.lowBattBeepTimer+=n;const c=t.batteryPercent<10?.7:1.6;this.lowBattBeepTimer>=c&&(this.lowBattBeepTimer=0,this.playTone(t.batteryPercent<10?1320:980,.09,"sine",.18))}else this.lowBattBeepTimer=0}playArmChime(){[880,1174.66,1567.98].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.09,"sine",.24),n*75)})}playDisarmChime(){[1174.66,783.99].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.1,"sine",.18),n*85)})}playGateChime(t){const e=587+t%10*52;this.playTone(e,.12,"triangle",.28),setTimeout(()=>this.playTone(e*1.25,.16,"sine",.22),70)}playLapFanfare(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.18,"triangle",.26),n*85)})}playLandingSuccess(t){const e=t>=90?660:520;this.playTone(e,.14,"sine",.24),setTimeout(()=>this.playTone(e*1.5,.22,"sine",.22),90)}playCrash(){if(!this.initialized||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playTone(t,e,n,i){if(!this.initialized||!this.ctx||!this.masterGain)return;const r=this.ctx.currentTime,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(t,r),a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+e),o.connect(a),a.connect(this.masterGain),o.start(r),o.stop(r+e+.02)}}const En=[{id:"dronie",title:"1. Dronie Pull-Back Reveal",difficulty:"Beginner",summary:"Start near the Lighthouse and glide smoothly backward & upward to reveal the wide landscape.",stickTip:"Left Stick slightly UP (climb) + Right Stick smoothly BACK (pull away). Keep Lighthouse centered!",startPosition:new _(0,14,-30),startYawRad:0,startGimbalDeg:-5,subjectPosition:new _(0,22,-48),waypoints:[new _(0,14,-30),new _(0,20,-18),new _(0,27,-6),new _(0,34,8)],corridorToleranceM:6.5},{id:"parallax_slide",title:"2. Lateral Parallax Slide",difficulty:"Beginner",summary:"Execute a silky sideways truck shot past the bridge arches while keeping the Lighthouse framed.",stickTip:"Hold steady gentle Right Stick RIGHT (Roll) at constant altitude. Avoid jerky pitch or throttle!",startPosition:new _(-28,12,-16),startYawRad:0,startGimbalDeg:-6,subjectPosition:new _(0,16,-48),waypoints:[new _(-28,12,-16),new _(-10,12,-16),new _(10,12,-16),new _(28,12,-16)],corridorToleranceM:5.5},{id:"tilt_reveal",title:"3. Top-Down Gimbal Reveal",difficulty:"Intermediate",summary:"Fly steadily forward at altitude while slowly tilting the camera gimbal from straight down (-80°) up to the horizon (0°).",stickTip:"Push Right Stick gently FORWARD + slowly scroll Gimbal Dial UP (or hold E) from -80° to 0°.",startPosition:new _(0,26,-6),startYawRad:0,startGimbalDeg:-80,subjectPosition:new _(0,24,-48),waypoints:[new _(0,26,-6),new _(0,26,-24),new _(0,26,-42),new _(0,26,-62)],gimbalTargetStartDeg:-80,gimbalTargetEndDeg:0,corridorToleranceM:6},{id:"orbit",title:"4. 360° Lighthouse Orbit (POI)",difficulty:"Intermediate",summary:"Master the #1 DJI cinematic skill: fly a smooth 360° circle around the Lighthouse while keeping it dead-center.",stickTip:"Roll RIGHT + counter Yaw LEFT simultaneously (or Roll LEFT + Yaw RIGHT). Feather both sticks smoothly!",startPosition:new _(0,17,-26),startYawRad:0,startGimbalDeg:-10,subjectPosition:new _(0,20,-48),waypoints:[],isOrbit:!0,orbitCenter:new _(0,17,-48),orbitRadius:22,orbitAltitude:17,corridorToleranceM:6.5},{id:"arch_crane",title:"5. Arch Thread & Crane Rise",difficulty:"Pro",summary:"Glide low underneath the West Bridge Arch, then rise smoothly like a cinema crane while framing the Lighthouse.",stickTip:"Thread straight under the arch (4.5m alt), then smoothly climb + Yaw RIGHT to reveal the Lighthouse.",startPosition:new _(-34,4.5,-10),startYawRad:0,startGimbalDeg:0,subjectPosition:new _(0,22,-48),waypoints:[new _(-34,4.5,-10),new _(-34,4.5,-28),new _(-30,9,-46),new _(-20,19,-54),new _(-12,26,-56)],corridorToleranceM:5.5}],qa="dji_drone_sim_cine_grades_v1";class Um{constructor(t){C(this,"guideGroup",new Ie);C(this,"pathCurve",null);C(this,"paceOrb",null);C(this,"subjectRing",null);C(this,"activeLesson",null);C(this,"progress",0);C(this,"completed",!1);C(this,"grade",null);C(this,"bestGrades",{});C(this,"orbitPrevAngle",null);C(this,"orbitAccumulatedRad",0);C(this,"sampleTime",0);C(this,"framingWeightedSum",0);C(this,"pathWeightedSum",0);C(this,"smoothnessPenalty",0);C(this,"prevInputVec",new oe);C(this,"hasPrevInput",!1);C(this,"currentFramingQuality","great");C(this,"liveTip","");C(this,"tmpCamFwd",new _);C(this,"tmpToSubject",new _);t.add(this.guideGroup),this.loadBestGrades()}loadBestGrades(){try{const t=localStorage.getItem(qa);t&&(this.bestGrades=JSON.parse(t))}catch{}}saveBestGrades(){try{localStorage.setItem(qa,JSON.stringify(this.bestGrades))}catch{}}isActive(){return this.activeLesson!==null}getActiveLesson(){return this.activeLesson}getNextLessonId(){if(!this.activeLesson)return En[0].id;const t=En.findIndex(e=>e.id===this.activeLesson.id);return t<0?En[0].id:En[(t+1)%En.length].id}startLesson(t){const e=En.find(n=>n.id===t)??En[0];return this.activeLesson=e,this.progress=0,this.completed=!1,this.grade=null,this.orbitPrevAngle=null,this.orbitAccumulatedRad=0,this.sampleTime=0,this.framingWeightedSum=0,this.pathWeightedSum=0,this.smoothnessPenalty=0,this.hasPrevInput=!1,this.currentFramingQuality="great",this.liveTip=e.stickTip,this.buildVisualGuides(e),e}stop(){this.activeLesson=null,this.completed=!1,this.clearVisualGuides()}clearVisualGuides(){for(;this.guideGroup.children.length>0;)this.guideGroup.remove(this.guideGroup.children[0]);this.pathCurve=null,this.paceOrb=null,this.subjectRing=null}buildVisualGuides(t){this.clearVisualGuides();let e,n=!1;if(t.isOrbit&&t.orbitCenter&&t.orbitRadius){e=[];const c=32;for(let d=0;d<c;d++){const h=d/c*Math.PI*2;e.push(new _(t.orbitCenter.x+Math.sin(h)*t.orbitRadius,t.orbitAltitude??t.orbitCenter.y,t.orbitCenter.z+Math.cos(h)*t.orbitRadius))}n=!0}else e=t.waypoints.map(c=>c.clone());this.pathCurve=new Po(e,n,"catmullrom",.4);const i=new Xs(this.pathCurve,80,.22,8,n),r=new we({color:3718648,transparent:!0,opacity:.48});this.guideGroup.add(new ft(i,r));const o=n?12:6,a=new Hs(1.5,.08,8,24),l=new we({color:6809849,transparent:!0,opacity:.42});for(let c=1;c<=o;c++){const d=c/o,h=this.pathCurve.getPointAt(Math.min(.999,d)),f=this.pathCurve.getTangentAt(Math.min(.999,d)),p=new ft(a,l);p.position.copy(h),p.lookAt(h.clone().add(f)),this.guideGroup.add(p)}this.paceOrb=new ft(new Dn(.65,16,16),new we({color:16498468,transparent:!0,opacity:.85})),this.paceOrb.position.copy(this.pathCurve.getPointAt(.05)),this.guideGroup.add(this.paceOrb),this.subjectRing=new ft(new Hs(4.6,.14,10,36),new we({color:16096779,transparent:!0,opacity:.72})),this.subjectRing.rotation.x=Math.PI/2,this.subjectRing.position.copy(t.subjectPosition),this.guideGroup.add(this.subjectRing)}update(t,e,n,i,r){if(!this.activeLesson||!this.pathCurve)return{justCompleted:!1,state:this.getState()};const o=this.activeLesson;if(this.subjectRing){const v=1+.06*Math.sin(e*3.5);this.subjectRing.scale.set(v,v,1)}if(this.completed||n.crashed)return n.crashed&&(this.liveTip="Crashed! Press R or Restart Shot to try again."),{justCompleted:!1,state:this.getState()};let a=0,l=this.progress;if(o.isOrbit&&o.orbitCenter&&o.orbitRadius){const v=n.position.x-o.orbitCenter.x,m=n.position.z-o.orbitCenter.z,u=Math.atan2(v,m);if(this.orbitPrevAngle!==null){const x=Math.atan2(Math.sin(u-this.orbitPrevAngle),Math.cos(u-this.orbitPrevAngle));this.orbitAccumulatedRad+=x}this.orbitPrevAngle=u,l=j.clamp(Math.abs(this.orbitAccumulatedRad)/(Math.PI*2),0,1),this.progress=Math.max(this.progress,l);const y=Math.abs(Math.hypot(v,m)-o.orbitRadius),S=Math.abs(n.position.y-(o.orbitAltitude??o.orbitCenter.y));a=Math.hypot(y,S)}else{let v=this.progress,m=1/0;const u=60;for(let y=0;y<=u;y++){const S=y/u,P=this.pathCurve.getPointAt(S).distanceToSquared(n.position);P<m&&(m=P,v=S)}a=Math.sqrt(m),a<o.corridorToleranceM*2.2&&(this.progress=Math.max(this.progress,v))}if(this.paceOrb){const v=o.isOrbit?((this.orbitAccumulatedRad>=0?1:-1)*(this.progress+.09)+10)%1:Math.min(.99,this.progress+.08);this.paceOrb.position.copy(this.pathCurve.getPointAt(v))}this.tmpCamFwd.set(0,0,-1).applyQuaternion(i).normalize(),this.tmpToSubject.copy(o.subjectPosition).sub(n.position).normalize();const c=j.radToDeg(Math.acos(j.clamp(this.tmpCamFwd.dot(this.tmpToSubject),-1,1)));let d=100;if(o.gimbalTargetStartDeg!==void 0&&o.gimbalTargetEndDeg!==void 0){const v=j.lerp(o.gimbalTargetStartDeg,o.gimbalTargetEndDeg,this.progress),m=Math.abs(n.gimbalPitchDeg-v);d=j.clamp(100-Math.max(0,m-8)*2.4,15,100),this.currentFramingQuality=m<14?"great":m<28?"ok":"off"}else d=j.clamp(100-Math.max(0,c-10)*2.6,10,100),this.currentFramingQuality=c<15?"great":c<28?"ok":"off";const h=j.clamp(100-Math.max(0,a-1.2)*(75/o.corridorToleranceM),15,100);if(n.velocity.length()>.6||this.progress>.03){this.sampleTime+=t,this.framingWeightedSum+=d*t,this.pathWeightedSum+=h*t;const v=new oe(r.throttleRaw,r.yaw,r.pitch,r.roll);if(this.hasPrevInput&&t>.001){const m=v.x-this.prevInputVec.x,u=v.y-this.prevInputVec.y,y=v.z-this.prevInputVec.z,S=v.w-this.prevInputVec.w,x=Math.hypot(m,u,y,S)/t;x>2.4&&(this.smoothnessPenalty+=(x-2.4)*t*2.6)}this.prevInputVec.copy(v),this.hasPrevInput=!0}this.updateLiveTip(o,n,a,c);let g=!1;if(this.progress>=.96){this.progress=1,this.completed=!0,g=!0;const m=this.getState().overallScore;this.grade=m>=90?"S":m>=78?"A":m>=62?"B":"C";const u=this.bestGrades[o.id];(!u||m>u.score)&&(this.bestGrades[o.id]={grade:this.grade,score:m},this.saveBestGrades()),this.liveTip=`Shot complete! Cinematographer Grade: ${this.grade} (${m}%)`}return{justCompleted:g,state:this.getState()}}updateLiveTip(t,e,n,i){if(e.flightMode==="acro"){this.liveTip="Tip: Switch to CINE mode (1) for silky-smooth camera stabilization!";return}if(t.gimbalTargetStartDeg!==void 0&&t.gimbalTargetEndDeg!==void 0){const r=j.lerp(t.gimbalTargetStartDeg,t.gimbalTargetEndDeg,this.progress),o=r-e.gimbalPitchDeg;if(o>14){this.liveTip=`Scroll Gimbal Dial UP (or E) smoothly · Now ${Math.round(e.gimbalPitchDeg)}° → target ${Math.round(r)}°`;return}if(o<-14){this.liveTip=`Gimbal tilted up a bit early — tilt down slightly toward ${Math.round(r)}°`;return}this.liveTip=`Silky gimbal reveal! Keep gliding forward (${Math.round(this.progress*100)}%)`;return}if(n>t.corridorToleranceM){this.liveTip="Drift back toward the glowing blue flight rail & golden pace orb.";return}if(i>24){this.liveTip="Use gentle YAW + Gimbal pitch to bring the golden target ring back to center!";return}if(e.velocity.length()>7.5){this.liveTip="Slow down slightly — smooth, unhurried movement looks more cinematic!";return}if(this.progress<.08){this.liveTip=t.stickTip;return}this.liveTip=`Great framing & flow! Follow the golden orb (${Math.round(this.progress*100)}%)`}getState(){const t=this.sampleTime>.2?Math.round(this.framingWeightedSum/this.sampleTime):100,e=this.sampleTime>.2?Math.round(this.pathWeightedSum/this.sampleTime):100,n=Math.round(j.clamp(100-this.smoothnessPenalty,25,100)),i=Math.round(t*.42+n*.33+e*.25);return{active:this.activeLesson!==null,lesson:this.activeLesson,progress:this.progress,framingScore:t,smoothnessScore:n,pathScore:e,overallScore:i,framingQuality:this.currentFramingQuality,liveTip:this.liveTip,completed:this.completed,grade:this.grade,bestGrades:{...this.bestGrades}}}}class Nm{constructor(){C(this,"scenario","park");C(this,"gates",[]);C(this,"pads",[]);C(this,"activeGateIndex",0);C(this,"lapNumber",1);C(this,"currentLapTimeSec",0);C(this,"bestLapTimeSec",null);C(this,"lastSplitTimeSec",null);C(this,"raceRunning",!1);C(this,"prevDronePos",new _);C(this,"hasPrevPos",!1);C(this,"landingsCompleted",0);C(this,"bestLandingScore",0);C(this,"lastLandingScore",null);C(this,"lastLandingPadName",null)}configure(t,e,n){this.scenario=t,this.gates=e,this.pads=n,this.resetRun()}resetRun(){this.activeGateIndex=0,this.lapNumber=1,this.currentLapTimeSec=0,this.lastSplitTimeSec=null,this.raceRunning=!1,this.hasPrevPos=!1}getStatus(){return{scenario:this.scenario,activeGateIndex:this.activeGateIndex,totalGates:this.gates.length,lapNumber:this.lapNumber,currentLapTimeSec:this.currentLapTimeSec,bestLapTimeSec:this.bestLapTimeSec,lastSplitTimeSec:this.lastSplitTimeSec,raceRunning:this.raceRunning,landingsCompleted:this.landingsCompleted,bestLandingScore:this.bestLandingScore,lastLandingScore:this.lastLandingScore,lastLandingPadName:this.lastLandingPadName}}getActiveGate(){return this.gates.length===0?null:this.gates[this.activeGateIndex]??null}update(t,e,n,i){const r=[];if(this.raceRunning&&(this.currentLapTimeSec+=t),this.gates.length>0&&this.hasPrevPos){const o=this.gates[this.activeGateIndex],a=this.prevDronePos.clone().sub(o.position),l=e.clone().sub(o.position),c=a.dot(o.normal),d=l.dot(o.normal);if(c<=0&&d>0||c>=0&&d<0){const h=Math.abs(c-d)||1e-6,f=Math.abs(c)/h,g=this.prevDronePos.clone().lerp(e,f).sub(o.position),v=Math.abs(g.dot(o.right)),m=Math.abs(g.dot(o.up));if(v<=o.width*.54&&m<=o.height*.54){!this.raceRunning&&this.activeGateIndex===0&&(this.raceRunning=!0,this.currentLapTimeSec=0),this.lastSplitTimeSec=this.currentLapTimeSec;const u=this.activeGateIndex+1;if(this.activeGateIndex+=1,this.activeGateIndex>=this.gates.length){const y=this.currentLapTimeSec,S=this.bestLapTimeSec===null||y<this.bestLapTimeSec;S&&(this.bestLapTimeSec=y),r.push({type:"lap_complete",title:S?`NEW BEST LAP! ${y.toFixed(2)}s`:`LAP ${this.lapNumber} COMPLETE`,subtitle:`Time: ${y.toFixed(2)}s · Best: ${this.bestLapTimeSec.toFixed(2)}s`,gateIndex:u}),this.lapNumber+=1,this.activeGateIndex=0,this.currentLapTimeSec=0}else r.push({type:"gate_passed",title:`GATE ${u} / ${this.gates.length}`,subtitle:`Split ${this.currentLapTimeSec.toFixed(2)}s`,gateIndex:u})}}}if(this.prevDronePos.copy(e),this.hasPrevPos=!0,n)for(const o of this.pads){const a=Math.hypot(e.x-o.position.x,e.z-o.position.z),l=Math.abs(e.y-(o.position.y+.12));if(a<=o.radius&&l<.85){const c=Math.max(0,1-a/o.radius),d=j.clamp(1-Math.max(0,i-.8)/4.2,.4,1),h=Math.round((c*.78+d*.22)*100);this.landingsCompleted+=1,this.lastLandingScore=h,this.lastLandingPadName=o.name,h>this.bestLandingScore&&(this.bestLandingScore=h);const f=h>=92?"BULLSEYE!":h>=75?"CLEAN LANDING":"TOUCHDOWN";r.push({type:"landing_scored",title:`${f} · ${h}%`,subtitle:`${o.name} (${a.toFixed(2)}m from center · ${i.toFixed(1)} m/s)`,score:h});break}}return r}}const Cr="dji_drone_sim_controller_config_v3";function re(s,t=!1){return{axisIndex:s,min:-1,center:0,max:1,inverted:t}}function ue(s){return s>=0?{type:"gamepad_button",index:s}:{type:"none"}}function Fi(s={}){return{rth:{type:"none"},reset:{type:"none"},cameraToggle:{type:"none"},gimbalUp:{type:"none"},gimbalDown:{type:"none"},gimbalSnap:{type:"none"},quickFlip:{type:"none"},turtleFlip:{type:"none"},modeNormal:{type:"none"},modeSport:{type:"none"},modeAcro:{type:"none"},pause:{type:"none"},...s}}function Oi(s){if(s.type==="none")return"Bind";if(s.type==="gamepad_button")return`Btn ${s.index}`;if(s.type==="gamepad_button_neither")return`Mid (!B${s.indexA}&!B${s.indexB})`;if(s.type==="gamepad_axis"){const e=s.targetValue>.3?"+":s.targetValue<-.3?"−":"0";return`Axis ${s.index} (${e})`}if(s.type==="hid_masked_val")return`HID[${s.byteIndex}]=0x${s.value.toString(16)}`;const t=Math.round(Math.log2(s.bitMask));return`HID[${s.byteIndex}].b${t}`}function fi(s,t="mode2"){let e,n,i,r,o,a,l=!1,c=Fi();s==="dji_fpv_rc3"?(i=re(0,!1),r=re(1,!1),n=re(2,!1),e=re(3,!1),o=re(4,!1),a=re(-1,!1),l=!0,c=Fi({cameraToggle:ue(0),reset:ue(1),quickFlip:ue(2),rth:ue(3),modeNormal:ue(4),modeSport:ue(5),modeAcro:ue(6)})):s==="dji_fpv_rc3_std"?(e=re(0,!1),n=re(1,!0),i=re(2,!1),r=re(3,!0),o=re(-1,!1),a=re(-1,!1),l=!0,c=Fi({cameraToggle:ue(0),reset:ue(1),quickFlip:ue(2),rth:ue(3),pause:ue(9)})):s==="dji_fpv_rc2"?(i=re(0,!1),r=re(1,!1),n=re(2,!1),e=re(3,!1),o=re(4,!1),a=re(-1,!1),l=!1,c=Fi({cameraToggle:ue(0),reset:ue(1),quickFlip:ue(2),rth:ue(3)})):(e=re(0,!1),n=re(1,!0),i=re(2,!1),r=re(3,!0),o=re(-1,!1),a=re(-1,!1),l=!0,c=Fi({cameraToggle:ue(1),rth:ue(2),reset:ue(3),quickFlip:ue(0),pause:ue(9)}));const d=Fl(t,e,n,i,r,o,a);return{preset:s,stickMode:t,throttleSelfCentering:l,deadzone:.04,stabilizedExpo:.25,acroRates:{rollMaxDegPerSec:720,pitchMaxDegPerSec:720,yawMaxDegPerSec:540,expo:.35},axes:d,buttons:c}}function Fl(s,t,e,n,i,r,o){return s==="mode1"?{throttle:{...i},yaw:{...t},pitch:{...e},roll:{...n},gimbal:{...r},modeSwitch:{...o}}:s==="mode3"?{throttle:{...i},yaw:{...n},pitch:{...e},roll:{...t},gimbal:{...r},modeSwitch:{...o}}:{throttle:{...e},yaw:{...t},pitch:{...i},roll:{...n},gimbal:{...r},modeSwitch:{...o}}}function Fm(s,t){if(s.stickMode===t)return s;let e,n,i,r;return s.stickMode==="mode1"?(e=s.axes.yaw,n=s.axes.pitch,i=s.axes.roll,r=s.axes.throttle):s.stickMode==="mode3"?(e=s.axes.roll,n=s.axes.pitch,i=s.axes.yaw,r=s.axes.throttle):(e=s.axes.yaw,n=s.axes.throttle,i=s.axes.roll,r=s.axes.pitch),{...s,stickMode:t,axes:Fl(t,e,n,i,r,s.axes.gimbal,s.axes.modeSwitch)}}function ws(s,t,e){const n=Math.max(-1,Math.min(1,s)),i=Math.abs(n);if(i<=t)return 0;const r=Math.sign(n),o=(i-t)/(1-t),a=o*(1-e)+o*o*o*e;return r*Math.max(0,Math.min(1,a))}function Ol(s,t){const e=Math.max(.05,t.max-t.center),n=Math.max(.05,t.center-t.min);let i=s>=t.center?(s-t.center)/e:(s-t.center)/n;return i=Math.max(-1,Math.min(1,i)),t.inverted?-i:i}class Om{constructor(){C(this,"config");C(this,"keysPressed",new Set);C(this,"keyJustPressed",new Set);C(this,"prevTriggerStates",{});C(this,"rthHoldSec",0);C(this,"rthHoldTriggered",!1);C(this,"prevModeSwitchZone",null);C(this,"keyboardAcroThrottle",0);C(this,"activeGamepadIndex",null);C(this,"hasAutoDetectedPreset",!1);C(this,"recordingMinMax",!1);C(this,"recordedMin",[]);C(this,"recordedMax",[]);C(this,"hidDevice",null);C(this,"hidReportsById",new Map);C(this,"hidStatus",{supported:typeof navigator<"u"&&"hid"in navigator,connected:!1,deviceName:"",vendorId:0,productId:0,lastReportId:0,lastReportBytes:[],lastReportHex:"",reportCount:0});C(this,"onConfigChangedCallbacks",[]);this.config=this.loadConfig(),this.bindWindowEvents()}bindWindowEvents(){window.addEventListener("keydown",t=>{var i;const e=(i=t.target)==null?void 0:i.tagName;if(e==="INPUT"||e==="SELECT"||e==="TEXTAREA")return;const n=t.code;(n==="Space"||n==="ArrowUp"||n==="ArrowDown"||n==="ArrowLeft"||n==="ArrowRight")&&t.preventDefault(),this.keysPressed.has(n)||this.keyJustPressed.add(n),this.keysPressed.add(n)}),window.addEventListener("keyup",t=>{this.keysPressed.delete(t.code)}),window.addEventListener("blur",()=>{this.keysPressed.clear()}),window.addEventListener("gamepadconnected",t=>{const e=t.gamepad;this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e)}),window.addEventListener("gamepaddisconnected",t=>{this.activeGamepadIndex===t.gamepad.index&&(this.activeGamepadIndex=null)})}autoDetectPresetIfFresh(t){if(this.hasAutoDetectedPreset||localStorage.getItem(Cr))return;this.hasAutoDetectedPreset=!0;const e=t.id.toLowerCase();if(e.includes("dji")||e.includes("2ca3"))if(t.mapping==="standard")this.setConfig(fi("dji_fpv_rc3_std",this.config.stickMode));else{const i=e.includes("controller 2")||e.includes("rc 2")||e.includes("rc2");this.setConfig(fi(i?"dji_fpv_rc2":"dji_fpv_rc3",this.config.stickMode))}else this.setConfig(fi("standard_gamepad",this.config.stickMode))}loadConfig(){try{const t=localStorage.getItem(Cr);if(t){const e=JSON.parse(t),n=fi("dji_fpv_rc3");return{...n,...e,acroRates:{...n.acroRates,...e.acroRates??{}},axes:{...n.axes,...e.axes??{}},buttons:{...n.buttons,...e.buttons??{}}}}}catch{}return fi("dji_fpv_rc3")}saveConfig(){try{localStorage.setItem(Cr,JSON.stringify(this.config))}catch{}}getConfig(){return this.config}setConfig(t){this.config=t,this.saveConfig();for(const e of this.onConfigChangedCallbacks)e(this.config)}onConfigChanged(t){return this.onConfigChangedCallbacks.push(t),()=>{this.onConfigChangedCallbacks=this.onConfigChangedCallbacks.filter(e=>e!==t)}}applyPreset(t){this.setConfig(fi(t,this.config.stickMode))}setStickMode(t){this.setConfig(Fm(this.config,t))}getGamepadSnapshot(){const t=navigator.getGamepads?navigator.getGamepads():[];let e=null;if(this.activeGamepadIndex!==null&&t[this.activeGamepadIndex]&&(e=t[this.activeGamepadIndex]),!e){for(const r of t)if(r&&r.connected){const o=r.id.toLowerCase();if(o.includes("dji")||o.includes("2ca3")){e=r;break}e||(e=r)}e&&(this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e))}if(!e)return{connected:!1,id:"No Controller Detected (Keyboard Active)",mapping:"",index:-1,isDJI:!1,axes:[],buttons:[]};const n=e.id.toLowerCase(),i=n.includes("dji")||n.includes("2ca3");return{connected:!0,id:e.id,mapping:e.mapping||"raw-hid",index:e.index,isDJI:i,axes:Array.from(e.axes),buttons:e.buttons.map(r=>({pressed:r.pressed,value:r.value}))}}captureCenters(){const t=this.getGamepadSnapshot();if(!t.connected)return!1;const e={...this.config,axes:{...this.config.axes}},n=["throttle","yaw","pitch","roll","gimbal"];for(const i of n){const r=e.axes[i];r.axisIndex>=0&&r.axisIndex<t.axes.length&&(i==="throttle"&&!e.throttleSelfCentering?e.axes[i]={...r,center:(r.min+r.max)*.5}:e.axes[i]={...r,center:t.axes[r.axisIndex]})}return this.setConfig(e),!0}startMinMaxRecording(){const t=this.getGamepadSnapshot();return t.connected?(this.recordingMinMax=!0,this.recordedMin=t.axes.map(e=>e),this.recordedMax=t.axes.map(e=>e),!0):!1}isRecordingMinMax(){return this.recordingMinMax}getRecordedBounds(){return{min:this.recordedMin,max:this.recordedMax}}stopAndApplyMinMaxRecording(){if(!this.recordingMinMax)return!1;this.recordingMinMax=!1;const t={...this.config,axes:{...this.config.axes}},e=["throttle","yaw","pitch","roll","gimbal","modeSwitch"];for(const n of e){const i=t.axes[n],r=i.axisIndex;if(r>=0&&r<this.recordedMin.length){const o=this.recordedMin[r],a=this.recordedMax[r];if(a-o>.35){const l=n==="throttle"&&!t.throttleSelfCentering?(o+a)*.5:Math.max(o,Math.min(a,i.center));t.axes[n]={...i,min:o,max:a,center:l}}}}return this.setConfig(t),!0}getWebHIDStatus(){return{...this.hidStatus}}async connectWebHID(){if(!("hid"in navigator)||!navigator.hid)return this.getWebHIDStatus();try{let t=await navigator.hid.requestDevice({filters:[{vendorId:11427}]});if(t.length||(t=await navigator.hid.requestDevice({filters:[]})),!t.length)return this.getWebHIDStatus();const e=t[0];e.opened||await e.open(),this.hidDevice=e,this.hidReportsById.clear(),this.hidStatus={supported:!0,connected:!0,deviceName:e.productName||"USB HID Device",vendorId:e.vendorId,productId:e.productId,lastReportId:0,lastReportBytes:[],lastReportHex:"Waiting for packets...",reportCount:0},e.addEventListener("inputreport",n=>{const i=Array.from(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength));this.hidReportsById.set(n.reportId,i);const r=i.slice(0,24).map(o=>o.toString(16).padStart(2,"0")).join(" ");this.hidStatus.lastReportId=n.reportId,this.hidStatus.lastReportBytes=i,this.hidStatus.lastReportHex=`ID 0x${n.reportId.toString(16).padStart(2,"0")}: ${r}`,this.hidStatus.reportCount+=1})}catch(t){console.warn("WebHID connection cancelled or failed:",t)}return this.getWebHIDStatus()}disconnectWebHID(){this.hidDevice&&this.hidDevice.opened&&this.hidDevice.close(),this.hidDevice=null,this.hidReportsById.clear(),this.hidStatus.connected=!1}getWebHIDReportsSnapshot(){const t=new Map;for(const[e,n]of this.hidReportsById.entries())t.set(e,[...n]);return t}isTriggerActive(t,e){if(t.type==="none")return!1;if(t.type==="gamepad_button"){if(!e.connected||t.index<0||t.index>=e.buttons.length)return!1;const n=e.buttons[t.index];return n.pressed||n.value>.5}if(t.type==="gamepad_button_neither"){if(!e.connected)return!1;const n=e.buttons[t.indexA],i=e.buttons[t.indexB],r=n?n.pressed||n.value>.5:!1,o=i?i.pressed||i.value>.5:!1;return!r&&!o}if(t.type==="gamepad_axis")return!e.connected||t.index<0||t.index>=e.axes.length?!1:Math.abs(e.axes[t.index]-t.targetValue)<.35;if(t.type==="hid_bit"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.bitMask)!==0===t.expectedSet}if(t.type==="hid_masked_val"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.mask)===t.value}return!1}resetKeyboardThrottle(){this.keyboardAcroThrottle=0}poll(t,e){const n=this.getGamepadSnapshot();if(this.recordingMinMax&&n.connected)for(let y=0;y<n.axes.length;y++)this.recordedMin[y]===void 0?(this.recordedMin[y]=n.axes[y],this.recordedMax[y]=n.axes[y]):(this.recordedMin[y]=Math.min(this.recordedMin[y],n.axes[y]),this.recordedMax[y]=Math.max(this.recordedMax[y],n.axes[y]));const i={reset:this.keyJustPressed.has("KeyR"),rth:this.keyJustPressed.has("KeyH"),rthShortTap:!1,cameraToggle:this.keyJustPressed.has("KeyC"),gimbalSnap:this.keyJustPressed.has("KeyX"),cycleNdFilter:this.keyJustPressed.has("KeyN"),armToggle:this.keyJustPressed.has("Enter"),pause:this.keyJustPressed.has("KeyP"),turtleFlip:this.keyJustPressed.has("KeyT"),quickFlip:this.keyJustPressed.has("KeyF")?"frontflip":this.keyJustPressed.has("KeyG")?"backflip":this.keyJustPressed.has("KeyV")?"roll_right":null,modeSelect:null,brakePressed:this.keysPressed.has("Space")};if(this.keyJustPressed.has("Digit1")?i.modeSelect="cine":this.keyJustPressed.has("Digit2")?i.modeSelect="normal":this.keyJustPressed.has("Digit3")?i.modeSelect="sport":this.keyJustPressed.has("Digit4")&&(i.modeSelect="acro"),this.keyJustPressed.clear(),n.connected||this.hidStatus.connected){const y=x=>{const P=this.isTriggerActive(this.config.buttons[x],n),A=this.prevTriggerStates[x]??!1;return this.prevTriggerStates[x]=P,P&&!A};if(y("reset")&&(i.reset=!0),y("cameraToggle")&&(i.cameraToggle=!0),y("gimbalSnap")&&(i.gimbalSnap=!0),y("pause")&&(i.pause=!0),y("quickFlip")&&(i.quickFlip="frontflip"),y("turtleFlip")&&(i.turtleFlip=!0),y("modeNormal")&&(i.modeSelect="normal"),y("modeSport")&&(i.modeSelect="sport"),y("modeAcro")&&(i.modeSelect="acro"),this.config.buttons.modeSport.type==="none"&&this.config.buttons.modeNormal.type!=="none"&&this.config.buttons.modeAcro.type!=="none"){const x=this.isTriggerActive(this.config.buttons.modeNormal,n),P=this.isTriggerActive(this.config.buttons.modeAcro,n),A=!x&&!P,R=this.prevTriggerStates.modeSport??!1;this.prevTriggerStates.modeSport=A,A&&!R&&(i.modeSelect="sport")}this.isTriggerActive(this.config.buttons.rth,n)?(this.rthHoldSec+=t,i.brakePressed=!0,this.rthHoldSec>=.55&&!this.rthHoldTriggered&&(i.rth=!0,this.rthHoldTriggered=!0)):(this.rthHoldSec>.03&&!this.rthHoldTriggered&&(i.rthShortTap=!0,e==="acro"&&(i.modeSelect="normal")),this.rthHoldSec=0,this.rthHoldTriggered=!1)}const r=(this.keysPressed.has("KeyW")?1:0)-(this.keysPressed.has("KeyS")?1:0),o=(this.keysPressed.has("KeyD")?1:0)-(this.keysPressed.has("KeyA")?1:0),a=(this.keysPressed.has("ArrowUp")||this.keysPressed.has("KeyI")?1:0)-(this.keysPressed.has("ArrowDown")||this.keysPressed.has("KeyK")?1:0),l=(this.keysPressed.has("ArrowRight")||this.keysPressed.has("KeyL")?1:0)-(this.keysPressed.has("ArrowLeft")||this.keysPressed.has("KeyJ")?1:0),c=(this.isTriggerActive(this.config.buttons.gimbalUp,n)?1:0)-(this.isTriggerActive(this.config.buttons.gimbalDown,n)?1:0),d=(this.keysPressed.has("KeyE")?1:0)-(this.keysPressed.has("KeyQ")?1:0),h=r!==0||o!==0||a!==0||l!==0;if(n.connected&&!h){const y=this.config,S=_t=>{const It=y.axes[_t];return It.axisIndex<0||It.axisIndex>=n.axes.length?null:Ol(n.axes[It.axisIndex],It)},x=S("throttle")??(y.throttleSelfCentering?0:-1),P=S("yaw")??0,A=S("pitch")??0,R=S("roll")??0,L=S("gimbal"),T=S("modeSwitch"),b=e==="acro"?y.acroRates.expo:y.stabilizedExpo,D=ws(P,y.deadzone,b),z=ws(A,y.deadzone,b),O=ws(R,y.deadzone,b);let X,q;y.throttleSelfCentering?(X=ws(x,y.deadzone,.15),q=Math.max(0,Math.min(1,(X+1)*.5))):(X=x,q=Math.max(0,Math.min(1,(x+1)*.5)));let V=null;T!==null&&(T<-.35?V="normal":T>.35?V="acro":V="sport",this.prevModeSwitchZone!==null&&V!==this.prevModeSwitchZone&&(i.modeSelect=V),this.prevModeSwitchZone=V);const{leftStickX:Z,leftStickY:G,rightStickX:nt,rightStickY:st}=Ya(y.stickMode,X,P,A,R);return{input:{throttleRaw:X,throttle01:q,yaw:D,pitch:z,roll:O,gimbalDelta:d!==0?d:c,gimbalAbsolute:L,leftStickX:Z,leftStickY:G,rightStickX:nt,rightStickY:st,modeSwitchMode:V,source:"gamepad"},actions:i,gamepad:n}}e==="acro"?i.brakePressed?this.keyboardAcroThrottle=0:this.keyboardAcroThrottle=Math.max(0,Math.min(1,this.keyboardAcroThrottle+r*t*.65)):this.keyboardAcroThrottle=.35;const f=e==="acro"?this.keyboardAcroThrottle*2-1:r,p=e==="acro"?this.keyboardAcroThrottle:Math.max(0,Math.min(1,(r+1)*.5)),{leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:u}=Ya(this.config.stickMode,f,o,a,l);return{input:{throttleRaw:f,throttle01:p,yaw:o,pitch:a,roll:l,gimbalDelta:d,gimbalAbsolute:null,leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:u,modeSwitchMode:null,source:"keyboard"},actions:i,gamepad:n}}}function Ya(s,t,e,n,i){return s==="mode1"?{leftStickX:e,leftStickY:n,rightStickX:i,rightStickY:t}:s==="mode3"?{leftStickX:i,leftStickY:n,rightStickX:e,rightStickY:t}:{leftStickX:e,leftStickY:t,rightStickX:i,rightStickY:n}}const Vi={avata2:{id:"avata2",name:"DJI Avata 2",shortName:"Avata 2",summary:"N: 8 m/s · S: 16 m/s · M: 27 m/s (60 mph) · 377g",weightGrams:377,batteryLabel:"4S LI-ION BATTERY",batteryFullVolts:17,batteryEmptyVolts:13.2,batteryInternalResistance:.028,windSensitivity:1,acroMaxTwr:3.3,acroMaxSpeedMs:27,acroDragLinear:.3,acroDragQuad:.022,motorTauSec:.04,stabilized:{cine:{maxTiltRad:j.degToRad(14),maxHorizSpeed:5,maxClimbSpeed:3,maxDescentSpeed:3,maxYawRateRad:j.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:8},normal:{maxTiltRad:j.degToRad(24),maxHorizSpeed:8,maxClimbSpeed:6,maxDescentSpeed:6,maxYawRateRad:j.degToRad(105),horizResponsiveness:4.8,brakeDamping:5,attitudeGain:10.5},sport:{maxTiltRad:j.degToRad(38),maxHorizSpeed:16,maxClimbSpeed:9,maxDescentSpeed:9,maxYawRateRad:j.degToRad(170),horizResponsiveness:6.4,brakeDamping:3.2,attitudeGain:13}}},neo:{id:"neo",name:"DJI Neo",shortName:"DJI Neo",summary:"N: 6 m/s · S: 8 m/s · M: 16 m/s (36 mph) · 135g",weightGrams:135,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.6,batteryEmptyVolts:6.8,batteryInternalResistance:.022,windSensitivity:1.55,acroMaxTwr:2.5,acroMaxSpeedMs:16,acroDragLinear:.42,acroDragQuad:.038,motorTauSec:.032,stabilized:{cine:{maxTiltRad:j.degToRad(12),maxHorizSpeed:3.5,maxClimbSpeed:2,maxDescentSpeed:2,maxYawRateRad:j.degToRad(45),horizResponsiveness:3.2,brakeDamping:6,attitudeGain:8.5},normal:{maxTiltRad:j.degToRad(20),maxHorizSpeed:6,maxClimbSpeed:2,maxDescentSpeed:2,maxYawRateRad:j.degToRad(95),horizResponsiveness:4.5,brakeDamping:5.5,attitudeGain:10.5},sport:{maxTiltRad:j.degToRad(28),maxHorizSpeed:8,maxClimbSpeed:3,maxDescentSpeed:2,maxYawRateRad:j.degToRad(145),horizResponsiveness:5.8,brakeDamping:4.2,attitudeGain:12}}},mini4pro:{id:"mini4pro",name:"DJI Mini 4 Pro",shortName:"Mini 4 Pro",summary:"C: 6 m/s · N: 12 m/s · S: 16 m/s (36 mph) · 249g",weightGrams:249,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.5,batteryEmptyVolts:6.6,batteryInternalResistance:.024,windSensitivity:1.15,acroMaxTwr:2.8,acroMaxSpeedMs:20,acroDragLinear:.34,acroDragQuad:.028,motorTauSec:.044,stabilized:{cine:{maxTiltRad:j.degToRad(15),maxHorizSpeed:6,maxClimbSpeed:3,maxDescentSpeed:3,maxYawRateRad:j.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:7.5},normal:{maxTiltRad:j.degToRad(30),maxHorizSpeed:12,maxClimbSpeed:5,maxDescentSpeed:5,maxYawRateRad:j.degToRad(110),horizResponsiveness:4.6,brakeDamping:4.8,attitudeGain:9.5},sport:{maxTiltRad:j.degToRad(35),maxHorizSpeed:16,maxClimbSpeed:5,maxDescentSpeed:5,maxYawRateRad:j.degToRad(150),horizResponsiveness:6,brakeDamping:3.5,attitudeGain:11.5}}},fpv5:{id:"fpv5",name:'DJI FPV / 5" O4 Freestyle',shortName:'DJI FPV / 5"',summary:"N: 15 m/s · S: 27 m/s · M: 39 m/s (87 mph) · 795g",weightGrams:795,batteryLabel:"6S LIPO BATTERY",batteryFullVolts:25.2,batteryEmptyVolts:21,batteryInternalResistance:.032,windSensitivity:.85,acroMaxTwr:5.2,acroMaxSpeedMs:39,acroDragLinear:.22,acroDragQuad:.014,motorTauSec:.034,stabilized:{cine:{maxTiltRad:j.degToRad(16),maxHorizSpeed:6.5,maxClimbSpeed:3.5,maxDescentSpeed:3,maxYawRateRad:j.degToRad(55),horizResponsiveness:3.4,brakeDamping:5.4,attitudeGain:8},normal:{maxTiltRad:j.degToRad(30),maxHorizSpeed:15,maxClimbSpeed:8,maxDescentSpeed:5,maxYawRateRad:j.degToRad(115),horizResponsiveness:5.2,brakeDamping:4.5,attitudeGain:10.5},sport:{maxTiltRad:j.degToRad(48),maxHorizSpeed:27,maxClimbSpeed:15,maxDescentSpeed:10,maxYawRateRad:j.degToRad(185),horizResponsiveness:7.2,brakeDamping:2.6,attitudeGain:14}}}},Re=9.81,Ts=.26,un=.12,Es=1/240;class zm{constructor(t=new _(0,0,0),e="avata2"){C(this,"state");C(this,"propwashIntensity",0);C(this,"armHoldProgress",0);C(this,"disarmHoldSec",0);C(this,"profile",Vi.avata2);C(this,"accumulator",0);C(this,"simTime",0);C(this,"wasGrounded",!0);C(this,"targetYawRad",0);C(this,"activeTrick",null);C(this,"tmpUp",new _);C(this,"tmpForward",new _);C(this,"tmpRight",new _);C(this,"tmpAccel",new _);C(this,"tmpRelVel",new _);C(this,"tmpDeltaQ",new en);C(this,"tmpAxis",new _);C(this,"tmpTargetQ",new en);C(this,"tmpEuler",new me(0,0,0,"YXZ"));this.profile=Vi[e],this.state=this.createInitialState(t)}setProfile(t){this.profile=Vi[t],this.state.batteryVoltage=this.profile.batteryEmptyVolts+(this.profile.batteryFullVolts-this.profile.batteryEmptyVolts)*Math.pow(this.state.batteryPercent/100,.82)}getProfile(){return this.profile}createInitialState(t,e=!1){return{position:new _(t.x,t.y+un,t.z),velocity:new _,quaternion:new en,angularVelocity:new _,motorRpms:e?[.12,.12,.12,.12]:[0,0,0,0],gimbalPitchDeg:0,batteryPercent:100,batteryVoltage:this.profile.batteryFullVolts,batteryTempC:22,batteryHealthLabel:"OPTIMAL",estimatedRemainingSec:960,currentAmps:e?2.4:.6,flightTimeSec:0,armed:e,crashed:!1,crashReason:"",grounded:!0,rthActive:!1,rthPhase:"idle",flightMode:"normal",homePosition:t.clone(),windVector:new _}}reset(t,e=!0,n=!1){const i=this.state.flightMode,r=t?t.clone():this.state.homePosition.clone();this.state=this.createInitialState(r,n),e&&(this.state.flightMode=i),this.accumulator=0,this.armHoldProgress=0,this.disarmHoldSec=0,this.wasGrounded=!0,this.targetYawRad=0,this.activeTrick=null}armMotors(){return this.state.crashed||this.state.armed?!1:(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,!0)}disarmMotors(){return!this.state.armed||!this.state.grounded?!1:(this.state.armed=!1,this.state.motorRpms=[0,0,0,0],this.armHoldProgress=0,this.disarmHoldSec=0,!0)}forceCrash(t){this.state.crashed||(this.state.crashed=!0,this.state.crashReason=t,this.state.rthActive=!1,this.state.rthPhase="idle",this.state.motorRpms=[0,0,0,0],this.state.velocity.multiplyScalar(.35),this.state.angularVelocity.set(4,3,-5))}teleportToPose(t,e,n){const i=this.state;i.position.copy(t),i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),this.targetYawRad=e,i.quaternion.setFromEuler(new me(0,e,0,"YXZ")),i.gimbalPitchDeg=n,i.crashed=!1,i.crashReason="",i.grounded=t.y<=un+.05,i.armed=!i.grounded,i.armed||(i.motorRpms=[0,0,0,0]),i.rthActive=!1,i.rthPhase="idle",i.batteryPercent=100,this.activeTrick=null,this.armHoldProgress=0,this.disarmHoldSec=0,this.wasGrounded=i.grounded}isPerformingTrick(){return this.activeTrick!==null}triggerQuickTrick(t){const e=this.state;if(e.crashed||e.grounded||e.position.y<1.8||this.activeTrick)return!1;e.rthActive=!1,e.rthPhase="idle",e.velocity.y=Math.max(e.velocity.y+3.6,4.2);const n=t==="frontflip"||t==="backflip"?new _(1,0,0):new _(0,0,1),i=t==="frontflip"||t==="roll_right"?-1:1;return this.activeTrick={type:t,elapsed:0,duration:.56,startQuat:e.quaternion.clone(),axis:n,direction:i},!0}turtleFlip(){const t=this.state;return t.crashed?(t.crashed=!1,t.crashReason="",this.tmpEuler.setFromQuaternion(t.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t.quaternion.setFromEuler(new me(0,this.targetYawRad,0,"YXZ")),t.angularVelocity.set(0,0,0),t.velocity.set(0,2.2,0),t.position.y=Math.max(t.position.y+.25,un+.25),t.grounded=!1,this.activeTrick=null,!0):!1}setFlightMode(t,e=20){this.state.flightMode!==t&&(this.state.flightMode=t,this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t==="acro"?(this.state.rthActive=!1,this.state.rthPhase="idle",this.state.gimbalPitchDeg=e):this.state.gimbalPitchDeg>20&&(this.state.gimbalPitchDeg=0))}snapGimbalAngle(){const t=this.state.gimbalPitchDeg;let e=0;return t>-20&&t<=10?e=-45:t<=-20&&t>-70?e=-90:t<=-70?e=20:e=0,this.state.gimbalPitchDeg=e,e}toggleRTH(){return this.state.crashed?!1:this.state.rthActive?(this.state.rthActive=!1,this.state.rthPhase="idle",!1):this.state.grounded&&this.state.position.distanceTo(this.state.homePosition)<2?!1:(this.state.rthActive=!0,this.state.rthPhase="ascending",this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,!0)}step(t,e,n,i,r,o=!1){const a=Math.min(t,.05);this.accumulator+=a;let l=!1,c=!1,d=!1,h=!1,f=0;if(this.updateGimbal(a,e),!this.state.crashed)if(!n.requireCscArm&&!this.state.armed)this.state.armed=!0,d=!0;else if(!this.state.armed&&this.state.grounded){const p=e.leftStickY<-.6&&e.leftStickX>.55&&e.rightStickY<-.6&&e.rightStickX<-.55,g=e.leftStickY<-.6&&e.leftStickX<-.55&&e.rightStickY<-.6&&e.rightStickX>.55,v=e.leftStickY<-.75&&e.rightStickY<-.75;p||g||v?(this.armHoldProgress=Math.min(1,this.armHoldProgress+a/.65),this.armHoldProgress>=1&&(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,d=!0)):this.armHoldProgress=Math.max(0,this.armHoldProgress-a*2.5)}else this.state.armed&&this.state.grounded&&n.requireCscArm?e.throttleRaw<-.78&&Math.abs(e.pitch)<.2&&Math.abs(e.roll)<.2?(this.disarmHoldSec+=a,this.disarmHoldSec>=1.6&&(this.state.armed=!1,this.disarmHoldSec=0,h=!0)):this.disarmHoldSec=0:this.disarmHoldSec=0;for(;this.accumulator>=Es;){const p=this.fixedSubStep(Es,e,n,i,r,o);p.justCrashed&&(l=!0),p.justLanded&&(c=!0,f=p.landingVerticalSpeed),this.accumulator-=Es,this.simTime+=Es}return{justCrashed:l,justLanded:c,justArmed:d,justDisarmed:h,landingVerticalSpeed:f}}updateGimbal(t,e){const n=e.gimbalDelta!==0?e.gimbalDelta:e.gimbalAbsolute!==null&&Math.abs(e.gimbalAbsolute)>.06?e.gimbalAbsolute:0;if(n!==0){const i=this.state.flightMode==="acro"?45:25;this.state.gimbalPitchDeg=j.clamp(this.state.gimbalPitchDeg+n*68*t,-90,i)}}computeWind(t){if(t.windSpeed<=.01){this.state.windVector.set(0,0,0);return}const e=j.degToRad(t.windDirectionDeg),n=-Math.sin(e),i=Math.cos(e);let r=1,o=0,a=0;if(t.windGusts){const c=this.simTime;r=1+.24*Math.sin(c*.73)+.15*Math.sin(c*1.91+1.2)+.09*Math.cos(c*3.4),o=.18*Math.sin(c*1.13+.7)*t.windSpeed,a=.08*Math.sin(c*2.3+2.1)*t.windSpeed}const l=Math.max(0,t.windSpeed*r);this.state.windVector.set(n*l+-i*o,a,i*l+n*o)}fixedSubStep(t,e,n,i,r,o){const a=this.state;if(this.computeWind(n),!a.grounded&&!a.crashed&&(a.flightTimeSec+=t),a.rthActive&&(Math.abs(e.pitch)>.35||Math.abs(e.roll)>.35||Math.abs(e.yaw)>.45)&&(a.rthActive=!1,a.rthPhase="idle"),!a.armed&&!a.crashed){const R=1-Math.exp(-t/.14);for(let L=0;L<4;L++)a.motorRpms[L]=j.lerp(a.motorRpms[L],0,R),a.motorRpms[L]<.005&&(a.motorRpms[L]=0);return a.currentAmps=.6,a.velocity.multiplyScalar(.8),a.angularVelocity.set(0,0,0),this.propwashIntensity=0,{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0}}if(a.crashed)return a.motorRpms=[0,0,0,0],a.currentAmps=.8,this.tmpAccel.set(0,-Re,0),a.velocity.addScaledVector(this.tmpAccel,t),a.velocity.multiplyScalar(1-.5*t),a.angularVelocity.multiplyScalar(1-2.5*t),this.integratePose(t),this.resolveCollisions(r,!0),{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0};const l=n.batterySimulation&&a.batteryPercent<=.1?.25:n.batterySimulation&&a.batteryPercent<5?.65+.07*a.batteryPercent:1;let c=.15;this.activeTrick?c=this.stepQuickTrick(t):a.rthActive?c=this.stepRTH(t,l):a.flightMode==="acro"?c=this.stepAcro(t,e,i,l):c=this.stepStabilized(t,e,this.profile.stabilized[a.flightMode],o,l);const d=a.grounded&&c<.14?.14:j.clamp(c,.12,1),h=a.angularVelocity.x*.032,f=a.angularVelocity.z*.032,p=a.angularVelocity.y*.028,g=this.propwashIntensity*.08*Math.sin(this.simTime*48),v=1-Math.exp(-t/this.profile.motorTauSec),m=[j.clamp(d+h+f-p+g,.08,1),j.clamp(d+h-f+p-g,.08,1),j.clamp(d-h+f+p-g,.08,1),j.clamp(d-h-f-p+g,.08,1)];for(let R=0;R<4;R++)a.motorRpms[R]=j.lerp(a.motorRpms[R],m[R],v);const u=Math.hypot(a.velocity.x-a.windVector.x,a.velocity.z-a.windVector.z),y=Math.max(0,-a.velocity.y-2.4),S=a.grounded||a.crashed?0:j.clamp(y/5*(1-Math.min(1,u/4.2)),0,1);if(this.propwashIntensity=j.lerp(this.propwashIntensity,S,Math.min(1,t*8)),this.propwashIntensity>.05&&!a.grounded){const R=this.simTime;a.velocity.x+=Math.sin(R*23)*this.propwashIntensity*.8*t,a.velocity.z+=Math.cos(R*19)*this.propwashIntensity*.8*t,a.flightMode==="acro"&&(a.angularVelocity.x+=Math.sin(R*31)*this.propwashIntensity*1.4*t,a.angularVelocity.z+=Math.cos(R*27)*this.propwashIntensity*1.4*t)}this.updateBattery(t,n),this.integratePose(t);const x=a.velocity.y,P=this.resolveCollisions(r,!1),A=!this.wasGrounded&&a.grounded&&!a.crashed;return this.wasGrounded=a.grounded,{justCrashed:P.crashedNow,justLanded:A,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:Math.abs(x)}}stepAcro(t,e,n,i){const r=this.state,o=-e.pitch*j.degToRad(n.pitchMaxDegPerSec),a=-e.yaw*j.degToRad(n.yawMaxDegPerSec),l=-e.roll*j.degToRad(n.rollMaxDegPerSec),c=j.clamp(e.throttle01,0,1);if(r.grounded&&c<.08)r.angularVelocity.multiplyScalar(1-Math.min(1,t*18)),this.tmpEuler.setFromQuaternion(r.quaternion,"YXZ"),this.tmpTargetQ.setFromEuler(new me(0,this.tmpEuler.y,0,"YXZ")),r.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*10));else{const m=1-Math.exp(-t/.042);r.angularVelocity.x=j.lerp(r.angularVelocity.x,o,m),r.angularVelocity.y=j.lerp(r.angularVelocity.y,a,m),r.angularVelocity.z=j.lerp(r.angularVelocity.z,l,m)}const d=.06+this.profile.acroMaxTwr*(.38*c+.62*c*c),h=Re*d*i;this.tmpUp.set(0,1,0).applyQuaternion(r.quaternion),this.tmpRelVel.copy(r.velocity).addScaledVector(r.windVector,-this.profile.windSensitivity);const f=this.tmpRelVel.length(),p=this.profile.acroDragLinear+this.profile.acroDragQuad*f;if(this.tmpAccel.copy(this.tmpUp).multiplyScalar(h).addScaledVector(this.tmpRelVel,-p),this.tmpAccel.y-=Re,r.position.y<1.5&&this.tmpUp.y>.5&&c>.12){const m=(1-r.position.y/1.5)*.15*Re;this.tmpAccel.y+=m}const g=Math.hypot(this.tmpRelVel.x,this.tmpRelVel.z);g>2&&this.tmpUp.y>.3&&(this.tmpAccel.y+=Math.min(.85,(g-2)*.06)*c),r.velocity.addScaledVector(this.tmpAccel,t);const v=Math.hypot(r.velocity.x,r.velocity.z);if(v>this.profile.acroMaxSpeedMs){const u=j.lerp(v,this.profile.acroMaxSpeedMs,Math.min(1,t*4))/v;r.velocity.x*=u,r.velocity.z*=u}return r.grounded&&r.velocity.y>.15&&(r.grounded=!1),Math.max(.14,c)}stepQuickTrick(t){const e=this.state,n=this.activeTrick;if(!n)return .35;n.elapsed+=t;const i=Math.min(1,n.elapsed/n.duration),r=i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,o=n.direction*Math.PI*2*r;this.tmpDeltaQ.setFromAxisAngle(n.axis,o),e.quaternion.copy(n.startQuat).multiply(this.tmpDeltaQ).normalize();const l=(1-Math.sin(i*Math.PI)*.72)*Re*1.15;e.velocity.y+=(l-Re)*t,e.velocity.x*=1-.35*t,e.velocity.z*=1-.35*t;const c=Math.PI*2/n.duration;return e.angularVelocity.copy(n.axis).multiplyScalar(n.direction*c),i>=1&&(this.activeTrick=null,this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,e.angularVelocity.set(0,0,0)),i>.75?.72:.28}stepStabilized(t,e,n,i,r){const o=this.state,l=-(i?0:e.yaw)*n.maxYawRateRad;this.targetYawRad+=l*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const c=i?0:e.pitch,d=i?0:e.roll,h=(this.tmpForward.x*c+this.tmpRight.x*d)*n.maxHorizSpeed,f=(this.tmpForward.z*c+this.tmpRight.z*d)*n.maxHorizSpeed,p=i?0:e.throttleRaw;let g=0;if(Math.abs(p)>.04&&(g=p>0?p*n.maxClimbSpeed:p*n.maxDescentSpeed),o.grounded&&g<=.05)return o.velocity.x*=1-Math.min(1,t*12),o.velocity.z*=1-Math.min(1,t*12),o.velocity.y=Math.min(0,o.velocity.y),this.tmpTargetQ.setFromEuler(new me(0,this.targetYawRad,0,"YXZ")),o.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*10)),o.angularVelocity.set(0,l*.2,0),.13;o.grounded&&g>.15&&(o.grounded=!1);const m=Math.hypot(c,d)>.05?n.horizResponsiveness:n.brakeDamping;let u=(h-o.velocity.x)*m,y=(f-o.velocity.z)*m;const S=Re*Math.tan(n.maxTiltRad)*r,x=Math.hypot(u,y);x>S&&(u=u/x*S,y=y/x*S);const P=this.profile.windSensitivity,A=(o.windVector.x-o.velocity.x)*.16*P,R=(o.windVector.z-o.velocity.z)*.16*P,L=u+A*.18,T=y+R*.18;let D=(g-o.velocity.y)*5.2+o.windVector.y*.25;r<.5&&(D=Math.min(D,-2.5)),D=j.clamp(D,-Re*.9,Re*2.2*r),o.velocity.x+=L*t,o.velocity.y+=D*t,o.velocity.z+=T*t;const z=L-A,O=T-R,X=z*this.tmpForward.x+O*this.tmpForward.z,q=z*this.tmpRight.x+O*this.tmpRight.z,V=j.clamp(-Math.atan2(X,Re+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad),Z=j.clamp(-Math.atan2(q,Re+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad);this.tmpEuler.set(V,this.targetYawRad,Z,"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),o.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*n.attitudeGain)),o.angularVelocity.set((V-this.tmpEuler.x)*2,l,(Z-this.tmpEuler.z)*2);const G=Math.hypot(z,Re+D,O)/Re;return j.clamp(.28+(G-.7)*.36,.15,.96)}stepRTH(t,e){const n=this.state,i=26,r=n.homePosition.x-n.position.x,o=n.homePosition.z-n.position.z,a=Math.hypot(r,o);let l=0,c=0,d=0;if(n.rthPhase==="ascending")n.position.y>=i-.8||a<3?n.rthPhase=a<1.2?"descending":"returning":c=5;else if(n.rthPhase==="returning")if(a<.75)n.rthPhase="descending";else{const m=Math.min(10,Math.max(1.5,a*.85));l=r/a*m,d=o/a*m;const u=Math.atan2(-r,-o),y=Math.atan2(Math.sin(u-this.targetYawRad),Math.cos(u-this.targetYawRad));this.targetYawRad+=j.clamp(y,-1.8*t,1.8*t)}else if(n.rthPhase==="descending"&&(l=r*1.4,d=o*1.4,c=n.position.y>3.5?-3:-1.4,n.grounded))return n.rthActive=!1,n.rthPhase="idle",.13;n.grounded&&c>.1&&(n.grounded=!1);const h=j.clamp((l-n.velocity.x)*3.5,-6,6),f=j.clamp((d-n.velocity.z)*3.5,-6,6),p=j.clamp((c-n.velocity.y)*4.5,-6,8*e);n.velocity.x+=h*t,n.velocity.y+=p*t,n.velocity.z+=f*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const g=h*this.tmpForward.x+f*this.tmpForward.z,v=h*this.tmpRight.x+f*this.tmpRight.z;return this.tmpEuler.set(j.clamp(-Math.atan2(g,Re),-.35,.35),this.targetYawRad,j.clamp(-Math.atan2(v,Re),-.35,.35),"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),n.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*8)),.42}integratePose(t){const e=this.state;e.position.addScaledVector(e.velocity,t);const n=460,i=Math.hypot(e.position.x,e.position.z);if(i>n){const r=n/i;e.position.x*=r,e.position.z*=r,e.velocity.x*=-.2,e.velocity.z*=-.2}if(e.position.y>260&&(e.position.y=260,e.velocity.y=Math.min(0,e.velocity.y)),!this.activeTrick&&(e.flightMode==="acro"||e.crashed)){const r=e.angularVelocity.length();r>1e-5&&(this.tmpAxis.copy(e.angularVelocity).divideScalar(r),this.tmpDeltaQ.setFromAxisAngle(this.tmpAxis,r*t),e.quaternion.multiply(this.tmpDeltaQ).normalize())}}updateBattery(t,e){const n=this.state,i=(n.motorRpms[0]+n.motorRpms[1]+n.motorRpms[2]+n.motorRpms[3])*.25,r=e.ambientTempC,o=Math.hypot(n.windVector.x,n.windVector.z),a=n.grounded?0:o*.85*this.profile.windSensitivity,l=Math.max(0,(12-n.batteryTempC)/17),c=Math.max(0,(n.batteryTempC-42)/18),d=this.profile.batteryInternalResistance*(1+l*.85+c*.15),h=n.armed?n.grounded?2.4:2.6+54*Math.pow(i,2.2)+a:.6;n.currentAmps=j.lerp(n.currentAmps,h,Math.min(1,t*8));const f=r+(n.armed?4:1)+n.currentAmps*.34,p=.045+Math.min(.12,n.velocity.length()*.005);n.batteryTempC=j.lerp(n.batteryTempC,f,Math.min(1,t*p));const g=1+l*.38+c*.14,v=n.currentAmps*g/1400*(100/60);e.batterySimulation&&!n.grounded&&n.armed&&(n.batteryPercent=Math.max(0,n.batteryPercent-v*t));const m=Math.max(.04,v);n.estimatedRemainingSec=Math.min(3600,n.batteryPercent/m),n.batteryPercent<20?n.batteryHealthLabel="LOW BATT":n.batteryTempC<8?n.batteryHealthLabel="COLD BATT":n.batteryTempC>46?n.batteryHealthLabel="HIGH TEMP":o>7.5&&!n.grounded?n.batteryHealthLabel="WIND LOAD":n.batteryHealthLabel="OPTIMAL";const u=this.profile.batteryFullVolts-this.profile.batteryEmptyVolts,y=this.profile.batteryEmptyVolts+u*Math.pow(n.batteryPercent/100,.82),S=n.currentAmps*d;n.batteryVoltage=Math.max(this.profile.batteryEmptyVolts*.84,y-S)}resolveCollisions(t,e){const n=this.state;let i=!1,r=!1;this.tmpUp.set(0,1,0).applyQuaternion(n.quaternion);const o=(a,l)=>{if(e||n.crashed)return;n.crashed=!0,n.crashReason=a,n.rthActive=!1,n.rthPhase="idle",i=!0;const c=n.velocity.dot(l);c<0&&n.velocity.addScaledVector(l,-1.35*c),n.velocity.multiplyScalar(.55),n.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*14)};if(n.position.y<=un){n.position.y=un;const a=-n.velocity.y,l=Math.hypot(n.velocity.x,n.velocity.z),c=this.tmpUp.y>.72;e?(n.velocity.y<-.6?n.velocity.y=-n.velocity.y*.35:n.velocity.y=0,n.velocity.x*=.88,n.velocity.z*=.88,n.angularVelocity.multiplyScalar(.85)):!c&&(a>1.2||l>2.5||!n.grounded)?o("Inverted ground impact",new _(0,1,0)):a>6.8?o(`Hard landing (${a.toFixed(1)} m/s)`,new _(0,1,0)):(r=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}for(const a of t)if(a.type==="box"){const l=j.clamp(n.position.x,a.min.x,a.max.x),c=j.clamp(n.position.y,a.min.y,a.max.y),d=j.clamp(n.position.z,a.min.z,a.max.z),h=n.position.x-l,f=n.position.y-c,p=n.position.z-d,g=h*h+f*f+p*p;if(g<Ts*Ts)if(n.position.y>=a.max.y-.08&&n.position.x>=a.min.x-.05&&n.position.x<=a.max.x+.05&&n.position.z>=a.min.z-.05&&n.position.z<=a.max.z+.05&&n.velocity.y<=.5){n.position.y=a.max.y+un;const m=-n.velocity.y;!e&&(!this.tmpUp.y||this.tmpUp.y<=.72||m>6.8)?o(`Hard impact on ${a.label??"platform"}`,new _(0,1,0)):(r=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const m=Math.sqrt(g)||.001,u=h/m,y=f/m,S=p/m,x=Ts-m;n.position.x+=u*x,n.position.y+=y*x,n.position.z+=S*x;const P=n.velocity.length();if(!e&&P>4.2)o(`Collision with ${a.label??"obstacle"}`,new _(u,y,S));else{const A=n.velocity.x*u+n.velocity.y*y+n.velocity.z*S;A<0&&(n.velocity.x-=1.2*A*u,n.velocity.y-=1.2*A*y,n.velocity.z-=1.2*A*S)}}}else if(a.type==="cylinder"&&n.position.y+un>=a.center.y&&n.position.y-un<=a.center.y+a.height){const l=n.position.x-a.center.x,c=n.position.z-a.center.z,d=Math.hypot(l,c),h=a.radius+Ts;if(d<h){const f=a.center.y+a.height;if(n.position.y>=f-.1&&n.velocity.y<=.5){n.position.y=f+un;const p=-n.velocity.y;!e&&(this.tmpUp.y<=.72||p>6.8)?o(`Hard impact on ${a.label??"pad"}`,new _(0,1,0)):(r=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const p=d||.001,g=l/p,v=c/p,m=h-p;n.position.x+=g*m,n.position.z+=v*m;const u=n.velocity.length();if(!e&&u>4.2)o(`Struck ${a.label??"pillar"}`,new _(g,0,v));else{const y=n.velocity.x*g+n.velocity.z*v;y<0&&(n.velocity.x-=1.2*y*g,n.velocity.z-=1.2*y*v)}}}}return n.grounded=r,{crashedNow:i}}}const $a=[{key:"throttle",label:"Throttle",hint:"Up / Down",promptDir:"Push UP"},{key:"yaw",label:"Yaw",hint:"Rotate Left / Right",promptDir:"Push RIGHT"},{key:"pitch",label:"Pitch",hint:"Forward / Back",promptDir:"Push FWD"},{key:"roll",label:"Roll",hint:"Tilt Left / Right",promptDir:"Push RIGHT"},{key:"gimbal",label:"Gimbal Dial",hint:"Camera Pitch Wheel",promptDir:"Roll UP"},{key:"modeSwitch",label:"Mode Switch",hint:"3-Pos N/S/M Switch",promptDir:"Flip Switch"}],As=[{channel:"throttle",title:"Step 1 of 4 · THROTTLE",instruction:"Push your THROTTLE stick all the way UP (and hold briefly)"},{channel:"yaw",title:"Step 2 of 4 · YAW",instruction:"Release sticks, then push your YAW stick to the RIGHT"},{channel:"pitch",title:"Step 3 of 4 · PITCH",instruction:"Release sticks, then push your PITCH stick FORWARD (UP)"},{channel:"roll",title:"Step 4 of 4 · ROLL",instruction:"Release sticks, then push your ROLL stick to the RIGHT"}],Bm=[{key:"rth",label:"Flight Pause (Tap) / RTH (Hold)"},{key:"gimbalUp",label:"Camera Angle UP"},{key:"gimbalDown",label:"Camera Angle DOWN"},{key:"gimbalSnap",label:"Camera Snap (0° / -45° / -90° · C2)"},{key:"reset",label:"Reset Drone (C1)"},{key:"cameraToggle",label:"Switch View (FPV/Chase/LOS · Rec)"},{key:"quickFlip",label:"Easy-ACRO Flip"},{key:"turtleFlip",label:"Turtle Flip (After Crash)"},{key:"modeNormal",label:"Flight Mode → NORMAL (N)"},{key:"modeSport",label:"Flight Mode → SPORT (S)"},{key:"modeAcro",label:"Flight Mode → ACRO (M)"},{key:"pause",label:"Pause Sim"}];class km{constructor(t,e){C(this,"root");C(this,"controller");C(this,"isOpen",!1);C(this,"listeningAxis",null);C(this,"listeningAxisBaseline",[]);C(this,"listeningButton",null);C(this,"listeningBtnBaseline",[]);C(this,"listeningBtnAxisBaseline",[]);C(this,"listeningHidBaseline",new Map);C(this,"wizardStepIndex",-1);C(this,"wizardCooldownUntil",0);C(this,"wizardUsedAxes",new Set);C(this,"modeSwitchWizardStep","idle");C(this,"modeSwitchSnapshots",{});C(this,"statusBanner","");this.root=t,this.controller=e}getIsOpen(){return this.isOpen}open(){this.isOpen=!0,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.statusBanner="",this.render()}close(){this.controller.isRecordingMinMax()&&this.controller.stopAndApplyMinMaxRecording(),this.isOpen=!1,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.root.innerHTML=""}updateLive(t){if(!this.isOpen)return;if(this.wizardStepIndex>=0&&t.connected){const o=performance.now();if(o>=this.wizardCooldownUntil)if(this.listeningAxisBaseline.length===0)this.listeningAxisBaseline=[...t.axes];else{let a=-1,l=0,c=.34;for(let d=0;d<t.axes.length;d++){if(this.wizardUsedAxes.has(d))continue;const h=t.axes[d]-(this.listeningAxisBaseline[d]??0),f=Math.abs(h);f>c&&(c=f,l=h,a=d)}if(a>=0){const d=As[this.wizardStepIndex],h=l<0,f=this.controller.getConfig();this.controller.setConfig({...f,preset:"custom",axes:{...f.axes,[d.channel]:{...f.axes[d.channel],axisIndex:a,inverted:h}}}),this.wizardUsedAxes.add(a),this.wizardStepIndex+=1,this.listeningAxisBaseline=[],this.wizardCooldownUntil=o+650,this.wizardStepIndex>=As.length?(this.wizardStepIndex=-1,this.statusBanner='All 4 sticks mapped with automatic polarity! Now move your sticks to verify the meters below, and click "Record Min / Max Range" if endpoints need fine-tuning.'):this.statusBanner=`Mapped ${d.channel.toUpperCase()} → Axis ${a}${h?" (Inverted)":""}`,this.render();return}}}if(this.listeningAxis&&t.connected){let o=-1,a=0,l=.28;for(let c=0;c<t.axes.length;c++){const d=this.listeningAxisBaseline[c]??0,h=t.axes[c]-d,f=Math.abs(h);f>l&&(l=f,a=h,o=c)}if(o>=0){const c=this.controller.getConfig(),d=this.listeningAxis,h=d!=="modeSwitch"?a<0:!1;this.controller.setConfig({...c,preset:"custom",axes:{...c.axes,[d]:{...c.axes[d],axisIndex:o,inverted:h}}}),this.statusBanner=`Bound ${d.toUpperCase()} to Axis ${o}${h?" (Auto-Inverted)":""}`,this.listeningAxis=null,this.render();return}}if(this.listeningButton){let o=null;const a=this.controller.getConfig();if(t.connected)for(let l=0;l<t.buttons.length;l++){const c=t.buttons[l].pressed||t.buttons[l].value>.5,d=this.listeningBtnBaseline[l]??!1;if(c&&!d){o={type:"gamepad_button",index:l};break}}if(!o&&t.connected){const l=new Set([a.axes.throttle.axisIndex,a.axes.yaw.axisIndex,a.axes.pitch.axisIndex,a.axes.roll.axisIndex]);for(let c=0;c<t.axes.length;c++){if(l.has(c))continue;const d=this.listeningBtnAxisBaseline[c]??t.axes[c];if(Math.abs(t.axes[c]-d)>.45){const h=t.axes[c]>.35?1:t.axes[c]<-.35?-1:0;o={type:"gamepad_axis",index:c,targetValue:h};break}}}if(!o&&this.controller.getWebHIDStatus().connected){const l=this.controller.getWebHIDReportsSnapshot();for(const[c,d]of l.entries()){const h=this.listeningHidBaseline.get(c);if(!(!h||h.length!==d.length)){for(let f=0;f<d.length;f++){const p=d[f]^h[f];if(p!==0){const g=p.toString(2).replace(/0/g,"").length;if(g===1||g===2){const v=p&-p,m=(d[f]&v)!==0;o={type:"hid_bit",reportId:c,byteIndex:f,bitMask:v,expectedSet:m};break}}}if(o)break}}}if(o){const l=this.listeningButton;this.controller.setConfig({...a,preset:"custom",buttons:{...a.buttons,[l]:o}}),this.statusBanner=`Bound ${l} → ${Oi(o)}`,this.listeningButton=null,this.render();return}}const e=this.root.querySelector('[data-live="gp-status"]');e&&(e.textContent=t.connected?`${t.isDJI?"DJI Controller Detected: ":"Connected: "}${t.id} · mapping: ${t.mapping} (${t.axes.length} axes, ${t.buttons.length} buttons)`:"No USB Controller detected — plug in your DJI FPV RC 3 via USB-C and move a stick to wake Chrome Gamepad API.");const n=this.controller.getConfig();for(const o of $a){const a=n.axes[o.key],l=this.root.querySelector(`[data-meter="${o.key}"]`),c=this.root.querySelector(`[data-val="${o.key}"]`);if(!(!l||!c))if(t.connected&&a.axisIndex>=0&&a.axisIndex<t.axes.length){const d=Ol(t.axes[a.axisIndex],a),h=(d+1)*.5*100;d>=0?(l.style.left="50%",l.style.width=`${h-50}%`):(l.style.left=`${h}%`,l.style.width=`${50-h}%`),c.textContent=d.toFixed(2)}else l.style.left="50%",l.style.width="0%",c.textContent="--"}const i=this.root.querySelector('[data-live="raw-axes"]');if(i)if(!t.connected)i.innerHTML='<div class="raw-axis-chip">Connect controller &amp; wiggle any stick...</div>';else{const o=this.controller.getRecordedBounds(),a=this.controller.isRecordingMinMax(),l=t.axes.map((d,h)=>{const f=Math.max(0,Math.min(100,(d+1)*.5*100)),p=a&&o.min[h]!==void 0?` [${o.min[h].toFixed(2)}..${o.max[h].toFixed(2)}]`:"";return`
            <div class="raw-axis-chip">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                <span>Axis ${h}</span><span>${d.toFixed(2)}${p}</span>
              </div>
              <div class="meter-bg"><div class="meter-center-tick"></div>
                <div class="meter-fill" style="left:${Math.min(50,f)}%;width:${Math.abs(f-50)}%;"></div>
              </div>
            </div>`}),c=t.buttons.map((d,h)=>{const f=d.pressed||d.value>.5;return`<span style="display:inline-block;padding:2px 6px;margin:2px;border-radius:5px;border:1px solid ${f?"#4ade80":"rgba(148,163,184,0.25)"};background:${f?"rgba(34,197,94,0.3)":"rgba(15,23,42,0.6)"};color:${f?"#ffffff":"#94a3b8"};font-weight:${f?"700":"500"};">B${h}</span>`}).join("");l.push(`<div class="raw-axis-chip" style="grid-column: 1 / -1;">
            <div style="margin-bottom:4px;color:#94a3b8;">Gamepad Buttons (${t.buttons.length}) — press physical buttons to see which light up:</div>
            <div>${c||"No buttons reported by OS Gamepad API — use Direct USB WebHID above!"}</div>
          </div>`),i.innerHTML=l.join("")}const r=this.root.querySelector('[data-live="webhid"]');if(r){const o=this.controller.getWebHIDStatus();o.connected&&(r.textContent=`${o.deviceName} (VID 0x${o.vendorId.toString(16)} / PID 0x${o.productId.toString(16)}) · ${o.reportCount} pkts · ${o.lastReportHex}`)}}render(){const t=this.controller.getConfig(),e=this.controller.isRecordingMinMax(),n=this.controller.getWebHIDStatus();this.root.innerHTML=`
      <div class="modal-backdrop" id="cal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <h2>DJI Controller Calibration &amp; Mapping</h2>
              <div data-live="gp-status" style="font-size:12px;color:#94a3b8;margin-top:4px;">Checking controller...</div>
            </div>
            <button class="primary-btn" id="cal-close">Done</button>
          </div>

          ${this.modeSwitchWizardStep!=="idle"?`<div style="background:rgba(168,85,247,0.22);border:2px solid #a855f7;border-radius:12px;padding:12px 16px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="font-size:12px;font-weight:800;color:#d8b4fe;text-transform:uppercase;">3-Position Flight Mode Switch Wizard</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">
                      Flip your DJI Flight Mode Switch to <strong>${this.modeSwitchWizardStep==="N"?"N (Normal)":this.modeSwitchWizardStep==="S"?"S (Sport / Middle)":"M (Manual / Acro)"}</strong>, keep sticks still, then click Capture!
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button class="primary-btn" id="cal-ms-capture">Capture ${this.modeSwitchWizardStep}</button>
                    <button class="secondary-btn" id="cal-ms-cancel">Cancel</button>
                  </div>
                </div>`:this.wizardStepIndex>=0?`<div style="background:rgba(245,158,11,0.2);border:2px solid #f59e0b;border-radius:12px;padding:12px 16px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="font-size:12px;font-weight:800;color:#fbbf24;text-transform:uppercase;">${As[this.wizardStepIndex].title}</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">${As[this.wizardStepIndex].instruction}</div>
                  </div>
                  <button class="secondary-btn" id="cal-wizard-cancel">Cancel</button>
                </div>`:this.statusBanner?`<div style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;border-radius:10px;padding:8px 12px;font-size:12px;margin-bottom:12px;color:#e0f2fe;">${this.statusBanner}</div>`:""}

          <div class="grid-2">
            <div class="card-box">
              <div class="section-title" style="margin-top:0;">1. Controller Preset &amp; Stick Layout</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="secondary-btn" data-preset="dji_fpv_rc3" style="${t.preset==="dji_fpv_rc3"?"border-color:#38bdf8;color:#38bdf8;":""}">DJI FPV RC 3 (Official USB HID)</button>
                <button class="secondary-btn" data-preset="dji_fpv_rc3_std" style="${t.preset==="dji_fpv_rc3_std"?"border-color:#38bdf8;color:#38bdf8;":""}">DJI FPV RC 3 (macOS Standard)</button>
                <button class="secondary-btn" data-preset="dji_fpv_rc2" style="${t.preset==="dji_fpv_rc2"?"border-color:#38bdf8;color:#38bdf8;":""}">DJI FPV RC 2</button>
                <button class="secondary-btn" data-preset="standard_gamepad" style="${t.preset==="standard_gamepad"?"border-color:#38bdf8;color:#38bdf8;":""}">Gamepad</button>
              </div>
              <div class="setting-row-inline">
                <span>Stick Mode</span>
                <select class="hud-select" id="cal-stick-mode">
                  <option value="mode2" ${t.stickMode==="mode2"?"selected":""}>Mode 2 (DJI Default: L=Thr/Yaw, R=Pitch/Roll)</option>
                  <option value="mode1" ${t.stickMode==="mode1"?"selected":""}>Mode 1 (L=Pitch/Yaw, R=Thr/Roll)</option>
                  <option value="mode3" ${t.stickMode==="mode3"?"selected":""}>Mode 3 (L=Pitch/Roll, R=Thr/Yaw)</option>
                </select>
              </div>
              <label class="setting-row-inline" style="cursor:pointer;">
                <span>Throttle Stick Spring (Self-Centering)</span>
                <input type="checkbox" id="cal-spring" ${t.throttleSelfCentering?"checked":""} />
              </label>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                Tip for DJI FPV RC 2/3: Uncheck if you loosened the F1/F2 screws so throttle stays where you leave it (recommended for Acro/Manual). Check if your throttle springs back to center.
              </div>
            </div>

            <div class="card-box">
              <div class="section-title" style="margin-top:0;">2. Auto-Map &amp; Stick Calibration</div>
              <p style="font-size:12px;color:#94a3b8;margin:0 0 10px;line-height:1.45;">
                Automatically detect your exact DJI stick axes &amp; directions in 4 quick steps:
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="primary-btn" id="cal-wizard-btn">
                  ${this.wizardStepIndex>=0?"Restart Auto-Map Wizard":"Auto-Map All 4 Sticks"}
                </button>
                <button class="secondary-btn" id="cal-center-btn">Capture Center</button>
                <button class="${e?"primary-btn":"secondary-btn"}" id="cal-minmax-btn">
                  ${e?"Finish &amp; Save Min/Max":"Record Min / Max"}
                </button>
              </div>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                ${e?'<strong style="color:#fbbf24;">Recording active!</strong> Move both sticks in full circles to all corners, roll the gimbal dial, and flip the N/S/M switch — then click <strong>Finish &amp; Save</strong>.':"Click <strong>Auto-Map All 4 Sticks</strong> to fix wrong axes &amp; inversions automatically. Then optionally click <strong>Capture Center</strong> &amp; <strong>Record Min / Max</strong>."}
              </div>
            </div>
          </div>

          <div class="section-title">3. Channel Mapping (Click axis button, then push stick in positive direction)</div>
          <div class="card-box">
            ${$a.map(i=>{const r=t.axes[i.key],o=this.listeningAxis===i.key;return`
                <div class="axis-row">
                  <div>
                    <div style="font-weight:700;">${i.label}</div>
                    <div style="font-size:10px;color:#94a3b8;">${i.hint}</div>
                  </div>
                  <div class="meter-bg">
                    <div class="meter-center-tick"></div>
                    <div class="meter-fill" data-meter="${i.key}" style="left:50%;width:0%;"></div>
                  </div>
                  <div style="font-family:var(--font-mono);text-align:right;" data-val="${i.key}">0.00</div>
                  <button class="secondary-btn ${o?"listening":""}" data-bind-axis="${i.key}">
                    ${o?i.promptDir:r.axisIndex>=0?`Axis ${r.axisIndex}`:"Bind"}
                  </button>
                  <label style="display:flex;align-items:center;gap:4px;cursor:pointer;font-size:11px;">
                    <input type="checkbox" data-invert="${i.key}" ${r.inverted?"checked":""} />
                    Inv
                  </label>
                  <button class="secondary-btn" data-clear-axis="${i.key}" title="Unbind channel" style="padding:4px 0;text-align:center;">×</button>
                </div>
              `}).join("")}
          </div>

          <div class="grid-2" style="margin-top:12px;">
            <div class="card-box">
              <div class="section-title" style="margin-top:0;">4. Deadzone, Expo &amp; Acro Rates</div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Stick Deadzone</span>
                  <span id="val-deadzone">${Math.round(t.deadzone*100)}%</span>
                </div>
                <input type="range" id="cal-deadzone" min="0" max="0.15" step="0.005" value="${t.deadzone}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Stabilized Expo (Cine/Normal/Sport)</span>
                  <span id="val-stab-expo">${Math.round(t.stabilizedExpo*100)}%</span>
                </div>
                <input type="range" id="cal-stab-expo" min="0" max="0.75" step="0.05" value="${t.stabilizedExpo}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Expo</span>
                  <span id="val-acro-expo">${Math.round(t.acroRates.expo*100)}%</span>
                </div>
                <input type="range" id="cal-acro-expo" min="0" max="0.8" step="0.05" value="${t.acroRates.expo}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Roll / Pitch Max Rate</span>
                  <span id="val-acro-rp">${t.acroRates.rollMaxDegPerSec}°/s</span>
                </div>
                <input type="range" id="cal-acro-rp" min="250" max="1000" step="10" value="${t.acroRates.rollMaxDegPerSec}" />
              </div>
              <div class="setting-row" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Yaw Max Rate</span>
                  <span id="val-acro-yaw">${t.acroRates.yawMaxDegPerSec}°/s</span>
                </div>
                <input type="range" id="cal-acro-yaw" min="200" max="800" step="10" value="${t.acroRates.yawMaxDegPerSec}" />
              </div>
            </div>

            <div class="card-box">
              <div class="section-title" style="margin-top:0;">5. Controller Buttons &amp; Switches</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="primary-btn" id="cal-ms-start" style="font-size:12px;">Auto-Map 3-Pos Mode Switch (N / S / M)</button>
              </div>
              <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;line-height:1.4;">
                For the N/S/M switch, use <strong>Auto-Map 3-Pos Mode Switch</strong> above (handles 2-button &amp; middle-off DJI switches!). For RTH &amp; other buttons, click a slot then press the physical button. If macOS hides buttons, connect <strong>Direct USB (WebHID)</strong> below first.
              </div>
              ${Bm.map(i=>{const r=t.buttons[i.key],o=this.listeningButton===i.key;return`
                  <div class="setting-row-inline" style="gap:6px;margin-bottom:7px;">
                    <span style="flex:1;">${i.label}</span>
                    <button class="secondary-btn ${o?"listening":""}" data-bind-btn="${i.key}">
                      ${o?"Press / Flip...":Oi(r)}
                    </button>
                    <button class="secondary-btn" data-clear-btn="${i.key}" title="Unbind" style="padding:5px 8px;">×</button>
                  </div>
                `}).join("")}

              <div class="section-title" style="margin-top:14px;">Direct USB Buttons (WebHID · DJI VID 0x2ca3)</div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;">
                <button class="${n.connected?"secondary-btn":"primary-btn"}" id="cal-webhid-btn" ${n.supported?"":"disabled"}>
                  ${n.connected?"Reconnect Direct USB (WebHID)":"Connect Direct USB (WebHID)"}
                </button>
                ${n.connected?'<button class="secondary-btn" id="cal-webhid-disc">Disconnect</button>':""}
              </div>
              <div data-live="webhid" style="font-family:var(--font-mono);font-size:10px;color:#94a3b8;word-break:break-all;">
                ${n.supported?n.connected?`${n.deviceName} connected — now click any Bind button above and press physical DJI buttons!`:"On macOS, Chrome Gamepad API often hides DJI RC 3 buttons/switches. Connect WebHID to read raw USB packets directly!":"WebHID API not available in this browser (use Chrome or Edge for direct DJI USB buttons)."}
              </div>
            </div>
          </div>

          <div class="section-title">Live Raw USB Gamepad Monitor</div>
          <div class="raw-axes-grid" data-live="raw-axes"></div>
        </div>
      </div>
    `,this.attachEvents()}attachEvents(){var e,n,i,r,o,a,l,c,d,h,f,p,g;(e=this.root.querySelector("#cal-close"))==null||e.addEventListener("click",()=>this.close()),(n=this.root.querySelector("#cal-backdrop"))==null||n.addEventListener("click",v=>{v.target.id==="cal-backdrop"&&this.close()}),this.root.querySelectorAll("[data-preset]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.preset;this.controller.applyPreset(m),this.statusBanner=`Applied preset: ${v.textContent}`,this.render()})}),(i=this.root.querySelector("#cal-stick-mode"))==null||i.addEventListener("change",v=>{const m=v.target.value;this.controller.setStickMode(m),this.statusBanner=`Switched to ${m.toUpperCase()} stick layout`,this.render()}),(r=this.root.querySelector("#cal-spring"))==null||r.addEventListener("change",v=>{const m=v.target.checked,u=this.controller.getConfig();this.controller.setConfig({...u,throttleSelfCentering:m}),this.render()}),(o=this.root.querySelector("#cal-wizard-btn"))==null||o.addEventListener("click",()=>{const v=this.controller.getGamepadSnapshot();if(!v.connected){this.statusBanner="Connect your DJI controller and wiggle a stick before starting Auto-Map.",this.render();return}this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=0,this.wizardUsedAxes.clear(),this.listeningAxisBaseline=[...v.axes],this.wizardCooldownUntil=performance.now()+200,this.statusBanner="",this.render()}),(a=this.root.querySelector("#cal-wizard-cancel"))==null||a.addEventListener("click",()=>{this.wizardStepIndex=-1,this.wizardUsedAxes.clear(),this.render()}),(l=this.root.querySelector("#cal-ms-start"))==null||l.addEventListener("click",()=>{const v=this.controller.getGamepadSnapshot(),m=this.controller.getWebHIDStatus().connected;if(!v.connected&&!m){this.statusBanner="Connect your DJI controller (or Direct USB WebHID) before mapping the Mode Switch.",this.render();return}this.wizardStepIndex=-1,this.listeningAxis=null,this.listeningButton=null,this.modeSwitchSnapshots={},this.modeSwitchWizardStep="N",this.render()}),(c=this.root.querySelector("#cal-ms-cancel"))==null||c.addEventListener("click",()=>{this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.render()}),(d=this.root.querySelector("#cal-ms-capture"))==null||d.addEventListener("click",()=>{const v=this.modeSwitchWizardStep;if(v==="idle")return;const m=this.controller.getGamepadSnapshot();this.modeSwitchSnapshots[v]={buttons:m.buttons.map(u=>u.pressed||u.value>.5),axes:[...m.axes],hid:this.controller.getWebHIDReportsSnapshot()},v==="N"?this.modeSwitchWizardStep="S":v==="S"?this.modeSwitchWizardStep="M":(this.modeSwitchWizardStep="idle",this.solveModeSwitchFromSnapshots()),this.render()}),this.root.querySelectorAll("[data-clear-axis]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.clearAxis,u=this.controller.getConfig();this.controller.setConfig({...u,preset:"custom",axes:{...u.axes,[m]:{...u.axes[m],axisIndex:-1}}}),this.statusBanner=`Unbound ${m.toUpperCase()}`,this.render()})}),(h=this.root.querySelector("#cal-center-btn"))==null||h.addEventListener("click",()=>{const v=this.controller.captureCenters();this.statusBanner=v?"Captured resting stick centers!":"Connect a USB controller first to capture center positions.",this.render()}),(f=this.root.querySelector("#cal-minmax-btn"))==null||f.addEventListener("click",()=>{if(this.controller.isRecordingMinMax())this.controller.stopAndApplyMinMaxRecording(),this.statusBanner="Saved calibrated stick min/max travel ranges!";else{const v=this.controller.startMinMaxRecording();this.statusBanner=v?"Move all sticks in full circles & flip switches, then click Finish.":"Connect a USB controller first to record min/max ranges."}this.render()}),this.root.querySelectorAll("[data-bind-axis]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.bindAxis,u=this.controller.getGamepadSnapshot();if(!u.connected){this.statusBanner="Plug in your controller and wiggle a stick before binding.",this.render();return}this.listeningButton=null,this.listeningAxis=this.listeningAxis===m?null:m,this.listeningAxisBaseline=[...u.axes],this.render()})}),this.root.querySelectorAll("[data-invert]").forEach(v=>{v.addEventListener("change",()=>{const m=v.dataset.invert,u=this.controller.getConfig();this.controller.setConfig({...u,preset:"custom",axes:{...u.axes,[m]:{...u.axes[m],inverted:v.checked}}})})}),this.root.querySelectorAll("[data-bind-btn]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.bindBtn,u=this.controller.getGamepadSnapshot(),y=this.controller.getWebHIDStatus().connected;if(!u.connected&&!y){this.statusBanner="Plug in your DJI controller (or connect Direct USB WebHID) first.",this.render();return}this.listeningAxis=null,this.wizardStepIndex=-1,this.listeningButton=this.listeningButton===m?null:m,this.listeningBtnBaseline=u.buttons.map(S=>S.pressed||S.value>.5),this.listeningBtnAxisBaseline=[...u.axes],this.listeningHidBaseline=this.controller.getWebHIDReportsSnapshot(),this.render()})}),this.root.querySelectorAll("[data-clear-btn]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.clearBtn,u=this.controller.getConfig();this.controller.setConfig({...u,preset:"custom",buttons:{...u.buttons,[m]:{type:"none"}}}),this.statusBanner=`Cleared binding for ${m}`,this.render()})});const t=(v,m)=>{var u;(u=this.root.querySelector(v))==null||u.addEventListener("input",y=>{m(parseFloat(y.target.value))})};t("#cal-deadzone",v=>{const m=this.controller.getConfig();this.controller.setConfig({...m,deadzone:v});const u=this.root.querySelector("#val-deadzone");u&&(u.textContent=`${Math.round(v*100)}%`)}),t("#cal-stab-expo",v=>{const m=this.controller.getConfig();this.controller.setConfig({...m,stabilizedExpo:v});const u=this.root.querySelector("#val-stab-expo");u&&(u.textContent=`${Math.round(v*100)}%`)}),t("#cal-acro-expo",v=>{const m=this.controller.getConfig();this.controller.setConfig({...m,acroRates:{...m.acroRates,expo:v}});const u=this.root.querySelector("#val-acro-expo");u&&(u.textContent=`${Math.round(v*100)}%`)}),t("#cal-acro-rp",v=>{const m=this.controller.getConfig();this.controller.setConfig({...m,acroRates:{...m.acroRates,rollMaxDegPerSec:v,pitchMaxDegPerSec:v}});const u=this.root.querySelector("#val-acro-rp");u&&(u.textContent=`${Math.round(v)}°/s`)}),t("#cal-acro-yaw",v=>{const m=this.controller.getConfig();this.controller.setConfig({...m,acroRates:{...m.acroRates,yawMaxDegPerSec:v}});const u=this.root.querySelector("#val-acro-yaw");u&&(u.textContent=`${Math.round(v)}°/s`)}),(p=this.root.querySelector("#cal-webhid-btn"))==null||p.addEventListener("click",async()=>{await this.controller.connectWebHID(),this.render()}),(g=this.root.querySelector("#cal-webhid-disc"))==null||g.addEventListener("click",()=>{this.controller.disconnectWebHID(),this.render()})}solveModeSwitchFromSnapshots(){const t=this.modeSwitchSnapshots.N,e=this.modeSwitchSnapshots.S,n=this.modeSwitchSnapshots.M;if(!t||!e||!n)return;const i=this.controller.getConfig();let r=null,o=null,a=null;const l=Math.min(t.buttons.length,e.buttons.length,n.buttons.length),c=[],d=[],h=[];for(let f=0;f<l;f++){const p=t.buttons[f],g=e.buttons[f],v=n.buttons[f];p&&!g&&!v&&c.push(f),!p&&g&&!v&&d.push(f),!p&&!g&&v&&h.push(f)}if(c.length>0&&h.length>0&&(r={type:"gamepad_button",index:c[0]},a={type:"gamepad_button",index:h[0]},o=d.length>0?{type:"gamepad_button",index:d[0]}:{type:"gamepad_button_neither",indexA:c[0],indexB:h[0]}),!r){const f=new Set([i.axes.throttle.axisIndex,i.axes.yaw.axisIndex,i.axes.pitch.axisIndex,i.axes.roll.axisIndex]),p=Math.min(t.axes.length,e.axes.length,n.axes.length);for(let g=0;g<p;g++){if(f.has(g))continue;const v=t.axes[g],m=e.axes[g],u=n.axes[g];if(Math.abs(v-m)>.35&&Math.abs(m-u)>.35&&Math.abs(v-u)>.6){r={type:"gamepad_axis",index:g,targetValue:v},o={type:"gamepad_axis",index:g,targetValue:m},a={type:"gamepad_axis",index:g,targetValue:u};break}}}if(!r&&t.hid.size>0)for(const[f,p]of t.hid.entries()){const g=e.hid.get(f),v=n.hid.get(f);if(!g||!v)continue;const m=Math.min(p.length,g.length,v.length);for(let u=0;u<m;u++){const y=p[u],S=g[u],x=v[u],P=y^S|S^x|y^x,A=P.toString(2).replace(/0/g,"").length;if(P!==0&&A<=3&&(y&P)!==(S&P)&&(S&P)!==(x&P)){r={type:"hid_masked_val",reportId:f,byteIndex:u,mask:P,value:y&P},o={type:"hid_masked_val",reportId:f,byteIndex:u,mask:P,value:S&P},a={type:"hid_masked_val",reportId:f,byteIndex:u,mask:P,value:x&P};break}}if(r)break}r&&o&&a?(this.controller.setConfig({...i,preset:"custom",buttons:{...i.buttons,modeNormal:r,modeSport:o,modeAcro:a}}),this.statusBanner=`Mode Switch Mapped! N=${Oi(r)} · S=${Oi(o)} · M=${Oi(a)}`):this.statusBanner='No switch signal detected across N / S / M in Gamepad API. Click "Connect Direct USB (WebHID)" below and run the Mode Switch Wizard again!'}}class Hm{constructor(t,e){C(this,"root");C(this,"isOpen",!1);C(this,"onSelectLesson");C(this,"onStopLesson");this.root=t,this.onSelectLesson=e.onSelectLesson,this.onStopLesson=e.onStopLesson}getIsOpen(){return this.isOpen}open(t){this.isOpen=!0,this.render(t)}close(){this.isOpen=!1,this.root.innerHTML=""}render(t){var e,n,i;this.root.innerHTML=`
      <div class="modal-backdrop" id="cine-backdrop">
        <div class="modal-card" style="width:min(780px, 95vw);">
          <div class="modal-header">
            <div>
              <h2>Cinematic Shot Academy</h2>
              <div style="font-size:12px;color:#94a3b8;margin-top:4px;">
                Learn real DJI cinematic camera moves with 3D flight rails, live framing feedback &amp; stick smoothness grading.
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              ${t.active?'<button class="secondary-btn" id="cine-exit-btn">Exit Active Shot</button>':""}
              <button class="primary-btn" id="cine-close">Close</button>
            </div>
          </div>

          <div class="cine-lesson-list">
            ${En.map(r=>{var c;const o=t.bestGrades[r.id],a=((c=t.lesson)==null?void 0:c.id)===r.id,l=r.difficulty==="Beginner"?"#4ade80":r.difficulty==="Intermediate"?"#fbbf24":"#f472b6";return`
                <div class="cine-lesson-card ${a?"current":""}">
                  <div style="flex:1;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-size:15px;">${r.title}</strong>
                      <span class="cine-pill" style="color:${l};border-color:${l}55;">${r.difficulty}</span>
                      ${o?`<span class="cine-grade-pill grade-${o.grade}">Best: ${o.grade} (${o.score}%)</span>`:""}
                    </div>
                    <p style="margin:6px 0 6px;font-size:12px;color:#cbd5e1;line-height:1.45;">${r.summary}</p>
                    <div style="font-size:11px;color:#38bdf8;font-family:var(--font-mono);">
                      Stick Coach: ${r.stickTip}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;">
                    <button class="primary-btn" data-start-lesson="${r.id}">
                      ${a?"Restart Shot":"Practice Shot"}
                    </button>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `,(e=this.root.querySelector("#cine-close"))==null||e.addEventListener("click",()=>this.close()),(n=this.root.querySelector("#cine-backdrop"))==null||n.addEventListener("click",r=>{r.target.id==="cine-backdrop"&&this.close()}),(i=this.root.querySelector("#cine-exit-btn"))==null||i.addEventListener("click",()=>{this.onStopLesson(),this.close()}),this.root.querySelectorAll("[data-start-lesson]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.startLesson;this.close(),this.onSelectLesson(o)})})}}const Gm={bright_sun:5,partly_cloudy:3.4,overcast:1.2,rain:.2,snow:4},Vm={none:0,nd8:3,nd16:4,nd32:5,nd64:6},Gs={none:"NO ND",nd8:"ND8",nd16:"ND16",nd32:"ND32",nd64:"ND64"},zl={bright_sun:"Harsh Sun (Glare)",partly_cloudy:"Partly Cloudy",overcast:"Overcast / Fog",rain:"Light Rain",snow:"Snowfall (Alpine)"};function Cs(s,t){const e=Gm[s],n=Vm[t],i=e-n,r=j.clamp(1.05*Math.pow(1.22,i),.26,2.55);let o="none";if(i>1.4){const g=Math.min(4,i-1.4),v=1+g*.14,m=Math.max(.62,1-g*.08),u=1-g*.04;o=`brightness(${v.toFixed(2)}) saturate(${m.toFixed(2)}) contrast(${u.toFixed(2)})`}else if(i<-1.4){const g=Math.min(4.5,-i-1.4),v=Math.max(.38,1-g*.13),m=1+g*.04;o=`brightness(${v.toFixed(2)}) contrast(${m.toFixed(2)})`}else o="contrast(1.06) saturate(1.08)";const a=Math.round(120*Math.pow(2,Math.max(-1.5,i))),l=[30,50,60,100,120,240,500,1e3,2e3,4e3];let c=120,d=1/0;for(const g of l){const v=Math.abs(g-a);v<d&&(d=v,c=g)}const h=i>1.1?"over":i<-1.1?"under":"optimal",f=s==="bright_sun"?"nd32":s==="snow"?"nd16":s==="partly_cloudy"?"nd8":"none",p=i>.05?"+":"";return{netEv:i,toneMappingExposure:r,cssFilter:o,shutterLabel:`1/${c}`,ndLabel:Gs[t],evLabel:`EV ${p}${i.toFixed(1)}`,status:h,recommendedNd:f}}class Wm{constructor(t){C(this,"count",420);C(this,"positions");C(this,"lineSegments");C(this,"drops",[]);this.positions=new Float32Array(this.count*2*3);for(let i=0;i<this.count;i++)this.drops.push({x:(Math.random()-.5)*44,y:Math.random()*28,z:(Math.random()-.5)*44,speed:19+Math.random()*8});const e=new ge;e.setAttribute("position",new Fe(this.positions,3));const n=new Ao({color:13362425,transparent:!0,opacity:.42,depthWrite:!1});this.lineSegments=new Eh(e,n),this.lineSegments.frustumCulled=!1,this.lineSegments.visible=!1,t.add(this.lineSegments)}update(t,e,n,i){if(this.lineSegments.visible=e,!e)return;const r=44,o=r*.5,a=28,l=.72;for(let d=0;d<this.count;d++){const h=this.drops[d];h.y-=h.speed*t,h.x+=i.x*.65*t,h.z+=i.z*.65*t,h.y<-6&&(h.y+=a),h.x>o&&(h.x-=r),h.x<-o&&(h.x+=r),h.z>o&&(h.z-=r),h.z<-o&&(h.z+=r);const f=n.x+h.x,p=Math.max(.1,n.y+h.y),g=n.z+h.z,v=d*6;this.positions[v]=f,this.positions[v+1]=p,this.positions[v+2]=g,this.positions[v+3]=f-i.x*.03,this.positions[v+4]=p+l,this.positions[v+5]=g-i.z*.03}const c=this.lineSegments.geometry.getAttribute("position");c.needsUpdate=!0}}class Xm{constructor(t){C(this,"count",560);C(this,"positions");C(this,"points");C(this,"flakes",[]);this.positions=new Float32Array(this.count*3);for(let i=0;i<this.count;i++)this.flakes.push({x:(Math.random()-.5)*48,y:Math.random()*28,z:(Math.random()-.5)*48,fallSpeed:1.6+Math.random()*1.9,phase:Math.random()*Math.PI*2,driftAmp:.6+Math.random()*1.1});const e=new ge;e.setAttribute("position",new Fe(this.positions,3));const n=new Co({color:16777215,size:.16,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0});this.points=new Tl(e,n),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points)}update(t,e,n,i,r){if(this.points.visible=n,!n)return;const o=48,a=o*.5,l=28;for(let d=0;d<this.count;d++){const h=this.flakes[d];h.y-=h.fallSpeed*t,h.x+=(r.x*.5+Math.sin(e*1.6+h.phase)*h.driftAmp)*t,h.z+=(r.z*.5+Math.cos(e*1.3+h.phase)*h.driftAmp)*t,h.y<-5&&(h.y+=l),h.x>a&&(h.x-=o),h.x<-a&&(h.x+=o),h.z>a&&(h.z-=o),h.z<-a&&(h.z+=o);const f=d*3;this.positions[f]=i.x+h.x,this.positions[f+1]=Math.max(.08,i.y+h.y),this.positions[f+2]=i.z+h.z}const c=this.points.geometry.getAttribute("position");c.needsUpdate=!0}}class qm{constructor(t,e,n){C(this,"root");C(this,"callbacks");C(this,"env");C(this,"settingsOpen",!1);C(this,"toastTimeout",null);C(this,"elModeBtns");C(this,"elCamBtns");C(this,"elProfileSelect");C(this,"elScenarioSelect");C(this,"elRthBtn");C(this,"elPauseBtn");C(this,"elCtrlDot");C(this,"elCtrlLabel");C(this,"elRotGrid");C(this,"elHorizonSvg");C(this,"elHorizonGroup");C(this,"elGimbalBadge");C(this,"elGimbalVal");C(this,"elGimbalThumb");C(this,"elWaypoint");C(this,"elWaypointLabel");C(this,"elCourseGate");C(this,"elCourseTime");C(this,"elCourseBest");C(this,"elCourseLanding");C(this,"elAlt");C(this,"elSpd");C(this,"elSpdMph");C(this,"elVspd");C(this,"elDist");C(this,"elHomeArrow");C(this,"elWind");C(this,"elBattLabel");C(this,"elBattHealth");C(this,"elBattPct");C(this,"elBattFill");C(this,"elBattVolts");C(this,"elBattAmps");C(this,"elBattTemp");C(this,"elFlightTime");C(this,"elStickOverlay");C(this,"elLeftDot");C(this,"elRightDot");C(this,"elKbHint");C(this,"elCrashBanner");C(this,"elCrashReason");C(this,"elArmBanner");C(this,"elArmProgressFill");C(this,"elRthBanner");C(this,"elRthPhase");C(this,"elPauseBanner");C(this,"elToast");C(this,"elToastTitle");C(this,"elToastSub");C(this,"elSettingsHost");C(this,"elCinePanel");C(this,"elCineTitle");C(this,"elCinePct");C(this,"elCineBar");C(this,"elCineFrame");C(this,"elCineSmooth");C(this,"elCinePath");C(this,"elCineTip");C(this,"elCineFramingBox");C(this,"elCineSubjectMarker");C(this,"elCineScorecard");C(this,"elCineScoreGrade");C(this,"elCineScoreTitle");C(this,"elCineScoreBreakdown");C(this,"elCamOsd");C(this,"elOsdShutter");C(this,"elOsdNdBtn");C(this,"elOsdWeatherBtn");C(this,"elOsdEv");C(this,"elPeopleWarn");C(this,"elPeopleWave");C(this,"elPropwashPill");C(this,"tmpEuler",new me(0,0,0,"YXZ"));this.root=t,this.env={...e},this.callbacks=n,this.buildDOM()}buildDOM(){var t,e,n,i,r,o,a,l,c,d,h,f,p,g,v,m;this.root.innerHTML=`
      <div class="rule-of-thirds" id="hud-rot">
        <div class="rot-v1"></div><div class="rot-v2"></div>
        <div class="rot-h1"></div><div class="rot-h2"></div>
      </div>

      <svg class="osd-center-svg" id="hud-horizon" viewBox="-170 -170 340 340">
        <defs>
          <clipPath id="horizon-clip">
            <circle cx="0" cy="0" r="125" />
          </clipPath>
        </defs>
        <g clip-path="url(#horizon-clip)">
          <g id="hud-horizon-group" stroke="rgba(255,255,255,0.82)" stroke-width="1.6" fill="none">
            <!-- Horizon main line -->
            <line x1="-92" y1="0" x2="-24" y2="0" stroke="#38bdf8" stroke-width="2.2" />
            <line x1="24" y1="0" x2="92" y2="0" stroke="#38bdf8" stroke-width="2.2" />
            <!-- Pitch ladder marks every 15 deg (3px per deg) -->
            <line x1="-38" y1="-45" x2="-16" y2="-45" /><line x1="16" y1="-45" x2="38" y2="-45" />
            <line x1="-26" y1="-90" x2="-12" y2="-90" /><line x1="12" y1="-90" x2="26" y2="-90" />
            <line x1="-38" y1="45" x2="-16" y2="45" stroke-dasharray="4 3" />
            <line x1="16" y1="45" x2="38" y2="45" stroke-dasharray="4 3" />
            <line x1="-26" y1="90" x2="-12" y2="90" stroke-dasharray="4 3" />
            <line x1="12" y1="90" x2="26" y2="90" stroke-dasharray="4 3" />
          </g>
        </g>
        <!-- Fixed center aircraft boresight reticle -->
        <path d="M -18 0 L -7 0 L -4 4 M 18 0 L 7 0 L 4 4" stroke="#fbbf24" stroke-width="2.2" fill="none" />
        <circle cx="0" cy="0" r="2.2" fill="#fbbf24" />
      </svg>

      <div class="gate-waypoint" id="hud-waypoint" style="display:none;">
        <div class="gate-waypoint-diamond"></div>
        <div class="gate-waypoint-label" id="hud-waypoint-label">G1 · 24m</div>
      </div>

      <div class="cine-framing-box" id="hud-cine-framebox" style="display:none;"></div>
      <div class="cine-subject-marker" id="hud-cine-subject" style="display:none;"></div>

      <div class="gimbal-badge" id="hud-gimbal">
        <span style="font-size:10px;color:#94a3b8;">CAM</span>
        <div class="gimbal-track">
          <div class="gimbal-thumb" id="hud-gimbal-thumb" style="top:18%;"></div>
        </div>
        <span id="hud-gimbal-val">0°</span>
      </div>

      <!-- Top Stack: Main Controls + Camera/Weather/ND Strip (Flex column prevents any overlap!) -->
      <div class="hud-top-stack">
        <div class="hud-topbar">
          <div class="hud-group hud-interactive">
            <select class="hud-select" id="hud-profile" title="Real DJI Drone Physics Profile">
              <option value="avata2">DJI Avata 2</option>
              <option value="neo">DJI Neo</option>
              <option value="mini4pro">DJI Mini 4 Pro</option>
              <option value="fpv5">DJI FPV / 5&quot; O4</option>
            </select>
            <button class="hud-btn" data-mode="cine" title="Stabilized Cinematic (1)">CINE</button>
            <button class="hud-btn" data-mode="normal" title="Stabilized Normal (2)">NORMAL</button>
            <button class="hud-btn" data-mode="sport" title="Stabilized Sport (3)">SPORT</button>
            <button class="hud-btn" data-mode="acro" title="Full 360° Manual Flips &amp; Rolls (4)">ACRO</button>
          </div>

          <div class="hud-group hud-interactive">
            <button class="hud-btn" data-cam="fpv" title="Drone Camera / FPV (C)">FPV</button>
            <button class="hud-btn" data-cam="chase" title="Chase Cam (C)">CHASE</button>
            <button class="hud-btn" data-cam="los" title="Line of Sight Ground Cam (C)">LOS</button>
            <select class="hud-select" id="hud-scenario" title="Practice Scenario">
              <option value="park">Training Park &amp; Pads</option>
              <option value="racing">FPV Racing Circuit (10 Gates)</option>
              <option value="technical">Pro 3D Technical Course (16 Gates)</option>
              <option value="cinematic">Cinematic Orbit &amp; Alley</option>
            </select>
            <button class="hud-btn cine-academy-btn" id="hud-cine-btn" title="Interactive Cinematic Shot Lessons">Cine Academy</button>
          </div>

          <div class="hud-group hud-interactive">
            <button class="controller-pill" id="hud-ctrl-pill" title="Open DJI Controller Calibration">
              <span class="status-dot" id="hud-ctrl-dot"></span>
              <span id="hud-ctrl-label">Keyboard</span>
            </button>
            <button class="hud-btn" id="hud-flip-btn" title="Easy ACRO Flip (F=Front, G=Back, V=Roll)">Flip</button>
            <button class="hud-btn" id="hud-rth-btn" title="Return to Home (H)">RTH</button>
            <button class="hud-btn" id="hud-reset-btn" title="Reset Drone (R)">Reset</button>
            <button class="hud-btn" id="hud-pause-btn" title="Pause (P)">Pause</button>
            <button class="hud-btn" id="hud-cal-btn">Calibrate</button>
            <button class="hud-btn" id="hud-settings-btn">Settings</button>
          </div>
        </div>

        <div class="hud-subrow">
          <!-- Top-Left Live Cinematic Shot Coach Panel -->
          <div class="cine-coach-panel hud-interactive" id="hud-cine-panel" style="display:none;">
            <div class="cine-coach-header">
              <strong style="font-size:13px;color:#38bdf8;" id="hud-cine-title">Shot Lesson</strong>
              <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;" id="hud-cine-pct">0%</span>
            </div>
            <div class="cine-progress-bg">
              <div class="cine-progress-fill" id="hud-cine-bar" style="width:0%;"></div>
            </div>
            <div class="cine-metrics">
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">FRAMING</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-frame">100%</div>
              </div>
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">SMOOTH</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-smooth">100%</div>
              </div>
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">PATH</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-path">100%</div>
              </div>
            </div>
            <div class="cine-tip-box" id="hud-cine-tip">Follow the glowing path...</div>
            <div style="display:flex;gap:6px;">
              <button class="secondary-btn" id="hud-cine-restart" style="flex:1;">Restart</button>
              <button class="secondary-btn" id="hud-cine-lessons" style="flex:1;">Lessons</button>
              <button class="secondary-btn" id="hud-cine-exit">Exit</button>
            </div>
          </div>

          <div class="camera-osd-strip hud-interactive" id="hud-cam-osd">
            <span><span class="rec-dot"></span>4K 60</span>
            <span id="hud-osd-shutter">1/120</span>
            <span>ISO 100</span>
            <button class="hud-btn" id="hud-osd-nd" style="padding:2px 8px;font-size:11px;border:1px solid rgba(56,189,248,0.45);color:#38bdf8;" title="Click or press N to swap ND Filter">ND8</button>
            <button class="hud-btn" id="hud-osd-weather" style="padding:2px 8px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Click to cycle Weather">Partly Cloudy</button>
            <span id="hud-osd-ev" style="font-weight:700;color:#4ade80;">EV +0.4</span>
            <span class="propwash-pill" id="hud-propwash" style="display:none;">PROPWASH</span>
            <span id="hud-people-warn" style="display:none;color:#f87171;font-weight:800;">⚠ TOO CLOSE — PEOPLE DUCKING!</span>
            <span id="hud-people-wave" style="display:none;color:#4ade80;font-weight:700;">👋 SUBJECT WAVING</span>
          </div>

          <!-- Top-Right Course Card -->
          <div class="course-card">
            <div class="course-card-title">Course &amp; Drills</div>
            <div class="course-row"><span class="course-label">Gate</span><span id="hud-course-gate">1 / 5</span></div>
            <div class="course-row"><span class="course-label">Lap</span><span id="hud-course-time">0.00s</span></div>
            <div class="course-row"><span class="course-label">Best</span><span id="hud-course-best">--</span></div>
            <div class="course-row"><span class="course-label">Landing</span><span id="hud-course-landing">--</span></div>
          </div>
        </div>
      </div>

      <!-- Shot Completion Director's Scorecard -->
      <div class="cine-scorecard hud-interactive" id="hud-cine-scorecard" style="display:none;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#38bdf8;">SHOT COMPLETE</div>
        <div class="cine-grade-big" id="hud-cine-score-grade">S</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:6px;" id="hud-cine-score-title">Dronie Pull-Back</div>
        <div style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;margin-bottom:14px;" id="hud-cine-score-breakdown">
          Framing 95% · Smooth 92% · Path 90%
        </div>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button class="secondary-btn" id="hud-cine-sc-retry">Retry Shot</button>
          <button class="primary-btn" id="hud-cine-sc-next">Next Lesson →</button>
        </div>
      </div>

      <!-- Center Banners -->
      <div class="center-banner rth hud-interactive" id="hud-rth-banner" style="display:none;">
        <div style="display:flex;align-items:center;gap:12px;">
          <strong style="color:#fbbf24;">RETURN TO HOME ACTIVE</strong>
          <span id="hud-rth-phase" style="font-size:12px;color:#cbd5e1;">Ascending...</span>
          <button class="secondary-btn" id="hud-rth-cancel">Cancel</button>
        </div>
      </div>

      <div class="center-banner hud-interactive" id="hud-arm-banner" style="display:none;top:auto;bottom:142px;border-color:#38bdf8;padding:12px 20px;">
        <div style="font-size:13px;font-weight:800;letter-spacing:0.06em;color:#38bdf8;margin-bottom:4px;">MOTORS OFF — START ROTORS (DJI CSC)</div>
        <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
          Hold both sticks <strong>DOWN &amp; IN (↘ ↙)</strong>, <strong>DOWN &amp; OUT (↙ ↘)</strong>, or <strong>BOTH DOWN (↓ ↓)</strong> to spin up rotors, then push Left Stick UP to climb.
        </div>
        <div class="cine-progress-bg" style="margin-bottom:8px;">
          <div class="cine-progress-fill" id="hud-arm-fill" style="width:0%;"></div>
        </div>
        <button class="secondary-btn" id="hud-arm-btn" style="font-size:11px;">Or Click / Press Enter to Start Motors</button>
      </div>

      <div class="center-banner hud-interactive" id="hud-crash-banner" style="display:none;">
        <h2 style="color:#f87171;">IMPACT DETECTED</h2>
        <p id="hud-crash-reason">Drone crashed</p>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button class="secondary-btn" id="hud-crash-turtle">Turtle Flip (T)</button>
          <button class="primary-btn" id="hud-crash-reset">Reset to Pad (R)</button>
        </div>
      </div>

      <div class="center-banner hud-interactive" id="hud-pause-banner" style="display:none;border-color:#38bdf8;">
        <h2>SIMULATION PAUSED</h2>
        <p>Press P or click Resume to continue flying</p>
        <button class="primary-btn" id="hud-pause-resume">Resume</button>
      </div>

      <div class="toast-banner" id="hud-toast" style="display:none;opacity:0;">
        <div class="toast-title" id="hud-toast-title"></div>
        <div class="toast-sub" id="hud-toast-sub"></div>
      </div>

      <!-- Bottom Telemetry, Sticks & Power -->
      <div class="hud-bottom">
        <div class="telemetry-panel">
          <div class="telem-cell">
            <span class="telem-label">ALT</span>
            <span class="telem-value"><span id="t-alt">0.0</span><span class="telem-unit">m</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">SPEED</span>
            <span class="telem-value"><span id="t-spd">0.0</span><span class="telem-unit">m/s</span><span class="telem-unit" id="t-spd-mph" style="margin-left:5px;">(0 mph)</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">V.SPD</span>
            <span class="telem-value"><span id="t-vspd">0.0</span><span class="telem-unit">m/s</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">HOME</span>
            <span class="telem-value"><span id="t-dist">0.0</span><span class="telem-unit">m</span><span class="home-arrow" id="t-home-arrow">▲</span></span>
          </div>
          <div class="telem-cell" style="grid-column: span 2;">
            <span class="telem-label">WIND</span>
            <span class="telem-value" style="font-size:14px;" id="t-wind">2.5 m/s · 045°</span>
          </div>
        </div>

        <div class="stick-overlay" id="hud-stick-overlay">
          <div class="sticks-row">
            <div class="stick-box" title="Left Stick">
              <div class="stick-cross-h"></div><div class="stick-cross-v"></div>
              <div class="stick-dot" id="stick-left-dot" style="left:50%;top:50%;"></div>
            </div>
            <div class="stick-box" title="Right Stick">
              <div class="stick-cross-h"></div><div class="stick-cross-v"></div>
              <div class="stick-dot" id="stick-right-dot" style="left:50%;top:50%;"></div>
            </div>
          </div>
          <div class="kb-hint" id="hud-kb-hint">
            W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset
          </div>
        </div>

        <div class="power-panel">
          <div class="battery-header">
            <div>
              <span class="telem-label" id="t-batt-label">4S LI-ION BATTERY</span>
              <span id="t-batt-health" style="font-size:10px;font-weight:800;margin-left:6px;color:#4ade80;">OPTIMAL</span>
            </div>
            <span class="battery-pct" id="t-batt-pct">100%</span>
          </div>
          <div class="battery-bar-bg">
            <div class="battery-bar-fill" id="t-batt-fill" style="width:100%;background:#22c55e;"></div>
          </div>
          <div class="power-meta">
            <span id="t-batt-volts">17.0V</span>
            <span id="t-batt-amps">2.4A</span>
            <span id="t-batt-temp">22°C</span>
            <span id="t-flight-time">00:00</span>
          </div>
        </div>
      </div>

      <div id="hud-settings-host"></div>
    `,this.elModeBtns=this.root.querySelectorAll("[data-mode]"),this.elCamBtns=this.root.querySelectorAll("[data-cam]"),this.elProfileSelect=this.root.querySelector("#hud-profile"),this.elScenarioSelect=this.root.querySelector("#hud-scenario"),this.elRthBtn=this.root.querySelector("#hud-rth-btn"),this.elPauseBtn=this.root.querySelector("#hud-pause-btn"),this.elCtrlDot=this.root.querySelector("#hud-ctrl-dot"),this.elCtrlLabel=this.root.querySelector("#hud-ctrl-label"),this.elRotGrid=this.root.querySelector("#hud-rot"),this.elHorizonSvg=this.root.querySelector("#hud-horizon"),this.elHorizonGroup=this.root.querySelector("#hud-horizon-group"),this.elGimbalBadge=this.root.querySelector("#hud-gimbal"),this.elGimbalVal=this.root.querySelector("#hud-gimbal-val"),this.elGimbalThumb=this.root.querySelector("#hud-gimbal-thumb"),this.elWaypoint=this.root.querySelector("#hud-waypoint"),this.elWaypointLabel=this.root.querySelector("#hud-waypoint-label"),this.elCourseGate=this.root.querySelector("#hud-course-gate"),this.elCourseTime=this.root.querySelector("#hud-course-time"),this.elCourseBest=this.root.querySelector("#hud-course-best"),this.elCourseLanding=this.root.querySelector("#hud-course-landing"),this.elAlt=this.root.querySelector("#t-alt"),this.elSpd=this.root.querySelector("#t-spd"),this.elSpdMph=this.root.querySelector("#t-spd-mph"),this.elVspd=this.root.querySelector("#t-vspd"),this.elDist=this.root.querySelector("#t-dist"),this.elHomeArrow=this.root.querySelector("#t-home-arrow"),this.elWind=this.root.querySelector("#t-wind"),this.elBattLabel=this.root.querySelector("#t-batt-label"),this.elBattHealth=this.root.querySelector("#t-batt-health"),this.elBattPct=this.root.querySelector("#t-batt-pct"),this.elBattFill=this.root.querySelector("#t-batt-fill"),this.elBattVolts=this.root.querySelector("#t-batt-volts"),this.elBattAmps=this.root.querySelector("#t-batt-amps"),this.elBattTemp=this.root.querySelector("#t-batt-temp"),this.elFlightTime=this.root.querySelector("#t-flight-time"),this.elStickOverlay=this.root.querySelector("#hud-stick-overlay"),this.elLeftDot=this.root.querySelector("#stick-left-dot"),this.elRightDot=this.root.querySelector("#stick-right-dot"),this.elKbHint=this.root.querySelector("#hud-kb-hint"),this.elCrashBanner=this.root.querySelector("#hud-crash-banner"),this.elCrashReason=this.root.querySelector("#hud-crash-reason"),this.elArmBanner=this.root.querySelector("#hud-arm-banner"),this.elArmProgressFill=this.root.querySelector("#hud-arm-fill"),this.elRthBanner=this.root.querySelector("#hud-rth-banner"),this.elRthPhase=this.root.querySelector("#hud-rth-phase"),this.elPauseBanner=this.root.querySelector("#hud-pause-banner"),this.elToast=this.root.querySelector("#hud-toast"),this.elToastTitle=this.root.querySelector("#hud-toast-title"),this.elToastSub=this.root.querySelector("#hud-toast-sub"),this.elSettingsHost=this.root.querySelector("#hud-settings-host"),this.elCinePanel=this.root.querySelector("#hud-cine-panel"),this.elCineTitle=this.root.querySelector("#hud-cine-title"),this.elCinePct=this.root.querySelector("#hud-cine-pct"),this.elCineBar=this.root.querySelector("#hud-cine-bar"),this.elCineFrame=this.root.querySelector("#hud-cine-frame"),this.elCineSmooth=this.root.querySelector("#hud-cine-smooth"),this.elCinePath=this.root.querySelector("#hud-cine-path"),this.elCineTip=this.root.querySelector("#hud-cine-tip"),this.elCineFramingBox=this.root.querySelector("#hud-cine-framebox"),this.elCineSubjectMarker=this.root.querySelector("#hud-cine-subject"),this.elCineScorecard=this.root.querySelector("#hud-cine-scorecard"),this.elCineScoreGrade=this.root.querySelector("#hud-cine-score-grade"),this.elCineScoreTitle=this.root.querySelector("#hud-cine-score-title"),this.elCineScoreBreakdown=this.root.querySelector("#hud-cine-score-breakdown"),this.elCamOsd=this.root.querySelector("#hud-cam-osd"),this.elOsdShutter=this.root.querySelector("#hud-osd-shutter"),this.elOsdNdBtn=this.root.querySelector("#hud-osd-nd"),this.elOsdWeatherBtn=this.root.querySelector("#hud-osd-weather"),this.elOsdEv=this.root.querySelector("#hud-osd-ev"),this.elPeopleWarn=this.root.querySelector("#hud-people-warn"),this.elPeopleWave=this.root.querySelector("#hud-people-wave"),this.elPropwashPill=this.root.querySelector("#hud-propwash"),this.elModeBtns.forEach(u=>{u.addEventListener("click",()=>{this.callbacks.onFlightMode(u.dataset.mode)})}),this.elCamBtns.forEach(u=>{u.addEventListener("click",()=>{this.callbacks.onCameraMode(u.dataset.cam)})}),this.elOsdNdBtn.addEventListener("click",()=>{const u=["none","nd8","nd16","nd32","nd64"],y=u[(u.indexOf(this.env.ndFilter)+1)%u.length];this.env.ndFilter=y,this.callbacks.onEnvChanged({...this.env})}),this.elOsdWeatherBtn.addEventListener("click",()=>{const u=["bright_sun","partly_cloudy","overcast","rain","snow"],y=u[(u.indexOf(this.env.weather)+1)%u.length];this.env.weather=y;const S={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=S[y],this.callbacks.onEnvChanged({...this.env})}),this.elProfileSelect.addEventListener("change",()=>{this.env.droneProfile=this.elProfileSelect.value,this.callbacks.onEnvChanged({...this.env})}),this.elScenarioSelect.addEventListener("change",()=>{this.callbacks.onScenario(this.elScenarioSelect.value)}),(t=this.root.querySelector("#hud-flip-btn"))==null||t.addEventListener("click",()=>this.callbacks.onQuickFlip()),this.elRthBtn.addEventListener("click",()=>this.callbacks.onToggleRTH()),(e=this.root.querySelector("#hud-rth-cancel"))==null||e.addEventListener("click",()=>this.callbacks.onToggleRTH()),(n=this.root.querySelector("#hud-arm-btn"))==null||n.addEventListener("click",()=>this.callbacks.onArmMotors()),(i=this.root.querySelector("#hud-reset-btn"))==null||i.addEventListener("click",()=>this.callbacks.onReset()),(r=this.root.querySelector("#hud-crash-turtle"))==null||r.addEventListener("click",()=>this.callbacks.onTurtleFlip()),(o=this.root.querySelector("#hud-crash-reset"))==null||o.addEventListener("click",()=>this.callbacks.onReset()),this.elPauseBtn.addEventListener("click",()=>this.callbacks.onTogglePause()),(a=this.root.querySelector("#hud-pause-resume"))==null||a.addEventListener("click",()=>this.callbacks.onTogglePause()),(l=this.root.querySelector("#hud-cal-btn"))==null||l.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(c=this.root.querySelector("#hud-ctrl-pill"))==null||c.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(d=this.root.querySelector("#hud-settings-btn"))==null||d.addEventListener("click",()=>this.toggleSettings()),(h=this.root.querySelector("#hud-cine-btn"))==null||h.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(f=this.root.querySelector("#hud-cine-lessons"))==null||f.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(p=this.root.querySelector("#hud-cine-restart"))==null||p.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(g=this.root.querySelector("#hud-cine-sc-retry"))==null||g.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(v=this.root.querySelector("#hud-cine-sc-next"))==null||v.addEventListener("click",()=>this.callbacks.onNextCineLesson()),(m=this.root.querySelector("#hud-cine-exit"))==null||m.addEventListener("click",()=>this.callbacks.onExitCineLesson())}showToast(t,e){this.elToastTitle.textContent=t,this.elToastSub.textContent=e,this.elToast.style.display="block",this.elToast.style.opacity="1",this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.elToast.style.opacity="0",window.setTimeout(()=>{this.elToast.style.display="none"},260)},2400)}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.renderSettingsDrawer()}renderSettingsDrawer(){var i,r,o,a,l,c,d,h,f;if(!this.settingsOpen){this.elSettingsHost.innerHTML="";return}const t=this.env;this.elSettingsHost.innerHTML=`
      <div class="settings-drawer">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:14px;">Flight &amp; Environment Settings</strong>
          <button class="secondary-btn" id="set-close">Close</button>
        </div>

        <div class="setting-row-inline">
          <span>Weather Condition</span>
          <select class="hud-select" id="set-weather">
            <option value="bright_sun" ${t.weather==="bright_sun"?"selected":""}>Harsh Sun (Needs ND32/64)</option>
            <option value="partly_cloudy" ${t.weather==="partly_cloudy"?"selected":""}>Partly Cloudy (Needs ND8/16)</option>
            <option value="overcast" ${t.weather==="overcast"?"selected":""}>Overcast / Fog (No ND / ND8)</option>
            <option value="rain" ${t.weather==="rain"?"selected":""}>Light Rain (No ND)</option>
            <option value="snow" ${t.weather==="snow"?"selected":""}>Snowfall / Alpine (Needs ND16)</option>
          </select>
        </div>

        <div class="setting-row-inline">
          <span>Camera ND Filter</span>
          <select class="hud-select" id="set-nd">
            <option value="none" ${t.ndFilter==="none"?"selected":""}>No Filter (0 stops)</option>
            <option value="nd8" ${t.ndFilter==="nd8"?"selected":""}>ND8 (-3 stops)</option>
            <option value="nd16" ${t.ndFilter==="nd16"?"selected":""}>ND16 (-4 stops)</option>
            <option value="nd32" ${t.ndFilter==="nd32"?"selected":""}>ND32 (-5 stops)</option>
            <option value="nd64" ${t.ndFilter==="nd64"?"selected":""}>ND64 (-6 stops)</option>
          </select>
        </div>

        <div class="setting-row-inline">
          <span>Lighting / Time of Day</span>
          <select class="hud-select" id="set-tod">
            <option value="golden" ${t.timeOfDay==="golden"?"selected":""}>Golden Hour</option>
            <option value="daylight" ${t.timeOfDay==="daylight"?"selected":""}>Clear Daylight</option>
            <option value="sunset" ${t.timeOfDay==="sunset"?"selected":""}>Coastal Sunset</option>
          </select>
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Outside Temperature</span><span id="set-temp-val">${Math.round(t.ambientTempC)}°C (${Math.round(t.ambientTempC*9/5+32)}°F)</span>
          </div>
          <input type="range" id="set-temp" min="-20" max="45" step="1" value="${t.ambientTempC}" />
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Wind Speed</span><span id="set-wind-val">${t.windSpeed.toFixed(1)} m/s</span>
          </div>
          <input type="range" id="set-wind" min="0" max="15" step="0.5" value="${t.windSpeed}" />
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Wind Direction</span><span id="set-wdir-val">${Math.round(t.windDirectionDeg)}°</span>
          </div>
          <input type="range" id="set-wdir" min="0" max="355" step="5" value="${t.windDirectionDeg}" />
        </div>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Turbulent Wind Gusts</span>
          <input type="checkbox" id="set-gusts" ${t.windGusts?"checked":""} />
        </label>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>FPV Acro Camera Uptilt</span><span id="set-tilt-val">${Math.round(t.fpvCameraTiltDeg)}°</span>
          </div>
          <input type="range" id="set-tilt" min="0" max="45" step="1" value="${t.fpvCameraTiltDeg}" />
        </div>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Realistic Battery Drain</span>
          <input type="checkbox" id="set-batt" ${t.batterySimulation?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Require DJI CSC Sticks to Start Motors</span>
          <input type="checkbox" id="set-csc" ${t.requireCscArm?"checked":""} />
        </label>

        <hr style="border:none;border-top:1px solid rgba(148,163,184,0.18);margin:12px 0;" />

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Artificial Horizon OSD</span>
          <input type="checkbox" id="set-horizon" ${t.showArtificialHorizon?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Camera Rule-of-Thirds Grid</span>
          <input type="checkbox" id="set-rot" ${t.showRuleOfThirds?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Live Stick Visualizer</span>
          <input type="checkbox" id="set-sticks" ${t.showStickOverlay?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>3D Flight Path Trail</span>
          <input type="checkbox" id="set-trail" ${t.showFlightTrail?"checked":""} />
        </label>

        <hr style="border:none;border-top:1px solid rgba(148,163,184,0.18);margin:12px 0;" />

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Motor &amp; Audio Effects</span>
          <input type="checkbox" id="set-sound" ${t.soundEnabled?"checked":""} />
        </label>

        <div class="setting-row" style="margin-bottom:0;">
          <div style="display:flex;justify-content:space-between;">
            <span>Audio Volume</span><span id="set-vol-val">${Math.round(t.soundVolume*100)}%</span>
          </div>
          <input type="range" id="set-vol" min="0" max="1" step="0.05" value="${t.soundVolume}" />
        </div>
      </div>
    `;const e=()=>this.callbacks.onEnvChanged({...this.env});(i=this.elSettingsHost.querySelector("#set-close"))==null||i.addEventListener("click",()=>{this.settingsOpen=!1,this.renderSettingsDrawer()}),(r=this.elSettingsHost.querySelector("#set-weather"))==null||r.addEventListener("change",p=>{this.env.weather=p.target.value;const g={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=g[this.env.weather];const v=this.elSettingsHost.querySelector("#set-temp"),m=this.elSettingsHost.querySelector("#set-temp-val");v&&(v.value=String(this.env.ambientTempC)),m&&(m.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(o=this.elSettingsHost.querySelector("#set-temp"))==null||o.addEventListener("input",p=>{this.env.ambientTempC=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-temp-val");g&&(g.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(a=this.elSettingsHost.querySelector("#set-nd"))==null||a.addEventListener("change",p=>{this.env.ndFilter=p.target.value,e()}),(l=this.elSettingsHost.querySelector("#set-tod"))==null||l.addEventListener("change",p=>{this.env.timeOfDay=p.target.value,e()}),(c=this.elSettingsHost.querySelector("#set-wind"))==null||c.addEventListener("input",p=>{this.env.windSpeed=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wind-val");g&&(g.textContent=`${this.env.windSpeed.toFixed(1)} m/s`),e()}),(d=this.elSettingsHost.querySelector("#set-wdir"))==null||d.addEventListener("input",p=>{this.env.windDirectionDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wdir-val");g&&(g.textContent=`${Math.round(this.env.windDirectionDeg)}°`),e()}),(h=this.elSettingsHost.querySelector("#set-tilt"))==null||h.addEventListener("input",p=>{this.env.fpvCameraTiltDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-tilt-val");g&&(g.textContent=`${Math.round(this.env.fpvCameraTiltDeg)}°`),e()}),(f=this.elSettingsHost.querySelector("#set-vol"))==null||f.addEventListener("input",p=>{this.env.soundVolume=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-vol-val");g&&(g.textContent=`${Math.round(this.env.soundVolume*100)}%`),e()});const n=(p,g)=>{var v;(v=this.elSettingsHost.querySelector(p))==null||v.addEventListener("change",m=>{this.env[g]=m.target.checked,e()})};n("#set-gusts","windGusts"),n("#set-batt","batterySimulation"),n("#set-csc","requireCscArm"),n("#set-horizon","showArtificialHorizon"),n("#set-rot","showRuleOfThirds"),n("#set-sticks","showStickOverlay"),n("#set-trail","showFlightTrail"),n("#set-sound","soundEnabled")}update(t){const{state:e,cameraMode:n,input:i,gamepad:r,stickMode:o,course:a,env:l,paused:c,activeGateScreenPos:d,cineCoach:h,cineSubjectScreenPos:f,propwashIntensity:p,armHoldProgress:g,exposure:v,peopleTooClose:m,peopleWaving:u}=t;this.env=l,this.elModeBtns.forEach(nt=>{const st=nt.dataset.mode;nt.className=st===e.flightMode?`hud-btn active-${st}`:"hud-btn"}),this.elCamBtns.forEach(nt=>{const st=nt.dataset.cam;nt.className=st===n?"hud-btn active":"hud-btn"}),this.elProfileSelect.value!==l.droneProfile&&(this.elProfileSelect.value=l.droneProfile),this.elScenarioSelect.value!==a.scenario&&(this.elScenarioSelect.value=a.scenario),this.elRthBtn.className=e.rthActive?"hud-btn warn-active":"hud-btn",this.elPauseBtn.textContent=c?"Resume":"Pause",r.connected?(this.elCtrlDot.className="status-dot connected",this.elCtrlLabel.textContent=r.isDJI?"DJI RC Connected":"Gamepad Connected"):(this.elCtrlDot.className="status-dot",this.elCtrlLabel.textContent="Keyboard (Plug DJI RC)");const y=n==="fpv";if(this.elRotGrid.style.display=l.showRuleOfThirds&&y?"block":"none",this.elHorizonSvg.style.display=l.showArtificialHorizon&&y?"block":"none",this.elGimbalBadge.style.display="flex",this.elCamOsd.style.display="flex",this.elOsdShutter.textContent=v.shutterLabel,this.elOsdNdBtn.textContent=v.ndLabel,this.elOsdWeatherBtn.textContent=zl[l.weather],v.status==="over"?(this.elOsdEv.textContent=`${v.evLabel} OVER (Try ${Gs[v.recommendedNd]})`,this.elOsdEv.style.color="#f87171"):v.status==="under"?(this.elOsdEv.textContent=`${v.evLabel} DARK (Try ${Gs[v.recommendedNd]})`,this.elOsdEv.style.color="#fbbf24"):(this.elOsdEv.textContent=`${v.evLabel} OPTIMAL`,this.elOsdEv.style.color="#4ade80"),this.elPropwashPill.style.display=p>.25?"inline":"none",this.elPeopleWarn.style.display=m?"inline":"none",this.elPeopleWave.style.display=!m&&u?"inline":"none",l.showArtificialHorizon&&y){this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const nt=j.radToDeg(this.tmpEuler.x),st=j.radToDeg(this.tmpEuler.z),_t=j.clamp(nt*3,-110,110);this.elHorizonGroup.setAttribute("transform",`rotate(${(-st).toFixed(1)}) translate(0 ${_t.toFixed(1)})`)}const S=Math.round(e.gimbalPitchDeg);this.elGimbalVal.textContent=`${S>0?"+":""}${S}°`;const x=j.clamp(j.mapLinear(e.gimbalPitchDeg,45,-90,0,100),0,100);this.elGimbalThumb.style.top=`${x}%`,d&&d.visible?(this.elWaypoint.style.display="flex",this.elWaypoint.style.left=`${d.x}px`,this.elWaypoint.style.top=`${d.y}px`,this.elWaypointLabel.textContent=`${d.label} · ${Math.round(d.distance)}m`):this.elWaypoint.style.display="none",this.elCourseGate.textContent=a.totalGates>0?`${a.activeGateIndex+1} / ${a.totalGates}`:"--",this.elCourseTime.textContent=`${a.currentLapTimeSec.toFixed(2)}s`,this.elCourseBest.textContent=a.bestLapTimeSec!==null?`${a.bestLapTimeSec.toFixed(2)}s`:"--",this.elCourseLanding.textContent=a.lastLandingScore!==null?`${a.lastLandingScore}% (Best ${a.bestLandingScore}%)`:"--";const P=Math.max(0,e.position.y-.12),A=Math.hypot(e.velocity.x,e.velocity.z),R=e.homePosition.x-e.position.x,L=e.homePosition.z-e.position.z,T=Math.hypot(R,L);this.elAlt.textContent=P.toFixed(1),this.elSpd.textContent=A.toFixed(1),this.elSpdMph.textContent=`(${Math.round(A*2.23694)} mph)`,this.elVspd.textContent=`${e.velocity.y>=0?"+":""}${e.velocity.y.toFixed(1)}`,this.elDist.textContent=T.toFixed(1),this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const b=Math.atan2(-R,-L),D=j.radToDeg(this.tmpEuler.y-b);this.elHomeArrow.style.transform=`rotate(${D.toFixed(0)}deg)`;const z=Math.hypot(e.windVector.x,e.windVector.z);this.elWind.textContent=l.windSpeed<.1?"Calm (0.0 m/s)":`${z.toFixed(1)} m/s · ${String(Math.round(l.windDirectionDeg)).padStart(3,"0")}°`;const O=Vi[l.droneProfile];this.elBattLabel.textContent=O.batteryLabel,this.elBattHealth.textContent=e.batteryHealthLabel,this.elBattHealth.style.color=e.batteryHealthLabel==="OPTIMAL"?"#4ade80":e.batteryHealthLabel==="COLD BATT"?"#67e8f9":e.batteryHealthLabel==="WIND LOAD"?"#fbbf24":"#f87171";const X=Math.round(e.batteryPercent);this.elBattPct.textContent=`${X}%`,this.elBattFill.style.width=`${X}%`;const q=X>35?"#22c55e":X>18?"#f59e0b":"#ef4444";this.elBattFill.style.backgroundColor=q,this.elBattPct.style.color=q,this.elBattVolts.textContent=`${e.batteryVoltage.toFixed(1)}V`,this.elBattAmps.textContent=`${e.currentAmps.toFixed(1)}A`,this.elBattTemp.textContent=`${Math.round(e.batteryTempC)}°C`;const V=Math.floor(e.estimatedRemainingSec/60),Z=Math.floor(e.estimatedRemainingSec%60);this.elFlightTime.textContent=`~${String(V).padStart(2,"0")}:${String(Z).padStart(2,"0")} left`,this.elStickOverlay.style.display=l.showStickOverlay?"flex":"none",l.showStickOverlay&&(this.elLeftDot.style.left=`${(i.leftStickX+1)*.5*100}%`,this.elLeftDot.style.top=`${(1-i.leftStickY)*.5*100}%`,this.elRightDot.style.left=`${(i.rightStickX+1)*.5*100}%`,this.elRightDot.style.top=`${(1-i.rightStickY)*.5*100}%`,this.elKbHint.textContent=i.source==="gamepad"?`${o.toUpperCase()} · ${r.isDJI?"DJI RC Active":"Gamepad Active"} · Press Calibrate to customize`:"W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset"),this.elCrashBanner.style.display=e.crashed?"block":"none",e.crashed&&(this.elCrashReason.textContent=e.crashReason||"Impact detected"),this.elRthBanner.style.display=e.rthActive&&!e.crashed?"block":"none",e.rthActive&&(this.elRthPhase.textContent=e.rthPhase==="ascending"?"Climbing to safe altitude (26m)...":e.rthPhase==="returning"?"Returning to Home Pad...":"Landing gently..."),this.elPauseBanner.style.display=c&&!e.crashed?"block":"none";const G=!e.armed&&!e.crashed&&!c;if(this.elArmBanner.style.display=G?"block":"none",G&&(this.elArmProgressFill.style.width=`${Math.round(g*100)}%`),h.active&&h.lesson){this.elCinePanel.style.display="block",this.elCineTitle.textContent=h.lesson.title;const nt=Math.round(h.progress*100);this.elCinePct.textContent=`${nt}%`,this.elCineBar.style.width=`${nt}%`,this.elCineFrame.textContent=`${h.framingScore}%`,this.elCineSmooth.textContent=`${h.smoothnessScore}%`,this.elCinePath.textContent=`${h.pathScore}%`,this.elCineTip.textContent=h.liveTip,this.elCineTip.className=`cine-tip-box ${h.framingQuality}`;const st=!h.completed&&n==="fpv"&&h.lesson.gimbalTargetStartDeg===void 0;this.elCineFramingBox.style.display=st?"block":"none",this.elCineFramingBox.className=`cine-framing-box ${h.framingQuality}`,st&&f&&f.visible?(this.elCineSubjectMarker.style.display="block",this.elCineSubjectMarker.style.left=`${f.x}px`,this.elCineSubjectMarker.style.top=`${f.y}px`):this.elCineSubjectMarker.style.display="none",h.completed&&!e.crashed?(this.elCineScorecard.style.display="block",this.elCineScoreGrade.textContent=h.grade??"A",this.elCineScoreTitle.textContent=`${h.lesson.title} · ${h.overallScore}%`,this.elCineScoreBreakdown.textContent=`Framing ${h.framingScore}% · Smooth ${h.smoothnessScore}% · Path ${h.pathScore}%`):this.elCineScorecard.style.display="none"}else this.elCinePanel.style.display="none",this.elCineFramingBox.style.display="none",this.elCineSubjectMarker.style.display="none",this.elCineScorecard.style.display="none"}}class Ym{constructor(t,e){C(this,"group",new Ie);C(this,"gimbalPivot",new Ie);C(this,"trailLine");C(this,"propellers",[]);C(this,"propDiscs",[]);C(this,"rearLedMat");C(this,"trailPositions");C(this,"maxTrailPoints",220);C(this,"trailCount",0);C(this,"trailTimer",0);const n=new Bt({color:2501428,map:e??null,roughness:.38,metalness:.42}),i=new Bt({color:14278374,roughness:.32,metalness:.15}),r=new Bt({color:16734751,roughness:.35,metalness:.2}),o=new Bt({color:3883602,roughness:.25,metalness:.85}),a=new ft(new he(.18,.08,.28),i);a.castShadow=!0,a.receiveShadow=!0,this.group.add(a);const l=new ft(new he(.14,.055,.2),n);l.position.set(0,.06,.01),l.castShadow=!0,this.group.add(l);const c=new ft(new he(.16,.025,.05),r);c.position.set(0,.035,-.125),this.group.add(c);for(const x of[-.09,.09]){const P=new ft(new he(.018,.05,.22),n);P.position.set(x,-.06,0),P.castShadow=!0,this.group.add(P)}this.gimbalPivot.position.set(0,-.01,-.155);const d=new ft(new he(.065,.052,.06),n),h=new ft(new De(.02,.02,.025,16),o);h.rotation.x=Math.PI/2,h.position.set(0,0,-.03);const f=new ft(new qi(.016,16),new we({color:1386560}));f.position.set(0,0,-.043),f.rotation.y=Math.PI,this.gimbalPivot.add(d,h,f),this.group.add(this.gimbalPivot);const p=[{x:-.2,z:-.18,front:!0,cw:!0},{x:.2,z:-.18,front:!0,cw:!1},{x:-.2,z:.18,front:!1,cw:!1},{x:.2,z:.18,front:!1,cw:!0}],g=new we({color:2293640});this.rearLedMat=new we({color:16726832});const v=new he(.22,.005,.022),m=new Bt({color:1448224,roughness:.4,metalness:.2}),u=new qi(.115,24);u.rotateX(-Math.PI/2);for(const x of p){const P=Math.hypot(x.x,x.z),A=new ft(new he(.028,.02,P),n);A.position.set(x.x*.5,0,x.z*.5),A.rotation.y=Math.atan2(x.x,x.z),A.castShadow=!0,this.group.add(A);const R=new ft(new De(.026,.028,.036,14),o);R.position.set(x.x,.022,x.z),R.castShadow=!0,this.group.add(R);const L=new ft(new Dn(.013,8,8),x.front?g:this.rearLedMat);L.position.set(x.x*1.07,-.006,x.z*1.07),this.group.add(L);const T=new Ie;T.position.set(x.x,.044,x.z);const b=new ft(v,m),D=new ft(v,m);D.rotation.y=Math.PI/2,T.add(b,D),T.userData.spinDir=x.cw?-1:1,this.group.add(T),this.propellers.push(T);const z=new we({color:x.front?10092492:13424352,transparent:!0,opacity:.14,side:He,depthWrite:!1}),O=new ft(u,z);O.position.set(x.x,.046,x.z),this.group.add(O),this.propDiscs.push(O)}t.add(this.group),this.trailPositions=new Float32Array(this.maxTrailPoints*3);const y=new ge;y.setAttribute("position",new Fe(this.trailPositions,3)),y.setDrawRange(0,0);const S=new Ao({color:3718648,transparent:!0,opacity:.72});this.trailLine=new wl(y,S),this.trailLine.frustumCulled=!1,t.add(this.trailLine)}clearTrail(){this.trailCount=0,this.trailLine.geometry.setDrawRange(0,0)}update(t,e,n,i){this.group.visible=i,this.group.position.copy(t.position),this.group.quaternion.copy(t.quaternion),this.gimbalPivot.rotation.x=j.degToRad(t.gimbalPitchDeg);for(let r=0;r<this.propellers.length;r++){const o=t.motorRpms[r],a=this.propellers[r].userData.spinDir;o>.01&&(this.propellers[r].rotation.y+=a*(8+o*98)*e);const l=this.propDiscs[r].material;l.opacity=t.crashed||o<.04?0:Math.min(.28,o*.28)}if(t.crashed)this.rearLedMat.color.setHex(16716049);else if(t.rthActive){const r=Math.floor(performance.now()/220)%2===0;this.rearLedMat.color.setHex(r?16759552:3351040)}else if(t.batteryPercent<20){const r=Math.floor(performance.now()/250)%2===0;this.rearLedMat.color.setHex(r?16720418:2228224)}else t.flightMode==="acro"?this.rearLedMat.color.setHex(16726832):t.flightMode==="sport"?this.rearLedMat.color.setHex(16752394):t.flightMode==="cine"?this.rearLedMat.color.setHex(6607615):this.rearLedMat.color.setHex(3199320);if(this.trailLine.visible=n,n&&!t.grounded&&(this.trailTimer+=e,this.trailTimer>=.04)){if(this.trailTimer=0,this.trailCount<this.maxTrailPoints){const o=this.trailCount*3;this.trailPositions[o]=t.position.x,this.trailPositions[o+1]=t.position.y,this.trailPositions[o+2]=t.position.z,this.trailCount++}else{this.trailPositions.copyWithin(0,3);const o=(this.maxTrailPoints-1)*3;this.trailPositions[o]=t.position.x,this.trailPositions[o+1]=t.position.y,this.trailPositions[o+2]=t.position.z}const r=this.trailLine.geometry.getAttribute("position");r.needsUpdate=!0,this.trailLine.geometry.setDrawRange(0,this.trailCount)}}}class $m{constructor(t){C(this,"maxParticles",140);C(this,"particles",[]);C(this,"positions");C(this,"colors");C(this,"points");C(this,"dustAccumulator",0);this.positions=new Float32Array(this.maxParticles*3),this.colors=new Float32Array(this.maxParticles*3);const e=new ge;e.setAttribute("position",new Fe(this.positions,3)),e.setAttribute("color",new Fe(this.colors,3)),e.setDrawRange(0,0);const n=new Co({size:.26,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});this.points=new Tl(e,n),this.points.frustumCulled=!1,t.add(this.points)}emitCrashBurst(t){for(let e=0;e<28;e++){this.particles.length>=this.maxParticles&&this.particles.shift();const n=Math.random()*Math.PI*2,i=2.5+Math.random()*6.5;this.particles.push({pos:t.clone().add(new _(0,.1,0)),vel:new _(Math.cos(n)*i,2+Math.random()*5.2,Math.sin(n)*i),age:0,maxAge:.4+Math.random()*.45,color:new Lt(Math.random()>.35?16756276:16733474),gravity:11.5})}for(let e=0;e<12;e++)this.particles.length>=this.maxParticles&&this.particles.shift(),this.particles.push({pos:t.clone().add(new _((Math.random()-.5)*.3,.12,(Math.random()-.5)*.3)),vel:new _((Math.random()-.5)*1.6,.9+Math.random()*1.4,(Math.random()-.5)*1.6),age:0,maxAge:.9+Math.random()*.7,color:new Lt(9741240),gravity:-.4})}clear(){this.particles.length=0,this.points.geometry.setDrawRange(0,0)}update(t,e){const n=(e.motorRpms[0]+e.motorRpms[1]+e.motorRpms[2]+e.motorRpms[3])*.25;if(!e.crashed&&e.position.y<2.4&&n>.22){const a=1-e.position.y/2.4,l=(14+n*42)*a;for(this.dustAccumulator+=l*t;this.dustAccumulator>=1;){this.dustAccumulator-=1,this.particles.length>=this.maxParticles&&this.particles.shift();const c=Math.random()*Math.PI*2,d=.25+Math.random()*.45,h=(1.6+n*4.2)*(.6+a*.6);this.particles.push({pos:new _(e.position.x+Math.cos(c)*d,Math.max(.06,e.position.y*.12),e.position.z+Math.sin(c)*d),vel:new _(Math.cos(c)*h+e.windVector.x*.35,.25+Math.random()*.55,Math.sin(c)*h+e.windVector.z*.35),age:0,maxAge:.45+Math.random()*.35,color:new Lt(12760475),gravity:.8})}}let i=0;for(let a=0;a<this.particles.length;a++){const l=this.particles[a];if(l.age+=t,l.age>=l.maxAge)continue;l.vel.y-=l.gravity*t,l.vel.multiplyScalar(1-1.6*t),l.pos.addScaledVector(l.vel,t),l.pos.y<.04&&(l.pos.y=.04,l.vel.y=Math.abs(l.vel.y)*.35);const c=1-l.age/l.maxAge,d=i*3;this.positions[d]=l.pos.x,this.positions[d+1]=l.pos.y,this.positions[d+2]=l.pos.z,this.colors[d]=l.color.r*c,this.colors[d+1]=l.color.g*c,this.colors[d+2]=l.color.b*c,this.particles[i]=l,i+=1}this.particles.length=i;const r=this.points.geometry.getAttribute("position"),o=this.points.geometry.getAttribute("color");r.needsUpdate=!0,o.needsUpdate=!0,this.points.geometry.setDrawRange(0,i)}}const ja=[14753096,2450411,14251782,366185,8141549,561586,15357964,16007006],Ja=[1976635,3359061,4144966,2042167,4674921],Ka=[15843965,14724201,13010498,9262372,16767916];class jm{constructor(t){C(this,"group",new Ie);C(this,"people",[]);t.add(this.group)}populateForScenario(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.people=[],t==="park"?(this.addPerson([new _(-14,0,8),new _(-14,0,-35),new _(-8,0,-35),new _(-8,0,8)],1.4,"walker"),this.addPerson([new _(16,0,10),new _(34,0,-8),new _(30,0,-32),new _(14,0,-24)],2.9,"jogger"),this.addPerson([new _(-34,0,-10),new _(-12,0,-48),new _(18,0,-48),new _(12,0,-14)],1.5,"walker"),this.addPerson([new _(38,0,-20),new _(38,0,-52)],2.7,"jogger"),this.addPerson([new _(-4.5,0,8.2)],0,"spectator"),this.addPerson([new _(4.2,0,8.5)],0,"spectator"),this.addPerson([new _(10.5,0,6)],0,"spectator")):t==="cinematic"?(this.addPerson([new _(-18,0,-28),new _(18,0,-28),new _(18,0,-64),new _(-18,0,-64)],1.5,"walker"),this.addPerson([new _(-42,0,-16),new _(-26,0,-42),new _(-10,0,-38),new _(-24,0,-14)],3,"jogger"),this.addPerson([new _(24,0,-14),new _(42,0,-34),new _(28,0,-54),new _(14,0,-34)],1.6,"walker"),this.addPerson([new _(-10,0,-76),new _(10,0,-76),new _(10,0,-110),new _(-10,0,-110)],2.8,"jogger"),this.addPerson([new _(-7.2,0,-44)],0,"spectator"),this.addPerson([new _(7.5,0,-46)],0,"spectator"),this.addPerson([new _(-4.8,0,8.2)],0,"spectator")):(this.addPerson([new _(-6.5,0,7.5)],0,"spectator"),this.addPerson([new _(-4.8,0,8.2)],0,"spectator"),this.addPerson([new _(6.8,0,7.8)],0,"spectator"),this.addPerson([new _(-36,0,-10),new _(-36,0,-58)],1.5,"walker"),this.addPerson([new _(56,0,-12),new _(56,0,-48)],2.7,"jogger"))}addPerson(t,e,n){const i=this.people.length,r=new Ie;r.position.copy(t[0]);const o=new Bt({color:ja[i%ja.length],roughness:.78}),a=new Bt({color:Ja[i%Ja.length],roughness:.85}),l=new Bt({color:Ka[i%Ka.length],roughness:.7}),c=new Bt({color:1841431,roughness:.9}),d=new he(.14,.78,.16);d.translate(0,-.39,0);const h=new ft(d,a);h.position.set(-.11,.82,0),h.castShadow=!0;const f=new ft(d,a);f.position.set(.11,.82,0),f.castShadow=!0;const p=new ft(new he(.42,.56,.22),o);p.position.set(0,1.1,0),p.castShadow=!0;const g=new he(.12,.54,.12);g.translate(0,-.25,0);const v=new ft(g,o);v.position.set(-.28,1.34,0),v.castShadow=!0;const m=new ft(g,o);m.position.set(.28,1.34,0),m.castShadow=!0;const u=new ft(new Dn(.145,12,12),l);u.position.set(0,1.54,0),u.castShadow=!0;const y=new ft(new Dn(.152,12,8,0,Math.PI*2,0,Math.PI*.52),c);y.position.set(0,1.56,0);const S=new Do(.75,.95,24);S.rotateX(-Math.PI/2);const x=new ft(S,new we({color:2278750,transparent:!0,opacity:0,side:He,depthWrite:!1}));x.position.y=.05,r.add(h,f,p,v,m,u,y,x),this.group.add(r),this.people.push({group:r,torso:p,head:u,cap:y,leftLeg:h,rightLeg:f,leftArm:v,rightArm:m,reactionRing:x,waypoints:t,currentTargetIdx:t.length>1?1:0,speed:e,phase:Math.random()*Math.PI*2,role:n,mood:"normal",wavePhase:Math.random()*Math.PI*2})}update(t,e,n){let i=1/0,r=!1,o=!1,a=0;for(const l of this.people){const c=e.x-l.group.position.x,d=e.z-l.group.position.z,h=Math.hypot(c,d);h<i&&(i=h);const f=!n&&h<.65&&e.y<1.85,p=!n&&h<3.8&&e.y<5.2,g=!n&&h>=3.8&&h<=12.5&&e.y>=1.5&&e.y<=11;f&&(o=!0),p?(r=!0,l.mood="ducking"):g?(l.mood="waving",a+=1):l.mood="normal";const v=l.reactionRing.material;if(t>0)if(l.mood==="ducking"){const m=h||.01;l.group.position.x-=c/m*2.4*t,l.group.position.z-=d/m*2.4*t,l.group.position.y=j.lerp(l.group.position.y,-.28,Math.min(1,t*10));const u=Math.atan2(c,d);l.group.rotation.y+=Math.atan2(Math.sin(u-l.group.rotation.y),Math.cos(u-l.group.rotation.y))*Math.min(1,t*8),l.leftArm.rotation.x=j.lerp(l.leftArm.rotation.x,-2.55,Math.min(1,t*12)),l.rightArm.rotation.x=j.lerp(l.rightArm.rotation.x,-2.55,Math.min(1,t*12)),l.leftArm.rotation.z=j.lerp(l.leftArm.rotation.z,-.45,Math.min(1,t*12)),l.rightArm.rotation.z=j.lerp(l.rightArm.rotation.z,.45,Math.min(1,t*12)),l.leftLeg.rotation.x=j.lerp(l.leftLeg.rotation.x,.35,Math.min(1,t*10)),l.rightLeg.rotation.x=j.lerp(l.rightLeg.rotation.x,-.35,Math.min(1,t*10)),v.color.setHex(15680580),v.opacity=.7,l.reactionRing.scale.setScalar(1.35)}else if(l.mood==="waving"){l.group.position.y=j.lerp(l.group.position.y,0,Math.min(1,t*8));const m=Math.atan2(c,d),u=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=u*Math.min(1,t*6),l.wavePhase+=t*9.5,l.rightArm.rotation.x=j.lerp(l.rightArm.rotation.x,-2.75,Math.min(1,t*10)),l.rightArm.rotation.z=.25+Math.sin(l.wavePhase)*.42,l.leftArm.rotation.x=j.lerp(l.leftArm.rotation.x,0,Math.min(1,t*8)),l.leftArm.rotation.z=j.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.leftLeg.rotation.x=j.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*8)),l.rightLeg.rotation.x=j.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*8)),v.color.setHex(2278750),v.opacity=.45,l.reactionRing.scale.setScalar(1)}else if(v.opacity=j.lerp(v.opacity,0,Math.min(1,t*6)),l.leftArm.rotation.z=j.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.rightArm.rotation.z=j.lerp(l.rightArm.rotation.z,0,Math.min(1,t*8)),l.role!=="spectator"&&l.waypoints.length>1){const m=l.waypoints[l.currentTargetIdx],u=m.x-l.group.position.x,y=m.z-l.group.position.z,S=Math.hypot(u,y);if(S<.45)l.currentTargetIdx=(l.currentTargetIdx+1)%l.waypoints.length;else{const R=Math.min(S,l.speed*t);l.group.position.x+=u/S*R,l.group.position.z+=y/S*R;const L=Math.atan2(u,y),T=Math.atan2(Math.sin(L-l.group.rotation.y),Math.cos(L-l.group.rotation.y));l.group.rotation.y+=T*Math.min(1,t*7)}const x=l.role==="jogger"?10.5:5.6,P=l.role==="jogger"?.68:.42;l.phase+=x*t;const A=Math.sin(l.phase)*P;l.leftLeg.rotation.x=A,l.rightLeg.rotation.x=-A,l.leftArm.rotation.x=-A*.9,l.rightArm.rotation.x=A*.9,l.group.position.y=Math.abs(Math.cos(l.phase))*(l.role==="jogger"?.08:.025)}else{l.group.position.y=j.lerp(l.group.position.y,0,Math.min(1,t*8)),l.leftArm.rotation.x=j.lerp(l.leftArm.rotation.x,0,Math.min(1,t*6)),l.rightArm.rotation.x=j.lerp(l.rightArm.rotation.x,0,Math.min(1,t*6)),l.leftLeg.rotation.x=j.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*6)),l.rightLeg.rotation.x=j.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*6));const m=Math.atan2(c,d),u=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=u*Math.min(1,t*3.5)}}return{tooClose:r,hitPerson:o,wavingCount:a,nearestDistanceM:i}}}function Jm(){return{grassMap:Km(),grassBump:Zm(),asphaltMap:Qm(),concreteMap:tg(),buildingGlassMap:eg(),buildingGlassRoughness:ng(),helipadMap:ig(),waterNormalMap:sg(),carbonMap:rg()}}function Km(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#476e3a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){const r=Math.random()*512,o=Math.random()*512,a=3+Math.random()*20,l=Math.random();l<.35?e.fillStyle="rgba(54, 88, 42, 0.24)":l<.72?e.fillStyle="rgba(84, 122, 58, 0.2)":l<.92?e.fillStyle="rgba(110, 134, 66, 0.16)":e.fillStyle="rgba(92, 78, 52, 0.14)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()}e.lineWidth=1;for(let i=0;i<4500;i++){const r=Math.random()*512,o=Math.random()*512;e.strokeStyle=Math.random()>.5?"rgba(130, 165, 82, 0.22)":"rgba(38, 62, 28, 0.22)",e.beginPath(),e.moveTo(r,o),e.lineTo(r+(Math.random()-.5)*4,o+3+Math.random()*5),e.stroke()}const n=new rn(t);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(95,95),n.anisotropy=8,n.colorSpace=ve,n}function Zm(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<n.data.length;r+=4){const o=90+Math.floor(Math.random()*85);n.data[r]=o,n.data[r+1]=o,n.data[r+2]=o,n.data[r+3]=255}e.putImageData(n,0,0);const i=new rn(t);return i.wrapS=_e,i.wrapT=_e,i.repeat.set(95,95),i}function Qm(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#2d323b",e.fillRect(0,0,256,256);for(let i=0;i<4e3;i++){const r=Math.random()*256,o=Math.random()*256,a=35+Math.floor(Math.random()*35);e.fillStyle=`rgb(${a},${a+2},${a+6})`,e.fillRect(r,o,2,2)}e.strokeStyle="rgba(18, 22, 28, 0.55)",e.lineWidth=2,e.strokeRect(1,1,254,254);const n=new rn(t);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(3,4),n.colorSpace=ve,n}function tg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#8b8f94",e.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const r=Math.random()*256,o=Math.random()*256,a=2+Math.random()*8,l=115+Math.floor(Math.random()*48);e.fillStyle=`rgba(${l},${l},${l-3},0.22)`,e.fillRect(r,o,a,a)}e.strokeStyle="rgba(55, 58, 64, 0.38)",e.lineWidth=2;for(let i=0;i<256;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const n=new rn(t);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(2,2),n.colorSpace=ve,n}function eg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,512,512);const n=8,i=12,r=6,o=6,a=512/n,l=512/i;for(let d=0;d<i;d++)for(let h=0;h<n;h++){const f=Math.random()<.24,p=e.createLinearGradient(h*a,d*l,h*a,(d+1)*l);if(f)p.addColorStop(0,"#f8deb0"),p.addColorStop(1,"#c99c62");else{const g=44+Math.floor(Math.random()*24);p.addColorStop(0,`rgb(${g+22}, ${g+42}, ${g+62})`),p.addColorStop(1,`rgb(${g}, ${g+16}, ${g+32})`)}e.fillStyle=p,e.fillRect(h*a+r*.5,d*l+o*.5,a-r,l-o)}const c=new rn(t);return c.wrapS=_e,c.wrapT=_e,c.repeat.set(1.5,2),c.anisotropy=8,c.colorSpace=ve,c}function ng(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#d0d0d0",e.fillRect(0,0,256,256);const n=8,i=12,r=256/n,o=256/i;e.fillStyle="#222222";for(let l=0;l<i;l++)for(let c=0;c<n;c++)e.fillRect(c*r+3,l*o+3,r-6,o-6);const a=new rn(t);return a.wrapS=_e,a.wrapT=_e,a.repeat.set(1.5,2),a}function ig(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#262c35",e.fillRect(0,0,512,512);for(let o=0;o<3500;o++){const a=32+Math.floor(Math.random()*28);e.fillStyle=`rgb(${a},${a+3},${a+7})`,e.fillRect(Math.random()*512,Math.random()*512,2,2)}const n=512/2,i=512/2;e.strokeStyle="#f59e0b",e.lineWidth=22,e.beginPath(),e.arc(n,i,224,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(248, 250, 252, 0.72)",e.lineWidth=8,e.setLineDash([22,16]),e.beginPath(),e.arc(n,i,165,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle="#f8fafc",e.fillRect(n-68,i-84,28,168),e.fillRect(n+40,i-84,28,168),e.fillRect(n-68,i-15,136,30);const r=new rn(t);return r.anisotropy=8,r.colorSpace=ve,r}function sg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=o/256*Math.PI*2,l=r/256*Math.PI*2,c=Math.cos(a*3+l*2)*.35+Math.cos(a*7-l*5)*.2+Math.sin(a*11+l*9)*.1,d=Math.sin(a*2-l*4)*.35+Math.cos(a*6+l*8)*.2+Math.sin(a*9-l*12)*.1,h=(r*256+o)*4;n.data[h]=Math.floor((c*.5+.5)*255),n.data[h+1]=Math.floor((d*.5+.5)*255),n.data[h+2]=235,n.data[h+3]=255}e.putImageData(n,0,0);const i=new rn(t);return i.wrapS=_e,i.wrapT=_e,i.repeat.set(28,28),i}function rg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.fillStyle="#1b1f26",e.fillRect(0,0,64,64);for(let i=0;i<64;i+=8)for(let r=0;r<64;r+=8){const o=(r+i)/8%2===0;e.fillStyle=o?"#262c36":"#161a20",e.fillRect(r,i,7,7)}const n=new rn(t);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(4,4),n.colorSpace=ve,n}class og{constructor(t,e="golden",n="partly_cloudy"){C(this,"scene");C(this,"textures");C(this,"scenarioGroup",new Ie);C(this,"gateVisuals",[]);C(this,"windSocks",[]);C(this,"clouds",[]);C(this,"lighthouseBeam",null);C(this,"waterMesh",null);C(this,"sunLight");C(this,"hemiLight");C(this,"skyMesh");C(this,"sunDisc");C(this,"groundMat");C(this,"currentTimeOfDay","golden");C(this,"currentWeather","partly_cloudy");this.scene=t,this.textures=Jm(),this.setupLightingAndSky(),this.setupBaseTerrain(),this.setupClouds(),this.currentWeather=n,this.setTimeOfDay(e,n),this.scene.add(this.scenarioGroup)}getTextures(){return this.textures}setupLightingAndSky(){const t=new Dn(680,32,20),e=new we({side:Ue,depthWrite:!1,fog:!1});this.skyMesh=new ft(t,e),this.scene.add(this.skyMesh),this.sunDisc=new ft(new qi(22,32),new we({color:16774097,fog:!1})),this.scene.add(this.sunDisc),this.hemiLight=new Wh(14676735,3887668,.85),this.scene.add(this.hemiLight),this.sunLight=new Yh(16771010,2.2),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=450;const n=145;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight)}setTimeOfDay(t,e=this.currentWeather){this.currentTimeOfDay=t,this.currentWeather=e;const n=document.createElement("canvas");n.width=4,n.height=256;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,256);e==="snow"?(r.addColorStop(0,"#6c85a3"),r.addColorStop(.38,"#a6bdd4"),r.addColorStop(.58,"#dce7f2"),r.addColorStop(1,"#c8d6e3"),this.scene.background=new Lt(13360104),this.scene.fog=new pn(14083312,.0042),this.sunLight.position.set(110,120,60),this.sunLight.color.setHex(15923199),this.sunLight.intensity=1.95,this.hemiLight.color.setHex(15266559),this.hemiLight.groundColor.setHex(13359334),this.hemiLight.intensity=1.15,this.sunDisc.visible=!1):e==="rain"?(r.addColorStop(0,"#1e2736"),r.addColorStop(.35,"#3b4859"),r.addColorStop(.55,"#647282"),r.addColorStop(1,"#2e3836"),this.scene.background=new Lt(5530226),this.scene.fog=new pn(6056570,.0052),this.sunLight.position.set(80,110,40),this.sunLight.color.setHex(12110040),this.sunLight.intensity=.85,this.hemiLight.color.setHex(8952234),this.hemiLight.groundColor.setHex(2634284),this.hemiLight.intensity=.75,this.sunDisc.visible=!1):e==="overcast"?(r.addColorStop(0,"#5a6b7d"),r.addColorStop(.38,"#8fa0b0"),r.addColorStop(.56,"#c3ced6"),r.addColorStop(1,"#556159"),this.scene.background=new Lt(11122626),this.scene.fog=new pn(12109006,.0042),this.sunLight.position.set(100,140,60),this.sunLight.color.setHex(14870768),this.sunLight.intensity=1.15,this.hemiLight.color.setHex(13358561),this.hemiLight.groundColor.setHex(4214848),this.hemiLight.intensity=.95,this.sunDisc.visible=!1):e==="bright_sun"?(r.addColorStop(0,"#1261c4"),r.addColorStop(.35,"#59a6f0"),r.addColorStop(.52,"#d9f0ff"),r.addColorStop(.62,"#f5fbff"),r.addColorStop(1,"#728d6b"),this.scene.background=new Lt(12378874),this.scene.fog=new pn(14216956,.0014),this.sunLight.position.set(110,185,55),this.sunLight.color.setHex(16777215),this.sunLight.intensity=3.1,this.hemiLight.color.setHex(15792383),this.hemiLight.groundColor.setHex(5403977),this.hemiLight.intensity=1.15,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)):t==="golden"?(r.addColorStop(0,"#193b6b"),r.addColorStop(.32,"#4178ad"),r.addColorStop(.49,"#d8a57a"),r.addColorStop(.56,"#f6c88e"),r.addColorStop(.64,"#b88f76"),r.addColorStop(1,"#4d5c48"),this.scene.background=new Lt(14395776),this.scene.fog=new pn(14201488,.0021),this.sunLight.position.set(170,68,-110),this.sunLight.color.setHex(16765590),this.sunLight.intensity=2.45,this.hemiLight.color.setHex(16770500),this.hemiLight.groundColor.setHex(3820085),this.hemiLight.intensity=.85,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16773580)):t==="sunset"?(r.addColorStop(0,"#131d3b"),r.addColorStop(.28,"#3b3766"),r.addColorStop(.46,"#a94f63"),r.addColorStop(.54,"#f08754"),r.addColorStop(.62,"#69414f"),r.addColorStop(1,"#272c2e"),this.scene.background=new Lt(12084830),this.scene.fog=new pn(10773086,.0024),this.sunLight.position.set(190,34,-135),this.sunLight.color.setHex(16748115),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14059913),this.hemiLight.groundColor.setHex(2631990),this.hemiLight.intensity=.72,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16757882)):(r.addColorStop(0,"#1754a8"),r.addColorStop(.35,"#4c94de"),r.addColorStop(.51,"#b0dcf7"),r.addColorStop(.6,"#dceff9"),r.addColorStop(1,"#627d5f"),this.scene.background=new Lt(9882601),this.scene.fog=new pn(11195886,.0018),this.sunLight.position.set(115,165,75),this.sunLight.color.setHex(16775661),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14873599),this.hemiLight.groundColor.setHex(4548160),this.hemiLight.intensity=.92,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)),this.groundMat&&(e==="snow"?(this.groundMat.map=null,this.groundMat.color.setHex(15003125),this.groundMat.roughness=.78):(this.groundMat.map=this.textures.grassMap,this.groundMat.color.setHex(16777215),this.groundMat.roughness=.93),this.groundMat.needsUpdate=!0);for(const c of this.clouds)for(const d of c.group.children)d.material.color.setHex(e==="rain"?6056056:e==="overcast"?11845321:e==="snow"?15660540:16777215);i.fillStyle=r,i.fillRect(0,0,4,256);const o=new rn(n);o.colorSpace=ve;const a=this.skyMesh.material;a.map&&a.map.dispose(),a.map=o,a.needsUpdate=!0;const l=this.sunLight.position.clone().normalize();this.sunDisc.position.copy(l.multiplyScalar(580)),this.sunDisc.lookAt(0,0,0)}setupBaseTerrain(){const t=new Ei(1200,1200);t.rotateX(-Math.PI/2),this.groundMat=new Bt({map:this.textures.grassMap,bumpMap:this.textures.grassBump,bumpScale:.14,roughness:.93,metalness:0});const e=new ft(t,this.groundMat);e.receiveShadow=!0,this.scene.add(e);const n=new Bt({color:4546380,roughness:.95,flatShading:!0}),i=new Bt({color:5727851,roughness:.92,flatShading:!0}),r=new Bt({color:15134709,roughness:.8,flatShading:!0}),o=42;for(let a=0;a<o;a++){const l=a/o*Math.PI*2,c=330+a%4*42,d=48+a*37%82,h=44+a*23%38,f=new ft(new Xn(h,d,7),a%3===0?n:i);if(f.position.set(Math.cos(l)*c,d*.44,Math.sin(l)*c),f.rotation.y=a*.9,this.scene.add(f),d>86){const p=new ft(new Xn(h*.34,d*.34,7),r);p.position.set(Math.cos(l)*c,d*.78,Math.sin(l)*c),p.rotation.y=a*.9,this.scene.add(p)}}}setupClouds(){const t=new Bt({color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.84});for(let e=0;e<22;e++){const n=new Ie,i=4+e%4;for(let r=0;r<i;r++){const o=10+(e*7+r*11)%14,a=new ft(new ks(o,1),t);a.position.set((r-i*.5)*11,r*5%4-2,r*13%10-5),a.scale.set(1.35,.55,1),n.add(a)}n.position.set(e*97%620-310,92+e*29%58,e*131%620-310),this.scene.add(n),this.clouds.push({group:n,speed:1.2+e%5*.45})}}buildScenario(t){for(;this.scenarioGroup.children.length>0;)this.scenarioGroup.remove(this.scenarioGroup.children[0]);this.gateVisuals.length=0,this.windSocks.length=0,this.lighthouseBeam=null,this.waterMesh=null;const e=[],n=[],i=[],r=new _(0,.08,0),o=new ft(new he(11,.04,15),new Bt({map:this.textures.asphaltMap,roughness:.88}));return o.position.set(0,.02,-1),o.receiveShadow=!0,this.scenarioGroup.add(o),this.addLandingPad({id:"home",name:"Home Launch Pad",position:new _(0,.08,0),radius:2.2,difficulty:"Easy"},.08,i,e),this.addWindSock(new _(6.5,0,-4.5),e),t==="park"?this.buildParkScenario(e,n,i):t==="racing"?this.buildRacingScenario(e,n,i):t==="technical"?this.buildTechnicalScenario(e,n,i):this.buildCinematicScenario(e,n,i),{scenario:t,homePosition:r,obstacles:e,gates:n,pads:i}}addWaterPlane(t,e,n){const i=new Ei(e,n);i.rotateX(-Math.PI/2);const r=new Bt({color:this.currentTimeOfDay==="sunset"?2507870:1989752,normalMap:this.textures.waterNormalMap,normalScale:new St(.42,.42),roughness:.14,metalness:.55,transparent:!0,opacity:.92}),o=new ft(i,r);o.position.copy(t),o.receiveShadow=!0,this.scenarioGroup.add(o),this.waterMesh=o}buildParkScenario(t,e,n){this.addWaterPlane(new _(66,.03,-24),56,84),this.addLandingPad({id:"east-pad",name:"East Lawn Pad",position:new _(24,.1,-18),radius:2,difficulty:"Easy"},.1,n,t),this.addArchitecturalBuilding(new _(-24,2.75,-24),new _(7,5.5,7),"concrete","Training Deck",t),this.addLandingPad({id:"deck-pad",name:"Elevated Deck Pad (5.5m)",position:new _(-24,5.58,-24),radius:1.9,difficulty:"Medium"},.08,n,t),this.addArchitecturalBuilding(new _(0,7,-56),new _(9,14,9),"glass","Observation Tower",t),this.addLandingPad({id:"tower-pad",name:"Tower Rooftop Pad (14m)",position:new _(0,14.08,-56),radius:2.1,difficulty:"Medium"},.08,n,t),this.addCylinderStructure(new _(34,0,-48),1.6,9,9741240,"Precision Pillar",t,!0),this.addLandingPad({id:"pillar-pad",name:"Precision Pillar (9m)",position:new _(34,9.08,-48),radius:1.35,difficulty:"Hard"},.08,n,t),[{pos:[0,4.2,-22],rotY:0},{pos:[20,5.5,-36],rotY:-.6},{pos:[16,6.5,-62],rotY:-1.7},{pos:[-18,6,-64],rotY:-2.9},{pos:[-20,4.5,-40],rotY:2.8}].forEach((o,a)=>{this.addRaceGate(a,new _(...o.pos),o.rotY,7.2,5.8,e,t)}),this.addSlalomPylons([new _(-12,0,-12),new _(-12,0,-28),new _(14,0,-10)],t),this.addWindSock(new _(-19,5.5,-20.5),t),this.addBoulders([[18,-8,1.4],[-16,-42,1.8],[26,-64,2.2],[-35,-14,1.6]]);const r=[[-45,0,-12],[-52,0,-34],[-42,0,-58],[-32,0,-82],[42,0,-16],[38,0,-68],[26,0,-86],[-15,0,26],[18,0,28],[-38,0,18],[40,0,16],[-65,0,-48],[4,0,-96],[-24,0,-98]];for(const[o,a,l]of r)this.addRealisticTree(new _(o,a,l),1+Math.abs(o*7+l)%5*.14,t)}buildRacingScenario(t,e,n){[{pos:[0,3.8,-24],rotY:0},{pos:[0,5,-56],rotY:.12},{pos:[18,7.5,-86],rotY:-.65},{pos:[52,10.5,-96],rotY:-1.45},{pos:[82,7,-76],rotY:-2.4},{pos:[74,4.2,-38],rotY:-3},{pos:[48,12,-18],rotY:2.35,w:7.4,h:6.2},{pos:[30,4,14],rotY:2},{pos:[-16,5.2,24],rotY:1.15},{pos:[-26,4.2,-6],rotY:.45}].forEach((r,o)=>{this.addRaceGate(o,new _(...r.pos),r.rotY,r.w??6.8,r.h??5.6,e,t)}),this.addSlalomPylons([new _(10,0,-40),new _(-10,0,-40),new _(38,0,-65),new _(56,0,-56),new _(12,0,8)],t),this.addLandingPad({id:"pit-pad",name:"Pit Stop Pad",position:new _(-11,.08,-10),radius:1.9,difficulty:"Easy"},.08,n,t);for(let r=0;r<24;r++){const o=r/24*Math.PI*2,a=118+r%3*16,l=25+Math.cos(o)*a,c=-35+Math.sin(o)*a;this.addRealisticTree(new _(l,0,c),1.15,t)}}buildTechnicalScenario(t,e,n){this.addBridgeArch(new _(0,0,-42),0,t),this.addArchitecturalBuilding(new _(0,8,-58),new _(6.5,16,6.5),"concrete","Chicane Center Pillar",t),this.addArchitecturalBuilding(new _(-4,9.5,-75),new _(6.5,19,6.5),"concrete","Chicane West Pillar",t),this.addArchitecturalBuilding(new _(6,11,-92),new _(6.5,22,6.5),"concrete","Chicane East Pillar",t),this.addArchitecturalBuilding(new _(8,13,-124),new _(14,26,12),"glass","North Skybridge Tower",t),this.addLandingPad({id:"tech-roof-pad",name:"Skybridge Rooftop Pad (26m)",position:new _(8,26.08,-124),radius:2.2,difficulty:"Hard"},.08,n,t),this.addArchitecturalBuilding(new _(15,14,-86),new _(9,28,14),"glass","Canyon West Wall",t),this.addArchitecturalBuilding(new _(41,14,-86),new _(9,28,14),"glass","Canyon East Wall",t),this.addCylinderStructure(new _(32,0,-56),4.5,24,4674921,"Corkscrew Tower",t,!0),this.addLandingPad({id:"corkscrew-pad",name:"Corkscrew Tower Top (24m)",position:new _(32,24.08,-56),radius:2.1,difficulty:"Hard"},.08,n,t),this.addSlalomPylons([new _(-22,0,-58),new _(22,0,-74),new _(-22,0,-92),new _(-24,0,-24),new _(-6,0,-18)],t);const i=[{pos:[0,3.8,-20],rotY:0,w:6.4,h:5.2,tag:"LAUNCH"},{pos:[0,3.8,-42],rotY:0,w:6.8,h:5.2,tag:"LOW TUNNEL"},{pos:[-14,5.5,-58],rotY:.35,rollZ:-.18,w:6.2,h:5.2,tag:"SIDEWAYS LEFT"},{pos:[14,7.5,-74],rotY:-.35,rollZ:.18,w:6.2,h:5.2,tag:"SIDEWAYS RIGHT"},{pos:[-12,10.5,-92],rotY:.25,rollZ:-.15,w:6.2,h:5.2,tag:"WEAVE LEFT"},{pos:[-12,16.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB UP ↑"},{pos:[-12,27.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB TOP ↑"},{pos:[8,30,-108],rotY:-Math.PI/2,w:6.8,h:5.4,tag:"HIGH CREST →"},{pos:[28,25.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"DIVE DOWN ↓"},{pos:[28,13.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"PULL OUT ↓"},{pos:[28,4.8,-86],rotY:Math.PI,w:6.8,h:5.4,tag:"CANYON LOW"},{pos:[45,9.5,-60],rotY:Math.PI-.5,rollZ:.2,w:6.4,h:5.4,tag:"SPIRAL UP"},{pos:[34,17,-40],rotY:Math.PI/2+.3,rollZ:.18,w:6.4,h:5.4,tag:"CORKSCREW"},{pos:[12,16.5,-24],rotY:Math.PI/2,w:7,h:5.4,tag:"SPLIT-S TOP"},{pos:[12,4.5,-24],rotY:-Math.PI/2,w:7,h:5.4,tag:"SPLIT-S UNDER"},{pos:[-14,4.4,-18],rotY:.75,rollZ:-.22,w:6.4,h:5.2,tag:"FINAL BANK"}];i.forEach((c,d)=>{this.addRaceGate(d,new _(...c.pos),c.rotY,c.w??6.5,c.h??5.4,e,t,c.pitchX??0,c.rollZ??0,c.tag)});const r=i.map(c=>new _(...c.pos)),o=new Po(r,!0,"catmullrom",.35),a=new Xs(o,200,.14,6,!0),l=new we({color:3718648,transparent:!0,opacity:.24});this.scenarioGroup.add(new ft(a,l)),this.addWaterPlane(new _(12,.03,-200),320,110);for(let c=0;c<20;c++){const d=c/20*Math.PI*2,h=115+c%3*18;this.addRealisticTree(new _(12+Math.cos(d)*h,0,-65+Math.sin(d)*h),1.2,t)}}buildCinematicScenario(t,e,n){this.addWaterPlane(new _(0,.03,-210),420,140);const i=0,r=-48;this.addCylinderStructure(new _(i,0,r),5.4,2.2,8159109,"Lighthouse Plinth",t,!0),this.addCylinderStructure(new _(i,2.2,r),4.2,8,15857145,"Lighthouse Base",t,!0),this.addCylinderStructure(new _(i,10.2,r),3.5,9.8,13183530,"Lighthouse Mid",t,!0),this.addCylinderStructure(new _(i,20,r),2.9,9,15857145,"Lighthouse Upper",t,!0);const o=new ft(new De(3.6,3.2,.65,24),new Bt({color:1976635,roughness:.5,metalness:.5}));o.position.set(i,29.1,r),o.castShadow=!0,this.scenarioGroup.add(o);const a=new ft(new De(2.4,2.4,3.6,16),new Bt({color:16708551,emissive:16096779,emissiveIntensity:1.25,roughness:.15}));a.position.set(i,31.1,r),this.scenarioGroup.add(a);const l=new Ie;l.position.set(i,31.1,r);const c=new we({color:16771491,transparent:!0,opacity:.14,depthWrite:!1,side:He});for(const p of[-1,1]){const g=new ft(new Xn(6.5,42,16,1,!0),c);g.rotation.z=p*(Math.PI/2),g.position.x=p*21,l.add(g)}this.scenarioGroup.add(l),this.lighthouseBeam=l;const d=new ft(new Xn(3.2,3.6,16),new Bt({color:1976635,roughness:.45,metalness:.35}));d.position.set(i,34.6,r),d.castShadow=!0,this.scenarioGroup.add(d),this.addBridgeArch(new _(-34,0,-28),0,t),this.addBridgeArch(new _(34,0,-28),0,t);const h=[{pos:[-26,9,-76],size:[14,18,14],style:"glass",name:"West Glass Tower",hasPad:!0},{pos:[26,12,-76],size:[14,24,14],style:"glass",name:"East Skyscraper",hasPad:!0},{pos:[-22,6.5,-108],size:[12,13,12],style:"concrete",name:"North-West Loft"},{pos:[22,8,-108],size:[12,16,12],style:"glass",name:"North-East Studio"},{pos:[0,14,-132],size:[22,28,12],style:"glass",name:"Canyon Backdrop"}];for(const p of h)if(this.addArchitecturalBuilding(new _(...p.pos),new _(...p.size),p.style,p.name,t),p.hasPad){const g=p.pos[1]+p.size[1]*.5;this.addLandingPad({id:`roof-${p.name}`,name:`${p.name} Helipad (${g.toFixed(0)}m)`,position:new _(p.pos[0],g+.08,p.pos[2]),radius:2.3,difficulty:"Medium"},.08,n,t)}[{pos:[-34,4.5,-28],rotY:0},{pos:[-16,11,-56],rotY:-.4},{pos:[0,9,-92],rotY:0},{pos:[16,11,-56],rotY:-2.7},{pos:[34,4.5,-28],rotY:Math.PI}].forEach((p,g)=>{this.addRaceGate(g,new _(...p.pos),p.rotY,7.5,6,e,t)}),this.addBoulders([[-14,-42,1.5],[15,-45,1.9],[-48,-32,2.3],[48,-34,2]]);for(const[p,g]of[[-54,-18],[-58,-48],[-50,-82],[54,-18],[58,-48],[50,-82]])this.addRealisticTree(new _(p,0,g),1.25,t)}addArchitecturalBuilding(t,e,n,i,r){const o=n==="glass"?new Bt({map:this.textures.buildingGlassMap,roughnessMap:this.textures.buildingGlassRoughness,roughness:.45,metalness:.62}):new Bt({map:this.textures.concreteMap,roughness:.85,metalness:.08}),a=new Bt({map:this.textures.concreteMap,color:6583435,roughness:.9}),l=new ft(new he(e.x,e.y,e.z),[o,o,a,a,o,o]);l.position.copy(t),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l);const c=t.y+e.y*.5,d=new Bt({color:3359061,roughness:.7}),h=.4,f=.25,p=new ft(new he(e.x,h,f),d);p.position.set(t.x,c+h*.5,t.z-e.z*.5+f*.5);const g=p.clone();g.position.z=t.z+e.z*.5-f*.5;const v=new ft(new he(f,h,e.z),d);v.position.set(t.x+e.x*.5-f*.5,c+h*.5,t.z);const m=v.clone();m.position.x=t.x-e.x*.5+f*.5,this.scenarioGroup.add(p,g,v,m),r.push({type:"box",min:new _(t.x-e.x*.5,t.y-e.y*.5,t.z-e.z*.5),max:new _(t.x+e.x*.5,t.y+e.y*.5,t.z+e.z*.5),label:i})}addLandingPad(t,e,n,i){const r=new De(t.radius,t.radius*1.04,e,32),o=new Bt({map:this.textures.helipadMap,roughness:.75}),a=new Bt({color:16096779,roughness:.5}),l=new ft(r,[a,o,a]);l.position.set(t.position.x,t.position.y-e*.5,t.position.z),l.receiveShadow=!0,l.castShadow=!0,this.scenarioGroup.add(l);const c=new we({color:t.difficulty==="Hard"?16007006:t.difficulty==="Medium"?16096779:2278750});for(let d=0;d<4;d++){const h=d/4*Math.PI*2+Math.PI/4,f=new ft(new Dn(.11,8,8),c);f.position.set(t.position.x+Math.cos(h)*(t.radius-.12),t.position.y+.08,t.position.z+Math.sin(h)*(t.radius-.12)),this.scenarioGroup.add(f)}n.push(t),t.position.y>.2&&i.push({type:"cylinder",center:new _(t.position.x,t.position.y-e,t.position.z),radius:t.radius,height:e,label:t.name})}addRaceGate(t,e,n,i,r,o,a,l=0,c=0,d){const h=new Ie;h.position.copy(e);const f=new me(l,n,c,"YXZ"),p=new en().setFromEuler(f);h.quaternion.copy(p);const g=.42,v=Math.abs(l)>.7,m=new Bt({color:v?11032055:3718648,emissive:v?8266446:165063,emissiveIntensity:.45,roughness:.3}),u=new Bt({color:1976635,roughness:.6}),y=new ft(new he(i+g*2,g,g),m);y.position.set(0,r*.5+g*.5,0),y.castShadow=!0,h.add(y);const S=new ft(new he(i+g*2,g,g),m);S.position.set(0,-r*.5-g*.5,0),S.castShadow=!0,h.add(S);for(const b of[-1,1]){const D=new ft(new he(g,r,g),m);if(D.position.set(b*(i*.5+g*.5),0,0),D.castShadow=!0,h.add(D),!v&&Math.abs(c)<.05){const z=e.y-r*.5-g;if(z>.1){const O=new ft(new De(.14,.18,z,8),u);O.position.set(b*(i*.5+g*.5),-r*.5-g-z*.5,0),O.castShadow=!0,h.add(O)}}}const x=new we({color:16096779}),P=new ft(new Lo(.65,0),x),A=v?0:r*.5+1.8;P.position.set(0,A,v?-1.4:0),h.add(P),this.scenarioGroup.add(h),this.gateVisuals.push({frameMat:m,beaconMesh:P,beaconMat:x,baseY:A});const R=new _(0,0,-1).applyQuaternion(p).normalize(),L=new _(1,0,0).applyQuaternion(p).normalize(),T=new _(0,1,0).applyQuaternion(p).normalize();if(o.push({id:t,position:e.clone(),normal:R,right:L,up:T,width:i,height:r,rotationY:n,pitchX:l,rollZ:c,tag:d}),!v)for(const b of[-1,1]){const D=e.clone().addScaledVector(L,b*(i*.5+g*.5));a.push({type:"cylinder",center:new _(D.x,0,D.z),radius:.28,height:e.y+r*.5+g,label:`Gate ${t+1} Post`})}}addCylinderStructure(t,e,n,i,r,o,a=!1){const l=new ft(new De(e,e,n,24),new Bt({color:i,map:a?this.textures.concreteMap:null,roughness:.72,metalness:.08}));l.position.set(t.x,t.y+n*.5,t.z),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l),o.push({type:"cylinder",center:t.clone(),radius:e,height:n,label:r})}addBridgeArch(t,e,n){const l=new _(Math.cos(e),0,-Math.sin(e));for(const d of[-1,1]){const h=t.clone().addScaledVector(l,d*7.3);h.y=9.5*.5,this.addArchitecturalBuilding(h,new _(2.6,9.5,4.4),"concrete","Bridge Pillar",n)}const c=t.clone();c.y=9.5+1.1,this.addArchitecturalBuilding(c,new _(12+2.6*2,2.2,4.4+.6),"concrete","Bridge Deck",n)}addSlalomPylons(t,e){const n=new Bt({color:16347926,roughness:.35}),i=new Bt({color:16317180,roughness:.35});for(const r of t){const a=new ft(new De(.28,.4,8.5,12),n);a.position.set(r.x,8.5*.5,r.z),a.castShadow=!0,this.scenarioGroup.add(a);const l=new ft(new De(.32,.34,1.2,12),i);l.position.set(r.x,8.5*.72,r.z),this.scenarioGroup.add(l),e.push({type:"cylinder",center:new _(r.x,0,r.z),radius:.38,height:8.5,label:"Slalom Pylon"})}}addBoulders(t){const e=new Bt({map:this.textures.concreteMap,color:8157812,roughness:.92,flatShading:!0});for(const[n,i,r]of t){const o=new ft(new ks(r,1),e);o.position.set(n,r*.42,i),o.scale.set(1.25,.68,1.05),o.rotation.set(n*.3,i*.2,.1),o.castShadow=!0,o.receiveShadow=!0,this.scenarioGroup.add(o)}}addRealisticTree(t,e,n){const i=3.4*e,r=new ft(new De(.24*e,.44*e,i,9),new Bt({color:6044708,roughness:.94}));r.position.set(t.x,i*.5,t.z),r.castShadow=!0,r.receiveShadow=!0,this.scenarioGroup.add(r);const o=[2511922,3106876,3897412];[{y:i+1.2*e,r:2.8*e,h:3.8*e},{y:i+3.2*e,r:2.2*e,h:3.4*e},{y:i+5*e,r:1.45*e,h:2.8*e}].forEach((l,c)=>{const d=new Bt({color:o[c%o.length],roughness:.88,flatShading:!0}),h=new ft(new Xn(l.r,l.h,9),d);h.position.set(t.x,l.y,t.z),h.rotation.y=c*.7,h.castShadow=!0,h.receiveShadow=!0,this.scenarioGroup.add(h)}),n.push({type:"cylinder",center:new _(t.x,0,t.z),radius:1.55*e,height:i+6*e,label:"Tree"})}addWindSock(t,e){const i=new ft(new De(.06,.08,5,8),new Bt({color:14870768,metalness:.45,roughness:.35}));i.position.set(t.x,t.y+5*.5,t.z),i.castShadow=!0,this.scenarioGroup.add(i);const r=new Ie;r.position.set(t.x,t.y+5-.15,t.z);const o=new De(.12,.32,1.9,12,1,!0);o.rotateX(Math.PI/2),o.translate(0,0,1);const a=new Bt({color:16734751,side:He,roughness:.6}),l=new ft(o,a);l.castShadow=!0,r.add(l),this.scenarioGroup.add(r),this.windSocks.push({pivot:r,cone:l}),e.push({type:"cylinder",center:t.clone(),radius:.14,height:5,label:"Windsock Pole"})}updateVisuals(t,e,n,i){for(const o of this.clouds)o.group.position.x+=(o.speed+i.x*.25)*t,o.group.position.z+=i.z*.25*t,o.group.position.x>340&&(o.group.position.x=-340),o.group.position.x<-340&&(o.group.position.x=340),o.group.position.z>340&&(o.group.position.z=-340),o.group.position.z<-340&&(o.group.position.z=340);this.waterMesh&&(this.textures.waterNormalMap.offset.x=e*.035%1,this.textures.waterNormalMap.offset.y=e*.022%1),this.lighthouseBeam&&(this.lighthouseBeam.rotation.y=e*.42);for(let o=0;o<this.gateVisuals.length;o++){const a=this.gateVisuals[o];if(o===n){const l=.65+.35*Math.sin(e*6);a.frameMat.color.setHex(16498468),a.frameMat.emissive.setHex(16096779),a.frameMat.emissiveIntensity=.55+l*.65,a.beaconMesh.visible=!0,a.beaconMat.color.setHex(16498468),a.beaconMesh.position.y=a.baseY+Math.sin(e*4.5)*.45,a.beaconMesh.rotation.y=e*2.4}else o===(n+1)%this.gateVisuals.length?(a.frameMat.color.setHex(3718648),a.frameMat.emissive.setHex(165063),a.frameMat.emissiveIntensity=.4,a.beaconMesh.visible=!1):o<n?(a.frameMat.color.setHex(3462041),a.frameMat.emissive.setHex(366185),a.frameMat.emissiveIntensity=.3,a.beaconMesh.visible=!1):(a.frameMat.color.setHex(6583435),a.frameMat.emissive.setHex(1976635),a.frameMat.emissiveIntensity=.15,a.beaconMesh.visible=!1)}const r=Math.hypot(i.x,i.z);for(const o of this.windSocks)if(r>.15){const a=Math.atan2(i.x,i.z);o.pivot.rotation.y=a+Math.sin(e*4.2)*.08;const l=j.clamp(r/9,0,1);o.cone.rotation.x=j.lerp(1.15,.05,l)+Math.sin(e*8)*.04*l}else o.cone.rotation.x=1.25}}const Bl="dji_drone_sim_env_v5";function ag(){const s={droneProfile:"avata2",timeOfDay:"golden",weather:"partly_cloudy",ambientTempC:21,ndFilter:"nd8",windSpeed:2,windDirectionDeg:45,windGusts:!0,fpvCameraTiltDeg:20,batterySimulation:!0,requireCscArm:!0,showArtificialHorizon:!0,showRuleOfThirds:!0,showStickOverlay:!0,showFlightTrail:!1,soundEnabled:!0,soundVolume:.65};try{const t=localStorage.getItem(Bl);if(t)return{...s,...JSON.parse(t)}}catch{}return s}class lg{constructor(){C(this,"canvas");C(this,"renderer");C(this,"scene");C(this,"camera");C(this,"sceneBuilder");C(this,"droneModel");C(this,"particles");C(this,"people");C(this,"rain");C(this,"snow");C(this,"physics");C(this,"controller");C(this,"course");C(this,"cineCoach");C(this,"sound");C(this,"hud");C(this,"calModal");C(this,"cineModal");C(this,"env");C(this,"cameraMode","chase");C(this,"paused",!1);C(this,"activeScenario");C(this,"chaseCamPos",new _(0,2.2,4));C(this,"chaseLookTarget",new _(0,.5,0));C(this,"smoothYaw",0);C(this,"lastTime",performance.now());C(this,"elapsedSec",0);C(this,"wasPeopleTooClose",!1);C(this,"wasPeopleWaving",!1);C(this,"tmpVec",new _);C(this,"tmpEuler",new me(0,0,0,"YXZ"));C(this,"tmpQuat",new en);C(this,"tmpTiltQuat",new en);C(this,"tmpProj",new _);C(this,"animate",()=>{requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)/1e3,.05);this.lastTime=t;const{input:n,actions:i,gamepad:r}=this.controller.poll(e,this.physics.state.flightMode);if(r.connected&&Math.abs(n.throttleRaw)>.2&&this.sound.unlock(),this.calModal.getIsOpen()&&this.calModal.updateLive(r),i.pause&&(this.paused=!this.paused),i.reset&&this.resetDrone(),i.armToggle&&!this.physics.state.armed&&!this.physics.state.crashed&&(this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))),i.turtleFlip&&this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!"),i.quickFlip)if(this.physics.triggerQuickTrick(i.quickFlip)){const h={frontflip:"FRONTFLIP!",backflip:"BACKFLIP!",roll_left:"BARREL ROLL LEFT!",roll_right:"BARREL ROLL!"};this.hud.showToast(h[i.quickFlip],"Use ACRO (4) for free manual stick flips")}else this.hud.showToast("CLIMB ABOVE 2m TO FLIP","Need altitude clearance first");if(i.rth&&(this.physics.toggleRTH()?this.hud.showToast("RETURN TO HOME ACTIVE","Ascending to 26m and flying back to Home Pad"):this.physics.state.grounded&&this.physics.state.position.distanceTo(this.physics.state.homePosition)<2.5?this.hud.showToast("ALREADY AT HOME PAD","Take off & fly away from pad to engage RTH"):this.hud.showToast("RTH CANCELLED","Manual pilot control resumed")),i.rthShortTap&&this.hud.showToast("EMERGENCY BRAKE / HOVER","Hold RTH button (~0.6s) to Return to Home"),i.cameraToggle&&this.cycleCameraMode(),i.gimbalSnap){const h=this.physics.snapGimbalAngle();this.hud.showToast(`CAMERA ANGLE ${h>0?"+":""}${h}°`,"Scroll Gimbal Dial or Q/E for fine tilt")}if(i.cycleNdFilter){const h=["none","nd8","nd16","nd32","nd64"];this.env.ndFilter=h[(h.indexOf(this.env.ndFilter)+1)%h.length];const f=Cs(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${f.ndLabel}`,`${f.evLabel} · Shutter ${f.shutterLabel}`)}i.modeSelect&&this.setFlightMode(i.modeSelect);const o=!this.paused&&!this.calModal.getIsOpen()&&!this.cineModal.getIsOpen();if(o){this.elapsedSec+=e;const h=this.physics.step(e,n,this.env,this.controller.getConfig().acroRates,this.activeScenario.obstacles,i.brakePressed);h.justArmed&&(this.sound.unlock(),this.sound.playArmChime(),this.hud.showToast("ROTORS ACTIVE","Push Left Stick UP to take off & climb")),h.justDisarmed&&(this.sound.playDisarmChime(),this.hud.showToast("MOTORS STOPPED","Hold sticks DOWN & IN (↘ ↙) to restart")),h.justCrashed&&(this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position));const f=this.course.update(e,this.physics.state.position,h.justLanded,h.landingVerticalSpeed);for(const p of f)this.hud.showToast(p.title,p.subtitle),p.type==="gate_passed"?this.sound.playGateChime(p.gateIndex??1):p.type==="lap_complete"?this.sound.playLapFanfare():p.type==="landing_scored"&&this.sound.playLandingSuccess(p.score??80)}this.droneModel.update(this.physics.state,o?e:0,this.env.showFlightTrail,this.cameraMode!=="fpv");const a=this.course.getStatus();this.sceneBuilder.updateVisuals(o?e:0,this.elapsedSec,a.activeGateIndex,this.physics.state.windVector),this.particles.update(o?e:0,this.physics.state);const l=this.people.update(o?e:0,this.physics.state.position,this.physics.state.grounded);o&&!this.physics.state.crashed&&(l.hitPerson?(this.physics.forceCrash("Safety violation: Contact with pedestrian!"),this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position)):l.tooClose&&!this.wasPeopleTooClose?this.hud.showToast("⚠ SAFETY ALERT","Too close! Pedestrians are ducking & moving away"):l.wavingCount>0&&!l.tooClose&&!this.wasPeopleWaving&&this.hud.showToast("👋 SUBJECT WAVING!","Great safe filming distance (4–12m)"),this.wasPeopleTooClose=l.tooClose,this.wasPeopleWaving=l.wavingCount>0),this.updateCamera(e);const c=Cs(this.env.weather,this.env.ndFilter);this.renderer.toneMappingExposure=c.toneMappingExposure,this.canvas.style.filter=c.cssFilter,this.rain.update(o?e:0,this.env.weather==="rain",this.camera.position,this.physics.state.windVector),this.snow.update(o?e:0,this.elapsedSec,this.env.weather==="snow",this.camera.position,this.physics.state.windVector);const d=o?this.cineCoach.update(e,this.elapsedSec,this.physics.state,this.camera.quaternion,n):{justCompleted:!1,state:this.cineCoach.getState()};d.justCompleted&&this.sound.playLapFanfare(),this.sound.update(this.physics.state,this.env,e,!o,this.physics.propwashIntensity),this.hud.update({state:this.physics.state,cameraMode:this.cameraMode,input:n,gamepad:r,stickMode:this.controller.getConfig().stickMode,course:a,env:this.env,paused:this.paused,activeGateScreenPos:this.cineCoach.isActive()?null:this.computeGateWaypoint(),cineCoach:d.state,cineSubjectScreenPos:this.computeCineSubjectScreenPos(),propwashIntensity:this.physics.propwashIntensity,armHoldProgress:this.physics.armHoldProgress,exposure:c,peopleTooClose:l.tooClose,peopleWaving:l.wavingCount>0}),this.renderer.render(this.scene,this.camera)});const t=document.getElementById("sim-canvas");this.canvas=t;const e=document.getElementById("hud-root"),n=document.getElementById("modal-root");this.env=ag(),this.renderer=new Dm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Qa,this.renderer.toneMapping=el,this.renderer.toneMappingExposure=1.08,this.scene=new bh,this.camera=new qe(75,window.innerWidth/window.innerHeight,.08,950),this.sceneBuilder=new og(this.scene,this.env.timeOfDay,this.env.weather),this.droneModel=new Ym(this.scene,this.sceneBuilder.getTextures().carbonMap),this.particles=new $m(this.scene),this.people=new jm(this.scene),this.rain=new Wm(this.scene),this.snow=new Xm(this.scene),this.physics=new zm(void 0,this.env.droneProfile),this.controller=new Om,this.course=new Nm,this.cineCoach=new Um(this.scene),this.sound=new Im,this.calModal=new km(n,this.controller),this.cineModal=new Hm(n,{onSelectLesson:r=>this.startCinematicLesson(r),onStopLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")}}),this.hud=new qm(e,this.env,{onFlightMode:r=>this.setFlightMode(r),onCameraMode:r=>this.setCameraMode(r),onScenario:r=>this.loadScenario(r),onToggleRTH:()=>{this.physics.toggleRTH()&&this.hud.showToast("RETURN TO HOME","Climbing to safe altitude (26m)")},onReset:()=>this.resetDrone(),onArmMotors:()=>{this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))},onTurtleFlip:()=>{this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!")},onQuickFlip:()=>{this.physics.triggerQuickTrick("frontflip")?this.hud.showToast("360° FLIP!","Switch to ACRO (4) for free manual flips on sticks"):this.hud.showToast("CLIMB HIGHER TO FLIP","Climb above 2m (or switch to ACRO mode for free flips)")},onTogglePause:()=>{this.paused=!this.paused},onOpenCalibration:()=>{this.cineModal.getIsOpen()&&this.cineModal.close(),this.calModal.open()},onOpenCineAcademy:()=>{this.calModal.getIsOpen()&&this.calModal.close(),this.cineModal.open(this.cineCoach.getState())},onRestartCineLesson:()=>{const r=this.cineCoach.getActiveLesson();r&&this.startCinematicLesson(r.id)},onNextCineLesson:()=>{const r=this.cineCoach.getNextLessonId();r&&this.startCinematicLesson(r)},onExitCineLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")},onEnvChanged:r=>{const o=r.timeOfDay!==this.env.timeOfDay||r.weather!==this.env.weather,a=r.weather!==this.env.weather,l=r.ndFilter!==this.env.ndFilter,c=r.droneProfile!==this.env.droneProfile;if(this.env=r,o&&this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,this.env.weather),a){const d=Cs(this.env.weather,this.env.ndFilter);this.hud.showToast(zl[this.env.weather],`Recommended filter: ${Gs[d.recommendedNd]} · Current: ${d.evLabel}`)}else if(l){const d=Cs(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${d.ndLabel}`,`${d.evLabel} · Shutter ${d.shutterLabel}`)}if(c){this.physics.setProfile(this.env.droneProfile);const d=Vi[this.env.droneProfile];this.hud.showToast(d.name,d.summary)}try{localStorage.setItem(Bl,JSON.stringify(this.env))}catch{}}}),this.loadScenario("park"),this.applyUrlParams();const i=()=>this.sound.unlock();window.addEventListener("pointerdown",i,{once:!0}),window.addEventListener("keydown",i,{once:!0}),window.addEventListener("resize",()=>this.onResize()),this.animate()}applyUrlParams(){const t=new URLSearchParams(window.location.search),e=t.get("weather");if(e==="bright_sun"||e==="partly_cloudy"||e==="overcast"||e==="rain"||e==="snow"){this.env.weather=e;const l={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=l[e],this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,e)}const n=t.get("nd");(n==="none"||n==="nd8"||n==="nd16"||n==="nd32"||n==="nd64")&&(this.env.ndFilter=n);const i=t.get("scenario");(i==="park"||i==="racing"||i==="technical"||i==="cinematic")&&this.loadScenario(i);const r=t.get("cine");(r==="dronie"||r==="parallax_slide"||r==="tilt_reveal"||r==="orbit"||r==="arch_crane")&&this.startCinematicLesson(r);const o=t.get("cam");(o==="fpv"||o==="chase"||o==="los")&&(this.cameraMode=o);const a=parseFloat(t.get("alt")??"");if(!Number.isNaN(a)&&a>.5){const l=parseFloat(t.get("z")??"0")||0,c=parseFloat(t.get("x")??"0")||0,d=parseFloat(t.get("yaw")??"0")||0;this.physics.teleportToPose(new _(c,a,l),j.degToRad(d),-6),this.smoothYaw=j.degToRad(d),this.chaseCamPos.set(c,a+1.4,l+3.6),this.chaseLookTarget.set(c,a,l-2)}}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}loadScenario(t,e=!1){!e&&this.cineCoach.isActive()&&this.cineCoach.stop(),this.activeScenario=this.sceneBuilder.buildScenario(t),this.people.populateForScenario(t),this.course.configure(t,this.activeScenario.gates,this.activeScenario.pads),this.resetDrone();const n={park:"Training Park & Precision Pads",racing:"FPV Racing Circuit (10 Gates)",technical:"Pro 3D Technical Course (16 Gates · Up/Down/Sideways)",cinematic:"Cinematic Orbit & Obstacle Alley"};e||this.hud.showToast(n[t],"Ready for takeoff")}startCinematicLesson(t){this.activeScenario.scenario!=="cinematic"&&this.loadScenario("cinematic",!0);const e=this.cineCoach.startLesson(t);this.physics.setFlightMode("cine"),this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.cameraMode="fpv",this.env.showRuleOfThirds=!0,this.smoothYaw=e.startYawRad,this.hud.showToast(e.title,e.stickTip)}setFlightMode(t){this.physics.setFlightMode(t,this.env.fpvCameraTiltDeg),t==="acro"&&this.cameraMode==="los"&&(this.cameraMode="fpv");const e={cine:["CINE MODE","Ultra-smooth stabilized camera flight · Max 6 m/s"],normal:["NORMAL MODE","GPS hover hold & smooth braking · Max 15 m/s"],sport:["SPORT MODE","High-speed stabilized flight · Max 27 m/s"],acro:["ACRO / MANUAL MODE","Full 6-DOF FPV manual rate control · No self-leveling"]};this.hud.showToast(e[t][0],e[t][1])}setCameraMode(t){this.cameraMode=t;const e={fpv:"FPV / Drone Camera View",chase:"3rd-Person Chase View",los:"Line-of-Sight Ground Pilot View"};this.hud.showToast(e[t],"Press C anytime to cycle views")}cycleCameraMode(){const t=["fpv","chase","los"],e=t[(t.indexOf(this.cameraMode)+1)%t.length];this.setCameraMode(e)}resetDrone(){const t=this.cineCoach.getActiveLesson();if(t){const e=this.cineCoach.startLesson(t.id);this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.smoothYaw=e.startYawRad;return}this.physics.reset(this.activeScenario.homePosition,!0,!this.env.requireCscArm),this.controller.resetKeyboardThrottle(),this.droneModel.clearTrail(),this.particles.clear(),this.course.resetRun(),this.smoothYaw=0,this.chaseCamPos.set(this.activeScenario.homePosition.x,this.activeScenario.homePosition.y+1.8,this.activeScenario.homePosition.z+3.8),this.chaseLookTarget.copy(this.physics.state.position)}updateCamera(t){const e=this.physics.state;if(this.cameraMode==="fpv"){const n=e.velocity.length(),i=e.flightMode==="acro"?Math.min(14,n*.42):e.flightMode==="sport"?Math.min(7,n*.22):0,r=(e.flightMode==="acro"?94:76)+i;if(Math.abs(this.camera.fov-r)>.15&&(this.camera.fov=j.lerp(this.camera.fov,r,Math.min(1,t*7)),this.camera.updateProjectionMatrix()),this.tmpVec.set(0,.01,-.18).applyQuaternion(e.quaternion),this.camera.position.copy(e.position).add(this.tmpVec),e.flightMode==="acro"||e.crashed||this.physics.isPerformingTrick()){const o=e.flightMode==="acro"&&!e.grounded?this.physics.propwashIntensity*.014+Math.min(.005,n*15e-5):0,a=o*Math.sin(this.elapsedSec*53),l=o*Math.cos(this.elapsedSec*47);this.tmpTiltQuat.setFromEuler(new me(j.degToRad(e.crashed||this.physics.isPerformingTrick()?0:e.gimbalPitchDeg)+a,0,l,"YXZ")),this.camera.quaternion.copy(e.quaternion).multiply(this.tmpTiltQuat)}else{this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const o=j.degToRad(e.gimbalPitchDeg);this.tmpQuat.setFromEuler(new me(o,this.tmpEuler.y,0,"YXZ")),this.camera.quaternion.slerp(this.tmpQuat,1-Math.exp(-t*24))}}else if(this.cameraMode==="chase"){Math.abs(this.camera.fov-72)>.2&&(this.camera.fov=j.lerp(this.camera.fov,72,Math.min(1,t*8)),this.camera.updateProjectionMatrix());const i=new _(0,1,0).applyQuaternion(e.quaternion);this.tmpVec.set(0,0,-1).applyQuaternion(e.quaternion);const r=Math.hypot(this.tmpVec.x,this.tmpVec.z);if(i.y>.35&&r>.45){const c=Math.atan2(-this.tmpVec.x,-this.tmpVec.z),d=Math.atan2(Math.sin(c-this.smoothYaw),Math.cos(c-this.smoothYaw));this.smoothYaw+=d*(1-Math.exp(-t*7.5))}const o=e.flightMode==="acro"?2.6:3.2,a=new _(e.position.x+Math.sin(this.smoothYaw)*o,Math.max(.45,e.position.y+1.25),e.position.z+Math.cos(this.smoothYaw)*o);this.chaseCamPos.lerp(a,1-Math.exp(-t*9.5)),this.camera.position.copy(this.chaseCamPos);const l=new _(e.position.x-Math.sin(this.smoothYaw)*2.5,e.position.y+.15,e.position.z-Math.cos(this.smoothYaw)*2.5);this.chaseLookTarget.lerp(l,1-Math.exp(-t*12)),this.camera.lookAt(this.chaseLookTarget)}else{const n=new _(this.activeScenario.homePosition.x,1.75,this.activeScenario.homePosition.z+7.5);this.camera.position.copy(n),this.camera.lookAt(e.position);const i=n.distanceTo(e.position),r=j.clamp(68-(i-15)*.42,26,68);this.camera.fov=j.lerp(this.camera.fov,r,Math.min(1,t*6)),this.camera.updateProjectionMatrix()}}computeCineSubjectScreenPos(){const t=this.cineCoach.getActiveLesson();if(!t)return null;if(this.tmpProj.copy(t.subjectPosition).project(this.camera),this.tmpProj.z>=1)return{x:0,y:0,visible:!1};const e=(this.tmpProj.x*.5+.5)*window.innerWidth,n=(-this.tmpProj.y*.5+.5)*window.innerHeight,i=e>=0&&e<=window.innerWidth&&n>=0&&n<=window.innerHeight;return{x:e,y:n,visible:i}}computeGateWaypoint(){const t=this.course.getActiveGate();if(!t)return null;const e=this.physics.state.position.distanceTo(t.position);this.tmpProj.copy(t.position),Math.abs(t.pitchX??0)>.7||(this.tmpProj.y+=t.height*.5+1.2),this.tmpProj.project(this.camera);const i=this.tmpProj.z<1,r=window.innerWidth,o=window.innerHeight;let a=(this.tmpProj.x*.5+.5)*r,l=(-this.tmpProj.y*.5+.5)*o;i||(a=r-a,l=o-70);const c=42;a=j.clamp(a,c,r-c),l=j.clamp(l,78,o-108);const d=t.tag?` ${t.tag}`:"";return{x:a,y:l,visible:!0,distance:e,label:`G${t.id+1}${d}`}}}new lg;

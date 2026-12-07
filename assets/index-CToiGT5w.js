var lc=Object.defineProperty;var cc=(r,t,e)=>t in r?lc(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var T=(r,t,e)=>cc(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="174",hc=0,Zo=1,dc=2,dl=1,ul=2,xn=3,Un=0,De=1,Le=2,Dn=0,Si=1,Qo=2,ta=3,ea=4,uc=5,Yn=100,pc=101,fc=102,mc=103,gc=104,vc=200,xc=201,yc=202,_c=203,Nr=204,Fr=205,Sc=206,Mc=207,bc=208,wc=209,Tc=210,Ec=211,Ac=212,Cc=213,Rc=214,Or=0,zr=1,Br=2,wi=3,kr=4,Hr=5,Gr=6,Vr=7,pl=0,Pc=1,Lc=2,In=0,Dc=1,Ic=2,Uc=3,fl=4,Nc=5,Fc=6,Oc=7,ml=300,Ti=301,Ei=302,Wr=303,qr=304,Ys=306,xe=1e3,Jn=1001,Xr=1002,sn=1003,zc=1004,ns=1005,hn=1006,er=1007,Kn=1008,Mn=1009,gl=1010,vl=1011,ji=1012,To=1013,Qn=1014,yn=1015,Ki=1016,Eo=1017,Ao=1018,Ai=1020,xl=35902,yl=1021,_l=1022,nn=1023,Sl=1024,Ml=1025,Mi=1026,Ci=1027,bl=1028,Co=1029,wl=1030,Ro=1031,Po=1033,Is=33776,Us=33777,Ns=33778,Fs=33779,Yr=35840,$r=35841,jr=35842,Jr=35843,Kr=36196,Zr=37492,Qr=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,oo=37814,ao=37815,lo=37816,co=37817,ho=37818,uo=37819,po=37820,fo=37821,Os=36492,mo=36494,go=36495,Tl=36283,vo=36284,xo=36285,yo=36286,Bc=3200,kc=3201,El=0,Hc=1,Ln="",Se="srgb",Ri="srgb-linear",ks="linear",se="srgb",si=7680,na=519,Gc=512,Vc=513,Wc=514,Al=515,qc=516,Xc=517,Yc=518,$c=519,ia=35044,sa="300 es",_n=2e3,Hs=2001;class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ra=1234567;const Wi=Math.PI/180,Ji=180/Math.PI;function Di(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[r&255]+Re[r>>8&255]+Re[r>>16&255]+Re[r>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Ht(r,t,e){return Math.max(t,Math.min(e,r))}function Lo(r,t){return(r%t+t)%t}function jc(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Jc(r,t,e){return r!==t?(e-r)/(t-r):0}function qi(r,t,e){return(1-e)*r+e*t}function Kc(r,t,e,n){return qi(r,t,1-Math.exp(-e*n))}function Zc(r,t=1){return t-Math.abs(Lo(r,t*2)-t)}function Qc(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function th(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function eh(r,t){return r+Math.floor(Math.random()*(t-r+1))}function nh(r,t){return r+Math.random()*(t-r)}function ih(r){return r*(.5-Math.random())}function sh(r){r!==void 0&&(ra=r);let t=ra+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rh(r){return r*Wi}function oh(r){return r*Ji}function ah(r){return(r&r-1)===0&&r!==0}function lh(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ch(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function hh(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),p=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*p,a*c);break;case"YXY":r.set(l*p,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Fe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const q={DEG2RAD:Wi,RAD2DEG:Ji,generateUUID:Di,clamp:Ht,euclideanModulo:Lo,mapLinear:jc,inverseLerp:Jc,lerp:qi,damp:Kc,pingpong:Zc,smoothstep:Qc,smootherstep:th,randInt:eh,randFloat:nh,randFloatSpread:ih,seededRandom:sh,degToRad:rh,radToDeg:oh,isPowerOfTwo:ah,ceilPowerOfTwo:lh,floorPowerOfTwo:ch,setQuaternionFromProperEuler:hh,normalize:Fe,denormalize:yi};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,i,s,o,a,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],x=i[1],S=i[4],_=i[7],R=i[2],A=i[5],C=i[8];return s[0]=o*v+a*x+l*R,s[3]=o*m+a*S+l*A,s[6]=o*f+a*_+l*C,s[1]=c*v+h*x+d*R,s[4]=c*m+h*S+d*A,s[7]=c*f+h*_+d*C,s[2]=u*v+p*x+g*R,s[5]=u*m+p*S+g*A,s[8]=u*f+p*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,g=e*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nr.makeScale(t,e)),this}rotate(t){return this.premultiply(nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nr=new zt;function Cl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dh(){const r=Gs("canvas");return r.style.display="block",r}const oa={};function Wn(r){r in oa||(oa[r]=!0,console.warn(r))}function uh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ph(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fh(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const aa=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),la=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mh(){const r={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===se&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ri]:{primaries:t,whitePoint:n,transfer:ks,toXYZ:aa,fromXYZ:la,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:se,toXYZ:aa,fromXYZ:la,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),r}const Zt=mh();function Sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ri;class gh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=Gs("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Sn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sn(e[n]/255)*255):e[n]=Sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vh=0;class Do{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ir(i[o].image)):s.push(ir(i[o]))}else s=ir(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ir(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xh=0;class ze extends Li{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Jn,i=Jn,s=hn,o=Kn,a=nn,l=Mn,c=ze.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Di(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xe:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xe:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=ml;ze.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,i=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(p+1)/2,R=(f+1)/2,A=(h+u)/4,C=(d+v)/4,L=(g+m)/4;return S>_&&S>R?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=C/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=L/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=C/s,i=L/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yh extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Do(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rl extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _h extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-a;const f=l*u+c*p+h*g+d*v,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const R=Math.sqrt(S),A=Math.atan2(R,f*x);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}const _=a*x;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ca.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ca.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sr.copy(this).projectOnVector(t),this.sub(sr)}reflect(t){return this.sub(sr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sr=new y,ca=new We;class Zi{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ke):Ke.fromBufferAttribute(s,o),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)),is.applyMatrix4(t.matrixWorld),this.union(is)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),ss.subVectors(this.max,Ni),oi.subVectors(t.a,Ni),ai.subVectors(t.b,Ni),li.subVectors(t.c,Ni),bn.subVectors(ai,oi),wn.subVectors(li,ai),zn.subVectors(oi,li);let e=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-zn.z,zn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,zn.z,0,-zn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-zn.y,zn.x,0];return!rr(e,oi,ai,li,ss)||(e=[1,0,0,0,1,0,0,0,1],!rr(e,oi,ai,li,ss))?!1:(rs.crossVectors(bn,wn),e=[rs.x,rs.y,rs.z],rr(e,oi,ai,li,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pn=[new y,new y,new y,new y,new y,new y,new y,new y],Ke=new y,is=new Zi,oi=new y,ai=new y,li=new y,bn=new y,wn=new y,zn=new y,Ni=new y,ss=new y,rs=new y,Bn=new y;function rr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Bn.fromArray(r,s);const a=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),l=t.dot(Bn),c=e.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Sh=new Zi,Fi=new y,or=new y;class Qi{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fi.subVectors(t,this.center);const e=Fi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fi.copy(t.center).add(or)),this.expandByPoint(Fi.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new y,ar=new y,os=new y,Tn=new y,lr=new y,as=new y,cr=new y;class Io{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ar.copy(t).add(e).multiplyScalar(.5),os.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(ar);const s=t.distanceTo(e)*.5,o=-this.direction.dot(os),a=Tn.dot(this.direction),l=-Tn.dot(os),c=Tn.lengthSq(),h=Math.abs(1-o*o);let d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ar).addScaledVector(os,u),p}intersectSphere(t,e){fn.subVectors(t.center,this.origin);const n=fn.dot(this.direction),i=fn.dot(fn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,n,i,s){lr.subVectors(e,t),as.subVectors(n,t),cr.crossVectors(lr,as);let o=this.direction.dot(cr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tn.subVectors(this.origin,t);const l=a*this.direction.dot(as.crossVectors(Tn,as));if(l<0)return null;const c=a*this.direction.dot(lr.cross(Tn));if(c<0||l+c>o)return null;const h=-a*Tn.dot(cr);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,i,s,o,a,l,c,h,d,u,p,g,v,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,p,g,v,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),s=1/ci.setFromMatrixColumn(t,1).length(),o=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,p=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,bh)}lookAt(t,e,n){const i=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),En.crossVectors(n,He),En.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),En.crossVectors(n,He)),En.normalize(),ls.crossVectors(He,En),i[0]=En.x,i[4]=ls.x,i[8]=He.x,i[1]=En.y,i[5]=ls.y,i[9]=He.y,i[2]=En.z,i[6]=ls.z,i[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],x=n[3],S=n[7],_=n[11],R=n[15],A=i[0],C=i[4],L=i[8],w=i[12],M=i[1],D=i[5],z=i[9],B=i[13],V=i[2],Y=i[6],W=i[10],K=i[14],N=i[3],tt=i[7],rt=i[11],mt=i[15];return s[0]=o*A+a*M+l*V+c*N,s[4]=o*C+a*D+l*Y+c*tt,s[8]=o*L+a*z+l*W+c*rt,s[12]=o*w+a*B+l*K+c*mt,s[1]=h*A+d*M+u*V+p*N,s[5]=h*C+d*D+u*Y+p*tt,s[9]=h*L+d*z+u*W+p*rt,s[13]=h*w+d*B+u*K+p*mt,s[2]=g*A+v*M+m*V+f*N,s[6]=g*C+v*D+m*Y+f*tt,s[10]=g*L+v*z+m*W+f*rt,s[14]=g*w+v*B+m*K+f*mt,s[3]=x*A+S*M+_*V+R*N,s[7]=x*C+S*D+_*Y+R*tt,s[11]=x*L+S*z+_*W+R*rt,s[15]=x*w+S*B+_*K+R*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*p-n*l*p)+v*(+e*l*p-e*c*u+s*o*u-i*o*p+i*c*h-s*l*h)+m*(+e*c*d-e*a*p-s*o*d+n*o*p+s*a*h-n*c*h)+f*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=d*m*c-v*u*c+v*l*p-a*m*p-d*l*f+a*u*f,S=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,_=h*v*c-g*d*c+g*a*p-o*v*p-h*a*f+o*d*f,R=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,A=e*x+n*S+i*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=x*C,t[1]=(v*u*s-d*m*s-v*i*p+n*m*p+d*i*f-n*u*f)*C,t[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*f+n*l*f)*C,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*p-n*l*p)*C,t[4]=S*C,t[5]=(h*m*s-g*u*s+g*i*p-e*m*p-h*i*f+e*u*f)*C,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*f-e*l*f)*C,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*p+e*l*p)*C,t[8]=_*C,t[9]=(g*d*s-h*v*s-g*n*p+e*v*p+h*n*f-e*d*f)*C,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*f+e*a*f)*C,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*p-e*a*p)*C,t[12]=R*C,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*C,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,g=s*d,v=o*h,m=o*d,f=a*d,x=l*c,S=l*h,_=l*d,R=n.x,A=n.y,C=n.z;return i[0]=(1-(v+f))*R,i[1]=(p+_)*R,i[2]=(g-S)*R,i[3]=0,i[4]=(p-_)*A,i[5]=(1-(u+f))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+S)*C,i[9]=(m-x)*C,i[10]=(1-(u+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ci.set(i[0],i[1],i[2]).length();const o=ci.set(i[4],i[5],i[6]).length(),a=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ze.copy(this);const c=1/s,h=1/o,d=1/a;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=h,Ze.elements[5]*=h,Ze.elements[6]*=h,Ze.elements[8]*=d,Ze.elements[9]*=d,Ze.elements[10]*=d,e.setFromRotationMatrix(Ze),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=_n){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(a===_n)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Hs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=_n){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,p=(n+i)*h;let g,v;if(a===_n)g=(o+s)*d,v=-2*d;else if(a===Hs)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new y,Ze=new ae,Mh=new y(0,0,0),bh=new y(1,1,1),En=new y,ls=new y,He=new y,ha=new ae,da=new We;class de{constructor(t=0,e=0,n=0,i=de.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ha.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ha,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return da.setFromEuler(this),this.setFromQuaternion(da,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}de.DEFAULT_ORDER="XYZ";class Pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wh=0;const ua=new y,hi=new We,mn=new ae,cs=new y,Oi=new y,Th=new y,Eh=new We,pa=new y(1,0,0),fa=new y(0,1,0),ma=new y(0,0,1),ga={type:"added"},Ah={type:"removed"},di={type:"childadded",child:null},hr={type:"childremoved",child:null};class Me extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new y,e=new de,n=new We,i=new y(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(pa,t)}rotateY(t){return this.rotateOnAxis(fa,t)}rotateZ(t){return this.rotateOnAxis(ma,t)}translateOnAxis(t,e){return ua.copy(t).applyQuaternion(this.quaternion),this.position.add(ua.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pa,t)}translateY(t){return this.translateOnAxis(fa,t)}translateZ(t){return this.translateOnAxis(ma,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cs.copy(t):cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Oi,cs,this.up):mn.lookAt(cs,Oi,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(mn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ga),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ah),hr.child=t,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ga),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new y(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new y,gn=new y,dr=new y,vn=new y,ui=new y,pi=new y,va=new y,ur=new y,pr=new y,fr=new y,mr=new ee,gr=new ee,vr=new ee;class en{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Qe.subVectors(i,e),gn.subVectors(n,e),dr.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(gn),l=Qe.dot(dr),c=gn.dot(gn),h=gn.dot(dr),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(o,vn.y),l.addScaledVector(a,vn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return mr.setScalar(0),gr.setScalar(0),vr.setScalar(0),mr.fromBufferAttribute(t,e),gr.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mr,s.x),o.addScaledVector(gr,s.y),o.addScaledVector(vr,s.z),o}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),gn.subVectors(t,e),Qe.cross(gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Qe.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ui.subVectors(i,n),pi.subVectors(s,n),ur.subVectors(t,n);const l=ui.dot(ur),c=pi.dot(ur);if(l<=0&&c<=0)return e.copy(n);pr.subVectors(t,i);const h=ui.dot(pr),d=pi.dot(pr);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ui,o);fr.subVectors(t,s);const p=ui.dot(fr),g=pi.dot(fr);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(pi,a);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return va.subVectors(s,i),a=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(va,a);const f=1/(m+v+u);return o=v*f,a=u*f,e.copy(n).addScaledVector(ui,o).addScaledVector(pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},hs={h:0,s:0,l:0};function xr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Lo(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=xr(o,s,t+1/3),this.g=xr(o,s,t),this.b=xr(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Ll[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Zt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ht(Pe.r*255,0,255))*65536+Math.round(Ht(Pe.g*255,0,255))*256+Math.round(Ht(Pe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,i=Pe.g,s=Pe.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Se){Zt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,i=Pe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(hs);const n=qi(An.h,hs.h,e),i=qi(An.s,hs.s,e),s=qi(An.l,hs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new It;It.NAMES=Ll;let Ch=0;class ni extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Si,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class re extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new de,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new y,ds=new ft;let Rh=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix3(t),this.setXY(e,ds.x,ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}}class Dl extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Il extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ph=0;const Ye=new ae,yr=new Me,fi=new y,Ge=new Zi,zi=new Zi,Ee=new y;class me extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?Il:Dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ge.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ge.min,zi.min),Ge.expandByPoint(Ee),Ee.addVectors(Ge.max,zi.max),Ge.expandByPoint(Ee)):(Ge.expandByPoint(zi.min),Ge.expandByPoint(zi.max))}Ge.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ee.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ee.fromBufferAttribute(a,c),l&&(fi.fromBufferAttribute(t,c),Ee.add(fi)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new y,l[L]=new y;const c=new y,h=new y,d=new y,u=new ft,p=new ft,g=new ft,v=new y,m=new y;function f(L,w,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,L),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(v),a[w].add(v),a[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let B=D,V=D+z;B<V;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new y,_=new y,R=new y,A=new y;function C(L){R.fromBufferAttribute(i,L),A.copy(R);const w=a[L];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(A,w);const D=_.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,D)}for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let B=D,V=D+z;B<V;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new y,s=new y,o=new y,a=new y,l=new y,c=new y,h=new y,d=new y;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Ie(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xa=new ae,kn=new Io,us=new Qi,ya=new y,ps=new y,fs=new y,ms=new y,_r=new y,gs=new y,_a=new y,vs=new y;class $ extends Me{constructor(t=new me,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(_r.fromBufferAttribute(d,t),o?gs.addScaledVector(_r,h):gs.addScaledVector(_r.sub(e),h))}e.add(gs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(s),kn.copy(t.ray).recast(t.near),!(us.containsPoint(kn.origin)===!1&&(kn.intersectSphere(us,ya)===null||kn.origin.distanceToSquared(ya)>(t.far-t.near)**2))&&(xa.copy(s).invert(),kn.copy(t.ray).applyMatrix4(xa),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,kn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,R=S;_<R;_+=3){const A=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);i=xs(this,f,t,n,c,h,d,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);i=xs(this,o,t,n,c,h,d,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,R=S;_<R;_+=3){const A=_,C=_+1,L=_+2;i=xs(this,f,t,n,c,h,d,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,S=m+1,_=m+2;i=xs(this,o,t,n,c,h,d,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Lh(r,t,e,n,i,s,o,a){let l;if(t.side===De?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Un,a),l===null)return null;vs.copy(a),vs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(vs);return c<e.near||c>e.far?null:{distance:c,point:vs.clone(),object:r}}function xs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ps),r.getVertexPosition(l,fs),r.getVertexPosition(c,ms);const h=Lh(r,t,e,n,ps,fs,ms,_a);if(h){const d=new y;en.getBarycoord(_a,ps,fs,ms,d),i&&(h.uv=en.getInterpolatedAttribute(i,a,l,c,d,new ft)),s&&(h.uv1=en.getInterpolatedAttribute(s,a,l,c,d,new ft)),o&&(h.normal=en.getInterpolatedAttribute(o,a,l,c,d,new y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new y,materialIndex:0};en.getNormal(ps,fs,ms,u.normal),h.face=u,h.barycoord=d}return h}class Dt extends me{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function g(v,m,f,x,S,_,R,A,C,L,w){const M=_/C,D=R/L,z=_/2,B=R/2,V=A/2,Y=C+1,W=L+1;let K=0,N=0;const tt=new y;for(let rt=0;rt<W;rt++){const mt=rt*D-B;for(let Pt=0;Pt<Y;Pt++){const Jt=Pt*M-z;tt[v]=Jt*x,tt[m]=mt*S,tt[f]=V,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Pt/C),d.push(1-rt/L),K+=1}}for(let rt=0;rt<L;rt++)for(let mt=0;mt<C;mt++){const Pt=u+mt+Y*rt,Jt=u+mt+Y*(rt+1),j=u+(mt+1)+Y*(rt+1),st=u+(mt+1)+Y*rt;l.push(Pt,Jt,st),l.push(Jt,j,st),N+=6}a.addGroup(p,N,w),p+=N,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(r){const t={};for(let e=0;e<r.length;e++){const n=Pi(r[e]);for(const i in n)t[i]=n[i]}return t}function Dh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ul(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Ih={clone:Pi,merge:Oe};var Uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uh,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=Dh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nl extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new y,Sa=new ft,Ma=new ft;class Ve extends Nl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(Wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Sa,Ma),e.subVectors(Ma,Sa)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mi=-90,gi=1;class Fh extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ve(mi,gi,t,e);i.layers=this.layers,this.add(i);const s=new Ve(mi,gi,t,e);s.layers=this.layers,this.add(s);const o=new Ve(mi,gi,t,e);o.layers=this.layers,this.add(o);const a=new Ve(mi,gi,t,e);a.layers=this.layers,this.add(a);const l=new Ve(mi,gi,t,e);l.layers=this.layers,this.add(l);const c=new Ve(mi,gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Fl extends ze{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ti,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Oh extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dt(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Dn});s.uniforms.tEquirect.value=e;const o=new $(i,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=hn),new Fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class ve extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zh={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class an{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new an(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ol extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new de,this.environmentIntensity=1,this.environmentRotation=new de,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mr=new y,Bh=new y,kh=new zt;class qn{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Mr.subVectors(n,e).cross(Bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kh.getNormalMatrix(t),i=this.coplanarPoint(Mr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new Qi,ys=new y;class Uo{constructor(t=new qn,e=new qn,n=new qn,i=new qn,s=new qn,o=new qn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],x=i[13],S=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,m-p,_-f).normalize(),n[1].setComponents(l+s,u+c,m+p,_+f).normalize(),n[2].setComponents(l+o,u+h,m+g,_+x).normalize(),n[3].setComponents(l-o,u-h,m-g,_-x).normalize(),n[4].setComponents(l-a,u-d,m-v,_-S).normalize(),e===_n)n[5].setComponents(l+a,u+d,m+v,_+S).normalize();else if(e===Hs)n[5].setComponents(a,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ys.x=i.normal.x>0?t.max.x:t.min.x,ys.y=i.normal.y>0?t.max.y:t.min.y,ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class No extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vs=new y,Ws=new y,ba=new ae,Bi=new Io,_s=new Qi,br=new y,wa=new y;class zl extends Me{constructor(t=new me,e=new No){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Vs.fromBufferAttribute(e,i-1),Ws.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Vs.distanceTo(Ws);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),_s.radius+=s,t.ray.intersectsSphere(_s)===!1)return;ba.copy(i).invert(),Bi.copy(t.ray).applyMatrix4(ba);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),x=h.getX(v+1),S=Ss(this,t,Bi,l,f,x,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Ss(this,t,Bi,l,v,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const f=Ss(this,t,Bi,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Ss(this,t,Bi,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ss(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Vs.fromBufferAttribute(a,i),Ws.fromBufferAttribute(a,s),e.distanceSqToSegment(Vs,Ws,br,wa)>n)return;br.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(br);if(!(c<t.near||c>t.far))return{distance:c,point:wa.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ta=new y,Ea=new y;class Hh extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ta.fromBufferAttribute(e,i),Ea.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ta.distanceTo(Ea);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $s extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Aa=new ae,_o=new Io,Ms=new Qi,bs=new y;class Fo extends Me{constructor(t=new me,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(i),Ms.radius+=s,t.ray.intersectsSphere(Ms)===!1)return;Aa.copy(i).invert(),_o.copy(t.ray).applyMatrix4(Aa);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);bs.fromBufferAttribute(d,m),Ca(bs,m,l,i,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,v=p;g<v;g++)bs.fromBufferAttribute(d,g),Ca(bs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ca(r,t,e,n,i,s,o){const a=_o.distanceSqToPoint(r);if(a<e){const l=new y;_o.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $e extends ze{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bl extends ze{constructor(t,e,n,i,s,o,a,l,c,h=Mi){if(h!==Mi&&h!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=Qn),n===void 0&&h===Ci&&(n=Ai),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Do(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ft:new y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,i=[],s=[],o=[],a=new y,l=new ae;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new y)}s[0]=new y,o[0]=new y;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ht(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(Ht(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oo extends dn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gh extends Oo{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zo(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,i(o,a,u,p)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const ws=new y,wr=new zo,Tr=new zo,Er=new zo;class tn extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new y){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ws.subVectors(i[0],i[1]).add(i[0]),c=ws);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ws.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ws),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),wr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Tr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Er.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(wr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Tr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Er.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(wr.calc(l),Tr.calc(l),Er.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ra(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Vh(r,t){const e=1-r;return e*e*t}function Wh(r,t){return 2*(1-r)*r*t}function qh(r,t){return r*r*t}function Xi(r,t,e,n){return Vh(r,t)+Wh(r,e)+qh(r,n)}function Xh(r,t){const e=1-r;return e*e*e*t}function Yh(r,t){const e=1-r;return 3*e*e*r*t}function $h(r,t){return 3*(1-r)*r*r*t}function jh(r,t){return r*r*r*t}function Yi(r,t,e,n,i){return Xh(r,t)+Yh(r,e)+$h(r,n)+jh(r,i)}class kl extends dn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yi(t,i.x,s.x,o.x,a.x),Yi(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jh extends dn{constructor(t=new y,e=new y,n=new y,i=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new y){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yi(t,i.x,s.x,o.x,a.x),Yi(t,i.y,s.y,o.y,a.y),Yi(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hl extends dn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends dn{constructor(t=new y,e=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gl extends dn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xi(t,i.x,s.x,o.x),Xi(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vl extends dn{constructor(t=new y,e=new y,n=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new y){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xi(t,i.x,s.x,o.x),Xi(t,i.y,s.y,o.y),Xi(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wl extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ra(a,l.x,c.x,h.x,d.x),Ra(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:tn,CubicBezierCurve:kl,CubicBezierCurve3:Jh,EllipseCurve:Oo,LineCurve:Hl,LineCurve3:Kh,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:Vl,SplineCurve:Wl});class Zh extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new So[i.type]().fromJSON(i))}return this}}class Qh extends Zh{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hl(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Gl(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new kl(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Oo(t,e,n,i,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bo extends me{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ht(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,d=new y,u=new ft,p=new y,g=new y,v=new y;let m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*i,_=Math.sin(S),R=Math.cos(S);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*_,d.y=t[A].y,d.z=t[A].x*R,o.push(d.x,d.y,d.z),u.x=x/e,u.y=A/(t.length-1),a.push(u.x,u.y);const C=l[3*A+0]*_,L=l[3*A+1],w=l[3*A+0]*R;c.push(C,L,w)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const _=S+x*t.length,R=_,A=_+t.length,C=_+t.length+1,L=_+1;s.push(R,A,L),s.push(C,L,A)}this.setIndex(s),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.points,t.segments,t.phiStart,t.phiLength)}}class ko extends Bo{constructor(t=1,e=1,n=4,i=8){const s=new Qh;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ko(t.radius,t.length,t.capSegments,t.radialSegments)}}class js extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new y,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends me{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=n/2;let f=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(p,2));function x(){const _=new y,R=new y;let A=0;const C=(e-t)/n;for(let L=0;L<=s;L++){const w=[],M=L/s,D=M*(e-t)+t;for(let z=0;z<=i;z++){const B=z/i,V=B*l+a,Y=Math.sin(V),W=Math.cos(V);R.x=D*Y,R.y=-M*n+m,R.z=D*W,d.push(R.x,R.y,R.z),_.set(Y,C,W).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-M),w.push(g++)}v.push(w)}for(let L=0;L<i;L++)for(let w=0;w<s;w++){const M=v[w][L],D=v[w+1][L],z=v[w+1][L+1],B=v[w][L+1];(t>0||w!==0)&&(h.push(M,D,B),A+=3),(e>0||w!==s-1)&&(h.push(D,z,B),A+=3)}c.addGroup(f,A,0),f+=A}function S(_){const R=g,A=new ft,C=new y;let L=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=i;z++){const V=z/i*l+a,Y=Math.cos(V),W=Math.sin(V);C.x=w*W,C.y=m*M,C.z=w*Y,d.push(C.x,C.y,C.z),u.push(0,M,0),A.x=Y*.5+.5,A.y=W*.5*M+.5,p.push(A.x,A.y),g++}for(let z=0;z<i;z++){const B=R+z,V=D+z;_===!0?h.push(V,V+1,B):h.push(V+1,V,B),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cn extends fe{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(s.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new y,_=new y,R=new y;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],_),p(e[A+2],R),l(S,_,R,x)}function l(x,S,_,R){const A=R+1,C=[];for(let L=0;L<=A;L++){C[L]=[];const w=x.clone().lerp(_,L/A),M=S.clone().lerp(_,L/A),D=A-L;for(let z=0;z<=D;z++)z===0&&L===A?C[L][z]=w:C[L][z]=w.clone().lerp(M,z/D)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(C[L][M+1]),u(C[L+1][M]),u(C[L][M])):(u(C[L][M+1]),u(C[L+1][M+1]),u(C[L+1][M]))}}function c(x){const S=new y;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(x),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){const x=new y;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];const _=m(x)/2/Math.PI+.5,R=f(x)/Math.PI+.5;o.push(_,1-R)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){const S=o[x+0],_=o[x+2],R=o[x+4],A=Math.max(S,_,R),C=Math.min(S,_,R);A>.9&&C<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function p(x,S){const _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const x=new y,S=new y,_=new y,R=new y,A=new ft,C=new ft,L=new ft;for(let w=0,M=0;w<s.length;w+=9,M+=6){x.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),R.copy(x).add(S).add(_).divideScalar(3);const D=m(R);v(A,M+0,x,D),v(C,M+2,S,D),v(L,M+4,_,D)}}function v(x,S,_,R){R<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.vertices,t.indices,t.radius,t.details)}}class qs extends Js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qs(t.radius,t.detail)}}class Ho extends Js{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ho(t.radius,t.detail)}}class Zn extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const x=f*u-o;for(let S=0;S<c;S++){const _=S*d-s;g.push(_,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const S=x+c*f,_=x+c*(f+1),R=x+1+c*(f+1),A=x+1+c*f;p.push(S,_,A),p.push(_,R,A)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Go extends me{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,p=new y,g=new ft;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const f=s+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let f=0;f<n;f++){const x=f+m,S=x,_=x+n+1,R=x+n+2,A=x+1;a.push(S,_,A),a.push(_,R,A)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rn extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new y,u=new y,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const x=[],S=f/n;let _=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const A=R/e;d.x=-t*Math.cos(i+A*s)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(i+A*s)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(A+_,1-S),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const S=h[f][x+1],_=h[f][x],R=h[f+1][x],A=h[f+1][x+1];(f!==0||o>0)&&p.push(S,_,A),(f!==n-1||l<Math.PI)&&p.push(_,R,A)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends me{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new y,d=new y,u=new y;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*s,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(v,m,x),o.push(m,f,x)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ks extends me{constructor(t=new Vl(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new y,l=new y,c=new ft;let h=new y;const d=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(p,2));function v(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),x(),f()}function m(S){h=t.getPointAt(S/e,h);const _=o.normals[S],R=o.binormals[S];for(let A=0;A<=i;A++){const C=A/i*Math.PI*2,L=Math.sin(C),w=-Math.cos(C);l.x=w*_.x+L*R.x,l.y=w*_.y+L*R.y,l.z=w*_.z+L*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=i;_++){const R=(i+1)*(S-1)+(_-1),A=(i+1)*S+(_-1),C=(i+1)*S+_,L=(i+1)*(S-1)+_;g.push(R,A,L),g.push(A,C,L)}}function x(){for(let S=0;S<=e;S++)for(let _=0;_<=i;_++)c.x=S/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ks(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Et extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new de,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class td extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ed extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Vo extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nd extends Vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ar=new ae,Pa=new y,La=new y;class ql{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pa),La.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(La),e.updateMatrixWorld(),Ar.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ar),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ar)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Da=new ae,ki=new y,Cr=new y;class id extends ql{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ki.setFromMatrixPosition(t.matrixWorld),n.position.copy(ki),Cr.copy(n.position),Cr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cr),n.updateMatrixWorld(),i.makeTranslation(-ki.x,-ki.y,-ki.z),Da.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da)}}class sd extends Vo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xl extends Nl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rd extends ql{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class od extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new rd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ad extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Ia(r,t,e,n){const i=ld(n);switch(e){case yl:return r*t;case Sl:return r*t;case Ml:return r*t*2;case bl:return r*t/i.components*i.byteLength;case Co:return r*t/i.components*i.byteLength;case wl:return r*t*2/i.components*i.byteLength;case Ro:return r*t*2/i.components*i.byteLength;case _l:return r*t*3/i.components*i.byteLength;case nn:return r*t*4/i.components*i.byteLength;case Po:return r*t*4/i.components*i.byteLength;case Is:case Us:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ns:case Fs:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $r:case Jr:return Math.max(r,16)*Math.max(t,8)/4;case Yr:case jr:return Math.max(r,8)*Math.max(t,8)/2;case Kr:case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Os:case mo:case go:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case vo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xo:case yo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(r){switch(r){case Mn:case gl:return{byteLength:1,components:1};case ji:case vl:case Ki:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Qn:case To:case yn:return{byteLength:4,components:1};case xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yl(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function cd(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xd=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eu=`uniform bool receiveShadow;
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
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,au=`PhysicalMaterial material;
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
#endif`,lu=`struct PhysicalMaterial {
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
}`,cu=`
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,_u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,Eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ku=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
}`,ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,Ku=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zu=`#ifdef USE_SKINNING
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
#endif`,Qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:hd,alphahash_pars_fragment:dd,alphamap_fragment:ud,alphamap_pars_fragment:pd,alphatest_fragment:fd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:vd,batching_pars_vertex:xd,batching_vertex:yd,begin_vertex:_d,beginnormal_vertex:Sd,bsdfs:Md,iridescence_fragment:bd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Ad,clipping_planes_vertex:Cd,color_fragment:Rd,color_pars_fragment:Pd,color_pars_vertex:Ld,color_vertex:Dd,common:Id,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:zd,emissivemap_pars_fragment:Bd,colorspace_fragment:kd,colorspace_pars_fragment:Hd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Wd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:nu,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:$d,fog_fragment:jd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:tu,lights_pars_begin:eu,lights_toon_fragment:iu,lights_toon_pars_fragment:su,lights_phong_fragment:ru,lights_phong_pars_fragment:ou,lights_physical_fragment:au,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:hu,lights_fragment_end:du,logdepthbuf_fragment:uu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:fu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:vu,map_particle_fragment:xu,map_particle_pars_fragment:yu,metalnessmap_fragment:_u,metalnessmap_pars_fragment:Su,morphinstance_vertex:Mu,morphcolor_vertex:bu,morphnormal_vertex:wu,morphtarget_pars_vertex:Tu,morphtarget_vertex:Eu,normal_fragment_begin:Au,normal_fragment_maps:Cu,normal_pars_fragment:Ru,normal_pars_vertex:Pu,normal_vertex:Lu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Iu,clearcoat_normal_fragment_maps:Uu,clearcoat_pars_fragment:Nu,iridescence_pars_fragment:Fu,opaque_fragment:Ou,packing:zu,premultiplied_alpha_fragment:Bu,project_vertex:ku,dithering_fragment:Hu,dithering_pars_fragment:Gu,roughnessmap_fragment:Vu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:qu,shadowmap_pars_vertex:Xu,shadowmap_vertex:Yu,shadowmask_pars_fragment:$u,skinbase_vertex:ju,skinning_pars_vertex:Ju,skinning_vertex:Ku,skinnormal_vertex:Zu,specularmap_fragment:Qu,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:op,uv_vertex:ap,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:dp,backgroundCube_frag:up,cube_vert:pp,cube_frag:fp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:vp,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:_p,linedashed_vert:Sp,linedashed_frag:Mp,meshbasic_vert:bp,meshbasic_frag:wp,meshlambert_vert:Tp,meshlambert_frag:Ep,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Ip,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:zp,shadow_vert:Bp,shadow_frag:kp,sprite_vert:Hp,sprite_frag:Gp},at={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ln={basic:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new It(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Oe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Oe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new It(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Oe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Oe([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Oe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Oe([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Oe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Oe([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Oe([at.common,at.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Oe([at.lights,at.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ln.physical={uniforms:Oe([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Ts={r:0,b:0,g:0},Gn=new de,Vp=new ae;function Wp(r,t,e,n,i,s,o){const a=new It(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const R=g(S);R===null?f(a,l):R&&R.isColor&&(f(R,1),_=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===Ys)?(h===void 0&&(h=new $(new Dt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Pi(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gn.copy(_.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(Gn)),h.material.toneMapped=Zt.getTransfer(R.colorSpace)!==se,(d!==R||u!==R.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,p=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new $(new Zn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Pi(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(R.colorSpace)!==se,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,p=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,_){S.getRGB(Ts,Ul(r)),n.buffers.color.setClear(Ts.r,Ts.g,Ts.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:v,addToRenderList:m,dispose:x}}function qp(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(M,D,z,B,V){let Y=!1;const W=d(B,z,D);s!==W&&(s=W,c(s.object)),Y=p(M,B,z,V),Y&&g(M,B,z,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(M,D,z,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,D,z){const B=z.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let Y=V[D.id];Y===void 0&&(Y={},V[D.id]=Y);let W=Y[B];return W===void 0&&(W=u(l()),Y[B]=W),W}function u(M){const D=[],z=[],B=[];for(let V=0;V<e;V++)D[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,D,z,B){const V=s.attributes,Y=D.attributes;let W=0;const K=z.getAttributes();for(const N in K)if(K[N].location>=0){const rt=V[N];let mt=Y[N];if(mt===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),rt===void 0||rt.attribute!==mt||mt&&rt.data!==mt.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(M,D,z,B){const V={},Y=D.attributes;let W=0;const K=z.getAttributes();for(const N in K)if(K[N].location>=0){let rt=Y[N];rt===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));const mt={};mt.attribute=rt,rt&&rt.data&&(mt.data=rt.data),V[N]=mt,W++}s.attributes=V,s.attributesNum=W,s.index=B}function v(){const M=s.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const z=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;z[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),V[M]!==D&&(r.vertexAttribDivisor(M,D),V[M]=D)}function x(){const M=s.newAttributes,D=s.enabledAttributes;for(let z=0,B=D.length;z<B;z++)D[z]!==M[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function S(M,D,z,B,V,Y,W){W===!0?r.vertexAttribIPointer(M,D,z,V,Y):r.vertexAttribPointer(M,D,z,B,V,Y)}function _(M,D,z,B){v();const V=B.attributes,Y=z.getAttributes(),W=D.defaultAttributeValues;for(const K in Y){const N=Y[K];if(N.location>=0){let tt=V[K];if(tt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){const rt=tt.normalized,mt=tt.itemSize,Pt=t.get(tt);if(Pt===void 0)continue;const Jt=Pt.buffer,j=Pt.type,st=Pt.bytesPerElement,pt=j===r.INT||j===r.UNSIGNED_INT||tt.gpuType===To;if(tt.isInterleavedBufferAttribute){const ot=tt.data,bt=ot.stride,Gt=tt.offset;if(ot.isInstancedInterleavedBuffer){for(let St=0;St<N.locationSize;St++)f(N.location+St,ot.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let St=0;St<N.locationSize;St++)m(N.location+St);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let St=0;St<N.locationSize;St++)S(N.location+St,mt/N.locationSize,j,rt,bt*st,(Gt+mt/N.locationSize*St)*st,pt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<N.locationSize;ot++)f(N.location+ot,tt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<N.locationSize;ot++)m(N.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let ot=0;ot<N.locationSize;ot++)S(N.location+ot,mt/N.locationSize,j,rt,mt*st,mt/N.locationSize*ot*st,pt)}}else if(W!==void 0){const rt=W[K];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(N.location,rt);break;case 3:r.vertexAttrib3fv(N.location,rt);break;case 4:r.vertexAttrib4fv(N.location,rt);break;default:r.vertexAttrib1fv(N.location,rt)}}}}x()}function R(){L();for(const M in n){const D=n[M];for(const z in D){const B=D[z];for(const V in B)h(B[V].object),delete B[V];delete D[z]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const z in D){const B=D[z];for(const V in B)h(B[V].object),delete B[V];delete D[z]}delete n[M.id]}function C(M){for(const D in n){const z=n[D];if(z[M.id]===void 0)continue;const B=z[M.id];for(const V in B)h(B[V].object),delete B[V];delete z[M.id]}}function L(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Xp(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yp(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==nn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Mn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!L)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function $p(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new qn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,S=x*4;let _=f.clippingState||null;l.value=_,_=h(g,u,S,p);for(let R=0;R!==S;++R)_[R]=e[R];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function jp(r){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=Ti:a===qr&&(o.mapping=Ei),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wr||a===qr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Oh(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const _i=4,Ua=[.125,.215,.35,.446,.526,.582],$n=20,Rr=new Xl,Na=new It;let Pr=null,Lr=0,Dr=0,Ir=!1;const Xn=(1+Math.sqrt(5))/2,vi=1/Xn,Fa=[new y(-Xn,vi,0),new y(Xn,vi,0),new y(-vi,0,Xn),new y(vi,0,Xn),new y(0,Xn,-vi),new y(0,Xn,vi),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],Jp=new y;class Mo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=Jp}=s;Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pr,Lr,Dr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ti||t.mapping===Ei?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ki,format:nn,colorSpace:Ri,depthBuffer:!1},i=Oa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=Zp(s,t,e)}return i}_compileMaterial(t){const e=new $(this._lodPlanes[0],t);this._renderer.compile(e,Rr)}_sceneToCubeUV(t,e,n,i,s){const l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Na),d.toneMapping=In,d.autoClear=!1;const g=new re({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),v=new $(new Dt,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Na),m=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const _=this._cubeSize;Es(i,S*_,x>2?_:0,_,_),d.setRenderTarget(i),m&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ti||t.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=za());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new $(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Es(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Rr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fa[(i-s-1)%Fa.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$n-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):$n;m>$n&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const f=[];let x=0;for(let C=0;C<$n;++C){const L=C/v,w=Math.exp(-L*L/2);f.push(w),C===0?x+=w:C<m&&(x+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const _=this._sizeLods[i],R=3*_*(i>S-_i?i-S+_i:0),A=4*(this._cubeSize-_);Es(e,R,A,3*_,2*_),l.setRenderTarget(e),l.render(d,Rr)}}function Kp(r){const t=[],e=[],n=[];let i=r;const s=r-_i+1+Ua.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-_i?l=Ua[o-r+_i-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,L=A>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];x.set(w,v*g*A),S.set(u,m*g*A);const M=[A,A,A,A,A,A];_.set(M,f*g*A)}const R=new me;R.setAttribute("position",new Ie(x,v)),R.setAttribute("uv",new Ie(S,m)),R.setAttribute("faceIndex",new Ie(_,f)),t.push(R),i>_i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oa(r,t,e){const n=new ti(r,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Zp(r,t,e){const n=new Float32Array($n),i=new y(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function za(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ba(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function Qp(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Wr||l===qr,h=l===Ti||l===Ei;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Mo(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Mo(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tf(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Wn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ef(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],r.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let S=0,_=x.length;S<_;S+=3){const R=x[S+0],A=x[S+1],C=x[S+2];u.push(R,A,A,C,C,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){const R=S+0,A=S+1,C=S+2;u.push(R,A,A,C,C,R)}}else return;const m=new(Cl(u)?Il:Dl)(u,1);m.version=v;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function nf(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){r.drawElements(n,p,s,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sf(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rf(r,t,e){const n=new WeakMap,i=new ee;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*A*4*d),L=new Rl(C,R,A,d);L.type=yn,L.needsUpdate=!0;const w=_*4;for(let D=0;D<d;D++){const z=f[D],B=x[D],V=S[D],Y=R*A*4*D;for(let W=0;W<z.count;W++){const K=W*w;g===!0&&(i.fromBufferAttribute(z,W),C[Y+K+0]=i.x,C[Y+K+1]=i.y,C[Y+K+2]=i.z,C[Y+K+3]=0),v===!0&&(i.fromBufferAttribute(B,W),C[Y+K+4]=i.x,C[Y+K+5]=i.y,C[Y+K+6]=i.z,C[Y+K+7]=0),m===!0&&(i.fromBufferAttribute(V,W),C[Y+K+8]=i.x,C[Y+K+9]=i.y,C[Y+K+10]=i.z,C[Y+K+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new ft(R,A)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function of(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const $l=new ze,ka=new Bl(1,1),jl=new Rl,Jl=new _h,Kl=new Fl,Ha=[],Ga=[],Va=new Float32Array(16),Wa=new Float32Array(9),qa=new Float32Array(4);function Ii(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ha[i];if(s===void 0&&(s=new Float32Array(i),Ha[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function be(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function we(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Zs(r,t){let e=Ga[t];e===void 0&&(e=new Int32Array(t),Ga[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function af(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2fv(this.addr,t),we(e,t)}}function cf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;r.uniform3fv(this.addr,t),we(e,t)}}function hf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4fv(this.addr,t),we(e,t)}}function df(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;qa.set(n),r.uniformMatrix2fv(this.addr,!1,qa),we(e,n)}}function uf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Wa.set(n),r.uniformMatrix3fv(this.addr,!1,Wa),we(e,n)}}function pf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Va.set(n),r.uniformMatrix4fv(this.addr,!1,Va),we(e,n)}}function ff(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2iv(this.addr,t),we(e,t)}}function gf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;r.uniform3iv(this.addr,t),we(e,t)}}function vf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4iv(this.addr,t),we(e,t)}}function xf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function yf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2uiv(this.addr,t),we(e,t)}}function _f(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;r.uniform3uiv(this.addr,t),we(e,t)}}function Sf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4uiv(this.addr,t),we(e,t)}}function Mf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ka.compareFunction=Al,s=ka):s=$l,e.setTexture2D(t||s,i)}function bf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jl,i)}function wf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Kl,i)}function Tf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||jl,i)}function Ef(r){switch(r){case 5126:return af;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return df;case 35675:return uf;case 35676:return pf;case 5124:case 35670:return ff;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return vf;case 5125:return xf;case 36294:return yf;case 36295:return _f;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return wf;case 36289:case 36303:case 36311:case 36292:return Tf}}function Af(r,t){r.uniform1fv(this.addr,t)}function Cf(r,t){const e=Ii(t,this.size,2);r.uniform2fv(this.addr,e)}function Rf(r,t){const e=Ii(t,this.size,3);r.uniform3fv(this.addr,e)}function Pf(r,t){const e=Ii(t,this.size,4);r.uniform4fv(this.addr,e)}function Lf(r,t){const e=Ii(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Df(r,t){const e=Ii(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function If(r,t){const e=Ii(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Uf(r,t){r.uniform1iv(this.addr,t)}function Nf(r,t){r.uniform2iv(this.addr,t)}function Ff(r,t){r.uniform3iv(this.addr,t)}function Of(r,t){r.uniform4iv(this.addr,t)}function zf(r,t){r.uniform1uiv(this.addr,t)}function Bf(r,t){r.uniform2uiv(this.addr,t)}function kf(r,t){r.uniform3uiv(this.addr,t)}function Hf(r,t){r.uniform4uiv(this.addr,t)}function Gf(r,t,e){const n=this.cache,i=t.length,s=Zs(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$l,s[o])}function Vf(r,t,e){const n=this.cache,i=t.length,s=Zs(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Jl,s[o])}function Wf(r,t,e){const n=this.cache,i=t.length,s=Zs(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Kl,s[o])}function qf(r,t,e){const n=this.cache,i=t.length,s=Zs(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||jl,s[o])}function Xf(r){switch(r){case 5126:return Af;case 35664:return Cf;case 35665:return Rf;case 35666:return Pf;case 35674:return Lf;case 35675:return Df;case 35676:return If;case 5124:case 35670:return Uf;case 35667:case 35671:return Nf;case 35668:case 35672:return Ff;case 35669:case 35673:return Of;case 5125:return zf;case 36294:return Bf;case 36295:return kf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return qf}}class Yf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ef(e.type)}}class $f{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xf(e.type)}}class jf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function Xa(r,t){r.seq.push(t),r.map[t.id]=t}function Jf(r,t,e){const n=r.name,i=n.length;for(Ur.lastIndex=0;;){const s=Ur.exec(n),o=Ur.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xa(e,c===void 0?new Yf(a,r,t):new $f(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new jf(a),Xa(e,d)),e=d}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Jf(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ya(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Kf=37297;let Zf=0;function Qf(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $a=new zt;function tm(r){Zt._getMatrix($a,Zt.workingColorSpace,r);const t=`mat3( ${$a.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case ks:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ja(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Qf(r.getShaderSource(t),o)}else return i}function em(r,t){const e=tm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nm(r,t){let e;switch(t){case Dc:e="Linear";break;case Ic:e="Reinhard";break;case Uc:e="Cineon";break;case fl:e="ACESFilmic";break;case Fc:e="AgX";break;case Oc:e="Neutral";break;case Nc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new y;function im(){Zt.getLuminanceCoefficients(As);const r=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function rm(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function om(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Vi(r){return r!==""}function Ja(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ka(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const am=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(r){return r.replace(am,cm)}const lm=new Map;function cm(r,t){let e=kt[t];if(e===void 0){const n=lm.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Za(r){return r.replace(hm,dm)}function dm(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qa(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function um(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function pm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ti:case Ei:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ei:t="ENVMAP_MODE_REFRACTION";break}return t}function mm(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Pc:t="ENVMAP_BLENDING_MIX";break;case Lc:t="ENVMAP_BLENDING_ADD";break}return t}function gm(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vm(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=um(e),c=pm(e),h=fm(e),d=mm(e),u=gm(e),p=sm(e),g=rm(s),v=i.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vi).join(`
`),f.length>0&&(f+=`
`)):(m=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),f=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?kt.tonemapping_pars_fragment:"",e.toneMapping!==In?nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,em("linearToOutputTexel",e.outputColorSpace),im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vi).join(`
`)),o=bo(o),o=Ja(o,e),o=Ka(o,e),a=bo(a),a=Ja(a,e),a=Ka(a,e),o=Za(o),a=Za(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+m+o,_=x+f+a,R=Ya(i,i.VERTEX_SHADER,S),A=Ya(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(D){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(A).trim();let Y=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,R,A);else{const K=ja(i,R,"vertex"),N=ja(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+K+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(W=!1);W&&(D.diagnostics={runnable:Y,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:f}})}i.deleteShader(R),i.deleteShader(A),L=new zs(i,v),w=om(i,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Kf)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let xm=0;class ym{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _m(t),e.set(t,n)),n}}class _m{constructor(t){this.id=xm++,this.code=t,this.usedTimes=0}}function Sm(r,t,e,n,i,s,o){const a=new Pl,l=new ym,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,z,B){const V=z.fog,Y=B.geometry,W=w.isMeshStandardMaterial?z.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),N=K&&K.mapping===Ys?K.image.height:null,tt=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=rt!==void 0?rt.length:0;let Pt=0;Y.morphAttributes.position!==void 0&&(Pt=1),Y.morphAttributes.normal!==void 0&&(Pt=2),Y.morphAttributes.color!==void 0&&(Pt=3);let Jt,j,st,pt;if(tt){const ie=ln[tt];Jt=ie.vertexShader,j=ie.fragmentShader}else Jt=w.vertexShader,j=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);const ot=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,St=B.isBatchedMesh===!0,ne=!!w.map,Vt=!!w.matcap,wt=!!K,I=!!w.aoMap,Te=!!w.lightMap,Wt=!!w.bumpMap,qt=!!w.normalMap,At=!!w.displacementMap,le=!!w.emissiveMap,Tt=!!w.metalnessMap,P=!!w.roughnessMap,b=w.anisotropy>0,k=w.clearcoat>0,Z=w.dispersion>0,et=w.iridescence>0,J=w.sheen>0,Mt=w.transmission>0,ht=b&&!!w.anisotropyMap,vt=k&&!!w.clearcoatMap,Yt=k&&!!w.clearcoatNormalMap,it=k&&!!w.clearcoatRoughnessMap,xt=et&&!!w.iridescenceMap,Lt=et&&!!w.iridescenceThicknessMap,Ut=J&&!!w.sheenColorMap,yt=J&&!!w.sheenRoughnessMap,Xt=!!w.specularMap,Bt=!!w.specularColorMap,oe=!!w.specularIntensityMap,U=Mt&&!!w.transmissionMap,lt=Mt&&!!w.thicknessMap,X=!!w.gradientMap,Q=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Ot=!!w.extensions;let ue=In;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=r.toneMapping);const Ce={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:Jt,fragmentShader:j,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:St,batchingColor:St&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ri,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:Vt,envMap:wt,envMapMode:wt&&K.mapping,envMapCubeUVHeight:N,aoMap:I,lightMap:Te,bumpMap:Wt,normalMap:qt,displacementMap:u&&At,emissiveMap:le,normalMapObjectSpace:qt&&w.normalMapType===Hc,normalMapTangentSpace:qt&&w.normalMapType===El,metalnessMap:Tt,roughnessMap:P,anisotropy:b,anisotropyMap:ht,clearcoat:k,clearcoatMap:vt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:it,dispersion:Z,iridescence:et,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:J,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:oe,transmission:Mt,transmissionMap:U,thicknessMap:lt,gradientMap:X,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:ne&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Te&&v(w.lightMap.channel),bumpMapUv:Wt&&v(w.bumpMap.channel),normalMapUv:qt&&v(w.normalMap.channel),displacementMapUv:At&&v(w.displacementMap.channel),emissiveMapUv:le&&v(w.emissiveMap.channel),metalnessMapUv:Tt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:vt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(w.sheenRoughnessMap.channel),specularMapUv:Xt&&v(w.specularMap.channel),specularColorMapUv:Bt&&v(w.specularColorMap.channel),specularIntensityMapUv:oe&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:lt&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(qt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(ne||Q),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Le,flipSided:w.side===De,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ot&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(x(M,w),S(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let D;if(M){const z=ln[M];D=Ih.clone(z.uniforms)}else D=w.uniforms;return D}function R(w,M){let D;for(let z=0,B=h.length;z<B;z++){const V=h[z];if(V.cacheKey===M){D=V,++D.usedTimes;break}}return D===void 0&&(D=new vm(r,M,w,s),h.push(D)),D}function A(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Mm(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function bm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function tl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function el(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,p,g,v,m){let f=r[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},r[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function a(d,u,p,g,v,m){const f=o(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(d,u,p,g,v,m){const f=o(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||bm),n.length>1&&n.sort(u||tl),i.length>1&&i.sort(u||tl)}function h(){for(let d=t,u=r.length;d<u;d++){const p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function wm(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new el,r.set(n,[o])):i>=s.length?(o=new el,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Tm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new It};break;case"SpotLight":e={position:new y,direction:new y,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new y,halfWidth:new y,halfHeight:new y};break}return r[t.id]=e,e}}}function Em(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Am=0;function Cm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Rm(r){const t=new Tm,e=Em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const i=new y,s=new ae,o=new ae;function a(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,S=0,_=0,R=0,A=0,C=0;c.sort(Cm);for(let w=0,M=c.length;w<M;w++){const D=c[w],z=D.color,B=D.intensity,V=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*B,d+=z.g*B,u+=z.b*B;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],B);C++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,N=e.get(D);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=D.shadow.matrix,x++}n.directional[p]=W,p++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[v]=W;const K=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,K.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[v]=K.matrix,D.castShadow){const N=e.get(D);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=Y,_++}v++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(B),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=W,m++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const K=D.shadow,N=e.get(D);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,N.shadowCameraNear=K.camera.near,N.shadowCameraFar=K.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(B),W.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[f]=W,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==x||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=x,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=C,n.version=Am++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const S=c[f];if(S.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(S.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function nl(r){const t=new Rm(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Pm(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new nl(r),t.set(i,[a])):s>=o.length?(a=new nl(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dm=`uniform sampler2D shadow_pass;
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
}`;function Im(r,t,e){let n=new Uo;const i=new ft,s=new ft,o=new ee,a=new td({depthPacking:kc}),l=new ed,c={},h=e.maxTextureSize,d={[Un]:De,[De]:Un,[Le]:Le},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Lm,fragmentShader:Dm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=r.getRenderTarget(),M=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Dn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=f!==xn&&this.type===xn,V=f===xn&&this.type!==xn;for(let Y=0,W=A.length;Y<W;Y++){const K=A[Y],N=K.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const tt=N.getFrameExtents();if(i.multiply(tt),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,N.mapSize.y=s.y)),N.map===null||B===!0||V===!0){const mt=this.type!==xn?{minFilter:sn,magFilter:sn}:{};N.map!==null&&N.map.dispose(),N.map=new ti(i.x,i.y,mt),N.map.texture.name=K.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();const rt=N.getViewportCount();for(let mt=0;mt<rt;mt++){const Pt=N.getViewport(mt);o.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),z.viewport(o),N.updateMatrices(K,mt),n=N.getFrustum(),_(C,L,N.camera,K,this.type)}N.isPointLightShadow!==!0&&this.type===xn&&x(N,L),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,D)};function x(A,C){const L=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ti(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(C,null,L,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(C,null,L,p,v,null)}function S(A,C,L,w){let M=null;const D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=M.uuid,B=C.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let Y=V[B];Y===void 0&&(Y=M.clone(),V[B]=Y,C.addEventListener("dispose",R)),M=Y}if(M.visible=C.visible,M.wireframe=C.wireframe,w===xn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=r.properties.get(M);z.light=L}return M}function _(A,C,L,w,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const B=t.update(A),V=A.material;if(Array.isArray(V)){const Y=B.groups;for(let W=0,K=Y.length;W<K;W++){const N=Y[W],tt=V[N.materialIndex];if(tt&&tt.visible){const rt=S(A,tt,w,M);A.onBeforeShadow(r,A,C,L,B,rt,N),r.renderBufferDirect(L,null,B,rt,A,N),A.onAfterShadow(r,A,C,L,B,rt,N)}}}else if(V.visible){const Y=S(A,V,w,M);A.onBeforeShadow(r,A,C,L,B,Y,null),r.renderBufferDirect(L,null,B,Y,A,null),A.onAfterShadow(r,A,C,L,B,Y,null)}}const z=A.children;for(let B=0,V=z.length;B<V;B++)_(z[B],C,L,w,M)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Um={[Or]:zr,[Br]:Gr,[kr]:Vr,[wi]:Hr,[zr]:Or,[Gr]:Br,[Vr]:kr,[Hr]:wi};function Nm(r,t){function e(){let U=!1;const lt=new ee;let X=null;const Q=new ee(0,0,0,0);return{setMask:function(ut){X!==ut&&!U&&(r.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,Ot,ue,Ce){Ce===!0&&(ut*=ue,dt*=ue,Ot*=ue),lt.set(ut,dt,Ot,ue),Q.equals(lt)===!1&&(r.clearColor(ut,dt,Ot,ue),Q.copy(lt))},reset:function(){U=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,X=null,Q=null,ut=null;return{setReversed:function(dt){if(lt!==dt){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const ue=ut;ut=null,this.setClear(ue)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ot(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(dt){X!==dt&&!U&&(r.depthMask(dt),X=dt)},setFunc:function(dt){if(lt&&(dt=Um[dt]),Q!==dt){switch(dt){case Or:r.depthFunc(r.NEVER);break;case zr:r.depthFunc(r.ALWAYS);break;case Br:r.depthFunc(r.LESS);break;case wi:r.depthFunc(r.LEQUAL);break;case kr:r.depthFunc(r.EQUAL);break;case Hr:r.depthFunc(r.GEQUAL);break;case Gr:r.depthFunc(r.GREATER);break;case Vr:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(lt&&(dt=1-dt),r.clearDepth(dt),ut=dt)},reset:function(){U=!1,X=null,Q=null,ut=null,lt=!1}}}function i(){let U=!1,lt=null,X=null,Q=null,ut=null,dt=null,Ot=null,ue=null,Ce=null;return{setTest:function(ie){U||(ie?ot(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!U&&(r.stencilMask(ie),lt=ie)},setFunc:function(ie,je,un){(X!==ie||Q!==je||ut!==un)&&(r.stencilFunc(ie,je,un),X=ie,Q=je,ut=un)},setOp:function(ie,je,un){(dt!==ie||Ot!==je||ue!==un)&&(r.stencilOp(ie,je,un),dt=ie,Ot=je,ue=un)},setLocked:function(ie){U=ie},setClear:function(ie){Ce!==ie&&(r.clearStencil(ie),Ce=ie)},reset:function(){U=!1,lt=null,X=null,Q=null,ut=null,dt=null,Ot=null,ue=null,Ce=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,S=null,_=null,R=null,A=null,C=new It(0,0,0),L=0,w=!1,M=null,D=null,z=null,B=null,V=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=K>=2);let tt=null,rt={};const mt=r.getParameter(r.SCISSOR_BOX),Pt=r.getParameter(r.VIEWPORT),Jt=new ee().fromArray(mt),j=new ee().fromArray(Pt);function st(U,lt,X,Q){const ut=new Uint8Array(4),dt=r.createTexture();r.bindTexture(U,dt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ot=0;Ot<X;Ot++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(lt+Ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return dt}const pt={};pt[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),pt[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pt[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(wi),Wt(!1),qt(Zo),ot(r.CULL_FACE),I(Dn);function ot(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Gt(U,lt){return d[U]!==lt?(r.bindFramebuffer(U,lt),d[U]=lt,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=lt),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function St(U,lt){let X=p,Q=!1;if(U){X=u.get(lt),X===void 0&&(X=[],u.set(lt,X));const ut=U.textures;if(X.length!==ut.length||X[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Ot=ut.length;dt<Ot;dt++)X[dt]=r.COLOR_ATTACHMENT0+dt;X.length=ut.length,Q=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,Q=!0);Q&&r.drawBuffers(X)}function ne(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const Vt={[Yn]:r.FUNC_ADD,[pc]:r.FUNC_SUBTRACT,[fc]:r.FUNC_REVERSE_SUBTRACT};Vt[mc]=r.MIN,Vt[gc]=r.MAX;const wt={[vc]:r.ZERO,[xc]:r.ONE,[yc]:r.SRC_COLOR,[Nr]:r.SRC_ALPHA,[Tc]:r.SRC_ALPHA_SATURATE,[bc]:r.DST_COLOR,[Sc]:r.DST_ALPHA,[_c]:r.ONE_MINUS_SRC_COLOR,[Fr]:r.ONE_MINUS_SRC_ALPHA,[wc]:r.ONE_MINUS_DST_COLOR,[Mc]:r.ONE_MINUS_DST_ALPHA,[Ec]:r.CONSTANT_COLOR,[Ac]:r.ONE_MINUS_CONSTANT_COLOR,[Cc]:r.CONSTANT_ALPHA,[Rc]:r.ONE_MINUS_CONSTANT_ALPHA};function I(U,lt,X,Q,ut,dt,Ot,ue,Ce,ie){if(U===Dn){v===!0&&(bt(r.BLEND),v=!1);return}if(v===!1&&(ot(r.BLEND),v=!0),U!==uc){if(U!==m||ie!==w){if((f!==Yn||_!==Yn)&&(r.blendEquation(r.FUNC_ADD),f=Yn,_=Yn),ie)switch(U){case Si:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qo:r.blendFunc(r.ONE,r.ONE);break;case ta:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ea:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Si:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qo:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ta:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ea:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,S=null,R=null,A=null,C.set(0,0,0),L=0,m=U,w=ie}return}ut=ut||lt,dt=dt||X,Ot=Ot||Q,(lt!==f||ut!==_)&&(r.blendEquationSeparate(Vt[lt],Vt[ut]),f=lt,_=ut),(X!==x||Q!==S||dt!==R||Ot!==A)&&(r.blendFuncSeparate(wt[X],wt[Q],wt[dt],wt[Ot]),x=X,S=Q,R=dt,A=Ot),(ue.equals(C)===!1||Ce!==L)&&(r.blendColor(ue.r,ue.g,ue.b,Ce),C.copy(ue),L=Ce),m=U,w=!1}function Te(U,lt){U.side===Le?bt(r.CULL_FACE):ot(r.CULL_FACE);let X=U.side===De;lt&&(X=!X),Wt(X),U.blending===Si&&U.transparent===!1?I(Dn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Q=U.stencilWrite;a.setTest(Q),Q&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function qt(U){U!==hc?(ot(r.CULL_FACE),U!==D&&(U===Zo?r.cullFace(r.BACK):U===dc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),D=U}function At(U){U!==z&&(W&&r.lineWidth(U),z=U)}function le(U,lt,X){U?(ot(r.POLYGON_OFFSET_FILL),(B!==lt||V!==X)&&(r.polygonOffset(lt,X),B=lt,V=X)):bt(r.POLYGON_OFFSET_FILL)}function Tt(U){U?ot(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function P(U){U===void 0&&(U=r.TEXTURE0+Y-1),tt!==U&&(r.activeTexture(U),tt=U)}function b(U,lt,X){X===void 0&&(tt===null?X=r.TEXTURE0+Y-1:X=tt);let Q=rt[X];Q===void 0&&(Q={type:void 0,texture:void 0},rt[X]=Q),(Q.type!==U||Q.texture!==lt)&&(tt!==X&&(r.activeTexture(X),tt=X),r.bindTexture(U,lt||pt[U]),Q.type=U,Q.texture=lt)}function k(){const U=rt[tt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){Jt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function yt(U){j.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function Xt(U,lt){let X=c.get(lt);X===void 0&&(X=new WeakMap,c.set(lt,X));let Q=X.get(U);Q===void 0&&(Q=r.getUniformBlockIndex(lt,U.name),X.set(U,Q))}function Bt(U,lt){const Q=c.get(lt).get(U);l.get(lt)!==Q&&(r.uniformBlockBinding(lt,Q,U.__bindingPointIndex),l.set(lt,Q))}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,rt={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,S=null,_=null,R=null,A=null,C=new It(0,0,0),L=0,w=!1,M=null,D=null,z=null,B=null,V=null,Jt.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:bt,bindFramebuffer:Gt,drawBuffers:St,useProgram:ne,setBlending:I,setMaterial:Te,setFlipSided:Wt,setCullFace:qt,setLineWidth:At,setPolygonOffset:le,setScissorTest:Tt,activeTexture:P,bindTexture:b,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:xt,texImage3D:Lt,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:Yt,texStorage3D:it,texSubImage2D:J,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:Ut,viewport:yt,reset:oe}}function Fm(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):Gs("canvas")}function v(P,b,k){let Z=1;const et=Tt(P);if((et.width>k||et.height>k)&&(Z=k/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(Z*et.width),Mt=Math.floor(Z*et.height);d===void 0&&(d=g(J,Mt));const ht=b?g(J,Mt):d;return ht.width=J,ht.height=Mt,ht.getContext("2d").drawImage(P,0,0,J,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Mt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){r.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(P,b,k,Z,et=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=b;if(b===r.RED&&(k===r.FLOAT&&(J=r.R32F),k===r.HALF_FLOAT&&(J=r.R16F),k===r.UNSIGNED_BYTE&&(J=r.R8)),b===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(J=r.R8UI),k===r.UNSIGNED_SHORT&&(J=r.R16UI),k===r.UNSIGNED_INT&&(J=r.R32UI),k===r.BYTE&&(J=r.R8I),k===r.SHORT&&(J=r.R16I),k===r.INT&&(J=r.R32I)),b===r.RG&&(k===r.FLOAT&&(J=r.RG32F),k===r.HALF_FLOAT&&(J=r.RG16F),k===r.UNSIGNED_BYTE&&(J=r.RG8)),b===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(J=r.RG8UI),k===r.UNSIGNED_SHORT&&(J=r.RG16UI),k===r.UNSIGNED_INT&&(J=r.RG32UI),k===r.BYTE&&(J=r.RG8I),k===r.SHORT&&(J=r.RG16I),k===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(J=r.RGB8UI),k===r.UNSIGNED_SHORT&&(J=r.RGB16UI),k===r.UNSIGNED_INT&&(J=r.RGB32UI),k===r.BYTE&&(J=r.RGB8I),k===r.SHORT&&(J=r.RGB16I),k===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),k===r.UNSIGNED_INT&&(J=r.RGBA32UI),k===r.BYTE&&(J=r.RGBA8I),k===r.SHORT&&(J=r.RGBA16I),k===r.INT&&(J=r.RGBA32I)),b===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),b===r.RGBA){const Mt=et?ks:Zt.getTransfer(Z);k===r.FLOAT&&(J=r.RGBA32F),k===r.HALF_FLOAT&&(J=r.RGBA16F),k===r.UNSIGNED_BYTE&&(J=Mt===se?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,b){let k;return P?b===null||b===Qn||b===Ai?k=r.DEPTH24_STENCIL8:b===yn?k=r.DEPTH32F_STENCIL8:b===ji&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qn||b===Ai?k=r.DEPTH_COMPONENT24:b===yn?k=r.DEPTH_COMPONENT32F:b===ji&&(k=r.DEPTH_COMPONENT16),k}function R(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==hn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),M(b)}function L(P){const b=n.get(P);if(b.__webglInit===void 0)return;const k=P.source,Z=u.get(k);if(Z){const et=Z[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(P),Object.keys(Z).length===0&&u.delete(k)}n.remove(P)}function w(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const k=P.source,Z=u.get(k);delete Z[b.__cacheKey],o.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let et=0;et<b.__webglFramebuffer[Z].length;et++)r.deleteFramebuffer(b.__webglFramebuffer[Z][et]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=P.textures;for(let Z=0,et=k.length;Z<et;Z++){const J=n.get(k[Z]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(P)}let D=0;function z(){D=0}function B(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function V(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Y(P,b){const k=n.get(P);if(P.isVideoTexture&&At(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,P,b);return}}e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+b)}function W(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+b)}function K(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,b);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+b)}function N(P,b){const k=n.get(P);if(P.version>0&&k.__version!==P.version){st(k,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+b)}const tt={[xe]:r.REPEAT,[Jn]:r.CLAMP_TO_EDGE,[Xr]:r.MIRRORED_REPEAT},rt={[sn]:r.NEAREST,[zc]:r.NEAREST_MIPMAP_NEAREST,[ns]:r.NEAREST_MIPMAP_LINEAR,[hn]:r.LINEAR,[er]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},mt={[Gc]:r.NEVER,[$c]:r.ALWAYS,[Vc]:r.LESS,[Al]:r.LEQUAL,[Wc]:r.EQUAL,[Yc]:r.GEQUAL,[qc]:r.GREATER,[Xc]:r.NOTEQUAL};function Pt(P,b){if(b.type===yn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===hn||b.magFilter===er||b.magFilter===ns||b.magFilter===Kn||b.minFilter===hn||b.minFilter===er||b.minFilter===ns||b.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,tt[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,tt[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,tt[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,rt[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==ns&&b.minFilter!==Kn||b.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(P,b){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const Z=b.source;let et=u.get(Z);et===void 0&&(et={},u.set(Z,et));const J=V(b);if(J!==P.__cacheKey){et[J]===void 0&&(et[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[J].usedTimes++;const Mt=et[P.__cacheKey];Mt!==void 0&&(et[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(b)),P.__cacheKey=J,P.__webglTexture=et[J].texture}return k}function j(P,b,k){let Z=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=r.TEXTURE_3D);const et=Jt(P,b),J=b.source;e.bindTexture(Z,P.__webglTexture,r.TEXTURE0+k);const Mt=n.get(J);if(J.version!==Mt.__version||et===!0){e.activeTexture(r.TEXTURE0+k);const ht=Zt.getPrimaries(Zt.workingColorSpace),vt=b.colorSpace===Ln?null:Zt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Ln||ht===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let it=v(b.image,!1,i.maxTextureSize);it=le(b,it);const xt=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type);let Ut=S(b.internalFormat,xt,Lt,b.colorSpace,b.isVideoTexture);Pt(Z,b);let yt;const Xt=b.mipmaps,Bt=b.isVideoTexture!==!0,oe=Mt.__version===void 0||et===!0,U=J.dataReady,lt=R(b,it);if(b.isDepthTexture)Ut=_(b.format===Ci,b.type),oe&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,Ut,it.width,it.height,0,xt,Lt,null));else if(b.isDataTexture)if(Xt.length>0){Bt&&oe&&e.texStorage2D(r.TEXTURE_2D,lt,Ut,Xt[0].width,Xt[0].height);for(let X=0,Q=Xt.length;X<Q;X++)yt=Xt[X],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,Lt,yt.data):e.texImage2D(r.TEXTURE_2D,X,Ut,yt.width,yt.height,0,xt,Lt,yt.data);b.generateMipmaps=!1}else Bt?(oe&&e.texStorage2D(r.TEXTURE_2D,lt,Ut,it.width,it.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,xt,Lt,it.data)):e.texImage2D(r.TEXTURE_2D,0,Ut,it.width,it.height,0,xt,Lt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Ut,Xt[0].width,Xt[0].height,it.depth);for(let X=0,Q=Xt.length;X<Q;X++)if(yt=Xt[X],b.format!==nn)if(xt!==null)if(Bt){if(U)if(b.layerUpdates.size>0){const ut=Ia(yt.width,yt.height,b.format,b.type);for(const dt of b.layerUpdates){const Ot=yt.data.subarray(dt*ut/yt.data.BYTES_PER_ELEMENT,(dt+1)*ut/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,dt,yt.width,yt.height,1,xt,Ot)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,yt.width,yt.height,it.depth,xt,yt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ut,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,yt.width,yt.height,it.depth,xt,Lt,yt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,Ut,yt.width,yt.height,it.depth,0,xt,Lt,yt.data)}else{Bt&&oe&&e.texStorage2D(r.TEXTURE_2D,lt,Ut,Xt[0].width,Xt[0].height);for(let X=0,Q=Xt.length;X<Q;X++)yt=Xt[X],b.format!==nn?xt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(r.TEXTURE_2D,X,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,Lt,yt.data):e.texImage2D(r.TEXTURE_2D,X,Ut,yt.width,yt.height,0,xt,Lt,yt.data)}else if(b.isDataArrayTexture)if(Bt){if(oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Ut,it.width,it.height,it.depth),U)if(b.layerUpdates.size>0){const X=Ia(it.width,it.height,b.format,b.type);for(const Q of b.layerUpdates){const ut=it.data.subarray(Q*X/it.data.BYTES_PER_ELEMENT,(Q+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,xt,Lt,ut)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,Lt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,xt,Lt,it.data);else if(b.isData3DTexture)Bt?(oe&&e.texStorage3D(r.TEXTURE_3D,lt,Ut,it.width,it.height,it.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,Lt,it.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,xt,Lt,it.data);else if(b.isFramebufferTexture){if(oe)if(Bt)e.texStorage2D(r.TEXTURE_2D,lt,Ut,it.width,it.height);else{let X=it.width,Q=it.height;for(let ut=0;ut<lt;ut++)e.texImage2D(r.TEXTURE_2D,ut,Ut,X,Q,0,xt,Lt,null),X>>=1,Q>>=1}}else if(Xt.length>0){if(Bt&&oe){const X=Tt(Xt[0]);e.texStorage2D(r.TEXTURE_2D,lt,Ut,X.width,X.height)}for(let X=0,Q=Xt.length;X<Q;X++)yt=Xt[X],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,xt,Lt,yt):e.texImage2D(r.TEXTURE_2D,X,Ut,xt,Lt,yt);b.generateMipmaps=!1}else if(Bt){if(oe){const X=Tt(it);e.texStorage2D(r.TEXTURE_2D,lt,Ut,X.width,X.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Lt,it)}else e.texImage2D(r.TEXTURE_2D,0,Ut,xt,Lt,it);m(b)&&f(Z),Mt.__version=J.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function st(P,b,k){if(b.image.length!==6)return;const Z=Jt(P,b),et=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+k);const J=n.get(et);if(et.version!==J.__version||Z===!0){e.activeTexture(r.TEXTURE0+k);const Mt=Zt.getPrimaries(Zt.workingColorSpace),ht=b.colorSpace===Ln?null:Zt.getPrimaries(b.colorSpace),vt=b.colorSpace===Ln||Mt===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Yt&&!it?xt[Q]=v(b.image[Q],!0,i.maxCubemapSize):xt[Q]=it?b.image[Q].image:b.image[Q],xt[Q]=le(b,xt[Q]);const Lt=xt[0],Ut=s.convert(b.format,b.colorSpace),yt=s.convert(b.type),Xt=S(b.internalFormat,Ut,yt,b.colorSpace),Bt=b.isVideoTexture!==!0,oe=J.__version===void 0||Z===!0,U=et.dataReady;let lt=R(b,Lt);Pt(r.TEXTURE_CUBE_MAP,b);let X;if(Yt){Bt&&oe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Xt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){X=xt[Q].mipmaps;for(let ut=0;ut<X.length;ut++){const dt=X[ut];b.format!==nn?Ut!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,dt.width,dt.height,Ut,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,dt.width,dt.height,Ut,yt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Xt,dt.width,dt.height,0,Ut,yt,dt.data)}}}else{if(X=b.mipmaps,Bt&&oe){X.length>0&&lt++;const Q=Tt(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Ut,yt,xt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,xt[Q].width,xt[Q].height,0,Ut,yt,xt[Q].data);for(let ut=0;ut<X.length;ut++){const Ot=X[ut].image[Q].image;Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Ot.width,Ot.height,Ut,yt,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Xt,Ot.width,Ot.height,0,Ut,yt,Ot.data)}}else{Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ut,yt,xt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,Ut,yt,xt[Q]);for(let ut=0;ut<X.length;ut++){const dt=X[ut];Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Ut,yt,dt.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Xt,Ut,yt,dt.image[Q])}}}m(b)&&f(r.TEXTURE_CUBE_MAP),J.__version=et.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function pt(P,b,k,Z,et,J){const Mt=s.convert(k.format,k.colorSpace),ht=s.convert(k.type),vt=S(k.internalFormat,Mt,ht,k.colorSpace),Yt=n.get(b),it=n.get(k);if(it.__renderTarget=b,!Yt.__hasExternalTextures){const xt=Math.max(1,b.width>>J),Lt=Math.max(1,b.height>>J);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,J,vt,xt,Lt,b.depth,0,Mt,ht,null):e.texImage2D(et,J,vt,xt,Lt,0,Mt,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),qt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,et,it.__webglTexture,0,Wt(b)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,et,it.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(P,b,k){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,J=_(b.stencilBuffer,et),Mt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Wt(b);qt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,J,b.width,b.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,J,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,J,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,P)}else{const Z=b.textures;for(let et=0;et<Z.length;et++){const J=Z[et],Mt=s.convert(J.format,J.colorSpace),ht=s.convert(J.type),vt=S(J.internalFormat,Mt,ht,J.colorSpace),Yt=Wt(b);k&&qt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,vt,b.width,b.height):qt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,vt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,vt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const et=Z.__webglTexture,J=Wt(b);if(b.depthTexture.format===Mi)qt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(b.depthTexture.format===Ci)qt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Gt(P){const b=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,P)}else if(k){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=r.createRenderbuffer(),ot(b.__webglDepthbuffer[Z],P,!1);else{const et=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ot(b.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(P,b,k){const Z=n.get(P);b!==void 0&&pt(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Gt(P)}function ne(P){const b=P.texture,k=n.get(P),Z=n.get(b);P.addEventListener("dispose",C);const et=P.textures,J=P.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=b.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let vt=0;vt<b.mipmaps.length;vt++)k.__webglFramebuffer[ht][vt]=r.createFramebuffer()}else k.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)k.__webglFramebuffer[ht]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let ht=0,vt=et.length;ht<vt;ht++){const Yt=n.get(et[ht]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&qt(P)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const vt=et[ht];k.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);const Yt=s.convert(vt.format,vt.colorSpace),it=s.convert(vt.type),xt=S(vt.internalFormat,Yt,it,vt.colorSpace,P.isXRRenderTarget===!0),Lt=Wt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,xt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(r.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)pt(k.__webglFramebuffer[ht][vt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt);else pt(k.__webglFramebuffer[ht],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,vt=et.length;ht<vt;ht++){const Yt=et[ht],it=n.get(Yt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),Pt(r.TEXTURE_2D,Yt),pt(k.__webglFramebuffer,P,Yt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(Yt)&&f(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),Pt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)pt(k.__webglFramebuffer[vt],P,b,r.COLOR_ATTACHMENT0,ht,vt);else pt(k.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ht,0);m(b)&&f(ht),e.unbindTexture()}P.depthBuffer&&Gt(P)}function Vt(P){const b=P.textures;for(let k=0,Z=b.length;k<Z;k++){const et=b[k];if(m(et)){const J=x(P),Mt=n.get(et).__webglTexture;e.bindTexture(J,Mt),f(J),e.unbindTexture()}}}const wt=[],I=[];function Te(P){if(P.samples>0){if(qt(P)===!1){const b=P.textures,k=P.width,Z=P.height;let et=r.COLOR_BUFFER_BIT;const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(P),ht=b.length>1;if(ht)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const Yt=n.get(b[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,k,Z,0,0,k,Z,et,r.NEAREST),l===!0&&(wt.length=0,I.length=0,wt.push(r.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(wt.push(J),I.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const Yt=n.get(b[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Wt(P){return Math.min(i.maxSamples,P.samples)}function qt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function le(P,b){const k=P.colorSpace,Z=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ri&&k!==Ln&&(Zt.getTransfer(k)===se?(Z!==nn||et!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=N,this.rebindTextures=St,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=qt}function Om(r,t){function e(n,i=Ln){let s;const o=Zt.getTransfer(i);if(n===Mn)return r.UNSIGNED_BYTE;if(n===Eo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return r.UNSIGNED_SHORT_5_5_5_1;if(n===xl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return r.BYTE;if(n===vl)return r.SHORT;if(n===ji)return r.UNSIGNED_SHORT;if(n===To)return r.INT;if(n===Qn)return r.UNSIGNED_INT;if(n===yn)return r.FLOAT;if(n===Ki)return r.HALF_FLOAT;if(n===yl)return r.ALPHA;if(n===_l)return r.RGB;if(n===nn)return r.RGBA;if(n===Sl)return r.LUMINANCE;if(n===Ml)return r.LUMINANCE_ALPHA;if(n===Mi)return r.DEPTH_COMPONENT;if(n===Ci)return r.DEPTH_STENCIL;if(n===bl)return r.RED;if(n===Co)return r.RED_INTEGER;if(n===wl)return r.RG;if(n===Ro)return r.RG_INTEGER;if(n===Po)return r.RGBA_INTEGER;if(n===Is||n===Us||n===Ns||n===Fs)if(o===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===$r||n===jr||n===Jr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Zr||n===Qr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kr||n===Zr)return o===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qr)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===oo||n===ao||n===lo||n===co||n===ho||n===uo||n===po||n===fo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===to)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Os||n===mo||n===go)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Os)return o===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===vo||n===xo||n===yo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Os)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bm=`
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

}`;class km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:zm,fragmentShader:Bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hm extends Li{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new km,m=e.getContextAttributes();let f=null,x=null;const S=[],_=[],R=new ft;let A=null;const C=new Ve;C.viewport=new ee;const L=new Ve;L.viewport=new ee;const w=[C,L],M=new ad;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=S[j];return st===void 0&&(st=new Sr,S[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=S[j];return st===void 0&&(st=new Sr,S[j]=st),st.getGripSpace()},this.getHand=function(j){let st=S[j];return st===void 0&&(st=new Sr,S[j]=st),st.getHandSpace()};function B(j){const st=_.indexOf(j.inputSource);if(st===-1)return;const pt=S[st];pt!==void 0&&(pt.update(j.inputSource,j.frame,c||o),pt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let j=0;j<S.length;j++){const st=_[j];st!==null&&(_[j]=null,S[j].disconnect(st))}D=null,z=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,i=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ot=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?Ci:Mi,ot=m.stencil?Ai:Qn);const Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ti(u.textureWidth,u.textureHeight,{format:nn,type:Mn,depthTexture:new Bl(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ti(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(j){for(let st=0;st<j.removed.length;st++){const pt=j.removed[st],ot=_.indexOf(pt);ot>=0&&(_[ot]=null,S[ot].disconnect(pt))}for(let st=0;st<j.added.length;st++){const pt=j.added[st];let ot=_.indexOf(pt);if(ot===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=_.length){_.push(pt),ot=Gt;break}else if(_[Gt]===null){_[Gt]=pt,ot=Gt;break}if(ot===-1)break}const bt=S[ot];bt&&bt.connect(pt)}}const W=new y,K=new y;function N(j,st,pt){W.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(pt.matrixWorld);const ot=W.distanceTo(K),bt=st.projectionMatrix.elements,Gt=pt.projectionMatrix.elements,St=bt[14]/(bt[10]-1),ne=bt[14]/(bt[10]+1),Vt=(bt[9]+1)/bt[5],wt=(bt[9]-1)/bt[5],I=(bt[8]-1)/bt[0],Te=(Gt[8]+1)/Gt[0],Wt=St*I,qt=St*Te,At=ot/(-I+Te),le=At*-I;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(le),j.translateZ(At),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Tt=St+At,P=ne+At,b=Wt-le,k=qt+(ot-le),Z=Vt*ne/P*Tt,et=wt*ne/P*Tt;j.projectionMatrix.makePerspective(b,k,Z,et,Tt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,pt=j.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(pt=v.depthFar)),M.near=L.near=C.near=st,M.far=L.far=C.far=pt,(D!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),C.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,M.layers.mask=C.layers.mask|L.layers.mask;const ot=j.parent,bt=M.cameras;tt(M,ot);for(let Gt=0;Gt<bt.length;Gt++)tt(bt[Gt],ot);bt.length===2?N(M,C,L):M.projectionMatrix.copy(C.projectionMatrix),rt(j,M,ot)};function rt(j,st,pt){pt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ji*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let mt=null;function Pt(j,st){if(h=st.getViewerPose(c||o),g=st,h!==null){const pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ot=!1;pt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let St=0;St<pt.length;St++){const ne=pt[St];let Vt=null;if(p!==null)Vt=p.getViewport(ne);else{const I=d.getViewSubImage(u,ne);Vt=I.viewport,St===0&&(t.setRenderTargetTextures(x,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(x))}let wt=w[St];wt===void 0&&(wt=new Ve,wt.layers.enable(St),wt.viewport=new ee,w[St]=wt),wt.matrix.fromArray(ne.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ne.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),St===0&&(M.matrix.copy(wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(wt)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const St=d.getDepthInformation(pt[0]);St&&St.isValid&&St.texture&&v.init(t,St,i.renderState)}}for(let pt=0;pt<S.length;pt++){const ot=_[pt],bt=S[pt];ot!==null&&bt!==void 0&&bt.update(ot,st,c||o)}mt&&mt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Jt=new Yl;Jt.setAnimationLoop(Pt),this.setAnimationLoop=function(j){mt=j},this.dispose=function(){}}}const Vn=new de,Gm=new ae;function Vm(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ul(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,x,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,Vn.copy(_),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),m.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Vn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wm(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const _=S.program;n.uniformBlockBinding(x,_)}function c(x,S){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(x,R);const A=t.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function h(x){const S=d();x.__bindingPointIndex=S;const _=r.createBuffer(),R=x.__size,A=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const S=i[x.id],_=x.uniforms,R=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let A=0,C=_.length;A<C;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,M=L.length;w<M;w++){const D=L[w];if(p(D,A,w,R)===!0){const z=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let V=0;for(let Y=0;Y<B.length;Y++){const W=B[Y],K=v(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,z+V,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(x,S,_,R){const A=x.value,C=S+"_"+_;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const L=R[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(x){const S=x.uniforms;let _=0;const R=16;for(let C=0,L=S.length;C<L;C++){const w=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,D=w.length;M<D;M++){const z=w[M],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,Y=B.length;V<Y;V++){const W=B[V],K=v(W),N=_%R,tt=N%K.boundary,rt=N+tt;_+=tt,rt!==0&&R-rt<K.storage&&(_+=R-rt),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=K.storage}}}const A=_%R;return A>0&&(_+=R-A),x.__size=_,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function f(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:f}}class qm{constructor(t={}){const{canvas:e=dh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=In,this.toneMappingExposure=1;const _=this;let R=!1,A=0,C=0,L=null,w=-1,M=null;const D=new ee,z=new ee;let B=null;const V=new It(0);let Y=0,W=e.width,K=e.height,N=1,tt=null,rt=null;const mt=new ee(0,0,W,K),Pt=new ee(0,0,W,K);let Jt=!1;const j=new Uo;let st=!1,pt=!1;this.transmissionResolutionScale=1;const ot=new ae,bt=new ae,Gt=new y,St=new ee,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function wt(){return L===null?N:1}let I=n;function Te(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){const F="webgl2";if(I=Te(F,E),I===null)throw Te(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Wt,qt,At,le,Tt,P,b,k,Z,et,J,Mt,ht,vt,Yt,it,xt,Lt,Ut,yt,Xt,Bt,oe,U;function lt(){Wt=new tf(I),Wt.init(),Bt=new Om(I,Wt),qt=new Yp(I,Wt,t,Bt),At=new Nm(I,Wt),qt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),le=new sf(I),Tt=new Mm,P=new Fm(I,Wt,At,Tt,qt,Bt,le),b=new jp(_),k=new Qp(_),Z=new cd(I),oe=new qp(I,Z),et=new ef(I,Z,le,oe),J=new of(I,et,Z,le),Ut=new rf(I,qt,P),it=new $p(Tt),Mt=new Sm(_,b,k,Wt,qt,oe,it),ht=new Vm(_,Tt),vt=new wm,Yt=new Pm(Wt),Lt=new Wp(_,b,k,At,J,p,l),xt=new Im(_,J,qt),U=new Wm(I,le,qt,At),yt=new Xp(I,Wt,le),Xt=new nf(I,Wt,le),le.programs=Mt.programs,_.capabilities=qt,_.extensions=Wt,_.properties=Tt,_.renderLists=vt,_.shadowMap=xt,_.state=At,_.info=le}lt();const X=new Hm(_,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(W,K,!1))},this.getSize=function(E){return E.set(W,K)},this.setSize=function(E,F,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,K=F,e.width=Math.floor(E*N),e.height=Math.floor(F*N),H===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(W*N,K*N).floor()},this.setDrawingBufferSize=function(E,F,H){W=E,K=F,N=H,e.width=Math.floor(E*H),e.height=Math.floor(F*H),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,F,H,G){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,F,H,G),At.viewport(D.copy(mt).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,F,H,G){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,F,H,G),At.scissor(z.copy(Pt).multiplyScalar(N).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){At.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,H=!0){let G=0;if(E){let O=!1;if(L!==null){const nt=L.texture.format;O=nt===Po||nt===Ro||nt===Co}if(O){const nt=L.texture.type,ct=nt===Mn||nt===Qn||nt===ji||nt===Ai||nt===Eo||nt===Ao,gt=Lt.getClearColor(),_t=Lt.getClearAlpha(),Nt=gt.r,Ft=gt.g,Ct=gt.b;ct?(g[0]=Nt,g[1]=Ft,g[2]=Ct,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Nt,v[1]=Ft,v[2]=Ct,v[3]=_t,I.clearBufferiv(I.COLOR,0,v))}else G|=I.COLOR_BUFFER_BIT}F&&(G|=I.DEPTH_BUFFER_BIT),H&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Lt.dispose(),vt.dispose(),Yt.dispose(),Tt.dispose(),b.dispose(),k.dispose(),J.dispose(),oe.dispose(),U.dispose(),Mt.dispose(),X.dispose(),X.removeEventListener("sessionstart",qo),X.removeEventListener("sessionend",Xo),Fn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=le.autoReset,F=xt.enabled,H=xt.autoUpdate,G=xt.needsUpdate,O=xt.type;lt(),le.autoReset=E,xt.enabled=F,xt.autoUpdate=H,xt.needsUpdate=G,xt.type=O}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ot(E){const F=E.target;F.removeEventListener("dispose",Ot),ue(F)}function ue(E){Ce(E),Tt.remove(E)}function Ce(E){const F=Tt.get(E).programs;F!==void 0&&(F.forEach(function(H){Mt.releaseProgram(H)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,H,G,O,nt){F===null&&(F=ne);const ct=O.isMesh&&O.matrixWorld.determinant()<0,gt=nc(E,F,H,G,O);At.setMaterial(G,ct);let _t=H.index,Nt=1;if(G.wireframe===!0){if(_t=et.getWireframeAttribute(H),_t===void 0)return;Nt=2}const Ft=H.drawRange,Ct=H.attributes.position;let $t=Ft.start*Nt,Qt=(Ft.start+Ft.count)*Nt;nt!==null&&($t=Math.max($t,nt.start*Nt),Qt=Math.min(Qt,(nt.start+nt.count)*Nt)),_t!==null?($t=Math.max($t,0),Qt=Math.min(Qt,_t.count)):Ct!=null&&($t=Math.max($t,0),Qt=Math.min(Qt,Ct.count));const ye=Qt-$t;if(ye<0||ye===1/0)return;oe.setup(O,G,gt,H,_t);let pe,Kt=yt;if(_t!==null&&(pe=Z.get(_t),Kt=Xt,Kt.setIndex(pe)),O.isMesh)G.wireframe===!0?(At.setLineWidth(G.wireframeLinewidth*wt()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(O.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),At.setLineWidth(Rt*wt()),O.isLineSegments?Kt.setMode(I.LINES):O.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else O.isPoints?Kt.setMode(I.POINTS):O.isSprite&&Kt.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Wn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Kt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Rt=O._multiDrawStarts,Ae=O._multiDrawCounts,te=O._multiDrawCount,Je=_t?Z.get(_t).bytesPerElement:1,ii=Tt.get(G).currentProgram.getUniforms();for(let ke=0;ke<te;ke++)ii.setValue(I,"_gl_DrawID",ke),Kt.render(Rt[ke]/Je,Ae[ke])}else if(O.isInstancedMesh)Kt.renderInstances($t,ye,O.count);else if(H.isInstancedBufferGeometry){const Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,Rt);Kt.renderInstances($t,ye,Ae)}else Kt.render($t,ye)};function ie(E,F,H){E.transparent===!0&&E.side===Le&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,es(E,F,H),E.side=Un,E.needsUpdate=!0,es(E,F,H),E.side=Le):es(E,F,H)}this.compile=function(E,F,H=null){H===null&&(H=E),f=Yt.get(H),f.init(F),S.push(f),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const G=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ct=0;ct<nt.length;ct++){const gt=nt[ct];ie(gt,H,O),G.add(gt)}else ie(nt,H,O),G.add(nt)}),f=S.pop(),G},this.compileAsync=function(E,F,H=null){const G=this.compile(E,F,H);return new Promise(O=>{function nt(){if(G.forEach(function(ct){Tt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){O(E);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let je=null;function un(E){je&&je(E)}function qo(){Fn.stop()}function Xo(){Fn.start()}const Fn=new Yl;Fn.setAnimationLoop(un),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){je=E,X.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},X.addEventListener("sessionstart",qo),X.addEventListener("sessionend",Xo),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,L),f=Yt.get(E,S.length),f.init(F),S.push(f),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(bt),pt=this.localClippingEnabled,st=it.init(this.clippingPlanes,pt),m=vt.get(E,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&Qs(nt,F,-1/0,_.sortObjects)}Qs(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,rt),Vt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Vt&&Lt.addToRenderList(m,E),this.info.render.frame++,st===!0&&it.beginShadows();const H=f.state.shadowsArray;xt.render(H,E,F),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){const nt=F.cameras;if(O.length>0)for(let ct=0,gt=nt.length;ct<gt;ct++){const _t=nt[ct];$o(G,O,E,_t)}Vt&&Lt.render(E);for(let ct=0,gt=nt.length;ct<gt;ct++){const _t=nt[ct];Yo(m,E,_t,_t.viewport)}}else O.length>0&&$o(G,O,E,F),Vt&&Lt.render(E),Yo(m,E,F);L!==null&&C===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,F),oe.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],st===!0&&it.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Qs(E,F,H,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){G&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const ct=J.update(E),gt=E.material;gt.visible&&m.push(E,ct,gt,H,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const ct=J.update(E),gt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),St.copy(ct.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(gt)){const _t=ct.groups;for(let Nt=0,Ft=_t.length;Nt<Ft;Nt++){const Ct=_t[Nt],$t=gt[Ct.materialIndex];$t&&$t.visible&&m.push(E,ct,$t,H,St.z,Ct)}}else gt.visible&&m.push(E,ct,gt,H,St.z,null)}}const nt=E.children;for(let ct=0,gt=nt.length;ct<gt;ct++)Qs(nt[ct],F,H,G)}function Yo(E,F,H,G){const O=E.opaque,nt=E.transmissive,ct=E.transparent;f.setupLightsView(H),st===!0&&it.setGlobalState(_.clippingPlanes,H),G&&At.viewport(D.copy(G)),O.length>0&&ts(O,F,H),nt.length>0&&ts(nt,F,H),ct.length>0&&ts(ct,F,H),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function $o(E,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new ti(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ki:Mn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[G.id],ct=G.viewport||D;nt.setSize(ct.z*_.transmissionResolutionScale,ct.w*_.transmissionResolutionScale);const gt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(V),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Vt&&Lt.render(H);const _t=_.toneMapping;_.toneMapping=In;const Nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),st===!0&&it.setGlobalState(_.clippingPlanes,G),ts(E,H,G),P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Ct=0,$t=F.length;Ct<$t;Ct++){const Qt=F[Ct],ye=Qt.object,pe=Qt.geometry,Kt=Qt.material,Rt=Qt.group;if(Kt.side===Le&&ye.layers.test(G.layers)){const Ae=Kt.side;Kt.side=De,Kt.needsUpdate=!0,jo(ye,H,G,pe,Kt,Rt),Kt.side=Ae,Kt.needsUpdate=!0,Ft=!0}}Ft===!0&&(P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt))}_.setRenderTarget(gt),_.setClearColor(V,Y),Nt!==void 0&&(G.viewport=Nt),_.toneMapping=_t}function ts(E,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const ct=E[O],gt=ct.object,_t=ct.geometry,Nt=G===null?ct.material:G,Ft=ct.group;gt.layers.test(H.layers)&&jo(gt,F,H,_t,Nt,Ft)}}function jo(E,F,H,G,O,nt){E.onBeforeRender(_,F,H,G,O,nt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,F,H,G,E,nt),O.transparent===!0&&O.side===Le&&O.forceSinglePass===!1?(O.side=De,O.needsUpdate=!0,_.renderBufferDirect(H,F,G,O,E,nt),O.side=Un,O.needsUpdate=!0,_.renderBufferDirect(H,F,G,O,E,nt),O.side=Le):_.renderBufferDirect(H,F,G,O,E,nt),E.onAfterRender(_,F,H,G,O,nt)}function es(E,F,H){F.isScene!==!0&&(F=ne);const G=Tt.get(E),O=f.state.lights,nt=f.state.shadowsArray,ct=O.state.version,gt=Mt.getParameters(E,O.state,nt,F,H),_t=Mt.getProgramCacheKey(gt);let Nt=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?k:b).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Ot),Nt=new Map,G.programs=Nt);let Ft=Nt.get(_t);if(Ft!==void 0){if(G.currentProgram===Ft&&G.lightsStateVersion===ct)return Ko(E,gt),Ft}else gt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(gt,_),Ft=Mt.acquireProgram(gt,_t),Nt.set(_t,Ft),G.uniforms=gt.uniforms;const Ct=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=it.uniform),Ko(E,gt),G.needsLights=sc(E),G.lightsStateVersion=ct,G.needsLights&&(Ct.ambientLightColor.value=O.state.ambient,Ct.lightProbe.value=O.state.probe,Ct.directionalLights.value=O.state.directional,Ct.directionalLightShadows.value=O.state.directionalShadow,Ct.spotLights.value=O.state.spot,Ct.spotLightShadows.value=O.state.spotShadow,Ct.rectAreaLights.value=O.state.rectArea,Ct.ltc_1.value=O.state.rectAreaLTC1,Ct.ltc_2.value=O.state.rectAreaLTC2,Ct.pointLights.value=O.state.point,Ct.pointLightShadows.value=O.state.pointShadow,Ct.hemisphereLights.value=O.state.hemi,Ct.directionalShadowMap.value=O.state.directionalShadowMap,Ct.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ct.spotShadowMap.value=O.state.spotShadowMap,Ct.spotLightMatrix.value=O.state.spotLightMatrix,Ct.spotLightMap.value=O.state.spotLightMap,Ct.pointShadowMap.value=O.state.pointShadowMap,Ct.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ft,G.uniformsList=null,Ft}function Jo(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ko(E,F){const H=Tt.get(E);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function nc(E,F,H,G,O){F.isScene!==!0&&(F=ne),P.resetTextureUnits();const nt=F.fog,ct=G.isMeshStandardMaterial?F.environment:null,gt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ri,_t=(G.isMeshStandardMaterial?k:b).get(G.envMap||ct),Nt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ft=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,Qt=!!H.morphAttributes.color;let ye=In;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=_.toneMapping);const pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=pe!==void 0?pe.length:0,Rt=Tt.get(G),Ae=f.state.lights;if(st===!0&&(pt===!0||E!==M)){const Ue=E===M&&G.id===w;it.setState(G,E,Ue)}let te=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ae.state.version||Rt.outputColorSpace!==gt||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==_t||G.fog===!0&&Rt.fog!==nt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==Nt||Rt.vertexTangents!==Ft||Rt.morphTargets!==Ct||Rt.morphNormals!==$t||Rt.morphColors!==Qt||Rt.toneMapping!==ye||Rt.morphTargetsCount!==Kt)&&(te=!0):(te=!0,Rt.__version=G.version);let Je=Rt.currentProgram;te===!0&&(Je=es(G,F,O));let ii=!1,ke=!1,Ui=!1;const ce=Je.getUniforms(),qe=Rt.uniforms;if(At.useProgram(Je.program)&&(ii=!0,ke=!0,Ui=!0),G.id!==w&&(w=G.id,ke=!0),ii||M!==E){At.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),ph(ot),fh(ot),ce.setValue(I,"projectionMatrix",ot)):ce.setValue(I,"projectionMatrix",E.projectionMatrix),ce.setValue(I,"viewMatrix",E.matrixWorldInverse);const Be=ce.map.cameraPosition;Be!==void 0&&Be.setValue(I,Gt.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&ce.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ce.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ke=!0,Ui=!0)}if(O.isSkinnedMesh){ce.setOptional(I,O,"bindMatrix"),ce.setOptional(I,O,"bindMatrixInverse");const Ue=O.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ce.setValue(I,"boneTexture",Ue.boneTexture,P))}O.isBatchedMesh&&(ce.setOptional(I,O,"batchingTexture"),ce.setValue(I,"batchingTexture",O._matricesTexture,P),ce.setOptional(I,O,"batchingIdTexture"),ce.setValue(I,"batchingIdTexture",O._indirectTexture,P),ce.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ce.setValue(I,"batchingColorTexture",O._colorsTexture,P));const Xe=H.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Ut.update(O,H,Je),(ke||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,ce.setValue(I,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(qe.envMap.value=_t,qe.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),ke&&(ce.setValue(I,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&ic(qe,Ui),nt&&G.fog===!0&&ht.refreshFogUniforms(qe,nt),ht.refreshMaterialUniforms(qe,G,N,K,f.state.transmissionRenderTarget[E.id]),zs.upload(I,Jo(Rt),qe,P)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(zs.upload(I,Jo(Rt),qe,P),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ce.setValue(I,"center",O.center),ce.setValue(I,"modelViewMatrix",O.modelViewMatrix),ce.setValue(I,"normalMatrix",O.normalMatrix),ce.setValue(I,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ue=G.uniformsGroups;for(let Be=0,tr=Ue.length;Be<tr;Be++){const On=Ue[Be];U.update(On,Je),U.bind(On,Je)}}return Je}function ic(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function sc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,F,H){Tt.get(E.texture).__webglTexture=F,Tt.get(E.depthTexture).__webglTexture=H;const G=Tt.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const H=Tt.get(E);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const rc=I.createFramebuffer();this.setRenderTarget=function(E,F=0,H=0){L=E,A=F,C=H;let G=!0,O=null,nt=!1,ct=!1;if(E){const _t=Tt.get(E);if(_t.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(_t.__hasExternalTextures)P.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ct=E.depthTexture;if(_t.__boundDepthTexture!==Ct){if(Ct!==null&&Tt.has(Ct)&&(E.width!==Ct.image.width||E.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ct=!0);const Ft=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?O=Ft[F][H]:O=Ft[F],nt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?O=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?O=Ft[H]:O=Ft,D.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else D.copy(mt).multiplyScalar(N).floor(),z.copy(Pt).multiplyScalar(N).floor(),B=Jt;if(H!==0&&(O=rc),At.bindFramebuffer(I.FRAMEBUFFER,O)&&G&&At.drawBuffers(E,O),At.viewport(D),At.scissor(z),At.setScissorTest(B),nt){const _t=Tt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,H)}else if(ct){const _t=Tt.get(E.texture),Nt=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,H,Nt)}else if(E!==null&&H!==0){const _t=Tt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(E,F,H,G,O,nt,ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){At.bindFramebuffer(I.FRAMEBUFFER,gt);try{const _t=E.texture,Nt=_t.format,Ft=_t.type;if(!qt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O&&I.readPixels(F,H,G,O,Bt.convert(Nt),Bt.convert(Ft),nt)}finally{const _t=L!==null?Tt.get(L).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(E,F,H,G,O,nt,ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const _t=E.texture,Nt=_t.format,Ft=_t.type;if(!qt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O){At.bindFramebuffer(I.FRAMEBUFFER,gt);const Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,nt.byteLength,I.STREAM_READ),I.readPixels(F,H,G,O,Bt.convert(Nt),Bt.convert(Ft),0);const $t=L!==null?Tt.get(L).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,$t);const Qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await uh(I,Qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,nt),I.deleteBuffer(Ct),I.deleteSync(Qt),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,H=0){E.isTexture!==!0&&(Wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),O=Math.floor(E.image.width*G),nt=Math.floor(E.image.height*G),ct=F!==null?F.x:0,gt=F!==null?F.y:0;P.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ct,gt,O,nt),At.unbindTexture()};const oc=I.createFramebuffer(),ac=I.createFramebuffer();this.copyTextureToTexture=function(E,F,H=null,G=null,O=0,nt=null){E.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],F=arguments[2],nt=arguments[3]||0,H=null),nt===null&&(O!==0?(Wn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let ct,gt,_t,Nt,Ft,Ct,$t,Qt,ye;const pe=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(H!==null)ct=H.max.x-H.min.x,gt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,Ft=H.min.y,Ct=H.isBox3?H.min.z:0;else{const Xe=Math.pow(2,-O);ct=Math.floor(pe.width*Xe),gt=Math.floor(pe.height*Xe),E.isDataArrayTexture?_t=pe.depth:E.isData3DTexture?_t=Math.floor(pe.depth*Xe):_t=1,Nt=0,Ft=0,Ct=0}G!==null?($t=G.x,Qt=G.y,ye=G.z):($t=0,Qt=0,ye=0);const Kt=Bt.convert(F.format),Rt=Bt.convert(F.type);let Ae;F.isData3DTexture?(P.setTexture3D(F,0),Ae=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ae=I.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const te=I.getParameter(I.UNPACK_ROW_LENGTH),Je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ii=I.getParameter(I.UNPACK_SKIP_PIXELS),ke=I.getParameter(I.UNPACK_SKIP_ROWS),Ui=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct);const ce=E.isDataArrayTexture||E.isData3DTexture,qe=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Xe=Tt.get(E),Ue=Tt.get(F),Be=Tt.get(Xe.__renderTarget),tr=Tt.get(Ue.__renderTarget);At.bindFramebuffer(I.READ_FRAMEBUFFER,Be.__webglFramebuffer),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let On=0;On<_t;On++)ce&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,O,Ct+On),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,nt,ye+On)),I.blitFramebuffer(Nt,Ft,ct,gt,$t,Qt,ct,gt,I.DEPTH_BUFFER_BIT,I.NEAREST);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Tt.has(E)){const Xe=Tt.get(E),Ue=Tt.get(F);At.bindFramebuffer(I.READ_FRAMEBUFFER,oc),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,ac);for(let Be=0;Be<_t;Be++)ce?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xe.__webglTexture,O,Ct+Be):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xe.__webglTexture,O),qe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.__webglTexture,nt,ye+Be):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,nt),O!==0?I.blitFramebuffer(Nt,Ft,ct,gt,$t,Qt,ct,gt,I.COLOR_BUFFER_BIT,I.NEAREST):qe?I.copyTexSubImage3D(Ae,nt,$t,Qt,ye+Be,Nt,Ft,ct,gt):I.copyTexSubImage2D(Ae,nt,$t,Qt,Nt,Ft,ct,gt);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qe?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ae,nt,$t,Qt,ye,ct,gt,_t,Kt,Rt,pe.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,nt,$t,Qt,ye,ct,gt,_t,Kt,pe.data):I.texSubImage3D(Ae,nt,$t,Qt,ye,ct,gt,_t,Kt,Rt,pe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,nt,$t,Qt,ct,gt,Kt,Rt,pe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,nt,$t,Qt,pe.width,pe.height,Kt,pe.data):I.texSubImage2D(I.TEXTURE_2D,nt,$t,Qt,ct,gt,Kt,Rt,pe);I.pixelStorei(I.UNPACK_ROW_LENGTH,te),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ui),nt===0&&F.generateMipmaps&&I.generateMipmap(Ae),At.unbindTexture()},this.copyTextureToTexture3D=function(E,F,H=null,G=null,O=0){return E.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,H,G,O)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,At.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Xm extends Ol{constructor(){super();const t=new Dt;t.deleteAttribute("uv");const e=new Et({side:De}),n=new Et,i=new sd(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new $(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new $(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new $(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new $(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new $(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new $(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new $(t,xi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const p=new $(t,xi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new $(t,xi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new $(t,xi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new $(t,xi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new $(t,xi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function xi(r){const t=new re;return t.color.setScalar(r),t}class Ym{constructor(){T(this,"ctx",null);T(this,"masterGain",null);T(this,"motorOscs",[]);T(this,"motorGain",null);T(this,"motorFilter",null);T(this,"windGain",null);T(this,"windFilter",null);T(this,"initialized",!1);T(this,"lowBattBeepTimer",0)}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=.35,n.connect(e.destination),this.masterGain=n;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=340,i.Q.value=1.4;const s=e.createGain();s.gain.value=0,i.connect(s),s.connect(n),this.motorOscs=[];const o=["sawtooth","triangle","sawtooth","triangle"];for(let p=0;p<4;p++){const g=e.createOscillator();g.type=o[p],g.frequency.value=110+p*3,g.connect(i),g.start(),this.motorOscs.push(g)}this.motorFilter=i,this.motorGain=s;const a=e.sampleRate*2,l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let p=0;p<a;p++)c[p]=Math.random()*2-1;const h=e.createBufferSource();h.buffer=l,h.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=480,d.Q.value=.8;const u=e.createGain();u.gain.value=0,h.connect(d),d.connect(u),u.connect(n),h.start(),this.windFilter=d,this.windGain=u,this.initialized=!0}catch{}}update(t,e,n,i,s=0){if(!this.initialized||!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime,a=e.soundEnabled&&!i;if(this.masterGain.gain.setTargetAtTime(a?e.soundVolume*.45:0,o,.05),!a)return;const l=(t.motorRpms[0]+t.motorRpms[1]+t.motorRpms[2]+t.motorRpms[3])*.25;if(this.motorOscs.length===4&&this.motorFilter&&this.motorGain)if(t.crashed||!t.armed||l<.02)this.motorGain.gain.setTargetAtTime(0,o,.04);else{const c=t.flightMode==="acro"?1.38:t.flightMode==="sport"?1.15:.92,h=[1,1.018,1.99,2.025];for(let u=0;u<4;u++){const p=t.motorRpms[u],g=s*Math.sin(o*(34+u*7))*18,v=(92+p*355)*c*h[u]+g;this.motorOscs[u].frequency.setTargetAtTime(Math.max(40,v),o,.025)}this.motorFilter.frequency.setTargetAtTime(220+l*1550*c+s*320,o,.04);const d=t.grounded?.03:.065+l*.12+s*.03;this.motorGain.gain.setTargetAtTime(d,o,.04)}if(this.windGain&&this.windFilter){const c=t.velocity.clone().sub(t.windVector).length(),h=Math.min(1,c/30);this.windGain.gain.setTargetAtTime(h*.14,o,.06),this.windFilter.frequency.setTargetAtTime(300+h*1100,o,.06)}if(e.batterySimulation&&!t.crashed&&!t.grounded&&t.batteryPercent<20){this.lowBattBeepTimer+=n;const c=t.batteryPercent<10?.7:1.6;this.lowBattBeepTimer>=c&&(this.lowBattBeepTimer=0,this.playTone(t.batteryPercent<10?1320:980,.09,"sine",.18))}else this.lowBattBeepTimer=0}playArmChime(){[880,1174.66,1567.98].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.09,"sine",.24),n*75)})}playDisarmChime(){[1174.66,783.99].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.1,"sine",.18),n*85)})}playShutterClick(){this.playTone(2200,.025,"square",.18),setTimeout(()=>this.playTone(1450,.03,"triangle",.14),32)}playGateChime(t){const e=587+t%10*52;this.playTone(e,.12,"triangle",.28),setTimeout(()=>this.playTone(e*1.25,.16,"sine",.22),70)}playLapFanfare(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.18,"triangle",.26),n*85)})}playLandingSuccess(t){const e=t>=90?660:520;this.playTone(e,.14,"sine",.24),setTimeout(()=>this.playTone(e*1.5,.22,"sine",.22),90)}playCrash(){if(!this.initialized||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playTone(t,e,n,i){if(!this.initialized||!this.ctx||!this.masterGain)return;const s=this.ctx.currentTime,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(t,s),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+e),o.connect(a),a.connect(this.masterGain),o.start(s),o.stop(s+e+.02)}}class $m{constructor(){T(this,"maxFrames",900);T(this,"buffer",[]);T(this,"recordAccum",0);T(this,"clock",0);T(this,"active",!1);T(this,"playbackTime",0);T(this,"slowMo",!1);T(this,"snapshot",[])}recordFrame(t,e){this.active||(this.clock+=t,this.recordAccum+=t,!(this.recordAccum<1/30)&&(this.recordAccum=0,this.buffer.push({t:this.clock,pos:e.position.clone(),quat:e.quaternion.clone(),gimbalPitchDeg:e.gimbalPitchDeg,motorRpms:[...e.motorRpms]}),this.buffer.length>this.maxFrames&&this.buffer.shift()))}clear(){this.buffer=[],this.snapshot=[],this.active=!1,this.playbackTime=0}isActive(){return this.active}startReplay(){if(this.buffer.length<15)return!1;const t=this.buffer[0].t;return this.snapshot=this.buffer.map(e=>({...e,t:e.t-t})),this.active=!0,this.playbackTime=0,this.slowMo=!1,!0}stopReplay(){this.active=!1}toggleSlowMo(){return this.slowMo=!this.slowMo,this.slowMo}getStatus(){const t=this.snapshot.length>1?this.snapshot[this.snapshot.length-1].t:0;return{active:this.active,progress:t>0?q.clamp(this.playbackTime/t,0,1):0,durationSec:t,currentSec:this.playbackTime,slowMo:this.slowMo,hasFrames:this.buffer.length>=15}}sampleAndAdvance(t){if(!this.active||this.snapshot.length<2)return null;const e=this.snapshot[this.snapshot.length-1].t;this.playbackTime+=t*(this.slowMo?.5:1),this.playbackTime>e&&(this.playbackTime=0);let n=0,i=this.snapshot.length-1;for(;n+1<i;){const p=n+i>>1;this.snapshot[p].t<=this.playbackTime?n=p:i=p}const s=this.snapshot[n],o=this.snapshot[i],a=Math.max(1e-4,o.t-s.t),l=q.clamp((this.playbackTime-s.t)/a,0,1),c=s.pos.clone().lerp(o.pos,l),h=s.quat.clone().slerp(o.quat,l),d=q.lerp(s.gimbalPitchDeg,o.gimbalPitchDeg,l),u=[q.lerp(s.motorRpms[0],o.motorRpms[0],l),q.lerp(s.motorRpms[1],o.motorRpms[1],l),q.lerp(s.motorRpms[2],o.motorRpms[2],l),q.lerp(s.motorRpms[3],o.motorRpms[3],l)];return{pos:c,quat:h,gimbalPitchDeg:d,motorRpms:u}}}class jm{constructor(){T(this,"recorder",null);T(this,"chunks",[]);T(this,"recording",!1);T(this,"startedAtMs",0)}isRecording(){return this.recording}getElapsedSec(){return this.recording?(performance.now()-this.startedAtMs)/1e3:0}toggle(t){if(this.recording&&this.recorder)return this.recorder.stop(),this.recording=!1,{started:!1,supported:!0};if(typeof MediaRecorder>"u"||!t.captureStream)return{started:!1,supported:!1};try{const e=t.captureStream(60),n=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":MediaRecorder.isTypeSupported("video/webm;codecs=vp8")?"video/webm;codecs=vp8":"video/webm";this.chunks=[];const i=new MediaRecorder(e,{mimeType:n,videoBitsPerSecond:65e5});return i.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},i.onstop=()=>{const s=new Blob(this.chunks,{type:n}),o=URL.createObjectURL(s),a=document.createElement("a"),l=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);a.href=o,a.download=`dji-sim-flight-${l}.webm`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),4e3)},i.start(250),this.recorder=i,this.recording=!0,this.startedAtMs=performance.now(),{started:!0,supported:!0}}catch{return{started:!1,supported:!1}}}}function Jm(r){const t=r.toDataURL("image/png"),e=document.createElement("a"),n=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);e.href=t,e.download=`dji-sim-photo-${n}.png`,document.body.appendChild(e),e.click(),e.remove()}class Km{constructor(t){T(this,"displayCanvas");T(this,"displayCtx");T(this,"sampleCanvas");T(this,"sampleCtx");T(this,"accum",0);this.displayCanvas=t,this.displayCanvas.width=128,this.displayCanvas.height=44,this.displayCtx=t.getContext("2d"),this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=48,this.sampleCanvas.height=27,this.sampleCtx=this.sampleCanvas.getContext("2d",{willReadFrequently:!0})}update(t,e,n,i){if(this.displayCanvas.style.display=e?"block":"none",!!e&&(this.accum+=t,!(this.accum<.14))){this.accum=0;try{this.sampleCtx.drawImage(n,0,0,48,27);const s=this.sampleCtx.getImageData(0,0,48,27).data,o=new Uint16Array(32);let a=1;for(let h=0;h<s.length;h+=4){const d=(.299*s[h]+.587*s[h+1]+.114*s[h+2])*i,u=Math.max(0,Math.min(31,Math.floor(d/255*31)));o[u]+=1,o[u]>a&&(a=o[u])}const l=this.displayCtx;l.clearRect(0,0,128,44),l.fillStyle="rgba(11, 17, 28, 0.72)",l.fillRect(0,0,128,44);const c=128/32;for(let h=0;h<32;h++){const d=Math.round(o[h]/a*38);l.fillStyle=h>=29?"#ef4444":h<=2?"#f59e0b":"rgba(226, 232, 240, 0.82)",l.fillRect(h*c,43-d,c-.6,d)}}catch{}}}}const Pn=[{id:"dronie",title:"1. Dronie Pull-Back Reveal",difficulty:"Beginner",summary:"Start near the Lighthouse and glide smoothly backward & upward to reveal the wide landscape.",stickTip:"Left Stick slightly UP (climb) + Right Stick smoothly BACK (pull away). Keep Lighthouse centered!",startPosition:new y(0,14,-30),startYawRad:0,startGimbalDeg:-5,subjectPosition:new y(0,22,-48),waypoints:[new y(0,14,-30),new y(0,20,-18),new y(0,27,-6),new y(0,34,8)],corridorToleranceM:6.5},{id:"parallax_slide",title:"2. Lateral Parallax Slide",difficulty:"Beginner",summary:"Execute a silky sideways truck shot past the bridge arches while keeping the Lighthouse framed.",stickTip:"Hold steady gentle Right Stick RIGHT (Roll) at constant altitude. Avoid jerky pitch or throttle!",startPosition:new y(-28,12,-16),startYawRad:0,startGimbalDeg:-6,subjectPosition:new y(0,16,-48),waypoints:[new y(-28,12,-16),new y(-10,12,-16),new y(10,12,-16),new y(28,12,-16)],corridorToleranceM:5.5},{id:"tilt_reveal",title:"3. Top-Down Gimbal Reveal",difficulty:"Intermediate",summary:"Fly steadily forward at altitude while slowly tilting the camera gimbal from straight down (-80°) up to the horizon (0°).",stickTip:"Push Right Stick gently FORWARD + slowly scroll Gimbal Dial UP (or hold E) from -80° to 0°.",startPosition:new y(0,26,-6),startYawRad:0,startGimbalDeg:-80,subjectPosition:new y(0,24,-48),waypoints:[new y(0,26,-6),new y(0,26,-24),new y(0,26,-42),new y(0,26,-62)],gimbalTargetStartDeg:-80,gimbalTargetEndDeg:0,corridorToleranceM:6},{id:"orbit",title:"4. 360° Lighthouse Orbit (POI)",difficulty:"Intermediate",summary:"Master the #1 DJI cinematic skill: fly a smooth 360° circle around the Lighthouse while keeping it dead-center.",stickTip:"Roll RIGHT + counter Yaw LEFT simultaneously (or Roll LEFT + Yaw RIGHT). Feather both sticks smoothly!",startPosition:new y(0,17,-26),startYawRad:0,startGimbalDeg:-10,subjectPosition:new y(0,20,-48),waypoints:[],isOrbit:!0,orbitCenter:new y(0,17,-48),orbitRadius:22,orbitAltitude:17,corridorToleranceM:6.5},{id:"arch_crane",title:"5. Arch Thread & Crane Rise",difficulty:"Pro",summary:"Glide low underneath the West Bridge Arch, then rise smoothly like a cinema crane while framing the Lighthouse.",stickTip:"Thread straight under the arch (4.5m alt), then smoothly climb + Yaw RIGHT to reveal the Lighthouse.",startPosition:new y(-34,4.5,-10),startYawRad:0,startGimbalDeg:0,subjectPosition:new y(0,22,-48),waypoints:[new y(-34,4.5,-10),new y(-34,4.5,-28),new y(-30,9,-46),new y(-20,19,-54),new y(-12,26,-56)],corridorToleranceM:5.5}],il="dji_drone_sim_cine_grades_v1";class Zm{constructor(t){T(this,"guideGroup",new ve);T(this,"pathCurve",null);T(this,"paceOrb",null);T(this,"subjectRing",null);T(this,"activeLesson",null);T(this,"progress",0);T(this,"completed",!1);T(this,"grade",null);T(this,"bestGrades",{});T(this,"orbitPrevAngle",null);T(this,"orbitAccumulatedRad",0);T(this,"sampleTime",0);T(this,"framingWeightedSum",0);T(this,"pathWeightedSum",0);T(this,"smoothnessPenalty",0);T(this,"prevInputVec",new ee);T(this,"hasPrevInput",!1);T(this,"currentFramingQuality","great");T(this,"liveTip","");T(this,"tmpCamFwd",new y);T(this,"tmpToSubject",new y);t.add(this.guideGroup),this.loadBestGrades()}loadBestGrades(){try{const t=localStorage.getItem(il);t&&(this.bestGrades=JSON.parse(t))}catch{}}saveBestGrades(){try{localStorage.setItem(il,JSON.stringify(this.bestGrades))}catch{}}isActive(){return this.activeLesson!==null}getActiveLesson(){return this.activeLesson}getNextLessonId(){if(!this.activeLesson)return Pn[0].id;const t=Pn.findIndex(e=>e.id===this.activeLesson.id);return t<0?Pn[0].id:Pn[(t+1)%Pn.length].id}startLesson(t){const e=Pn.find(n=>n.id===t)??Pn[0];return this.activeLesson=e,this.progress=0,this.completed=!1,this.grade=null,this.orbitPrevAngle=null,this.orbitAccumulatedRad=0,this.sampleTime=0,this.framingWeightedSum=0,this.pathWeightedSum=0,this.smoothnessPenalty=0,this.hasPrevInput=!1,this.currentFramingQuality="great",this.liveTip=e.stickTip,this.buildVisualGuides(e),e}stop(){this.activeLesson=null,this.completed=!1,this.clearVisualGuides()}clearVisualGuides(){for(;this.guideGroup.children.length>0;)this.guideGroup.remove(this.guideGroup.children[0]);this.pathCurve=null,this.paceOrb=null,this.subjectRing=null}buildVisualGuides(t){this.clearVisualGuides();let e,n=!1;if(t.isOrbit&&t.orbitCenter&&t.orbitRadius){e=[];const c=32;for(let h=0;h<c;h++){const d=h/c*Math.PI*2;e.push(new y(t.orbitCenter.x+Math.sin(d)*t.orbitRadius,t.orbitAltitude??t.orbitCenter.y,t.orbitCenter.z+Math.cos(d)*t.orbitRadius))}n=!0}else e=t.waypoints.map(c=>c.clone());this.pathCurve=new tn(e,n,"catmullrom",.4);const i=new Ks(this.pathCurve,80,.22,8,n),s=new re({color:3718648,transparent:!0,opacity:.48});this.guideGroup.add(new $(i,s));const o=n?12:6,a=new ei(1.5,.08,8,24),l=new re({color:6809849,transparent:!0,opacity:.42});for(let c=1;c<=o;c++){const h=c/o,d=this.pathCurve.getPointAt(Math.min(.999,h)),u=this.pathCurve.getTangentAt(Math.min(.999,h)),p=new $(a,l);p.position.copy(d),p.lookAt(d.clone().add(u)),this.guideGroup.add(p)}this.paceOrb=new $(new rn(.65,16,16),new re({color:16498468,transparent:!0,opacity:.85})),this.paceOrb.position.copy(this.pathCurve.getPointAt(.05)),this.guideGroup.add(this.paceOrb),this.subjectRing=new $(new ei(4.6,.14,10,36),new re({color:16096779,transparent:!0,opacity:.72})),this.subjectRing.rotation.x=Math.PI/2,this.subjectRing.position.copy(t.subjectPosition),this.guideGroup.add(this.subjectRing)}update(t,e,n,i,s){if(!this.activeLesson||!this.pathCurve)return{justCompleted:!1,state:this.getState()};const o=this.activeLesson;if(this.subjectRing){const v=1+.06*Math.sin(e*3.5);this.subjectRing.scale.set(v,v,1)}if(this.completed||n.crashed)return n.crashed&&(this.liveTip="Crashed! Press R or Restart Shot to try again."),{justCompleted:!1,state:this.getState()};let a=0,l=this.progress;if(o.isOrbit&&o.orbitCenter&&o.orbitRadius){const v=n.position.x-o.orbitCenter.x,m=n.position.z-o.orbitCenter.z,f=Math.atan2(v,m);if(this.orbitPrevAngle!==null){const _=Math.atan2(Math.sin(f-this.orbitPrevAngle),Math.cos(f-this.orbitPrevAngle));this.orbitAccumulatedRad+=_}this.orbitPrevAngle=f,l=q.clamp(Math.abs(this.orbitAccumulatedRad)/(Math.PI*2),0,1),this.progress=Math.max(this.progress,l);const x=Math.abs(Math.hypot(v,m)-o.orbitRadius),S=Math.abs(n.position.y-(o.orbitAltitude??o.orbitCenter.y));a=Math.hypot(x,S)}else{let v=this.progress,m=1/0;const f=60;for(let x=0;x<=f;x++){const S=x/f,R=this.pathCurve.getPointAt(S).distanceToSquared(n.position);R<m&&(m=R,v=S)}a=Math.sqrt(m),a<o.corridorToleranceM*2.2&&(this.progress=Math.max(this.progress,v))}if(this.paceOrb){const v=o.isOrbit?((this.orbitAccumulatedRad>=0?1:-1)*(this.progress+.09)+10)%1:Math.min(.99,this.progress+.08);this.paceOrb.position.copy(this.pathCurve.getPointAt(v))}this.tmpCamFwd.set(0,0,-1).applyQuaternion(i).normalize(),this.tmpToSubject.copy(o.subjectPosition).sub(n.position).normalize();const c=q.radToDeg(Math.acos(q.clamp(this.tmpCamFwd.dot(this.tmpToSubject),-1,1)));let h=100;if(o.gimbalTargetStartDeg!==void 0&&o.gimbalTargetEndDeg!==void 0){const v=q.lerp(o.gimbalTargetStartDeg,o.gimbalTargetEndDeg,this.progress),m=Math.abs(n.gimbalPitchDeg-v);h=q.clamp(100-Math.max(0,m-8)*2.4,15,100),this.currentFramingQuality=m<14?"great":m<28?"ok":"off"}else h=q.clamp(100-Math.max(0,c-10)*2.6,10,100),this.currentFramingQuality=c<15?"great":c<28?"ok":"off";const d=q.clamp(100-Math.max(0,a-1.2)*(75/o.corridorToleranceM),15,100);if(n.velocity.length()>.6||this.progress>.03){this.sampleTime+=t,this.framingWeightedSum+=h*t,this.pathWeightedSum+=d*t;const v=new ee(s.throttleRaw,s.yaw,s.pitch,s.roll);if(this.hasPrevInput&&t>.001){const m=v.x-this.prevInputVec.x,f=v.y-this.prevInputVec.y,x=v.z-this.prevInputVec.z,S=v.w-this.prevInputVec.w,_=Math.hypot(m,f,x,S)/t;_>2.4&&(this.smoothnessPenalty+=(_-2.4)*t*2.6)}this.prevInputVec.copy(v),this.hasPrevInput=!0}this.updateLiveTip(o,n,a,c);let g=!1;if(this.progress>=.96){this.progress=1,this.completed=!0,g=!0;const m=this.getState().overallScore;this.grade=m>=90?"S":m>=78?"A":m>=62?"B":"C";const f=this.bestGrades[o.id];(!f||m>f.score)&&(this.bestGrades[o.id]={grade:this.grade,score:m},this.saveBestGrades()),this.liveTip=`Shot complete! Cinematographer Grade: ${this.grade} (${m}%)`}return{justCompleted:g,state:this.getState()}}updateLiveTip(t,e,n,i){if(e.flightMode==="acro"){this.liveTip="Tip: Switch to CINE mode (1) for silky-smooth camera stabilization!";return}if(t.gimbalTargetStartDeg!==void 0&&t.gimbalTargetEndDeg!==void 0){const s=q.lerp(t.gimbalTargetStartDeg,t.gimbalTargetEndDeg,this.progress),o=s-e.gimbalPitchDeg;if(o>14){this.liveTip=`Scroll Gimbal Dial UP (or E) smoothly · Now ${Math.round(e.gimbalPitchDeg)}° → target ${Math.round(s)}°`;return}if(o<-14){this.liveTip=`Gimbal tilted up a bit early — tilt down slightly toward ${Math.round(s)}°`;return}this.liveTip=`Silky gimbal reveal! Keep gliding forward (${Math.round(this.progress*100)}%)`;return}if(n>t.corridorToleranceM){this.liveTip="Drift back toward the glowing blue flight rail & golden pace orb.";return}if(i>24){this.liveTip="Use gentle YAW + Gimbal pitch to bring the golden target ring back to center!";return}if(e.velocity.length()>7.5){this.liveTip="Slow down slightly — smooth, unhurried movement looks more cinematic!";return}if(this.progress<.08){this.liveTip=t.stickTip;return}this.liveTip=`Great framing & flow! Follow the golden orb (${Math.round(this.progress*100)}%)`}getState(){const t=this.sampleTime>.2?Math.round(this.framingWeightedSum/this.sampleTime):100,e=this.sampleTime>.2?Math.round(this.pathWeightedSum/this.sampleTime):100,n=Math.round(q.clamp(100-this.smoothnessPenalty,25,100)),i=Math.round(t*.42+n*.33+e*.25);return{active:this.activeLesson!==null,lesson:this.activeLesson,progress:this.progress,framingScore:t,smoothnessScore:n,pathScore:e,overallScore:i,framingQuality:this.currentFramingQuality,liveTip:this.liveTip,completed:this.completed,grade:this.grade,bestGrades:{...this.bestGrades}}}}class Qm{constructor(){T(this,"scenario","park");T(this,"gates",[]);T(this,"pads",[]);T(this,"activeGateIndex",0);T(this,"lapNumber",1);T(this,"currentLapTimeSec",0);T(this,"bestLapTimeSec",null);T(this,"lastSplitTimeSec",null);T(this,"raceRunning",!1);T(this,"prevDronePos",new y);T(this,"hasPrevPos",!1);T(this,"landingsCompleted",0);T(this,"bestLandingScore",0);T(this,"lastLandingScore",null);T(this,"lastLandingPadName",null)}configure(t,e,n){this.scenario=t,this.gates=e,this.pads=n,this.resetRun()}resetRun(){this.activeGateIndex=0,this.lapNumber=1,this.currentLapTimeSec=0,this.lastSplitTimeSec=null,this.raceRunning=!1,this.hasPrevPos=!1}getStatus(){return{scenario:this.scenario,activeGateIndex:this.activeGateIndex,totalGates:this.gates.length,lapNumber:this.lapNumber,currentLapTimeSec:this.currentLapTimeSec,bestLapTimeSec:this.bestLapTimeSec,lastSplitTimeSec:this.lastSplitTimeSec,raceRunning:this.raceRunning,landingsCompleted:this.landingsCompleted,bestLandingScore:this.bestLandingScore,lastLandingScore:this.lastLandingScore,lastLandingPadName:this.lastLandingPadName}}getActiveGate(){return this.gates.length===0?null:this.gates[this.activeGateIndex]??null}update(t,e,n,i){const s=[];if(this.raceRunning&&(this.currentLapTimeSec+=t),this.gates.length>0&&this.hasPrevPos){const o=this.gates[this.activeGateIndex],a=this.prevDronePos.clone().sub(o.position),l=e.clone().sub(o.position),c=a.dot(o.normal),h=l.dot(o.normal);if(c<=0&&h>0||c>=0&&h<0){const d=Math.abs(c-h)||1e-6,u=Math.abs(c)/d,g=this.prevDronePos.clone().lerp(e,u).sub(o.position),v=Math.abs(g.dot(o.right)),m=Math.abs(g.dot(o.up));if(v<=o.width*.54&&m<=o.height*.54){!this.raceRunning&&this.activeGateIndex===0&&(this.raceRunning=!0,this.currentLapTimeSec=0),this.lastSplitTimeSec=this.currentLapTimeSec;const f=this.activeGateIndex+1;if(this.activeGateIndex+=1,this.activeGateIndex>=this.gates.length){const x=this.currentLapTimeSec,S=this.bestLapTimeSec===null||x<this.bestLapTimeSec;S&&(this.bestLapTimeSec=x),s.push({type:"lap_complete",title:S?`NEW BEST LAP! ${x.toFixed(2)}s`:`LAP ${this.lapNumber} COMPLETE`,subtitle:`Time: ${x.toFixed(2)}s · Best: ${this.bestLapTimeSec.toFixed(2)}s`,gateIndex:f,lapTimeSec:x}),this.lapNumber+=1,this.activeGateIndex=0,this.currentLapTimeSec=0}else s.push({type:"gate_passed",title:`GATE ${f} / ${this.gates.length}`,subtitle:`Split ${this.currentLapTimeSec.toFixed(2)}s`,gateIndex:f})}}}if(this.prevDronePos.copy(e),this.hasPrevPos=!0,n)for(const o of this.pads){const a=Math.hypot(e.x-o.position.x,e.z-o.position.z),l=Math.abs(e.y-(o.position.y+.12));if(a<=o.radius&&l<.85){const c=Math.max(0,1-a/o.radius),h=q.clamp(1-Math.max(0,i-.8)/4.2,.4,1),d=Math.round((c*.78+h*.22)*100);this.landingsCompleted+=1,this.lastLandingScore=d,this.lastLandingPadName=o.name,d>this.bestLandingScore&&(this.bestLandingScore=d);const u=d>=92?"BULLSEYE!":d>=75?"CLEAN LANDING":"TOUCHDOWN";s.push({type:"landing_scored",title:`${u} · ${d}%`,subtitle:`${o.name} (${a.toFixed(2)}m from center · ${i.toFixed(1)} m/s)`,score:d});break}}return s}}function tg(r){const t=r.map(n=>[n.k,Math.round(n.x*10)/10,Math.round(n.y*10)/10,Math.round(n.z*10)/10,Math.round(n.ry*100)/100]),e=JSON.stringify(t);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function eg(r){try{const t=r.replace(/-/g,"+").replace(/_/g,"/"),e=atob(t),n=JSON.parse(e);if(!Array.isArray(n))return[];const i=[];for(const s of n){if(!Array.isArray(s)||s.length<5)continue;const o=s[0];if(o!=="g"&&o!=="r"&&o!=="p")continue;const a=Number(s[1]),l=Number(s[2]),c=Number(s[3]),h=Number(s[4]);[a,l,c,h].every(d=>Number.isFinite(d))&&i.push({k:o,x:a,y:l,z:c,ry:h})}return i}catch{return[]}}function ng(r,t){const e=new URL(window.location.href);return e.search="",e.searchParams.set("scenario",r),t.length>0&&e.searchParams.set("custom",tg(t)),e.toString()}const sl="dji_drone_sim_ghosts_v1";class ig{constructor(t){T(this,"ghostMesh");T(this,"scenario","park");T(this,"recording",[]);T(this,"recordAccum",0);T(this,"bestRun",null);T(this,"allSaved",{});T(this,"tmpPosA",new y);T(this,"tmpPosB",new y);T(this,"tmpQuatA",new We);T(this,"tmpQuatB",new We);this.ghostMesh=this.buildGhostQuadMesh(),this.ghostMesh.visible=!1,t.add(this.ghostMesh),this.loadAll()}buildGhostQuadMesh(){const t=new ve,e=new re({color:3718648,transparent:!0,opacity:.42,wireframe:!1,depthWrite:!1}),n=new re({color:8246268,transparent:!0,opacity:.75,wireframe:!0,depthWrite:!1}),i=new $(new Dt(.18,.08,.3),e),s=new $(new Dt(.19,.09,.31),n);t.add(i,s);const o=new ei(.11,.016,8,20);o.rotateX(Math.PI/2);for(const[a,l]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const c=new $(o,n);c.position.set(a,.02,l),t.add(c)}return t}loadAll(){try{const t=localStorage.getItem(sl);t&&(this.allSaved=JSON.parse(t))}catch{}}saveAll(){try{localStorage.setItem(sl,JSON.stringify(this.allSaved))}catch{}}setScenario(t){this.scenario=t,this.bestRun=this.allSaved[t]??null,this.resetCurrentLap()}resetCurrentLap(){this.recording=[],this.recordAccum=0,this.ghostMesh.visible=!1}hasBestGhost(){return this.bestRun!==null&&this.bestRun.samples.length>2}getBestLapTime(){return this.bestRun?this.bestRun.lapTimeSec:null}onLapComplete(t){if(this.recording.length<3)return this.resetCurrentLap(),!1;const e=!this.bestRun||t<this.bestRun.lapTimeSec;if(e){const n=this.recording.map(i=>({t:Math.round(i.t*100)/100,x:Math.round(i.x*100)/100,y:Math.round(i.y*100)/100,z:Math.round(i.z*100)/100,qx:Math.round(i.qx*1e3)/1e3,qy:Math.round(i.qy*1e3)/1e3,qz:Math.round(i.qz*1e3)/1e3,qw:Math.round(i.qw*1e3)/1e3}));this.bestRun={lapTimeSec:t,samples:n},this.allSaved[this.scenario]=this.bestRun,this.saveAll()}return this.recording=[],this.recordAccum=0,e}update(t,e,n,i,s){if(!e)return this.ghostMesh.visible=!1,{ghostActive:!1,distanceDeltaM:null};if(this.recordAccum+=t,this.recordAccum>=.05&&this.recording.length<3600&&(this.recordAccum=0,this.recording.push({t:n,x:i.x,y:i.y,z:i.z,qx:s.x,qy:s.y,qz:s.z,qw:s.w})),!this.bestRun||this.bestRun.samples.length<2)return this.ghostMesh.visible=!1,{ghostActive:!1,distanceDeltaM:null};const o=this.bestRun.samples;if(n>o[o.length-1].t)return this.ghostMesh.visible=!1,{ghostActive:!1,distanceDeltaM:null};let a=o.length-1,l=0;for(;l+1<a;){const g=l+a>>1;o[g].t<=n?l=g:a=g}const c=o[l],h=o[a],d=Math.max(1e-4,h.t-c.t),u=q.clamp((n-c.t)/d,0,1);return this.tmpPosA.set(c.x,c.y,c.z),this.tmpPosB.set(h.x,h.y,h.z),this.ghostMesh.position.lerpVectors(this.tmpPosA,this.tmpPosB,u),this.tmpQuatA.set(c.qx,c.qy,c.qz,c.qw),this.tmpQuatB.set(h.qx,h.qy,h.qz,h.qw),this.ghostMesh.quaternion.slerpQuaternions(this.tmpQuatA,this.tmpQuatB,u),this.ghostMesh.visible=!0,{ghostActive:!0,distanceDeltaM:i.distanceTo(this.ghostMesh.position)}}}const Cs="dji_drone_sim_controller_config_v3";function he(r,t=!1){return{axisIndex:r,min:-1,center:0,max:1,inverted:t}}function ge(r){return r>=0?{type:"gamepad_button",index:r}:{type:"none"}}function Hi(r={}){return{rth:{type:"none"},reset:{type:"none"},cameraToggle:{type:"none"},gimbalUp:{type:"none"},gimbalDown:{type:"none"},gimbalSnap:{type:"none"},quickFlip:{type:"none"},drift180:{type:"none"},turtleFlip:{type:"none"},modeNormal:{type:"none"},modeSport:{type:"none"},modeAcro:{type:"none"},pause:{type:"none"},...r}}function Gi(r){if(r.type==="none")return"Bind";if(r.type==="gamepad_button")return`Btn ${r.index}`;if(r.type==="gamepad_button_neither")return`Mid (!B${r.indexA}&!B${r.indexB})`;if(r.type==="gamepad_axis"){const e=r.targetValue>.3?"+":r.targetValue<-.3?"−":"0";return`Axis ${r.index} (${e})`}if(r.type==="hid_masked_val")return`HID[${r.byteIndex}]=0x${r.value.toString(16)}`;const t=Math.round(Math.log2(r.bitMask));return`HID[${r.byteIndex}].b${t}`}function Rn(r,t="mode2"){let e,n,i,s,o,a,l=!1,c=Hi();r==="dji_fpv_rc3"?(i=he(0,!1),s=he(1,!1),n=he(2,!1),e=he(3,!1),o=he(4,!1),a=he(-1,!1),l=!0,c=Hi({cameraToggle:ge(0),reset:ge(1),quickFlip:ge(2),rth:ge(3),modeNormal:ge(4),modeSport:ge(5),modeAcro:ge(6)})):r==="dji_fpv_rc3_std"?(e=he(0,!1),n=he(1,!0),i=he(2,!1),s=he(3,!0),o=he(-1,!1),a=he(-1,!1),l=!0,c=Hi({cameraToggle:ge(0),reset:ge(1),quickFlip:ge(2),rth:ge(3),pause:ge(9)})):r==="dji_fpv_rc2"?(i=he(0,!1),s=he(1,!1),n=he(2,!1),e=he(3,!1),o=he(4,!1),a=he(-1,!1),l=!1,c=Hi({cameraToggle:ge(0),reset:ge(1),quickFlip:ge(2),rth:ge(3)})):(e=he(0,!1),n=he(1,!0),i=he(2,!1),s=he(3,!0),o=he(-1,!1),a=he(-1,!1),l=!0,c=Hi({cameraToggle:ge(1),rth:ge(2),reset:ge(3),quickFlip:ge(0),pause:ge(9)}));const h=Zl(t,e,n,i,s,o,a);return{preset:r,stickMode:t,throttleSelfCentering:l,deadzone:.04,stabilizedExpo:.28,throttleMid:.44,throttleExpo:.3,acroRates:{rollMaxDegPerSec:720,pitchMaxDegPerSec:720,yawMaxDegPerSec:540,expo:.35},axes:h,buttons:c}}function Zl(r,t,e,n,i,s,o){return r==="mode1"?{throttle:{...i},yaw:{...t},pitch:{...e},roll:{...n},gimbal:{...s},modeSwitch:{...o}}:r==="mode3"?{throttle:{...i},yaw:{...n},pitch:{...e},roll:{...t},gimbal:{...s},modeSwitch:{...o}}:{throttle:{...e},yaw:{...t},pitch:{...i},roll:{...n},gimbal:{...s},modeSwitch:{...o}}}function sg(r,t){if(r.stickMode===t)return r;let e,n,i,s;return r.stickMode==="mode1"?(e=r.axes.yaw,n=r.axes.pitch,i=r.axes.roll,s=r.axes.throttle):r.stickMode==="mode3"?(e=r.axes.roll,n=r.axes.pitch,i=r.axes.yaw,s=r.axes.throttle):(e=r.axes.yaw,n=r.axes.throttle,i=r.axes.roll,s=r.axes.pitch),{...r,stickMode:t,axes:Zl(t,e,n,i,s,r.axes.gimbal,r.axes.modeSwitch)}}function Ql(r,t,e){const n=Math.max(0,Math.min(1,r)),i=Math.max(.15,Math.min(.85,t));if(e<=.001)return n;const s=n>=i?1-i:i,o=(n-i)/s,a=o*(1-e)+o*o*o*e;return Math.max(0,Math.min(1,i+a*s))}function jn(r,t,e){const n=Math.max(-1,Math.min(1,r)),i=Math.abs(n);if(i<=t)return 0;const s=Math.sign(n),o=(i-t)/(1-t),a=o*(1-e)+o*o*o*e;return s*Math.max(0,Math.min(1,a))}function Bs(r,t){const e=Math.max(.05,t.max-t.center),n=Math.max(.05,t.center-t.min);let i=r>=t.center?(r-t.center)/e:(r-t.center)/n;return i=Math.max(-1,Math.min(1,i)),t.inverted?-i:i}class rg{constructor(){T(this,"config");T(this,"keysPressed",new Set);T(this,"keyJustPressed",new Set);T(this,"prevTriggerStates",{});T(this,"rthHoldSec",0);T(this,"rthHoldTriggered",!1);T(this,"prevModeSwitchZone",null);T(this,"keyboardAcroThrottle",0);T(this,"activeGamepadIndex",null);T(this,"hasAutoDetectedPreset",!1);T(this,"recordingMinMax",!1);T(this,"recordedMin",[]);T(this,"recordedMax",[]);T(this,"hidDevice",null);T(this,"hidReportsById",new Map);T(this,"hidStatus",{supported:typeof navigator<"u"&&"hid"in navigator,connected:!1,deviceName:"",vendorId:0,productId:0,lastReportId:0,lastReportBytes:[],lastReportHex:"",reportCount:0});T(this,"onConfigChangedCallbacks",[]);this.config=this.loadConfig(),this.bindWindowEvents()}bindWindowEvents(){window.addEventListener("keydown",t=>{var i;const e=(i=t.target)==null?void 0:i.tagName;if(e==="INPUT"||e==="SELECT"||e==="TEXTAREA")return;const n=t.code;(n==="Space"||n==="ArrowUp"||n==="ArrowDown"||n==="ArrowLeft"||n==="ArrowRight")&&t.preventDefault(),this.keysPressed.has(n)||this.keyJustPressed.add(n),this.keysPressed.add(n)}),window.addEventListener("keyup",t=>{this.keysPressed.delete(t.code)}),window.addEventListener("blur",()=>{this.keysPressed.clear()}),window.addEventListener("gamepadconnected",t=>{const e=t.gamepad;this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e)}),window.addEventListener("gamepaddisconnected",t=>{this.activeGamepadIndex===t.gamepad.index&&(this.activeGamepadIndex=null)})}autoDetectPresetIfFresh(t){if(this.hasAutoDetectedPreset||localStorage.getItem(Cs))return;this.hasAutoDetectedPreset=!0;const e=t.id.toLowerCase();if(e.includes("dji")||e.includes("2ca3"))if(t.mapping==="standard")this.setConfig(Rn("dji_fpv_rc3_std",this.config.stickMode));else{const i=e.includes("controller 2")||e.includes("rc 2")||e.includes("rc2");this.setConfig(Rn(i?"dji_fpv_rc2":"dji_fpv_rc3",this.config.stickMode))}else this.setConfig(Rn("standard_gamepad",this.config.stickMode))}loadConfig(){try{const t=localStorage.getItem(Cs);if(t){const e=JSON.parse(t),n=Rn("dji_fpv_rc3");return{...n,...e,acroRates:{...n.acroRates,...e.acroRates??{}},axes:{...n.axes,...e.axes??{}},buttons:{...n.buttons,...e.buttons??{}}}}}catch{}return Rn("dji_fpv_rc3")}saveConfig(){try{localStorage.setItem(Cs,JSON.stringify(this.config))}catch{}}getConfig(){return this.config}setConfig(t){this.config=t,this.saveConfig();for(const e of this.onConfigChangedCallbacks)e(this.config)}onConfigChanged(t){return this.onConfigChangedCallbacks.push(t),()=>{this.onConfigChangedCallbacks=this.onConfigChangedCallbacks.filter(e=>e!==t)}}applyPreset(t){this.setConfig(Rn(t,this.config.stickMode))}setStickMode(t){this.setConfig(sg(this.config,t))}getGamepadSnapshot(){const t=navigator.getGamepads?navigator.getGamepads():[];let e=null;if(this.activeGamepadIndex!==null&&t[this.activeGamepadIndex]&&(e=t[this.activeGamepadIndex]),!e){for(const s of t)if(s&&s.connected){const o=s.id.toLowerCase();if(o.includes("dji")||o.includes("2ca3")){e=s;break}e||(e=s)}e&&(this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e))}if(!e)return{connected:!1,id:"No Controller Detected (Keyboard Active)",mapping:"",index:-1,isDJI:!1,axes:[],buttons:[]};const n=e.id.toLowerCase(),i=n.includes("dji")||n.includes("2ca3");return{connected:!0,id:e.id,mapping:e.mapping||"raw-hid",index:e.index,isDJI:i,axes:Array.from(e.axes),buttons:e.buttons.map(s=>({pressed:s.pressed,value:s.value}))}}resetSticksKeepButtons(){const t=this.getGamepadSnapshot(),e=this.config.preset!=="custom"?this.config.preset:t.connected&&t.mapping==="standard"?"dji_fpv_rc3_std":t.connected&&t.id.toLowerCase().includes("rc 2")?"dji_fpv_rc2":"dji_fpv_rc3",n=Rn(e,this.config.stickMode);this.setConfig({...this.config,preset:e,axes:n.axes,throttleSelfCentering:n.throttleSelfCentering})}factoryResetAll(){try{localStorage.removeItem(Cs)}catch{}const t=this.getGamepadSnapshot(),e=t.id.toLowerCase(),n=t.connected&&t.mapping==="standard"?"dji_fpv_rc3_std":t.connected&&(e.includes("controller 2")||e.includes("rc 2")||e.includes("rc2"))?"dji_fpv_rc2":"dji_fpv_rc3";this.setConfig(Rn(n,"mode2"))}captureCenters(){const t=this.getGamepadSnapshot();if(!t.connected)return!1;const e={...this.config,axes:{...this.config.axes}},n=["throttle","yaw","pitch","roll","gimbal"];for(const i of n){const s=e.axes[i];if(s.axisIndex>=0&&s.axisIndex<t.axes.length){const o=t.axes[s.axisIndex];i==="throttle"&&!e.throttleSelfCentering?e.axes[i]={...s,center:(s.min+s.max)*.5}:Math.abs(o)<.45&&(e.axes[i]={...s,center:o})}}return this.setConfig(e),!0}startMinMaxRecording(){const t=this.getGamepadSnapshot();return t.connected?(this.recordingMinMax=!0,this.recordedMin=t.axes.map(e=>e),this.recordedMax=t.axes.map(e=>e),!0):!1}isRecordingMinMax(){return this.recordingMinMax}getRecordedBounds(){return{min:this.recordedMin,max:this.recordedMax}}stopAndApplyMinMaxRecording(){if(!this.recordingMinMax)return!1;this.recordingMinMax=!1;const t={...this.config,axes:{...this.config.axes}},e=["throttle","yaw","pitch","roll","gimbal","modeSwitch"];for(const n of e){const i=t.axes[n],s=i.axisIndex;if(s>=0&&s<this.recordedMin.length){const o=this.recordedMin[s],a=this.recordedMax[s];if(a-o>.35){const l=n==="throttle"&&!t.throttleSelfCentering?(o+a)*.5:Math.max(o,Math.min(a,i.center));t.axes[n]={...i,min:o,max:a,center:l}}}}return this.setConfig(t),!0}getWebHIDStatus(){return{...this.hidStatus}}async connectWebHID(){if(!("hid"in navigator)||!navigator.hid)return this.getWebHIDStatus();try{let t=await navigator.hid.requestDevice({filters:[{vendorId:11427}]});if(t.length||(t=await navigator.hid.requestDevice({filters:[]})),!t.length)return this.getWebHIDStatus();const e=t[0];e.opened||await e.open(),this.hidDevice=e,this.hidReportsById.clear(),this.hidStatus={supported:!0,connected:!0,deviceName:e.productName||"USB HID Device",vendorId:e.vendorId,productId:e.productId,lastReportId:0,lastReportBytes:[],lastReportHex:"Waiting for packets...",reportCount:0},e.addEventListener("inputreport",n=>{const i=Array.from(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength));this.hidReportsById.set(n.reportId,i);const s=i.slice(0,24).map(o=>o.toString(16).padStart(2,"0")).join(" ");this.hidStatus.lastReportId=n.reportId,this.hidStatus.lastReportBytes=i,this.hidStatus.lastReportHex=`ID 0x${n.reportId.toString(16).padStart(2,"0")}: ${s}`,this.hidStatus.reportCount+=1})}catch(t){console.warn("WebHID connection cancelled or failed:",t)}return this.getWebHIDStatus()}disconnectWebHID(){this.hidDevice&&this.hidDevice.opened&&this.hidDevice.close(),this.hidDevice=null,this.hidReportsById.clear(),this.hidStatus.connected=!1}getWebHIDReportsSnapshot(){const t=new Map;for(const[e,n]of this.hidReportsById.entries())t.set(e,[...n]);return t}isTriggerActive(t,e){if(t.type==="none")return!1;if(t.type==="gamepad_button"){if(!e.connected||t.index<0||t.index>=e.buttons.length)return!1;const n=e.buttons[t.index];return n.pressed||n.value>.5}if(t.type==="gamepad_button_neither"){if(!e.connected)return!1;const n=e.buttons[t.indexA],i=e.buttons[t.indexB],s=n?n.pressed||n.value>.5:!1,o=i?i.pressed||i.value>.5:!1;return!s&&!o}if(t.type==="gamepad_axis")return!e.connected||t.index<0||t.index>=e.axes.length?!1:Math.abs(e.axes[t.index]-t.targetValue)<.35;if(t.type==="hid_bit"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.bitMask)!==0===t.expectedSet}if(t.type==="hid_masked_val"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.mask)===t.value}return!1}resetKeyboardThrottle(){this.keyboardAcroThrottle=0}poll(t,e){const n=this.getGamepadSnapshot();if(this.recordingMinMax&&n.connected)for(let x=0;x<n.axes.length;x++)this.recordedMin[x]===void 0?(this.recordedMin[x]=n.axes[x],this.recordedMax[x]=n.axes[x]):(this.recordedMin[x]=Math.min(this.recordedMin[x],n.axes[x]),this.recordedMax[x]=Math.max(this.recordedMax[x],n.axes[x]));const i={reset:this.keyJustPressed.has("KeyR"),rth:this.keyJustPressed.has("KeyH"),rthShortTap:!1,cameraToggle:this.keyJustPressed.has("KeyC"),gimbalSnap:this.keyJustPressed.has("KeyX"),cycleNdFilter:this.keyJustPressed.has("KeyN"),armToggle:this.keyJustPressed.has("Enter"),pause:this.keyJustPressed.has("KeyP"),turtleFlip:this.keyJustPressed.has("KeyT"),quickFlip:this.keyJustPressed.has("KeyF")?"frontflip":this.keyJustPressed.has("KeyG")?"backflip":this.keyJustPressed.has("KeyV")?"roll_right":this.keyJustPressed.has("KeyB")?"drift_180":null,modeSelect:null,brakePressed:this.keysPressed.has("Space")};if(this.keyJustPressed.has("Digit1")?i.modeSelect="cine":this.keyJustPressed.has("Digit2")?i.modeSelect="normal":this.keyJustPressed.has("Digit3")?i.modeSelect="sport":this.keyJustPressed.has("Digit4")&&(i.modeSelect="acro"),this.keyJustPressed.clear(),n.connected||this.hidStatus.connected){const x=_=>{const R=this.isTriggerActive(this.config.buttons[_],n),A=this.prevTriggerStates[_]??!1;return this.prevTriggerStates[_]=R,R&&!A};if(x("reset")&&(i.reset=!0),x("cameraToggle")&&(i.cameraToggle=!0),x("gimbalSnap")&&(i.gimbalSnap=!0),x("pause")&&(i.pause=!0),x("quickFlip")&&(i.quickFlip="frontflip"),x("drift180")&&(i.quickFlip="drift_180"),x("turtleFlip")&&(i.turtleFlip=!0),x("modeNormal")&&(i.modeSelect="normal"),x("modeSport")&&(i.modeSelect="sport"),x("modeAcro")&&(i.modeSelect="acro"),this.config.buttons.modeSport.type==="none"&&this.config.buttons.modeNormal.type!=="none"&&this.config.buttons.modeAcro.type!=="none"){const _=this.isTriggerActive(this.config.buttons.modeNormal,n),R=this.isTriggerActive(this.config.buttons.modeAcro,n),A=!_&&!R,C=this.prevTriggerStates.modeSport??!1;this.prevTriggerStates.modeSport=A,A&&!C&&(i.modeSelect="sport")}this.isTriggerActive(this.config.buttons.rth,n)?(this.rthHoldSec+=t,i.brakePressed=!0,this.rthHoldSec>=.55&&!this.rthHoldTriggered&&(i.rth=!0,this.rthHoldTriggered=!0)):(this.rthHoldSec>.03&&!this.rthHoldTriggered&&(i.rthShortTap=!0,e==="acro"&&(i.modeSelect="normal")),this.rthHoldSec=0,this.rthHoldTriggered=!1)}const s=(this.keysPressed.has("KeyW")?1:0)-(this.keysPressed.has("KeyS")?1:0),o=(this.keysPressed.has("KeyD")?1:0)-(this.keysPressed.has("KeyA")?1:0),a=(this.keysPressed.has("ArrowUp")||this.keysPressed.has("KeyI")?1:0)-(this.keysPressed.has("ArrowDown")||this.keysPressed.has("KeyK")?1:0),l=(this.keysPressed.has("ArrowRight")||this.keysPressed.has("KeyL")?1:0)-(this.keysPressed.has("ArrowLeft")||this.keysPressed.has("KeyJ")?1:0),c=(this.isTriggerActive(this.config.buttons.gimbalUp,n)?1:0)-(this.isTriggerActive(this.config.buttons.gimbalDown,n)?1:0),h=(this.keysPressed.has("KeyE")?1:0)-(this.keysPressed.has("KeyQ")?1:0),d=s!==0||o!==0||a!==0||l!==0;if(n.connected&&!d){const x=this.config,S=mt=>{const Pt=x.axes[mt];return Pt.axisIndex<0||Pt.axisIndex>=n.axes.length?null:Bs(n.axes[Pt.axisIndex],Pt)},_=S("throttle")??(x.throttleSelfCentering?0:-1),R=S("yaw")??0,A=S("pitch")??0,C=S("roll")??0,L=S("gimbal"),w=S("modeSwitch"),M=e==="acro"?x.acroRates.expo:x.stabilizedExpo,D=jn(R,x.deadzone,M),z=jn(A,x.deadzone,M),B=jn(C,x.deadzone,M);let V,Y;if(e==="acro"){V=_;const mt=Math.max(0,Math.min(1,(_+1)*.5));Y=Ql(mt,x.throttleMid,x.throttleExpo)}else if(x.throttleSelfCentering){const mt=e==="cine"?.45:e==="normal"?.3:.2;V=jn(_,x.deadzone,mt),Y=Math.max(0,Math.min(1,(V+1)*.5))}else V=jn(_,Math.max(x.deadzone,.06),.25),Y=Math.max(0,Math.min(1,(V+1)*.5));let W=null;w!==null&&(w<-.35?W="normal":w>.35?W="acro":W="sport",this.prevModeSwitchZone!==null&&W!==this.prevModeSwitchZone&&(i.modeSelect=W),this.prevModeSwitchZone=W);const{leftStickX:K,leftStickY:N,rightStickX:tt,rightStickY:rt}=rl(x.stickMode,V,R,A,C);return{input:{throttleRaw:V,throttle01:Y,yaw:D,pitch:z,roll:B,gimbalDelta:h!==0?h:c,gimbalAbsolute:L,leftStickX:K,leftStickY:N,rightStickX:tt,rightStickY:rt,modeSwitchMode:W,source:"gamepad"},actions:i,gamepad:n}}e==="acro"?i.brakePressed?this.keyboardAcroThrottle=0:this.keyboardAcroThrottle=Math.max(0,Math.min(1,this.keyboardAcroThrottle+s*t*.65)):this.keyboardAcroThrottle=.35;const u=e==="acro"?this.keyboardAcroThrottle*2-1:s,p=e==="acro"?this.keyboardAcroThrottle:Math.max(0,Math.min(1,(s+1)*.5)),{leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:f}=rl(this.config.stickMode,u,o,a,l);return{input:{throttleRaw:u,throttle01:p,yaw:o,pitch:a,roll:l,gimbalDelta:h,gimbalAbsolute:null,leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:f,modeSwitchMode:null,source:"keyboard"},actions:i,gamepad:n}}}function rl(r,t,e,n,i){return r==="mode1"?{leftStickX:e,leftStickY:n,rightStickX:i,rightStickY:t}:r==="mode3"?{leftStickX:i,leftStickY:n,rightStickX:e,rightStickY:t}:{leftStickX:e,leftStickY:t,rightStickX:i,rightStickY:n}}const $i={avata:{id:"avata",name:"DJI Avata (1st Gen)",shortName:"Avata",summary:"N: 8 m/s · S: 14 m/s · M: 27 m/s (60 mph) · 410g",weightGrams:410,batteryLabel:"4S LI-ION BATTERY",batteryFullVolts:17,batteryEmptyVolts:13.2,batteryInternalResistance:.032,windSensitivity:.94,acroMaxTwr:3.15,acroMaxSpeedMs:27,acroDragLinear:.34,acroDragQuad:.025,motorTauSec:.044,stabilized:{cine:{maxTiltRad:q.degToRad(14),maxHorizSpeed:5,maxClimbSpeed:3,maxDescentSpeed:3,verticalResponsiveness:2.5,maxVerticalAccel:4,maxYawRateRad:q.degToRad(50),horizResponsiveness:2.9,brakeDamping:5.6,attitudeGain:7.8},normal:{maxTiltRad:q.degToRad(24),maxHorizSpeed:8,maxClimbSpeed:6,maxDescentSpeed:6,verticalResponsiveness:3.4,maxVerticalAccel:7.2,maxYawRateRad:q.degToRad(100),horizResponsiveness:4.6,brakeDamping:4.8,attitudeGain:10},sport:{maxTiltRad:q.degToRad(36),maxHorizSpeed:14,maxClimbSpeed:6,maxDescentSpeed:6,verticalResponsiveness:4.4,maxVerticalAccel:10.5,maxYawRateRad:q.degToRad(160),horizResponsiveness:6,brakeDamping:3.3,attitudeGain:12.2}}},avata2:{id:"avata2",name:"DJI Avata 2",shortName:"Avata 2",summary:"N: 8 m/s · S: 16 m/s · M: 27 m/s (60 mph) · 377g",weightGrams:377,batteryLabel:"4S LI-ION BATTERY",batteryFullVolts:17,batteryEmptyVolts:13.2,batteryInternalResistance:.028,windSensitivity:1,acroMaxTwr:3.3,acroMaxSpeedMs:27,acroDragLinear:.3,acroDragQuad:.022,motorTauSec:.04,stabilized:{cine:{maxTiltRad:q.degToRad(14),maxHorizSpeed:5,maxClimbSpeed:3,maxDescentSpeed:3,verticalResponsiveness:2.6,maxVerticalAccel:4.2,maxYawRateRad:q.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:8},normal:{maxTiltRad:q.degToRad(24),maxHorizSpeed:8,maxClimbSpeed:6,maxDescentSpeed:6,verticalResponsiveness:3.5,maxVerticalAccel:7.5,maxYawRateRad:q.degToRad(105),horizResponsiveness:4.8,brakeDamping:5,attitudeGain:10.5},sport:{maxTiltRad:q.degToRad(38),maxHorizSpeed:16,maxClimbSpeed:9,maxDescentSpeed:9,verticalResponsiveness:4.8,maxVerticalAccel:12.5,maxYawRateRad:q.degToRad(170),horizResponsiveness:6.4,brakeDamping:3.2,attitudeGain:13}}},neo:{id:"neo",name:"DJI Neo",shortName:"DJI Neo",summary:"N: 6 m/s · S: 8 m/s · M: 16 m/s (36 mph) · 135g",weightGrams:135,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.6,batteryEmptyVolts:6.8,batteryInternalResistance:.022,windSensitivity:1.55,acroMaxTwr:2.5,acroMaxSpeedMs:16,acroDragLinear:.42,acroDragQuad:.038,motorTauSec:.032,stabilized:{cine:{maxTiltRad:q.degToRad(12),maxHorizSpeed:3.5,maxClimbSpeed:2,maxDescentSpeed:2,verticalResponsiveness:2.4,maxVerticalAccel:3.5,maxYawRateRad:q.degToRad(45),horizResponsiveness:3.2,brakeDamping:6,attitudeGain:8.5},normal:{maxTiltRad:q.degToRad(20),maxHorizSpeed:6,maxClimbSpeed:2,maxDescentSpeed:2,verticalResponsiveness:3.2,maxVerticalAccel:5.5,maxYawRateRad:q.degToRad(95),horizResponsiveness:4.5,brakeDamping:5.5,attitudeGain:10.5},sport:{maxTiltRad:q.degToRad(28),maxHorizSpeed:8,maxClimbSpeed:3,maxDescentSpeed:2,verticalResponsiveness:4.2,maxVerticalAccel:8,maxYawRateRad:q.degToRad(145),horizResponsiveness:5.8,brakeDamping:4.2,attitudeGain:12}}},mini4pro:{id:"mini4pro",name:"DJI Mini 4 Pro",shortName:"Mini 4 Pro",summary:"C: 6 m/s · N: 12 m/s · S: 16 m/s (36 mph) · 249g",weightGrams:249,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.5,batteryEmptyVolts:6.6,batteryInternalResistance:.024,windSensitivity:1.15,acroMaxTwr:2.8,acroMaxSpeedMs:20,acroDragLinear:.34,acroDragQuad:.028,motorTauSec:.044,stabilized:{cine:{maxTiltRad:q.degToRad(15),maxHorizSpeed:6,maxClimbSpeed:3,maxDescentSpeed:3,verticalResponsiveness:2.5,maxVerticalAccel:4,maxYawRateRad:q.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:7.5},normal:{maxTiltRad:q.degToRad(30),maxHorizSpeed:12,maxClimbSpeed:5,maxDescentSpeed:5,verticalResponsiveness:3.3,maxVerticalAccel:7,maxYawRateRad:q.degToRad(110),horizResponsiveness:4.6,brakeDamping:4.8,attitudeGain:9.5},sport:{maxTiltRad:q.degToRad(35),maxHorizSpeed:16,maxClimbSpeed:5,maxDescentSpeed:5,verticalResponsiveness:4.4,maxVerticalAccel:10,maxYawRateRad:q.degToRad(150),horizResponsiveness:6,brakeDamping:3.5,attitudeGain:11.5}}},fpv5:{id:"fpv5",name:'DJI FPV / 5" O4 Freestyle',shortName:'DJI FPV / 5"',summary:"N: 15 m/s · S: 27 m/s · M: 39 m/s (87 mph) · 795g",weightGrams:795,batteryLabel:"6S LIPO BATTERY",batteryFullVolts:25.2,batteryEmptyVolts:21,batteryInternalResistance:.032,windSensitivity:.85,acroMaxTwr:5.2,acroMaxSpeedMs:39,acroDragLinear:.22,acroDragQuad:.014,motorTauSec:.034,stabilized:{cine:{maxTiltRad:q.degToRad(16),maxHorizSpeed:6.5,maxClimbSpeed:3.5,maxDescentSpeed:3,verticalResponsiveness:2.8,maxVerticalAccel:5,maxYawRateRad:q.degToRad(55),horizResponsiveness:3.4,brakeDamping:5.4,attitudeGain:8},normal:{maxTiltRad:q.degToRad(30),maxHorizSpeed:15,maxClimbSpeed:8,maxDescentSpeed:5,verticalResponsiveness:4,maxVerticalAccel:10.5,maxYawRateRad:q.degToRad(115),horizResponsiveness:5.2,brakeDamping:4.5,attitudeGain:10.5},sport:{maxTiltRad:q.degToRad(48),maxHorizSpeed:27,maxClimbSpeed:15,maxDescentSpeed:10,verticalResponsiveness:5.4,maxVerticalAccel:17,maxYawRateRad:q.degToRad(185),horizResponsiveness:7.2,brakeDamping:2.6,attitudeGain:14}}}},Ne=9.81,Rs=.26,on=.12,Ps=1/240;class og{constructor(t=new y(0,0,0),e="avata2"){T(this,"state");T(this,"propwashIntensity",0);T(this,"armHoldProgress",0);T(this,"disarmHoldSec",0);T(this,"postArmLockout",!1);T(this,"postArmTimerSec",0);T(this,"profile",$i.avata2);T(this,"accumulator",0);T(this,"simTime",0);T(this,"wasGrounded",!0);T(this,"targetYawRad",0);T(this,"activeTrick",null);T(this,"tmpUp",new y);T(this,"tmpForward",new y);T(this,"tmpRight",new y);T(this,"tmpAccel",new y);T(this,"tmpRelVel",new y);T(this,"tmpDeltaQ",new We);T(this,"tmpAxis",new y);T(this,"tmpTargetQ",new We);T(this,"tmpEuler",new de(0,0,0,"YXZ"));this.profile=$i[e],this.state=this.createInitialState(t)}setProfile(t){this.profile=$i[t],this.state.batteryVoltage=this.profile.batteryEmptyVolts+(this.profile.batteryFullVolts-this.profile.batteryEmptyVolts)*Math.pow(this.state.batteryPercent/100,.82)}getProfile(){return this.profile}createInitialState(t,e=!1){return{position:new y(t.x,t.y+on,t.z),velocity:new y,quaternion:new We,angularVelocity:new y,motorRpms:e?[.12,.12,.12,.12]:[0,0,0,0],gimbalPitchDeg:0,batteryPercent:100,batteryVoltage:this.profile.batteryFullVolts,batteryTempC:22,batteryHealthLabel:"OPTIMAL",estimatedRemainingSec:960,currentAmps:e?2.4:.6,flightTimeSec:0,armed:e,crashed:!1,crashReason:"",grounded:!0,rthActive:!1,rthPhase:"idle",flightMode:"normal",homePosition:t.clone(),windVector:new y}}reset(t,e=!0,n=!1){const i=this.state.flightMode,s=t?t.clone():this.state.homePosition.clone();this.state=this.createInitialState(s,n),e&&(this.state.flightMode=i),this.accumulator=0,this.armHoldProgress=0,this.disarmHoldSec=0,this.postArmLockout=!1,this.postArmTimerSec=0,this.wasGrounded=!0,this.targetYawRad=0,this.activeTrick=null}armMotors(){return this.state.crashed||this.state.armed?!1:(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,!0)}disarmMotors(){return!this.state.armed||!this.state.grounded?!1:(this.state.armed=!1,this.state.motorRpms=[0,0,0,0],this.armHoldProgress=0,this.disarmHoldSec=0,!0)}forceCrash(t){this.state.crashed||(this.state.crashed=!0,this.state.crashReason=t,this.state.rthActive=!1,this.state.rthPhase="idle",this.state.motorRpms=[0,0,0,0],this.state.velocity.multiplyScalar(.35),this.state.angularVelocity.set(4,3,-5))}teleportToPose(t,e,n){const i=this.state;i.position.copy(t),i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),this.targetYawRad=e,i.quaternion.setFromEuler(new de(0,e,0,"YXZ")),i.gimbalPitchDeg=n,i.crashed=!1,i.crashReason="",i.grounded=t.y<=on+.05,i.armed=!i.grounded,i.armed||(i.motorRpms=[0,0,0,0]),i.rthActive=!1,i.rthPhase="idle",i.batteryPercent=100,this.activeTrick=null,this.armHoldProgress=0,this.disarmHoldSec=0,this.postArmLockout=!1,this.postArmTimerSec=0,this.wasGrounded=i.grounded}isPerformingTrick(){return this.activeTrick!==null}triggerQuickTrick(t){const e=this.state,n=t==="drift_180"?.65:1.8;if(e.crashed||e.grounded||e.position.y<n||this.activeTrick)return!1;if(e.rthActive=!1,e.rthPhase="idle",t==="drift_180"){if(Math.hypot(e.velocity.x,e.velocity.z)<5.5){const a=new y(0,0,-1).applyQuaternion(e.quaternion);a.y=0,a.lengthSq()>.001&&(a.normalize(),e.velocity.x=a.x*7.5,e.velocity.z=a.z*7.5)}return this.activeTrick={type:t,elapsed:0,duration:.66,startQuat:e.quaternion.clone(),axis:new y(0,1,0),direction:1},!0}e.velocity.y=Math.max(e.velocity.y+3.6,4.2);const i=t==="frontflip"||t==="backflip"?new y(1,0,0):new y(0,0,1),s=t==="frontflip"||t==="roll_right"?-1:1;return this.activeTrick={type:t,elapsed:0,duration:.56,startQuat:e.quaternion.clone(),axis:i,direction:s},!0}turtleFlip(){const t=this.state;return t.crashed?(t.crashed=!1,t.crashReason="",this.tmpEuler.setFromQuaternion(t.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t.quaternion.setFromEuler(new de(0,this.targetYawRad,0,"YXZ")),t.angularVelocity.set(0,0,0),t.velocity.set(0,2.2,0),t.position.y=Math.max(t.position.y+.25,on+.25),t.grounded=!1,this.activeTrick=null,!0):!1}setFlightMode(t,e=20){this.state.flightMode!==t&&(this.state.flightMode=t,this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t==="acro"?(this.state.rthActive=!1,this.state.rthPhase="idle",this.state.gimbalPitchDeg=e):this.state.gimbalPitchDeg>20&&(this.state.gimbalPitchDeg=0))}snapGimbalAngle(){const t=this.state.gimbalPitchDeg;let e=0;return t>-20&&t<=10?e=-45:t<=-20&&t>-70?e=-90:t<=-70?e=20:e=0,this.state.gimbalPitchDeg=e,e}aimGimbalAndYawAt(t,e){const n=this.state;if(n.crashed||n.flightMode==="acro")return;const i=t.x-n.position.x,s=t.y-n.position.y,o=t.z-n.position.z,a=Math.hypot(i,o);if(a<.5)return;const l=Math.atan2(-i,-o),c=Math.atan2(Math.sin(l-this.targetYawRad),Math.cos(l-this.targetYawRad));this.targetYawRad+=c*Math.min(1,e*4.5);const h=q.clamp(q.radToDeg(Math.atan2(s,a)),-85,20);n.gimbalPitchDeg=q.lerp(n.gimbalPitchDeg,h,Math.min(1,e*6))}toggleRTH(){return this.state.crashed?!1:this.state.rthActive?(this.state.rthActive=!1,this.state.rthPhase="idle",!1):this.state.grounded&&this.state.position.distanceTo(this.state.homePosition)<2?!1:(this.state.rthActive=!0,this.state.rthPhase="ascending",this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,!0)}step(t,e,n,i,s,o=!1){const a=Math.min(t,.05);this.accumulator+=a;let l=!1,c=!1,h=!1,d=!1,u=0;if(this.updateGimbal(a,e),!this.state.crashed){if(!n.requireCscArm&&!this.state.armed)this.state.armed=!0,h=!0;else if(!this.state.armed&&this.state.grounded){const p=e.leftStickY<-.6&&e.leftStickX>.55&&e.rightStickY<-.6&&e.rightStickX<-.55,g=e.leftStickY<-.6&&e.leftStickX<-.55&&e.rightStickY<-.6&&e.rightStickX>.55,v=e.leftStickY<-.75&&e.rightStickY<-.75;p||g||v?(this.armHoldProgress=Math.min(1,this.armHoldProgress+a/.65),this.armHoldProgress>=1&&(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,this.postArmLockout=!0,this.postArmTimerSec=.35,h=!0)):this.armHoldProgress=Math.max(0,this.armHoldProgress-a*2.5)}else this.state.armed&&this.state.grounded&&n.requireCscArm?e.throttleRaw<-.78&&Math.abs(e.pitch)<.2&&Math.abs(e.roll)<.2?(this.disarmHoldSec+=a,this.disarmHoldSec>=1.6&&(this.state.armed=!1,this.disarmHoldSec=0,this.postArmLockout=!1,d=!0)):this.disarmHoldSec=0:this.disarmHoldSec=0;if(this.postArmLockout){this.postArmTimerSec=Math.max(0,this.postArmTimerSec-a);const p=Math.abs(e.pitch)<.25&&Math.abs(e.roll)<.25;(!this.state.grounded||this.postArmTimerSec<=0&&p)&&(this.postArmLockout=!1)}}for(;this.accumulator>=Ps;){const p=this.fixedSubStep(Ps,e,n,i,s,o);p.justCrashed&&(l=!0),p.justLanded&&(c=!0,u=p.landingVerticalSpeed),this.accumulator-=Ps,this.simTime+=Ps}return{justCrashed:l,justLanded:c,justArmed:h,justDisarmed:d,landingVerticalSpeed:u}}updateGimbal(t,e){const n=e.gimbalDelta!==0?e.gimbalDelta:e.gimbalAbsolute!==null&&Math.abs(e.gimbalAbsolute)>.06?e.gimbalAbsolute:0;if(n!==0){const i=this.state.flightMode==="acro"?45:25;this.state.gimbalPitchDeg=q.clamp(this.state.gimbalPitchDeg+n*68*t,-90,i)}}computeWind(t){if(t.windSpeed<=.01){this.state.windVector.set(0,0,0);return}const e=q.degToRad(t.windDirectionDeg),n=-Math.sin(e),i=Math.cos(e);let s=1,o=0,a=0;if(t.windGusts){const c=this.simTime;s=1+.24*Math.sin(c*.73)+.15*Math.sin(c*1.91+1.2)+.09*Math.cos(c*3.4),o=.18*Math.sin(c*1.13+.7)*t.windSpeed,a=.08*Math.sin(c*2.3+2.1)*t.windSpeed}const l=Math.max(0,t.windSpeed*s);this.state.windVector.set(n*l+-i*o,a,i*l+n*o)}fixedSubStep(t,e,n,i,s,o){const a=this.state;if(this.computeWind(n),!a.grounded&&!a.crashed&&(a.flightTimeSec+=t),a.rthActive&&(Math.abs(e.pitch)>.35||Math.abs(e.roll)>.35||Math.abs(e.yaw)>.45)&&(a.rthActive=!1,a.rthPhase="idle"),!a.armed&&!a.crashed){const C=1-Math.exp(-t/.14);for(let L=0;L<4;L++)a.motorRpms[L]=q.lerp(a.motorRpms[L],0,C),a.motorRpms[L]<.005&&(a.motorRpms[L]=0);return a.currentAmps=.6,a.velocity.multiplyScalar(.8),a.angularVelocity.set(0,0,0),this.propwashIntensity=0,{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0}}if(a.crashed)return a.motorRpms=[0,0,0,0],a.currentAmps=.8,this.tmpAccel.set(0,-Ne,0),a.velocity.addScaledVector(this.tmpAccel,t),a.velocity.multiplyScalar(1-.5*t),a.angularVelocity.multiplyScalar(1-2.5*t),this.integratePose(t),this.resolveCollisions(s,!0),{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0};const l=n.batterySimulation&&a.batteryPercent<=.1?.25:n.batterySimulation&&a.batteryPercent<5?.65+.07*a.batteryPercent:1;let c=.15;this.activeTrick?c=this.stepQuickTrick(t):a.rthActive?c=this.stepRTH(t,l):a.flightMode==="acro"?c=this.stepAcro(t,e,i,l):c=this.stepStabilized(t,e,this.profile.stabilized[a.flightMode],o,l);const h=a.grounded&&c<.14?.14:q.clamp(c,.12,1),d=a.angularVelocity.x*.032,u=a.angularVelocity.z*.032,p=a.angularVelocity.y*.028,g=this.propwashIntensity*.08*Math.sin(this.simTime*48),v=1-Math.exp(-t/this.profile.motorTauSec),m=[q.clamp(h+d+u-p+g,.08,1),q.clamp(h+d-u+p-g,.08,1),q.clamp(h-d+u+p-g,.08,1),q.clamp(h-d-u-p+g,.08,1)];for(let C=0;C<4;C++)a.motorRpms[C]=q.lerp(a.motorRpms[C],m[C],v);const f=Math.hypot(a.velocity.x-a.windVector.x,a.velocity.z-a.windVector.z),x=Math.max(0,-a.velocity.y-2.4),S=a.grounded||a.crashed?0:q.clamp(x/5*(1-Math.min(1,f/4.2)),0,1);if(this.propwashIntensity=q.lerp(this.propwashIntensity,S,Math.min(1,t*8)),this.propwashIntensity>.05&&!a.grounded){const C=this.simTime;a.velocity.x+=Math.sin(C*23)*this.propwashIntensity*.8*t,a.velocity.z+=Math.cos(C*19)*this.propwashIntensity*.8*t,a.flightMode==="acro"&&(a.angularVelocity.x+=Math.sin(C*31)*this.propwashIntensity*1.4*t,a.angularVelocity.z+=Math.cos(C*27)*this.propwashIntensity*1.4*t)}this.updateBattery(t,n),this.integratePose(t);const _=a.velocity.y,R=this.resolveCollisions(s,!1),A=!this.wasGrounded&&a.grounded&&!a.crashed;return this.wasGrounded=a.grounded,{justCrashed:R.crashedNow,justLanded:A,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:Math.abs(_)}}stepAcro(t,e,n,i){const s=this.state,o=this.postArmLockout?0:q.clamp(e.throttle01,0,1),a=q.clamp(.84+.16*(s.batteryVoltage/this.profile.batteryFullVolts),.78,1.02),l=.06+this.profile.acroMaxTwr*(.38*o+.62*o*o),c=Ne*l*i*a;if(this.postArmLockout||s.grounded&&c<=Ne*1.03)return s.angularVelocity.multiplyScalar(1-Math.min(1,t*20)),this.tmpEuler.setFromQuaternion(s.quaternion,"YXZ"),this.tmpTargetQ.setFromEuler(new de(0,this.tmpEuler.y,0,"YXZ")),s.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*14)),s.velocity.x*=1-Math.min(1,t*12),s.velocity.z*=1-Math.min(1,t*12),s.velocity.y=Math.min(0,s.velocity.y),Math.max(.14,o*.65);const h=s.grounded?.25:1,d=-e.pitch*q.degToRad(n.pitchMaxDegPerSec)*h,u=-e.yaw*q.degToRad(n.yawMaxDegPerSec)*h,p=-e.roll*q.degToRad(n.rollMaxDegPerSec)*h,g=1-Math.exp(-t/.042);s.angularVelocity.x=q.lerp(s.angularVelocity.x,d,g),s.angularVelocity.y=q.lerp(s.angularVelocity.y,u,g),s.angularVelocity.z=q.lerp(s.angularVelocity.z,p,g),this.tmpUp.set(0,1,0).applyQuaternion(s.quaternion),this.tmpRelVel.copy(s.velocity).addScaledVector(s.windVector,-this.profile.windSensitivity);const v=this.tmpRelVel.length(),m=this.profile.acroDragLinear+this.profile.acroDragQuad*v;if(this.tmpAccel.copy(this.tmpUp).multiplyScalar(c).addScaledVector(this.tmpRelVel,-m),this.tmpAccel.y-=Ne,s.position.y<1.5&&this.tmpUp.y>.5&&o>.12){const S=(1-s.position.y/1.5)*.15*Ne;this.tmpAccel.y+=S}const f=Math.hypot(this.tmpRelVel.x,this.tmpRelVel.z);f>2&&this.tmpUp.y>.3&&(this.tmpAccel.y+=Math.min(.85,(f-2)*.06)*o),s.velocity.addScaledVector(this.tmpAccel,t);const x=Math.hypot(s.velocity.x,s.velocity.z);if(x>this.profile.acroMaxSpeedMs){const _=q.lerp(x,this.profile.acroMaxSpeedMs,Math.min(1,t*4))/x;s.velocity.x*=_,s.velocity.z*=_}return s.grounded&&s.velocity.y>.15&&(s.grounded=!1),Math.max(.14,o)}stepQuickTrick(t){const e=this.state,n=this.activeTrick;if(!n)return .35;n.elapsed+=t;const i=Math.min(1,n.elapsed/n.duration),s=i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;if(n.type==="drift_180"){const h=n.direction*Math.PI*s,d=Math.sin(i*Math.PI)*q.degToRad(26)*n.direction,u=new de().setFromQuaternion(n.startQuat,"YXZ");return this.tmpEuler.set(u.x*(1-i),u.y+h,d,"YXZ"),e.quaternion.setFromEuler(this.tmpEuler),e.velocity.y*=1-Math.min(1,t*6),e.velocity.x*=1-.55*t,e.velocity.z*=1-.55*t,e.angularVelocity.set(0,Math.PI/n.duration*n.direction,0),i>=1&&(this.activeTrick=null,this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,e.angularVelocity.set(0,0,0)),.54}const o=n.direction*Math.PI*2*s;this.tmpDeltaQ.setFromAxisAngle(n.axis,o),e.quaternion.copy(n.startQuat).multiply(this.tmpDeltaQ).normalize();const l=(1-Math.sin(i*Math.PI)*.72)*Ne*1.15;e.velocity.y+=(l-Ne)*t,e.velocity.x*=1-.35*t,e.velocity.z*=1-.35*t;const c=Math.PI*2/n.duration;return e.angularVelocity.copy(n.axis).multiplyScalar(n.direction*c),i>=1&&(this.activeTrick=null,this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,e.angularVelocity.set(0,0,0)),i>.75?.72:.28}stepStabilized(t,e,n,i,s){const o=this.state;if(this.postArmLockout&&o.grounded)return o.velocity.multiplyScalar(1-Math.min(1,t*12)),o.angularVelocity.set(0,0,0),this.tmpTargetQ.setFromEuler(new de(0,this.targetYawRad,0,"YXZ")),o.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*12)),.14;const l=-(i?0:e.yaw)*n.maxYawRateRad;this.targetYawRad+=l*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const c=i?0:e.pitch,h=i?0:e.roll,d=(this.tmpForward.x*c+this.tmpRight.x*h)*n.maxHorizSpeed,u=(this.tmpForward.z*c+this.tmpRight.z*h)*n.maxHorizSpeed,p=i?0:e.throttleRaw;let g=0;if(Math.abs(p)>.04&&(g=p>0?p*n.maxClimbSpeed:p*n.maxDescentSpeed),o.grounded&&g<=.05)return o.velocity.x*=1-Math.min(1,t*12),o.velocity.z*=1-Math.min(1,t*12),o.velocity.y=Math.min(0,o.velocity.y),this.tmpTargetQ.setFromEuler(new de(0,this.targetYawRad,0,"YXZ")),o.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*10)),o.angularVelocity.set(0,l*.2,0),.13;o.grounded&&g>.15&&(o.grounded=!1);const m=Math.hypot(c,h)>.05?n.horizResponsiveness:n.brakeDamping;let f=(d-o.velocity.x)*m,x=(u-o.velocity.z)*m;const S=Ne*Math.tan(n.maxTiltRad)*s,_=Math.hypot(f,x);_>S&&(f=f/_*S,x=x/_*S);const R=this.profile.windSensitivity,A=(o.windVector.x-o.velocity.x)*.16*R,C=(o.windVector.z-o.velocity.z)*.16*R,L=f+A*.18,w=x+C*.18;let M=g;if(M<-.9&&o.position.y<1.25&&!o.grounded){const tt=q.clamp((o.position.y-on)/1.15,0,1),rt=q.lerp(.85,n.maxDescentSpeed,tt);M=Math.max(M,-rt)}let D=(M-o.velocity.y)*n.verticalResponsiveness+o.windVector.y*.25;s<.5&&(D=Math.min(D,-2.5)),D=q.clamp(D,-Math.min(Ne*.85,n.maxVerticalAccel),n.maxVerticalAccel*s),o.velocity.x+=L*t,o.velocity.y+=D*t,o.velocity.z+=w*t;const z=L-A,B=w-C,V=z*this.tmpForward.x+B*this.tmpForward.z,Y=z*this.tmpRight.x+B*this.tmpRight.z,W=q.clamp(-Math.atan2(V,Ne+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad),K=q.clamp(-Math.atan2(Y,Ne+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad);this.tmpEuler.set(W,this.targetYawRad,K,"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),o.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*n.attitudeGain)),o.angularVelocity.set((W-this.tmpEuler.x)*2,l,(K-this.tmpEuler.z)*2);const N=Math.hypot(z,Ne+D,B)/Ne;return q.clamp(.28+(N-.7)*.36,.15,.96)}stepRTH(t,e){const n=this.state,i=26,s=n.homePosition.x-n.position.x,o=n.homePosition.z-n.position.z,a=Math.hypot(s,o);let l=0,c=0,h=0;if(n.rthPhase==="ascending")n.position.y>=i-.8||a<3?n.rthPhase=a<1.2?"descending":"returning":c=5;else if(n.rthPhase==="returning")if(a<.75)n.rthPhase="descending";else{const m=Math.min(10,Math.max(1.5,a*.85));l=s/a*m,h=o/a*m;const f=Math.atan2(-s,-o),x=Math.atan2(Math.sin(f-this.targetYawRad),Math.cos(f-this.targetYawRad));this.targetYawRad+=q.clamp(x,-1.8*t,1.8*t)}else if(n.rthPhase==="descending"&&(l=s*1.4,h=o*1.4,c=n.position.y>3.5?-3:-1.4,n.grounded))return n.rthActive=!1,n.rthPhase="idle",.13;n.grounded&&c>.1&&(n.grounded=!1);const d=q.clamp((l-n.velocity.x)*3.5,-6,6),u=q.clamp((h-n.velocity.z)*3.5,-6,6),p=q.clamp((c-n.velocity.y)*4.5,-6,8*e);n.velocity.x+=d*t,n.velocity.y+=p*t,n.velocity.z+=u*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const g=d*this.tmpForward.x+u*this.tmpForward.z,v=d*this.tmpRight.x+u*this.tmpRight.z;return this.tmpEuler.set(q.clamp(-Math.atan2(g,Ne),-.35,.35),this.targetYawRad,q.clamp(-Math.atan2(v,Ne),-.35,.35),"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),n.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*8)),.42}integratePose(t){const e=this.state;e.position.addScaledVector(e.velocity,t);const n=460,i=Math.hypot(e.position.x,e.position.z);if(i>n){const s=n/i;e.position.x*=s,e.position.z*=s,e.velocity.x*=-.2,e.velocity.z*=-.2}if(e.position.y>260&&(e.position.y=260,e.velocity.y=Math.min(0,e.velocity.y)),!this.activeTrick&&(e.flightMode==="acro"||e.crashed)){const s=e.angularVelocity.length();s>1e-5&&(this.tmpAxis.copy(e.angularVelocity).divideScalar(s),this.tmpDeltaQ.setFromAxisAngle(this.tmpAxis,s*t),e.quaternion.multiply(this.tmpDeltaQ).normalize())}}updateBattery(t,e){const n=this.state,i=(n.motorRpms[0]+n.motorRpms[1]+n.motorRpms[2]+n.motorRpms[3])*.25,s=e.ambientTempC,o=Math.hypot(n.windVector.x,n.windVector.z),a=n.grounded?0:o*.85*this.profile.windSensitivity,l=Math.max(0,(12-n.batteryTempC)/17),c=Math.max(0,(n.batteryTempC-42)/18),h=this.profile.batteryInternalResistance*(1+l*.85+c*.15),d=n.armed?n.grounded?2.4:2.6+54*Math.pow(i,2.2)+a:.6;n.currentAmps=q.lerp(n.currentAmps,d,Math.min(1,t*8));const u=s+(n.armed?4:1)+n.currentAmps*.34,p=.045+Math.min(.12,n.velocity.length()*.005);n.batteryTempC=q.lerp(n.batteryTempC,u,Math.min(1,t*p));const g=1+l*.38+c*.14,v=n.currentAmps*g/1400*(100/60);e.batterySimulation&&!n.grounded&&n.armed&&(n.batteryPercent=Math.max(0,n.batteryPercent-v*t));const m=Math.max(.04,v);n.estimatedRemainingSec=Math.min(3600,n.batteryPercent/m),n.batteryPercent<20?n.batteryHealthLabel="LOW BATT":n.batteryTempC<8?n.batteryHealthLabel="COLD BATT":n.batteryTempC>46?n.batteryHealthLabel="HIGH TEMP":o>7.5&&!n.grounded?n.batteryHealthLabel="WIND LOAD":n.batteryHealthLabel="OPTIMAL";const f=this.profile.batteryFullVolts-this.profile.batteryEmptyVolts,x=this.profile.batteryEmptyVolts+f*Math.pow(n.batteryPercent/100,.82),S=n.currentAmps*h;n.batteryVoltage=Math.max(this.profile.batteryEmptyVolts*.84,x-S)}resolveCollisions(t,e){const n=this.state;let i=!1,s=!1;this.tmpUp.set(0,1,0).applyQuaternion(n.quaternion);const o=(a,l)=>{if(e||n.crashed)return;n.crashed=!0,n.crashReason=a,n.rthActive=!1,n.rthPhase="idle",i=!0;const c=n.velocity.dot(l);c<0&&n.velocity.addScaledVector(l,-1.35*c),n.velocity.multiplyScalar(.55),n.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*14)};if(n.position.y<=on){n.position.y=on;const a=-n.velocity.y,l=Math.hypot(n.velocity.x,n.velocity.z),c=this.tmpUp.y>.72;e?(n.velocity.y<-.6?n.velocity.y=-n.velocity.y*.35:n.velocity.y=0,n.velocity.x*=.88,n.velocity.z*=.88,n.angularVelocity.multiplyScalar(.85)):!c&&(a>1.2||l>2.5||!n.grounded)?o("Inverted ground impact",new y(0,1,0)):a>6.8?o(`Hard landing (${a.toFixed(1)} m/s)`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}for(const a of t)if(a.type==="box"){const l=q.clamp(n.position.x,a.min.x,a.max.x),c=q.clamp(n.position.y,a.min.y,a.max.y),h=q.clamp(n.position.z,a.min.z,a.max.z),d=n.position.x-l,u=n.position.y-c,p=n.position.z-h,g=d*d+u*u+p*p;if(g<Rs*Rs)if(n.position.y>=a.max.y-.08&&n.position.x>=a.min.x-.05&&n.position.x<=a.max.x+.05&&n.position.z>=a.min.z-.05&&n.position.z<=a.max.z+.05&&n.velocity.y<=.5){n.position.y=a.max.y+on;const m=-n.velocity.y,f=Math.hypot(n.velocity.x,n.velocity.z),x=this.tmpUp.y<=.72&&(m>1.2||f>2.5||!n.grounded);!e&&(x||m>6.8)?o(`Hard impact on ${a.label??"platform"}`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const m=Math.sqrt(g)||.001,f=d/m,x=u/m,S=p/m,_=Rs-m;n.position.x+=f*_,n.position.y+=x*_,n.position.z+=S*_;const R=n.velocity.length();if(!e&&R>4.2)o(`Collision with ${a.label??"obstacle"}`,new y(f,x,S));else{const A=n.velocity.x*f+n.velocity.y*x+n.velocity.z*S;A<0&&(n.velocity.x-=1.2*A*f,n.velocity.y-=1.2*A*x,n.velocity.z-=1.2*A*S)}}}else if(a.type==="cylinder"&&n.position.y+on>=a.center.y&&n.position.y-on<=a.center.y+a.height){const l=n.position.x-a.center.x,c=n.position.z-a.center.z,h=Math.hypot(l,c),d=a.radius+Rs;if(h<d){const u=a.center.y+a.height;if(n.position.y>=u-.1&&n.velocity.y<=.5){n.position.y=u+on;const p=-n.velocity.y,g=Math.hypot(n.velocity.x,n.velocity.z),v=this.tmpUp.y<=.72&&(p>1.2||g>2.5||!n.grounded);!e&&(v||p>6.8)?o(`Hard impact on ${a.label??"pad"}`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const p=h||.001,g=l/p,v=c/p,m=d-p;n.position.x+=g*m,n.position.z+=v*m;const f=n.velocity.length();if(!e&&f>4.2)o(`Struck ${a.label??"pillar"}`,new y(g,0,v));else{const x=n.velocity.x*g+n.velocity.z*v;x<0&&(n.velocity.x-=1.2*x*g,n.velocity.z-=1.2*x*v)}}}}return n.grounded=s,{crashedNow:i}}}const ol=[{key:"throttle",label:"Throttle",hint:"Up / Down",promptDir:"Push UP"},{key:"yaw",label:"Yaw",hint:"Rotate Left / Right",promptDir:"Push RIGHT"},{key:"pitch",label:"Pitch",hint:"Forward / Back",promptDir:"Push FWD"},{key:"roll",label:"Roll",hint:"Tilt Left / Right",promptDir:"Push RIGHT"},{key:"gimbal",label:"Gimbal Dial",hint:"Camera Pitch Wheel",promptDir:"Roll UP"},{key:"modeSwitch",label:"Mode Switch",hint:"3-Pos N/S/M Switch",promptDir:"Flip Switch"}],Ls=[{channel:"throttle",title:"Step 1 of 4 · THROTTLE",instruction:"Push your THROTTLE stick all the way UP (and hold briefly)"},{channel:"yaw",title:"Step 2 of 4 · YAW",instruction:"Release sticks, then push your YAW stick to the RIGHT"},{channel:"pitch",title:"Step 3 of 4 · PITCH",instruction:"Release sticks, then push your PITCH stick FORWARD (UP)"},{channel:"roll",title:"Step 4 of 4 · ROLL",instruction:"Release sticks, then push your ROLL stick to the RIGHT"}],ag=[{key:"rth",label:"Flight Pause (Tap) / RTH (Hold)"},{key:"gimbalUp",label:"Camera Angle UP"},{key:"gimbalDown",label:"Camera Angle DOWN"},{key:"gimbalSnap",label:"Camera Snap (0° / -45° / -90° · C2)"},{key:"reset",label:"Reset Drone (C1)"},{key:"cameraToggle",label:"Switch View (FPV/Chase/LOS · Rec)"},{key:"quickFlip",label:"Easy-ACRO Flip"},{key:"drift180",label:"Easy-ACRO 180° Drift (Avata 2)"},{key:"turtleFlip",label:"Turtle Flip (After Crash)"},{key:"modeNormal",label:"Flight Mode → NORMAL (N)"},{key:"modeSport",label:"Flight Mode → SPORT (S)"},{key:"modeAcro",label:"Flight Mode → ACRO (M)"},{key:"pause",label:"Pause Sim"}];class lg{constructor(t,e){T(this,"root");T(this,"controller");T(this,"isOpen",!1);T(this,"listeningAxis",null);T(this,"listeningAxisBaseline",[]);T(this,"listeningButton",null);T(this,"listeningBtnBaseline",[]);T(this,"listeningBtnAxisBaseline",[]);T(this,"listeningHidBaseline",new Map);T(this,"wizardStepIndex",-1);T(this,"wizardCooldownUntil",0);T(this,"wizardUsedAxes",new Set);T(this,"modeSwitchWizardStep","idle");T(this,"modeSwitchSnapshots",{});T(this,"statusBanner","");this.root=t,this.controller=e}getIsOpen(){return this.isOpen}open(){this.isOpen=!0,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.statusBanner="",this.render()}close(){this.controller.isRecordingMinMax()&&this.controller.stopAndApplyMinMaxRecording(),this.isOpen=!1,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.root.innerHTML=""}updateLive(t){if(!this.isOpen)return;if(this.wizardStepIndex>=0&&t.connected){const a=performance.now();if(a>=this.wizardCooldownUntil)if(this.listeningAxisBaseline.length===0)this.listeningAxisBaseline=[...t.axes];else{let l=-1,c=0,h=.34;for(let d=0;d<t.axes.length;d++){if(this.wizardUsedAxes.has(d))continue;const u=t.axes[d]-(this.listeningAxisBaseline[d]??0),p=Math.abs(u);p>h&&(h=p,c=u,l=d)}if(l>=0){const d=Ls[this.wizardStepIndex],u=c<0,p=this.controller.getConfig(),g=this.listeningAxisBaseline[l]??0,v=d.channel==="throttle"&&!p.throttleSelfCentering?0:Math.abs(g)<.35?g:0;this.controller.setConfig({...p,preset:"custom",axes:{...p.axes,[d.channel]:{axisIndex:l,min:-1,center:v,max:1,inverted:u}}}),this.wizardUsedAxes.add(l),this.wizardStepIndex+=1,this.listeningAxisBaseline=[],this.wizardCooldownUntil=a+650,this.wizardStepIndex>=Ls.length?(this.wizardStepIndex=-1,this.statusBanner='All 4 sticks mapped with automatic polarity! Now move your sticks to verify the meters below, and click "Record Min / Max Range" if endpoints need fine-tuning.'):this.statusBanner=`Mapped ${d.channel.toUpperCase()} → Axis ${l}${u?" (Inverted)":""}`,this.render();return}}}if(this.listeningAxis&&t.connected){let a=-1,l=0,c=.28;for(let h=0;h<t.axes.length;h++){const d=this.listeningAxisBaseline[h]??0,u=t.axes[h]-d,p=Math.abs(u);p>c&&(c=p,l=u,a=h)}if(a>=0){const h=this.controller.getConfig(),d=this.listeningAxis,u=d!=="modeSwitch"?l<0:!1,p=this.listeningAxisBaseline[a]??0,g=d==="throttle"&&!h.throttleSelfCentering?0:Math.abs(p)<.35?p:0;this.controller.setConfig({...h,preset:"custom",axes:{...h.axes,[d]:{axisIndex:a,min:-1,center:g,max:1,inverted:u}}}),this.statusBanner=`Bound ${d.toUpperCase()} to Axis ${a}${u?" (Auto-Inverted)":""}`,this.listeningAxis=null,this.render();return}}if(this.listeningButton){let a=null;const l=this.controller.getConfig();if(t.connected)for(let c=0;c<t.buttons.length;c++){const h=t.buttons[c].pressed||t.buttons[c].value>.5,d=this.listeningBtnBaseline[c]??!1;if(h&&!d){a={type:"gamepad_button",index:c};break}}if(!a&&t.connected){const c=new Set([l.axes.throttle.axisIndex,l.axes.yaw.axisIndex,l.axes.pitch.axisIndex,l.axes.roll.axisIndex]);for(let h=0;h<t.axes.length;h++){if(c.has(h))continue;const d=this.listeningBtnAxisBaseline[h]??t.axes[h];if(Math.abs(t.axes[h]-d)>.45){const u=t.axes[h]>.35?1:t.axes[h]<-.35?-1:0;a={type:"gamepad_axis",index:h,targetValue:u};break}}}if(!a&&this.controller.getWebHIDStatus().connected){const c=this.controller.getWebHIDReportsSnapshot();for(const[h,d]of c.entries()){const u=this.listeningHidBaseline.get(h);if(!(!u||u.length!==d.length)){for(let p=0;p<d.length;p++){const g=d[p]^u[p];if(g!==0){const v=g.toString(2).replace(/0/g,"").length;if(v===1||v===2){const m=g&-g,f=(d[p]&m)!==0;a={type:"hid_bit",reportId:h,byteIndex:p,bitMask:m,expectedSet:f};break}}}if(a)break}}}if(a){const c=this.listeningButton;this.controller.setConfig({...l,preset:"custom",buttons:{...l.buttons,[c]:a}}),this.statusBanner=`Bound ${c} → ${Gi(a)}`,this.listeningButton=null,this.render();return}}const e=this.root.querySelector('[data-live="gp-status"]');e&&(e.textContent=t.connected?`${t.isDJI?"DJI Controller Detected: ":"Connected: "}${t.id} · mapping: ${t.mapping} (${t.axes.length} axes, ${t.buttons.length} buttons)`:"No USB Controller detected — plug in your DJI FPV RC 3 via USB-C and move a stick to wake Chrome Gamepad API.");const n=this.controller.getConfig();for(const a of ol){const l=n.axes[a.key],c=this.root.querySelector(`[data-meter="${a.key}"]`),h=this.root.querySelector(`[data-val="${a.key}"]`);if(!(!c||!h))if(t.connected&&l.axisIndex>=0&&l.axisIndex<t.axes.length){const d=Bs(t.axes[l.axisIndex],l),u=(d+1)*.5*100;d>=0?(c.style.left="50%",c.style.width=`${u-50}%`):(c.style.left=`${u}%`,c.style.width=`${50-u}%`),h.textContent=d.toFixed(2)}else c.style.left="50%",c.style.width="0%",h.textContent="--"}const i=this.root.querySelector("#rate-live-dot");if(i&&t.connected){const a=n.axes.roll,l=n.axes.pitch,c=a.axisIndex>=0&&a.axisIndex<t.axes.length?Math.abs(Bs(t.axes[a.axisIndex],a)):0,h=l.axisIndex>=0&&l.axisIndex<t.axes.length?Math.abs(Bs(t.axes[l.axisIndex],l)):0,d=Math.max(c,h),u=jn(d,n.deadzone,n.acroRates.expo)*n.acroRates.rollMaxDegPerSec,p=26+d*204,g=108-Math.min(1,u/1e3)*96;i.setAttribute("cx",p.toFixed(1)),i.setAttribute("cy",g.toFixed(1)),i.style.opacity=d>.02?"1":"0.35"}const s=this.root.querySelector('[data-live="raw-axes"]');if(s)if(!t.connected)s.innerHTML='<div class="raw-axis-chip">Connect controller &amp; wiggle any stick...</div>';else{const a=this.controller.getRecordedBounds(),l=this.controller.isRecordingMinMax(),c=t.axes.map((d,u)=>{const p=Math.max(0,Math.min(100,(d+1)*.5*100)),g=l&&a.min[u]!==void 0?` [${a.min[u].toFixed(2)}..${a.max[u].toFixed(2)}]`:"";return`
            <div class="raw-axis-chip">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                <span>Axis ${u}</span><span>${d.toFixed(2)}${g}</span>
              </div>
              <div class="meter-bg"><div class="meter-center-tick"></div>
                <div class="meter-fill" style="left:${Math.min(50,p)}%;width:${Math.abs(p-50)}%;"></div>
              </div>
            </div>`}),h=t.buttons.map((d,u)=>{const p=d.pressed||d.value>.5;return`<span style="display:inline-block;padding:2px 6px;margin:2px;border-radius:5px;border:1px solid ${p?"#4ade80":"rgba(148,163,184,0.25)"};background:${p?"rgba(34,197,94,0.3)":"rgba(15,23,42,0.6)"};color:${p?"#ffffff":"#94a3b8"};font-weight:${p?"700":"500"};">B${u}</span>`}).join("");c.push(`<div class="raw-axis-chip" style="grid-column: 1 / -1;">
            <div style="margin-bottom:4px;color:#94a3b8;">Gamepad Buttons (${t.buttons.length}) — press physical buttons to see which light up:</div>
            <div>${h||"No buttons reported by OS Gamepad API — use Direct USB WebHID above!"}</div>
          </div>`),s.innerHTML=c.join("")}const o=this.root.querySelector('[data-live="webhid"]');if(o){const a=this.controller.getWebHIDStatus();a.connected&&(o.textContent=`${a.deviceName} (VID 0x${a.vendorId.toString(16)} / PID 0x${a.productId.toString(16)}) · ${a.reportCount} pkts · ${a.lastReportHex}`)}}render(){const t=this.controller.getConfig(),e=this.controller.isRecordingMinMax(),n=this.controller.getWebHIDStatus();this.root.innerHTML=`
      <div class="modal-backdrop" id="cal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <h2>DJI Controller Calibration &amp; Mapping</h2>
              <div data-live="gp-status" style="font-size:12px;color:#94a3b8;margin-top:4px;">Checking controller...</div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="secondary-btn" id="cal-factory-reset" title="Reset all axes, centers, min/max &amp; buttons back to factory defaults">Full Factory Reset</button>
              <button class="primary-btn" id="cal-close">Done</button>
            </div>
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
                    <div style="font-size:12px;font-weight:800;color:#fbbf24;text-transform:uppercase;">${Ls[this.wizardStepIndex].title}</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">${Ls[this.wizardStepIndex].instruction}</div>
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
                <button class="secondary-btn" id="cal-reset-sticks-btn" title="Fix corrupted stick ranges/centers without erasing your RTH &amp; Mode Switch buttons">Reset Sticks (Keep Buttons)</button>
              </div>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                ${e?'<strong style="color:#fbbf24;">Recording active!</strong> Move both sticks in full circles to all corners, roll the gimbal dial, and flip the N/S/M switch — then click <strong>Finish &amp; Save</strong>.':"Click <strong>Auto-Map All 4 Sticks</strong> to fix wrong axes &amp; inversions automatically. Then optionally click <strong>Capture Center</strong> &amp; <strong>Record Min / Max</strong>."}
              </div>
            </div>
          </div>

          <div class="section-title">3. Channel Mapping (Click axis button, then push stick in positive direction)</div>
          <div class="card-box">
            ${ol.map(i=>{const s=t.axes[i.key],o=this.listeningAxis===i.key;return`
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
                    ${o?i.promptDir:s.axisIndex>=0?`Axis ${s.axisIndex}`:"Bind"}
                  </button>
                  <label style="display:flex;align-items:center;gap:4px;cursor:pointer;font-size:11px;">
                    <input type="checkbox" data-invert="${i.key}" ${s.inverted?"checked":""} />
                    Inv
                  </label>
                  <button class="secondary-btn" data-clear-axis="${i.key}" title="Unbind channel" style="padding:4px 0;text-align:center;">×</button>
                </div>
              `}).join("")}
          </div>

          <div class="grid-2" style="margin-top:12px;">
            <div class="card-box">
              <div class="section-title" style="margin-top:0;">4. Deadzone, Expo &amp; Betaflight Rate Curve</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="secondary-btn" data-rate-preset="cine" style="font-size:11px;padding:4px 8px;">Cine Smooth</button>
                <button class="secondary-btn" data-rate-preset="avata2" style="font-size:11px;padding:4px 8px;">Avata 2 Stock</button>
                <button class="secondary-btn" data-rate-preset="freestyle" style="font-size:11px;padding:4px 8px;">Freestyle</button>
                <button class="secondary-btn" data-rate-preset="racer" style="font-size:11px;padding:4px 8px;">Pro Racer</button>
              </div>
              <svg viewBox="0 0 242 126" style="width:100%;height:122px;background:rgba(2,6,23,0.65);border:1px solid rgba(148,163,184,0.2);border-radius:10px;margin-bottom:10px;">
                <g stroke="rgba(148,163,184,0.16)" stroke-width="1">
                  <line x1="26" y1="12" x2="230" y2="12" />
                  <line x1="26" y1="36" x2="230" y2="36" />
                  <line x1="26" y1="60" x2="230" y2="60" />
                  <line x1="26" y1="84" x2="230" y2="84" />
                  <line x1="26" y1="108" x2="230" y2="108" />
                  <line x1="77" y1="12" x2="77" y2="108" />
                  <line x1="128" y1="12" x2="128" y2="108" />
                  <line x1="179" y1="12" x2="179" y2="108" />
                </g>
                <g fill="#94a3b8" font-size="8" font-family="monospace">
                  <text x="3" y="15">1000</text>
                  <text x="7" y="63">500</text>
                  <text x="15" y="111">0</text>
                  <text x="108" y="121">Stick 50%</text>
                  <text x="206" y="121">100%</text>
                </g>
                <polyline id="rate-curve-yaw" fill="none" stroke="#fbbf24" stroke-width="2" points="${this.buildRatePolyline(t.deadzone,t.acroRates.expo,t.acroRates.yawMaxDegPerSec)}" />
                <polyline id="rate-curve-rp" fill="none" stroke="#38bdf8" stroke-width="2.4" points="${this.buildRatePolyline(t.deadzone,t.acroRates.expo,t.acroRates.rollMaxDegPerSec)}" />
                <polyline id="rate-curve-thr" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="4 2" points="${this.buildThrottlePolyline(t.throttleMid,t.throttleExpo)}" />
                <circle id="rate-live-dot" cx="26" cy="108" r="4" fill="#ffffff" stroke="#38bdf8" stroke-width="2" style="opacity:0.35;" />
                <text x="32" y="24" fill="#38bdf8" font-size="8" font-weight="bold">R/P (${t.acroRates.rollMaxDegPerSec}°/s)</text>
                <text x="108" y="24" fill="#fbbf24" font-size="8" font-weight="bold">Yaw (${t.acroRates.yawMaxDegPerSec}°/s)</text>
                <text x="178" y="24" fill="#4ade80" font-size="8" font-weight="bold">Thr (${Math.round(t.throttleMid*100)}%)</text>
              </svg>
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
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Throttle Mid (Hover Point)</span>
                  <span id="val-thr-mid">${Math.round(t.throttleMid*100)}%</span>
                </div>
                <input type="range" id="cal-thr-mid" min="0.25" max="0.60" step="0.01" value="${t.throttleMid}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Throttle Expo (Hover Softening)</span>
                  <span id="val-thr-expo">${Math.round(t.throttleExpo*100)}%</span>
                </div>
                <input type="range" id="cal-thr-expo" min="0" max="0.7" step="0.05" value="${t.throttleExpo}" />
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
              ${ag.map(i=>{const s=t.buttons[i.key],o=this.listeningButton===i.key;return`
                  <div class="setting-row-inline" style="gap:6px;margin-bottom:7px;">
                    <span style="flex:1;">${i.label}</span>
                    <button class="secondary-btn ${o?"listening":""}" data-bind-btn="${i.key}">
                      ${o?"Press / Flip...":Gi(s)}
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
    `,this.attachEvents()}attachEvents(){var n,i,s,o,a,l,c,h,d,u,p,g,v,m,f;(n=this.root.querySelector("#cal-close"))==null||n.addEventListener("click",()=>this.close()),(i=this.root.querySelector("#cal-factory-reset"))==null||i.addEventListener("click",()=>{this.controller.factoryResetAll(),this.wizardStepIndex=-1,this.listeningAxis=null,this.listeningButton=null,this.statusBanner="Factory reset complete! All stick ranges, centers & buttons restored to clean defaults.",this.render()}),(s=this.root.querySelector("#cal-reset-sticks-btn"))==null||s.addEventListener("click",()=>{this.controller.resetSticksKeepButtons(),this.wizardStepIndex=-1,this.listeningAxis=null,this.statusBanner="Stick axes, centers & min/max reset to clean defaults (your RTH & N/S/M button bindings were preserved!).",this.render()}),(o=this.root.querySelector("#cal-backdrop"))==null||o.addEventListener("click",x=>{x.target.id==="cal-backdrop"&&this.close()}),this.root.querySelectorAll("[data-preset]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.preset;this.controller.applyPreset(S),this.statusBanner=`Applied preset: ${x.textContent}`,this.render()})}),(a=this.root.querySelector("#cal-stick-mode"))==null||a.addEventListener("change",x=>{const S=x.target.value;this.controller.setStickMode(S),this.statusBanner=`Switched to ${S.toUpperCase()} stick layout`,this.render()}),(l=this.root.querySelector("#cal-spring"))==null||l.addEventListener("change",x=>{const S=x.target.checked,_=this.controller.getConfig();this.controller.setConfig({..._,throttleSelfCentering:S}),this.render()}),(c=this.root.querySelector("#cal-wizard-btn"))==null||c.addEventListener("click",()=>{const x=this.controller.getGamepadSnapshot();if(!x.connected){this.statusBanner="Connect your DJI controller and wiggle a stick before starting Auto-Map.",this.render();return}this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=0,this.wizardUsedAxes.clear(),this.listeningAxisBaseline=[...x.axes],this.wizardCooldownUntil=performance.now()+200,this.statusBanner="",this.render()}),(h=this.root.querySelector("#cal-wizard-cancel"))==null||h.addEventListener("click",()=>{this.wizardStepIndex=-1,this.wizardUsedAxes.clear(),this.render()}),(d=this.root.querySelector("#cal-ms-start"))==null||d.addEventListener("click",()=>{const x=this.controller.getGamepadSnapshot(),S=this.controller.getWebHIDStatus().connected;if(!x.connected&&!S){this.statusBanner="Connect your DJI controller (or Direct USB WebHID) before mapping the Mode Switch.",this.render();return}this.wizardStepIndex=-1,this.listeningAxis=null,this.listeningButton=null,this.modeSwitchSnapshots={},this.modeSwitchWizardStep="N",this.render()}),(u=this.root.querySelector("#cal-ms-cancel"))==null||u.addEventListener("click",()=>{this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.render()}),(p=this.root.querySelector("#cal-ms-capture"))==null||p.addEventListener("click",()=>{const x=this.modeSwitchWizardStep;if(x==="idle")return;const S=this.controller.getGamepadSnapshot();this.modeSwitchSnapshots[x]={buttons:S.buttons.map(_=>_.pressed||_.value>.5),axes:[...S.axes],hid:this.controller.getWebHIDReportsSnapshot()},x==="N"?this.modeSwitchWizardStep="S":x==="S"?this.modeSwitchWizardStep="M":(this.modeSwitchWizardStep="idle",this.solveModeSwitchFromSnapshots()),this.render()}),this.root.querySelectorAll("[data-clear-axis]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.clearAxis,_=this.controller.getConfig();this.controller.setConfig({..._,preset:"custom",axes:{..._.axes,[S]:{..._.axes[S],axisIndex:-1}}}),this.statusBanner=`Unbound ${S.toUpperCase()}`,this.render()})}),(g=this.root.querySelector("#cal-center-btn"))==null||g.addEventListener("click",()=>{const x=this.controller.captureCenters();this.statusBanner=x?"Captured resting stick centers!":"Connect a USB controller first to capture center positions.",this.render()}),(v=this.root.querySelector("#cal-minmax-btn"))==null||v.addEventListener("click",()=>{if(this.controller.isRecordingMinMax())this.controller.stopAndApplyMinMaxRecording(),this.statusBanner="Saved calibrated stick min/max travel ranges!";else{const x=this.controller.startMinMaxRecording();this.statusBanner=x?"Move all sticks in full circles & flip switches, then click Finish.":"Connect a USB controller first to record min/max ranges."}this.render()}),this.root.querySelectorAll("[data-bind-axis]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.bindAxis,_=this.controller.getGamepadSnapshot();if(!_.connected){this.statusBanner="Plug in your controller and wiggle a stick before binding.",this.render();return}this.listeningButton=null,this.listeningAxis=this.listeningAxis===S?null:S,this.listeningAxisBaseline=[..._.axes],this.render()})}),this.root.querySelectorAll("[data-invert]").forEach(x=>{x.addEventListener("change",()=>{const S=x.dataset.invert,_=this.controller.getConfig();this.controller.setConfig({..._,preset:"custom",axes:{..._.axes,[S]:{..._.axes[S],inverted:x.checked}}})})}),this.root.querySelectorAll("[data-bind-btn]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.bindBtn,_=this.controller.getGamepadSnapshot(),R=this.controller.getWebHIDStatus().connected;if(!_.connected&&!R){this.statusBanner="Plug in your DJI controller (or connect Direct USB WebHID) first.",this.render();return}this.listeningAxis=null,this.wizardStepIndex=-1,this.listeningButton=this.listeningButton===S?null:S,this.listeningBtnBaseline=_.buttons.map(A=>A.pressed||A.value>.5),this.listeningBtnAxisBaseline=[..._.axes],this.listeningHidBaseline=this.controller.getWebHIDReportsSnapshot(),this.render()})}),this.root.querySelectorAll("[data-clear-btn]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.clearBtn,_=this.controller.getConfig();this.controller.setConfig({..._,preset:"custom",buttons:{..._.buttons,[S]:{type:"none"}}}),this.statusBanner=`Cleared binding for ${S}`,this.render()})}),this.root.querySelectorAll("[data-rate-preset]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.ratePreset,_=this.controller.getConfig(),R={cine:{rp:400,yaw:320,expo:.55,stabExpo:.45},avata2:{rp:600,yaw:450,expo:.35,stabExpo:.25},freestyle:{rp:780,yaw:560,expo:.32,stabExpo:.2},racer:{rp:950,yaw:680,expo:.2,stabExpo:.15}},A=R[S??"avata2"]??R.avata2;this.controller.setConfig({..._,stabilizedExpo:A.stabExpo,acroRates:{rollMaxDegPerSec:A.rp,pitchMaxDegPerSec:A.rp,yawMaxDegPerSec:A.yaw,expo:A.expo}}),this.statusBanner=`Applied rate preset: ${x.textContent} (${A.rp}°/s Roll/Pitch · ${A.yaw}°/s Yaw)`,this.render()})});const t=()=>{const x=this.controller.getConfig(),S=this.root.querySelector("#rate-curve-rp"),_=this.root.querySelector("#rate-curve-yaw");S&&S.setAttribute("points",this.buildRatePolyline(x.deadzone,x.acroRates.expo,x.acroRates.rollMaxDegPerSec)),_&&_.setAttribute("points",this.buildRatePolyline(x.deadzone,x.acroRates.expo,x.acroRates.yawMaxDegPerSec));const R=this.root.querySelector("#rate-curve-thr");R&&R.setAttribute("points",this.buildThrottlePolyline(x.throttleMid,x.throttleExpo))},e=(x,S)=>{var _;(_=this.root.querySelector(x))==null||_.addEventListener("input",R=>{S(parseFloat(R.target.value)),t()})};e("#cal-deadzone",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,deadzone:x});const _=this.root.querySelector("#val-deadzone");_&&(_.textContent=`${Math.round(x*100)}%`)}),e("#cal-stab-expo",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,stabilizedExpo:x});const _=this.root.querySelector("#val-stab-expo");_&&(_.textContent=`${Math.round(x*100)}%`)}),e("#cal-acro-expo",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,acroRates:{...S.acroRates,expo:x}});const _=this.root.querySelector("#val-acro-expo");_&&(_.textContent=`${Math.round(x*100)}%`)}),e("#cal-acro-rp",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,acroRates:{...S.acroRates,rollMaxDegPerSec:x,pitchMaxDegPerSec:x}});const _=this.root.querySelector("#val-acro-rp");_&&(_.textContent=`${Math.round(x)}°/s`)}),e("#cal-thr-mid",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,throttleMid:x});const _=this.root.querySelector("#val-thr-mid");_&&(_.textContent=`${Math.round(x*100)}%`)}),e("#cal-thr-expo",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,throttleExpo:x});const _=this.root.querySelector("#val-thr-expo");_&&(_.textContent=`${Math.round(x*100)}%`)}),e("#cal-acro-yaw",x=>{const S=this.controller.getConfig();this.controller.setConfig({...S,acroRates:{...S.acroRates,yawMaxDegPerSec:x}});const _=this.root.querySelector("#val-acro-yaw");_&&(_.textContent=`${Math.round(x)}°/s`)}),(m=this.root.querySelector("#cal-webhid-btn"))==null||m.addEventListener("click",async()=>{await this.controller.connectWebHID(),this.render()}),(f=this.root.querySelector("#cal-webhid-disc"))==null||f.addEventListener("click",()=>{this.controller.disconnectWebHID(),this.render()})}buildRatePolyline(t,e,n){const i=[];for(let o=0;o<=28;o++){const a=o/28,l=jn(a,t,e)*n,c=26+a*204,h=108-Math.min(1,l/1e3)*96;i.push(`${c.toFixed(1)},${h.toFixed(1)}`)}return i.join(" ")}buildThrottlePolyline(t,e){const n=[];for(let s=0;s<=28;s++){const o=s/28,a=Ql(o,t,e),l=26+o*204,c=108-a*96;n.push(`${l.toFixed(1)},${c.toFixed(1)}`)}return n.join(" ")}solveModeSwitchFromSnapshots(){const t=this.modeSwitchSnapshots.N,e=this.modeSwitchSnapshots.S,n=this.modeSwitchSnapshots.M;if(!t||!e||!n)return;const i=this.controller.getConfig();let s=null,o=null,a=null;const l=Math.min(t.buttons.length,e.buttons.length,n.buttons.length),c=[],h=[],d=[];for(let u=0;u<l;u++){const p=t.buttons[u],g=e.buttons[u],v=n.buttons[u];p&&!g&&!v&&c.push(u),!p&&g&&!v&&h.push(u),!p&&!g&&v&&d.push(u)}if(c.length>0&&d.length>0&&(s={type:"gamepad_button",index:c[0]},a={type:"gamepad_button",index:d[0]},o=h.length>0?{type:"gamepad_button",index:h[0]}:{type:"gamepad_button_neither",indexA:c[0],indexB:d[0]}),!s){const u=new Set([i.axes.throttle.axisIndex,i.axes.yaw.axisIndex,i.axes.pitch.axisIndex,i.axes.roll.axisIndex]),p=Math.min(t.axes.length,e.axes.length,n.axes.length);for(let g=0;g<p;g++){if(u.has(g))continue;const v=t.axes[g],m=e.axes[g],f=n.axes[g];if(Math.abs(v-m)>.35&&Math.abs(m-f)>.35&&Math.abs(v-f)>.6){s={type:"gamepad_axis",index:g,targetValue:v},o={type:"gamepad_axis",index:g,targetValue:m},a={type:"gamepad_axis",index:g,targetValue:f};break}}}if(!s&&t.hid.size>0)for(const[u,p]of t.hid.entries()){const g=e.hid.get(u),v=n.hid.get(u);if(!g||!v)continue;const m=Math.min(p.length,g.length,v.length);for(let f=0;f<m;f++){const x=p[f],S=g[f],_=v[f],R=x^S|S^_|x^_,A=R.toString(2).replace(/0/g,"").length;if(R!==0&&A<=3&&(x&R)!==(S&R)&&(S&R)!==(_&R)){s={type:"hid_masked_val",reportId:u,byteIndex:f,mask:R,value:x&R},o={type:"hid_masked_val",reportId:u,byteIndex:f,mask:R,value:S&R},a={type:"hid_masked_val",reportId:u,byteIndex:f,mask:R,value:_&R};break}}if(s)break}s&&o&&a?(this.controller.setConfig({...i,preset:"custom",buttons:{...i.buttons,modeNormal:s,modeSport:o,modeAcro:a}}),this.statusBanner=`Mode Switch Mapped! N=${Gi(s)} · S=${Gi(o)} · M=${Gi(a)}`):this.statusBanner='No switch signal detected across N / S / M in Gamepad API. Click "Connect Direct USB (WebHID)" below and run the Mode Switch Wizard again!'}}class cg{constructor(t,e){T(this,"root");T(this,"isOpen",!1);T(this,"onSelectLesson");T(this,"onStopLesson");this.root=t,this.onSelectLesson=e.onSelectLesson,this.onStopLesson=e.onStopLesson}getIsOpen(){return this.isOpen}open(t){this.isOpen=!0,this.render(t)}close(){this.isOpen=!1,this.root.innerHTML=""}render(t){var e,n,i;this.root.innerHTML=`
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
            ${Pn.map(s=>{var c;const o=t.bestGrades[s.id],a=((c=t.lesson)==null?void 0:c.id)===s.id,l=s.difficulty==="Beginner"?"#4ade80":s.difficulty==="Intermediate"?"#fbbf24":"#f472b6";return`
                <div class="cine-lesson-card ${a?"current":""}">
                  <div style="flex:1;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-size:15px;">${s.title}</strong>
                      <span class="cine-pill" style="color:${l};border-color:${l}55;">${s.difficulty}</span>
                      ${o?`<span class="cine-grade-pill grade-${o.grade}">Best: ${o.grade} (${o.score}%)</span>`:""}
                    </div>
                    <p style="margin:6px 0 6px;font-size:12px;color:#cbd5e1;line-height:1.45;">${s.summary}</p>
                    <div style="font-size:11px;color:#38bdf8;font-family:var(--font-mono);">
                      Stick Coach: ${s.stickTip}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;">
                    <button class="primary-btn" data-start-lesson="${s.id}">
                      ${a?"Restart Shot":"Practice Shot"}
                    </button>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `,(e=this.root.querySelector("#cine-close"))==null||e.addEventListener("click",()=>this.close()),(n=this.root.querySelector("#cine-backdrop"))==null||n.addEventListener("click",s=>{s.target.id==="cine-backdrop"&&this.close()}),(i=this.root.querySelector("#cine-exit-btn"))==null||i.addEventListener("click",()=>{this.onStopLesson(),this.close()}),this.root.querySelectorAll("[data-start-lesson]").forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.startLesson;this.close(),this.onSelectLesson(o)})})}}const hg={bright_sun:5,partly_cloudy:3.4,overcast:1.2,rain:.2,snow:4},dg={none:0,nd8:3,nd16:4,nd32:5,nd64:6},Xs={none:"NO ND",nd8:"ND8",nd16:"ND16",nd32:"ND32",nd64:"ND64"},tc={bright_sun:"Harsh Sun (Glare)",partly_cloudy:"Partly Cloudy",overcast:"Overcast / Fog",rain:"Light Rain",snow:"Snowfall (Alpine)"};function Ds(r,t){const e=hg[r],n=dg[t],i=e-n,s=q.clamp(1.05*Math.pow(1.22,i),.26,2.55);let o="none";if(i>1.4){const g=Math.min(4,i-1.4),v=1+g*.14,m=Math.max(.62,1-g*.08),f=1-g*.04;o=`brightness(${v.toFixed(2)}) saturate(${m.toFixed(2)}) contrast(${f.toFixed(2)})`}else if(i<-1.4){const g=Math.min(4.5,-i-1.4),v=Math.max(.38,1-g*.13),m=1+g*.04;o=`brightness(${v.toFixed(2)}) contrast(${m.toFixed(2)})`}else o="contrast(1.06) saturate(1.08)";const a=Math.round(120*Math.pow(2,Math.max(-1.5,i))),l=[30,50,60,100,120,240,500,1e3,2e3,4e3];let c=120,h=1/0;for(const g of l){const v=Math.abs(g-a);v<h&&(h=v,c=g)}const d=i>1.1?"over":i<-1.1?"under":"optimal",u=r==="bright_sun"?"nd32":r==="snow"?"nd16":r==="partly_cloudy"?"nd8":"none",p=i>.05?"+":"";return{netEv:i,toneMappingExposure:s,cssFilter:o,shutterLabel:`1/${c}`,ndLabel:Xs[t],evLabel:`EV ${p}${i.toFixed(1)}`,status:d,recommendedNd:u}}class ug{constructor(t){T(this,"count",420);T(this,"positions");T(this,"lineSegments");T(this,"drops",[]);this.positions=new Float32Array(this.count*2*3);for(let i=0;i<this.count;i++)this.drops.push({x:(Math.random()-.5)*44,y:Math.random()*28,z:(Math.random()-.5)*44,speed:19+Math.random()*8});const e=new me;e.setAttribute("position",new Ie(this.positions,3));const n=new No({color:13362425,transparent:!0,opacity:.42,depthWrite:!1});this.lineSegments=new Hh(e,n),this.lineSegments.frustumCulled=!1,this.lineSegments.visible=!1,t.add(this.lineSegments)}update(t,e,n,i){if(this.lineSegments.visible=e,!e)return;const s=44,o=s*.5,a=28,l=.72;for(let h=0;h<this.count;h++){const d=this.drops[h];d.y-=d.speed*t,d.x+=i.x*.65*t,d.z+=i.z*.65*t,d.y<-6&&(d.y+=a),d.x>o&&(d.x-=s),d.x<-o&&(d.x+=s),d.z>o&&(d.z-=s),d.z<-o&&(d.z+=s);const u=n.x+d.x,p=Math.max(.1,n.y+d.y),g=n.z+d.z,v=h*6;this.positions[v]=u,this.positions[v+1]=p,this.positions[v+2]=g,this.positions[v+3]=u-i.x*.03,this.positions[v+4]=p+l,this.positions[v+5]=g-i.z*.03}const c=this.lineSegments.geometry.getAttribute("position");c.needsUpdate=!0}}class pg{constructor(t){T(this,"count",560);T(this,"positions");T(this,"points");T(this,"flakes",[]);this.positions=new Float32Array(this.count*3);for(let i=0;i<this.count;i++)this.flakes.push({x:(Math.random()-.5)*48,y:Math.random()*28,z:(Math.random()-.5)*48,fallSpeed:1.6+Math.random()*1.9,phase:Math.random()*Math.PI*2,driftAmp:.6+Math.random()*1.1});const e=new me;e.setAttribute("position",new Ie(this.positions,3));const n=new $s({color:16777215,size:.16,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0});this.points=new Fo(e,n),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points)}update(t,e,n,i,s){if(this.points.visible=n,!n)return;const o=48,a=o*.5,l=28;for(let h=0;h<this.count;h++){const d=this.flakes[h];d.y-=d.fallSpeed*t,d.x+=(s.x*.5+Math.sin(e*1.6+d.phase)*d.driftAmp)*t,d.z+=(s.z*.5+Math.cos(e*1.3+d.phase)*d.driftAmp)*t,d.y<-5&&(d.y+=l),d.x>a&&(d.x-=o),d.x<-a&&(d.x+=o),d.z>a&&(d.z-=o),d.z<-a&&(d.z+=o);const u=h*3;this.positions[u]=i.x+d.x,this.positions[u+1]=Math.max(.08,i.y+d.y),this.positions[u+2]=i.z+d.z}const c=this.points.geometry.getAttribute("position");c.needsUpdate=!0}}class fg{constructor(t){T(this,"canvas");T(this,"ctx");T(this,"size",136);T(this,"tmpEuler",new de(0,0,0,"YXZ"));this.canvas=t;const e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=this.size*e,this.canvas.height=this.size*e,this.ctx=t.getContext("2d"),this.ctx.scale(e,e)}update(t){if(this.canvas.style.display=t.visible?"block":"none",!t.visible)return;const{state:e,gates:n,activeGateIndex:i,pads:s,people:o,vehicles:a=[]}=t,l=this.ctx,c=this.size,h=c*.5,d=c*.5,u=c*.46;l.clearRect(0,0,c,c),l.save(),l.beginPath(),l.arc(h,d,u,0,Math.PI*2),l.fillStyle="rgba(11, 17, 28, 0.78)",l.fill(),l.lineWidth=1.5,l.strokeStyle="rgba(148, 163, 184, 0.34)",l.stroke(),l.clip(),l.strokeStyle="rgba(148, 163, 184, 0.16)",l.lineWidth=1;for(const C of[.38,.72])l.beginPath(),l.arc(h,d,u*C,0,Math.PI*2),l.stroke();l.beginPath(),l.moveTo(h-u,d),l.lineTo(h+u,d),l.moveTo(h,d-u),l.lineTo(h,d+u),l.stroke(),l.fillStyle="rgba(56, 189, 248, 0.14)",l.beginPath(),l.moveTo(h,d),l.arc(h,d,u*.88,-Math.PI*.5-.42,-Math.PI*.5+.42),l.closePath(),l.fill(),this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const p=this.tmpEuler.y,g=Math.cos(p),v=Math.sin(p),m=Math.hypot(e.homePosition.x-e.position.x,e.homePosition.z-e.position.z),f=Math.max(95,Math.min(180,m*1.25)),x=(u-10)/f,S=(C,L)=>{const w=C-e.position.x,M=L-e.position.z,D=w*g-M*v,z=w*v+M*g;let B=D*x,V=z*x;const Y=Math.hypot(B,V);let W=!1;if(Y>u-8){const K=(u-8)/Y;B*=K,V*=K,W=!0}return{x:h+B,y:d+V,clamped:W}},_=S(e.position.x,e.position.z-500);l.fillStyle="#f87171",l.font="bold 9px -apple-system, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("N",_.x,_.y);for(const C of s){const L=S(C.position.x,C.position.z);l.fillStyle=C.id==="home"?"#f59e0b":"#22c55e",l.fillRect(L.x-2.5,L.y-2.5,5,5)}for(const C of o){const L=S(C.x,C.z);L.clamped||(l.fillStyle=C.ducking?"#ef4444":"#fb923c",l.beginPath(),l.arc(L.x,L.y,C.ducking?3.2:2.1,0,Math.PI*2),l.fill())}for(const C of a){const L=S(C.x,C.z);L.clamped||(l.fillStyle=C.kind==="boat"?"#22d3ee":"#e879f9",l.fillRect(L.x-2.5,L.y-2.5,5,5))}for(let C=0;C<n.length;C++){const L=S(n[C].position.x,n[C].position.z);C===i?(l.save(),l.translate(L.x,L.y),l.rotate(Math.PI/4),l.fillStyle="#fbbf24",l.fillRect(-3.5,-3.5,7,7),l.restore()):(l.fillStyle=C<i?"rgba(52,211,153,0.5)":"rgba(56,189,248,0.55)",l.beginPath(),l.arc(L.x,L.y,2,0,Math.PI*2),l.fill())}const R=S(e.homePosition.x,e.homePosition.z);if(l.fillStyle="#f59e0b",l.beginPath(),l.arc(R.x,R.y,6,0,Math.PI*2),l.fill(),l.fillStyle="#0b111c",l.font="bold 8px -apple-system, sans-serif",l.fillText("H",R.x,R.y+.5),Math.hypot(e.windVector.x,e.windVector.z)>.4){const C=e.windVector.x*g-e.windVector.z*v,L=e.windVector.x*v+e.windVector.z*g,w=Math.atan2(L,C);l.save(),l.translate(h,d),l.rotate(w),l.strokeStyle="rgba(103, 232, 249, 0.72)",l.lineWidth=1.6,l.beginPath(),l.moveTo(-14,0),l.lineTo(14,0),l.lineTo(9,-3.5),l.moveTo(14,0),l.lineTo(9,3.5),l.stroke(),l.restore()}l.fillStyle="#38bdf8",l.beginPath(),l.moveTo(h,d-7),l.lineTo(h+5,d+5),l.lineTo(h,d+2.5),l.lineTo(h-5,d+5),l.closePath(),l.fill(),l.restore()}}class mg{constructor(t,e,n){T(this,"root");T(this,"callbacks");T(this,"env");T(this,"settingsOpen",!1);T(this,"builderOpen",!1);T(this,"toastTimeout",null);T(this,"miniMap");T(this,"histogram");T(this,"elModeBtns");T(this,"elCamBtns");T(this,"elProfileSelect");T(this,"elScenarioSelect");T(this,"elRthBtn");T(this,"elPauseBtn");T(this,"elCtrlDot");T(this,"elCtrlLabel");T(this,"elRotGrid");T(this,"elHorizonSvg");T(this,"elHorizonGroup");T(this,"elGimbalBadge");T(this,"elGimbalVal");T(this,"elGimbalThumb");T(this,"elWaypoint");T(this,"elWaypointLabel");T(this,"elCourseGate");T(this,"elCourseTime");T(this,"elCourseBest");T(this,"elCourseGhost");T(this,"elCourseLanding");T(this,"elAlt");T(this,"elSpd");T(this,"elSpdMph");T(this,"elVspd");T(this,"elDist");T(this,"elHomeArrow");T(this,"elWind");T(this,"elBattLabel");T(this,"elBattHealth");T(this,"elBattPct");T(this,"elBattFill");T(this,"elBattVolts");T(this,"elBattAmps");T(this,"elBattTemp");T(this,"elFlightTime");T(this,"elStickOverlay");T(this,"elLeftDot");T(this,"elRightDot");T(this,"elKbHint");T(this,"elCrashBanner");T(this,"elCrashReason");T(this,"elArmBanner");T(this,"elArmProgressFill");T(this,"elRthBanner");T(this,"elRthPhase");T(this,"elPauseBanner");T(this,"elToast");T(this,"elToastTitle");T(this,"elToastSub");T(this,"elSettingsHost");T(this,"elCinePanel");T(this,"elCineTitle");T(this,"elCinePct");T(this,"elCineBar");T(this,"elCineFrame");T(this,"elCineSmooth");T(this,"elCinePath");T(this,"elCineTip");T(this,"elCineFramingBox");T(this,"elCineSubjectMarker");T(this,"elCineScorecard");T(this,"elCineScoreGrade");T(this,"elCineScoreTitle");T(this,"elCineScoreBreakdown");T(this,"elCamOsd");T(this,"elOsdIso");T(this,"elOsdShutter");T(this,"elOsdNdBtn");T(this,"elOsdWeatherBtn");T(this,"elOsdEv");T(this,"elPeopleWarn");T(this,"elPeopleWave");T(this,"elPropwashPill");T(this,"elBuilderBtn");T(this,"elBuilderBar");T(this,"elBuilderCount");T(this,"elRecBtn");T(this,"elPhotoBtn");T(this,"elReplayBtn");T(this,"elTrackBtn");T(this,"elZebraOverlay");T(this,"elShutterFlash");T(this,"elActiveTrackBox");T(this,"elActiveTrackLabel");T(this,"elReplayBar");T(this,"elReplayFill");T(this,"elReplayTime");T(this,"elReplaySlowBtn");T(this,"tmpEuler",new de(0,0,0,"YXZ"));this.root=t,this.env={...e},this.callbacks=n,this.buildDOM()}buildDOM(){var t,e,n,i,s,o,a,l,c,h,d,u,p,g,v,m,f,x,S,_,R,A,C,L,w;this.root.innerHTML=`
      <div class="zebra-overlay" id="hud-zebra" style="display:none;"></div>
      <div class="shutter-flash" id="hud-shutter-flash"></div>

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
      <div class="activetrack-box" id="hud-activetrack-box" style="display:none;">
        <div class="activetrack-label" id="hud-activetrack-label">ACTIVETRACK</div>
      </div>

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
              <option value="avata">DJI Avata (1st Gen)</option>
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
              <option value="bando">Indoor Bando Warehouse (8 Gates)</option>
              <option value="mountain">Mountain Ridge &amp; Waterfall Dive</option>
              <option value="night_city">Night City Skyline</option>
              <option value="cinematic">Cinematic Orbit &amp; Alley</option>
            </select>
            <button class="hud-btn cine-academy-btn" id="hud-cine-btn" title="Interactive Cinematic Shot Lessons">Cine Academy</button>
            <button class="hud-btn" id="hud-builder-btn" title="Drop custom gates, dive rings &amp; pads anywhere">Build</button>
          </div>

          <div class="hud-group hud-interactive">
            <button class="controller-pill" id="hud-ctrl-pill" title="Open DJI Controller Calibration">
              <span class="status-dot" id="hud-ctrl-dot"></span>
              <span id="hud-ctrl-label">Keyboard</span>
            </button>
            <button class="hud-btn" id="hud-flip-btn" title="Easy ACRO Flip (F=Front, G=Back, V=Roll)">Flip</button>
            <button class="hud-btn" id="hud-drift-btn" title="DJI Avata 2 Easy-ACRO 180° Drift (B)">180° Drift</button>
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
            <button class="hud-btn" id="hud-osd-rec" style="padding:2px 8px;font-size:11px;border:1px solid rgba(239,68,68,0.45);color:#f87171;" title="Record 60fps .webm Flight Video"><span class="rec-dot"></span>REC</button>
            <button class="hud-btn" id="hud-osd-photo" style="padding:2px 7px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Capture .png Drone Photo">📷</button>
            <button class="hud-btn" id="hud-osd-replay" style="padding:2px 8px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Instant 30s Flight Replay">Replay</button>
            <button class="hud-btn" id="hud-osd-track" style="padding:2px 8px;font-size:11px;border:1px solid rgba(34,197,94,0.4);color:#86efac;" title="Lock DJI ActiveTrack onto nearest moving car/boat">Track</button>
            <span id="hud-osd-shutter">1/120</span>
            <span id="hud-osd-iso">ISO 100</span>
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
            <div class="course-row"><span class="course-label">Ghost</span><span id="hud-course-ghost">--</span></div>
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

      <!-- Instant 30s Flight Replay Controls -->
      <div class="replay-bar hud-interactive" id="hud-replay-bar" style="display:none;">
        <strong style="font-size:11px;color:#38bdf8;letter-spacing:0.06em;">REPLAY</strong>
        <div class="cine-progress-bg" style="flex:1;margin:0;">
          <div class="cine-progress-fill" id="hud-replay-fill" style="width:0%;"></div>
        </div>
        <span style="font-family:var(--font-mono);font-size:11px;" id="hud-replay-time">0.0s</span>
        <button class="secondary-btn" id="hud-replay-slow" style="padding:4px 8px;font-size:11px;">0.5×</button>
        <button class="primary-btn" id="hud-replay-exit" style="padding:4px 10px;font-size:11px;">Exit</button>
      </div>

      <!-- Custom 3D Course Builder Toolbar -->
      <div class="builder-toolbar hud-interactive" id="hud-builder-bar" style="display:none;">
        <span style="font-size:11px;font-weight:800;color:#d8b4fe;margin-right:4px;">BUILDER (<span id="hud-builder-count">0</span>)</span>
        <button class="primary-btn" id="bld-gate" style="padding:5px 10px;font-size:11px;">+ Gate Here</button>
        <button class="primary-btn" id="bld-ring" style="padding:5px 10px;font-size:11px;background:#a855f7;color:#fff;">+ Dive Ring Here</button>
        <button class="secondary-btn" id="bld-pad" style="padding:5px 10px;font-size:11px;">+ Pad Below</button>
        <button class="secondary-btn" id="bld-undo" style="padding:5px 9px;font-size:11px;">Undo</button>
        <button class="secondary-btn" id="bld-clear" style="padding:5px 9px;font-size:11px;">Clear</button>
        <button class="secondary-btn" id="bld-share" style="padding:5px 10px;font-size:11px;border-color:#38bdf8;color:#38bdf8;">Copy Share URL</button>
        <button class="secondary-btn" id="bld-close" style="padding:5px 9px;font-size:11px;">Done</button>
      </div>

      <!-- Bottom Telemetry, Sticks & Power -->
      <div class="hud-bottom">
        <div class="bottom-left-stack">
          <canvas class="minimap-canvas" id="hud-minimap"></canvas>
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

        <div class="bottom-right-stack">
          <canvas class="histogram-canvas" id="hud-histogram" title="Live Luminance Histogram (Red = Clipped Highlights)"></canvas>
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
      </div>

      <div id="hud-settings-host"></div>
    `,this.elModeBtns=this.root.querySelectorAll("[data-mode]"),this.elCamBtns=this.root.querySelectorAll("[data-cam]"),this.elProfileSelect=this.root.querySelector("#hud-profile"),this.elScenarioSelect=this.root.querySelector("#hud-scenario"),this.elRthBtn=this.root.querySelector("#hud-rth-btn"),this.elPauseBtn=this.root.querySelector("#hud-pause-btn"),this.elCtrlDot=this.root.querySelector("#hud-ctrl-dot"),this.elCtrlLabel=this.root.querySelector("#hud-ctrl-label"),this.elRotGrid=this.root.querySelector("#hud-rot"),this.elHorizonSvg=this.root.querySelector("#hud-horizon"),this.elHorizonGroup=this.root.querySelector("#hud-horizon-group"),this.elGimbalBadge=this.root.querySelector("#hud-gimbal"),this.elGimbalVal=this.root.querySelector("#hud-gimbal-val"),this.elGimbalThumb=this.root.querySelector("#hud-gimbal-thumb"),this.elWaypoint=this.root.querySelector("#hud-waypoint"),this.elWaypointLabel=this.root.querySelector("#hud-waypoint-label"),this.elCourseGate=this.root.querySelector("#hud-course-gate"),this.elCourseTime=this.root.querySelector("#hud-course-time"),this.elCourseBest=this.root.querySelector("#hud-course-best"),this.elCourseGhost=this.root.querySelector("#hud-course-ghost"),this.elCourseLanding=this.root.querySelector("#hud-course-landing"),this.elAlt=this.root.querySelector("#t-alt"),this.elSpd=this.root.querySelector("#t-spd"),this.elSpdMph=this.root.querySelector("#t-spd-mph"),this.elVspd=this.root.querySelector("#t-vspd"),this.elDist=this.root.querySelector("#t-dist"),this.elHomeArrow=this.root.querySelector("#t-home-arrow"),this.elWind=this.root.querySelector("#t-wind"),this.elBattLabel=this.root.querySelector("#t-batt-label"),this.elBattHealth=this.root.querySelector("#t-batt-health"),this.elBattPct=this.root.querySelector("#t-batt-pct"),this.elBattFill=this.root.querySelector("#t-batt-fill"),this.elBattVolts=this.root.querySelector("#t-batt-volts"),this.elBattAmps=this.root.querySelector("#t-batt-amps"),this.elBattTemp=this.root.querySelector("#t-batt-temp"),this.elFlightTime=this.root.querySelector("#t-flight-time"),this.elStickOverlay=this.root.querySelector("#hud-stick-overlay"),this.elLeftDot=this.root.querySelector("#stick-left-dot"),this.elRightDot=this.root.querySelector("#stick-right-dot"),this.elKbHint=this.root.querySelector("#hud-kb-hint"),this.elCrashBanner=this.root.querySelector("#hud-crash-banner"),this.elCrashReason=this.root.querySelector("#hud-crash-reason"),this.elArmBanner=this.root.querySelector("#hud-arm-banner"),this.elArmProgressFill=this.root.querySelector("#hud-arm-fill"),this.elRthBanner=this.root.querySelector("#hud-rth-banner"),this.elRthPhase=this.root.querySelector("#hud-rth-phase"),this.elPauseBanner=this.root.querySelector("#hud-pause-banner"),this.elToast=this.root.querySelector("#hud-toast"),this.elToastTitle=this.root.querySelector("#hud-toast-title"),this.elToastSub=this.root.querySelector("#hud-toast-sub"),this.elSettingsHost=this.root.querySelector("#hud-settings-host"),this.elCinePanel=this.root.querySelector("#hud-cine-panel"),this.elCineTitle=this.root.querySelector("#hud-cine-title"),this.elCinePct=this.root.querySelector("#hud-cine-pct"),this.elCineBar=this.root.querySelector("#hud-cine-bar"),this.elCineFrame=this.root.querySelector("#hud-cine-frame"),this.elCineSmooth=this.root.querySelector("#hud-cine-smooth"),this.elCinePath=this.root.querySelector("#hud-cine-path"),this.elCineTip=this.root.querySelector("#hud-cine-tip"),this.elCineFramingBox=this.root.querySelector("#hud-cine-framebox"),this.elCineSubjectMarker=this.root.querySelector("#hud-cine-subject"),this.elCineScorecard=this.root.querySelector("#hud-cine-scorecard"),this.elCineScoreGrade=this.root.querySelector("#hud-cine-score-grade"),this.elCineScoreTitle=this.root.querySelector("#hud-cine-score-title"),this.elCineScoreBreakdown=this.root.querySelector("#hud-cine-score-breakdown"),this.elCamOsd=this.root.querySelector("#hud-cam-osd"),this.elOsdIso=this.root.querySelector("#hud-osd-iso"),this.elOsdShutter=this.root.querySelector("#hud-osd-shutter"),this.elOsdNdBtn=this.root.querySelector("#hud-osd-nd"),this.elOsdWeatherBtn=this.root.querySelector("#hud-osd-weather"),this.elOsdEv=this.root.querySelector("#hud-osd-ev"),this.elPeopleWarn=this.root.querySelector("#hud-people-warn"),this.elPeopleWave=this.root.querySelector("#hud-people-wave"),this.elPropwashPill=this.root.querySelector("#hud-propwash"),this.elBuilderBtn=this.root.querySelector("#hud-builder-btn"),this.elBuilderBar=this.root.querySelector("#hud-builder-bar"),this.elBuilderCount=this.root.querySelector("#hud-builder-count"),this.elRecBtn=this.root.querySelector("#hud-osd-rec"),this.elPhotoBtn=this.root.querySelector("#hud-osd-photo"),this.elReplayBtn=this.root.querySelector("#hud-osd-replay"),this.elTrackBtn=this.root.querySelector("#hud-osd-track"),this.elZebraOverlay=this.root.querySelector("#hud-zebra"),this.elShutterFlash=this.root.querySelector("#hud-shutter-flash"),this.elActiveTrackBox=this.root.querySelector("#hud-activetrack-box"),this.elActiveTrackLabel=this.root.querySelector("#hud-activetrack-label"),this.elReplayBar=this.root.querySelector("#hud-replay-bar"),this.elReplayFill=this.root.querySelector("#hud-replay-fill"),this.elReplayTime=this.root.querySelector("#hud-replay-time"),this.elReplaySlowBtn=this.root.querySelector("#hud-replay-slow"),this.miniMap=new fg(this.root.querySelector("#hud-minimap")),this.histogram=new Km(this.root.querySelector("#hud-histogram")),this.elModeBtns.forEach(M=>{M.addEventListener("click",()=>{this.callbacks.onFlightMode(M.dataset.mode)})}),this.elCamBtns.forEach(M=>{M.addEventListener("click",()=>{this.callbacks.onCameraMode(M.dataset.cam)})}),this.elOsdNdBtn.addEventListener("click",()=>{const M=["none","nd8","nd16","nd32","nd64"],D=M[(M.indexOf(this.env.ndFilter)+1)%M.length];this.env.ndFilter=D,this.callbacks.onEnvChanged({...this.env})}),this.elOsdWeatherBtn.addEventListener("click",()=>{const M=["bright_sun","partly_cloudy","overcast","rain","snow"],D=M[(M.indexOf(this.env.weather)+1)%M.length];this.env.weather=D;const z={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=z[D],this.callbacks.onEnvChanged({...this.env})}),this.elProfileSelect.addEventListener("change",()=>{this.env.droneProfile=this.elProfileSelect.value,this.callbacks.onEnvChanged({...this.env})}),this.elScenarioSelect.addEventListener("change",()=>{this.callbacks.onScenario(this.elScenarioSelect.value)}),(t=this.root.querySelector("#hud-flip-btn"))==null||t.addEventListener("click",()=>this.callbacks.onQuickFlip()),(e=this.root.querySelector("#hud-drift-btn"))==null||e.addEventListener("click",()=>this.callbacks.onDrift180()),this.elRthBtn.addEventListener("click",()=>this.callbacks.onToggleRTH()),(n=this.root.querySelector("#hud-rth-cancel"))==null||n.addEventListener("click",()=>this.callbacks.onToggleRTH()),(i=this.root.querySelector("#hud-arm-btn"))==null||i.addEventListener("click",()=>this.callbacks.onArmMotors()),(s=this.root.querySelector("#hud-reset-btn"))==null||s.addEventListener("click",()=>this.callbacks.onReset()),(o=this.root.querySelector("#hud-crash-turtle"))==null||o.addEventListener("click",()=>this.callbacks.onTurtleFlip()),(a=this.root.querySelector("#hud-crash-reset"))==null||a.addEventListener("click",()=>this.callbacks.onReset()),this.elPauseBtn.addEventListener("click",()=>this.callbacks.onTogglePause()),(l=this.root.querySelector("#hud-pause-resume"))==null||l.addEventListener("click",()=>this.callbacks.onTogglePause()),(c=this.root.querySelector("#hud-cal-btn"))==null||c.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(h=this.root.querySelector("#hud-ctrl-pill"))==null||h.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(d=this.root.querySelector("#hud-settings-btn"))==null||d.addEventListener("click",()=>this.toggleSettings()),(u=this.root.querySelector("#hud-cine-btn"))==null||u.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(p=this.root.querySelector("#hud-cine-lessons"))==null||p.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(g=this.root.querySelector("#hud-cine-restart"))==null||g.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(v=this.root.querySelector("#hud-cine-sc-retry"))==null||v.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(m=this.root.querySelector("#hud-cine-sc-next"))==null||m.addEventListener("click",()=>this.callbacks.onNextCineLesson()),(f=this.root.querySelector("#hud-cine-exit"))==null||f.addEventListener("click",()=>this.callbacks.onExitCineLesson()),this.elRecBtn.addEventListener("click",()=>this.callbacks.onToggleRecordVideo()),this.elPhotoBtn.addEventListener("click",()=>this.callbacks.onCapturePhoto()),this.elReplayBtn.addEventListener("click",()=>this.callbacks.onToggleReplay()),this.elTrackBtn.addEventListener("click",()=>this.callbacks.onToggleActiveTrack()),this.elReplaySlowBtn.addEventListener("click",()=>this.callbacks.onToggleReplaySlowMo()),(x=this.root.querySelector("#hud-replay-exit"))==null||x.addEventListener("click",()=>this.callbacks.onToggleReplay()),this.elBuilderBtn.addEventListener("click",()=>{this.builderOpen=!this.builderOpen,this.elBuilderBar.style.display=this.builderOpen?"flex":"none",this.elBuilderBtn.className=this.builderOpen?"hud-btn active":"hud-btn"}),(S=this.root.querySelector("#bld-gate"))==null||S.addEventListener("click",()=>this.callbacks.onBuilderPlace("g")),(_=this.root.querySelector("#bld-ring"))==null||_.addEventListener("click",()=>this.callbacks.onBuilderPlace("r")),(R=this.root.querySelector("#bld-pad"))==null||R.addEventListener("click",()=>this.callbacks.onBuilderPlace("p")),(A=this.root.querySelector("#bld-undo"))==null||A.addEventListener("click",()=>this.callbacks.onBuilderUndo()),(C=this.root.querySelector("#bld-clear"))==null||C.addEventListener("click",()=>this.callbacks.onBuilderClear()),(L=this.root.querySelector("#bld-share"))==null||L.addEventListener("click",()=>this.callbacks.onBuilderShare()),(w=this.root.querySelector("#bld-close"))==null||w.addEventListener("click",()=>{this.builderOpen=!1,this.elBuilderBar.style.display="none",this.elBuilderBtn.className="hud-btn"})}triggerShutterFlash(){this.elShutterFlash.style.opacity="0.82",window.setTimeout(()=>{this.elShutterFlash.style.opacity="0"},85)}showToast(t,e){this.elToastTitle.textContent=t,this.elToastSub.textContent=e,this.elToast.style.display="block",this.elToast.style.opacity="1",this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.elToast.style.opacity="0",window.setTimeout(()=>{this.elToast.style.display="none"},260)},2400)}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.renderSettingsDrawer()}renderSettingsDrawer(){var i,s,o,a,l,c,h,d,u;if(!this.settingsOpen){this.elSettingsHost.innerHTML="";return}const t=this.env;this.elSettingsHost.innerHTML=`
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

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>DJI Fly Mini-Map Radar</span>
          <input type="checkbox" id="set-minimap" ${t.showMiniMap?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Live Luminance Histogram</span>
          <input type="checkbox" id="set-hist" ${t.showHistogram?"checked":""} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Overexposure Zebra Warnings</span>
          <input type="checkbox" id="set-zebras" ${t.showZebras?"checked":""} />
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
    `;const e=()=>this.callbacks.onEnvChanged({...this.env});(i=this.elSettingsHost.querySelector("#set-close"))==null||i.addEventListener("click",()=>{this.settingsOpen=!1,this.renderSettingsDrawer()}),(s=this.elSettingsHost.querySelector("#set-weather"))==null||s.addEventListener("change",p=>{this.env.weather=p.target.value;const g={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=g[this.env.weather];const v=this.elSettingsHost.querySelector("#set-temp"),m=this.elSettingsHost.querySelector("#set-temp-val");v&&(v.value=String(this.env.ambientTempC)),m&&(m.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(o=this.elSettingsHost.querySelector("#set-temp"))==null||o.addEventListener("input",p=>{this.env.ambientTempC=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-temp-val");g&&(g.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(a=this.elSettingsHost.querySelector("#set-nd"))==null||a.addEventListener("change",p=>{this.env.ndFilter=p.target.value,e()}),(l=this.elSettingsHost.querySelector("#set-tod"))==null||l.addEventListener("change",p=>{this.env.timeOfDay=p.target.value,e()}),(c=this.elSettingsHost.querySelector("#set-wind"))==null||c.addEventListener("input",p=>{this.env.windSpeed=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wind-val");g&&(g.textContent=`${this.env.windSpeed.toFixed(1)} m/s`),e()}),(h=this.elSettingsHost.querySelector("#set-wdir"))==null||h.addEventListener("input",p=>{this.env.windDirectionDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wdir-val");g&&(g.textContent=`${Math.round(this.env.windDirectionDeg)}°`),e()}),(d=this.elSettingsHost.querySelector("#set-tilt"))==null||d.addEventListener("input",p=>{this.env.fpvCameraTiltDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-tilt-val");g&&(g.textContent=`${Math.round(this.env.fpvCameraTiltDeg)}°`),e()}),(u=this.elSettingsHost.querySelector("#set-vol"))==null||u.addEventListener("input",p=>{this.env.soundVolume=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-vol-val");g&&(g.textContent=`${Math.round(this.env.soundVolume*100)}%`),e()});const n=(p,g)=>{var v;(v=this.elSettingsHost.querySelector(p))==null||v.addEventListener("change",m=>{this.env[g]=m.target.checked,e()})};n("#set-gusts","windGusts"),n("#set-batt","batterySimulation"),n("#set-csc","requireCscArm"),n("#set-horizon","showArtificialHorizon"),n("#set-rot","showRuleOfThirds"),n("#set-sticks","showStickOverlay"),n("#set-trail","showFlightTrail"),n("#set-minimap","showMiniMap"),n("#set-hist","showHistogram"),n("#set-zebras","showZebras"),n("#set-sound","soundEnabled")}update(t){const{state:e,cameraMode:n,input:i,gamepad:s,stickMode:o,course:a,env:l,paused:c,activeGateScreenPos:h,cineCoach:d,cineSubjectScreenPos:u,propwashIntensity:p,armHoldProgress:g,exposure:v,peopleTooClose:m,peopleWaving:f,gates:x,pads:S,peopleMarkers:_,vehicleMarkers:R,customItemCount:A,isRecordingVideo:C,recordElapsedSec:L,replay:w,ghostActive:M,ghostDistanceM:D,activeTrack:z,sourceCanvas:B,dt:V}=t;this.env=l,this.elModeBtns.forEach(wt=>{const I=wt.dataset.mode;wt.className=I===e.flightMode?`hud-btn active-${I}`:"hud-btn"}),this.elCamBtns.forEach(wt=>{const I=wt.dataset.cam;wt.className=I===n?"hud-btn active":"hud-btn"}),this.elProfileSelect.value!==l.droneProfile&&(this.elProfileSelect.value=l.droneProfile),this.elScenarioSelect.value!==a.scenario&&(this.elScenarioSelect.value=a.scenario),this.elRthBtn.className=e.rthActive?"hud-btn warn-active":"hud-btn",this.elPauseBtn.textContent=c?"Resume":"Pause",s.connected?(this.elCtrlDot.className="status-dot connected",this.elCtrlLabel.textContent=s.isDJI?"DJI RC Connected":"Gamepad Connected"):(this.elCtrlDot.className="status-dot",this.elCtrlLabel.textContent="Keyboard (Plug DJI RC)");const Y=n==="fpv";if(this.elRotGrid.style.display=l.showRuleOfThirds&&Y?"block":"none",this.elHorizonSvg.style.display=l.showArtificialHorizon&&Y?"block":"none",this.elGimbalBadge.style.display="flex",this.elCamOsd.style.display="flex",this.elOsdShutter.textContent=v.shutterLabel,this.elOsdIso.textContent=a.scenario==="night_city"?"ISO 1600":"ISO 100",this.elOsdNdBtn.textContent=v.ndLabel,this.elOsdWeatherBtn.textContent=tc[l.weather],this.elBuilderCount.textContent=String(A),this.miniMap.update({visible:l.showMiniMap,state:e,gates:x,activeGateIndex:a.activeGateIndex,pads:S,people:_,vehicles:R}),this.histogram.update(V,l.showHistogram,B,v.toneMappingExposure),this.elZebraOverlay.style.display=l.showZebras&&v.status==="over"&&n==="fpv"?"block":"none",C){const wt=Math.floor(L/60),I=Math.floor(L%60);this.elRecBtn.innerHTML=`<span class="rec-dot"></span>${String(wt).padStart(2,"0")}:${String(I).padStart(2,"0")}`,this.elRecBtn.className="hud-btn rec-btn-active"}else this.elRecBtn.innerHTML='<span class="rec-dot"></span>REC',this.elRecBtn.className="hud-btn";const W=!!(z!=null&&z.active);if(this.elTrackBtn.className=W?"hud-btn active-normal":"hud-btn",z&&z.active&&z.visible?(this.elActiveTrackBox.style.display="block",this.elActiveTrackBox.style.left=`${z.x}px`,this.elActiveTrackBox.style.top=`${z.y}px`,this.elActiveTrackLabel.textContent=`TRACK · ${z.label} · ${Math.round(z.distanceM)}m`):this.elActiveTrackBox.style.display="none",this.elReplayBtn.className=w.active?"hud-btn active":"hud-btn",this.elReplayBar.style.display=w.active?"flex":"none",w.active&&(this.elReplayFill.style.width=`${Math.round(w.progress*100)}%`,this.elReplayTime.textContent=`${w.currentSec.toFixed(1)}s / ${w.durationSec.toFixed(1)}s`,this.elReplaySlowBtn.textContent=w.slowMo?"0.5× ON":"0.5×"),this.elCourseGhost.textContent=M?`LIVE (${D!==null?`${D.toFixed(1)}m`:"--"})`:a.bestLapTimeSec!==null?"READY":"--",v.status==="over"?(this.elOsdEv.textContent=`${v.evLabel} OVER (Try ${Xs[v.recommendedNd]})`,this.elOsdEv.style.color="#f87171"):v.status==="under"?(this.elOsdEv.textContent=`${v.evLabel} DARK (Try ${Xs[v.recommendedNd]})`,this.elOsdEv.style.color="#fbbf24"):(this.elOsdEv.textContent=`${v.evLabel} OPTIMAL`,this.elOsdEv.style.color="#4ade80"),this.elPropwashPill.style.display=p>.25?"inline":"none",this.elPeopleWarn.style.display=m?"inline":"none",this.elPeopleWave.style.display=!m&&f?"inline":"none",l.showArtificialHorizon&&Y){this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const wt=q.radToDeg(this.tmpEuler.x),I=q.radToDeg(this.tmpEuler.z),Te=q.clamp(wt*3,-110,110);this.elHorizonGroup.setAttribute("transform",`rotate(${(-I).toFixed(1)}) translate(0 ${Te.toFixed(1)})`)}const K=Math.round(e.gimbalPitchDeg);this.elGimbalVal.textContent=`${K>0?"+":""}${K}°`;const N=q.clamp(q.mapLinear(e.gimbalPitchDeg,45,-90,0,100),0,100);this.elGimbalThumb.style.top=`${N}%`,h&&h.visible?(this.elWaypoint.style.display="flex",this.elWaypoint.style.left=`${h.x}px`,this.elWaypoint.style.top=`${h.y}px`,this.elWaypointLabel.textContent=`${h.label} · ${Math.round(h.distance)}m`):this.elWaypoint.style.display="none",this.elCourseGate.textContent=a.totalGates>0?`${a.activeGateIndex+1} / ${a.totalGates}`:"--",this.elCourseTime.textContent=`${a.currentLapTimeSec.toFixed(2)}s`,this.elCourseBest.textContent=a.bestLapTimeSec!==null?`${a.bestLapTimeSec.toFixed(2)}s`:"--",this.elCourseLanding.textContent=a.lastLandingScore!==null?`${a.lastLandingScore}% (Best ${a.bestLandingScore}%)`:"--";const tt=Math.max(0,e.position.y-.12),rt=Math.hypot(e.velocity.x,e.velocity.z),mt=e.homePosition.x-e.position.x,Pt=e.homePosition.z-e.position.z,Jt=Math.hypot(mt,Pt);this.elAlt.textContent=tt.toFixed(1),this.elSpd.textContent=rt.toFixed(1),this.elSpdMph.textContent=`(${Math.round(rt*2.23694)} mph)`,this.elVspd.textContent=`${e.velocity.y>=0?"+":""}${e.velocity.y.toFixed(1)}`,this.elDist.textContent=Jt.toFixed(1),this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const j=Math.atan2(-mt,-Pt),st=q.radToDeg(this.tmpEuler.y-j);this.elHomeArrow.style.transform=`rotate(${st.toFixed(0)}deg)`;const pt=Math.hypot(e.windVector.x,e.windVector.z);this.elWind.textContent=l.windSpeed<.1?"Calm (0.0 m/s)":`${pt.toFixed(1)} m/s · ${String(Math.round(l.windDirectionDeg)).padStart(3,"0")}°`;const ot=$i[l.droneProfile];this.elBattLabel.textContent=ot.batteryLabel,this.elBattHealth.textContent=e.batteryHealthLabel,this.elBattHealth.style.color=e.batteryHealthLabel==="OPTIMAL"?"#4ade80":e.batteryHealthLabel==="COLD BATT"?"#67e8f9":e.batteryHealthLabel==="WIND LOAD"?"#fbbf24":"#f87171";const bt=Math.round(e.batteryPercent);this.elBattPct.textContent=`${bt}%`,this.elBattFill.style.width=`${bt}%`;const Gt=bt>35?"#22c55e":bt>18?"#f59e0b":"#ef4444";this.elBattFill.style.backgroundColor=Gt,this.elBattPct.style.color=Gt,this.elBattVolts.textContent=`${e.batteryVoltage.toFixed(1)}V`,this.elBattAmps.textContent=`${e.currentAmps.toFixed(1)}A`,this.elBattTemp.textContent=`${Math.round(e.batteryTempC)}°C`;const St=Math.floor(e.estimatedRemainingSec/60),ne=Math.floor(e.estimatedRemainingSec%60);this.elFlightTime.textContent=`~${String(St).padStart(2,"0")}:${String(ne).padStart(2,"0")} left`,this.elStickOverlay.style.display=l.showStickOverlay?"flex":"none",l.showStickOverlay&&(this.elLeftDot.style.left=`${(i.leftStickX+1)*.5*100}%`,this.elLeftDot.style.top=`${(1-i.leftStickY)*.5*100}%`,this.elRightDot.style.left=`${(i.rightStickX+1)*.5*100}%`,this.elRightDot.style.top=`${(1-i.rightStickY)*.5*100}%`,this.elKbHint.textContent=i.source==="gamepad"?`${o.toUpperCase()} · ${s.isDJI?"DJI RC Active":"Gamepad Active"} · Press Calibrate to customize`:"W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset"),this.elCrashBanner.style.display=e.crashed?"block":"none",e.crashed&&(this.elCrashReason.textContent=e.crashReason||"Impact detected"),this.elRthBanner.style.display=e.rthActive&&!e.crashed?"block":"none",e.rthActive&&(this.elRthPhase.textContent=e.rthPhase==="ascending"?"Climbing to safe altitude (26m)...":e.rthPhase==="returning"?"Returning to Home Pad...":"Landing gently..."),this.elPauseBanner.style.display=c&&!e.crashed?"block":"none";const Vt=!e.armed&&!e.crashed&&!c;if(this.elArmBanner.style.display=Vt?"block":"none",Vt&&(this.elArmProgressFill.style.width=`${Math.round(g*100)}%`),d.active&&d.lesson){this.elCinePanel.style.display="block",this.elCineTitle.textContent=d.lesson.title;const wt=Math.round(d.progress*100);this.elCinePct.textContent=`${wt}%`,this.elCineBar.style.width=`${wt}%`,this.elCineFrame.textContent=`${d.framingScore}%`,this.elCineSmooth.textContent=`${d.smoothnessScore}%`,this.elCinePath.textContent=`${d.pathScore}%`,this.elCineTip.textContent=d.liveTip,this.elCineTip.className=`cine-tip-box ${d.framingQuality}`;const I=!d.completed&&n==="fpv"&&d.lesson.gimbalTargetStartDeg===void 0;this.elCineFramingBox.style.display=I?"block":"none",this.elCineFramingBox.className=`cine-framing-box ${d.framingQuality}`,I&&u&&u.visible?(this.elCineSubjectMarker.style.display="block",this.elCineSubjectMarker.style.left=`${u.x}px`,this.elCineSubjectMarker.style.top=`${u.y}px`):this.elCineSubjectMarker.style.display="none",d.completed&&!e.crashed?(this.elCineScorecard.style.display="block",this.elCineScoreGrade.textContent=d.grade??"A",this.elCineScoreTitle.textContent=`${d.lesson.title} · ${d.overallScore}%`,this.elCineScoreBreakdown.textContent=`Framing ${d.framingScore}% · Smooth ${d.smoothnessScore}% · Path ${d.pathScore}%`):this.elCineScorecard.style.display="none"}else this.elCinePanel.style.display="none",this.elCineFramingBox.style.display="none",this.elCineSubjectMarker.style.display="none",this.elCineScorecard.style.display="none"}}class gg{constructor(t,e,n="avata2"){T(this,"group",new ve);T(this,"gimbalPivot",new ve);T(this,"trailLine");T(this,"airframeRoot",new ve);T(this,"carbonMap");T(this,"propBlurTex");T(this,"propellers",[]);T(this,"propDiscs",[]);T(this,"rearLedMat");T(this,"batteryLedMats",[]);T(this,"currentProfile","avata2");T(this,"trailPositions");T(this,"maxTrailPoints",220);T(this,"trailCount",0);T(this,"trailTimer",0);this.carbonMap=e,this.propBlurTex=this.createPropBlurTexture(),this.group.add(this.airframeRoot),this.group.add(this.gimbalPivot),this.buildProfileMesh(n),t.add(this.group),this.trailPositions=new Float32Array(this.maxTrailPoints*3);const i=new me;i.setAttribute("position",new Ie(this.trailPositions,3)),i.setDrawRange(0,0);const s=new No({color:3718648,transparent:!0,opacity:.72});this.trailLine=new zl(i,s),this.trailLine.frustumCulled=!1,t.add(this.trailLine)}createPropBlurTexture(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=256/2,s=256/2,o=n.createRadialGradient(i,s,12,i,s,122);o.addColorStop(0,"rgba(30, 36, 46, 0.55)"),o.addColorStop(.22,"rgba(60, 72, 88, 0.25)"),o.addColorStop(.78,"rgba(180, 195, 215, 0.14)"),o.addColorStop(.91,"rgba(255, 115, 45, 0.55)"),o.addColorStop(.97,"rgba(255, 115, 45, 0.2)"),o.addColorStop(1,"rgba(255, 115, 45, 0.0)"),n.fillStyle=o,n.beginPath(),n.arc(i,s,124,0,Math.PI*2),n.fill();for(let l=0;l<3;l++){const c=l/3*Math.PI*2;n.fillStyle="rgba(255, 255, 255, 0.12)",n.beginPath(),n.moveTo(i,s),n.arc(i,s,118,c,c+.45),n.closePath(),n.fill()}const a=new $e(e);return a.colorSpace=Se,a}setProfile(t){this.currentProfile!==t&&this.buildProfileMesh(t)}buildProfileMesh(t){for(this.currentProfile=t;this.airframeRoot.children.length>0;)this.airframeRoot.remove(this.airframeRoot.children[0]);for(;this.gimbalPivot.children.length>0;)this.gimbalPivot.remove(this.gimbalPivot.children[0]);this.propellers=[],this.propDiscs=[],this.batteryLedMats=[];const e=t==="avata",n=e||t==="avata2"||t==="neo",i=t==="mini4pro",s=t==="neo"?.78:t==="fpv5"?1.15:e?1.03:1;this.airframeRoot.scale.setScalar(s),this.gimbalPivot.scale.setScalar(s);const o=new Et({color:2501686,map:this.carbonMap??null,roughness:.34,metalness:.45}),a=new Et({color:i?14541803:e?3883598:n?5397094:3094080,roughness:i?.28:.38,metalness:.22}),l=new Et({color:1580066,roughness:.45,metalness:.3}),c=new Et({color:16735770,roughness:.32,metalness:.2}),h=new Et({color:4937059,roughness:.2,metalness:.9}),d=new Et({color:12083754,roughness:.35,metalness:.85}),u=e?.088:n?.072:i?.068:.056,p=e?.142:n?.135:i?.125:.14,g=e?.275:n?.29:i?.27:.28,v=new $(new Dt(p*.92,u*.45,g*.88),l);v.position.set(0,-u*.25,.005),v.castShadow=!0,this.airframeRoot.add(v);const m=new ko(p*.46,g*.56,8,16);m.rotateX(Math.PI/2),m.scale(1.06,.58,1);const f=new $(m,a);f.position.set(0,u*.28,.01),f.castShadow=!0,f.receiveShadow=!0,this.airframeRoot.add(f);const x=new $(new Dt(p*.56,.014,g*.62),o);x.position.set(0,u*.62,.01),x.castShadow=!0,this.airframeRoot.add(x);for(let N=0;N<4;N++){const tt=new $(new Dt(p*.42,.006,.012),l);tt.position.set(0,u*.72,-.055+N*.026),this.airframeRoot.add(tt)}const S=new $(new Dt(p*.72,.014,.026),c);S.position.set(0,u*.42,-g*.44),this.airframeRoot.add(S);const _=new Et({color:725536,roughness:.1,metalness:.9});for(const N of[-.024,.024]){const tt=new $(new fe(.011,.011,.01,12),_);tt.position.set(N,-u*.5,-.02),this.airframeRoot.add(tt)}if(i||n)for(const N of[-.036,.036]){const tt=new $(new rn(.013,12,12),_);tt.position.set(N,u*.24,-g*.47),this.airframeRoot.add(tt)}const R=new $(new Dt(p*.76,u*.85,.115),t==="fpv5"?l:o);R.position.set(0,t==="fpv5"?u*.95:e?u*.56:u*.16,e?g*.14:g*.24),R.castShadow=!0,this.airframeRoot.add(R);for(let N=0;N<4;N++){const tt=new re({color:2293640});this.batteryLedMats.push(tt);const rt=new $(new Dt(.012,.006,.006),tt);rt.position.set(-.024+N*.016,u*.52,g*.44),this.airframeRoot.add(rt)}for(const N of[-.036,.036]){const tt=new $(new fe(.0035,.005,.075,8),l);tt.position.set(N,u*.72,g*.42),tt.rotation.x=.55,tt.rotation.z=N>0?-.25:.25,this.airframeRoot.add(tt)}this.gimbalPivot.position.set(0,-.008*s,-(g*.52)*s);const A=new $(new Dt(.078,.014,.024),l);A.position.set(0,.026,.01);const C=new $(new Dt(.062,.05,.056),l),L=new $(new fe(.022,.024,.028,20),h);L.rotation.x=Math.PI/2,L.position.set(0,0,-.032);const w=new $(new ei(.021,.0035,8,20),c);w.position.set(0,0,-.044);const M=new $(new rn(.017,16,12,0,Math.PI*2,0,Math.PI*.45),new Et({color:728118,emissive:596528,roughness:.06,metalness:.95}));M.rotation.x=-Math.PI/2,M.position.set(0,0,-.037),this.gimbalPivot.add(A,C,L,w,M);const D=n?[{x:-.155,z:-.145,front:!0,cw:!0},{x:.155,z:-.145,front:!0,cw:!1},{x:-.155,z:.145,front:!1,cw:!1},{x:.155,z:.145,front:!1,cw:!0}]:[{x:-.215,z:-.185,front:!0,cw:!0},{x:.215,z:-.185,front:!0,cw:!1},{x:-.205,z:.195,front:!1,cw:!1},{x:.205,z:.195,front:!1,cw:!0}],z=new re({color:2293640});this.rearLedMat=new re({color:16726832});const B=i?2:3,V=n?.095:.125,Y=new Et({color:1580325,roughness:.28,metalness:.35}),W=new Et({color:16739115,roughness:.35,metalness:.15}),K=new js(V*1.03,28);if(K.rotateX(-Math.PI/2),!n)for(const N of[-.085,.085]){const tt=new $(new Dt(.014,.048,.21),o);tt.position.set(N,-.056,.01),tt.castShadow=!0,this.airframeRoot.add(tt)}for(const N of D){const tt=Math.hypot(N.x,N.z),rt=new $(new Dt(n?.022:.028,.018,tt),i?a:o);if(rt.position.set(N.x*.5,-.004,N.z*.5),rt.rotation.y=Math.atan2(N.x,N.z),rt.castShadow=!0,this.airframeRoot.add(rt),n){const St=V+.015,ne=e?.064:.048,Vt=new $(new fe(St,St*.96,ne,28,1,!0),new Et({color:3883597,roughness:.42,metalness:.22,side:Le}));Vt.position.set(N.x,.014,N.z),Vt.castShadow=!0,this.airframeRoot.add(Vt);for(const I of[.038,-.01]){const Te=new $(new ei(St*(I>0?1:.96),.007,8,28),I>0?a:l);Te.rotation.x=Math.PI/2,Te.position.set(N.x,I,N.z),this.airframeRoot.add(Te)}const wt=new $(new Dt(St*1.9,.008,.012),l);wt.position.set(N.x,-.008,N.z),wt.rotation.y=Math.atan2(N.x,N.z)+Math.PI/2,this.airframeRoot.add(wt)}const mt=new $(new fe(.022,.022,.018,16),d);mt.position.set(N.x,.014,N.z);const Pt=new $(new fe(.025,.026,.02,16),h);Pt.position.set(N.x,.026,N.z),Pt.castShadow=!0;const Jt=new $(new cn(.009,.014,12),h);Jt.position.set(N.x,.044,N.z),this.airframeRoot.add(mt,Pt,Jt);const j=new $(new rn(.011,10,10),N.front?z:this.rearLedMat),st=n?1.32:1.08;j.position.set(N.x*st,-.006,N.z*st),this.airframeRoot.add(j);const pt=new ve;pt.position.set(N.x,.039,N.z);const ot=N.cw?.24:-.24;for(let St=0;St<B;St++){const ne=new ve;ne.rotation.y=St/B*Math.PI*2;const Vt=new $(new Dt(V*.92,.0038,.021),Y);Vt.position.set(V*.48,0,0),Vt.rotation.x=ot;const wt=new $(new Dt(.016,.004,.019),W);wt.position.set(V*.93,0,0),wt.rotation.x=ot,ne.add(Vt,wt),pt.add(ne)}pt.userData.spinDir=N.cw?-1:1,this.airframeRoot.add(pt),this.propellers.push(pt);const bt=new re({map:this.propBlurTex,transparent:!0,opacity:0,side:Le,depthWrite:!1}),Gt=new $(K,bt);Gt.position.set(N.x,.041,N.z),this.airframeRoot.add(Gt),this.propDiscs.push(Gt)}}clearTrail(){this.trailCount=0,this.trailLine.geometry.setDrawRange(0,0)}update(t,e,n,i){this.group.visible=i,this.group.position.copy(t.position),this.group.quaternion.copy(t.quaternion),this.gimbalPivot.rotation.x=q.degToRad(t.gimbalPitchDeg);for(let o=0;o<this.propellers.length;o++){const a=t.motorRpms[o],l=this.propellers[o].userData.spinDir;a>.01&&(this.propellers[o].rotation.y+=l*(10+a*105)*e),this.propellers[o].visible=a<.72||t.crashed;const c=this.propDiscs[o].material;c.opacity=t.crashed||a<.06?0:Math.min(.75,a*.85),this.propDiscs[o].rotation.y+=l*a*18*e}const s=Math.ceil(t.batteryPercent/100*4);for(let o=0;o<this.batteryLedMats.length;o++)o<s?this.batteryLedMats[o].color.setHex(t.batteryPercent<20?16726832:2293640):this.batteryLedMats[o].color.setHex(2042167);if(t.crashed)this.rearLedMat.color.setHex(16716049);else if(t.rthActive){const o=Math.floor(performance.now()/220)%2===0;this.rearLedMat.color.setHex(o?16759552:3351040)}else if(t.batteryPercent<20){const o=Math.floor(performance.now()/250)%2===0;this.rearLedMat.color.setHex(o?16720418:2228224)}else t.flightMode==="acro"?this.rearLedMat.color.setHex(16726832):t.flightMode==="sport"?this.rearLedMat.color.setHex(16752394):t.flightMode==="cine"?this.rearLedMat.color.setHex(6607615):this.rearLedMat.color.setHex(3199320);if(this.trailLine.visible=n,n&&!t.grounded&&(this.trailTimer+=e,this.trailTimer>=.04)){if(this.trailTimer=0,this.trailCount<this.maxTrailPoints){const a=this.trailCount*3;this.trailPositions[a]=t.position.x,this.trailPositions[a+1]=t.position.y,this.trailPositions[a+2]=t.position.z,this.trailCount++}else{this.trailPositions.copyWithin(0,3);const a=(this.maxTrailPoints-1)*3;this.trailPositions[a]=t.position.x,this.trailPositions[a+1]=t.position.y,this.trailPositions[a+2]=t.position.z}const o=this.trailLine.geometry.getAttribute("position");o.needsUpdate=!0,this.trailLine.geometry.setDrawRange(0,this.trailCount)}}}const al=[14753096,2450411,16096779,1096065,16317180,9133302];class vg{constructor(t){T(this,"group",new ve);T(this,"vehicles",[]);T(this,"tmpNext",new y);t.add(this.group)}populateForScenario(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);if(this.vehicles=[],t==="night_city"){const e=new tn([new y(5.2,0,26),new y(5.2,0,-40),new y(5.2,0,-122),new y(16,0,-130),new y(46,0,-110),new y(46,0,12)],!0),n=new tn([new y(-5.2,0,-122),new y(-5.2,0,-40),new y(-5.2,0,26),new y(-44,0,18),new y(-44,0,-116)],!0);this.addCar("car-n1","City Cruiser",e,10.5,.05,0),this.addCar("car-n2","Sports Coupe",e,13,.55,1),this.addCar("car-s1","Night Sedan",n,11,.12,2),this.addCar("car-s2","Midnight GT",n,12.5,.62,4)}else if(t==="mountain"){const e=new tn([new y(-28,.08,-55),new y(24,.08,-54),new y(30,.08,-94),new y(-26,.08,-96)],!0);this.addBoat("boat-mtn","Canyon Speedboat",e,9.5,.1)}else if(t==="cinematic"){const e=new tn([new y(-90,.08,-165),new y(90,.08,-168),new y(95,.08,-225),new y(-95,.08,-222)],!0),n=new tn([new y(-46,0,-10),new y(46,0,-10),new y(48,0,-60),new y(0,0,-64),new y(-48,0,-60)],!0);this.addBoat("boat-bay","Coastal Speedboat",e,11.5,.2),this.addCar("car-plaza","Coastal Sports Car",n,9,0,0)}else if(t==="park"){const e=new tn([new y(52,.08,-4),new y(78,.08,-6),new y(78,.08,-44),new y(52,.08,-42)],!0),n=new tn([new y(-34,0,12),new y(32,0,12),new y(32,0,-76),new y(-34,0,-76)],!0);this.addBoat("boat-pond","Lake Speedboat",e,7.5,0),this.addCar("car-park","Park Cruiser",n,8.5,.25,1)}else if(t==="racing"||t==="technical"){const e=new tn([new y(-42,0,18),new y(58,0,18),new y(64,0,-110),new y(-42,0,-110)],!0);this.addCar("car-chase","Track Pace Car",e,12,.1,2)}}addCar(t,e,n,i,s,o){const a=new ve,l=new Et({color:al[o%al.length],roughness:.26,metalness:.55}),c=new Et({color:988970,roughness:.1,metalness:.9}),h=new Et({color:1579035,roughness:.85}),d=new $(new Dt(1.9,.65,4.3),l);d.position.y=.58,d.castShadow=!0,d.receiveShadow=!0;const u=new $(new Dt(1.62,.58,2.2),c);u.position.set(0,1.15,-.15),u.castShadow=!0;const p=new $(new Dt(1.56,.1,1.8),l);p.position.set(0,1.46,-.15);const g=new re({color:16710083}),v=new re({color:15680580});for(const S of[-.62,.62]){const _=new $(new Dt(.34,.16,.08),g);_.position.set(S,.64,2.16);const R=new $(new Dt(.42,.14,.08),v);R.position.set(S,.66,-2.16),a.add(_,R)}const m=[],f=new fe(.34,.34,.26,14);f.rotateZ(Math.PI/2);for(const[S,_]of[[-.96,1.32],[.96,1.32],[-.96,-1.32],[.96,-1.32]]){const R=new $(f,h);R.position.set(S,.34,_),R.castShadow=!0,a.add(R),m.push(R)}a.add(d,u,p);const x=n.getPointAt(s);a.position.copy(x),this.group.add(a),this.vehicles.push({id:t,label:e,kind:"car",group:a,wheels:m,path:n,speedMs:i,t:s,pathLength:Math.max(1,n.getLength()),prevPos:x.clone(),velocity:new y})}addBoat(t,e,n,i,s){const o=new ve,a=new Et({color:16317180,roughness:.24,metalness:.18}),l=new Et({color:14753096,roughness:.3}),c=new Et({color:988970,roughness:.08,metalness:.9}),h=new $(new Dt(2.1,.72,4.6),a);h.position.set(0,.38,-.3),h.castShadow=!0;const d=new $(new cn(1.48,2.2,4),a);d.rotation.x=Math.PI/2,d.rotation.y=Math.PI/4,d.scale.set(1,.48,1),d.position.set(0,.38,3.05),d.castShadow=!0;const u=new $(new Dt(2.16,.16,4.5),l);u.position.set(0,.52,-.3);const p=new $(new Dt(1.65,.5,1.3),c);p.position.set(0,.94,.45),p.rotation.x=-.25;const g=new cn(1.9,6.2,3,1,!0);g.rotateX(-Math.PI/2);const v=new $(g,new re({color:14742270,transparent:!0,opacity:.42,side:Le,depthWrite:!1}));v.scale.set(1,.05,1),v.position.set(0,.06,-5.6),o.add(h,d,u,p,v);const m=n.getPointAt(s);o.position.copy(m),this.group.add(o),this.vehicles.push({id:t,label:e,kind:"boat",group:o,wheels:[],wakeMesh:v,path:n,speedMs:i,t:s,pathLength:Math.max(1,n.getLength()),prevPos:m.clone(),velocity:new y})}update(t,e){if(!(t<=0))for(const n of this.vehicles){n.prevPos.copy(n.group.position),n.t=(n.t+n.speedMs*t/n.pathLength)%1;const i=n.path.getPointAt(n.t),s=n.path.getPointAt((n.t+.015)%1);n.group.position.copy(i),n.kind==="boat"&&(n.group.position.y+=Math.sin(e*3.8+n.t*12)*.06),this.tmpNext.copy(s),this.tmpNext.y=n.group.position.y,n.group.lookAt(this.tmpNext),n.velocity.copy(n.group.position).sub(n.prevPos).divideScalar(Math.max(.001,t));for(const o of n.wheels)o.rotation.x+=n.speedMs/.34*t;if(n.wakeMesh){const o=n.wakeMesh.material;o.opacity=.34+.1*Math.sin(e*7)}}}getTrackableTargets(){return this.vehicles.map(t=>({id:t.id,label:t.label,position:t.group.position.clone().add(new y(0,1,0)),velocity:t.velocity.clone()}))}getNearestTarget(t){const e=this.getTrackableTargets();if(e.length===0)return null;let n=e[0],i=t.distanceToSquared(n.position);for(let s=1;s<e.length;s++){const o=t.distanceToSquared(e[s].position);o<i&&(i=o,n=e[s])}return n}getRadarMarkers(){return this.vehicles.map(t=>({x:t.group.position.x,z:t.group.position.z,kind:t.kind}))}}class xg{constructor(t){T(this,"maxParticles",140);T(this,"particles",[]);T(this,"positions");T(this,"colors");T(this,"points");T(this,"dustAccumulator",0);this.positions=new Float32Array(this.maxParticles*3),this.colors=new Float32Array(this.maxParticles*3);const e=new me;e.setAttribute("position",new Ie(this.positions,3)),e.setAttribute("color",new Ie(this.colors,3)),e.setDrawRange(0,0);const n=new $s({size:.26,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});this.points=new Fo(e,n),this.points.frustumCulled=!1,t.add(this.points)}emitCrashBurst(t){for(let e=0;e<28;e++){this.particles.length>=this.maxParticles&&this.particles.shift();const n=Math.random()*Math.PI*2,i=2.5+Math.random()*6.5;this.particles.push({pos:t.clone().add(new y(0,.1,0)),vel:new y(Math.cos(n)*i,2+Math.random()*5.2,Math.sin(n)*i),age:0,maxAge:.4+Math.random()*.45,color:new It(Math.random()>.35?16756276:16733474),gravity:11.5})}for(let e=0;e<12;e++)this.particles.length>=this.maxParticles&&this.particles.shift(),this.particles.push({pos:t.clone().add(new y((Math.random()-.5)*.3,.12,(Math.random()-.5)*.3)),vel:new y((Math.random()-.5)*1.6,.9+Math.random()*1.4,(Math.random()-.5)*1.6),age:0,maxAge:.9+Math.random()*.7,color:new It(9741240),gravity:-.4})}clear(){this.particles.length=0,this.points.geometry.setDrawRange(0,0)}update(t,e){const n=(e.motorRpms[0]+e.motorRpms[1]+e.motorRpms[2]+e.motorRpms[3])*.25;if(!e.crashed&&e.position.y<2.4&&n>.22){const a=1-e.position.y/2.4,l=(14+n*42)*a;for(this.dustAccumulator+=l*t;this.dustAccumulator>=1;){this.dustAccumulator-=1,this.particles.length>=this.maxParticles&&this.particles.shift();const c=Math.random()*Math.PI*2,h=.25+Math.random()*.45,d=(1.6+n*4.2)*(.6+a*.6);this.particles.push({pos:new y(e.position.x+Math.cos(c)*h,Math.max(.06,e.position.y*.12),e.position.z+Math.sin(c)*h),vel:new y(Math.cos(c)*d+e.windVector.x*.35,.25+Math.random()*.55,Math.sin(c)*d+e.windVector.z*.35),age:0,maxAge:.45+Math.random()*.35,color:new It(12760475),gravity:.8})}}let i=0;for(let a=0;a<this.particles.length;a++){const l=this.particles[a];if(l.age+=t,l.age>=l.maxAge)continue;l.vel.y-=l.gravity*t,l.vel.multiplyScalar(1-1.6*t),l.pos.addScaledVector(l.vel,t),l.pos.y<.04&&(l.pos.y=.04,l.vel.y=Math.abs(l.vel.y)*.35);const c=1-l.age/l.maxAge,h=i*3;this.positions[h]=l.pos.x,this.positions[h+1]=l.pos.y,this.positions[h+2]=l.pos.z,this.colors[h]=l.color.r*c,this.colors[h+1]=l.color.g*c,this.colors[h+2]=l.color.b*c,this.particles[i]=l,i+=1}this.particles.length=i;const s=this.points.geometry.getAttribute("position"),o=this.points.geometry.getAttribute("color");s.needsUpdate=!0,o.needsUpdate=!0,this.points.geometry.setDrawRange(0,i)}}const ll=[14753096,2450411,14251782,366185,8141549,561586,15357964,16007006],cl=[1976635,3359061,4144966,2042167,4674921],hl=[15843965,14724201,13010498,9262372,16767916];class yg{constructor(t){T(this,"group",new ve);T(this,"people",[]);t.add(this.group)}populateForScenario(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.people=[],t==="park"?(this.addPerson([new y(-14,0,8),new y(-14,0,-35),new y(-8,0,-35),new y(-8,0,8)],1.4,"walker"),this.addPerson([new y(16,0,10),new y(34,0,-8),new y(30,0,-32),new y(14,0,-24)],2.9,"jogger"),this.addPerson([new y(-34,0,-10),new y(-12,0,-48),new y(18,0,-48),new y(12,0,-14)],1.5,"walker"),this.addPerson([new y(38,0,-20),new y(38,0,-52)],2.7,"jogger"),this.addPerson([new y(-4.5,0,8.2)],0,"spectator"),this.addPerson([new y(4.2,0,8.5)],0,"spectator"),this.addPerson([new y(10.5,0,6)],0,"spectator")):t==="cinematic"?(this.addPerson([new y(-18,0,-28),new y(18,0,-28),new y(18,0,-64),new y(-18,0,-64)],1.5,"walker"),this.addPerson([new y(-42,0,-16),new y(-26,0,-42),new y(-10,0,-38),new y(-24,0,-14)],3,"jogger"),this.addPerson([new y(24,0,-14),new y(42,0,-34),new y(28,0,-54),new y(14,0,-34)],1.6,"walker"),this.addPerson([new y(-10,0,-76),new y(10,0,-76),new y(10,0,-110),new y(-10,0,-110)],2.8,"jogger"),this.addPerson([new y(-7.2,0,-44)],0,"spectator"),this.addPerson([new y(7.5,0,-46)],0,"spectator"),this.addPerson([new y(-4.8,0,8.2)],0,"spectator")):(this.addPerson([new y(-6.5,0,7.5)],0,"spectator"),this.addPerson([new y(-4.8,0,8.2)],0,"spectator"),this.addPerson([new y(6.8,0,7.8)],0,"spectator"),this.addPerson([new y(-36,0,-10),new y(-36,0,-58)],1.5,"walker"),this.addPerson([new y(56,0,-12),new y(56,0,-48)],2.7,"jogger"))}getPeopleMarkers(){return this.people.map(t=>({x:t.group.position.x,z:t.group.position.z,ducking:t.mood==="ducking"}))}addPerson(t,e,n){const i=this.people.length,s=new ve;s.position.copy(t[0]);const o=new Et({color:ll[i%ll.length],roughness:.78}),a=new Et({color:cl[i%cl.length],roughness:.85}),l=new Et({color:hl[i%hl.length],roughness:.7}),c=new Et({color:1841431,roughness:.9}),h=new Dt(.14,.78,.16);h.translate(0,-.39,0);const d=new $(h,a);d.position.set(-.11,.82,0),d.castShadow=!0;const u=new $(h,a);u.position.set(.11,.82,0),u.castShadow=!0;const p=new $(new Dt(.42,.56,.22),o);p.position.set(0,1.1,0),p.castShadow=!0;const g=new Dt(.12,.54,.12);g.translate(0,-.25,0);const v=new $(g,o);v.position.set(-.28,1.34,0),v.castShadow=!0;const m=new $(g,o);m.position.set(.28,1.34,0),m.castShadow=!0;const f=new $(new rn(.145,12,12),l);f.position.set(0,1.54,0),f.castShadow=!0;const x=new $(new rn(.152,12,8,0,Math.PI*2,0,Math.PI*.52),c);x.position.set(0,1.56,0);const S=new Go(.75,.95,24);S.rotateX(-Math.PI/2);const _=new $(S,new re({color:2278750,transparent:!0,opacity:0,side:Le,depthWrite:!1}));_.position.y=.05,s.add(d,u,p,v,m,f,x,_),this.group.add(s),this.people.push({group:s,torso:p,head:f,cap:x,leftLeg:d,rightLeg:u,leftArm:v,rightArm:m,reactionRing:_,waypoints:t,currentTargetIdx:t.length>1?1:0,speed:e,phase:Math.random()*Math.PI*2,role:n,mood:"normal",wavePhase:Math.random()*Math.PI*2})}update(t,e,n){let i=1/0,s=!1,o=!1,a=0;for(const l of this.people){const c=e.x-l.group.position.x,h=e.z-l.group.position.z,d=Math.hypot(c,h);d<i&&(i=d);const u=!n&&d<.65&&e.y<1.85,p=!n&&d<3.8&&e.y<5.2,g=!n&&d>=3.8&&d<=12.5&&e.y>=1.5&&e.y<=11;u&&(o=!0),p?(s=!0,l.mood="ducking"):g?(l.mood="waving",a+=1):l.mood="normal";const v=l.reactionRing.material;if(t>0)if(l.mood==="ducking"){const m=d||.01;l.group.position.x-=c/m*2.4*t,l.group.position.z-=h/m*2.4*t,l.group.position.y=q.lerp(l.group.position.y,-.28,Math.min(1,t*10));const f=Math.atan2(c,h);l.group.rotation.y+=Math.atan2(Math.sin(f-l.group.rotation.y),Math.cos(f-l.group.rotation.y))*Math.min(1,t*8),l.leftArm.rotation.x=q.lerp(l.leftArm.rotation.x,-2.55,Math.min(1,t*12)),l.rightArm.rotation.x=q.lerp(l.rightArm.rotation.x,-2.55,Math.min(1,t*12)),l.leftArm.rotation.z=q.lerp(l.leftArm.rotation.z,-.45,Math.min(1,t*12)),l.rightArm.rotation.z=q.lerp(l.rightArm.rotation.z,.45,Math.min(1,t*12)),l.leftLeg.rotation.x=q.lerp(l.leftLeg.rotation.x,.35,Math.min(1,t*10)),l.rightLeg.rotation.x=q.lerp(l.rightLeg.rotation.x,-.35,Math.min(1,t*10)),v.color.setHex(15680580),v.opacity=.7,l.reactionRing.scale.setScalar(1.35)}else if(l.mood==="waving"){l.group.position.y=q.lerp(l.group.position.y,0,Math.min(1,t*8));const m=Math.atan2(c,h),f=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=f*Math.min(1,t*6),l.wavePhase+=t*9.5,l.rightArm.rotation.x=q.lerp(l.rightArm.rotation.x,-2.75,Math.min(1,t*10)),l.rightArm.rotation.z=.25+Math.sin(l.wavePhase)*.42,l.leftArm.rotation.x=q.lerp(l.leftArm.rotation.x,0,Math.min(1,t*8)),l.leftArm.rotation.z=q.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.leftLeg.rotation.x=q.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*8)),l.rightLeg.rotation.x=q.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*8)),v.color.setHex(2278750),v.opacity=.45,l.reactionRing.scale.setScalar(1)}else if(v.opacity=q.lerp(v.opacity,0,Math.min(1,t*6)),l.leftArm.rotation.z=q.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.rightArm.rotation.z=q.lerp(l.rightArm.rotation.z,0,Math.min(1,t*8)),l.role!=="spectator"&&l.waypoints.length>1){const m=l.waypoints[l.currentTargetIdx],f=m.x-l.group.position.x,x=m.z-l.group.position.z,S=Math.hypot(f,x);if(S<.45)l.currentTargetIdx=(l.currentTargetIdx+1)%l.waypoints.length;else{const C=Math.min(S,l.speed*t);l.group.position.x+=f/S*C,l.group.position.z+=x/S*C;const L=Math.atan2(f,x),w=Math.atan2(Math.sin(L-l.group.rotation.y),Math.cos(L-l.group.rotation.y));l.group.rotation.y+=w*Math.min(1,t*7)}const _=l.role==="jogger"?10.5:5.6,R=l.role==="jogger"?.68:.42;l.phase+=_*t;const A=Math.sin(l.phase)*R;l.leftLeg.rotation.x=A,l.rightLeg.rotation.x=-A,l.leftArm.rotation.x=-A*.9,l.rightArm.rotation.x=A*.9,l.group.position.y=Math.abs(Math.cos(l.phase))*(l.role==="jogger"?.08:.025)}else{l.group.position.y=q.lerp(l.group.position.y,0,Math.min(1,t*8)),l.leftArm.rotation.x=q.lerp(l.leftArm.rotation.x,0,Math.min(1,t*6)),l.rightArm.rotation.x=q.lerp(l.rightArm.rotation.x,0,Math.min(1,t*6)),l.leftLeg.rotation.x=q.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*6)),l.rightLeg.rotation.x=q.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*6));const m=Math.atan2(c,h),f=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=f*Math.min(1,t*3.5)}}return{tooClose:s,hitPerson:o,wavingCount:a,nearestDistanceM:i}}}function _g(){return{grassMap:Sg(),grassBump:Mg(),asphaltMap:bg(),concreteMap:wg(),buildingGlassMap:Tg(),buildingGlassRoughness:Eg(),helipadMap:Ag(),waterNormalMap:Cg(),carbonMap:Rg()}}function Sg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#476e3a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){const s=Math.random()*512,o=Math.random()*512,a=3+Math.random()*20,l=Math.random();l<.35?e.fillStyle="rgba(54, 88, 42, 0.24)":l<.72?e.fillStyle="rgba(84, 122, 58, 0.2)":l<.92?e.fillStyle="rgba(110, 134, 66, 0.16)":e.fillStyle="rgba(92, 78, 52, 0.14)",e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.fill()}e.lineWidth=1;for(let i=0;i<4500;i++){const s=Math.random()*512,o=Math.random()*512;e.strokeStyle=Math.random()>.5?"rgba(130, 165, 82, 0.22)":"rgba(38, 62, 28, 0.22)",e.beginPath(),e.moveTo(s,o),e.lineTo(s+(Math.random()-.5)*4,o+3+Math.random()*5),e.stroke()}const n=new $e(t);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(95,95),n.anisotropy=8,n.colorSpace=Se,n}function Mg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let s=0;s<n.data.length;s+=4){const o=90+Math.floor(Math.random()*85);n.data[s]=o,n.data[s+1]=o,n.data[s+2]=o,n.data[s+3]=255}e.putImageData(n,0,0);const i=new $e(t);return i.wrapS=xe,i.wrapT=xe,i.repeat.set(95,95),i}function bg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#2d323b",e.fillRect(0,0,256,256);for(let i=0;i<4e3;i++){const s=Math.random()*256,o=Math.random()*256,a=35+Math.floor(Math.random()*35);e.fillStyle=`rgb(${a},${a+2},${a+6})`,e.fillRect(s,o,2,2)}e.strokeStyle="rgba(18, 22, 28, 0.55)",e.lineWidth=2,e.strokeRect(1,1,254,254);const n=new $e(t);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(3,4),n.colorSpace=Se,n}function wg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#8b8f94",e.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const s=Math.random()*256,o=Math.random()*256,a=2+Math.random()*8,l=115+Math.floor(Math.random()*48);e.fillStyle=`rgba(${l},${l},${l-3},0.22)`,e.fillRect(s,o,a,a)}e.strokeStyle="rgba(55, 58, 64, 0.38)",e.lineWidth=2;for(let i=0;i<256;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const n=new $e(t);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(2,2),n.colorSpace=Se,n}function Tg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,512,512);const n=8,i=12,s=6,o=6,a=512/n,l=512/i;for(let h=0;h<i;h++)for(let d=0;d<n;d++){const u=Math.random()<.24,p=e.createLinearGradient(d*a,h*l,d*a,(h+1)*l);if(u)p.addColorStop(0,"#f8deb0"),p.addColorStop(1,"#c99c62");else{const g=44+Math.floor(Math.random()*24);p.addColorStop(0,`rgb(${g+22}, ${g+42}, ${g+62})`),p.addColorStop(1,`rgb(${g}, ${g+16}, ${g+32})`)}e.fillStyle=p,e.fillRect(d*a+s*.5,h*l+o*.5,a-s,l-o)}const c=new $e(t);return c.wrapS=xe,c.wrapT=xe,c.repeat.set(1.5,2),c.anisotropy=8,c.colorSpace=Se,c}function Eg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#d0d0d0",e.fillRect(0,0,256,256);const n=8,i=12,s=256/n,o=256/i;e.fillStyle="#222222";for(let l=0;l<i;l++)for(let c=0;c<n;c++)e.fillRect(c*s+3,l*o+3,s-6,o-6);const a=new $e(t);return a.wrapS=xe,a.wrapT=xe,a.repeat.set(1.5,2),a}function Ag(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#262c35",e.fillRect(0,0,512,512);for(let o=0;o<3500;o++){const a=32+Math.floor(Math.random()*28);e.fillStyle=`rgb(${a},${a+3},${a+7})`,e.fillRect(Math.random()*512,Math.random()*512,2,2)}const n=512/2,i=512/2;e.strokeStyle="#f59e0b",e.lineWidth=22,e.beginPath(),e.arc(n,i,224,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(248, 250, 252, 0.72)",e.lineWidth=8,e.setLineDash([22,16]),e.beginPath(),e.arc(n,i,165,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle="#f8fafc",e.fillRect(n-68,i-84,28,168),e.fillRect(n+40,i-84,28,168),e.fillRect(n-68,i-15,136,30);const s=new $e(t);return s.anisotropy=8,s.colorSpace=Se,s}function Cg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let s=0;s<256;s++)for(let o=0;o<256;o++){const a=o/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.cos(a*3+l*2)*.35+Math.cos(a*7-l*5)*.2+Math.sin(a*11+l*9)*.1,h=Math.sin(a*2-l*4)*.35+Math.cos(a*6+l*8)*.2+Math.sin(a*9-l*12)*.1,d=(s*256+o)*4;n.data[d]=Math.floor((c*.5+.5)*255),n.data[d+1]=Math.floor((h*.5+.5)*255),n.data[d+2]=235,n.data[d+3]=255}e.putImageData(n,0,0);const i=new $e(t);return i.wrapS=xe,i.wrapT=xe,i.repeat.set(28,28),i}function Rg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.fillStyle="#1b1f26",e.fillRect(0,0,64,64);for(let i=0;i<64;i+=8)for(let s=0;s<64;s+=8){const o=(s+i)/8%2===0;e.fillStyle=o?"#262c36":"#161a20",e.fillRect(s,i,7,7)}const n=new $e(t);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(4,4),n.colorSpace=Se,n}class Pg{constructor(t,e="golden",n="partly_cloudy"){T(this,"scene");T(this,"textures");T(this,"scenarioGroup",new ve);T(this,"gateVisuals",[]);T(this,"windSocks",[]);T(this,"clouds",[]);T(this,"lighthouseBeam",null);T(this,"waterMesh",null);T(this,"waterfallTex",null);T(this,"nightStars",null);T(this,"forceNight",!1);T(this,"sunLight");T(this,"hemiLight");T(this,"skyMesh");T(this,"sunDisc");T(this,"groundMat");T(this,"currentTimeOfDay","golden");T(this,"currentWeather","partly_cloudy");this.scene=t,this.textures=_g(),this.setupLightingAndSky(),this.setupBaseTerrain(),this.setupClouds(),this.setupStarfield(),this.currentWeather=n,this.setTimeOfDay(e,n),this.scene.add(this.scenarioGroup)}setupStarfield(){const e=new Float32Array(1260);for(let s=0;s<420;s++){const o=Math.random()*Math.PI*2,a=Math.random()*Math.PI*.44,l=560;e[s*3]=l*Math.sin(a)*Math.cos(o),e[s*3+1]=l*Math.cos(a),e[s*3+2]=l*Math.sin(a)*Math.sin(o)}const n=new me;n.setAttribute("position",new Ie(e,3));const i=new $s({color:14871807,size:2.2,transparent:!0,opacity:.85,fog:!1});this.nightStars=new Fo(n,i),this.nightStars.visible=!1,this.scene.add(this.nightStars)}getTextures(){return this.textures}setupLightingAndSky(){const t=new rn(680,32,20),e=new re({side:De,depthWrite:!1,fog:!1});this.skyMesh=new $(t,e),this.scene.add(this.skyMesh),this.sunDisc=new $(new js(22,32),new re({color:16774097,fog:!1})),this.scene.add(this.sunDisc),this.hemiLight=new nd(14676735,3887668,.85),this.scene.add(this.hemiLight),this.sunLight=new od(16771010,2.2),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=450;const n=145;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight)}setTimeOfDay(t,e=this.currentWeather){this.currentTimeOfDay=t,this.currentWeather=e;const n=document.createElement("canvas");n.width=4,n.height=256;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,256);this.nightStars&&(this.nightStars.visible=this.forceNight),this.forceNight?(s.addColorStop(0,"#040814"),s.addColorStop(.35,"#0b1530"),s.addColorStop(.55,"#19264a"),s.addColorStop(1,"#080c16"),this.scene.background=new It(594212),this.scene.fog=new an(857904,.0028),this.sunLight.position.set(-120,140,-80),this.sunLight.color.setHex(8959231),this.sunLight.intensity=.72,this.hemiLight.color.setHex(3822218),this.hemiLight.groundColor.setHex(1251622),this.hemiLight.intensity=.62,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(14477567)):e==="snow"?(s.addColorStop(0,"#6c85a3"),s.addColorStop(.38,"#a6bdd4"),s.addColorStop(.58,"#dce7f2"),s.addColorStop(1,"#c8d6e3"),this.scene.background=new It(13360104),this.scene.fog=new an(14083312,.0042),this.sunLight.position.set(110,120,60),this.sunLight.color.setHex(15923199),this.sunLight.intensity=1.95,this.hemiLight.color.setHex(15266559),this.hemiLight.groundColor.setHex(13359334),this.hemiLight.intensity=1.15,this.sunDisc.visible=!1):e==="rain"?(s.addColorStop(0,"#1e2736"),s.addColorStop(.35,"#3b4859"),s.addColorStop(.55,"#647282"),s.addColorStop(1,"#2e3836"),this.scene.background=new It(5530226),this.scene.fog=new an(6056570,.0052),this.sunLight.position.set(80,110,40),this.sunLight.color.setHex(12110040),this.sunLight.intensity=.85,this.hemiLight.color.setHex(8952234),this.hemiLight.groundColor.setHex(2634284),this.hemiLight.intensity=.75,this.sunDisc.visible=!1):e==="overcast"?(s.addColorStop(0,"#5a6b7d"),s.addColorStop(.38,"#8fa0b0"),s.addColorStop(.56,"#c3ced6"),s.addColorStop(1,"#556159"),this.scene.background=new It(11122626),this.scene.fog=new an(12109006,.0042),this.sunLight.position.set(100,140,60),this.sunLight.color.setHex(14870768),this.sunLight.intensity=1.15,this.hemiLight.color.setHex(13358561),this.hemiLight.groundColor.setHex(4214848),this.hemiLight.intensity=.95,this.sunDisc.visible=!1):e==="bright_sun"?(s.addColorStop(0,"#1261c4"),s.addColorStop(.35,"#59a6f0"),s.addColorStop(.52,"#d9f0ff"),s.addColorStop(.62,"#f5fbff"),s.addColorStop(1,"#728d6b"),this.scene.background=new It(12378874),this.scene.fog=new an(14216956,.0014),this.sunLight.position.set(110,185,55),this.sunLight.color.setHex(16777215),this.sunLight.intensity=3.1,this.hemiLight.color.setHex(15792383),this.hemiLight.groundColor.setHex(5403977),this.hemiLight.intensity=1.15,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)):t==="golden"?(s.addColorStop(0,"#193b6b"),s.addColorStop(.32,"#4178ad"),s.addColorStop(.49,"#d8a57a"),s.addColorStop(.56,"#f6c88e"),s.addColorStop(.64,"#b88f76"),s.addColorStop(1,"#4d5c48"),this.scene.background=new It(14395776),this.scene.fog=new an(14201488,.0021),this.sunLight.position.set(170,68,-110),this.sunLight.color.setHex(16765590),this.sunLight.intensity=2.45,this.hemiLight.color.setHex(16770500),this.hemiLight.groundColor.setHex(3820085),this.hemiLight.intensity=.85,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16773580)):t==="sunset"?(s.addColorStop(0,"#131d3b"),s.addColorStop(.28,"#3b3766"),s.addColorStop(.46,"#a94f63"),s.addColorStop(.54,"#f08754"),s.addColorStop(.62,"#69414f"),s.addColorStop(1,"#272c2e"),this.scene.background=new It(12084830),this.scene.fog=new an(10773086,.0024),this.sunLight.position.set(190,34,-135),this.sunLight.color.setHex(16748115),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14059913),this.hemiLight.groundColor.setHex(2631990),this.hemiLight.intensity=.72,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16757882)):(s.addColorStop(0,"#1754a8"),s.addColorStop(.35,"#4c94de"),s.addColorStop(.51,"#b0dcf7"),s.addColorStop(.6,"#dceff9"),s.addColorStop(1,"#627d5f"),this.scene.background=new It(9882601),this.scene.fog=new an(11195886,.0018),this.sunLight.position.set(115,165,75),this.sunLight.color.setHex(16775661),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14873599),this.hemiLight.groundColor.setHex(4548160),this.hemiLight.intensity=.92,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)),this.groundMat&&(this.forceNight?(this.groundMat.map=this.textures.asphaltMap,this.groundMat.color.setHex(3883602),this.groundMat.roughness=.85):e==="snow"?(this.groundMat.map=null,this.groundMat.color.setHex(15003125),this.groundMat.roughness=.78):(this.groundMat.map=this.textures.grassMap,this.groundMat.color.setHex(16777215),this.groundMat.roughness=.93),this.groundMat.needsUpdate=!0);for(const c of this.clouds)for(const h of c.group.children)h.material.color.setHex(this.forceNight?1977157:e==="rain"?6056056:e==="overcast"?11845321:e==="snow"?15660540:16777215);i.fillStyle=s,i.fillRect(0,0,4,256);const o=new $e(n);o.colorSpace=Se;const a=this.skyMesh.material;a.map&&a.map.dispose(),a.map=o,a.needsUpdate=!0;const l=this.sunLight.position.clone().normalize();this.sunDisc.position.copy(l.multiplyScalar(580)),this.sunDisc.lookAt(0,0,0)}setupBaseTerrain(){const t=new Zn(1200,1200);t.rotateX(-Math.PI/2),this.groundMat=new Et({map:this.textures.grassMap,bumpMap:this.textures.grassBump,bumpScale:.14,roughness:.93,metalness:0});const e=new $(t,this.groundMat);e.receiveShadow=!0,this.scene.add(e);const n=new Et({color:4546380,roughness:.95,flatShading:!0}),i=new Et({color:5727851,roughness:.92,flatShading:!0}),s=new Et({color:15134709,roughness:.8,flatShading:!0}),o=42;for(let a=0;a<o;a++){const l=a/o*Math.PI*2,c=330+a%4*42,h=48+a*37%82,d=44+a*23%38,u=new $(new cn(d,h,7),a%3===0?n:i);if(u.position.set(Math.cos(l)*c,h*.44,Math.sin(l)*c),u.rotation.y=a*.9,this.scene.add(u),h>86){const p=new $(new cn(d*.34,h*.34,7),s);p.position.set(Math.cos(l)*c,h*.78,Math.sin(l)*c),p.rotation.y=a*.9,this.scene.add(p)}}}setupClouds(){const t=new Et({color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.84});for(let e=0;e<22;e++){const n=new ve,i=4+e%4;for(let s=0;s<i;s++){const o=10+(e*7+s*11)%14,a=new $(new qs(o,1),t);a.position.set((s-i*.5)*11,s*5%4-2,s*13%10-5),a.scale.set(1.35,.55,1),n.add(a)}n.position.set(e*97%620-310,92+e*29%58,e*131%620-310),this.scene.add(n),this.clouds.push({group:n,speed:1.2+e%5*.45})}}buildScenario(t){for(;this.scenarioGroup.children.length>0;)this.scenarioGroup.remove(this.scenarioGroup.children[0]);this.gateVisuals.length=0,this.windSocks.length=0,this.lighthouseBeam=null,this.waterMesh=null,this.waterfallTex=null,this.forceNight=t==="night_city",this.setTimeOfDay(this.currentTimeOfDay,this.currentWeather);const e=[],n=[],i=[],s=new y(0,.08,0),o=new $(new Dt(11,.04,15),new Et({map:this.textures.asphaltMap,roughness:.88}));return o.position.set(0,.02,-1),o.receiveShadow=!0,this.scenarioGroup.add(o),this.addLandingPad({id:"home",name:"Home Launch Pad",position:new y(0,.08,0),radius:2.2,difficulty:"Easy"},.08,i,e),t!=="bando"&&this.addWindSock(new y(6.5,0,-4.5),e),t==="park"?this.buildParkScenario(e,n,i):t==="racing"?this.buildRacingScenario(e,n,i):t==="technical"?this.buildTechnicalScenario(e,n,i):t==="bando"?this.buildBandoWarehouseScenario(e,n,i):t==="mountain"?this.buildMountainWaterfallScenario(e,n,i):t==="night_city"?this.buildNightCityScenario(e,n,i):this.buildCinematicScenario(e,n,i),{scenario:t,homePosition:s,obstacles:e,gates:n,pads:i}}addCustomGate(t,e,n,i,s,o){this.addRaceGate(t,e,n,i?7.2:6.4,i?7.2:5.2,s,o,i?Math.PI/2:0,0,i?"CUSTOM RING":"CUSTOM GATE")}addCustomPad(t,e,n,i,s){this.addLandingPad({id:t,name:e,position:n.clone(),radius:2.1,difficulty:"Medium"},.12,i,s)}addWaterPlane(t,e,n){const i=new Zn(e,n);i.rotateX(-Math.PI/2);const s=new Et({color:this.currentTimeOfDay==="sunset"?2507870:1989752,normalMap:this.textures.waterNormalMap,normalScale:new ft(.42,.42),roughness:.14,metalness:.55,transparent:!0,opacity:.92}),o=new $(i,s);o.position.copy(t),o.receiveShadow=!0,this.scenarioGroup.add(o),this.waterMesh=o}buildParkScenario(t,e,n){this.addWaterPlane(new y(66,.03,-24),56,84),this.addLandingPad({id:"east-pad",name:"East Lawn Pad",position:new y(24,.1,-18),radius:2,difficulty:"Easy"},.1,n,t),this.addArchitecturalBuilding(new y(-24,2.75,-24),new y(7,5.5,7),"concrete","Training Deck",t),this.addLandingPad({id:"deck-pad",name:"Elevated Deck Pad (5.5m)",position:new y(-24,5.58,-24),radius:1.9,difficulty:"Medium"},.08,n,t),this.addArchitecturalBuilding(new y(0,7,-56),new y(9,14,9),"glass","Observation Tower",t),this.addLandingPad({id:"tower-pad",name:"Tower Rooftop Pad (14m)",position:new y(0,14.08,-56),radius:2.1,difficulty:"Medium"},.08,n,t),this.addCylinderStructure(new y(34,0,-48),1.6,9,9741240,"Precision Pillar",t,!0),this.addLandingPad({id:"pillar-pad",name:"Precision Pillar (9m)",position:new y(34,9.08,-48),radius:1.35,difficulty:"Hard"},.08,n,t),[{pos:[0,4.2,-22],rotY:0},{pos:[20,5.5,-36],rotY:-.6},{pos:[16,6.5,-62],rotY:-1.7},{pos:[-18,6,-64],rotY:-2.9},{pos:[-20,4.5,-40],rotY:2.8}].forEach((o,a)=>{this.addRaceGate(a,new y(...o.pos),o.rotY,7.2,5.8,e,t)}),this.addSlalomPylons([new y(-12,0,-12),new y(-12,0,-28),new y(14,0,-10)],t),this.addWindSock(new y(-19,5.5,-20.5),t),this.addBoulders([[18,-8,1.4],[-16,-42,1.8],[26,-64,2.2],[-35,-14,1.6]]);const s=[[-45,0,-12],[-52,0,-34],[-42,0,-58],[-32,0,-82],[42,0,-16],[38,0,-68],[26,0,-86],[-15,0,26],[18,0,28],[-38,0,18],[40,0,16],[-65,0,-48],[4,0,-96],[-24,0,-98]];for(const[o,a,l]of s)this.addRealisticTree(new y(o,a,l),1+Math.abs(o*7+l)%5*.14,t)}buildRacingScenario(t,e,n){[{pos:[0,3.8,-24],rotY:0},{pos:[0,5,-56],rotY:.12},{pos:[18,7.5,-86],rotY:-.65},{pos:[52,10.5,-96],rotY:-1.45},{pos:[82,7,-76],rotY:-2.4},{pos:[74,4.2,-38],rotY:-3},{pos:[48,12,-18],rotY:2.35,w:7.4,h:6.2},{pos:[30,4,14],rotY:2},{pos:[-16,5.2,24],rotY:1.15},{pos:[-26,4.2,-6],rotY:.45}].forEach((s,o)=>{this.addRaceGate(o,new y(...s.pos),s.rotY,s.w??6.8,s.h??5.6,e,t)}),this.addSlalomPylons([new y(10,0,-40),new y(-10,0,-40),new y(38,0,-65),new y(56,0,-56),new y(12,0,8)],t),this.addLandingPad({id:"pit-pad",name:"Pit Stop Pad",position:new y(-11,.08,-10),radius:1.9,difficulty:"Easy"},.08,n,t);for(let s=0;s<24;s++){const o=s/24*Math.PI*2,a=118+s%3*16,l=25+Math.cos(o)*a,c=-35+Math.sin(o)*a;this.addRealisticTree(new y(l,0,c),1.15,t)}}buildTechnicalScenario(t,e,n){this.addBridgeArch(new y(0,0,-42),0,t),this.addArchitecturalBuilding(new y(0,8,-58),new y(6.5,16,6.5),"concrete","Chicane Center Pillar",t),this.addArchitecturalBuilding(new y(-4,9.5,-75),new y(6.5,19,6.5),"concrete","Chicane West Pillar",t),this.addArchitecturalBuilding(new y(6,11,-92),new y(6.5,22,6.5),"concrete","Chicane East Pillar",t),this.addArchitecturalBuilding(new y(8,13,-124),new y(14,26,12),"glass","North Skybridge Tower",t),this.addLandingPad({id:"tech-roof-pad",name:"Skybridge Rooftop Pad (26m)",position:new y(8,26.08,-124),radius:2.2,difficulty:"Hard"},.08,n,t),this.addArchitecturalBuilding(new y(15,14,-86),new y(9,28,14),"glass","Canyon West Wall",t),this.addArchitecturalBuilding(new y(41,14,-86),new y(9,28,14),"glass","Canyon East Wall",t),this.addCylinderStructure(new y(32,0,-56),4.5,24,4674921,"Corkscrew Tower",t,!0),this.addLandingPad({id:"corkscrew-pad",name:"Corkscrew Tower Top (24m)",position:new y(32,24.08,-56),radius:2.1,difficulty:"Hard"},.08,n,t),this.addSlalomPylons([new y(-22,0,-58),new y(22,0,-74),new y(-22,0,-92),new y(-24,0,-24),new y(-6,0,-18)],t);const i=[{pos:[0,3.8,-20],rotY:0,w:6.4,h:5.2,tag:"LAUNCH"},{pos:[0,3.8,-42],rotY:0,w:6.8,h:5.2,tag:"LOW TUNNEL"},{pos:[-14,5.5,-58],rotY:.35,rollZ:-.18,w:6.2,h:5.2,tag:"SIDEWAYS LEFT"},{pos:[14,7.5,-74],rotY:-.35,rollZ:.18,w:6.2,h:5.2,tag:"SIDEWAYS RIGHT"},{pos:[-12,10.5,-92],rotY:.25,rollZ:-.15,w:6.2,h:5.2,tag:"WEAVE LEFT"},{pos:[-12,16.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB UP ↑"},{pos:[-12,27.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB TOP ↑"},{pos:[8,30,-108],rotY:-Math.PI/2,w:6.8,h:5.4,tag:"HIGH CREST →"},{pos:[28,25.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"DIVE DOWN ↓"},{pos:[28,13.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"PULL OUT ↓"},{pos:[28,4.8,-86],rotY:Math.PI,w:6.8,h:5.4,tag:"CANYON LOW"},{pos:[45,9.5,-60],rotY:Math.PI-.5,rollZ:.2,w:6.4,h:5.4,tag:"SPIRAL UP"},{pos:[34,17,-40],rotY:Math.PI/2+.3,rollZ:.18,w:6.4,h:5.4,tag:"CORKSCREW"},{pos:[12,16.5,-24],rotY:Math.PI/2,w:7,h:5.4,tag:"SPLIT-S TOP"},{pos:[12,4.5,-24],rotY:-Math.PI/2,w:7,h:5.4,tag:"SPLIT-S UNDER"},{pos:[-14,4.4,-18],rotY:.75,rollZ:-.22,w:6.4,h:5.2,tag:"FINAL BANK"}];i.forEach((c,h)=>{this.addRaceGate(h,new y(...c.pos),c.rotY,c.w??6.5,c.h??5.4,e,t,c.pitchX??0,c.rollZ??0,c.tag)});const s=i.map(c=>new y(...c.pos)),o=new tn(s,!0,"catmullrom",.35),a=new Ks(o,200,.14,6,!0),l=new re({color:3718648,transparent:!0,opacity:.24});this.scenarioGroup.add(new $(a,l)),this.addWaterPlane(new y(12,.03,-200),320,110);for(let c=0;c<20;c++){const h=c/20*Math.PI*2,d=115+c%3*18;this.addRealisticTree(new y(12+Math.cos(h)*d,0,-65+Math.sin(h)*d),1.2,t)}}buildBandoWarehouseScenario(t,e,n){const i=new $(new Dt(86,.1,116),new Et({map:this.textures.concreteMap,color:7041664,roughness:.9}));i.position.set(0,.03,-46),i.receiveShadow=!0,this.scenarioGroup.add(i);const s=18;this.addArchitecturalBuilding(new y(-42,s*.5,-46),new y(2,s,114),"concrete","Warehouse West Wall",t),this.addArchitecturalBuilding(new y(42,s*.5,-46),new y(2,s,114),"concrete","Warehouse East Wall",t),this.addArchitecturalBuilding(new y(0,s*.5,-103),new y(84,s,2),"concrete","Warehouse North Wall",t);const o=new Et({color:3359061,metalness:.65,roughness:.4});for(let c=-10;c>=-96;c-=14){const h=new $(new Dt(82,.85,.85),o);h.position.set(0,s-.5,c),h.castShadow=!0,this.scenarioGroup.add(h),t.push({type:"box",min:new y(-41,s-1,c-.45),max:new y(41,s,c+.45),label:"Roof Steel Truss"})}for(const c of[-18,18])for(const h of[-24,-52,-80])this.addArchitecturalBuilding(new y(c,s*.5,h),new y(2.4,s,2.4),"concrete","Bando Column",t);const a=[{pos:[-28,2.1,-34],size:[4.2,4.2,11],color:12730636,pad:!0},{pos:[28,2.1,-38],size:[4.2,4.2,11],color:1920728,pad:!0},{pos:[0,2.1,-56],size:[11,4.2,4.2],color:1013358},{pos:[0,6.3,-56],size:[11,4.2,4.2],color:12131356,pad:!0},{pos:[-26,2.1,-74],size:[4.2,4.2,12],color:10576391},{pos:[26,2.1,-74],size:[4.2,4.2,12],color:3621201}];for(const c of a){const h=new $(new Dt(...c.size),new Et({color:c.color,roughness:.65,metalness:.25}));if(h.position.set(...c.pos),h.castShadow=!0,h.receiveShadow=!0,this.scenarioGroup.add(h),t.push({type:"box",min:new y(c.pos[0]-c.size[0]/2,c.pos[1]-c.size[1]/2,c.pos[2]-c.size[2]/2),max:new y(c.pos[0]+c.size[0]/2,c.pos[1]+c.size[1]/2,c.pos[2]+c.size[2]/2),label:"Shipping Container"}),c.pad){const d=c.pos[1]+c.size[1]*.5;this.addLandingPad({id:`container-${c.pos[0]}-${c.pos[2]}`,name:`Container Roof Pad (${d.toFixed(1)}m)`,position:new y(c.pos[0],d+.08,c.pos[2]),radius:1.75,difficulty:d>6?"Hard":"Medium"},.08,n,t)}}this.addArchitecturalBuilding(new y(0,7.2,-88),new y(34,1.2,8),"concrete","Mezzanine Deck",t),[{pos:[0,3.6,-24],rotY:0,w:6.2,h:4.8,tag:"BAY ENTRY"},{pos:[-10,4.4,-40],rotY:.35,w:5.8,h:4.8,tag:"PILLAR GAP"},{pos:[0,12,-56],rotY:0,w:6.4,h:4.8,tag:"OVER STACK ↑"},{pos:[12,4.2,-74],rotY:-.4,w:5.8,h:4.8,tag:"DIVE GAP ↓"},{pos:[0,3.6,-88],rotY:Math.PI/2,w:6.2,h:4.6,tag:"UNDER MEZZANINE"},{pos:[-28,9.5,-60],rotY:Math.PI,w:6,h:4.8,tag:"WEST AISLE"},{pos:[-28,7.2,-24],rotY:Math.PI-.3,w:6,h:4.8,tag:"CONTAINERS"},{pos:[26,7.2,-20],rotY:-2.5,w:6.2,h:4.8,tag:"HAIRPIN FINISH"}].forEach((c,h)=>{this.addRaceGate(h,new y(...c.pos),c.rotY,c.w??6,c.h??4.8,e,t,0,0,c.tag)})}buildMountainWaterfallScenario(t,e,n){this.addWaterPlane(new y(0,.04,-78),110,96);const i=new Et({map:this.textures.concreteMap,color:6054504,roughness:.92,flatShading:!0}),s=[{pos:[-38,28,-118],size:[44,56,36],label:"West Alpine Cliff"},{pos:[38,32,-118],size:[44,64,36],label:"East Alpine Cliff"},{pos:[0,35,-126],size:[44,70,26],label:"Waterfall Cliff Wall"},{pos:[-54,16,-78],size:[26,32,46],label:"West Canyon Ridge"},{pos:[54,19,-78],size:[26,38,46],label:"East Canyon Ridge"}];for(const u of s){const p=new $(new Dt(...u.size),i);p.position.set(...u.pos),p.castShadow=!0,p.receiveShadow=!0,this.scenarioGroup.add(p),t.push({type:"box",min:new y(u.pos[0]-u.size[0]/2,u.pos[1]-u.size[1]/2,u.pos[2]-u.size[2]/2),max:new y(u.pos[0]+u.size[0]/2,u.pos[1]+u.size[1]/2,u.pos[2]+u.size[2]/2),label:u.label})}const o=document.createElement("canvas");o.width=128,o.height=256;const a=o.getContext("2d"),l=a.createLinearGradient(0,0,128,0);l.addColorStop(0,"rgba(186,230,253,0.15)"),l.addColorStop(.25,"rgba(224,242,254,0.88)"),l.addColorStop(.5,"rgba(255,255,255,0.95)"),l.addColorStop(.75,"rgba(186,230,253,0.85)"),l.addColorStop(1,"rgba(186,230,253,0.15)"),a.fillStyle=l,a.fillRect(0,0,128,256);for(let u=0;u<160;u++)a.fillStyle="rgba(255,255,255,0.45)",a.fillRect(18+Math.random()*92,Math.random()*256,3,18+Math.random()*28);this.waterfallTex=new $e(o),this.waterfallTex.wrapS=xe,this.waterfallTex.wrapT=xe,this.waterfallTex.repeat.set(1,3);const c=new $(new Zn(14,70),new re({map:this.waterfallTex,transparent:!0,opacity:.9,side:Le}));c.position.set(0,35,-112.5),this.scenarioGroup.add(c);const h=new $(new fe(11,14,1.2,24),new re({color:14742270,transparent:!0,opacity:.55}));h.position.set(0,.6,-110),this.scenarioGroup.add(h),this.addLandingPad({id:"cliff-summit-pad",name:"Waterfall Summit Pad (70m)",position:new y(0,70.08,-122),radius:2.5,difficulty:"Hard"},.08,n,t),this.addLandingPad({id:"west-ridge-pad",name:"West Ridge Overlook (32m)",position:new y(-48,32.08,-72),radius:2.2,difficulty:"Medium"},.08,n,t),[{pos:[0,8,-26],rotY:0,w:7.5,h:6,tag:"VALLEY LAUNCH"},{pos:[-26,22,-52],rotY:.5,w:7.5,h:6,tag:"CLIMB RIDGE ↑"},{pos:[-38,42,-82],rotY:.25,w:7.5,h:6,tag:"SURF WEST WALL"},{pos:[-24,64,-104],rotY:-.9,w:7.5,h:6,tag:"SUMMIT CREST"},{pos:[0,75,-112],rotY:-Math.PI/2,w:8,h:6.4,tag:"OVER WATERFALL"},{pos:[14,58,-104],rotY:0,pitchX:-Math.PI/2,w:8.4,h:8.4,tag:"CLIFF DIVE ↓"},{pos:[14,34,-104],rotY:0,pitchX:-Math.PI/2,w:8.4,h:8.4,tag:"WATERFALL DROP ↓"},{pos:[14,11,-92],rotY:Math.PI,w:7.8,h:6.2,tag:"LAKE PULLOUT"},{pos:[30,14,-56],rotY:Math.PI-.3,w:7.5,h:6,tag:"EAST CANYON"},{pos:[16,7,-22],rotY:Math.PI-.7,w:7.5,h:6,tag:"VALLEY RETURN"}].forEach((u,p)=>{this.addRaceGate(p,new y(...u.pos),u.rotY,u.w??7.5,u.h??6,e,t,u.pitchX??0,0,u.tag)});for(const[u,p]of[[-22,-16],[-32,-32],[22,-18],[34,-34],[-18,16],[20,18],[-44,-22],[44,-26]])this.addRealisticTree(new y(u,0,p),1.3,t)}buildNightCityScenario(t,e,n){const i=[{pos:[-26,18,-34],size:[16,36,16],name:"Cyan Plaza Tower",neon:3718648,pad:!0},{pos:[26,22,-34],size:[16,44,16],name:"Magenta Spire",neon:16007006,pad:!0},{pos:[-28,25,-72],size:[18,50,18],name:"Metro West Tower",neon:11032055},{pos:[28,20,-72],size:[18,40,18],name:"Amber Exchange",neon:16096779,pad:!0},{pos:[-24,15,-110],size:[16,30,16],name:"North-West Lofts",neon:2278750},{pos:[24,28,-110],size:[16,56,16],name:"Skyline Apex",neon:3718648},{pos:[0,30,-142],size:[26,60,16],name:"Downtown Centerpiece",neon:15485081}];for(const l of i){this.addArchitecturalBuilding(new y(...l.pos),new y(...l.size),"glass",l.name,t);const c=l.pos[1]+l.size[1]*.5;if(l.neon){const h=new re({color:l.neon}),d=new $(new Dt(l.size[0]+.35,.7,l.size[2]+.35),h);d.position.set(l.pos[0],c-1.2,l.pos[2]),this.scenarioGroup.add(d);const u=new $(new Dt(l.size[0]*.65,3.2,.35),h);u.position.set(l.pos[0],l.pos[1]*.75,l.pos[2]+l.size[2]*.5+.35),this.scenarioGroup.add(u)}l.pad&&this.addLandingPad({id:`night-${l.name}`,name:`${l.name} Helipad (${c.toFixed(0)}m)`,position:new y(l.pos[0],c+.08,l.pos[2]),radius:2.5,difficulty:"Hard"},.08,n,t)}const s=new Et({color:1976635,metalness:.7,roughness:.3}),o=new re({color:16707722});for(let l=-12;l>=-124;l-=18){const c=new $(new Dt(.4,.03,7),new re({color:16096779}));c.position.set(0,.04,l),this.scenarioGroup.add(c);for(const h of[-12,12]){const d=new $(new fe(.12,.16,7.5,8),s);d.position.set(h,3.75,l);const u=new $(new rn(.32,10,10),o);u.position.set(h+(h>0?-.9:.9),7.5,l),this.scenarioGroup.add(d,u),t.push({type:"cylinder",center:new y(h,0,l),radius:.22,height:7.6,label:"Streetlamp"})}}[{pos:[0,6.5,-24],rotY:0,tag:"AVENUE LAUNCH"},{pos:[0,14,-52],rotY:0,tag:"MIDTOWN CLIMB"},{pos:[0,22,-88],rotY:0,tag:"NEON CANYON"},{pos:[0,32,-120],rotY:0,tag:"HIGH SKYLINE"},{pos:[32,36,-128],rotY:-Math.PI/2,tag:"APEX TURN"},{pos:[48,28,-92],rotY:Math.PI,tag:"EAST CORRIDOR"},{pos:[46,18,-52],rotY:Math.PI,tag:"SPIRE SWEEP"},{pos:[26,10,-14],rotY:Math.PI+.7,tag:"DOWNTOWN DROP"},{pos:[-16,12,-14],rotY:Math.PI-.8,tag:"CROSSOVER"},{pos:[-10,6,-4],rotY:.5,tag:"FINAL APPROACH"}].forEach((l,c)=>{this.addRaceGate(c,new y(...l.pos),l.rotY,7.2,5.8,e,t,0,0,l.tag)})}buildCinematicScenario(t,e,n){this.addWaterPlane(new y(0,.03,-210),420,140);const i=0,s=-48;this.addCylinderStructure(new y(i,0,s),5.4,2.2,8159109,"Lighthouse Plinth",t,!0),this.addCylinderStructure(new y(i,2.2,s),4.2,8,15857145,"Lighthouse Base",t,!0),this.addCylinderStructure(new y(i,10.2,s),3.5,9.8,13183530,"Lighthouse Mid",t,!0),this.addCylinderStructure(new y(i,20,s),2.9,9,15857145,"Lighthouse Upper",t,!0);const o=new $(new fe(3.6,3.2,.65,24),new Et({color:1976635,roughness:.5,metalness:.5}));o.position.set(i,29.1,s),o.castShadow=!0,this.scenarioGroup.add(o);const a=new $(new fe(2.4,2.4,3.6,16),new Et({color:16708551,emissive:16096779,emissiveIntensity:1.25,roughness:.15}));a.position.set(i,31.1,s),this.scenarioGroup.add(a);const l=new ve;l.position.set(i,31.1,s);const c=new re({color:16771491,transparent:!0,opacity:.14,depthWrite:!1,side:Le});for(const p of[-1,1]){const g=new $(new cn(6.5,42,16,1,!0),c);g.rotation.z=p*(Math.PI/2),g.position.x=p*21,l.add(g)}this.scenarioGroup.add(l),this.lighthouseBeam=l;const h=new $(new cn(3.2,3.6,16),new Et({color:1976635,roughness:.45,metalness:.35}));h.position.set(i,34.6,s),h.castShadow=!0,this.scenarioGroup.add(h),this.addBridgeArch(new y(-34,0,-28),0,t),this.addBridgeArch(new y(34,0,-28),0,t);const d=[{pos:[-26,9,-76],size:[14,18,14],style:"glass",name:"West Glass Tower",hasPad:!0},{pos:[26,12,-76],size:[14,24,14],style:"glass",name:"East Skyscraper",hasPad:!0},{pos:[-22,6.5,-108],size:[12,13,12],style:"concrete",name:"North-West Loft"},{pos:[22,8,-108],size:[12,16,12],style:"glass",name:"North-East Studio"},{pos:[0,14,-132],size:[22,28,12],style:"glass",name:"Canyon Backdrop"}];for(const p of d)if(this.addArchitecturalBuilding(new y(...p.pos),new y(...p.size),p.style,p.name,t),p.hasPad){const g=p.pos[1]+p.size[1]*.5;this.addLandingPad({id:`roof-${p.name}`,name:`${p.name} Helipad (${g.toFixed(0)}m)`,position:new y(p.pos[0],g+.08,p.pos[2]),radius:2.3,difficulty:"Medium"},.08,n,t)}[{pos:[-34,4.5,-28],rotY:0},{pos:[-16,11,-56],rotY:-.4},{pos:[0,9,-92],rotY:0},{pos:[16,11,-56],rotY:-2.7},{pos:[34,4.5,-28],rotY:Math.PI}].forEach((p,g)=>{this.addRaceGate(g,new y(...p.pos),p.rotY,7.5,6,e,t)}),this.addBoulders([[-14,-42,1.5],[15,-45,1.9],[-48,-32,2.3],[48,-34,2]]);for(const[p,g]of[[-54,-18],[-58,-48],[-50,-82],[54,-18],[58,-48],[50,-82]])this.addRealisticTree(new y(p,0,g),1.25,t)}addArchitecturalBuilding(t,e,n,i,s){const o=n==="glass"?new Et({map:this.textures.buildingGlassMap,roughnessMap:this.textures.buildingGlassRoughness,roughness:.45,metalness:.62}):new Et({map:this.textures.concreteMap,roughness:.85,metalness:.08}),a=new Et({map:this.textures.concreteMap,color:6583435,roughness:.9}),l=new $(new Dt(e.x,e.y,e.z),[o,o,a,a,o,o]);l.position.copy(t),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l);const c=t.y+e.y*.5,h=new Et({color:3359061,roughness:.7}),d=.4,u=.25,p=new $(new Dt(e.x,d,u),h);p.position.set(t.x,c+d*.5,t.z-e.z*.5+u*.5);const g=p.clone();g.position.z=t.z+e.z*.5-u*.5;const v=new $(new Dt(u,d,e.z),h);v.position.set(t.x+e.x*.5-u*.5,c+d*.5,t.z);const m=v.clone();m.position.x=t.x-e.x*.5+u*.5,this.scenarioGroup.add(p,g,v,m),s.push({type:"box",min:new y(t.x-e.x*.5,t.y-e.y*.5,t.z-e.z*.5),max:new y(t.x+e.x*.5,t.y+e.y*.5,t.z+e.z*.5),label:i})}addLandingPad(t,e,n,i){const s=new fe(t.radius,t.radius*1.04,e,32),o=new Et({map:this.textures.helipadMap,roughness:.75}),a=new Et({color:16096779,roughness:.5}),l=new $(s,[a,o,a]);l.position.set(t.position.x,t.position.y-e*.5,t.position.z),l.receiveShadow=!0,l.castShadow=!0,this.scenarioGroup.add(l);const c=new re({color:t.difficulty==="Hard"?16007006:t.difficulty==="Medium"?16096779:2278750});for(let h=0;h<4;h++){const d=h/4*Math.PI*2+Math.PI/4,u=new $(new rn(.11,8,8),c);u.position.set(t.position.x+Math.cos(d)*(t.radius-.12),t.position.y+.08,t.position.z+Math.sin(d)*(t.radius-.12)),this.scenarioGroup.add(u)}n.push(t),t.position.y>.2&&i.push({type:"cylinder",center:new y(t.position.x,t.position.y-e,t.position.z),radius:t.radius,height:e,label:t.name})}addRaceGate(t,e,n,i,s,o,a,l=0,c=0,h){const d=new ve;d.position.copy(e);const u=new de(l,n,c,"YXZ"),p=new We().setFromEuler(u);d.quaternion.copy(p);const g=.42,v=Math.abs(l)>.7,m=new Et({color:v?11032055:3718648,emissive:v?8266446:165063,emissiveIntensity:.45,roughness:.3}),f=new Et({color:1976635,roughness:.6}),x=new $(new Dt(i+g*2,g,g),m);x.position.set(0,s*.5+g*.5,0),x.castShadow=!0,d.add(x);const S=new $(new Dt(i+g*2,g,g),m);S.position.set(0,-s*.5-g*.5,0),S.castShadow=!0,d.add(S);for(const M of[-1,1]){const D=new $(new Dt(g,s,g),m);if(D.position.set(M*(i*.5+g*.5),0,0),D.castShadow=!0,d.add(D),!v&&Math.abs(c)<.05){const z=e.y-s*.5-g;if(z>.1&&z<18){const B=new $(new fe(.14,.18,z,8),f);B.position.set(M*(i*.5+g*.5),-s*.5-g-z*.5,0),B.castShadow=!0,d.add(B)}}}const _=new re({color:16096779}),R=new $(new Ho(.65,0),_),A=v?0:s*.5+1.8;R.position.set(0,A,v?-1.4:0),d.add(R),this.scenarioGroup.add(d),this.gateVisuals.push({frameMat:m,beaconMesh:R,beaconMat:_,baseY:A});const C=new y(0,0,-1).applyQuaternion(p).normalize(),L=new y(1,0,0).applyQuaternion(p).normalize(),w=new y(0,1,0).applyQuaternion(p).normalize();if(o.push({id:t,position:e.clone(),normal:C,right:L,up:w,width:i,height:s,rotationY:n,pitchX:l,rollZ:c,tag:h}),!v)for(const M of[-1,1]){const D=e.clone().addScaledVector(L,M*(i*.5+g*.5));a.push({type:"cylinder",center:new y(D.x,0,D.z),radius:.28,height:e.y+s*.5+g,label:`Gate ${t+1} Post`})}}addCylinderStructure(t,e,n,i,s,o,a=!1){const l=new $(new fe(e,e,n,24),new Et({color:i,map:a?this.textures.concreteMap:null,roughness:.72,metalness:.08}));l.position.set(t.x,t.y+n*.5,t.z),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l),o.push({type:"cylinder",center:t.clone(),radius:e,height:n,label:s})}addBridgeArch(t,e,n){const l=new y(Math.cos(e),0,-Math.sin(e));for(const h of[-1,1]){const d=t.clone().addScaledVector(l,h*7.3);d.y=9.5*.5,this.addArchitecturalBuilding(d,new y(2.6,9.5,4.4),"concrete","Bridge Pillar",n)}const c=t.clone();c.y=9.5+1.1,this.addArchitecturalBuilding(c,new y(12+2.6*2,2.2,4.4+.6),"concrete","Bridge Deck",n)}addSlalomPylons(t,e){const n=new Et({color:16347926,roughness:.35}),i=new Et({color:16317180,roughness:.35});for(const s of t){const a=new $(new fe(.28,.4,8.5,12),n);a.position.set(s.x,8.5*.5,s.z),a.castShadow=!0,this.scenarioGroup.add(a);const l=new $(new fe(.32,.34,1.2,12),i);l.position.set(s.x,8.5*.72,s.z),this.scenarioGroup.add(l),e.push({type:"cylinder",center:new y(s.x,0,s.z),radius:.38,height:8.5,label:"Slalom Pylon"})}}addBoulders(t){const e=new Et({map:this.textures.concreteMap,color:8157812,roughness:.92,flatShading:!0});for(const[n,i,s]of t){const o=new $(new qs(s,1),e);o.position.set(n,s*.42,i),o.scale.set(1.25,.68,1.05),o.rotation.set(n*.3,i*.2,.1),o.castShadow=!0,o.receiveShadow=!0,this.scenarioGroup.add(o)}}addRealisticTree(t,e,n){const i=3.4*e,s=new $(new fe(.24*e,.44*e,i,9),new Et({color:6044708,roughness:.94}));s.position.set(t.x,i*.5,t.z),s.castShadow=!0,s.receiveShadow=!0,this.scenarioGroup.add(s);const o=[2511922,3106876,3897412];[{y:i+1.2*e,r:2.8*e,h:3.8*e},{y:i+3.2*e,r:2.2*e,h:3.4*e},{y:i+5*e,r:1.45*e,h:2.8*e}].forEach((l,c)=>{const h=new Et({color:o[c%o.length],roughness:.88,flatShading:!0}),d=new $(new cn(l.r,l.h,9),h);d.position.set(t.x,l.y,t.z),d.rotation.y=c*.7,d.castShadow=!0,d.receiveShadow=!0,this.scenarioGroup.add(d)}),n.push({type:"cylinder",center:new y(t.x,0,t.z),radius:1.55*e,height:i+6*e,label:"Tree"})}addWindSock(t,e){const i=new $(new fe(.06,.08,5,8),new Et({color:14870768,metalness:.45,roughness:.35}));i.position.set(t.x,t.y+5*.5,t.z),i.castShadow=!0,this.scenarioGroup.add(i);const s=new ve;s.position.set(t.x,t.y+5-.15,t.z);const o=new fe(.12,.32,1.9,12,1,!0);o.rotateX(Math.PI/2),o.translate(0,0,1);const a=new Et({color:16734751,side:Le,roughness:.6}),l=new $(o,a);l.castShadow=!0,s.add(l),this.scenarioGroup.add(s),this.windSocks.push({pivot:s,cone:l}),e.push({type:"cylinder",center:t.clone(),radius:.14,height:5,label:"Windsock Pole"})}updateVisuals(t,e,n,i){for(const o of this.clouds)o.group.position.x+=(o.speed+i.x*.25)*t,o.group.position.z+=i.z*.25*t,o.group.position.x>340&&(o.group.position.x=-340),o.group.position.x<-340&&(o.group.position.x=340),o.group.position.z>340&&(o.group.position.z=-340),o.group.position.z<-340&&(o.group.position.z=340);this.waterMesh&&(this.textures.waterNormalMap.offset.x=e*.035%1,this.textures.waterNormalMap.offset.y=e*.022%1),this.waterfallTex&&(this.waterfallTex.offset.y=e*.68%1),this.lighthouseBeam&&(this.lighthouseBeam.rotation.y=e*.42);for(let o=0;o<this.gateVisuals.length;o++){const a=this.gateVisuals[o];if(o===n){const l=.65+.35*Math.sin(e*6);a.frameMat.color.setHex(16498468),a.frameMat.emissive.setHex(16096779),a.frameMat.emissiveIntensity=.55+l*.65,a.beaconMesh.visible=!0,a.beaconMat.color.setHex(16498468),a.beaconMesh.position.y=a.baseY+Math.sin(e*4.5)*.45,a.beaconMesh.rotation.y=e*2.4}else o===(n+1)%this.gateVisuals.length?(a.frameMat.color.setHex(3718648),a.frameMat.emissive.setHex(165063),a.frameMat.emissiveIntensity=.4,a.beaconMesh.visible=!1):o<n?(a.frameMat.color.setHex(3462041),a.frameMat.emissive.setHex(366185),a.frameMat.emissiveIntensity=.3,a.beaconMesh.visible=!1):(a.frameMat.color.setHex(6583435),a.frameMat.emissive.setHex(1976635),a.frameMat.emissiveIntensity=.15,a.beaconMesh.visible=!1)}const s=Math.hypot(i.x,i.z);for(const o of this.windSocks)if(s>.15){const a=Math.atan2(i.x,i.z);o.pivot.rotation.y=a+Math.sin(e*4.2)*.08;const l=q.clamp(s/9,0,1);o.cone.rotation.x=q.lerp(1.15,.05,l)+Math.sin(e*8)*.04*l}else o.cone.rotation.x=1.25}}const ec="dji_drone_sim_env_v8";function Lg(){const r={droneProfile:"avata",timeOfDay:"golden",weather:"partly_cloudy",ambientTempC:21,ndFilter:"nd8",windSpeed:2,windDirectionDeg:45,windGusts:!0,fpvCameraTiltDeg:20,batterySimulation:!0,requireCscArm:!0,showArtificialHorizon:!0,showRuleOfThirds:!0,showStickOverlay:!0,showFlightTrail:!1,showMiniMap:!0,showHistogram:!0,showZebras:!0,soundEnabled:!0,soundVolume:.65};try{const t=localStorage.getItem(ec);if(t)return{...r,...JSON.parse(t)}}catch{}return r}class Dg{constructor(){T(this,"canvas");T(this,"renderer");T(this,"scene");T(this,"camera");T(this,"sceneBuilder");T(this,"droneModel");T(this,"particles");T(this,"people");T(this,"vehicles");T(this,"ghost");T(this,"replay");T(this,"videoRecorder");T(this,"rain");T(this,"snow");T(this,"physics");T(this,"controller");T(this,"course");T(this,"cineCoach");T(this,"sound");T(this,"hud");T(this,"calModal");T(this,"cineModal");T(this,"env");T(this,"cameraMode","chase");T(this,"paused",!1);T(this,"activeScenario");T(this,"customItems",[]);T(this,"activeTrackTargetId",null);T(this,"pendingPhotoCapture",!1);T(this,"chaseCamPos",new y(0,2.2,4));T(this,"chaseLookTarget",new y(0,.5,0));T(this,"smoothYaw",0);T(this,"lastTime",performance.now());T(this,"elapsedSec",0);T(this,"wasPeopleTooClose",!1);T(this,"wasPeopleWaving",!1);T(this,"tmpVec",new y);T(this,"tmpEuler",new de(0,0,0,"YXZ"));T(this,"tmpQuat",new We);T(this,"tmpTiltQuat",new We);T(this,"tmpProj",new y);T(this,"animate",()=>{requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)/1e3,.05);this.lastTime=t;const{input:n,actions:i,gamepad:s}=this.controller.poll(e,this.physics.state.flightMode);if(s.connected&&Math.abs(n.throttleRaw)>.2&&this.sound.unlock(),this.calModal.getIsOpen()&&this.calModal.updateLive(s),i.pause&&(this.paused=!this.paused),i.reset&&this.resetDrone(),i.armToggle&&!this.physics.state.armed&&!this.physics.state.crashed&&(this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))),i.turtleFlip&&this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!"),i.quickFlip)if(this.physics.triggerQuickTrick(i.quickFlip)){const v={frontflip:"FRONTFLIP!",backflip:"BACKFLIP!",roll_left:"BARREL ROLL LEFT!",roll_right:"BARREL ROLL!",drift_180:"180° DRIFT!"},m=i.quickFlip==="drift_180"?"Avata 2 Easy-ACRO drift · Gliding 180° past subject":"Use ACRO (4) for free manual stick flips";this.hud.showToast(v[i.quickFlip],m)}else this.hud.showToast(i.quickFlip==="drift_180"?"TAKE OFF TO DRIFT":"CLIMB ABOVE 2m TO FLIP","Need altitude clearance first");if(i.rth&&(this.physics.toggleRTH()?this.hud.showToast("RETURN TO HOME ACTIVE","Ascending to 26m and flying back to Home Pad"):this.physics.state.grounded&&this.physics.state.position.distanceTo(this.physics.state.homePosition)<2.5?this.hud.showToast("ALREADY AT HOME PAD","Take off & fly away from pad to engage RTH"):this.hud.showToast("RTH CANCELLED","Manual pilot control resumed")),i.rthShortTap&&this.hud.showToast("EMERGENCY BRAKE / HOVER","Hold RTH button (~0.6s) to Return to Home"),i.cameraToggle&&this.cycleCameraMode(),i.gimbalSnap){const v=this.physics.snapGimbalAngle();this.hud.showToast(`CAMERA ANGLE ${v>0?"+":""}${v}°`,"Scroll Gimbal Dial or Q/E for fine tilt")}if(i.cycleNdFilter){const v=["none","nd8","nd16","nd32","nd64"];this.env.ndFilter=v[(v.indexOf(this.env.ndFilter)+1)%v.length];const m=Ds(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${m.ndLabel}`,`${m.evLabel} · Shutter ${m.shutterLabel}`)}i.modeSelect&&this.setFlightMode(i.modeSelect);const o=this.replay.isActive(),a=!this.paused&&!o&&!this.calModal.getIsOpen()&&!this.cineModal.getIsOpen();if(a){this.elapsedSec+=e,this.vehicles.update(e,this.elapsedSec);const v=this.resolveActiveTrackTarget();v&&this.physics.aimGimbalAndYawAt(v.position,e);const m=this.physics.step(e,n,this.env,this.controller.getConfig().acroRates,this.activeScenario.obstacles,i.brakePressed);this.replay.recordFrame(e,this.physics.state),m.justArmed&&(this.sound.unlock(),this.sound.playArmChime(),this.hud.showToast("ROTORS ACTIVE","Push Left Stick UP to take off & climb")),m.justDisarmed&&(this.sound.playDisarmChime(),this.hud.showToast("MOTORS STOPPED","Hold sticks DOWN & IN (↘ ↙) to restart")),m.justCrashed&&(this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position));const f=this.course.update(e,this.physics.state.position,m.justLanded,m.landingVerticalSpeed);for(const x of f)if(this.hud.showToast(x.title,x.subtitle),x.type==="gate_passed")this.sound.playGateChime(x.gateIndex??1);else if(x.type==="lap_complete"){this.sound.playLapFanfare();const S=x.lapTimeSec??this.course.getStatus().bestLapTimeSec;(S!==null?this.ghost.onLapComplete(S):!1)&&this.hud.showToast("NEW GHOST SAVED!","Your 3D Best-Lap Ghost Drone will pace your next run")}else x.type==="landing_scored"&&this.sound.playLandingSuccess(x.score??80)}const l=this.course.getStatus(),c=this.ghost.update(a?e:0,l.raceRunning,l.currentLapTimeSec,this.physics.state.position,this.physics.state.quaternion);if(o){const v=this.replay.sampleAndAdvance(e);if(v){const m={...this.physics.state,position:v.pos,quaternion:v.quat,gimbalPitchDeg:v.gimbalPitchDeg,motorRpms:v.motorRpms};this.droneModel.update(m,e,!0,!0);const f=this.elapsedSec*.55;this.elapsedSec+=e,this.camera.position.set(v.pos.x+Math.sin(f)*3.4,Math.max(.6,v.pos.y+1.3),v.pos.z+Math.cos(f)*3.4),this.camera.lookAt(v.pos)}}else this.droneModel.update(this.physics.state,a?e:0,this.env.showFlightTrail,this.cameraMode!=="fpv"),this.updateCamera(e);this.sceneBuilder.updateVisuals(a?e:0,this.elapsedSec,l.activeGateIndex,this.physics.state.windVector),this.particles.update(a?e:0,this.physics.state);const h=this.people.update(a?e:0,this.physics.state.position,this.physics.state.grounded);a&&!this.physics.state.crashed&&(h.hitPerson?(this.physics.forceCrash("Safety violation: Contact with pedestrian!"),this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position)):h.tooClose&&!this.wasPeopleTooClose?this.hud.showToast("⚠ SAFETY ALERT","Too close! Pedestrians are ducking & moving away"):h.wavingCount>0&&!h.tooClose&&!this.wasPeopleWaving&&this.hud.showToast("👋 SUBJECT WAVING!","Great safe filming distance (4–12m)"),this.wasPeopleTooClose=h.tooClose,this.wasPeopleWaving=h.wavingCount>0);const d=Ds(this.env.weather,this.env.ndFilter);this.renderer.toneMappingExposure=d.toneMappingExposure,this.canvas.style.filter=d.cssFilter,this.rain.update(a?e:0,this.env.weather==="rain",this.camera.position,this.physics.state.windVector),this.snow.update(a?e:0,this.elapsedSec,this.env.weather==="snow",this.camera.position,this.physics.state.windVector);const u=a?this.cineCoach.update(e,this.elapsedSec,this.physics.state,this.camera.quaternion,n):{justCompleted:!1,state:this.cineCoach.getState()};u.justCompleted&&this.sound.playLapFanfare(),this.sound.update(this.physics.state,this.env,e,!a,this.physics.propwashIntensity);const p=this.resolveActiveTrackTarget();let g=null;if(p){this.tmpProj.copy(p.position).project(this.camera);const v=(this.tmpProj.x*.5+.5)*window.innerWidth,m=(-this.tmpProj.y*.5+.5)*window.innerHeight;g={active:!0,x:v,y:m,visible:this.tmpProj.z<1&&v>0&&v<window.innerWidth&&m>0&&m<window.innerHeight,label:p.label,distanceM:this.physics.state.position.distanceTo(p.position)}}this.renderer.render(this.scene,this.camera),this.pendingPhotoCapture&&(this.pendingPhotoCapture=!1,Jm(this.canvas)),this.hud.update({state:this.physics.state,cameraMode:this.cameraMode,input:n,gamepad:s,stickMode:this.controller.getConfig().stickMode,course:l,env:this.env,paused:this.paused,activeGateScreenPos:this.cineCoach.isActive()?null:this.computeGateWaypoint(),cineCoach:u.state,cineSubjectScreenPos:this.computeCineSubjectScreenPos(),propwashIntensity:this.physics.propwashIntensity,armHoldProgress:this.physics.armHoldProgress,exposure:d,peopleTooClose:h.tooClose,peopleWaving:h.wavingCount>0,gates:this.activeScenario.gates,pads:this.activeScenario.pads,peopleMarkers:this.people.getPeopleMarkers(),vehicleMarkers:this.vehicles.getRadarMarkers(),customItemCount:this.customItems.length,isRecordingVideo:this.videoRecorder.isRecording(),recordElapsedSec:this.videoRecorder.getElapsedSec(),replay:this.replay.getStatus(),ghostActive:c.ghostActive,ghostDistanceM:c.distanceDeltaM,activeTrack:g,sourceCanvas:this.canvas,dt:e})});const t=document.getElementById("sim-canvas");this.canvas=t;const e=document.getElementById("hud-root"),n=document.getElementById("modal-root");this.env=Lg(),this.renderer=new qm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ul,this.renderer.toneMapping=fl,this.renderer.toneMappingExposure=1.08,this.scene=new Ol;const i=new Mo(this.renderer);this.scene.environment=i.fromScene(new Xm,.04).texture,this.scene.environmentIntensity=.68,i.dispose(),this.camera=new Ve(75,window.innerWidth/window.innerHeight,.08,950),this.sceneBuilder=new Pg(this.scene,this.env.timeOfDay,this.env.weather),this.droneModel=new gg(this.scene,this.sceneBuilder.getTextures().carbonMap,this.env.droneProfile),this.particles=new xg(this.scene),this.people=new yg(this.scene),this.vehicles=new vg(this.scene),this.ghost=new ig(this.scene),this.replay=new $m,this.videoRecorder=new jm,this.rain=new ug(this.scene),this.snow=new pg(this.scene),this.physics=new og(void 0,this.env.droneProfile),this.controller=new rg,this.course=new Qm,this.cineCoach=new Zm(this.scene),this.sound=new Ym,this.calModal=new lg(n,this.controller),this.cineModal=new cg(n,{onSelectLesson:o=>this.startCinematicLesson(o),onStopLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")}}),this.hud=new mg(e,this.env,{onFlightMode:o=>this.setFlightMode(o),onCameraMode:o=>this.setCameraMode(o),onScenario:o=>this.loadScenario(o),onToggleRTH:()=>{this.physics.toggleRTH()&&this.hud.showToast("RETURN TO HOME","Climbing to safe altitude (26m)")},onReset:()=>this.resetDrone(),onArmMotors:()=>{this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))},onTurtleFlip:()=>{this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!")},onQuickFlip:()=>{this.physics.triggerQuickTrick("frontflip")?this.hud.showToast("360° FLIP!","Switch to ACRO (4) for free manual flips on sticks"):this.hud.showToast("CLIMB HIGHER TO FLIP","Climb above 2m (or switch to ACRO mode for free flips)")},onDrift180:()=>{this.physics.triggerQuickTrick("drift_180")?this.hud.showToast("180° DRIFT!","Avata 2 Easy-ACRO drift · Fly past a subject & spin 180°"):this.hud.showToast("TAKE OFF TO DRIFT","Fly above 0.7m first, then press B or 180° Drift")},onTogglePause:()=>{this.paused=!this.paused},onOpenCalibration:()=>{this.cineModal.getIsOpen()&&this.cineModal.close(),this.calModal.open()},onOpenCineAcademy:()=>{this.calModal.getIsOpen()&&this.calModal.close(),this.cineModal.open(this.cineCoach.getState())},onRestartCineLesson:()=>{const o=this.cineCoach.getActiveLesson();o&&this.startCinematicLesson(o.id)},onNextCineLesson:()=>{const o=this.cineCoach.getNextLessonId();o&&this.startCinematicLesson(o)},onExitCineLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")},onBuilderPlace:o=>this.placeCustomCourseItem(o),onBuilderUndo:()=>this.undoCustomCourseItem(),onBuilderClear:()=>this.clearCustomCourseItems(),onBuilderShare:()=>this.copyCustomCourseShareUrl(),onToggleRecordVideo:()=>{const o=this.videoRecorder.toggle(this.canvas);o.supported?o.started?this.hud.showToast("● RECORDING STARTED","Click REC again to save .webm flight video"):this.hud.showToast("VIDEO SAVED (.webm)","Downloaded to your browser Downloads folder"):this.hud.showToast("VIDEO REC UNAVAILABLE","Use Chrome or Edge to record .webm clips")},onCapturePhoto:()=>{this.sound.unlock(),this.sound.playShutterClick(),this.hud.triggerShutterFlash(),this.pendingPhotoCapture=!0,this.hud.showToast("PHOTO CAPTURED","Saved drone camera snapshot (.png)")},onToggleReplay:()=>{this.replay.isActive()?(this.replay.stopReplay(),this.hud.showToast("LIVE FLIGHT RESUMED","Exited Instant Replay")):this.replay.startReplay()?this.hud.showToast("INSTANT 30s REPLAY","Orbiting director camera · Toggle 0.5× for Slow-Mo"):this.hud.showToast("FLY FIRST TO REPLAY","Take off for a few seconds to record replay frames")},onToggleReplaySlowMo:()=>{const o=this.replay.toggleSlowMo();this.hud.showToast(o?"SLOW-MO 0.5×":"NORMAL SPEED 1.0×","Instant Replay speed updated")},onToggleActiveTrack:()=>this.toggleActiveTrack(),onEnvChanged:o=>{const a=o.timeOfDay!==this.env.timeOfDay||o.weather!==this.env.weather,l=o.weather!==this.env.weather,c=o.ndFilter!==this.env.ndFilter,h=o.droneProfile!==this.env.droneProfile;if(this.env=o,a&&this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,this.env.weather),l){const d=Ds(this.env.weather,this.env.ndFilter);this.hud.showToast(tc[this.env.weather],`Recommended filter: ${Xs[d.recommendedNd]} · Current: ${d.evLabel}`)}else if(c){const d=Ds(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${d.ndLabel}`,`${d.evLabel} · Shutter ${d.shutterLabel}`)}if(h){this.physics.setProfile(this.env.droneProfile),this.droneModel.setProfile(this.env.droneProfile);const d=$i[this.env.droneProfile];this.hud.showToast(d.name,d.summary)}try{localStorage.setItem(ec,JSON.stringify(this.env))}catch{}}}),this.loadScenario("park"),this.applyUrlParams();const s=()=>this.sound.unlock();window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0}),window.addEventListener("resize",()=>this.onResize()),this.animate()}applyUrlParams(){const t=new URLSearchParams(window.location.search),e=t.get("weather");if(e==="bright_sun"||e==="partly_cloudy"||e==="overcast"||e==="rain"||e==="snow"){this.env.weather=e;const h={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=h[e],this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,e)}const n=t.get("nd");(n==="none"||n==="nd8"||n==="nd16"||n==="nd32"||n==="nd64")&&(this.env.ndFilter=n);const i=t.get("scenario");(i==="park"||i==="racing"||i==="technical"||i==="bando"||i==="mountain"||i==="night_city"||i==="cinematic")&&this.loadScenario(i);const s=t.get("custom");if(s){const h=eg(s);h.length>0&&(this.customItems=h,this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("CUSTOM COURSE LOADED",`${h.length} custom gates / rings / pads placed!`))}const o=t.get("cine");(o==="dronie"||o==="parallax_slide"||o==="tilt_reveal"||o==="orbit"||o==="arch_crane")&&this.startCinematicLesson(o);const a=t.get("cam");(a==="fpv"||a==="chase"||a==="los")&&(this.cameraMode=a);const l=t.get("profile");(l==="avata"||l==="avata2"||l==="neo"||l==="mini4pro"||l==="fpv5")&&(this.env.droneProfile=l,this.physics.setProfile(l),this.droneModel.setProfile(l));const c=parseFloat(t.get("alt")??"");if(!Number.isNaN(c)&&c>.5){const h=parseFloat(t.get("z")??"0")||0,d=parseFloat(t.get("x")??"0")||0,u=parseFloat(t.get("yaw")??"0")||0;this.physics.teleportToPose(new y(d,c,h),q.degToRad(u),-6),this.smoothYaw=q.degToRad(u),this.chaseCamPos.set(d,c+.85,h+2.15),this.chaseLookTarget.set(d,c,h-2)}}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}loadScenario(t,e=!1){!e&&this.cineCoach.isActive()&&this.cineCoach.stop(),this.customItems=[],this.activeTrackTargetId=null,this.replay.clear(),this.activeScenario=this.sceneBuilder.buildScenario(t),this.people.populateForScenario(t),this.vehicles.populateForScenario(t),this.ghost.setScenario(t),this.course.configure(t,this.activeScenario.gates,this.activeScenario.pads),this.resetDrone();const n={park:"Training Park & Precision Pads",racing:"FPV Racing Circuit (10 Gates)",technical:"Pro 3D Technical Course (16 Gates · Up/Down/Sideways)",bando:"Indoor Bando Warehouse (8 Cinewhoop Gates)",mountain:"Mountain Ridge & 70m Waterfall Dive",night_city:"Night City Skyline (Neon Canyon)",cinematic:"Cinematic Orbit & Obstacle Alley"};e||this.hud.showToast(n[t],"Ready for takeoff")}placeCustomCourseItem(t){const e=this.physics.state;this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const n=t==="p"?Math.max(.08,e.position.y-.14):Math.max(2.6,e.position.y),i={k:t,x:e.position.x,y:n,z:e.position.z,ry:this.tmpEuler.y};this.customItems.push(i),this.rebuildActiveScenarioWithCustomItems(!1);const s={g:"CUSTOM GATE PLACED",r:"CUSTOM DIVE RING PLACED",p:"CUSTOM HELIPAD PLACED"};this.hud.showToast(s[t],`${this.customItems.length} custom objects · Click Copy Share URL to share!`)}undoCustomCourseItem(){this.customItems.length!==0&&(this.customItems.pop(),this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("UNDO",`${this.customItems.length} custom objects remaining`))}clearCustomCourseItems(){this.customItems.length!==0&&(this.customItems=[],this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("CLEARED","Removed all custom course objects"))}copyCustomCourseShareUrl(){const t=ng(this.activeScenario.scenario,this.customItems);navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(t),this.hud.showToast("SHARE URL COPIED!",`${this.customItems.length} custom objects encoded in link`)):window.prompt("Copy your shareable course URL:",t)}rebuildActiveScenarioWithCustomItems(t){const e=this.activeScenario.scenario;this.activeScenario=this.sceneBuilder.buildScenario(e),this.customItems.forEach((n,i)=>{n.k==="p"?this.sceneBuilder.addCustomPad(`custom-pad-${i}`,`Custom Pad #${i+1}`,new y(n.x,n.y,n.z),this.activeScenario.pads,this.activeScenario.obstacles):this.sceneBuilder.addCustomGate(this.activeScenario.gates.length,new y(n.x,n.y,n.z),n.ry,n.k==="r",this.activeScenario.gates,this.activeScenario.obstacles)}),this.course.configure(e,this.activeScenario.gates,this.activeScenario.pads),t&&this.resetDrone()}startCinematicLesson(t){this.activeScenario.scenario!=="cinematic"&&this.loadScenario("cinematic",!0);const e=this.cineCoach.startLesson(t);this.physics.setFlightMode("cine"),this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.cameraMode="fpv",this.env.showRuleOfThirds=!0,this.smoothYaw=e.startYawRad,this.hud.showToast(e.title,e.stickTip)}setFlightMode(t){this.physics.setFlightMode(t,this.env.fpvCameraTiltDeg),t==="acro"&&this.cameraMode==="los"&&(this.cameraMode="fpv");const e={cine:["CINE MODE","Ultra-smooth stabilized camera flight · Max 6 m/s"],normal:["NORMAL MODE","GPS hover hold & smooth braking · Max 15 m/s"],sport:["SPORT MODE","High-speed stabilized flight · Max 27 m/s"],acro:["ACRO / MANUAL MODE","Full 6-DOF FPV manual rate control · No self-leveling"]};this.hud.showToast(e[t][0],e[t][1])}setCameraMode(t){this.cameraMode=t;const e={fpv:"FPV / Drone Camera View",chase:"3rd-Person Chase View",los:"Line-of-Sight Ground Pilot View"};this.hud.showToast(e[t],"Press C anytime to cycle views")}cycleCameraMode(){const t=["fpv","chase","los"],e=t[(t.indexOf(this.cameraMode)+1)%t.length];this.setCameraMode(e)}toggleActiveTrack(){if(this.activeTrackTargetId){this.activeTrackTargetId=null,this.hud.showToast("ACTIVETRACK OFF","Manual yaw & gimbal control restored");return}const t=this.vehicles.getNearestTarget(this.physics.state.position);if(!t){this.hud.showToast("NO MOVING VEHICLES HERE","Try Park, Mountain, Night City, or Cinematic map");return}this.activeTrackTargetId=t.id,this.physics.state.flightMode==="acro"&&this.physics.setFlightMode("cine"),this.hud.showToast(`ACTIVETRACK LOCKED: ${t.label.toUpperCase()}`,"Auto-yaw & gimbal tracking active · Fly freely around subject!")}resolveActiveTrackTarget(){return this.activeTrackTargetId?this.vehicles.getTrackableTargets().find(t=>t.id===this.activeTrackTargetId)??null:null}resetDrone(){this.replay.stopReplay(),this.ghost.resetCurrentLap();const t=this.cineCoach.getActiveLesson();if(t){const e=this.cineCoach.startLesson(t.id);this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.smoothYaw=e.startYawRad;return}this.physics.reset(this.activeScenario.homePosition,!0,!this.env.requireCscArm),this.controller.resetKeyboardThrottle(),this.droneModel.clearTrail(),this.particles.clear(),this.course.resetRun(),this.smoothYaw=0,this.chaseCamPos.set(this.activeScenario.homePosition.x,this.activeScenario.homePosition.y+1.8,this.activeScenario.homePosition.z+3.8),this.chaseLookTarget.copy(this.physics.state.position)}updateCamera(t){const e=this.physics.state;if(this.cameraMode==="fpv"){const n=e.velocity.length(),i=e.flightMode==="acro"?Math.min(14,n*.42):e.flightMode==="sport"?Math.min(7,n*.22):0,s=(e.flightMode==="acro"?94:76)+i;if(Math.abs(this.camera.fov-s)>.15&&(this.camera.fov=q.lerp(this.camera.fov,s,Math.min(1,t*7)),this.camera.updateProjectionMatrix()),this.tmpVec.set(0,.01,-.18).applyQuaternion(e.quaternion),this.camera.position.copy(e.position).add(this.tmpVec),e.flightMode==="acro"||e.crashed||this.physics.isPerformingTrick()){const o=e.flightMode==="acro"&&!e.grounded?this.physics.propwashIntensity*.014+Math.min(.005,n*15e-5):0,a=o*Math.sin(this.elapsedSec*53),l=o*Math.cos(this.elapsedSec*47);this.tmpTiltQuat.setFromEuler(new de(q.degToRad(e.crashed||this.physics.isPerformingTrick()?0:e.gimbalPitchDeg)+a,0,l,"YXZ")),this.camera.quaternion.copy(e.quaternion).multiply(this.tmpTiltQuat)}else{this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const o=q.degToRad(e.gimbalPitchDeg);this.tmpQuat.setFromEuler(new de(o,this.tmpEuler.y,0,"YXZ")),this.camera.quaternion.slerp(this.tmpQuat,1-Math.exp(-t*24))}}else if(this.cameraMode==="chase"){Math.abs(this.camera.fov-72)>.2&&(this.camera.fov=q.lerp(this.camera.fov,72,Math.min(1,t*8)),this.camera.updateProjectionMatrix());const i=new y(0,1,0).applyQuaternion(e.quaternion);this.tmpVec.set(0,0,-1).applyQuaternion(e.quaternion);const s=Math.hypot(this.tmpVec.x,this.tmpVec.z);if(i.y>.35&&s>.45){const c=Math.atan2(-this.tmpVec.x,-this.tmpVec.z),h=Math.atan2(Math.sin(c-this.smoothYaw),Math.cos(c-this.smoothYaw));this.smoothYaw+=h*(1-Math.exp(-t*7.5))}const o=e.flightMode==="acro"?1.85:2.15,a=new y(e.position.x+Math.sin(this.smoothYaw)*o,Math.max(.4,e.position.y+.85),e.position.z+Math.cos(this.smoothYaw)*o);this.chaseCamPos.lerp(a,1-Math.exp(-t*9.5)),this.camera.position.copy(this.chaseCamPos);const l=new y(e.position.x-Math.sin(this.smoothYaw)*2.5,e.position.y+.15,e.position.z-Math.cos(this.smoothYaw)*2.5);this.chaseLookTarget.lerp(l,1-Math.exp(-t*12)),this.camera.lookAt(this.chaseLookTarget)}else{const n=new y(this.activeScenario.homePosition.x,1.75,this.activeScenario.homePosition.z+7.5);this.camera.position.copy(n),this.camera.lookAt(e.position);const i=n.distanceTo(e.position),s=q.clamp(68-(i-15)*.42,26,68);this.camera.fov=q.lerp(this.camera.fov,s,Math.min(1,t*6)),this.camera.updateProjectionMatrix()}}computeCineSubjectScreenPos(){const t=this.cineCoach.getActiveLesson();if(!t)return null;if(this.tmpProj.copy(t.subjectPosition).project(this.camera),this.tmpProj.z>=1)return{x:0,y:0,visible:!1};const e=(this.tmpProj.x*.5+.5)*window.innerWidth,n=(-this.tmpProj.y*.5+.5)*window.innerHeight,i=e>=0&&e<=window.innerWidth&&n>=0&&n<=window.innerHeight;return{x:e,y:n,visible:i}}computeGateWaypoint(){const t=this.course.getActiveGate();if(!t)return null;const e=this.physics.state.position.distanceTo(t.position);this.tmpProj.copy(t.position),Math.abs(t.pitchX??0)>.7||(this.tmpProj.y+=t.height*.5+1.2),this.tmpProj.project(this.camera);const i=this.tmpProj.z<1,s=window.innerWidth,o=window.innerHeight;let a=(this.tmpProj.x*.5+.5)*s,l=(-this.tmpProj.y*.5+.5)*o;i||(a=s-a,l=o-70);const c=42;a=q.clamp(a,c,s-c),l=q.clamp(l,78,o-108);const h=t.tag?` ${t.tag}`:"";return{x:a,y:l,visible:!0,distance:e,label:`G${t.id+1}${h}`}}}new Dg;

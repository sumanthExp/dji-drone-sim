var oc=Object.defineProperty;var ac=(r,t,e)=>t in r?oc(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var C=(r,t,e)=>ac(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bo="174",lc=0,Zo=1,cc=2,cl=1,hl=2,gn=3,Dn=0,Pe=1,Ne=2,Pn=0,yi=1,Qo=2,ta=3,ea=4,hc=5,Xn=100,dc=101,uc=102,pc=103,fc=104,mc=200,gc=201,vc=202,xc=203,Ur=204,Nr=205,yc=206,_c=207,Sc=208,Mc=209,bc=210,wc=211,Tc=212,Ec=213,Ac=214,Fr=0,Or=1,zr=2,Mi=3,Br=4,kr=5,Hr=6,Gr=7,dl=0,Cc=1,Rc=2,Ln=0,Pc=1,Lc=2,Dc=3,ul=4,Ic=5,Uc=6,Nc=7,pl=300,bi=301,wi=302,Vr=303,Wr=304,Xs=306,ve=1e3,$n=1001,Xr=1002,en=1003,Fc=1004,es=1005,ln=1006,Qs=1007,jn=1008,_n=1009,fl=1010,ml=1011,$i=1012,wo=1013,Kn=1014,vn=1015,Ji=1016,To=1017,Eo=1018,Ti=1020,gl=35902,vl=1021,xl=1022,tn=1023,yl=1024,_l=1025,_i=1026,Ei=1027,Sl=1028,Ao=1029,Ml=1030,Co=1031,Ro=1033,Ls=33776,Ds=33777,Is=33778,Us=33779,qr=35840,Yr=35841,$r=35842,jr=35843,Jr=36196,Kr=37492,Zr=37496,Qr=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,oo=37815,ao=37816,lo=37817,co=37818,ho=37819,uo=37820,po=37821,Ns=36492,fo=36494,mo=36495,bl=36283,go=36284,vo=36285,xo=36286,Oc=3200,zc=3201,wl=0,Bc=1,Cn="",_e="srgb",Ai="srgb-linear",zs="linear",se="srgb",ei=7680,na=519,kc=512,Hc=513,Gc=514,Tl=515,Vc=516,Wc=517,Xc=518,qc=519,ia=35044,sa="300 es",xn=2e3,Bs=2001;class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ra=1234567;const Vi=Math.PI/180,ji=180/Math.PI;function Li(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[r&255]+Ce[r>>8&255]+Ce[r>>16&255]+Ce[r>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Ht(r,t,e){return Math.max(t,Math.min(e,r))}function Po(r,t){return(r%t+t)%t}function Yc(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function $c(r,t,e){return r!==t?(e-r)/(t-r):0}function Wi(r,t,e){return(1-e)*r+e*t}function jc(r,t,e,n){return Wi(r,t,1-Math.exp(-e*n))}function Jc(r,t=1){return t-Math.abs(Po(r,t*2)-t)}function Kc(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Zc(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Qc(r,t){return r+Math.floor(Math.random()*(t-r+1))}function th(r,t){return r+Math.random()*(t-r)}function eh(r){return r*(.5-Math.random())}function nh(r){r!==void 0&&(ra=r);let t=ra+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ih(r){return r*Vi}function sh(r){return r*ji}function rh(r){return(r&r-1)===0&&r!==0}function oh(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ah(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function lh(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),d=o((t+n)/2),h=s((t-n)/2),u=o((t-n)/2),p=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*d,l*h,l*u,a*c);break;case"YZY":r.set(l*u,a*d,l*h,a*c);break;case"ZXZ":r.set(l*h,l*u,a*d,a*c);break;case"XZX":r.set(a*d,l*g,l*p,a*c);break;case"YXY":r.set(l*p,a*d,l*g,a*c);break;case"ZYZ":r.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const J={DEG2RAD:Vi,RAD2DEG:ji,generateUUID:Li,clamp:Ht,euclideanModulo:Po,mapLinear:Yc,inverseLerp:$c,lerp:Wi,damp:jc,pingpong:Jc,smoothstep:Kc,smootherstep:Zc,randInt:Qc,randFloat:th,randFloatSpread:eh,seededRandom:nh,degToRad:ih,radToDeg:sh,isPowerOfTwo:rh,ceilPowerOfTwo:oh,floorPowerOfTwo:ah,setQuaternionFromProperEuler:lh,normalize:Ie,denormalize:vi};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,i,s,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],x=i[1],S=i[4],_=i[7],P=i[2],E=i[5],A=i[8];return s[0]=o*v+a*x+l*P,s[3]=o*m+a*S+l*E,s[6]=o*f+a*_+l*A,s[1]=c*v+d*x+h*P,s[4]=c*m+d*S+h*E,s[7]=c*f+d*_+h*A,s[2]=u*v+p*x+g*P,s[5]=u*m+p*S+g*E,s[8]=u*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*s*d+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,u=a*l-d*s,p=c*s-o*l,g=e*h+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(d*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tr.makeScale(t,e)),this}rotate(t){return this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new Ot;function El(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ch(){const r=ks("canvas");return r.style.display="block",r}const oa={};function Gn(r){r in oa||(oa[r]=!0,console.warn(r))}function hh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function dh(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uh(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const aa=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),la=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){const r={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===se&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?zs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ai]:{primaries:t,whitePoint:n,transfer:zs,toXYZ:aa,fromXYZ:la,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:se,toXYZ:aa,fromXYZ:la,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),r}const Kt=ph();function yn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Si(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ni;class fh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=ks("canvas")),ni.width=t.width,ni.height=t.height;const n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mh=0;class Lo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(er(i[o].image)):s.push(er(i[o]))}else s=er(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function er(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gh=0;class Fe extends Pi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=$n,i=$n,s=ln,o=jn,a=tn,l=_n,c=Fe.DEFAULT_ANISOTROPY,d=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Li(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ve:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ve:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=pl;Fe.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,i=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(p+1)/2,P=(f+1)/2,E=(d+u)/4,A=(h+v)/4,L=(g+m)/4;return S>_&&S>P?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=E/n,s=A/n):_>P?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=E/i,s=L/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=A/s,i=L/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(u-d)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vh extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends vh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==p||d!==g){let m=1-a;const f=l*u+c*p+d*g+h*v,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const P=Math.sqrt(S),E=Math.atan2(P,f*x);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}const _=a*x;if(l=l*m+u*_,c=c*m+p*_,d=d*m+g*_,h=h*m+v*_,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-a*p,t[e+2]=c*g+d*p+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(s/2),u=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+i*c-s*l,this._y=i*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ca.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ca.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),d=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-s*h,this.z=i+l*h+s*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nr.copy(this).projectOnVector(t),this.sub(nr)}reflect(t){return this.sub(nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nr=new y,ca=new nn;class Ki{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Je):Je.fromBufferAttribute(s,o),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ui),is.subVectors(this.max,Ui),ii.subVectors(t.a,Ui),si.subVectors(t.b,Ui),ri.subVectors(t.c,Ui),Sn.subVectors(si,ii),Mn.subVectors(ri,si),Fn.subVectors(ii,ri);let e=[0,-Sn.z,Sn.y,0,-Mn.z,Mn.y,0,-Fn.z,Fn.y,Sn.z,0,-Sn.x,Mn.z,0,-Mn.x,Fn.z,0,-Fn.x,-Sn.y,Sn.x,0,-Mn.y,Mn.x,0,-Fn.y,Fn.x,0];return!ir(e,ii,si,ri,is)||(e=[1,0,0,0,1,0,0,0,1],!ir(e,ii,si,ri,is))?!1:(ss.crossVectors(Sn,Mn),e=[ss.x,ss.y,ss.z],ir(e,ii,si,ri,is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new y,new y,new y,new y,new y,new y,new y,new y],Je=new y,ns=new Ki,ii=new y,si=new y,ri=new y,Sn=new y,Mn=new y,Fn=new y,Ui=new y,is=new y,ss=new y,On=new y;function ir(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){On.fromArray(r,s);const a=i.x*Math.abs(On.x)+i.y*Math.abs(On.y)+i.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),d=n.dot(On);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const yh=new Ki,Ni=new y,sr=new y;class Zi{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ni.subVectors(t,this.center);const e=Ni.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ni,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ni.copy(t.center).add(sr)),this.expandByPoint(Ni.copy(t.center).sub(sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new y,rr=new y,rs=new y,bn=new y,or=new y,os=new y,ar=new y;class Do{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rr.copy(t).add(e).multiplyScalar(.5),rs.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(rr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(rs),a=bn.dot(this.direction),l=-bn.dot(rs),c=bn.lengthSq(),d=Math.abs(1-o*o);let h,u,p,g;if(d>0)if(h=o*l-a,u=o*a-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(rr).addScaledVector(rs,u),p}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,s){or.subVectors(e,t),os.subVectors(n,t),ar.crossVectors(or,os);let o=this.direction.dot(ar),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bn.subVectors(this.origin,t);const l=a*this.direction.dot(os.crossVectors(bn,os));if(l<0)return null;const c=a*this.direction.dot(or.cross(bn));if(c<0||l+c>o)return null;const d=-a*bn.dot(ar);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,i,s,o,a,l,c,d,h,u,p,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,d,h,u,p,g,v,m)}set(t,e,n,i,s,o,a,l,c,d,h,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/oi.setFromMatrixColumn(t,0).length(),s=1/oi.setFromMatrixColumn(t,1).length(),o=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,v=c*h;e[0]=u+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,v=c*h;e[0]=u-v*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_h,t,Sh)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),wn.crossVectors(n,ke),wn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),wn.crossVectors(n,ke)),wn.normalize(),as.crossVectors(ke,wn),i[0]=wn.x,i[4]=as.x,i[8]=ke.x,i[1]=wn.y,i[5]=as.y,i[9]=ke.y,i[2]=wn.z,i[6]=as.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],x=n[3],S=n[7],_=n[11],P=n[15],E=i[0],A=i[4],L=i[8],w=i[12],M=i[1],D=i[5],z=i[9],O=i[13],X=i[2],$=i[6],W=i[10],k=i[14],B=i[3],it=i[7],ot=i[11],ft=i[15];return s[0]=o*E+a*M+l*X+c*B,s[4]=o*A+a*D+l*$+c*it,s[8]=o*L+a*z+l*W+c*ot,s[12]=o*w+a*O+l*k+c*ft,s[1]=d*E+h*M+u*X+p*B,s[5]=d*A+h*D+u*$+p*it,s[9]=d*L+h*z+u*W+p*ot,s[13]=d*w+h*O+u*k+p*ft,s[2]=g*E+v*M+m*X+f*B,s[6]=g*A+v*D+m*$+f*it,s[10]=g*L+v*z+m*W+f*ot,s[14]=g*w+v*O+m*k+f*ft,s[3]=x*E+S*M+_*X+P*B,s[7]=x*A+S*D+_*$+P*it,s[11]=x*L+S*z+_*W+P*ot,s[15]=x*w+S*O+_*k+P*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*h-i*c*h-s*a*u+n*c*u+i*a*p-n*l*p)+v*(+e*l*p-e*c*u+s*o*u-i*o*p+i*c*d-s*l*d)+m*(+e*c*h-e*a*p-s*o*h+n*o*p+s*a*d-n*c*d)+f*(-i*a*d-e*l*h+e*a*u+i*o*h-n*o*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=h*m*c-v*u*c+v*l*p-a*m*p-h*l*f+a*u*f,S=g*u*c-d*m*c-g*l*p+o*m*p+d*l*f-o*u*f,_=d*v*c-g*h*c+g*a*p-o*v*p-d*a*f+o*h*f,P=g*h*l-d*v*l-g*a*u+o*v*u+d*a*m-o*h*m,E=e*x+n*S+i*_+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=x*A,t[1]=(v*u*s-h*m*s-v*i*p+n*m*p+h*i*f-n*u*f)*A,t[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*f+n*l*f)*A,t[3]=(h*l*s-a*u*s-h*i*c+n*u*c+a*i*p-n*l*p)*A,t[4]=S*A,t[5]=(d*m*s-g*u*s+g*i*p-e*m*p-d*i*f+e*u*f)*A,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*f-e*l*f)*A,t[7]=(o*u*s-d*l*s+d*i*c-e*u*c-o*i*p+e*l*p)*A,t[8]=_*A,t[9]=(g*h*s-d*v*s-g*n*p+e*v*p+d*n*f-e*h*f)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*f+e*a*f)*A,t[11]=(d*a*s-o*h*s-d*n*c+e*h*c+o*n*p-e*a*p)*A,t[12]=P*A,t[13]=(d*v*i-g*h*i+g*n*u-e*v*u-d*n*m+e*h*m)*A,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*A,t[15]=(o*h*i-d*a*i+d*n*l-e*h*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,d=o+o,h=a+a,u=s*c,p=s*d,g=s*h,v=o*d,m=o*h,f=a*h,x=l*c,S=l*d,_=l*h,P=n.x,E=n.y,A=n.z;return i[0]=(1-(v+f))*P,i[1]=(p+_)*P,i[2]=(g-S)*P,i[3]=0,i[4]=(p-_)*E,i[5]=(1-(u+f))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+S)*A,i[9]=(m-x)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=oi.set(i[0],i[1],i[2]).length();const o=oi.set(i[4],i[5],i[6]).length(),a=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ke.copy(this);const c=1/s,d=1/o,h=1/a;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=d,Ke.elements[5]*=d,Ke.elements[6]*=d,Ke.elements[8]*=h,Ke.elements[9]*=h,Ke.elements[10]*=h,e.setFromRotationMatrix(Ke),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=xn){const l=this.elements,c=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(a===xn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Bs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=xn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-s),u=(e+t)*c,p=(n+i)*d;let g,v;if(a===xn)g=(o+s)*h,v=-2*h;else if(a===Bs)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const oi=new y,Ke=new oe,_h=new y(0,0,0),Sh=new y(1,1,1),wn=new y,as=new y,ke=new y,ha=new oe,da=new nn;class ge{constructor(t=0,e=0,n=0,i=ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ha.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ha,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return da.setFromEuler(this),this.setFromQuaternion(da,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ge.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mh=0;const ua=new y,ai=new nn,pn=new oe,ls=new y,Fi=new y,bh=new y,wh=new nn,pa=new y(1,0,0),fa=new y(0,1,0),ma=new y(0,0,1),ga={type:"added"},Th={type:"removed"},li={type:"childadded",child:null},lr={type:"childremoved",child:null};class Se extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new y,e=new ge,n=new nn,i=new y(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(pa,t)}rotateY(t){return this.rotateOnAxis(fa,t)}rotateZ(t){return this.rotateOnAxis(ma,t)}translateOnAxis(t,e){return ua.copy(t).applyQuaternion(this.quaternion),this.position.add(ua.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pa,t)}translateY(t){return this.translateOnAxis(fa,t)}translateZ(t){return this.translateOnAxis(ma,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ls.copy(t):ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Fi,ls,this.up):pn.lookAt(ls,Fi,this.up),this.quaternion.setFromRotationMatrix(pn),i&&(pn.extractRotation(i.matrixWorld),ai.setFromRotationMatrix(pn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ga),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),lr.child=t,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ga),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new y(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new y,fn=new y,cr=new y,mn=new y,ci=new y,hi=new y,va=new y,hr=new y,dr=new y,ur=new y,pr=new ee,fr=new ee,mr=new ee;class Qe{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ze.subVectors(t,e),i.cross(Ze);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ze.subVectors(i,e),fn.subVectors(n,e),cr.subVectors(t,e);const o=Ze.dot(Ze),a=Ze.dot(fn),l=Ze.dot(cr),c=fn.dot(fn),d=fn.dot(cr),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-a*d)*u,g=(o*d-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mn.x),l.addScaledVector(o,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return pr.setScalar(0),fr.setScalar(0),mr.setScalar(0),pr.fromBufferAttribute(t,e),fr.fromBufferAttribute(t,n),mr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(pr,s.x),o.addScaledVector(fr,s.y),o.addScaledVector(mr,s.z),o}static isFrontFacing(t,e,n,i){return Ze.subVectors(n,e),fn.subVectors(t,e),Ze.cross(fn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Ze.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ci.subVectors(i,n),hi.subVectors(s,n),hr.subVectors(t,n);const l=ci.dot(hr),c=hi.dot(hr);if(l<=0&&c<=0)return e.copy(n);dr.subVectors(t,i);const d=ci.dot(dr),h=hi.dot(dr);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(ci,o);ur.subVectors(t,s);const p=ci.dot(ur),g=hi.dot(ur);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(hi,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return va.subVectors(s,i),a=(h-d)/(h-d+(p-g)),e.copy(i).addScaledVector(va,a);const f=1/(m+v+u);return o=v*f,a=u*f,e.copy(n).addScaledVector(ci,o).addScaledVector(hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function gr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Po(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=gr(o,s,t+1/3),this.g=gr(o,s,t),this.b=gr(o,s,t-1/3)}return Kt.toWorkingColorSpace(this,i),this}setStyle(t,e=_e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const n=Rl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Kt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Ht(Re.r*255,0,255))*65536+Math.round(Ht(Re.g*255,0,255))*256+Math.round(Ht(Re.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,s=Re.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=_e){Kt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(cs);const n=Wi(Tn.h,cs.h,e),i=Wi(Tn.s,cs.s,e),s=Wi(Tn.l,cs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Lt;Lt.NAMES=Rl;let Eh=0;class Qn extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=yi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Nr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ur&&(n.blendSrc=this.blendSrc),this.blendDst!==Nr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class he extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ge,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new y,hs=new pt;let Ah=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ah++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix3(t),this.setXY(e,hs.x,hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}}class Pl extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ll extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ch=0;const qe=new oe,vr=new Se,di=new y,He=new Ki,Oi=new Ki,we=new y;class pe extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(El(t)?Ll:Pl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return vr.lookAt(t),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];He.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Oi.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(He.min,Oi.min),He.expandByPoint(we),we.addVectors(He.max,Oi.max),He.expandByPoint(we)):(He.expandByPoint(Oi.min),He.expandByPoint(Oi.max))}He.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)we.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(we));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)we.fromBufferAttribute(a,c),l&&(di.fromBufferAttribute(t,c),we.add(di)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new y,l[L]=new y;const c=new y,d=new y,h=new y,u=new pt,p=new pt,g=new pt,v=new y,m=new y;function f(L,w,M){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(s,L),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(D),a[L].add(v),a[w].add(v),a[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let O=D,X=D+z;O<X;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new y,_=new y,P=new y,E=new y;function A(L){P.fromBufferAttribute(i,L),E.copy(P);const w=a[L];S.copy(w),S.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(E,w);const D=_.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,D)}for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let O=D,X=D+z;O<X;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new y,s=new y,o=new y,a=new y,l=new y,c=new y,d=new y,h=new y;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,s),h.subVectors(i,s),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,s),h.subVectors(i,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new Le(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xa=new oe,zn=new Do,ds=new Zi,ya=new y,us=new y,ps=new y,fs=new y,xr=new y,ms=new y,_a=new y,gs=new y;class Q extends Se{constructor(t=new pe,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ms.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],h=s[l];d!==0&&(xr.fromBufferAttribute(h,t),o?ms.addScaledVector(xr,d):ms.addScaledVector(xr.sub(e),d))}e.add(ms)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(ds.containsPoint(zn.origin)===!1&&(zn.intersectSphere(ds,ya)===null||zn.origin.distanceToSquared(ya)>(t.far-t.near)**2))&&(xa.copy(s).invert(),zn.copy(t.ray).applyMatrix4(xa),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,P=S;_<P;_+=3){const E=a.getX(_),A=a.getX(_+1),L=a.getX(_+2);i=vs(this,f,t,n,c,d,h,E,A,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);i=vs(this,o,t,n,c,d,h,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,P=S;_<P;_+=3){const E=_,A=_+1,L=_+2;i=vs(this,f,t,n,c,d,h,E,A,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,S=m+1,_=m+2;i=vs(this,o,t,n,c,d,h,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Rh(r,t,e,n,i,s,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Dn,a),l===null)return null;gs.copy(a),gs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(gs);return c<e.near||c>e.far?null:{distance:c,point:gs.clone(),object:r}}function vs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,us),r.getVertexPosition(l,ps),r.getVertexPosition(c,fs);const d=Rh(r,t,e,n,us,ps,fs,_a);if(d){const h=new y;Qe.getBarycoord(_a,us,ps,fs,h),i&&(d.uv=Qe.getInterpolatedAttribute(i,a,l,c,h,new pt)),s&&(d.uv1=Qe.getInterpolatedAttribute(s,a,l,c,h,new pt)),o&&(d.normal=Qe.getInterpolatedAttribute(o,a,l,c,h,new y),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new y,materialIndex:0};Qe.getNormal(us,ps,fs,u.normal),d.face=u,d.barycoord=h}return d}class Vt extends pe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(h,2));function g(v,m,f,x,S,_,P,E,A,L,w){const M=_/A,D=P/L,z=_/2,O=P/2,X=E/2,$=A+1,W=L+1;let k=0,B=0;const it=new y;for(let ot=0;ot<W;ot++){const ft=ot*D-O;for(let Ct=0;Ct<$;Ct++){const Nt=Ct*M-z;it[v]=Nt*x,it[m]=ft*S,it[f]=X,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[f]=E>0?1:-1,d.push(it.x,it.y,it.z),h.push(Ct/A),h.push(1-ot/L),k+=1}}for(let ot=0;ot<L;ot++)for(let ft=0;ft<A;ft++){const Ct=u+ft+$*ot,Nt=u+ft+$*(ot+1),Y=u+(ft+1)+$*(ot+1),nt=u+(ft+1)+$*ot;l.push(Ct,Nt,nt),l.push(Nt,Y,nt),B+=6}a.addGroup(p,B,w),p+=B,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ci(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ue(r){const t={};for(let e=0;e<r.length;e++){const n=Ci(r[e]);for(const i in n)t[i]=n[i]}return t}function Ph(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Dl(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Lh={clone:Ci,merge:Ue};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Ph(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Il extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const En=new y,Sa=new pt,Ma=new pt;class Ge extends Il{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Sa,Ma),e.subVectors(Ma,Sa)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ui=-90,pi=1;class Uh extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(ui,pi,t,e);i.layers=this.layers,this.add(i);const s=new Ge(ui,pi,t,e);s.layers=this.layers,this.add(s);const o=new Ge(ui,pi,t,e);o.layers=this.layers,this.add(o);const a=new Ge(ui,pi,t,e);a.layers=this.layers,this.add(a);const l=new Ge(ui,pi,t,e);l.layers=this.layers,this.add(l);const c=new Ge(ui,pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ul extends Fe{constructor(t,e,n,i,s,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:bi,super(t,e,n,i,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nh extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ul(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vt(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:Pn});s.uniforms.tEquirect.value=e;const o=new Q(i,s),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=ln),new Uh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Ee extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fh={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class on{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new on(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ge,this.environmentIntensity=1,this.environmentRotation=new ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const _r=new y,Oh=new y,zh=new Ot;class Vn{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_r.subVectors(n,e).cross(Oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zh.getNormalMatrix(t),i=this.coplanarPoint(_r).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new Zi,xs=new y;class Io{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,o=new Vn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],x=i[13],S=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,m-p,_-f).normalize(),n[1].setComponents(l+s,u+c,m+p,_+f).normalize(),n[2].setComponents(l+o,u+d,m+g,_+x).normalize(),n[3].setComponents(l-o,u-d,m-g,_-x).normalize(),n[4].setComponents(l-a,u-h,m-v,_-S).normalize(),e===xn)n[5].setComponents(l+a,u+h,m+v,_+S).normalize();else if(e===Bs)n[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xs.x=i.normal.x>0?t.max.x:t.min.x,xs.y=i.normal.y>0?t.max.y:t.min.y,xs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uo extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hs=new y,Gs=new y,ba=new oe,zi=new Do,ys=new Zi,Sr=new y,wa=new y;class Fl extends Se{constructor(t=new pe,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Hs.fromBufferAttribute(e,i-1),Gs.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hs.distanceTo(Gs);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(i),ys.radius+=s,t.ray.intersectsSphere(ys)===!1)return;ba.copy(i).invert(),zi.copy(t.ray).applyMatrix4(ba);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const f=d.getX(v),x=d.getX(v+1),S=_s(this,t,zi,l,f,x,v);S&&e.push(S)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(p),f=_s(this,t,zi,l,v,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const f=_s(this,t,zi,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=_s(this,t,zi,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _s(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Hs.fromBufferAttribute(a,i),Gs.fromBufferAttribute(a,s),e.distanceSqToSegment(Hs,Gs,Sr,wa)>n)return;Sr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Sr);if(!(c<t.near||c>t.far))return{distance:c,point:wa.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ta=new y,Ea=new y;class Bh extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ta.fromBufferAttribute(e,i),Ea.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ta.distanceTo(Ea);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qs extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Aa=new oe,yo=new Do,Ss=new Zi,Ms=new y;class No extends Se{constructor(t=new pe,e=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;Aa.copy(i).invert(),yo.copy(t.ray).applyMatrix4(Aa);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);Ms.fromBufferAttribute(h,m),Ca(Ms,m,l,i,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,v=p;g<v;g++)Ms.fromBufferAttribute(h,g),Ca(Ms,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ca(r,t,e,n,i,s,o){const a=yo.distanceSqToPoint(r);if(a<e){const l=new y;yo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ye extends Fe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ol extends Fe{constructor(t,e,n,i,s,o,a,l,c,d=_i){if(d!==_i&&d!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===_i&&(n=Kn),n===void 0&&d===Ei&&(n=Ti),super(null,i,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const d=n[i],u=n[i+1]-d,p=(o-d)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new pt:new y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,i=[],s=[],o=[],a=new y,l=new oe;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new y)}s[0]=new y,o[0]=new y;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ht(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(Ht(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fo extends cn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kh extends Fo{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,h){let u=(o-s)/c-(a-s)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;u*=d,p*=d,i(o,a,u,p)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const bs=new y,Mr=new Oo,br=new Oo,wr=new Oo;class zo extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new y){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%s]:(bs.subVectors(i[0],i[1]).add(i[0]),c=bs);const h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?d=i[(a+2)%s]:(bs.subVectors(i[s-1],i[s-2]).add(i[s-1]),d=bs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Mr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,m),br.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,m),wr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Mr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),br.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),wr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(Mr.calc(l),br.calc(l),wr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ra(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Hh(r,t){const e=1-r;return e*e*t}function Gh(r,t){return 2*(1-r)*r*t}function Vh(r,t){return r*r*t}function Xi(r,t,e,n){return Hh(r,t)+Gh(r,e)+Vh(r,n)}function Wh(r,t){const e=1-r;return e*e*e*t}function Xh(r,t){const e=1-r;return 3*e*e*r*t}function qh(r,t){return 3*(1-r)*r*r*t}function Yh(r,t){return r*r*r*t}function qi(r,t,e,n,i){return Wh(r,t)+Xh(r,e)+qh(r,n)+Yh(r,i)}class zl extends cn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qi(t,i.x,s.x,o.x,a.x),qi(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends cn{constructor(t=new y,e=new y,n=new y,i=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new y){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qi(t,i.x,s.x,o.x,a.x),qi(t,i.y,s.y,o.y,a.y),qi(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bl extends cn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends cn{constructor(t=new y,e=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kl extends cn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xi(t,i.x,s.x,o.x),Xi(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends cn{constructor(t=new y,e=new y,n=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new y){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xi(t,i.x,s.x,o.x),Xi(t,i.y,s.y,o.y),Xi(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gl extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ra(a,l.x,c.x,d.x,h.x),Ra(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:zo,CubicBezierCurve:zl,CubicBezierCurve3:$h,EllipseCurve:Fo,LineCurve:Bl,LineCurve3:jh,QuadraticBezierCurve:kl,QuadraticBezierCurve3:Hl,SplineCurve:Gl});class Jh extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new _o[i.type]().fromJSON(i))}return this}}class Kh extends Jh{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bl(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new kl(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new zl(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Fo(t,e,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bo extends pe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ht(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],d=1/e,h=new y,u=new pt,p=new y,g=new y,v=new y;let m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=e;x++){const S=n+x*d*i,_=Math.sin(S),P=Math.cos(S);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*_,h.y=t[E].y,h.z=t[E].x*P,o.push(h.x,h.y,h.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);const A=l[3*E+0]*_,L=l[3*E+1],w=l[3*E+0]*P;c.push(A,L,w)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const _=S+x*t.length,P=_,E=_+t.length,A=_+t.length+1,L=_+1;s.push(P,E,L),s.push(A,L,E)}this.setIndex(s),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.points,t.segments,t.phiStart,t.phiLength)}}class ko extends Bo{constructor(t=1,e=1,n=4,i=8){const s=new Kh;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ko(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ys extends pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new y,d=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=n+h/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class me extends pe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const d=[],h=[],u=[],p=[];let g=0;const v=[],m=n/2;let f=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(p,2));function x(){const _=new y,P=new y;let E=0;const A=(e-t)/n;for(let L=0;L<=s;L++){const w=[],M=L/s,D=M*(e-t)+t;for(let z=0;z<=i;z++){const O=z/i,X=O*l+a,$=Math.sin(X),W=Math.cos(X);P.x=D*$,P.y=-M*n+m,P.z=D*W,h.push(P.x,P.y,P.z),_.set($,A,W).normalize(),u.push(_.x,_.y,_.z),p.push(O,1-M),w.push(g++)}v.push(w)}for(let L=0;L<i;L++)for(let w=0;w<s;w++){const M=v[w][L],D=v[w+1][L],z=v[w+1][L+1],O=v[w][L+1];(t>0||w!==0)&&(d.push(M,D,O),E+=3),(e>0||w!==s-1)&&(d.push(D,z,O),E+=3)}c.addGroup(f,E,0),f+=E}function S(_){const P=g,E=new pt,A=new y;let L=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=i;z++){const X=z/i*l+a,$=Math.cos(X),W=Math.sin(X);A.x=w*W,A.y=m*M,A.z=w*$,h.push(A.x,A.y,A.z),u.push(0,M,0),E.x=$*.5+.5,E.y=W*.5*M+.5,p.push(E.x,E.y),g++}for(let z=0;z<i;z++){const O=P+z,X=D+z;_===!0?d.push(X,X+1,O):d.push(X+1,X,O),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends me{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $s extends pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),d(),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(s.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new y,_=new y,P=new y;for(let E=0;E<e.length;E+=3)p(e[E+0],S),p(e[E+1],_),p(e[E+2],P),l(S,_,P,x)}function l(x,S,_,P){const E=P+1,A=[];for(let L=0;L<=E;L++){A[L]=[];const w=x.clone().lerp(_,L/E),M=S.clone().lerp(_,L/E),D=E-L;for(let z=0;z<=D;z++)z===0&&L===E?A[L][z]=w:A[L][z]=w.clone().lerp(M,z/D)}for(let L=0;L<E;L++)for(let w=0;w<2*(E-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(A[L][M+1]),u(A[L+1][M]),u(A[L][M])):(u(A[L][M+1]),u(A[L+1][M+1]),u(A[L+1][M]))}}function c(x){const S=new y;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(x),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function d(){const x=new y;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];const _=m(x)/2/Math.PI+.5,P=f(x)/Math.PI+.5;o.push(_,1-P)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const S=o[x+0],_=o[x+2],P=o[x+4],E=Math.max(S,_,P),A=Math.min(S,_,P);E>.9&&A<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function p(x,S){const _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const x=new y,S=new y,_=new y,P=new y,E=new pt,A=new pt,L=new pt;for(let w=0,M=0;w<s.length;w+=9,M+=6){x.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),P.copy(x).add(S).add(_).divideScalar(3);const D=m(P);v(E,M+0,x,D),v(A,M+2,S,D),v(L,M+4,_,D)}}function v(x,S,_,P){P<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.vertices,t.indices,t.radius,t.details)}}class Vs extends $s{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}class Ho extends $s{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ho(t.radius,t.detail)}}class Jn extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<d;f++){const x=f*u-o;for(let S=0;S<c;S++){const _=S*h-s;g.push(_,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const S=x+c*f,_=x+c*(f+1),P=x+1+c*(f+1),E=x+1+c*f;p.push(S,_,E),p.push(_,P,E)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Go extends pe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],d=[];let h=t;const u=(e-t)/i,p=new y,g=new pt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const f=s+m/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let f=0;f<n;f++){const x=f+m,S=x,_=x+n+1,P=x+n+2,E=x+1;a.push(S,_,E),a.push(_,P,E)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sn extends pe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new y,u=new y,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const x=[],S=f/n;let _=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const E=P/e;h.x=-t*Math.cos(i+E*s)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(i+E*s)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(E+_,1-S),x.push(c++)}d.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const S=d[f][x+1],_=d[f][x],P=d[f+1][x],E=d[f+1][x+1];(f!==0||o>0)&&p.push(S,_,E),(f!==n-1||l<Math.PI)&&p.push(_,P,E)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ri extends pe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new y,h=new y,u=new y;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*s,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(v,m,x),o.push(m,f,x)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class js extends pe{constructor(t=new Hl(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new y,l=new y,c=new pt;let d=new y;const h=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(p,2));function v(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),x(),f()}function m(S){d=t.getPointAt(S/e,d);const _=o.normals[S],P=o.binormals[S];for(let E=0;E<=i;E++){const A=E/i*Math.PI*2,L=Math.sin(A),w=-Math.cos(A);l.x=w*_.x+L*P.x,l.y=w*_.y+L*P.y,l.z=w*_.z+L*P.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=i;_++){const P=(i+1)*(S-1)+(_-1),E=(i+1)*S+(_-1),A=(i+1)*S+_,L=(i+1)*(S-1)+_;g.push(P,E,L),g.push(E,A,L)}}function x(){for(let S=0;S<=e;S++)for(let _=0;_<=i;_++)c.x=S/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new js(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rt extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zh extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qh extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Vo extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class td extends Vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tr=new oe,Pa=new y,La=new y;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pa),La.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(La),e.updateMatrixWorld(),Tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Da=new oe,Bi=new y,Er=new y;class ed extends Vl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bi),Er.copy(n.position),Er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Er),n.updateMatrixWorld(),i.makeTranslation(-Bi.x,-Bi.y,-Bi.z),Da.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da)}}class nd extends Vo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ed}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wl extends Il{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends Vl{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sd extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rd extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Ia(r,t,e,n){const i=od(n);switch(e){case vl:return r*t;case yl:return r*t;case _l:return r*t*2;case Sl:return r*t/i.components*i.byteLength;case Ao:return r*t/i.components*i.byteLength;case Ml:return r*t*2/i.components*i.byteLength;case Co:return r*t*2/i.components*i.byteLength;case xl:return r*t*3/i.components*i.byteLength;case tn:return r*t*4/i.components*i.byteLength;case Ro:return r*t*4/i.components*i.byteLength;case Ls:case Ds:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Is:case Us:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yr:case jr:return Math.max(r,16)*Math.max(t,8)/4;case qr:case $r:return Math.max(r,8)*Math.max(t,8)/2;case Jr:case Kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ns:case fo:case mo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case bl:case go:return Math.ceil(r/4)*Math.ceil(t/4)*8;case vo:case xo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function od(r){switch(r){case _n:case fl:return{byteLength:1,components:1};case $i:case ml:case Ji:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case Kn:case wo:case vn:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xl(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ad(r){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];r.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ru=`PhysicalMaterial material;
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
#endif`,ou=`struct PhysicalMaterial {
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
}`,au=`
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
#endif`,lu=`#if defined( RE_IndirectDiffuse )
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
#endif`,cu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,du=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vu=`#if defined( USE_POINTS_UV )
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
#endif`,xu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Su=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bu=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ru=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pu=`#ifdef USE_NORMALMAP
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
#endif`,Lu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Du=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ou=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ku=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qu=`float getShadowMask() {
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
}`,Yu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$u=`#ifdef USE_SKINNING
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
#endif`,ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,Ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,fp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Dp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Up=`#define TOON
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
}`,Np=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:ld,alphahash_pars_fragment:cd,alphamap_fragment:hd,alphamap_pars_fragment:dd,alphatest_fragment:ud,alphatest_pars_fragment:pd,aomap_fragment:fd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:vd,begin_vertex:xd,beginnormal_vertex:yd,bsdfs:_d,iridescence_fragment:Sd,bumpmap_pars_fragment:Md,clipping_planes_fragment:bd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ed,color_fragment:Ad,color_pars_fragment:Cd,color_pars_vertex:Rd,color_vertex:Pd,common:Ld,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ud,displacementmap_vertex:Nd,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:zd,colorspace_pars_fragment:Bd,envmap_fragment:kd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Gd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:tu,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:$d,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Jd,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Qd,lights_toon_fragment:eu,lights_toon_pars_fragment:nu,lights_phong_fragment:iu,lights_phong_pars_fragment:su,lights_physical_fragment:ru,lights_physical_pars_fragment:ou,lights_fragment_begin:au,lights_fragment_maps:lu,lights_fragment_end:cu,logdepthbuf_fragment:hu,logdepthbuf_pars_fragment:du,logdepthbuf_pars_vertex:uu,logdepthbuf_vertex:pu,map_fragment:fu,map_pars_fragment:mu,map_particle_fragment:gu,map_particle_pars_fragment:vu,metalnessmap_fragment:xu,metalnessmap_pars_fragment:yu,morphinstance_vertex:_u,morphcolor_vertex:Su,morphnormal_vertex:Mu,morphtarget_pars_vertex:bu,morphtarget_vertex:wu,normal_fragment_begin:Tu,normal_fragment_maps:Eu,normal_pars_fragment:Au,normal_pars_vertex:Cu,normal_vertex:Ru,normalmap_pars_fragment:Pu,clearcoat_normal_fragment_begin:Lu,clearcoat_normal_fragment_maps:Du,clearcoat_pars_fragment:Iu,iridescence_pars_fragment:Uu,opaque_fragment:Nu,packing:Fu,premultiplied_alpha_fragment:Ou,project_vertex:zu,dithering_fragment:Bu,dithering_pars_fragment:ku,roughnessmap_fragment:Hu,roughnessmap_pars_fragment:Gu,shadowmap_pars_fragment:Vu,shadowmap_pars_vertex:Wu,shadowmap_vertex:Xu,shadowmask_pars_fragment:qu,skinbase_vertex:Yu,skinning_pars_vertex:$u,skinning_vertex:ju,skinnormal_vertex:Ju,specularmap_fragment:Ku,specularmap_pars_fragment:Zu,tonemapping_fragment:Qu,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:dp,cube_frag:up,depth_vert:pp,depth_frag:fp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:vp,equirect_frag:xp,linedashed_vert:yp,linedashed_frag:_p,meshbasic_vert:Sp,meshbasic_frag:Mp,meshlambert_vert:bp,meshlambert_frag:wp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Ap,meshnormal_frag:Cp,meshphong_vert:Rp,meshphong_frag:Pp,meshphysical_vert:Lp,meshphysical_frag:Dp,meshtoon_vert:Ip,meshtoon_frag:Up,points_vert:Np,points_frag:Fp,shadow_vert:Op,shadow_frag:zp,sprite_vert:Bp,sprite_frag:kp},rt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},an={basic:{uniforms:Ue([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ue([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ue([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ue([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ue([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ue([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ue([rt.points,rt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ue([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ue([rt.common,rt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ue([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ue([rt.sprite,rt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ue([rt.common,rt.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ue([rt.lights,rt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};an.physical={uniforms:Ue([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const ws={r:0,b:0,g:0},kn=new ge,Hp=new oe;function Gp(r,t,e,n,i,s,o){const a=new Lt(0);let l=s===!0?0:1,c,d,h=null,u=0,p=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const P=g(S);P===null?f(a,l):P&&P.isColor&&(f(P,1),_=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,_){const P=g(_);P&&(P.isCubeTexture||P.mapping===Xs)?(d===void 0&&(d=new Q(new Vt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ci(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),kn.copy(_.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(kn)),d.material.toneMapped=Kt.getTransfer(P.colorSpace)!==se,(h!==P||u!==P.version||p!==r.toneMapping)&&(d.material.needsUpdate=!0,h=P,u=P.version,p=r.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Q(new Jn(2,2),new In({name:"BackgroundMaterial",uniforms:Ci(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(P.colorSpace)!==se,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||u!==P.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,h=P,u=P.version,p=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,_){S.getRGB(ws,Dl(r)),n.buffers.color.setClear(ws.r,ws.g,ws.b,_,o)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:v,addToRenderList:m,dispose:x}}function Vp(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(M,D,z,O,X){let $=!1;const W=h(O,z,D);s!==W&&(s=W,c(s.object)),$=p(M,O,z,X),$&&g(M,O,z,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,D,z,O),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function d(M){return r.deleteVertexArray(M)}function h(M,D,z){const O=z.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let $=X[D.id];$===void 0&&($={},X[D.id]=$);let W=$[O];return W===void 0&&(W=u(l()),$[O]=W),W}function u(M){const D=[],z=[],O=[];for(let X=0;X<e;X++)D[X]=0,z[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,D,z,O){const X=s.attributes,$=D.attributes;let W=0;const k=z.getAttributes();for(const B in k)if(k[B].location>=0){const ot=X[B];let ft=$[B];if(ft===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(M,D,z,O){const X={},$=D.attributes;let W=0;const k=z.getAttributes();for(const B in k)if(k[B].location>=0){let ot=$[B];ot===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),X[B]=ft,W++}s.attributes=X,s.attributesNum=W,s.index=O}function v(){const M=s.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const z=s.newAttributes,O=s.enabledAttributes,X=s.attributeDivisors;z[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),X[M]!==D&&(r.vertexAttribDivisor(M,D),X[M]=D)}function x(){const M=s.newAttributes,D=s.enabledAttributes;for(let z=0,O=D.length;z<O;z++)D[z]!==M[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function S(M,D,z,O,X,$,W){W===!0?r.vertexAttribIPointer(M,D,z,X,$):r.vertexAttribPointer(M,D,z,O,X,$)}function _(M,D,z,O){v();const X=O.attributes,$=z.getAttributes(),W=D.defaultAttributeValues;for(const k in $){const B=$[k];if(B.location>=0){let it=X[k];if(it===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){const ot=it.normalized,ft=it.itemSize,Ct=t.get(it);if(Ct===void 0)continue;const Nt=Ct.buffer,Y=Ct.type,nt=Ct.bytesPerElement,_t=Y===r.INT||Y===r.UNSIGNED_INT||it.gpuType===wo;if(it.isInterleavedBufferAttribute){const at=it.data,Tt=at.stride,zt=it.offset;if(at.isInstancedInterleavedBuffer){for(let Mt=0;Mt<B.locationSize;Mt++)f(B.location+Mt,at.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Mt=0;Mt<B.locationSize;Mt++)m(B.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let Mt=0;Mt<B.locationSize;Mt++)S(B.location+Mt,ft/B.locationSize,Y,ot,Tt*nt,(zt+ft/B.locationSize*Mt)*nt,_t)}else{if(it.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)f(B.location+at,it.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let at=0;at<B.locationSize;at++)m(B.location+at);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let at=0;at<B.locationSize;at++)S(B.location+at,ft/B.locationSize,Y,ot,ft*nt,ft/B.locationSize*at*nt,_t)}}else if(W!==void 0){const ot=W[k];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(B.location,ot);break;case 3:r.vertexAttrib3fv(B.location,ot);break;case 4:r.vertexAttrib4fv(B.location,ot);break;default:r.vertexAttrib1fv(B.location,ot)}}}}x()}function P(){L();for(const M in n){const D=n[M];for(const z in D){const O=D[z];for(const X in O)d(O[X].object),delete O[X];delete D[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const z in D){const O=D[z];for(const X in O)d(O[X].object),delete O[X];delete D[z]}delete n[M.id]}function A(M){for(const D in n){const z=n[D];if(z[M.id]===void 0)continue;const O=z[M.id];for(const X in O)d(O[X].object),delete O[X];delete z[M.id]}}function L(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Wp(r,t,e){let n;function i(c){n=c}function s(c,d){r.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(r.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xp(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==tn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==_n&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!L)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function qp(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Vn,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=r.get(h);if(!i||g===null||g.length===0||s&&!m)s?d(null):c();else{const x=s?0:n,S=x*4;let _=f.clippingState||null;l.value=_,_=d(g,u,S,p);for(let P=0;P!==S;++P)_[P]=e[P];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Yp(r){let t=new WeakMap;function e(o,a){return a===Vr?o.mapping=bi:a===Wr&&(o.mapping=wi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vr||a===Wr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nh(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const xi=4,Ua=[.125,.215,.35,.446,.526,.582],qn=20,Ar=new Wl,Na=new Lt;let Cr=null,Rr=0,Pr=0,Lr=!1;const Wn=(1+Math.sqrt(5))/2,fi=1/Wn,Fa=[new y(-Wn,fi,0),new y(Wn,fi,0),new y(-fi,0,Wn),new y(fi,0,Wn),new y(0,Wn,-fi),new y(0,Wn,fi),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],$p=new y;class So{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=$p}=s;Cr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cr,Rr,Pr),this._renderer.xr.enabled=Lr,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bi||t.mapping===wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Ji,format:tn,colorSpace:Ai,depthBuffer:!1},i=Oa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(s)),this._blurMaterial=Jp(s,t,e)}return i}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,Ar)}_sceneToCubeUV(t,e,n,i,s){const l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Na),h.toneMapping=Ln,h.autoClear=!1;const g=new he({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),v=new Q(new Vt,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Na),m=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[x],s.y,s.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[x]));const _=this._cubeSize;Ts(i,S*_,x>2?_:0,_,_),h.setRenderTarget(i),m&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bi||t.mapping===wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=za());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ar)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fa[(i-s-1)%Fa.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Q(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*qn-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):qn;m>qn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qn}`);const f=[];let x=0;for(let A=0;A<qn;++A){const L=A/v,w=Math.exp(-L*L/2);f.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const _=this._sizeLods[i],P=3*_*(i>S-xi?i-S+xi:0),E=4*(this._cubeSize-_);Ts(e,P,E,3*_,2*_),l.setRenderTarget(e),l.render(h,Ar)}}function jp(r){const t=[],e=[],n=[];let i=r;const s=r-xi+1+Ua.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-xi?l=Ua[o-r+xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,L=E>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];x.set(w,v*g*E),S.set(u,m*g*E);const M=[E,E,E,E,E,E];_.set(M,f*g*E)}const P=new pe;P.setAttribute("position",new Le(x,v)),P.setAttribute("uv",new Le(S,m)),P.setAttribute("faceIndex",new Le(_,f)),t.push(P),i>xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oa(r,t,e){const n=new Zn(r,t,e);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ts(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Jp(r,t,e){const n=new Float32Array(qn),i=new y(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function za(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ba(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function Kp(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vr||l===Wr,d=l===bi||l===wi;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new So(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new So(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Zp(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(r,t,e,n){const i={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)t.update(u[p],r.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let S=0,_=x.length;S<_;S+=3){const P=x[S+0],E=x[S+1],A=x[S+2];u.push(P,E,E,A,A,P)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){const P=S+0,E=S+1,A=S+2;u.push(P,E,E,A,A,P)}}else return;const m=new(El(u)?Ll:Pl)(u,1);m.version=v;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function d(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function tf(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){r.drawElements(n,p,s,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,u*o,g),e.update(p,n,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function h(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function ef(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nf(r,t,e){const n=new WeakMap,i=new ee;function s(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let P=a.attributes.position.count*_,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*E*4*h),L=new Al(A,P,E,h);L.type=vn,L.needsUpdate=!0;const w=_*4;for(let D=0;D<h;D++){const z=f[D],O=x[D],X=S[D],$=P*E*4*D;for(let W=0;W<z.count;W++){const k=W*w;g===!0&&(i.fromBufferAttribute(z,W),A[$+k+0]=i.x,A[$+k+1]=i.y,A[$+k+2]=i.z,A[$+k+3]=0),v===!0&&(i.fromBufferAttribute(O,W),A[$+k+4]=i.x,A[$+k+5]=i.y,A[$+k+6]=i.z,A[$+k+7]=0),m===!0&&(i.fromBufferAttribute(X,W),A[$+k+8]=i.x,A[$+k+9]=i.y,A[$+k+10]=i.z,A[$+k+11]=X.itemSize===4?i.w:1)}}u={count:h,texture:L,size:new pt(P,E)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function sf(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const ql=new Fe,ka=new Ol(1,1),Yl=new Al,$l=new xh,jl=new Ul,Ha=[],Ga=[],Va=new Float32Array(16),Wa=new Float32Array(9),Xa=new Float32Array(4);function Di(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ha[i];if(s===void 0&&(s=new Float32Array(i),Ha[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Js(r,t){let e=Ga[t];e===void 0&&(e=new Int32Array(t),Ga[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function rf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function of(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function af(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function lf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function cf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Xa.set(n),r.uniformMatrix2fv(this.addr,!1,Xa),be(e,n)}}function hf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Wa.set(n),r.uniformMatrix3fv(this.addr,!1,Wa),be(e,n)}}function df(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Va.set(n),r.uniformMatrix4fv(this.addr,!1,Va),be(e,n)}}function uf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function pf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function ff(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function gf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function vf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function xf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function yf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function _f(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ka.compareFunction=Tl,s=ka):s=ql,e.setTexture2D(t||s,i)}function Sf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$l,i)}function Mf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||jl,i)}function bf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yl,i)}function wf(r){switch(r){case 5126:return rf;case 35664:return of;case 35665:return af;case 35666:return lf;case 35674:return cf;case 35675:return hf;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return pf;case 35668:case 35672:return ff;case 35669:case 35673:return mf;case 5125:return gf;case 36294:return vf;case 36295:return xf;case 36296:return yf;case 35678:case 36198:case 36298:case 36306:case 35682:return _f;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return bf}}function Tf(r,t){r.uniform1fv(this.addr,t)}function Ef(r,t){const e=Di(t,this.size,2);r.uniform2fv(this.addr,e)}function Af(r,t){const e=Di(t,this.size,3);r.uniform3fv(this.addr,e)}function Cf(r,t){const e=Di(t,this.size,4);r.uniform4fv(this.addr,e)}function Rf(r,t){const e=Di(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Pf(r,t){const e=Di(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Lf(r,t){const e=Di(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Df(r,t){r.uniform1iv(this.addr,t)}function If(r,t){r.uniform2iv(this.addr,t)}function Uf(r,t){r.uniform3iv(this.addr,t)}function Nf(r,t){r.uniform4iv(this.addr,t)}function Ff(r,t){r.uniform1uiv(this.addr,t)}function Of(r,t){r.uniform2uiv(this.addr,t)}function zf(r,t){r.uniform3uiv(this.addr,t)}function Bf(r,t){r.uniform4uiv(this.addr,t)}function kf(r,t,e){const n=this.cache,i=t.length,s=Js(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ql,s[o])}function Hf(r,t,e){const n=this.cache,i=t.length,s=Js(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||$l,s[o])}function Gf(r,t,e){const n=this.cache,i=t.length,s=Js(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||jl,s[o])}function Vf(r,t,e){const n=this.cache,i=t.length,s=Js(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Yl,s[o])}function Wf(r){switch(r){case 5126:return Tf;case 35664:return Ef;case 35665:return Af;case 35666:return Cf;case 35674:return Rf;case 35675:return Pf;case 35676:return Lf;case 5124:case 35670:return Df;case 35667:case 35671:return If;case 35668:case 35672:return Uf;case 35669:case 35673:return Nf;case 5125:return Ff;case 36294:return Of;case 36295:return zf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Hf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Vf}}class Xf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wf(e.type)}}class qf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wf(e.type)}}class Yf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Dr=/(\w+)(\])?(\[|\.)?/g;function qa(r,t){r.seq.push(t),r.map[t.id]=t}function $f(r,t,e){const n=r.name,i=n.length;for(Dr.lastIndex=0;;){const s=Dr.exec(n),o=Dr.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qa(e,c===void 0?new Xf(a,r,t):new qf(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new Yf(a),qa(e,h)),e=h}}}class Fs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);$f(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ya(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const jf=37297;let Jf=0;function Kf(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $a=new Ot;function Zf(r){Kt._getMatrix($a,Kt.workingColorSpace,r);const t=`mat3( ${$a.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case zs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ja(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Kf(r.getShaderSource(t),o)}else return i}function Qf(r,t){const e=Zf(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tm(r,t){let e;switch(t){case Pc:e="Linear";break;case Lc:e="Reinhard";break;case Dc:e="Cineon";break;case ul:e="ACESFilmic";break;case Uc:e="AgX";break;case Nc:e="Neutral";break;case Ic:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Es=new y;function em(){Kt.getLuminanceCoefficients(Es);const r=Es.x.toFixed(4),t=Es.y.toFixed(4),e=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gi).join(`
`)}function im(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sm(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Gi(r){return r!==""}function Ja(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ka(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(r){return r.replace(rm,am)}const om=new Map;function am(r,t){let e=kt[t];if(e===void 0){const n=om.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mo(e)}const lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Za(r){return r.replace(lm,cm)}function cm(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qa(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function hm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function dm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case bi:case wi:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function um(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case wi:t="ENVMAP_MODE_REFRACTION";break}return t}function pm(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case Cc:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function fm(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mm(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=hm(e),c=dm(e),d=um(e),h=pm(e),u=fm(e),p=nm(e),g=im(s),v=i.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gi).join(`
`),f.length>0&&(f+=`
`)):(m=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),f=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?kt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Qf("linearToOutputTexel",e.outputColorSpace),em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gi).join(`
`)),o=Mo(o),o=Ja(o,e),o=Ka(o,e),a=Mo(a),a=Ja(a,e),a=Ka(a,e),o=Za(o),a=Za(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+m+o,_=x+f+a,P=Ya(i,i.VERTEX_SHADER,S),E=Ya(i,i.FRAGMENT_SHADER,_);i.attachShader(v,P),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(D){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),X=i.getShaderInfoLog(E).trim();let $=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,P,E);else{const k=ja(i,P,"vertex"),B=ja(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+k+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||X==="")&&(W=!1);W&&(D.diagnostics={runnable:$,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(P),i.deleteShader(E),L=new Fs(i,v),w=sm(i,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,jf)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let gm=0;class vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xm(t),e.set(t,n)),n}}class xm{constructor(t){this.id=gm++,this.code=t,this.usedTimes=0}}function ym(r,t,e,n,i,s,o){const a=new Cl,l=new vm,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,z,O){const X=z.fog,$=O.geometry,W=w.isMeshStandardMaterial?z.environment:null,k=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),B=k&&k.mapping===Xs?k.image.height:null,it=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ft=ot!==void 0?ot.length:0;let Ct=0;$.morphAttributes.position!==void 0&&(Ct=1),$.morphAttributes.normal!==void 0&&(Ct=2),$.morphAttributes.color!==void 0&&(Ct=3);let Nt,Y,nt,_t;if(it){const ie=an[it];Nt=ie.vertexShader,Y=ie.fragmentShader}else Nt=w.vertexShader,Y=w.fragmentShader,l.update(w),nt=l.getVertexShaderID(w),_t=l.getFragmentShaderID(w);const at=r.getRenderTarget(),Tt=r.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,Mt=O.isBatchedMesh===!0,ne=!!w.map,Zt=!!w.matcap,Gt=!!k,I=!!w.aoMap,Ve=!!w.lightMap,Wt=!!w.bumpMap,Xt=!!w.normalMap,wt=!!w.displacementMap,ae=!!w.emissiveMap,bt=!!w.metalnessMap,R=!!w.roughnessMap,b=w.anisotropy>0,H=w.clearcoat>0,K=w.dispersion>0,tt=w.iridescence>0,j=w.sheen>0,St=w.transmission>0,ht=b&&!!w.anisotropyMap,gt=H&&!!w.clearcoatMap,Yt=H&&!!w.clearcoatNormalMap,st=H&&!!w.clearcoatRoughnessMap,vt=tt&&!!w.iridescenceMap,Pt=tt&&!!w.iridescenceThicknessMap,Dt=j&&!!w.sheenColorMap,xt=j&&!!w.sheenRoughnessMap,qt=!!w.specularMap,Bt=!!w.specularColorMap,re=!!w.specularIntensityMap,U=St&&!!w.transmissionMap,lt=St&&!!w.thicknessMap,q=!!w.gradientMap,Z=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Ft=!!w.extensions;let de=Ln;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(de=r.toneMapping);const Ae={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:Y,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ai,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:Zt,envMap:Gt,envMapMode:Gt&&k.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ve,bumpMap:Wt,normalMap:Xt,displacementMap:u&&wt,emissiveMap:ae,normalMapObjectSpace:Xt&&w.normalMapType===Bc,normalMapTangentSpace:Xt&&w.normalMapType===wl,metalnessMap:bt,roughnessMap:R,anisotropy:b,anisotropyMap:ht,clearcoat:H,clearcoatMap:gt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:st,dispersion:K,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:j,sheenColorMap:Dt,sheenRoughnessMap:xt,specularMap:qt,specularColorMap:Bt,specularIntensityMap:re,transmission:St,transmissionMap:U,thicknessMap:lt,gradientMap:q,opaque:w.transparent===!1&&w.blending===yi&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:ne&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Ve&&v(w.lightMap.channel),bumpMapUv:Wt&&v(w.bumpMap.channel),normalMapUv:Xt&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:ae&&v(w.emissiveMap.channel),metalnessMapUv:bt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(w.sheenRoughnessMap.channel),specularMapUv:qt&&v(w.specularMap.channel),specularColorMapUv:Bt&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:lt&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Xt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(ne||Z),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ne,flipSided:w.side===Pe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(x(M,w),S(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let D;if(M){const z=an[M];D=Lh.clone(z.uniforms)}else D=w.uniforms;return D}function P(w,M){let D;for(let z=0,O=d.length;z<O;z++){const X=d[z];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new mm(r,M,w,s),d.push(D)),D}function E(w){if(--w.usedTimes===0){const M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:d,dispose:L}}function _m(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Sm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function tl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function el(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,p,g,v,m){let f=r[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},r[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),t++,f}function a(h,u,p,g,v,m){const f=o(h,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(h,u,p,g,v,m){const f=o(h,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||Sm),n.length>1&&n.sort(u||tl),i.length>1&&i.sort(u||tl)}function d(){for(let h=t,u=r.length;h<u;h++){const p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:d,sort:c}}function Mm(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new el,r.set(n,[o])):i>=s.length?(o=new el,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function bm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new Lt};break;case"SpotLight":e={position:new y,direction:new y,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new y,halfWidth:new y,halfHeight:new y};break}return r[t.id]=e,e}}}function wm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Tm=0;function Em(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Am(r){const t=new bm,e=wm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const i=new y,s=new oe,o=new oe;function a(c){let d=0,h=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,S=0,_=0,P=0,E=0,A=0;c.sort(Em);for(let w=0,M=c.length;w<M;w++){const D=c[w],z=D.color,O=D.intensity,X=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=z.r*O,h+=z.g*O,u+=z.b*O;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],O);A++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=D.shadow.matrix,x++}n.directional[p]=W,p++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(O),W.distance=X,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[v]=W;const k=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,k.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[v]=k.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=$,_++}v++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(O),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=W,m++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(O),W.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[f]=W,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==x||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==P||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=x,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=P,L.numLightProbes=A,n.version=Tm++)}function l(c,d){let h=0,u=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const S=c[f];if(S.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(S.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function nl(r){const t=new Am(r),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Cm(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new nl(r),t.set(i,[a])):s>=o.length?(a=new nl(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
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
}`;function Lm(r,t,e){let n=new Io;const i=new pt,s=new pt,o=new ee,a=new Zh({depthPacking:zc}),l=new Qh,c={},d=e.maxTextureSize,h={[Dn]:Pe,[Pe]:Dn,[Ne]:Ne},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Rm,fragmentShader:Pm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new pe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Q(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let f=this.type;this.render=function(E,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=r.getRenderTarget(),M=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Pn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=f!==gn&&this.type===gn,X=f===gn&&this.type!==gn;for(let $=0,W=E.length;$<W;$++){const k=E[$],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const it=B.getFrameExtents();if(i.multiply(it),s.copy(B.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/it.x),i.x=s.x*it.x,B.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/it.y),i.y=s.y*it.y,B.mapSize.y=s.y)),B.map===null||O===!0||X===!0){const ft=this.type!==gn?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new Zn(i.x,i.y,ft),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const ot=B.getViewportCount();for(let ft=0;ft<ot;ft++){const Ct=B.getViewport(ft);o.set(s.x*Ct.x,s.y*Ct.y,s.x*Ct.z,s.y*Ct.w),z.viewport(o),B.updateMatrices(k,ft),n=B.getFrustum(),_(A,L,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===gn&&x(B,L),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,D)};function x(E,A){const L=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,L,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,L,p,v,null)}function S(E,A,L,w){let M=null;const D=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=M.uuid,O=A.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let $=X[O];$===void 0&&($=M.clone(),X[O]=$,A.addEventListener("dispose",P)),M=$}if(M.visible=A.visible,M.wireframe=A.wireframe,w===gn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=r.properties.get(M);z.light=L}return M}function _(E,A,L,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const O=t.update(E),X=E.material;if(Array.isArray(X)){const $=O.groups;for(let W=0,k=$.length;W<k;W++){const B=$[W],it=X[B.materialIndex];if(it&&it.visible){const ot=S(E,it,w,M);E.onBeforeShadow(r,E,A,L,O,ot,B),r.renderBufferDirect(L,null,O,ot,E,B),E.onAfterShadow(r,E,A,L,O,ot,B)}}}else if(X.visible){const $=S(E,X,w,M);E.onBeforeShadow(r,E,A,L,O,$,null),r.renderBufferDirect(L,null,O,$,E,null),E.onAfterShadow(r,E,A,L,O,$,null)}}const z=E.children;for(let O=0,X=z.length;O<X;O++)_(z[O],A,L,w,M)}function P(E){E.target.removeEventListener("dispose",P);for(const L in c){const w=c[L],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Dm={[Fr]:Or,[zr]:Hr,[Br]:Gr,[Mi]:kr,[Or]:Fr,[Hr]:zr,[Gr]:Br,[kr]:Mi};function Im(r,t){function e(){let U=!1;const lt=new ee;let q=null;const Z=new ee(0,0,0,0);return{setMask:function(ut){q!==ut&&!U&&(r.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,Ft,de,Ae){Ae===!0&&(ut*=de,dt*=de,Ft*=de),lt.set(ut,dt,Ft,de),Z.equals(lt)===!1&&(r.clearColor(ut,dt,Ft,de),Z.copy(lt))},reset:function(){U=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,q=null,Z=null,ut=null;return{setReversed:function(dt){if(lt!==dt){const Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const de=ut;ut=null,this.setClear(de)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?at(r.DEPTH_TEST):Tt(r.DEPTH_TEST)},setMask:function(dt){q!==dt&&!U&&(r.depthMask(dt),q=dt)},setFunc:function(dt){if(lt&&(dt=Dm[dt]),Z!==dt){switch(dt){case Fr:r.depthFunc(r.NEVER);break;case Or:r.depthFunc(r.ALWAYS);break;case zr:r.depthFunc(r.LESS);break;case Mi:r.depthFunc(r.LEQUAL);break;case Br:r.depthFunc(r.EQUAL);break;case kr:r.depthFunc(r.GEQUAL);break;case Hr:r.depthFunc(r.GREATER);break;case Gr:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(lt&&(dt=1-dt),r.clearDepth(dt),ut=dt)},reset:function(){U=!1,q=null,Z=null,ut=null,lt=!1}}}function i(){let U=!1,lt=null,q=null,Z=null,ut=null,dt=null,Ft=null,de=null,Ae=null;return{setTest:function(ie){U||(ie?at(r.STENCIL_TEST):Tt(r.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!U&&(r.stencilMask(ie),lt=ie)},setFunc:function(ie,$e,hn){(q!==ie||Z!==$e||ut!==hn)&&(r.stencilFunc(ie,$e,hn),q=ie,Z=$e,ut=hn)},setOp:function(ie,$e,hn){(dt!==ie||Ft!==$e||de!==hn)&&(r.stencilOp(ie,$e,hn),dt=ie,Ft=$e,de=hn)},setLocked:function(ie){U=ie},setClear:function(ie){Ae!==ie&&(r.clearStencil(ie),Ae=ie)},reset:function(){U=!1,lt=null,q=null,Z=null,ut=null,dt=null,Ft=null,de=null,Ae=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,S=null,_=null,P=null,E=null,A=new Lt(0,0,0),L=0,w=!1,M=null,D=null,z=null,O=null,X=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,k=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=k>=2);let it=null,ot={};const ft=r.getParameter(r.SCISSOR_BOX),Ct=r.getParameter(r.VIEWPORT),Nt=new ee().fromArray(ft),Y=new ee().fromArray(Ct);function nt(U,lt,q,Z){const ut=new Uint8Array(4),dt=r.createTexture();r.bindTexture(U,dt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<q;Ft++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(lt+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return dt}const _t={};_t[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(r.DEPTH_TEST),o.setFunc(Mi),Wt(!1),Xt(Zo),at(r.CULL_FACE),I(Pn);function at(U){d[U]!==!0&&(r.enable(U),d[U]=!0)}function Tt(U){d[U]!==!1&&(r.disable(U),d[U]=!1)}function zt(U,lt){return h[U]!==lt?(r.bindFramebuffer(U,lt),h[U]=lt,U===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=lt),U===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Mt(U,lt){let q=p,Z=!1;if(U){q=u.get(lt),q===void 0&&(q=[],u.set(lt,q));const ut=U.textures;if(q.length!==ut.length||q[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Ft=ut.length;dt<Ft;dt++)q[dt]=r.COLOR_ATTACHMENT0+dt;q.length=ut.length,Z=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,Z=!0);Z&&r.drawBuffers(q)}function ne(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const Zt={[Xn]:r.FUNC_ADD,[dc]:r.FUNC_SUBTRACT,[uc]:r.FUNC_REVERSE_SUBTRACT};Zt[pc]=r.MIN,Zt[fc]=r.MAX;const Gt={[mc]:r.ZERO,[gc]:r.ONE,[vc]:r.SRC_COLOR,[Ur]:r.SRC_ALPHA,[bc]:r.SRC_ALPHA_SATURATE,[Sc]:r.DST_COLOR,[yc]:r.DST_ALPHA,[xc]:r.ONE_MINUS_SRC_COLOR,[Nr]:r.ONE_MINUS_SRC_ALPHA,[Mc]:r.ONE_MINUS_DST_COLOR,[_c]:r.ONE_MINUS_DST_ALPHA,[wc]:r.CONSTANT_COLOR,[Tc]:r.ONE_MINUS_CONSTANT_COLOR,[Ec]:r.CONSTANT_ALPHA,[Ac]:r.ONE_MINUS_CONSTANT_ALPHA};function I(U,lt,q,Z,ut,dt,Ft,de,Ae,ie){if(U===Pn){v===!0&&(Tt(r.BLEND),v=!1);return}if(v===!1&&(at(r.BLEND),v=!0),U!==hc){if(U!==m||ie!==w){if((f!==Xn||_!==Xn)&&(r.blendEquation(r.FUNC_ADD),f=Xn,_=Xn),ie)switch(U){case yi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qo:r.blendFunc(r.ONE,r.ONE);break;case ta:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ea:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case yi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qo:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ta:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ea:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,S=null,P=null,E=null,A.set(0,0,0),L=0,m=U,w=ie}return}ut=ut||lt,dt=dt||q,Ft=Ft||Z,(lt!==f||ut!==_)&&(r.blendEquationSeparate(Zt[lt],Zt[ut]),f=lt,_=ut),(q!==x||Z!==S||dt!==P||Ft!==E)&&(r.blendFuncSeparate(Gt[q],Gt[Z],Gt[dt],Gt[Ft]),x=q,S=Z,P=dt,E=Ft),(de.equals(A)===!1||Ae!==L)&&(r.blendColor(de.r,de.g,de.b,Ae),A.copy(de),L=Ae),m=U,w=!1}function Ve(U,lt){U.side===Ne?Tt(r.CULL_FACE):at(r.CULL_FACE);let q=U.side===Pe;lt&&(q=!q),Wt(q),U.blending===yi&&U.transparent===!1?I(Pn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Z=U.stencilWrite;a.setTest(Z),Z&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):Tt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function Xt(U){U!==lc?(at(r.CULL_FACE),U!==D&&(U===Zo?r.cullFace(r.BACK):U===cc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Tt(r.CULL_FACE),D=U}function wt(U){U!==z&&(W&&r.lineWidth(U),z=U)}function ae(U,lt,q){U?(at(r.POLYGON_OFFSET_FILL),(O!==lt||X!==q)&&(r.polygonOffset(lt,q),O=lt,X=q)):Tt(r.POLYGON_OFFSET_FILL)}function bt(U){U?at(r.SCISSOR_TEST):Tt(r.SCISSOR_TEST)}function R(U){U===void 0&&(U=r.TEXTURE0+$-1),it!==U&&(r.activeTexture(U),it=U)}function b(U,lt,q){q===void 0&&(it===null?q=r.TEXTURE0+$-1:q=it);let Z=ot[q];Z===void 0&&(Z={type:void 0,texture:void 0},ot[q]=Z),(Z.type!==U||Z.texture!==lt)&&(it!==q&&(r.activeTexture(q),it=q),r.bindTexture(U,lt||_t[U]),Z.type=U,Z.texture=lt)}function H(){const U=ot[it];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){Nt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Nt.copy(U))}function xt(U){Y.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function qt(U,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let Z=q.get(U);Z===void 0&&(Z=r.getUniformBlockIndex(lt,U.name),q.set(U,Z))}function Bt(U,lt){const Z=c.get(lt).get(U);l.get(lt)!==Z&&(r.uniformBlockBinding(lt,Z,U.__bindingPointIndex),l.set(lt,Z))}function re(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},it=null,ot={},h={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,S=null,_=null,P=null,E=null,A=new Lt(0,0,0),L=0,w=!1,M=null,D=null,z=null,O=null,X=null,Nt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:Tt,bindFramebuffer:zt,drawBuffers:Mt,useProgram:ne,setBlending:I,setMaterial:Ve,setFlipSided:Wt,setCullFace:Xt,setLineWidth:wt,setPolygonOffset:ae,setScissorTest:bt,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:Yt,texStorage3D:st,texSubImage2D:j,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Dt,viewport:xt,reset:re}}function Um(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):ks("canvas")}function v(R,b,H){let K=1;const tt=bt(R);if((tt.width>H||tt.height>H)&&(K=H/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(K*tt.width),St=Math.floor(K*tt.height);h===void 0&&(h=g(j,St));const ht=b?g(j,St):h;return ht.width=j,ht.height=St,ht.getContext("2d").drawImage(R,0,0,j,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+St+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(R,b,H,K,tt=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),b===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),b===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),b===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),b===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),b===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),b===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),b===r.RGBA){const St=tt?zs:Kt.getTransfer(K);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=St===se?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,b){let H;return R?b===null||b===Kn||b===Ti?H=r.DEPTH24_STENCIL8:b===vn?H=r.DEPTH32F_STENCIL8:b===$i&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Kn||b===Ti?H=r.DEPTH_COMPONENT24:b===vn?H=r.DEPTH_COMPONENT32F:b===$i&&(H=r.DEPTH_COMPONENT16),H}function P(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),L(b),b.isVideoTexture&&d.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),M(b)}function L(R){const b=n.get(R);if(b.__webglInit===void 0)return;const H=R.source,K=u.get(H);if(K){const tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(R),Object.keys(K).length===0&&u.delete(H)}n.remove(R)}function w(R){const b=n.get(R);r.deleteTexture(b.__webglTexture);const H=R.source,K=u.get(H);delete K[b.__cacheKey],o.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)r.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else r.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)r.deleteFramebuffer(b.__webglFramebuffer[K]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=R.textures;for(let K=0,tt=H.length;K<tt;K++){const j=n.get(H[K]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(R)}let D=0;function z(){D=0}function O(){const R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function X(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function $(R,b){const H=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,R,b);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+b)}function W(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Y(H,R,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+b)}function k(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Y(H,R,b);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+b)}function B(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){nt(H,R,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+b)}const it={[ve]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[Xr]:r.MIRRORED_REPEAT},ot={[en]:r.NEAREST,[Fc]:r.NEAREST_MIPMAP_NEAREST,[es]:r.NEAREST_MIPMAP_LINEAR,[ln]:r.LINEAR,[Qs]:r.LINEAR_MIPMAP_NEAREST,[jn]:r.LINEAR_MIPMAP_LINEAR},ft={[kc]:r.NEVER,[qc]:r.ALWAYS,[Hc]:r.LESS,[Tl]:r.LEQUAL,[Gc]:r.EQUAL,[Xc]:r.GEQUAL,[Vc]:r.GREATER,[Wc]:r.NOTEQUAL};function Ct(R,b){if(b.type===vn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Qs||b.magFilter===es||b.magFilter===jn||b.minFilter===ln||b.minFilter===Qs||b.minFilter===es||b.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,it[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,it[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,it[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ot[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==es&&b.minFilter!==jn||b.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const K=b.source;let tt=u.get(K);tt===void 0&&(tt={},u.set(K,tt));const j=X(b);if(j!==R.__cacheKey){tt[j]===void 0&&(tt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[j].usedTimes++;const St=tt[R.__cacheKey];St!==void 0&&(tt[R.__cacheKey].usedTimes--,St.usedTimes===0&&w(b)),R.__cacheKey=j,R.__webglTexture=tt[j].texture}return H}function Y(R,b,H){let K=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=r.TEXTURE_3D);const tt=Nt(R,b),j=b.source;e.bindTexture(K,R.__webglTexture,r.TEXTURE0+H);const St=n.get(j);if(j.version!==St.__version||tt===!0){e.activeTexture(r.TEXTURE0+H);const ht=Kt.getPrimaries(Kt.workingColorSpace),gt=b.colorSpace===Cn?null:Kt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Cn||ht===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let st=v(b.image,!1,i.maxTextureSize);st=ae(b,st);const vt=s.convert(b.format,b.colorSpace),Pt=s.convert(b.type);let Dt=S(b.internalFormat,vt,Pt,b.colorSpace,b.isVideoTexture);Ct(K,b);let xt;const qt=b.mipmaps,Bt=b.isVideoTexture!==!0,re=St.__version===void 0||tt===!0,U=j.dataReady,lt=P(b,st);if(b.isDepthTexture)Dt=_(b.format===Ei,b.type),re&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Pt,null));else if(b.isDataTexture)if(qt.length>0){Bt&&re&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)xt=qt[q],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(r.TEXTURE_2D,q,Dt,xt.width,xt.height,0,vt,Pt,xt.data);b.generateMipmaps=!1}else Bt?(re&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,st.width,st.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,vt,Pt,st.data)):e.texImage2D(r.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Pt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Dt,qt[0].width,qt[0].height,st.depth);for(let q=0,Z=qt.length;q<Z;q++)if(xt=qt[q],b.format!==tn)if(vt!==null)if(Bt){if(U)if(b.layerUpdates.size>0){const ut=Ia(xt.width,xt.height,b.format,b.type);for(const dt of b.layerUpdates){const Ft=xt.data.subarray(dt*ut/xt.data.BYTES_PER_ELEMENT,(dt+1)*ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,dt,xt.width,xt.height,1,vt,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,st.depth,vt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Dt,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,st.depth,vt,Pt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Dt,xt.width,xt.height,st.depth,0,vt,Pt,xt.data)}else{Bt&&re&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)xt=qt[q],b.format!==tn?vt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(r.TEXTURE_2D,q,Dt,xt.width,xt.height,0,vt,Pt,xt.data)}else if(b.isDataArrayTexture)if(Bt){if(re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Dt,st.width,st.height,st.depth),U)if(b.layerUpdates.size>0){const q=Ia(st.width,st.height,b.format,b.type);for(const Z of b.layerUpdates){const ut=st.data.subarray(Z*q/st.data.BYTES_PER_ELEMENT,(Z+1)*q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,vt,Pt,ut)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Pt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,vt,Pt,st.data);else if(b.isData3DTexture)Bt?(re&&e.texStorage3D(r.TEXTURE_3D,lt,Dt,st.width,st.height,st.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Pt,st.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,vt,Pt,st.data);else if(b.isFramebufferTexture){if(re)if(Bt)e.texStorage2D(r.TEXTURE_2D,lt,Dt,st.width,st.height);else{let q=st.width,Z=st.height;for(let ut=0;ut<lt;ut++)e.texImage2D(r.TEXTURE_2D,ut,Dt,q,Z,0,vt,Pt,null),q>>=1,Z>>=1}}else if(qt.length>0){if(Bt&&re){const q=bt(qt[0]);e.texStorage2D(r.TEXTURE_2D,lt,Dt,q.width,q.height)}for(let q=0,Z=qt.length;q<Z;q++)xt=qt[q],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,vt,Pt,xt):e.texImage2D(r.TEXTURE_2D,q,Dt,vt,Pt,xt);b.generateMipmaps=!1}else if(Bt){if(re){const q=bt(st);e.texStorage2D(r.TEXTURE_2D,lt,Dt,q.width,q.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Pt,st)}else e.texImage2D(r.TEXTURE_2D,0,Dt,vt,Pt,st);m(b)&&f(K),St.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,H){if(b.image.length!==6)return;const K=Nt(R,b),tt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+H);const j=n.get(tt);if(tt.version!==j.__version||K===!0){e.activeTexture(r.TEXTURE0+H);const St=Kt.getPrimaries(Kt.workingColorSpace),ht=b.colorSpace===Cn?null:Kt.getPrimaries(b.colorSpace),gt=b.colorSpace===Cn||St===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let Z=0;Z<6;Z++)!Yt&&!st?vt[Z]=v(b.image[Z],!0,i.maxCubemapSize):vt[Z]=st?b.image[Z].image:b.image[Z],vt[Z]=ae(b,vt[Z]);const Pt=vt[0],Dt=s.convert(b.format,b.colorSpace),xt=s.convert(b.type),qt=S(b.internalFormat,Dt,xt,b.colorSpace),Bt=b.isVideoTexture!==!0,re=j.__version===void 0||K===!0,U=tt.dataReady;let lt=P(b,Pt);Ct(r.TEXTURE_CUBE_MAP,b);let q;if(Yt){Bt&&re&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,qt,Pt.width,Pt.height);for(let Z=0;Z<6;Z++){q=vt[Z].mipmaps;for(let ut=0;ut<q.length;ut++){const dt=q[ut];b.format!==tn?Dt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,qt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,dt.width,dt.height,Dt,xt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,qt,dt.width,dt.height,0,Dt,xt,dt.data)}}}else{if(q=b.mipmaps,Bt&&re){q.length>0&&lt++;const Z=bt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,vt[Z].width,vt[Z].height,Dt,xt,vt[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,vt[Z].width,vt[Z].height,0,Dt,xt,vt[Z].data);for(let ut=0;ut<q.length;ut++){const Ft=q[ut].image[Z].image;Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Ft.width,Ft.height,Dt,xt,Ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,qt,Ft.width,Ft.height,0,Dt,xt,Ft.data)}}else{Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Dt,xt,vt[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,Dt,xt,vt[Z]);for(let ut=0;ut<q.length;ut++){const dt=q[ut];Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Dt,xt,dt.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,qt,Dt,xt,dt.image[Z])}}}m(b)&&f(r.TEXTURE_CUBE_MAP),j.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,H,K,tt,j){const St=s.convert(H.format,H.colorSpace),ht=s.convert(H.type),gt=S(H.internalFormat,St,ht,H.colorSpace),Yt=n.get(b),st=n.get(H);if(st.__renderTarget=b,!Yt.__hasExternalTextures){const vt=Math.max(1,b.width>>j),Pt=Math.max(1,b.height>>j);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,gt,vt,Pt,b.depth,0,St,ht,null):e.texImage2D(tt,j,gt,vt,Pt,0,St,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),Xt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,tt,st.__webglTexture,0,Wt(b)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,tt,st.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(R,b,H){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){const K=b.depthTexture,tt=K&&K.isDepthTexture?K.type:null,j=_(b.stencilBuffer,tt),St=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Wt(b);Xt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,j,b.width,b.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,j,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,j,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,R)}else{const K=b.textures;for(let tt=0;tt<K.length;tt++){const j=K[tt],St=s.convert(j.format,j.colorSpace),ht=s.convert(j.type),gt=S(j.internalFormat,St,ht,j.colorSpace),Yt=Wt(b);H&&Xt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,gt,b.width,b.height):Xt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,gt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,gt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);const tt=K.__webglTexture,j=Wt(b);if(b.depthTexture.format===_i)Xt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Ei)Xt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function zt(R){const b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=r.createRenderbuffer(),at(b.__webglDepthbuffer[K],R,!1);else{const tt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),at(b.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(R,b,H){const K=n.get(R);b!==void 0&&_t(K.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&zt(R)}function ne(R){const b=R.texture,H=n.get(R),K=n.get(b);R.addEventListener("dispose",A);const tt=R.textures,j=R.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=b.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let gt=0;gt<b.mipmaps.length;gt++)H.__webglFramebuffer[ht][gt]=r.createFramebuffer()}else H.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)H.__webglFramebuffer[ht]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(St)for(let ht=0,gt=tt.length;ht<gt;ht++){const Yt=n.get(tt[ht]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&Xt(R)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];H.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Yt=s.convert(gt.format,gt.colorSpace),st=s.convert(gt.type),vt=S(gt.internalFormat,Yt,st,gt.colorSpace,R.isXRRenderTarget===!0),Pt=Wt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,vt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),at(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ct(r.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)_t(H.__webglFramebuffer[ht][gt],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else _t(H.__webglFramebuffer[ht],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,gt=tt.length;ht<gt;ht++){const Yt=tt[ht],st=n.get(Yt);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),Ct(r.TEXTURE_2D,Yt),_t(H.__webglFramebuffer,R,Yt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(Yt)&&f(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Ct(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)_t(H.__webglFramebuffer[gt],R,b,r.COLOR_ATTACHMENT0,ht,gt);else _t(H.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,ht,0);m(b)&&f(ht),e.unbindTexture()}R.depthBuffer&&zt(R)}function Zt(R){const b=R.textures;for(let H=0,K=b.length;H<K;H++){const tt=b[H];if(m(tt)){const j=x(R),St=n.get(tt).__webglTexture;e.bindTexture(j,St),f(j),e.unbindTexture()}}}const Gt=[],I=[];function Ve(R){if(R.samples>0){if(Xt(R)===!1){const b=R.textures,H=R.width,K=R.height;let tt=r.COLOR_BUFFER_BIT;const j=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(R),ht=b.length>1;if(ht)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);const Yt=n.get(b[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,H,K,0,0,H,K,tt,r.NEAREST),l===!0&&(Gt.length=0,I.length=0,Gt.push(r.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(j),I.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);const Yt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Wt(R){return Math.min(i.maxSamples,R.samples)}function Xt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(R){const b=o.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function ae(R,b){const H=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ai&&H!==Cn&&(Kt.getTransfer(H)===se?(K!==tn||tt!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=Mt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Xt}function Nm(r,t){function e(n,i=Cn){let s;const o=Kt.getTransfer(i);if(n===_n)return r.UNSIGNED_BYTE;if(n===To)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return r.BYTE;if(n===ml)return r.SHORT;if(n===$i)return r.UNSIGNED_SHORT;if(n===wo)return r.INT;if(n===Kn)return r.UNSIGNED_INT;if(n===vn)return r.FLOAT;if(n===Ji)return r.HALF_FLOAT;if(n===vl)return r.ALPHA;if(n===xl)return r.RGB;if(n===tn)return r.RGBA;if(n===yl)return r.LUMINANCE;if(n===_l)return r.LUMINANCE_ALPHA;if(n===_i)return r.DEPTH_COMPONENT;if(n===Ei)return r.DEPTH_STENCIL;if(n===Sl)return r.RED;if(n===Ao)return r.RED_INTEGER;if(n===Ml)return r.RG;if(n===Co)return r.RG_INTEGER;if(n===Ro)return r.RGBA_INTEGER;if(n===Ls||n===Ds||n===Is||n===Us)if(o===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===Yr||n===$r||n===jr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$r)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jr||n===Kr||n===Zr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jr||n===Kr)return o===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zr)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===to||n===eo||n===no||n===io||n===so||n===ro||n===oo||n===ao||n===lo||n===co||n===ho||n===uo||n===po)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qr)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===fo||n===mo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ns)return o===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===go||n===vo||n===xo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ns)return s.COMPRESSED_RED_RGTC1_EXT;if(n===go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Om=`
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

}`;class zm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new In({vertexShader:Fm,fragmentShader:Om,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bm extends Pi{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const v=new zm,m=e.getContextAttributes();let f=null,x=null;const S=[],_=[],P=new pt;let E=null;const A=new Ge;A.viewport=new ee;const L=new Ge;L.viewport=new ee;const w=[A,L],M=new rd;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=S[Y];return nt===void 0&&(nt=new yr,S[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=S[Y];return nt===void 0&&(nt=new yr,S[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=S[Y];return nt===void 0&&(nt=new yr,S[Y]=nt),nt.getHandSpace()};function O(Y){const nt=_.indexOf(Y.inputSource);if(nt===-1)return;const _t=S[nt];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||o),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",$);for(let Y=0;Y<S.length;Y++){const nt=_[Y];nt!==null&&(_[Y]=null,S[Y].disconnect(nt))}D=null,z=null,v.reset(),t.setRenderTarget(f),p=null,u=null,h=null,i=null,x=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",X),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,at=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?Ei:_i,at=m.stencil?Ti:Kn);const zt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Zn(u.textureWidth,u.textureHeight,{format:tn,type:_n,depthTexture:new Ol(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Zn(p.framebufferWidth,p.framebufferHeight,{format:tn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Y){for(let nt=0;nt<Y.removed.length;nt++){const _t=Y.removed[nt],at=_.indexOf(_t);at>=0&&(_[at]=null,S[at].disconnect(_t))}for(let nt=0;nt<Y.added.length;nt++){const _t=Y.added[nt];let at=_.indexOf(_t);if(at===-1){for(let zt=0;zt<S.length;zt++)if(zt>=_.length){_.push(_t),at=zt;break}else if(_[zt]===null){_[zt]=_t,at=zt;break}if(at===-1)break}const Tt=S[at];Tt&&Tt.connect(_t)}}const W=new y,k=new y;function B(Y,nt,_t){W.setFromMatrixPosition(nt.matrixWorld),k.setFromMatrixPosition(_t.matrixWorld);const at=W.distanceTo(k),Tt=nt.projectionMatrix.elements,zt=_t.projectionMatrix.elements,Mt=Tt[14]/(Tt[10]-1),ne=Tt[14]/(Tt[10]+1),Zt=(Tt[9]+1)/Tt[5],Gt=(Tt[9]-1)/Tt[5],I=(Tt[8]-1)/Tt[0],Ve=(zt[8]+1)/zt[0],Wt=Mt*I,Xt=Mt*Ve,wt=at/(-I+Ve),ae=wt*-I;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ae),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const bt=Mt+wt,R=ne+wt,b=Wt-ae,H=Xt+(at-ae),K=Zt*ne/R*bt,tt=Gt*ne/R*bt;Y.projectionMatrix.makePerspective(b,H,K,tt,bt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function it(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let nt=Y.near,_t=Y.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),M.near=L.near=A.near=nt,M.far=L.far=A.far=_t,(D!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),A.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const at=Y.parent,Tt=M.cameras;it(M,at);for(let zt=0;zt<Tt.length;zt++)it(Tt[zt],at);Tt.length===2?B(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),ot(Y,M,at)};function ot(Y,nt,_t){_t===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ji*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ft=null;function Ct(Y,nt){if(d=nt.getViewerPose(c||o),g=nt,d!==null){const _t=d.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let at=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let Mt=0;Mt<_t.length;Mt++){const ne=_t[Mt];let Zt=null;if(p!==null)Zt=p.getViewport(ne);else{const I=h.getViewSubImage(u,ne);Zt=I.viewport,Mt===0&&(t.setRenderTargetTextures(x,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(x))}let Gt=w[Mt];Gt===void 0&&(Gt=new Ge,Gt.layers.enable(Mt),Gt.viewport=new ee,w[Mt]=Gt),Gt.matrix.fromArray(ne.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ne.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Mt===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(Gt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Mt=h.getDepthInformation(_t[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,i.renderState)}}for(let _t=0;_t<S.length;_t++){const at=_[_t],Tt=S[_t];at!==null&&Tt!==void 0&&Tt.update(at,nt,c||o)}ft&&ft(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Nt=new Xl;Nt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}}const Hn=new ge,km=new oe;function Hm(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Dl(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,x,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,Hn.copy(_),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(km.makeRotationFromEuler(Hn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gm(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const _=S.program;n.uniformBlockBinding(x,_)}function c(x,S){let _=i[x.id];_===void 0&&(g(x),_=d(x),i[x.id]=_,x.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(x,P);const E=t.render.frame;s[x.id]!==E&&(u(x),s[x.id]=E)}function d(x){const S=h();x.__bindingPointIndex=S;const _=r.createBuffer(),P=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,P,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const S=i[x.id],_=x.uniforms,P=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let E=0,A=_.length;E<A;E++){const L=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,M=L.length;w<M;w++){const D=L[w];if(p(D,E,w,P)===!0){const z=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let $=0;$<O.length;$++){const W=O[$],k=v(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,z+X,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,X),X+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(x,S,_,P){const E=x.value,A=S+"_"+_;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const L=P[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return P[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(x){const S=x.uniforms;let _=0;const P=16;for(let A=0,L=S.length;A<L;A++){const w=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,D=w.length;M<D;M++){const z=w[M],O=Array.isArray(z.value)?z.value:[z.value];for(let X=0,$=O.length;X<$;X++){const W=O[X],k=v(W),B=_%P,it=B%k.boundary,ot=B+it;_+=it,ot!==0&&P-ot<k.storage&&(_+=P-ot),z.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=k.storage}}}const E=_%P;return E>0&&(_+=P-E),x.__size=_,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function f(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:f}}class Vm{constructor(t={}){const{canvas:e=ch(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=Ln,this.toneMappingExposure=1;const _=this;let P=!1,E=0,A=0,L=null,w=-1,M=null;const D=new ee,z=new ee;let O=null;const X=new Lt(0);let $=0,W=e.width,k=e.height,B=1,it=null,ot=null;const ft=new ee(0,0,W,k),Ct=new ee(0,0,W,k);let Nt=!1;const Y=new Io;let nt=!1,_t=!1;this.transmissionResolutionScale=1;const at=new oe,Tt=new oe,zt=new y,Mt=new ee,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Gt(){return L===null?B:1}let I=n;function Ve(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){const N="webgl2";if(I=Ve(N,T),I===null)throw Ve(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Wt,Xt,wt,ae,bt,R,b,H,K,tt,j,St,ht,gt,Yt,st,vt,Pt,Dt,xt,qt,Bt,re,U;function lt(){Wt=new Zp(I),Wt.init(),Bt=new Nm(I,Wt),Xt=new Xp(I,Wt,t,Bt),wt=new Im(I,Wt),Xt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),ae=new ef(I),bt=new _m,R=new Um(I,Wt,wt,bt,Xt,Bt,ae),b=new Yp(_),H=new Kp(_),K=new ad(I),re=new Vp(I,K),tt=new Qp(I,K,ae,re),j=new sf(I,tt,K,ae),Dt=new nf(I,Xt,R),st=new qp(bt),St=new ym(_,b,H,Wt,Xt,re,st),ht=new Hm(_,bt),gt=new Mm,Yt=new Cm(Wt),Pt=new Gp(_,b,H,wt,j,p,l),vt=new Lm(_,j,Xt),U=new Gm(I,ae,Xt,wt),xt=new Wp(I,Wt,ae),qt=new tf(I,Wt,ae),ae.programs=St.programs,_.capabilities=Xt,_.extensions=Wt,_.properties=bt,_.renderLists=gt,_.shadowMap=vt,_.state=wt,_.info=ae}lt();const q=new Bm(_,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=Wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(W,k,!1))},this.getSize=function(T){return T.set(W,k)},this.setSize=function(T,N,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,k=N,e.width=Math.floor(T*B),e.height=Math.floor(N*B),G===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(W*B,k*B).floor()},this.setDrawingBufferSize=function(T,N,G){W=T,k=N,B=G,e.width=Math.floor(T*G),e.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,N,G,V){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,N,G,V),wt.viewport(D.copy(ft).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,N,G,V){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,N,G,V),wt.scissor(z.copy(Ct).multiplyScalar(B).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){wt.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,G=!0){let V=0;if(T){let F=!1;if(L!==null){const et=L.texture.format;F=et===Ro||et===Co||et===Ao}if(F){const et=L.texture.type,ct=et===_n||et===Kn||et===$i||et===Ti||et===To||et===Eo,mt=Pt.getClearColor(),yt=Pt.getClearAlpha(),It=mt.r,Ut=mt.g,Et=mt.b;ct?(g[0]=It,g[1]=Ut,g[2]=Et,g[3]=yt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=It,v[1]=Ut,v[2]=Et,v[3]=yt,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT),G&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt.dispose(),gt.dispose(),Yt.dispose(),bt.dispose(),b.dispose(),H.dispose(),j.dispose(),re.dispose(),U.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",Xo),q.removeEventListener("sessionend",qo),Un.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=ae.autoReset,N=vt.enabled,G=vt.autoUpdate,V=vt.needsUpdate,F=vt.type;lt(),ae.autoReset=T,vt.enabled=N,vt.autoUpdate=G,vt.needsUpdate=V,vt.type=F}function dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const N=T.target;N.removeEventListener("dispose",Ft),de(N)}function de(T){Ae(T),bt.remove(T)}function Ae(T){const N=bt.get(T).programs;N!==void 0&&(N.forEach(function(G){St.releaseProgram(G)}),T.isShaderMaterial&&St.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,V,F,et){N===null&&(N=ne);const ct=F.isMesh&&F.matrixWorld.determinant()<0,mt=tc(T,N,G,V,F);wt.setMaterial(V,ct);let yt=G.index,It=1;if(V.wireframe===!0){if(yt=tt.getWireframeAttribute(G),yt===void 0)return;It=2}const Ut=G.drawRange,Et=G.attributes.position;let $t=Ut.start*It,Qt=(Ut.start+Ut.count)*It;et!==null&&($t=Math.max($t,et.start*It),Qt=Math.min(Qt,(et.start+et.count)*It)),yt!==null?($t=Math.max($t,0),Qt=Math.min(Qt,yt.count)):Et!=null&&($t=Math.max($t,0),Qt=Math.min(Qt,Et.count));const xe=Qt-$t;if(xe<0||xe===1/0)return;re.setup(F,V,mt,G,yt);let ue,Jt=xt;if(yt!==null&&(ue=K.get(yt),Jt=qt,Jt.setIndex(ue)),F.isMesh)V.wireframe===!0?(wt.setLineWidth(V.wireframeLinewidth*Gt()),Jt.setMode(I.LINES)):Jt.setMode(I.TRIANGLES);else if(F.isLine){let At=V.linewidth;At===void 0&&(At=1),wt.setLineWidth(At*Gt()),F.isLineSegments?Jt.setMode(I.LINES):F.isLineLoop?Jt.setMode(I.LINE_LOOP):Jt.setMode(I.LINE_STRIP)}else F.isPoints?Jt.setMode(I.POINTS):F.isSprite&&Jt.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Gn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const At=F._multiDrawStarts,Te=F._multiDrawCounts,te=F._multiDrawCount,je=yt?K.get(yt).bytesPerElement:1,ti=bt.get(V).currentProgram.getUniforms();for(let Be=0;Be<te;Be++)ti.setValue(I,"_gl_DrawID",Be),Jt.render(At[Be]/je,Te[Be])}else if(F.isInstancedMesh)Jt.renderInstances($t,xe,F.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,At);Jt.renderInstances($t,xe,Te)}else Jt.render($t,xe)};function ie(T,N,G){T.transparent===!0&&T.side===Ne&&T.forceSinglePass===!1?(T.side=Pe,T.needsUpdate=!0,ts(T,N,G),T.side=Dn,T.needsUpdate=!0,ts(T,N,G),T.side=Ne):ts(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),f=Yt.get(G),f.init(N),S.push(f),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),T!==G&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const V=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const et=F.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){const mt=et[ct];ie(mt,G,F),V.add(mt)}else ie(et,G,F),V.add(et)}),f=S.pop(),V},this.compileAsync=function(T,N,G=null){const V=this.compile(T,N,G);return new Promise(F=>{function et(){if(V.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&V.delete(ct)}),V.size===0){F(T);return}setTimeout(et,10)}Wt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let $e=null;function hn(T){$e&&$e(T)}function Xo(){Un.stop()}function qo(){Un.start()}const Un=new Xl;Un.setAnimationLoop(hn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){$e=T,q.setAnimationLoop(T),T===null?Un.stop():Un.start()},q.addEventListener("sessionstart",Xo),q.addEventListener("sessionend",qo),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,L),f=Yt.get(T,S.length),f.init(N),S.push(f),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,nt=st.init(this.clippingPlanes,_t),m=gt.get(T,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const et=_.xr.getDepthSensingMesh();et!==null&&Ks(et,N,-1/0,_.sortObjects)}Ks(T,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,ot),Zt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Zt&&Pt.addToRenderList(m,T),this.info.render.frame++,nt===!0&&st.beginShadows();const G=f.state.shadowsArray;vt.render(G,T,N),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const et=N.cameras;if(F.length>0)for(let ct=0,mt=et.length;ct<mt;ct++){const yt=et[ct];$o(V,F,T,yt)}Zt&&Pt.render(T);for(let ct=0,mt=et.length;ct<mt;ct++){const yt=et[ct];Yo(m,T,yt,yt.viewport)}}else F.length>0&&$o(V,F,T,N),Zt&&Pt.render(T),Yo(m,T,N);L!==null&&A===0&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,N),re.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],nt===!0&&st.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ks(T,N,G,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){V&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const ct=j.update(T),mt=T.material;mt.visible&&m.push(T,ct,mt,G,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){const ct=j.update(T),mt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Mt.copy(ct.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(mt)){const yt=ct.groups;for(let It=0,Ut=yt.length;It<Ut;It++){const Et=yt[It],$t=mt[Et.materialIndex];$t&&$t.visible&&m.push(T,ct,$t,G,Mt.z,Et)}}else mt.visible&&m.push(T,ct,mt,G,Mt.z,null)}}const et=T.children;for(let ct=0,mt=et.length;ct<mt;ct++)Ks(et[ct],N,G,V)}function Yo(T,N,G,V){const F=T.opaque,et=T.transmissive,ct=T.transparent;f.setupLightsView(G),nt===!0&&st.setGlobalState(_.clippingPlanes,G),V&&wt.viewport(D.copy(V)),F.length>0&&Qi(F,N,G),et.length>0&&Qi(et,N,G),ct.length>0&&Qi(ct,N,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function $o(T,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Zn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ji:_n,minFilter:jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const et=f.state.transmissionRenderTarget[V.id],ct=V.viewport||D;et.setSize(ct.z*_.transmissionResolutionScale,ct.w*_.transmissionResolutionScale);const mt=_.getRenderTarget();_.setRenderTarget(et),_.getClearColor(X),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&Pt.render(G);const yt=_.toneMapping;_.toneMapping=Ln;const It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),nt===!0&&st.setGlobalState(_.clippingPlanes,V),Qi(T,G,V),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let Et=0,$t=N.length;Et<$t;Et++){const Qt=N[Et],xe=Qt.object,ue=Qt.geometry,Jt=Qt.material,At=Qt.group;if(Jt.side===Ne&&xe.layers.test(V.layers)){const Te=Jt.side;Jt.side=Pe,Jt.needsUpdate=!0,jo(xe,G,V,ue,Jt,At),Jt.side=Te,Jt.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et))}_.setRenderTarget(mt),_.setClearColor(X,$),It!==void 0&&(V.viewport=It),_.toneMapping=yt}function Qi(T,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=T.length;F<et;F++){const ct=T[F],mt=ct.object,yt=ct.geometry,It=V===null?ct.material:V,Ut=ct.group;mt.layers.test(G.layers)&&jo(mt,N,G,yt,It,Ut)}}function jo(T,N,G,V,F,et){T.onBeforeRender(_,N,G,V,F,et),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(_,N,G,V,T,et),F.transparent===!0&&F.side===Ne&&F.forceSinglePass===!1?(F.side=Pe,F.needsUpdate=!0,_.renderBufferDirect(G,N,V,F,T,et),F.side=Dn,F.needsUpdate=!0,_.renderBufferDirect(G,N,V,F,T,et),F.side=Ne):_.renderBufferDirect(G,N,V,F,T,et),T.onAfterRender(_,N,G,V,F,et)}function ts(T,N,G){N.isScene!==!0&&(N=ne);const V=bt.get(T),F=f.state.lights,et=f.state.shadowsArray,ct=F.state.version,mt=St.getParameters(T,F.state,et,N,G),yt=St.getProgramCacheKey(mt);let It=V.programs;V.environment=T.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Ft),It=new Map,V.programs=It);let Ut=It.get(yt);if(Ut!==void 0){if(V.currentProgram===Ut&&V.lightsStateVersion===ct)return Ko(T,mt),Ut}else mt.uniforms=St.getUniforms(T),T.onBeforeCompile(mt,_),Ut=St.acquireProgram(mt,yt),It.set(yt,Ut),V.uniforms=mt.uniforms;const Et=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=st.uniform),Ko(T,mt),V.needsLights=nc(T),V.lightsStateVersion=ct,V.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ut,V.uniformsList=null,Ut}function Jo(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=Fs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Ko(T,N){const G=bt.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function tc(T,N,G,V,F){N.isScene!==!0&&(N=ne),R.resetTextureUnits();const et=N.fog,ct=V.isMeshStandardMaterial?N.environment:null,mt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ai,yt=(V.isMeshStandardMaterial?H:b).get(V.envMap||ct),It=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ut=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,Qt=!!G.morphAttributes.color;let xe=Ln;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xe=_.toneMapping);const ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Jt=ue!==void 0?ue.length:0,At=bt.get(V),Te=f.state.lights;if(nt===!0&&(_t===!0||T!==M)){const De=T===M&&V.id===w;st.setState(V,T,De)}let te=!1;V.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Te.state.version||At.outputColorSpace!==mt||F.isBatchedMesh&&At.batching===!1||!F.isBatchedMesh&&At.batching===!0||F.isBatchedMesh&&At.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&At.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&At.instancing===!1||!F.isInstancedMesh&&At.instancing===!0||F.isSkinnedMesh&&At.skinning===!1||!F.isSkinnedMesh&&At.skinning===!0||F.isInstancedMesh&&At.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&At.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&At.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&At.instancingMorph===!1&&F.morphTexture!==null||At.envMap!==yt||V.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==st.numPlanes||At.numIntersection!==st.numIntersection)||At.vertexAlphas!==It||At.vertexTangents!==Ut||At.morphTargets!==Et||At.morphNormals!==$t||At.morphColors!==Qt||At.toneMapping!==xe||At.morphTargetsCount!==Jt)&&(te=!0):(te=!0,At.__version=V.version);let je=At.currentProgram;te===!0&&(je=ts(V,N,F));let ti=!1,Be=!1,Ii=!1;const le=je.getUniforms(),We=At.uniforms;if(wt.useProgram(je.program)&&(ti=!0,Be=!0,Ii=!0),V.id!==w&&(w=V.id,Be=!0),ti||M!==T){wt.buffers.depth.getReversed()?(at.copy(T.projectionMatrix),dh(at),uh(at),le.setValue(I,"projectionMatrix",at)):le.setValue(I,"projectionMatrix",T.projectionMatrix),le.setValue(I,"viewMatrix",T.matrixWorldInverse);const Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(I,zt.setFromMatrixPosition(T.matrixWorld)),Xt.logarithmicDepthBuffer&&le.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Be=!0,Ii=!0)}if(F.isSkinnedMesh){le.setOptional(I,F,"bindMatrix"),le.setOptional(I,F,"bindMatrixInverse");const De=F.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),le.setValue(I,"boneTexture",De.boneTexture,R))}F.isBatchedMesh&&(le.setOptional(I,F,"batchingTexture"),le.setValue(I,"batchingTexture",F._matricesTexture,R),le.setOptional(I,F,"batchingIdTexture"),le.setValue(I,"batchingIdTexture",F._indirectTexture,R),le.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(I,"batchingColorTexture",F._colorsTexture,R));const Xe=G.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Dt.update(F,G,je),(Be||At.receiveShadow!==F.receiveShadow)&&(At.receiveShadow=F.receiveShadow,le.setValue(I,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(We.envMap.value=yt,We.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),Be&&(le.setValue(I,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&ec(We,Ii),et&&V.fog===!0&&ht.refreshFogUniforms(We,et),ht.refreshMaterialUniforms(We,V,B,k,f.state.transmissionRenderTarget[T.id]),Fs.upload(I,Jo(At),We,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(I,Jo(At),We,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(I,"center",F.center),le.setValue(I,"modelViewMatrix",F.modelViewMatrix),le.setValue(I,"normalMatrix",F.normalMatrix),le.setValue(I,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const De=V.uniformsGroups;for(let Oe=0,Zs=De.length;Oe<Zs;Oe++){const Nn=De[Oe];U.update(Nn,je),U.bind(Nn,je)}}return je}function ec(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function nc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,N,G){bt.get(T.texture).__webglTexture=N,bt.get(T.depthTexture).__webglTexture=G;const V=bt.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const G=bt.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const ic=I.createFramebuffer();this.setRenderTarget=function(T,N=0,G=0){L=T,E=N,A=G;let V=!0,F=null,et=!1,ct=!1;if(T){const yt=bt.get(T);if(yt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(yt.__hasExternalTextures)R.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Et=T.depthTexture;if(yt.__boundDepthTexture!==Et){if(Et!==null&&bt.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ct=!0);const Ut=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?F=Ut[N][G]:F=Ut[N],et=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?F=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?F=Ut[G]:F=Ut,D.copy(T.viewport),z.copy(T.scissor),O=T.scissorTest}else D.copy(ft).multiplyScalar(B).floor(),z.copy(Ct).multiplyScalar(B).floor(),O=Nt;if(G!==0&&(F=ic),wt.bindFramebuffer(I.FRAMEBUFFER,F)&&V&&wt.drawBuffers(T,F),wt.viewport(D),wt.scissor(z),wt.setScissorTest(O),et){const yt=bt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,G)}else if(ct){const yt=bt.get(T.texture),It=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.__webglTexture,G,It)}else if(T!==null&&G!==0){const yt=bt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(T,N,G,V,F,et,ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){wt.bindFramebuffer(I.FRAMEBUFFER,mt);try{const yt=T.texture,It=yt.format,Ut=yt.type;if(!Xt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&G>=0&&G<=T.height-F&&I.readPixels(N,G,V,F,Bt.convert(It),Bt.convert(Ut),et)}finally{const yt=L!==null?bt.get(L).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,V,F,et,ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){const yt=T.texture,It=yt.format,Ut=yt.type;if(!Xt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-V&&G>=0&&G<=T.height-F){wt.bindFramebuffer(I.FRAMEBUFFER,mt);const Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,et.byteLength,I.STREAM_READ),I.readPixels(N,G,V,F,Bt.convert(It),Bt.convert(Ut),0);const $t=L!==null?bt.get(L).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,$t);const Qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hh(I,Qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,et),I.deleteBuffer(Et),I.deleteSync(Qt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,G=0){T.isTexture!==!0&&(Gn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const V=Math.pow(2,-G),F=Math.floor(T.image.width*V),et=Math.floor(T.image.height*V),ct=N!==null?N.x:0,mt=N!==null?N.y:0;R.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,ct,mt,F,et),wt.unbindTexture()};const sc=I.createFramebuffer(),rc=I.createFramebuffer();this.copyTextureToTexture=function(T,N,G=null,V=null,F=0,et=null){T.isTexture!==!0&&(Gn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],N=arguments[2],et=arguments[3]||0,G=null),et===null&&(F!==0?(Gn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ct,mt,yt,It,Ut,Et,$t,Qt,xe;const ue=T.isCompressedTexture?T.mipmaps[et]:T.image;if(G!==null)ct=G.max.x-G.min.x,mt=G.max.y-G.min.y,yt=G.isBox3?G.max.z-G.min.z:1,It=G.min.x,Ut=G.min.y,Et=G.isBox3?G.min.z:0;else{const Xe=Math.pow(2,-F);ct=Math.floor(ue.width*Xe),mt=Math.floor(ue.height*Xe),T.isDataArrayTexture?yt=ue.depth:T.isData3DTexture?yt=Math.floor(ue.depth*Xe):yt=1,It=0,Ut=0,Et=0}V!==null?($t=V.x,Qt=V.y,xe=V.z):($t=0,Qt=0,xe=0);const Jt=Bt.convert(N.format),At=Bt.convert(N.type);let Te;N.isData3DTexture?(R.setTexture3D(N,0),Te=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Te=I.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Te=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const te=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ti=I.getParameter(I.UNPACK_SKIP_PIXELS),Be=I.getParameter(I.UNPACK_SKIP_ROWS),Ii=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);const le=T.isDataArrayTexture||T.isData3DTexture,We=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const Xe=bt.get(T),De=bt.get(N),Oe=bt.get(Xe.__renderTarget),Zs=bt.get(De.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Oe.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zs.__webglFramebuffer);for(let Nn=0;Nn<yt;Nn++)le&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,F,Et+Nn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,et,xe+Nn)),I.blitFramebuffer(It,Ut,ct,mt,$t,Qt,ct,mt,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||bt.has(T)){const Xe=bt.get(T),De=bt.get(N);wt.bindFramebuffer(I.READ_FRAMEBUFFER,sc),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,rc);for(let Oe=0;Oe<yt;Oe++)le?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xe.__webglTexture,F,Et+Oe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xe.__webglTexture,F),We?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,et,xe+Oe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,et),F!==0?I.blitFramebuffer(It,Ut,ct,mt,$t,Qt,ct,mt,I.COLOR_BUFFER_BIT,I.NEAREST):We?I.copyTexSubImage3D(Te,et,$t,Qt,xe+Oe,It,Ut,ct,mt):I.copyTexSubImage2D(Te,et,$t,Qt,It,Ut,ct,mt);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else We?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Te,et,$t,Qt,xe,ct,mt,yt,Jt,At,ue.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,et,$t,Qt,xe,ct,mt,yt,Jt,ue.data):I.texSubImage3D(Te,et,$t,Qt,xe,ct,mt,yt,Jt,At,ue):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,et,$t,Qt,ct,mt,Jt,At,ue.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,et,$t,Qt,ue.width,ue.height,Jt,ue.data):I.texSubImage2D(I.TEXTURE_2D,et,$t,Qt,ct,mt,Jt,At,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,te),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ti),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ii),et===0&&N.generateMipmaps&&I.generateMipmap(Te),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,G=null,V=null,F=0){return T.isTexture!==!0&&(Gn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,T=arguments[2],N=arguments[3],F=arguments[4]||0),Gn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,G,V,F)},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){E=0,A=0,L=null,wt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Wm extends Nl{constructor(){super();const t=new Vt;t.deleteAttribute("uv");const e=new Rt({side:Pe}),n=new Rt,i=new nd(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Q(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Q(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Q(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Q(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Q(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new Q(t,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const h=new Q(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const u=new Q(t,mi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const p=new Q(t,mi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Q(t,mi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Q(t,mi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Q(t,mi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new Q(t,mi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function mi(r){const t=new he;return t.color.setScalar(r),t}class Xm{constructor(){C(this,"ctx",null);C(this,"masterGain",null);C(this,"motorOscs",[]);C(this,"motorGain",null);C(this,"motorFilter",null);C(this,"windGain",null);C(this,"windFilter",null);C(this,"initialized",!1);C(this,"lowBattBeepTimer",0)}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=.35,n.connect(e.destination),this.masterGain=n;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=340,i.Q.value=1.4;const s=e.createGain();s.gain.value=0,i.connect(s),s.connect(n),this.motorOscs=[];const o=["sawtooth","triangle","sawtooth","triangle"];for(let p=0;p<4;p++){const g=e.createOscillator();g.type=o[p],g.frequency.value=110+p*3,g.connect(i),g.start(),this.motorOscs.push(g)}this.motorFilter=i,this.motorGain=s;const a=e.sampleRate*2,l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let p=0;p<a;p++)c[p]=Math.random()*2-1;const d=e.createBufferSource();d.buffer=l,d.loop=!0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=480,h.Q.value=.8;const u=e.createGain();u.gain.value=0,d.connect(h),h.connect(u),u.connect(n),d.start(),this.windFilter=h,this.windGain=u,this.initialized=!0}catch{}}update(t,e,n,i,s=0){if(!this.initialized||!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime,a=e.soundEnabled&&!i;if(this.masterGain.gain.setTargetAtTime(a?e.soundVolume*.45:0,o,.05),!a)return;const l=(t.motorRpms[0]+t.motorRpms[1]+t.motorRpms[2]+t.motorRpms[3])*.25;if(this.motorOscs.length===4&&this.motorFilter&&this.motorGain)if(t.crashed||!t.armed||l<.02)this.motorGain.gain.setTargetAtTime(0,o,.04);else{const c=t.flightMode==="acro"?1.38:t.flightMode==="sport"?1.15:.92,d=[1,1.018,1.99,2.025];for(let u=0;u<4;u++){const p=t.motorRpms[u],g=s*Math.sin(o*(34+u*7))*18,v=(92+p*355)*c*d[u]+g;this.motorOscs[u].frequency.setTargetAtTime(Math.max(40,v),o,.025)}this.motorFilter.frequency.setTargetAtTime(220+l*1550*c+s*320,o,.04);const h=t.grounded?.03:.065+l*.12+s*.03;this.motorGain.gain.setTargetAtTime(h,o,.04)}if(this.windGain&&this.windFilter){const c=t.velocity.clone().sub(t.windVector).length(),d=Math.min(1,c/30);this.windGain.gain.setTargetAtTime(d*.14,o,.06),this.windFilter.frequency.setTargetAtTime(300+d*1100,o,.06)}if(e.batterySimulation&&!t.crashed&&!t.grounded&&t.batteryPercent<20){this.lowBattBeepTimer+=n;const c=t.batteryPercent<10?.7:1.6;this.lowBattBeepTimer>=c&&(this.lowBattBeepTimer=0,this.playTone(t.batteryPercent<10?1320:980,.09,"sine",.18))}else this.lowBattBeepTimer=0}playArmChime(){[880,1174.66,1567.98].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.09,"sine",.24),n*75)})}playDisarmChime(){[1174.66,783.99].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.1,"sine",.18),n*85)})}playGateChime(t){const e=587+t%10*52;this.playTone(e,.12,"triangle",.28),setTimeout(()=>this.playTone(e*1.25,.16,"sine",.22),70)}playLapFanfare(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.18,"triangle",.26),n*85)})}playLandingSuccess(t){const e=t>=90?660:520;this.playTone(e,.14,"sine",.24),setTimeout(()=>this.playTone(e*1.5,.22,"sine",.22),90)}playCrash(){if(!this.initialized||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playTone(t,e,n,i){if(!this.initialized||!this.ctx||!this.masterGain)return;const s=this.ctx.currentTime,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(t,s),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+e),o.connect(a),a.connect(this.masterGain),o.start(s),o.stop(s+e+.02)}}const An=[{id:"dronie",title:"1. Dronie Pull-Back Reveal",difficulty:"Beginner",summary:"Start near the Lighthouse and glide smoothly backward & upward to reveal the wide landscape.",stickTip:"Left Stick slightly UP (climb) + Right Stick smoothly BACK (pull away). Keep Lighthouse centered!",startPosition:new y(0,14,-30),startYawRad:0,startGimbalDeg:-5,subjectPosition:new y(0,22,-48),waypoints:[new y(0,14,-30),new y(0,20,-18),new y(0,27,-6),new y(0,34,8)],corridorToleranceM:6.5},{id:"parallax_slide",title:"2. Lateral Parallax Slide",difficulty:"Beginner",summary:"Execute a silky sideways truck shot past the bridge arches while keeping the Lighthouse framed.",stickTip:"Hold steady gentle Right Stick RIGHT (Roll) at constant altitude. Avoid jerky pitch or throttle!",startPosition:new y(-28,12,-16),startYawRad:0,startGimbalDeg:-6,subjectPosition:new y(0,16,-48),waypoints:[new y(-28,12,-16),new y(-10,12,-16),new y(10,12,-16),new y(28,12,-16)],corridorToleranceM:5.5},{id:"tilt_reveal",title:"3. Top-Down Gimbal Reveal",difficulty:"Intermediate",summary:"Fly steadily forward at altitude while slowly tilting the camera gimbal from straight down (-80°) up to the horizon (0°).",stickTip:"Push Right Stick gently FORWARD + slowly scroll Gimbal Dial UP (or hold E) from -80° to 0°.",startPosition:new y(0,26,-6),startYawRad:0,startGimbalDeg:-80,subjectPosition:new y(0,24,-48),waypoints:[new y(0,26,-6),new y(0,26,-24),new y(0,26,-42),new y(0,26,-62)],gimbalTargetStartDeg:-80,gimbalTargetEndDeg:0,corridorToleranceM:6},{id:"orbit",title:"4. 360° Lighthouse Orbit (POI)",difficulty:"Intermediate",summary:"Master the #1 DJI cinematic skill: fly a smooth 360° circle around the Lighthouse while keeping it dead-center.",stickTip:"Roll RIGHT + counter Yaw LEFT simultaneously (or Roll LEFT + Yaw RIGHT). Feather both sticks smoothly!",startPosition:new y(0,17,-26),startYawRad:0,startGimbalDeg:-10,subjectPosition:new y(0,20,-48),waypoints:[],isOrbit:!0,orbitCenter:new y(0,17,-48),orbitRadius:22,orbitAltitude:17,corridorToleranceM:6.5},{id:"arch_crane",title:"5. Arch Thread & Crane Rise",difficulty:"Pro",summary:"Glide low underneath the West Bridge Arch, then rise smoothly like a cinema crane while framing the Lighthouse.",stickTip:"Thread straight under the arch (4.5m alt), then smoothly climb + Yaw RIGHT to reveal the Lighthouse.",startPosition:new y(-34,4.5,-10),startYawRad:0,startGimbalDeg:0,subjectPosition:new y(0,22,-48),waypoints:[new y(-34,4.5,-10),new y(-34,4.5,-28),new y(-30,9,-46),new y(-20,19,-54),new y(-12,26,-56)],corridorToleranceM:5.5}],il="dji_drone_sim_cine_grades_v1";class qm{constructor(t){C(this,"guideGroup",new Ee);C(this,"pathCurve",null);C(this,"paceOrb",null);C(this,"subjectRing",null);C(this,"activeLesson",null);C(this,"progress",0);C(this,"completed",!1);C(this,"grade",null);C(this,"bestGrades",{});C(this,"orbitPrevAngle",null);C(this,"orbitAccumulatedRad",0);C(this,"sampleTime",0);C(this,"framingWeightedSum",0);C(this,"pathWeightedSum",0);C(this,"smoothnessPenalty",0);C(this,"prevInputVec",new ee);C(this,"hasPrevInput",!1);C(this,"currentFramingQuality","great");C(this,"liveTip","");C(this,"tmpCamFwd",new y);C(this,"tmpToSubject",new y);t.add(this.guideGroup),this.loadBestGrades()}loadBestGrades(){try{const t=localStorage.getItem(il);t&&(this.bestGrades=JSON.parse(t))}catch{}}saveBestGrades(){try{localStorage.setItem(il,JSON.stringify(this.bestGrades))}catch{}}isActive(){return this.activeLesson!==null}getActiveLesson(){return this.activeLesson}getNextLessonId(){if(!this.activeLesson)return An[0].id;const t=An.findIndex(e=>e.id===this.activeLesson.id);return t<0?An[0].id:An[(t+1)%An.length].id}startLesson(t){const e=An.find(n=>n.id===t)??An[0];return this.activeLesson=e,this.progress=0,this.completed=!1,this.grade=null,this.orbitPrevAngle=null,this.orbitAccumulatedRad=0,this.sampleTime=0,this.framingWeightedSum=0,this.pathWeightedSum=0,this.smoothnessPenalty=0,this.hasPrevInput=!1,this.currentFramingQuality="great",this.liveTip=e.stickTip,this.buildVisualGuides(e),e}stop(){this.activeLesson=null,this.completed=!1,this.clearVisualGuides()}clearVisualGuides(){for(;this.guideGroup.children.length>0;)this.guideGroup.remove(this.guideGroup.children[0]);this.pathCurve=null,this.paceOrb=null,this.subjectRing=null}buildVisualGuides(t){this.clearVisualGuides();let e,n=!1;if(t.isOrbit&&t.orbitCenter&&t.orbitRadius){e=[];const c=32;for(let d=0;d<c;d++){const h=d/c*Math.PI*2;e.push(new y(t.orbitCenter.x+Math.sin(h)*t.orbitRadius,t.orbitAltitude??t.orbitCenter.y,t.orbitCenter.z+Math.cos(h)*t.orbitRadius))}n=!0}else e=t.waypoints.map(c=>c.clone());this.pathCurve=new zo(e,n,"catmullrom",.4);const i=new js(this.pathCurve,80,.22,8,n),s=new he({color:3718648,transparent:!0,opacity:.48});this.guideGroup.add(new Q(i,s));const o=n?12:6,a=new Ri(1.5,.08,8,24),l=new he({color:6809849,transparent:!0,opacity:.42});for(let c=1;c<=o;c++){const d=c/o,h=this.pathCurve.getPointAt(Math.min(.999,d)),u=this.pathCurve.getTangentAt(Math.min(.999,d)),p=new Q(a,l);p.position.copy(h),p.lookAt(h.clone().add(u)),this.guideGroup.add(p)}this.paceOrb=new Q(new sn(.65,16,16),new he({color:16498468,transparent:!0,opacity:.85})),this.paceOrb.position.copy(this.pathCurve.getPointAt(.05)),this.guideGroup.add(this.paceOrb),this.subjectRing=new Q(new Ri(4.6,.14,10,36),new he({color:16096779,transparent:!0,opacity:.72})),this.subjectRing.rotation.x=Math.PI/2,this.subjectRing.position.copy(t.subjectPosition),this.guideGroup.add(this.subjectRing)}update(t,e,n,i,s){if(!this.activeLesson||!this.pathCurve)return{justCompleted:!1,state:this.getState()};const o=this.activeLesson;if(this.subjectRing){const v=1+.06*Math.sin(e*3.5);this.subjectRing.scale.set(v,v,1)}if(this.completed||n.crashed)return n.crashed&&(this.liveTip="Crashed! Press R or Restart Shot to try again."),{justCompleted:!1,state:this.getState()};let a=0,l=this.progress;if(o.isOrbit&&o.orbitCenter&&o.orbitRadius){const v=n.position.x-o.orbitCenter.x,m=n.position.z-o.orbitCenter.z,f=Math.atan2(v,m);if(this.orbitPrevAngle!==null){const _=Math.atan2(Math.sin(f-this.orbitPrevAngle),Math.cos(f-this.orbitPrevAngle));this.orbitAccumulatedRad+=_}this.orbitPrevAngle=f,l=J.clamp(Math.abs(this.orbitAccumulatedRad)/(Math.PI*2),0,1),this.progress=Math.max(this.progress,l);const x=Math.abs(Math.hypot(v,m)-o.orbitRadius),S=Math.abs(n.position.y-(o.orbitAltitude??o.orbitCenter.y));a=Math.hypot(x,S)}else{let v=this.progress,m=1/0;const f=60;for(let x=0;x<=f;x++){const S=x/f,P=this.pathCurve.getPointAt(S).distanceToSquared(n.position);P<m&&(m=P,v=S)}a=Math.sqrt(m),a<o.corridorToleranceM*2.2&&(this.progress=Math.max(this.progress,v))}if(this.paceOrb){const v=o.isOrbit?((this.orbitAccumulatedRad>=0?1:-1)*(this.progress+.09)+10)%1:Math.min(.99,this.progress+.08);this.paceOrb.position.copy(this.pathCurve.getPointAt(v))}this.tmpCamFwd.set(0,0,-1).applyQuaternion(i).normalize(),this.tmpToSubject.copy(o.subjectPosition).sub(n.position).normalize();const c=J.radToDeg(Math.acos(J.clamp(this.tmpCamFwd.dot(this.tmpToSubject),-1,1)));let d=100;if(o.gimbalTargetStartDeg!==void 0&&o.gimbalTargetEndDeg!==void 0){const v=J.lerp(o.gimbalTargetStartDeg,o.gimbalTargetEndDeg,this.progress),m=Math.abs(n.gimbalPitchDeg-v);d=J.clamp(100-Math.max(0,m-8)*2.4,15,100),this.currentFramingQuality=m<14?"great":m<28?"ok":"off"}else d=J.clamp(100-Math.max(0,c-10)*2.6,10,100),this.currentFramingQuality=c<15?"great":c<28?"ok":"off";const h=J.clamp(100-Math.max(0,a-1.2)*(75/o.corridorToleranceM),15,100);if(n.velocity.length()>.6||this.progress>.03){this.sampleTime+=t,this.framingWeightedSum+=d*t,this.pathWeightedSum+=h*t;const v=new ee(s.throttleRaw,s.yaw,s.pitch,s.roll);if(this.hasPrevInput&&t>.001){const m=v.x-this.prevInputVec.x,f=v.y-this.prevInputVec.y,x=v.z-this.prevInputVec.z,S=v.w-this.prevInputVec.w,_=Math.hypot(m,f,x,S)/t;_>2.4&&(this.smoothnessPenalty+=(_-2.4)*t*2.6)}this.prevInputVec.copy(v),this.hasPrevInput=!0}this.updateLiveTip(o,n,a,c);let g=!1;if(this.progress>=.96){this.progress=1,this.completed=!0,g=!0;const m=this.getState().overallScore;this.grade=m>=90?"S":m>=78?"A":m>=62?"B":"C";const f=this.bestGrades[o.id];(!f||m>f.score)&&(this.bestGrades[o.id]={grade:this.grade,score:m},this.saveBestGrades()),this.liveTip=`Shot complete! Cinematographer Grade: ${this.grade} (${m}%)`}return{justCompleted:g,state:this.getState()}}updateLiveTip(t,e,n,i){if(e.flightMode==="acro"){this.liveTip="Tip: Switch to CINE mode (1) for silky-smooth camera stabilization!";return}if(t.gimbalTargetStartDeg!==void 0&&t.gimbalTargetEndDeg!==void 0){const s=J.lerp(t.gimbalTargetStartDeg,t.gimbalTargetEndDeg,this.progress),o=s-e.gimbalPitchDeg;if(o>14){this.liveTip=`Scroll Gimbal Dial UP (or E) smoothly · Now ${Math.round(e.gimbalPitchDeg)}° → target ${Math.round(s)}°`;return}if(o<-14){this.liveTip=`Gimbal tilted up a bit early — tilt down slightly toward ${Math.round(s)}°`;return}this.liveTip=`Silky gimbal reveal! Keep gliding forward (${Math.round(this.progress*100)}%)`;return}if(n>t.corridorToleranceM){this.liveTip="Drift back toward the glowing blue flight rail & golden pace orb.";return}if(i>24){this.liveTip="Use gentle YAW + Gimbal pitch to bring the golden target ring back to center!";return}if(e.velocity.length()>7.5){this.liveTip="Slow down slightly — smooth, unhurried movement looks more cinematic!";return}if(this.progress<.08){this.liveTip=t.stickTip;return}this.liveTip=`Great framing & flow! Follow the golden orb (${Math.round(this.progress*100)}%)`}getState(){const t=this.sampleTime>.2?Math.round(this.framingWeightedSum/this.sampleTime):100,e=this.sampleTime>.2?Math.round(this.pathWeightedSum/this.sampleTime):100,n=Math.round(J.clamp(100-this.smoothnessPenalty,25,100)),i=Math.round(t*.42+n*.33+e*.25);return{active:this.activeLesson!==null,lesson:this.activeLesson,progress:this.progress,framingScore:t,smoothnessScore:n,pathScore:e,overallScore:i,framingQuality:this.currentFramingQuality,liveTip:this.liveTip,completed:this.completed,grade:this.grade,bestGrades:{...this.bestGrades}}}}class Ym{constructor(){C(this,"scenario","park");C(this,"gates",[]);C(this,"pads",[]);C(this,"activeGateIndex",0);C(this,"lapNumber",1);C(this,"currentLapTimeSec",0);C(this,"bestLapTimeSec",null);C(this,"lastSplitTimeSec",null);C(this,"raceRunning",!1);C(this,"prevDronePos",new y);C(this,"hasPrevPos",!1);C(this,"landingsCompleted",0);C(this,"bestLandingScore",0);C(this,"lastLandingScore",null);C(this,"lastLandingPadName",null)}configure(t,e,n){this.scenario=t,this.gates=e,this.pads=n,this.resetRun()}resetRun(){this.activeGateIndex=0,this.lapNumber=1,this.currentLapTimeSec=0,this.lastSplitTimeSec=null,this.raceRunning=!1,this.hasPrevPos=!1}getStatus(){return{scenario:this.scenario,activeGateIndex:this.activeGateIndex,totalGates:this.gates.length,lapNumber:this.lapNumber,currentLapTimeSec:this.currentLapTimeSec,bestLapTimeSec:this.bestLapTimeSec,lastSplitTimeSec:this.lastSplitTimeSec,raceRunning:this.raceRunning,landingsCompleted:this.landingsCompleted,bestLandingScore:this.bestLandingScore,lastLandingScore:this.lastLandingScore,lastLandingPadName:this.lastLandingPadName}}getActiveGate(){return this.gates.length===0?null:this.gates[this.activeGateIndex]??null}update(t,e,n,i){const s=[];if(this.raceRunning&&(this.currentLapTimeSec+=t),this.gates.length>0&&this.hasPrevPos){const o=this.gates[this.activeGateIndex],a=this.prevDronePos.clone().sub(o.position),l=e.clone().sub(o.position),c=a.dot(o.normal),d=l.dot(o.normal);if(c<=0&&d>0||c>=0&&d<0){const h=Math.abs(c-d)||1e-6,u=Math.abs(c)/h,g=this.prevDronePos.clone().lerp(e,u).sub(o.position),v=Math.abs(g.dot(o.right)),m=Math.abs(g.dot(o.up));if(v<=o.width*.54&&m<=o.height*.54){!this.raceRunning&&this.activeGateIndex===0&&(this.raceRunning=!0,this.currentLapTimeSec=0),this.lastSplitTimeSec=this.currentLapTimeSec;const f=this.activeGateIndex+1;if(this.activeGateIndex+=1,this.activeGateIndex>=this.gates.length){const x=this.currentLapTimeSec,S=this.bestLapTimeSec===null||x<this.bestLapTimeSec;S&&(this.bestLapTimeSec=x),s.push({type:"lap_complete",title:S?`NEW BEST LAP! ${x.toFixed(2)}s`:`LAP ${this.lapNumber} COMPLETE`,subtitle:`Time: ${x.toFixed(2)}s · Best: ${this.bestLapTimeSec.toFixed(2)}s`,gateIndex:f}),this.lapNumber+=1,this.activeGateIndex=0,this.currentLapTimeSec=0}else s.push({type:"gate_passed",title:`GATE ${f} / ${this.gates.length}`,subtitle:`Split ${this.currentLapTimeSec.toFixed(2)}s`,gateIndex:f})}}}if(this.prevDronePos.copy(e),this.hasPrevPos=!0,n)for(const o of this.pads){const a=Math.hypot(e.x-o.position.x,e.z-o.position.z),l=Math.abs(e.y-(o.position.y+.12));if(a<=o.radius&&l<.85){const c=Math.max(0,1-a/o.radius),d=J.clamp(1-Math.max(0,i-.8)/4.2,.4,1),h=Math.round((c*.78+d*.22)*100);this.landingsCompleted+=1,this.lastLandingScore=h,this.lastLandingPadName=o.name,h>this.bestLandingScore&&(this.bestLandingScore=h);const u=h>=92?"BULLSEYE!":h>=75?"CLEAN LANDING":"TOUCHDOWN";s.push({type:"landing_scored",title:`${u} · ${h}%`,subtitle:`${o.name} (${a.toFixed(2)}m from center · ${i.toFixed(1)} m/s)`,score:h});break}}return s}}function $m(r){const t=r.map(n=>[n.k,Math.round(n.x*10)/10,Math.round(n.y*10)/10,Math.round(n.z*10)/10,Math.round(n.ry*100)/100]),e=JSON.stringify(t);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function jm(r){try{const t=r.replace(/-/g,"+").replace(/_/g,"/"),e=atob(t),n=JSON.parse(e);if(!Array.isArray(n))return[];const i=[];for(const s of n){if(!Array.isArray(s)||s.length<5)continue;const o=s[0];if(o!=="g"&&o!=="r"&&o!=="p")continue;const a=Number(s[1]),l=Number(s[2]),c=Number(s[3]),d=Number(s[4]);[a,l,c,d].every(h=>Number.isFinite(h))&&i.push({k:o,x:a,y:l,z:c,ry:d})}return i}catch{return[]}}function Jm(r,t){const e=new URL(window.location.href);return e.search="",e.searchParams.set("scenario",r),t.length>0&&e.searchParams.set("custom",$m(t)),e.toString()}const Ir="dji_drone_sim_controller_config_v3";function ce(r,t=!1){return{axisIndex:r,min:-1,center:0,max:1,inverted:t}}function fe(r){return r>=0?{type:"gamepad_button",index:r}:{type:"none"}}function ki(r={}){return{rth:{type:"none"},reset:{type:"none"},cameraToggle:{type:"none"},gimbalUp:{type:"none"},gimbalDown:{type:"none"},gimbalSnap:{type:"none"},quickFlip:{type:"none"},turtleFlip:{type:"none"},modeNormal:{type:"none"},modeSport:{type:"none"},modeAcro:{type:"none"},pause:{type:"none"},...r}}function Hi(r){if(r.type==="none")return"Bind";if(r.type==="gamepad_button")return`Btn ${r.index}`;if(r.type==="gamepad_button_neither")return`Mid (!B${r.indexA}&!B${r.indexB})`;if(r.type==="gamepad_axis"){const e=r.targetValue>.3?"+":r.targetValue<-.3?"−":"0";return`Axis ${r.index} (${e})`}if(r.type==="hid_masked_val")return`HID[${r.byteIndex}]=0x${r.value.toString(16)}`;const t=Math.round(Math.log2(r.bitMask));return`HID[${r.byteIndex}].b${t}`}function gi(r,t="mode2"){let e,n,i,s,o,a,l=!1,c=ki();r==="dji_fpv_rc3"?(i=ce(0,!1),s=ce(1,!1),n=ce(2,!1),e=ce(3,!1),o=ce(4,!1),a=ce(-1,!1),l=!0,c=ki({cameraToggle:fe(0),reset:fe(1),quickFlip:fe(2),rth:fe(3),modeNormal:fe(4),modeSport:fe(5),modeAcro:fe(6)})):r==="dji_fpv_rc3_std"?(e=ce(0,!1),n=ce(1,!0),i=ce(2,!1),s=ce(3,!0),o=ce(-1,!1),a=ce(-1,!1),l=!0,c=ki({cameraToggle:fe(0),reset:fe(1),quickFlip:fe(2),rth:fe(3),pause:fe(9)})):r==="dji_fpv_rc2"?(i=ce(0,!1),s=ce(1,!1),n=ce(2,!1),e=ce(3,!1),o=ce(4,!1),a=ce(-1,!1),l=!1,c=ki({cameraToggle:fe(0),reset:fe(1),quickFlip:fe(2),rth:fe(3)})):(e=ce(0,!1),n=ce(1,!0),i=ce(2,!1),s=ce(3,!0),o=ce(-1,!1),a=ce(-1,!1),l=!0,c=ki({cameraToggle:fe(1),rth:fe(2),reset:fe(3),quickFlip:fe(0),pause:fe(9)}));const d=Jl(t,e,n,i,s,o,a);return{preset:r,stickMode:t,throttleSelfCentering:l,deadzone:.04,stabilizedExpo:.28,throttleMid:.44,throttleExpo:.3,acroRates:{rollMaxDegPerSec:720,pitchMaxDegPerSec:720,yawMaxDegPerSec:540,expo:.35},axes:d,buttons:c}}function Jl(r,t,e,n,i,s,o){return r==="mode1"?{throttle:{...i},yaw:{...t},pitch:{...e},roll:{...n},gimbal:{...s},modeSwitch:{...o}}:r==="mode3"?{throttle:{...i},yaw:{...n},pitch:{...e},roll:{...t},gimbal:{...s},modeSwitch:{...o}}:{throttle:{...e},yaw:{...t},pitch:{...i},roll:{...n},gimbal:{...s},modeSwitch:{...o}}}function Km(r,t){if(r.stickMode===t)return r;let e,n,i,s;return r.stickMode==="mode1"?(e=r.axes.yaw,n=r.axes.pitch,i=r.axes.roll,s=r.axes.throttle):r.stickMode==="mode3"?(e=r.axes.roll,n=r.axes.pitch,i=r.axes.yaw,s=r.axes.throttle):(e=r.axes.yaw,n=r.axes.throttle,i=r.axes.roll,s=r.axes.pitch),{...r,stickMode:t,axes:Jl(t,e,n,i,s,r.axes.gimbal,r.axes.modeSwitch)}}function Kl(r,t,e){const n=Math.max(0,Math.min(1,r)),i=Math.max(.15,Math.min(.85,t));if(e<=.001)return n;const s=n>=i?1-i:i,o=(n-i)/s,a=o*(1-e)+o*o*o*e;return Math.max(0,Math.min(1,i+a*s))}function Yn(r,t,e){const n=Math.max(-1,Math.min(1,r)),i=Math.abs(n);if(i<=t)return 0;const s=Math.sign(n),o=(i-t)/(1-t),a=o*(1-e)+o*o*o*e;return s*Math.max(0,Math.min(1,a))}function Os(r,t){const e=Math.max(.05,t.max-t.center),n=Math.max(.05,t.center-t.min);let i=r>=t.center?(r-t.center)/e:(r-t.center)/n;return i=Math.max(-1,Math.min(1,i)),t.inverted?-i:i}class Zm{constructor(){C(this,"config");C(this,"keysPressed",new Set);C(this,"keyJustPressed",new Set);C(this,"prevTriggerStates",{});C(this,"rthHoldSec",0);C(this,"rthHoldTriggered",!1);C(this,"prevModeSwitchZone",null);C(this,"keyboardAcroThrottle",0);C(this,"activeGamepadIndex",null);C(this,"hasAutoDetectedPreset",!1);C(this,"recordingMinMax",!1);C(this,"recordedMin",[]);C(this,"recordedMax",[]);C(this,"hidDevice",null);C(this,"hidReportsById",new Map);C(this,"hidStatus",{supported:typeof navigator<"u"&&"hid"in navigator,connected:!1,deviceName:"",vendorId:0,productId:0,lastReportId:0,lastReportBytes:[],lastReportHex:"",reportCount:0});C(this,"onConfigChangedCallbacks",[]);this.config=this.loadConfig(),this.bindWindowEvents()}bindWindowEvents(){window.addEventListener("keydown",t=>{var i;const e=(i=t.target)==null?void 0:i.tagName;if(e==="INPUT"||e==="SELECT"||e==="TEXTAREA")return;const n=t.code;(n==="Space"||n==="ArrowUp"||n==="ArrowDown"||n==="ArrowLeft"||n==="ArrowRight")&&t.preventDefault(),this.keysPressed.has(n)||this.keyJustPressed.add(n),this.keysPressed.add(n)}),window.addEventListener("keyup",t=>{this.keysPressed.delete(t.code)}),window.addEventListener("blur",()=>{this.keysPressed.clear()}),window.addEventListener("gamepadconnected",t=>{const e=t.gamepad;this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e)}),window.addEventListener("gamepaddisconnected",t=>{this.activeGamepadIndex===t.gamepad.index&&(this.activeGamepadIndex=null)})}autoDetectPresetIfFresh(t){if(this.hasAutoDetectedPreset||localStorage.getItem(Ir))return;this.hasAutoDetectedPreset=!0;const e=t.id.toLowerCase();if(e.includes("dji")||e.includes("2ca3"))if(t.mapping==="standard")this.setConfig(gi("dji_fpv_rc3_std",this.config.stickMode));else{const i=e.includes("controller 2")||e.includes("rc 2")||e.includes("rc2");this.setConfig(gi(i?"dji_fpv_rc2":"dji_fpv_rc3",this.config.stickMode))}else this.setConfig(gi("standard_gamepad",this.config.stickMode))}loadConfig(){try{const t=localStorage.getItem(Ir);if(t){const e=JSON.parse(t),n=gi("dji_fpv_rc3");return{...n,...e,acroRates:{...n.acroRates,...e.acroRates??{}},axes:{...n.axes,...e.axes??{}},buttons:{...n.buttons,...e.buttons??{}}}}}catch{}return gi("dji_fpv_rc3")}saveConfig(){try{localStorage.setItem(Ir,JSON.stringify(this.config))}catch{}}getConfig(){return this.config}setConfig(t){this.config=t,this.saveConfig();for(const e of this.onConfigChangedCallbacks)e(this.config)}onConfigChanged(t){return this.onConfigChangedCallbacks.push(t),()=>{this.onConfigChangedCallbacks=this.onConfigChangedCallbacks.filter(e=>e!==t)}}applyPreset(t){this.setConfig(gi(t,this.config.stickMode))}setStickMode(t){this.setConfig(Km(this.config,t))}getGamepadSnapshot(){const t=navigator.getGamepads?navigator.getGamepads():[];let e=null;if(this.activeGamepadIndex!==null&&t[this.activeGamepadIndex]&&(e=t[this.activeGamepadIndex]),!e){for(const s of t)if(s&&s.connected){const o=s.id.toLowerCase();if(o.includes("dji")||o.includes("2ca3")){e=s;break}e||(e=s)}e&&(this.activeGamepadIndex=e.index,this.autoDetectPresetIfFresh(e))}if(!e)return{connected:!1,id:"No Controller Detected (Keyboard Active)",mapping:"",index:-1,isDJI:!1,axes:[],buttons:[]};const n=e.id.toLowerCase(),i=n.includes("dji")||n.includes("2ca3");return{connected:!0,id:e.id,mapping:e.mapping||"raw-hid",index:e.index,isDJI:i,axes:Array.from(e.axes),buttons:e.buttons.map(s=>({pressed:s.pressed,value:s.value}))}}captureCenters(){const t=this.getGamepadSnapshot();if(!t.connected)return!1;const e={...this.config,axes:{...this.config.axes}},n=["throttle","yaw","pitch","roll","gimbal"];for(const i of n){const s=e.axes[i];s.axisIndex>=0&&s.axisIndex<t.axes.length&&(i==="throttle"&&!e.throttleSelfCentering?e.axes[i]={...s,center:(s.min+s.max)*.5}:e.axes[i]={...s,center:t.axes[s.axisIndex]})}return this.setConfig(e),!0}startMinMaxRecording(){const t=this.getGamepadSnapshot();return t.connected?(this.recordingMinMax=!0,this.recordedMin=t.axes.map(e=>e),this.recordedMax=t.axes.map(e=>e),!0):!1}isRecordingMinMax(){return this.recordingMinMax}getRecordedBounds(){return{min:this.recordedMin,max:this.recordedMax}}stopAndApplyMinMaxRecording(){if(!this.recordingMinMax)return!1;this.recordingMinMax=!1;const t={...this.config,axes:{...this.config.axes}},e=["throttle","yaw","pitch","roll","gimbal","modeSwitch"];for(const n of e){const i=t.axes[n],s=i.axisIndex;if(s>=0&&s<this.recordedMin.length){const o=this.recordedMin[s],a=this.recordedMax[s];if(a-o>.35){const l=n==="throttle"&&!t.throttleSelfCentering?(o+a)*.5:Math.max(o,Math.min(a,i.center));t.axes[n]={...i,min:o,max:a,center:l}}}}return this.setConfig(t),!0}getWebHIDStatus(){return{...this.hidStatus}}async connectWebHID(){if(!("hid"in navigator)||!navigator.hid)return this.getWebHIDStatus();try{let t=await navigator.hid.requestDevice({filters:[{vendorId:11427}]});if(t.length||(t=await navigator.hid.requestDevice({filters:[]})),!t.length)return this.getWebHIDStatus();const e=t[0];e.opened||await e.open(),this.hidDevice=e,this.hidReportsById.clear(),this.hidStatus={supported:!0,connected:!0,deviceName:e.productName||"USB HID Device",vendorId:e.vendorId,productId:e.productId,lastReportId:0,lastReportBytes:[],lastReportHex:"Waiting for packets...",reportCount:0},e.addEventListener("inputreport",n=>{const i=Array.from(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength));this.hidReportsById.set(n.reportId,i);const s=i.slice(0,24).map(o=>o.toString(16).padStart(2,"0")).join(" ");this.hidStatus.lastReportId=n.reportId,this.hidStatus.lastReportBytes=i,this.hidStatus.lastReportHex=`ID 0x${n.reportId.toString(16).padStart(2,"0")}: ${s}`,this.hidStatus.reportCount+=1})}catch(t){console.warn("WebHID connection cancelled or failed:",t)}return this.getWebHIDStatus()}disconnectWebHID(){this.hidDevice&&this.hidDevice.opened&&this.hidDevice.close(),this.hidDevice=null,this.hidReportsById.clear(),this.hidStatus.connected=!1}getWebHIDReportsSnapshot(){const t=new Map;for(const[e,n]of this.hidReportsById.entries())t.set(e,[...n]);return t}isTriggerActive(t,e){if(t.type==="none")return!1;if(t.type==="gamepad_button"){if(!e.connected||t.index<0||t.index>=e.buttons.length)return!1;const n=e.buttons[t.index];return n.pressed||n.value>.5}if(t.type==="gamepad_button_neither"){if(!e.connected)return!1;const n=e.buttons[t.indexA],i=e.buttons[t.indexB],s=n?n.pressed||n.value>.5:!1,o=i?i.pressed||i.value>.5:!1;return!s&&!o}if(t.type==="gamepad_axis")return!e.connected||t.index<0||t.index>=e.axes.length?!1:Math.abs(e.axes[t.index]-t.targetValue)<.35;if(t.type==="hid_bit"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.bitMask)!==0===t.expectedSet}if(t.type==="hid_masked_val"){const n=this.hidReportsById.get(t.reportId);return!n||t.byteIndex>=n.length?!1:(n[t.byteIndex]&t.mask)===t.value}return!1}resetKeyboardThrottle(){this.keyboardAcroThrottle=0}poll(t,e){const n=this.getGamepadSnapshot();if(this.recordingMinMax&&n.connected)for(let x=0;x<n.axes.length;x++)this.recordedMin[x]===void 0?(this.recordedMin[x]=n.axes[x],this.recordedMax[x]=n.axes[x]):(this.recordedMin[x]=Math.min(this.recordedMin[x],n.axes[x]),this.recordedMax[x]=Math.max(this.recordedMax[x],n.axes[x]));const i={reset:this.keyJustPressed.has("KeyR"),rth:this.keyJustPressed.has("KeyH"),rthShortTap:!1,cameraToggle:this.keyJustPressed.has("KeyC"),gimbalSnap:this.keyJustPressed.has("KeyX"),cycleNdFilter:this.keyJustPressed.has("KeyN"),armToggle:this.keyJustPressed.has("Enter"),pause:this.keyJustPressed.has("KeyP"),turtleFlip:this.keyJustPressed.has("KeyT"),quickFlip:this.keyJustPressed.has("KeyF")?"frontflip":this.keyJustPressed.has("KeyG")?"backflip":this.keyJustPressed.has("KeyV")?"roll_right":null,modeSelect:null,brakePressed:this.keysPressed.has("Space")};if(this.keyJustPressed.has("Digit1")?i.modeSelect="cine":this.keyJustPressed.has("Digit2")?i.modeSelect="normal":this.keyJustPressed.has("Digit3")?i.modeSelect="sport":this.keyJustPressed.has("Digit4")&&(i.modeSelect="acro"),this.keyJustPressed.clear(),n.connected||this.hidStatus.connected){const x=_=>{const P=this.isTriggerActive(this.config.buttons[_],n),E=this.prevTriggerStates[_]??!1;return this.prevTriggerStates[_]=P,P&&!E};if(x("reset")&&(i.reset=!0),x("cameraToggle")&&(i.cameraToggle=!0),x("gimbalSnap")&&(i.gimbalSnap=!0),x("pause")&&(i.pause=!0),x("quickFlip")&&(i.quickFlip="frontflip"),x("turtleFlip")&&(i.turtleFlip=!0),x("modeNormal")&&(i.modeSelect="normal"),x("modeSport")&&(i.modeSelect="sport"),x("modeAcro")&&(i.modeSelect="acro"),this.config.buttons.modeSport.type==="none"&&this.config.buttons.modeNormal.type!=="none"&&this.config.buttons.modeAcro.type!=="none"){const _=this.isTriggerActive(this.config.buttons.modeNormal,n),P=this.isTriggerActive(this.config.buttons.modeAcro,n),E=!_&&!P,A=this.prevTriggerStates.modeSport??!1;this.prevTriggerStates.modeSport=E,E&&!A&&(i.modeSelect="sport")}this.isTriggerActive(this.config.buttons.rth,n)?(this.rthHoldSec+=t,i.brakePressed=!0,this.rthHoldSec>=.55&&!this.rthHoldTriggered&&(i.rth=!0,this.rthHoldTriggered=!0)):(this.rthHoldSec>.03&&!this.rthHoldTriggered&&(i.rthShortTap=!0,e==="acro"&&(i.modeSelect="normal")),this.rthHoldSec=0,this.rthHoldTriggered=!1)}const s=(this.keysPressed.has("KeyW")?1:0)-(this.keysPressed.has("KeyS")?1:0),o=(this.keysPressed.has("KeyD")?1:0)-(this.keysPressed.has("KeyA")?1:0),a=(this.keysPressed.has("ArrowUp")||this.keysPressed.has("KeyI")?1:0)-(this.keysPressed.has("ArrowDown")||this.keysPressed.has("KeyK")?1:0),l=(this.keysPressed.has("ArrowRight")||this.keysPressed.has("KeyL")?1:0)-(this.keysPressed.has("ArrowLeft")||this.keysPressed.has("KeyJ")?1:0),c=(this.isTriggerActive(this.config.buttons.gimbalUp,n)?1:0)-(this.isTriggerActive(this.config.buttons.gimbalDown,n)?1:0),d=(this.keysPressed.has("KeyE")?1:0)-(this.keysPressed.has("KeyQ")?1:0),h=s!==0||o!==0||a!==0||l!==0;if(n.connected&&!h){const x=this.config,S=ft=>{const Ct=x.axes[ft];return Ct.axisIndex<0||Ct.axisIndex>=n.axes.length?null:Os(n.axes[Ct.axisIndex],Ct)},_=S("throttle")??(x.throttleSelfCentering?0:-1),P=S("yaw")??0,E=S("pitch")??0,A=S("roll")??0,L=S("gimbal"),w=S("modeSwitch"),M=e==="acro"?x.acroRates.expo:x.stabilizedExpo,D=Yn(P,x.deadzone,M),z=Yn(E,x.deadzone,M),O=Yn(A,x.deadzone,M);let X,$;if(e==="acro"){X=_;const ft=Math.max(0,Math.min(1,(_+1)*.5));$=Kl(ft,x.throttleMid,x.throttleExpo)}else if(x.throttleSelfCentering){const ft=e==="cine"?.45:e==="normal"?.3:.2;X=Yn(_,x.deadzone,ft),$=Math.max(0,Math.min(1,(X+1)*.5))}else X=Yn(_,Math.max(x.deadzone,.06),.25),$=Math.max(0,Math.min(1,(X+1)*.5));let W=null;w!==null&&(w<-.35?W="normal":w>.35?W="acro":W="sport",this.prevModeSwitchZone!==null&&W!==this.prevModeSwitchZone&&(i.modeSelect=W),this.prevModeSwitchZone=W);const{leftStickX:k,leftStickY:B,rightStickX:it,rightStickY:ot}=sl(x.stickMode,X,P,E,A);return{input:{throttleRaw:X,throttle01:$,yaw:D,pitch:z,roll:O,gimbalDelta:d!==0?d:c,gimbalAbsolute:L,leftStickX:k,leftStickY:B,rightStickX:it,rightStickY:ot,modeSwitchMode:W,source:"gamepad"},actions:i,gamepad:n}}e==="acro"?i.brakePressed?this.keyboardAcroThrottle=0:this.keyboardAcroThrottle=Math.max(0,Math.min(1,this.keyboardAcroThrottle+s*t*.65)):this.keyboardAcroThrottle=.35;const u=e==="acro"?this.keyboardAcroThrottle*2-1:s,p=e==="acro"?this.keyboardAcroThrottle:Math.max(0,Math.min(1,(s+1)*.5)),{leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:f}=sl(this.config.stickMode,u,o,a,l);return{input:{throttleRaw:u,throttle01:p,yaw:o,pitch:a,roll:l,gimbalDelta:d,gimbalAbsolute:null,leftStickX:g,leftStickY:v,rightStickX:m,rightStickY:f,modeSwitchMode:null,source:"keyboard"},actions:i,gamepad:n}}}function sl(r,t,e,n,i){return r==="mode1"?{leftStickX:e,leftStickY:n,rightStickX:i,rightStickY:t}:r==="mode3"?{leftStickX:i,leftStickY:n,rightStickX:e,rightStickY:t}:{leftStickX:e,leftStickY:t,rightStickX:i,rightStickY:n}}const Yi={avata2:{id:"avata2",name:"DJI Avata 2",shortName:"Avata 2",summary:"N: 8 m/s · S: 16 m/s · M: 27 m/s (60 mph) · 377g",weightGrams:377,batteryLabel:"4S LI-ION BATTERY",batteryFullVolts:17,batteryEmptyVolts:13.2,batteryInternalResistance:.028,windSensitivity:1,acroMaxTwr:3.3,acroMaxSpeedMs:27,acroDragLinear:.3,acroDragQuad:.022,motorTauSec:.04,stabilized:{cine:{maxTiltRad:J.degToRad(14),maxHorizSpeed:5,maxClimbSpeed:3,maxDescentSpeed:3,verticalResponsiveness:2.6,maxVerticalAccel:4.2,maxYawRateRad:J.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:8},normal:{maxTiltRad:J.degToRad(24),maxHorizSpeed:8,maxClimbSpeed:6,maxDescentSpeed:6,verticalResponsiveness:3.5,maxVerticalAccel:7.5,maxYawRateRad:J.degToRad(105),horizResponsiveness:4.8,brakeDamping:5,attitudeGain:10.5},sport:{maxTiltRad:J.degToRad(38),maxHorizSpeed:16,maxClimbSpeed:9,maxDescentSpeed:9,verticalResponsiveness:4.8,maxVerticalAccel:12.5,maxYawRateRad:J.degToRad(170),horizResponsiveness:6.4,brakeDamping:3.2,attitudeGain:13}}},neo:{id:"neo",name:"DJI Neo",shortName:"DJI Neo",summary:"N: 6 m/s · S: 8 m/s · M: 16 m/s (36 mph) · 135g",weightGrams:135,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.6,batteryEmptyVolts:6.8,batteryInternalResistance:.022,windSensitivity:1.55,acroMaxTwr:2.5,acroMaxSpeedMs:16,acroDragLinear:.42,acroDragQuad:.038,motorTauSec:.032,stabilized:{cine:{maxTiltRad:J.degToRad(12),maxHorizSpeed:3.5,maxClimbSpeed:2,maxDescentSpeed:2,verticalResponsiveness:2.4,maxVerticalAccel:3.5,maxYawRateRad:J.degToRad(45),horizResponsiveness:3.2,brakeDamping:6,attitudeGain:8.5},normal:{maxTiltRad:J.degToRad(20),maxHorizSpeed:6,maxClimbSpeed:2,maxDescentSpeed:2,verticalResponsiveness:3.2,maxVerticalAccel:5.5,maxYawRateRad:J.degToRad(95),horizResponsiveness:4.5,brakeDamping:5.5,attitudeGain:10.5},sport:{maxTiltRad:J.degToRad(28),maxHorizSpeed:8,maxClimbSpeed:3,maxDescentSpeed:2,verticalResponsiveness:4.2,maxVerticalAccel:8,maxYawRateRad:J.degToRad(145),horizResponsiveness:5.8,brakeDamping:4.2,attitudeGain:12}}},mini4pro:{id:"mini4pro",name:"DJI Mini 4 Pro",shortName:"Mini 4 Pro",summary:"C: 6 m/s · N: 12 m/s · S: 16 m/s (36 mph) · 249g",weightGrams:249,batteryLabel:"2S LI-ION BATTERY",batteryFullVolts:8.5,batteryEmptyVolts:6.6,batteryInternalResistance:.024,windSensitivity:1.15,acroMaxTwr:2.8,acroMaxSpeedMs:20,acroDragLinear:.34,acroDragQuad:.028,motorTauSec:.044,stabilized:{cine:{maxTiltRad:J.degToRad(15),maxHorizSpeed:6,maxClimbSpeed:3,maxDescentSpeed:3,verticalResponsiveness:2.5,maxVerticalAccel:4,maxYawRateRad:J.degToRad(50),horizResponsiveness:3,brakeDamping:5.8,attitudeGain:7.5},normal:{maxTiltRad:J.degToRad(30),maxHorizSpeed:12,maxClimbSpeed:5,maxDescentSpeed:5,verticalResponsiveness:3.3,maxVerticalAccel:7,maxYawRateRad:J.degToRad(110),horizResponsiveness:4.6,brakeDamping:4.8,attitudeGain:9.5},sport:{maxTiltRad:J.degToRad(35),maxHorizSpeed:16,maxClimbSpeed:5,maxDescentSpeed:5,verticalResponsiveness:4.4,maxVerticalAccel:10,maxYawRateRad:J.degToRad(150),horizResponsiveness:6,brakeDamping:3.5,attitudeGain:11.5}}},fpv5:{id:"fpv5",name:'DJI FPV / 5" O4 Freestyle',shortName:'DJI FPV / 5"',summary:"N: 15 m/s · S: 27 m/s · M: 39 m/s (87 mph) · 795g",weightGrams:795,batteryLabel:"6S LIPO BATTERY",batteryFullVolts:25.2,batteryEmptyVolts:21,batteryInternalResistance:.032,windSensitivity:.85,acroMaxTwr:5.2,acroMaxSpeedMs:39,acroDragLinear:.22,acroDragQuad:.014,motorTauSec:.034,stabilized:{cine:{maxTiltRad:J.degToRad(16),maxHorizSpeed:6.5,maxClimbSpeed:3.5,maxDescentSpeed:3,verticalResponsiveness:2.8,maxVerticalAccel:5,maxYawRateRad:J.degToRad(55),horizResponsiveness:3.4,brakeDamping:5.4,attitudeGain:8},normal:{maxTiltRad:J.degToRad(30),maxHorizSpeed:15,maxClimbSpeed:8,maxDescentSpeed:5,verticalResponsiveness:4,maxVerticalAccel:10.5,maxYawRateRad:J.degToRad(115),horizResponsiveness:5.2,brakeDamping:4.5,attitudeGain:10.5},sport:{maxTiltRad:J.degToRad(48),maxHorizSpeed:27,maxClimbSpeed:15,maxDescentSpeed:10,verticalResponsiveness:5.4,maxVerticalAccel:17,maxYawRateRad:J.degToRad(185),horizResponsiveness:7.2,brakeDamping:2.6,attitudeGain:14}}}},ze=9.81,As=.26,rn=.12,Cs=1/240;class Qm{constructor(t=new y(0,0,0),e="avata2"){C(this,"state");C(this,"propwashIntensity",0);C(this,"armHoldProgress",0);C(this,"disarmHoldSec",0);C(this,"profile",Yi.avata2);C(this,"accumulator",0);C(this,"simTime",0);C(this,"wasGrounded",!0);C(this,"targetYawRad",0);C(this,"activeTrick",null);C(this,"tmpUp",new y);C(this,"tmpForward",new y);C(this,"tmpRight",new y);C(this,"tmpAccel",new y);C(this,"tmpRelVel",new y);C(this,"tmpDeltaQ",new nn);C(this,"tmpAxis",new y);C(this,"tmpTargetQ",new nn);C(this,"tmpEuler",new ge(0,0,0,"YXZ"));this.profile=Yi[e],this.state=this.createInitialState(t)}setProfile(t){this.profile=Yi[t],this.state.batteryVoltage=this.profile.batteryEmptyVolts+(this.profile.batteryFullVolts-this.profile.batteryEmptyVolts)*Math.pow(this.state.batteryPercent/100,.82)}getProfile(){return this.profile}createInitialState(t,e=!1){return{position:new y(t.x,t.y+rn,t.z),velocity:new y,quaternion:new nn,angularVelocity:new y,motorRpms:e?[.12,.12,.12,.12]:[0,0,0,0],gimbalPitchDeg:0,batteryPercent:100,batteryVoltage:this.profile.batteryFullVolts,batteryTempC:22,batteryHealthLabel:"OPTIMAL",estimatedRemainingSec:960,currentAmps:e?2.4:.6,flightTimeSec:0,armed:e,crashed:!1,crashReason:"",grounded:!0,rthActive:!1,rthPhase:"idle",flightMode:"normal",homePosition:t.clone(),windVector:new y}}reset(t,e=!0,n=!1){const i=this.state.flightMode,s=t?t.clone():this.state.homePosition.clone();this.state=this.createInitialState(s,n),e&&(this.state.flightMode=i),this.accumulator=0,this.armHoldProgress=0,this.disarmHoldSec=0,this.wasGrounded=!0,this.targetYawRad=0,this.activeTrick=null}armMotors(){return this.state.crashed||this.state.armed?!1:(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,!0)}disarmMotors(){return!this.state.armed||!this.state.grounded?!1:(this.state.armed=!1,this.state.motorRpms=[0,0,0,0],this.armHoldProgress=0,this.disarmHoldSec=0,!0)}forceCrash(t){this.state.crashed||(this.state.crashed=!0,this.state.crashReason=t,this.state.rthActive=!1,this.state.rthPhase="idle",this.state.motorRpms=[0,0,0,0],this.state.velocity.multiplyScalar(.35),this.state.angularVelocity.set(4,3,-5))}teleportToPose(t,e,n){const i=this.state;i.position.copy(t),i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),this.targetYawRad=e,i.quaternion.setFromEuler(new ge(0,e,0,"YXZ")),i.gimbalPitchDeg=n,i.crashed=!1,i.crashReason="",i.grounded=t.y<=rn+.05,i.armed=!i.grounded,i.armed||(i.motorRpms=[0,0,0,0]),i.rthActive=!1,i.rthPhase="idle",i.batteryPercent=100,this.activeTrick=null,this.armHoldProgress=0,this.disarmHoldSec=0,this.wasGrounded=i.grounded}isPerformingTrick(){return this.activeTrick!==null}triggerQuickTrick(t){const e=this.state;if(e.crashed||e.grounded||e.position.y<1.8||this.activeTrick)return!1;e.rthActive=!1,e.rthPhase="idle",e.velocity.y=Math.max(e.velocity.y+3.6,4.2);const n=t==="frontflip"||t==="backflip"?new y(1,0,0):new y(0,0,1),i=t==="frontflip"||t==="roll_right"?-1:1;return this.activeTrick={type:t,elapsed:0,duration:.56,startQuat:e.quaternion.clone(),axis:n,direction:i},!0}turtleFlip(){const t=this.state;return t.crashed?(t.crashed=!1,t.crashReason="",this.tmpEuler.setFromQuaternion(t.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t.quaternion.setFromEuler(new ge(0,this.targetYawRad,0,"YXZ")),t.angularVelocity.set(0,0,0),t.velocity.set(0,2.2,0),t.position.y=Math.max(t.position.y+.25,rn+.25),t.grounded=!1,this.activeTrick=null,!0):!1}setFlightMode(t,e=20){this.state.flightMode!==t&&(this.state.flightMode=t,this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,t==="acro"?(this.state.rthActive=!1,this.state.rthPhase="idle",this.state.gimbalPitchDeg=e):this.state.gimbalPitchDeg>20&&(this.state.gimbalPitchDeg=0))}snapGimbalAngle(){const t=this.state.gimbalPitchDeg;let e=0;return t>-20&&t<=10?e=-45:t<=-20&&t>-70?e=-90:t<=-70?e=20:e=0,this.state.gimbalPitchDeg=e,e}toggleRTH(){return this.state.crashed?!1:this.state.rthActive?(this.state.rthActive=!1,this.state.rthPhase="idle",!1):this.state.grounded&&this.state.position.distanceTo(this.state.homePosition)<2?!1:(this.state.rthActive=!0,this.state.rthPhase="ascending",this.tmpEuler.setFromQuaternion(this.state.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,!0)}step(t,e,n,i,s,o=!1){const a=Math.min(t,.05);this.accumulator+=a;let l=!1,c=!1,d=!1,h=!1,u=0;if(this.updateGimbal(a,e),!this.state.crashed)if(!n.requireCscArm&&!this.state.armed)this.state.armed=!0,d=!0;else if(!this.state.armed&&this.state.grounded){const p=e.leftStickY<-.6&&e.leftStickX>.55&&e.rightStickY<-.6&&e.rightStickX<-.55,g=e.leftStickY<-.6&&e.leftStickX<-.55&&e.rightStickY<-.6&&e.rightStickX>.55,v=e.leftStickY<-.75&&e.rightStickY<-.75;p||g||v?(this.armHoldProgress=Math.min(1,this.armHoldProgress+a/.65),this.armHoldProgress>=1&&(this.state.armed=!0,this.armHoldProgress=0,this.disarmHoldSec=0,d=!0)):this.armHoldProgress=Math.max(0,this.armHoldProgress-a*2.5)}else this.state.armed&&this.state.grounded&&n.requireCscArm?e.throttleRaw<-.78&&Math.abs(e.pitch)<.2&&Math.abs(e.roll)<.2?(this.disarmHoldSec+=a,this.disarmHoldSec>=1.6&&(this.state.armed=!1,this.disarmHoldSec=0,h=!0)):this.disarmHoldSec=0:this.disarmHoldSec=0;for(;this.accumulator>=Cs;){const p=this.fixedSubStep(Cs,e,n,i,s,o);p.justCrashed&&(l=!0),p.justLanded&&(c=!0,u=p.landingVerticalSpeed),this.accumulator-=Cs,this.simTime+=Cs}return{justCrashed:l,justLanded:c,justArmed:d,justDisarmed:h,landingVerticalSpeed:u}}updateGimbal(t,e){const n=e.gimbalDelta!==0?e.gimbalDelta:e.gimbalAbsolute!==null&&Math.abs(e.gimbalAbsolute)>.06?e.gimbalAbsolute:0;if(n!==0){const i=this.state.flightMode==="acro"?45:25;this.state.gimbalPitchDeg=J.clamp(this.state.gimbalPitchDeg+n*68*t,-90,i)}}computeWind(t){if(t.windSpeed<=.01){this.state.windVector.set(0,0,0);return}const e=J.degToRad(t.windDirectionDeg),n=-Math.sin(e),i=Math.cos(e);let s=1,o=0,a=0;if(t.windGusts){const c=this.simTime;s=1+.24*Math.sin(c*.73)+.15*Math.sin(c*1.91+1.2)+.09*Math.cos(c*3.4),o=.18*Math.sin(c*1.13+.7)*t.windSpeed,a=.08*Math.sin(c*2.3+2.1)*t.windSpeed}const l=Math.max(0,t.windSpeed*s);this.state.windVector.set(n*l+-i*o,a,i*l+n*o)}fixedSubStep(t,e,n,i,s,o){const a=this.state;if(this.computeWind(n),!a.grounded&&!a.crashed&&(a.flightTimeSec+=t),a.rthActive&&(Math.abs(e.pitch)>.35||Math.abs(e.roll)>.35||Math.abs(e.yaw)>.45)&&(a.rthActive=!1,a.rthPhase="idle"),!a.armed&&!a.crashed){const A=1-Math.exp(-t/.14);for(let L=0;L<4;L++)a.motorRpms[L]=J.lerp(a.motorRpms[L],0,A),a.motorRpms[L]<.005&&(a.motorRpms[L]=0);return a.currentAmps=.6,a.velocity.multiplyScalar(.8),a.angularVelocity.set(0,0,0),this.propwashIntensity=0,{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0}}if(a.crashed)return a.motorRpms=[0,0,0,0],a.currentAmps=.8,this.tmpAccel.set(0,-ze,0),a.velocity.addScaledVector(this.tmpAccel,t),a.velocity.multiplyScalar(1-.5*t),a.angularVelocity.multiplyScalar(1-2.5*t),this.integratePose(t),this.resolveCollisions(s,!0),{justCrashed:!1,justLanded:!1,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:0};const l=n.batterySimulation&&a.batteryPercent<=.1?.25:n.batterySimulation&&a.batteryPercent<5?.65+.07*a.batteryPercent:1;let c=.15;this.activeTrick?c=this.stepQuickTrick(t):a.rthActive?c=this.stepRTH(t,l):a.flightMode==="acro"?c=this.stepAcro(t,e,i,l):c=this.stepStabilized(t,e,this.profile.stabilized[a.flightMode],o,l);const d=a.grounded&&c<.14?.14:J.clamp(c,.12,1),h=a.angularVelocity.x*.032,u=a.angularVelocity.z*.032,p=a.angularVelocity.y*.028,g=this.propwashIntensity*.08*Math.sin(this.simTime*48),v=1-Math.exp(-t/this.profile.motorTauSec),m=[J.clamp(d+h+u-p+g,.08,1),J.clamp(d+h-u+p-g,.08,1),J.clamp(d-h+u+p-g,.08,1),J.clamp(d-h-u-p+g,.08,1)];for(let A=0;A<4;A++)a.motorRpms[A]=J.lerp(a.motorRpms[A],m[A],v);const f=Math.hypot(a.velocity.x-a.windVector.x,a.velocity.z-a.windVector.z),x=Math.max(0,-a.velocity.y-2.4),S=a.grounded||a.crashed?0:J.clamp(x/5*(1-Math.min(1,f/4.2)),0,1);if(this.propwashIntensity=J.lerp(this.propwashIntensity,S,Math.min(1,t*8)),this.propwashIntensity>.05&&!a.grounded){const A=this.simTime;a.velocity.x+=Math.sin(A*23)*this.propwashIntensity*.8*t,a.velocity.z+=Math.cos(A*19)*this.propwashIntensity*.8*t,a.flightMode==="acro"&&(a.angularVelocity.x+=Math.sin(A*31)*this.propwashIntensity*1.4*t,a.angularVelocity.z+=Math.cos(A*27)*this.propwashIntensity*1.4*t)}this.updateBattery(t,n),this.integratePose(t);const _=a.velocity.y,P=this.resolveCollisions(s,!1),E=!this.wasGrounded&&a.grounded&&!a.crashed;return this.wasGrounded=a.grounded,{justCrashed:P.crashedNow,justLanded:E,justArmed:!1,justDisarmed:!1,landingVerticalSpeed:Math.abs(_)}}stepAcro(t,e,n,i){const s=this.state,o=-e.pitch*J.degToRad(n.pitchMaxDegPerSec),a=-e.yaw*J.degToRad(n.yawMaxDegPerSec),l=-e.roll*J.degToRad(n.rollMaxDegPerSec),c=J.clamp(e.throttle01,0,1);if(s.grounded&&c<.08)s.angularVelocity.multiplyScalar(1-Math.min(1,t*18)),this.tmpEuler.setFromQuaternion(s.quaternion,"YXZ"),this.tmpTargetQ.setFromEuler(new ge(0,this.tmpEuler.y,0,"YXZ")),s.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*10));else{const f=1-Math.exp(-t/.042);s.angularVelocity.x=J.lerp(s.angularVelocity.x,o,f),s.angularVelocity.y=J.lerp(s.angularVelocity.y,a,f),s.angularVelocity.z=J.lerp(s.angularVelocity.z,l,f)}const d=J.clamp(.84+.16*(s.batteryVoltage/this.profile.batteryFullVolts),.78,1.02),h=.06+this.profile.acroMaxTwr*(.38*c+.62*c*c),u=ze*h*i*d;this.tmpUp.set(0,1,0).applyQuaternion(s.quaternion),this.tmpRelVel.copy(s.velocity).addScaledVector(s.windVector,-this.profile.windSensitivity);const p=this.tmpRelVel.length(),g=this.profile.acroDragLinear+this.profile.acroDragQuad*p;if(this.tmpAccel.copy(this.tmpUp).multiplyScalar(u).addScaledVector(this.tmpRelVel,-g),this.tmpAccel.y-=ze,s.position.y<1.5&&this.tmpUp.y>.5&&c>.12){const f=(1-s.position.y/1.5)*.15*ze;this.tmpAccel.y+=f}const v=Math.hypot(this.tmpRelVel.x,this.tmpRelVel.z);v>2&&this.tmpUp.y>.3&&(this.tmpAccel.y+=Math.min(.85,(v-2)*.06)*c),s.velocity.addScaledVector(this.tmpAccel,t);const m=Math.hypot(s.velocity.x,s.velocity.z);if(m>this.profile.acroMaxSpeedMs){const x=J.lerp(m,this.profile.acroMaxSpeedMs,Math.min(1,t*4))/m;s.velocity.x*=x,s.velocity.z*=x}return s.grounded&&s.velocity.y>.15&&(s.grounded=!1),Math.max(.14,c)}stepQuickTrick(t){const e=this.state,n=this.activeTrick;if(!n)return .35;n.elapsed+=t;const i=Math.min(1,n.elapsed/n.duration),s=i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,o=n.direction*Math.PI*2*s;this.tmpDeltaQ.setFromAxisAngle(n.axis,o),e.quaternion.copy(n.startQuat).multiply(this.tmpDeltaQ).normalize();const l=(1-Math.sin(i*Math.PI)*.72)*ze*1.15;e.velocity.y+=(l-ze)*t,e.velocity.x*=1-.35*t,e.velocity.z*=1-.35*t;const c=Math.PI*2/n.duration;return e.angularVelocity.copy(n.axis).multiplyScalar(n.direction*c),i>=1&&(this.activeTrick=null,this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ"),this.targetYawRad=this.tmpEuler.y,e.angularVelocity.set(0,0,0)),i>.75?.72:.28}stepStabilized(t,e,n,i,s){const o=this.state,l=-(i?0:e.yaw)*n.maxYawRateRad;this.targetYawRad+=l*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const c=i?0:e.pitch,d=i?0:e.roll,h=(this.tmpForward.x*c+this.tmpRight.x*d)*n.maxHorizSpeed,u=(this.tmpForward.z*c+this.tmpRight.z*d)*n.maxHorizSpeed,p=i?0:e.throttleRaw;let g=0;if(Math.abs(p)>.04&&(g=p>0?p*n.maxClimbSpeed:p*n.maxDescentSpeed),o.grounded&&g<=.05)return o.velocity.x*=1-Math.min(1,t*12),o.velocity.z*=1-Math.min(1,t*12),o.velocity.y=Math.min(0,o.velocity.y),this.tmpTargetQ.setFromEuler(new ge(0,this.targetYawRad,0,"YXZ")),o.quaternion.slerp(this.tmpTargetQ,Math.min(1,t*10)),o.angularVelocity.set(0,l*.2,0),.13;o.grounded&&g>.15&&(o.grounded=!1);const m=Math.hypot(c,d)>.05?n.horizResponsiveness:n.brakeDamping;let f=(h-o.velocity.x)*m,x=(u-o.velocity.z)*m;const S=ze*Math.tan(n.maxTiltRad)*s,_=Math.hypot(f,x);_>S&&(f=f/_*S,x=x/_*S);const P=this.profile.windSensitivity,E=(o.windVector.x-o.velocity.x)*.16*P,A=(o.windVector.z-o.velocity.z)*.16*P,L=f+E*.18,w=x+A*.18;let M=g;if(M<-.9&&o.position.y<1.25&&!o.grounded){const it=J.clamp((o.position.y-rn)/1.15,0,1),ot=J.lerp(.85,n.maxDescentSpeed,it);M=Math.max(M,-ot)}let D=(M-o.velocity.y)*n.verticalResponsiveness+o.windVector.y*.25;s<.5&&(D=Math.min(D,-2.5)),D=J.clamp(D,-Math.min(ze*.85,n.maxVerticalAccel),n.maxVerticalAccel*s),o.velocity.x+=L*t,o.velocity.y+=D*t,o.velocity.z+=w*t;const z=L-E,O=w-A,X=z*this.tmpForward.x+O*this.tmpForward.z,$=z*this.tmpRight.x+O*this.tmpRight.z,W=J.clamp(-Math.atan2(X,ze+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad),k=J.clamp(-Math.atan2($,ze+Math.max(0,D)),-n.maxTiltRad,n.maxTiltRad);this.tmpEuler.set(W,this.targetYawRad,k,"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),o.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*n.attitudeGain)),o.angularVelocity.set((W-this.tmpEuler.x)*2,l,(k-this.tmpEuler.z)*2);const B=Math.hypot(z,ze+D,O)/ze;return J.clamp(.28+(B-.7)*.36,.15,.96)}stepRTH(t,e){const n=this.state,i=26,s=n.homePosition.x-n.position.x,o=n.homePosition.z-n.position.z,a=Math.hypot(s,o);let l=0,c=0,d=0;if(n.rthPhase==="ascending")n.position.y>=i-.8||a<3?n.rthPhase=a<1.2?"descending":"returning":c=5;else if(n.rthPhase==="returning")if(a<.75)n.rthPhase="descending";else{const m=Math.min(10,Math.max(1.5,a*.85));l=s/a*m,d=o/a*m;const f=Math.atan2(-s,-o),x=Math.atan2(Math.sin(f-this.targetYawRad),Math.cos(f-this.targetYawRad));this.targetYawRad+=J.clamp(x,-1.8*t,1.8*t)}else if(n.rthPhase==="descending"&&(l=s*1.4,d=o*1.4,c=n.position.y>3.5?-3:-1.4,n.grounded))return n.rthActive=!1,n.rthPhase="idle",.13;n.grounded&&c>.1&&(n.grounded=!1);const h=J.clamp((l-n.velocity.x)*3.5,-6,6),u=J.clamp((d-n.velocity.z)*3.5,-6,6),p=J.clamp((c-n.velocity.y)*4.5,-6,8*e);n.velocity.x+=h*t,n.velocity.y+=p*t,n.velocity.z+=u*t,this.tmpForward.set(-Math.sin(this.targetYawRad),0,-Math.cos(this.targetYawRad)),this.tmpRight.set(Math.cos(this.targetYawRad),0,-Math.sin(this.targetYawRad));const g=h*this.tmpForward.x+u*this.tmpForward.z,v=h*this.tmpRight.x+u*this.tmpRight.z;return this.tmpEuler.set(J.clamp(-Math.atan2(g,ze),-.35,.35),this.targetYawRad,J.clamp(-Math.atan2(v,ze),-.35,.35),"YXZ"),this.tmpTargetQ.setFromEuler(this.tmpEuler),n.quaternion.slerp(this.tmpTargetQ,1-Math.exp(-t*8)),.42}integratePose(t){const e=this.state;e.position.addScaledVector(e.velocity,t);const n=460,i=Math.hypot(e.position.x,e.position.z);if(i>n){const s=n/i;e.position.x*=s,e.position.z*=s,e.velocity.x*=-.2,e.velocity.z*=-.2}if(e.position.y>260&&(e.position.y=260,e.velocity.y=Math.min(0,e.velocity.y)),!this.activeTrick&&(e.flightMode==="acro"||e.crashed)){const s=e.angularVelocity.length();s>1e-5&&(this.tmpAxis.copy(e.angularVelocity).divideScalar(s),this.tmpDeltaQ.setFromAxisAngle(this.tmpAxis,s*t),e.quaternion.multiply(this.tmpDeltaQ).normalize())}}updateBattery(t,e){const n=this.state,i=(n.motorRpms[0]+n.motorRpms[1]+n.motorRpms[2]+n.motorRpms[3])*.25,s=e.ambientTempC,o=Math.hypot(n.windVector.x,n.windVector.z),a=n.grounded?0:o*.85*this.profile.windSensitivity,l=Math.max(0,(12-n.batteryTempC)/17),c=Math.max(0,(n.batteryTempC-42)/18),d=this.profile.batteryInternalResistance*(1+l*.85+c*.15),h=n.armed?n.grounded?2.4:2.6+54*Math.pow(i,2.2)+a:.6;n.currentAmps=J.lerp(n.currentAmps,h,Math.min(1,t*8));const u=s+(n.armed?4:1)+n.currentAmps*.34,p=.045+Math.min(.12,n.velocity.length()*.005);n.batteryTempC=J.lerp(n.batteryTempC,u,Math.min(1,t*p));const g=1+l*.38+c*.14,v=n.currentAmps*g/1400*(100/60);e.batterySimulation&&!n.grounded&&n.armed&&(n.batteryPercent=Math.max(0,n.batteryPercent-v*t));const m=Math.max(.04,v);n.estimatedRemainingSec=Math.min(3600,n.batteryPercent/m),n.batteryPercent<20?n.batteryHealthLabel="LOW BATT":n.batteryTempC<8?n.batteryHealthLabel="COLD BATT":n.batteryTempC>46?n.batteryHealthLabel="HIGH TEMP":o>7.5&&!n.grounded?n.batteryHealthLabel="WIND LOAD":n.batteryHealthLabel="OPTIMAL";const f=this.profile.batteryFullVolts-this.profile.batteryEmptyVolts,x=this.profile.batteryEmptyVolts+f*Math.pow(n.batteryPercent/100,.82),S=n.currentAmps*d;n.batteryVoltage=Math.max(this.profile.batteryEmptyVolts*.84,x-S)}resolveCollisions(t,e){const n=this.state;let i=!1,s=!1;this.tmpUp.set(0,1,0).applyQuaternion(n.quaternion);const o=(a,l)=>{if(e||n.crashed)return;n.crashed=!0,n.crashReason=a,n.rthActive=!1,n.rthPhase="idle",i=!0;const c=n.velocity.dot(l);c<0&&n.velocity.addScaledVector(l,-1.35*c),n.velocity.multiplyScalar(.55),n.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*14)};if(n.position.y<=rn){n.position.y=rn;const a=-n.velocity.y,l=Math.hypot(n.velocity.x,n.velocity.z),c=this.tmpUp.y>.72;e?(n.velocity.y<-.6?n.velocity.y=-n.velocity.y*.35:n.velocity.y=0,n.velocity.x*=.88,n.velocity.z*=.88,n.angularVelocity.multiplyScalar(.85)):!c&&(a>1.2||l>2.5||!n.grounded)?o("Inverted ground impact",new y(0,1,0)):a>6.8?o(`Hard landing (${a.toFixed(1)} m/s)`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}for(const a of t)if(a.type==="box"){const l=J.clamp(n.position.x,a.min.x,a.max.x),c=J.clamp(n.position.y,a.min.y,a.max.y),d=J.clamp(n.position.z,a.min.z,a.max.z),h=n.position.x-l,u=n.position.y-c,p=n.position.z-d,g=h*h+u*u+p*p;if(g<As*As)if(n.position.y>=a.max.y-.08&&n.position.x>=a.min.x-.05&&n.position.x<=a.max.x+.05&&n.position.z>=a.min.z-.05&&n.position.z<=a.max.z+.05&&n.velocity.y<=.5){n.position.y=a.max.y+rn;const m=-n.velocity.y;!e&&(!this.tmpUp.y||this.tmpUp.y<=.72||m>6.8)?o(`Hard impact on ${a.label??"platform"}`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const m=Math.sqrt(g)||.001,f=h/m,x=u/m,S=p/m,_=As-m;n.position.x+=f*_,n.position.y+=x*_,n.position.z+=S*_;const P=n.velocity.length();if(!e&&P>4.2)o(`Collision with ${a.label??"obstacle"}`,new y(f,x,S));else{const E=n.velocity.x*f+n.velocity.y*x+n.velocity.z*S;E<0&&(n.velocity.x-=1.2*E*f,n.velocity.y-=1.2*E*x,n.velocity.z-=1.2*E*S)}}}else if(a.type==="cylinder"&&n.position.y+rn>=a.center.y&&n.position.y-rn<=a.center.y+a.height){const l=n.position.x-a.center.x,c=n.position.z-a.center.z,d=Math.hypot(l,c),h=a.radius+As;if(d<h){const u=a.center.y+a.height;if(n.position.y>=u-.1&&n.velocity.y<=.5){n.position.y=u+rn;const p=-n.velocity.y;!e&&(this.tmpUp.y<=.72||p>6.8)?o(`Hard impact on ${a.label??"pad"}`,new y(0,1,0)):(s=!0,n.velocity.y=Math.max(0,n.velocity.y),n.velocity.x*=.84,n.velocity.z*=.84)}else{const p=d||.001,g=l/p,v=c/p,m=h-p;n.position.x+=g*m,n.position.z+=v*m;const f=n.velocity.length();if(!e&&f>4.2)o(`Struck ${a.label??"pillar"}`,new y(g,0,v));else{const x=n.velocity.x*g+n.velocity.z*v;x<0&&(n.velocity.x-=1.2*x*g,n.velocity.z-=1.2*x*v)}}}}return n.grounded=s,{crashedNow:i}}}const rl=[{key:"throttle",label:"Throttle",hint:"Up / Down",promptDir:"Push UP"},{key:"yaw",label:"Yaw",hint:"Rotate Left / Right",promptDir:"Push RIGHT"},{key:"pitch",label:"Pitch",hint:"Forward / Back",promptDir:"Push FWD"},{key:"roll",label:"Roll",hint:"Tilt Left / Right",promptDir:"Push RIGHT"},{key:"gimbal",label:"Gimbal Dial",hint:"Camera Pitch Wheel",promptDir:"Roll UP"},{key:"modeSwitch",label:"Mode Switch",hint:"3-Pos N/S/M Switch",promptDir:"Flip Switch"}],Rs=[{channel:"throttle",title:"Step 1 of 4 · THROTTLE",instruction:"Push your THROTTLE stick all the way UP (and hold briefly)"},{channel:"yaw",title:"Step 2 of 4 · YAW",instruction:"Release sticks, then push your YAW stick to the RIGHT"},{channel:"pitch",title:"Step 3 of 4 · PITCH",instruction:"Release sticks, then push your PITCH stick FORWARD (UP)"},{channel:"roll",title:"Step 4 of 4 · ROLL",instruction:"Release sticks, then push your ROLL stick to the RIGHT"}],tg=[{key:"rth",label:"Flight Pause (Tap) / RTH (Hold)"},{key:"gimbalUp",label:"Camera Angle UP"},{key:"gimbalDown",label:"Camera Angle DOWN"},{key:"gimbalSnap",label:"Camera Snap (0° / -45° / -90° · C2)"},{key:"reset",label:"Reset Drone (C1)"},{key:"cameraToggle",label:"Switch View (FPV/Chase/LOS · Rec)"},{key:"quickFlip",label:"Easy-ACRO Flip"},{key:"turtleFlip",label:"Turtle Flip (After Crash)"},{key:"modeNormal",label:"Flight Mode → NORMAL (N)"},{key:"modeSport",label:"Flight Mode → SPORT (S)"},{key:"modeAcro",label:"Flight Mode → ACRO (M)"},{key:"pause",label:"Pause Sim"}];class eg{constructor(t,e){C(this,"root");C(this,"controller");C(this,"isOpen",!1);C(this,"listeningAxis",null);C(this,"listeningAxisBaseline",[]);C(this,"listeningButton",null);C(this,"listeningBtnBaseline",[]);C(this,"listeningBtnAxisBaseline",[]);C(this,"listeningHidBaseline",new Map);C(this,"wizardStepIndex",-1);C(this,"wizardCooldownUntil",0);C(this,"wizardUsedAxes",new Set);C(this,"modeSwitchWizardStep","idle");C(this,"modeSwitchSnapshots",{});C(this,"statusBanner","");this.root=t,this.controller=e}getIsOpen(){return this.isOpen}open(){this.isOpen=!0,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.statusBanner="",this.render()}close(){this.controller.isRecordingMinMax()&&this.controller.stopAndApplyMinMaxRecording(),this.isOpen=!1,this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=-1,this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.wizardUsedAxes.clear(),this.root.innerHTML=""}updateLive(t){if(!this.isOpen)return;if(this.wizardStepIndex>=0&&t.connected){const a=performance.now();if(a>=this.wizardCooldownUntil)if(this.listeningAxisBaseline.length===0)this.listeningAxisBaseline=[...t.axes];else{let l=-1,c=0,d=.34;for(let h=0;h<t.axes.length;h++){if(this.wizardUsedAxes.has(h))continue;const u=t.axes[h]-(this.listeningAxisBaseline[h]??0),p=Math.abs(u);p>d&&(d=p,c=u,l=h)}if(l>=0){const h=Rs[this.wizardStepIndex],u=c<0,p=this.controller.getConfig();this.controller.setConfig({...p,preset:"custom",axes:{...p.axes,[h.channel]:{...p.axes[h.channel],axisIndex:l,inverted:u}}}),this.wizardUsedAxes.add(l),this.wizardStepIndex+=1,this.listeningAxisBaseline=[],this.wizardCooldownUntil=a+650,this.wizardStepIndex>=Rs.length?(this.wizardStepIndex=-1,this.statusBanner='All 4 sticks mapped with automatic polarity! Now move your sticks to verify the meters below, and click "Record Min / Max Range" if endpoints need fine-tuning.'):this.statusBanner=`Mapped ${h.channel.toUpperCase()} → Axis ${l}${u?" (Inverted)":""}`,this.render();return}}}if(this.listeningAxis&&t.connected){let a=-1,l=0,c=.28;for(let d=0;d<t.axes.length;d++){const h=this.listeningAxisBaseline[d]??0,u=t.axes[d]-h,p=Math.abs(u);p>c&&(c=p,l=u,a=d)}if(a>=0){const d=this.controller.getConfig(),h=this.listeningAxis,u=h!=="modeSwitch"?l<0:!1;this.controller.setConfig({...d,preset:"custom",axes:{...d.axes,[h]:{...d.axes[h],axisIndex:a,inverted:u}}}),this.statusBanner=`Bound ${h.toUpperCase()} to Axis ${a}${u?" (Auto-Inverted)":""}`,this.listeningAxis=null,this.render();return}}if(this.listeningButton){let a=null;const l=this.controller.getConfig();if(t.connected)for(let c=0;c<t.buttons.length;c++){const d=t.buttons[c].pressed||t.buttons[c].value>.5,h=this.listeningBtnBaseline[c]??!1;if(d&&!h){a={type:"gamepad_button",index:c};break}}if(!a&&t.connected){const c=new Set([l.axes.throttle.axisIndex,l.axes.yaw.axisIndex,l.axes.pitch.axisIndex,l.axes.roll.axisIndex]);for(let d=0;d<t.axes.length;d++){if(c.has(d))continue;const h=this.listeningBtnAxisBaseline[d]??t.axes[d];if(Math.abs(t.axes[d]-h)>.45){const u=t.axes[d]>.35?1:t.axes[d]<-.35?-1:0;a={type:"gamepad_axis",index:d,targetValue:u};break}}}if(!a&&this.controller.getWebHIDStatus().connected){const c=this.controller.getWebHIDReportsSnapshot();for(const[d,h]of c.entries()){const u=this.listeningHidBaseline.get(d);if(!(!u||u.length!==h.length)){for(let p=0;p<h.length;p++){const g=h[p]^u[p];if(g!==0){const v=g.toString(2).replace(/0/g,"").length;if(v===1||v===2){const m=g&-g,f=(h[p]&m)!==0;a={type:"hid_bit",reportId:d,byteIndex:p,bitMask:m,expectedSet:f};break}}}if(a)break}}}if(a){const c=this.listeningButton;this.controller.setConfig({...l,preset:"custom",buttons:{...l.buttons,[c]:a}}),this.statusBanner=`Bound ${c} → ${Hi(a)}`,this.listeningButton=null,this.render();return}}const e=this.root.querySelector('[data-live="gp-status"]');e&&(e.textContent=t.connected?`${t.isDJI?"DJI Controller Detected: ":"Connected: "}${t.id} · mapping: ${t.mapping} (${t.axes.length} axes, ${t.buttons.length} buttons)`:"No USB Controller detected — plug in your DJI FPV RC 3 via USB-C and move a stick to wake Chrome Gamepad API.");const n=this.controller.getConfig();for(const a of rl){const l=n.axes[a.key],c=this.root.querySelector(`[data-meter="${a.key}"]`),d=this.root.querySelector(`[data-val="${a.key}"]`);if(!(!c||!d))if(t.connected&&l.axisIndex>=0&&l.axisIndex<t.axes.length){const h=Os(t.axes[l.axisIndex],l),u=(h+1)*.5*100;h>=0?(c.style.left="50%",c.style.width=`${u-50}%`):(c.style.left=`${u}%`,c.style.width=`${50-u}%`),d.textContent=h.toFixed(2)}else c.style.left="50%",c.style.width="0%",d.textContent="--"}const i=this.root.querySelector("#rate-live-dot");if(i&&t.connected){const a=n.axes.roll,l=n.axes.pitch,c=a.axisIndex>=0&&a.axisIndex<t.axes.length?Math.abs(Os(t.axes[a.axisIndex],a)):0,d=l.axisIndex>=0&&l.axisIndex<t.axes.length?Math.abs(Os(t.axes[l.axisIndex],l)):0,h=Math.max(c,d),u=Yn(h,n.deadzone,n.acroRates.expo)*n.acroRates.rollMaxDegPerSec,p=26+h*204,g=108-Math.min(1,u/1e3)*96;i.setAttribute("cx",p.toFixed(1)),i.setAttribute("cy",g.toFixed(1)),i.style.opacity=h>.02?"1":"0.35"}const s=this.root.querySelector('[data-live="raw-axes"]');if(s)if(!t.connected)s.innerHTML='<div class="raw-axis-chip">Connect controller &amp; wiggle any stick...</div>';else{const a=this.controller.getRecordedBounds(),l=this.controller.isRecordingMinMax(),c=t.axes.map((h,u)=>{const p=Math.max(0,Math.min(100,(h+1)*.5*100)),g=l&&a.min[u]!==void 0?` [${a.min[u].toFixed(2)}..${a.max[u].toFixed(2)}]`:"";return`
            <div class="raw-axis-chip">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                <span>Axis ${u}</span><span>${h.toFixed(2)}${g}</span>
              </div>
              <div class="meter-bg"><div class="meter-center-tick"></div>
                <div class="meter-fill" style="left:${Math.min(50,p)}%;width:${Math.abs(p-50)}%;"></div>
              </div>
            </div>`}),d=t.buttons.map((h,u)=>{const p=h.pressed||h.value>.5;return`<span style="display:inline-block;padding:2px 6px;margin:2px;border-radius:5px;border:1px solid ${p?"#4ade80":"rgba(148,163,184,0.25)"};background:${p?"rgba(34,197,94,0.3)":"rgba(15,23,42,0.6)"};color:${p?"#ffffff":"#94a3b8"};font-weight:${p?"700":"500"};">B${u}</span>`}).join("");c.push(`<div class="raw-axis-chip" style="grid-column: 1 / -1;">
            <div style="margin-bottom:4px;color:#94a3b8;">Gamepad Buttons (${t.buttons.length}) — press physical buttons to see which light up:</div>
            <div>${d||"No buttons reported by OS Gamepad API — use Direct USB WebHID above!"}</div>
          </div>`),s.innerHTML=c.join("")}const o=this.root.querySelector('[data-live="webhid"]');if(o){const a=this.controller.getWebHIDStatus();a.connected&&(o.textContent=`${a.deviceName} (VID 0x${a.vendorId.toString(16)} / PID 0x${a.productId.toString(16)}) · ${a.reportCount} pkts · ${a.lastReportHex}`)}}render(){const t=this.controller.getConfig(),e=this.controller.isRecordingMinMax(),n=this.controller.getWebHIDStatus();this.root.innerHTML=`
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
                    <div style="font-size:12px;font-weight:800;color:#fbbf24;text-transform:uppercase;">${Rs[this.wizardStepIndex].title}</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">${Rs[this.wizardStepIndex].instruction}</div>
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
            ${rl.map(i=>{const s=t.axes[i.key],o=this.listeningAxis===i.key;return`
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
              ${tg.map(i=>{const s=t.buttons[i.key],o=this.listeningButton===i.key;return`
                  <div class="setting-row-inline" style="gap:6px;margin-bottom:7px;">
                    <span style="flex:1;">${i.label}</span>
                    <button class="secondary-btn ${o?"listening":""}" data-bind-btn="${i.key}">
                      ${o?"Press / Flip...":Hi(s)}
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
    `,this.attachEvents()}attachEvents(){var n,i,s,o,a,l,c,d,h,u,p,g,v;(n=this.root.querySelector("#cal-close"))==null||n.addEventListener("click",()=>this.close()),(i=this.root.querySelector("#cal-backdrop"))==null||i.addEventListener("click",m=>{m.target.id==="cal-backdrop"&&this.close()}),this.root.querySelectorAll("[data-preset]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.preset;this.controller.applyPreset(f),this.statusBanner=`Applied preset: ${m.textContent}`,this.render()})}),(s=this.root.querySelector("#cal-stick-mode"))==null||s.addEventListener("change",m=>{const f=m.target.value;this.controller.setStickMode(f),this.statusBanner=`Switched to ${f.toUpperCase()} stick layout`,this.render()}),(o=this.root.querySelector("#cal-spring"))==null||o.addEventListener("change",m=>{const f=m.target.checked,x=this.controller.getConfig();this.controller.setConfig({...x,throttleSelfCentering:f}),this.render()}),(a=this.root.querySelector("#cal-wizard-btn"))==null||a.addEventListener("click",()=>{const m=this.controller.getGamepadSnapshot();if(!m.connected){this.statusBanner="Connect your DJI controller and wiggle a stick before starting Auto-Map.",this.render();return}this.listeningAxis=null,this.listeningButton=null,this.wizardStepIndex=0,this.wizardUsedAxes.clear(),this.listeningAxisBaseline=[...m.axes],this.wizardCooldownUntil=performance.now()+200,this.statusBanner="",this.render()}),(l=this.root.querySelector("#cal-wizard-cancel"))==null||l.addEventListener("click",()=>{this.wizardStepIndex=-1,this.wizardUsedAxes.clear(),this.render()}),(c=this.root.querySelector("#cal-ms-start"))==null||c.addEventListener("click",()=>{const m=this.controller.getGamepadSnapshot(),f=this.controller.getWebHIDStatus().connected;if(!m.connected&&!f){this.statusBanner="Connect your DJI controller (or Direct USB WebHID) before mapping the Mode Switch.",this.render();return}this.wizardStepIndex=-1,this.listeningAxis=null,this.listeningButton=null,this.modeSwitchSnapshots={},this.modeSwitchWizardStep="N",this.render()}),(d=this.root.querySelector("#cal-ms-cancel"))==null||d.addEventListener("click",()=>{this.modeSwitchWizardStep="idle",this.modeSwitchSnapshots={},this.render()}),(h=this.root.querySelector("#cal-ms-capture"))==null||h.addEventListener("click",()=>{const m=this.modeSwitchWizardStep;if(m==="idle")return;const f=this.controller.getGamepadSnapshot();this.modeSwitchSnapshots[m]={buttons:f.buttons.map(x=>x.pressed||x.value>.5),axes:[...f.axes],hid:this.controller.getWebHIDReportsSnapshot()},m==="N"?this.modeSwitchWizardStep="S":m==="S"?this.modeSwitchWizardStep="M":(this.modeSwitchWizardStep="idle",this.solveModeSwitchFromSnapshots()),this.render()}),this.root.querySelectorAll("[data-clear-axis]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.clearAxis,x=this.controller.getConfig();this.controller.setConfig({...x,preset:"custom",axes:{...x.axes,[f]:{...x.axes[f],axisIndex:-1}}}),this.statusBanner=`Unbound ${f.toUpperCase()}`,this.render()})}),(u=this.root.querySelector("#cal-center-btn"))==null||u.addEventListener("click",()=>{const m=this.controller.captureCenters();this.statusBanner=m?"Captured resting stick centers!":"Connect a USB controller first to capture center positions.",this.render()}),(p=this.root.querySelector("#cal-minmax-btn"))==null||p.addEventListener("click",()=>{if(this.controller.isRecordingMinMax())this.controller.stopAndApplyMinMaxRecording(),this.statusBanner="Saved calibrated stick min/max travel ranges!";else{const m=this.controller.startMinMaxRecording();this.statusBanner=m?"Move all sticks in full circles & flip switches, then click Finish.":"Connect a USB controller first to record min/max ranges."}this.render()}),this.root.querySelectorAll("[data-bind-axis]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.bindAxis,x=this.controller.getGamepadSnapshot();if(!x.connected){this.statusBanner="Plug in your controller and wiggle a stick before binding.",this.render();return}this.listeningButton=null,this.listeningAxis=this.listeningAxis===f?null:f,this.listeningAxisBaseline=[...x.axes],this.render()})}),this.root.querySelectorAll("[data-invert]").forEach(m=>{m.addEventListener("change",()=>{const f=m.dataset.invert,x=this.controller.getConfig();this.controller.setConfig({...x,preset:"custom",axes:{...x.axes,[f]:{...x.axes[f],inverted:m.checked}}})})}),this.root.querySelectorAll("[data-bind-btn]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.bindBtn,x=this.controller.getGamepadSnapshot(),S=this.controller.getWebHIDStatus().connected;if(!x.connected&&!S){this.statusBanner="Plug in your DJI controller (or connect Direct USB WebHID) first.",this.render();return}this.listeningAxis=null,this.wizardStepIndex=-1,this.listeningButton=this.listeningButton===f?null:f,this.listeningBtnBaseline=x.buttons.map(_=>_.pressed||_.value>.5),this.listeningBtnAxisBaseline=[...x.axes],this.listeningHidBaseline=this.controller.getWebHIDReportsSnapshot(),this.render()})}),this.root.querySelectorAll("[data-clear-btn]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.clearBtn,x=this.controller.getConfig();this.controller.setConfig({...x,preset:"custom",buttons:{...x.buttons,[f]:{type:"none"}}}),this.statusBanner=`Cleared binding for ${f}`,this.render()})}),this.root.querySelectorAll("[data-rate-preset]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.ratePreset,x=this.controller.getConfig(),S={cine:{rp:400,yaw:320,expo:.55,stabExpo:.45},avata2:{rp:600,yaw:450,expo:.35,stabExpo:.25},freestyle:{rp:780,yaw:560,expo:.32,stabExpo:.2},racer:{rp:950,yaw:680,expo:.2,stabExpo:.15}},_=S[f??"avata2"]??S.avata2;this.controller.setConfig({...x,stabilizedExpo:_.stabExpo,acroRates:{rollMaxDegPerSec:_.rp,pitchMaxDegPerSec:_.rp,yawMaxDegPerSec:_.yaw,expo:_.expo}}),this.statusBanner=`Applied rate preset: ${m.textContent} (${_.rp}°/s Roll/Pitch · ${_.yaw}°/s Yaw)`,this.render()})});const t=()=>{const m=this.controller.getConfig(),f=this.root.querySelector("#rate-curve-rp"),x=this.root.querySelector("#rate-curve-yaw");f&&f.setAttribute("points",this.buildRatePolyline(m.deadzone,m.acroRates.expo,m.acroRates.rollMaxDegPerSec)),x&&x.setAttribute("points",this.buildRatePolyline(m.deadzone,m.acroRates.expo,m.acroRates.yawMaxDegPerSec));const S=this.root.querySelector("#rate-curve-thr");S&&S.setAttribute("points",this.buildThrottlePolyline(m.throttleMid,m.throttleExpo))},e=(m,f)=>{var x;(x=this.root.querySelector(m))==null||x.addEventListener("input",S=>{f(parseFloat(S.target.value)),t()})};e("#cal-deadzone",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,deadzone:m});const x=this.root.querySelector("#val-deadzone");x&&(x.textContent=`${Math.round(m*100)}%`)}),e("#cal-stab-expo",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,stabilizedExpo:m});const x=this.root.querySelector("#val-stab-expo");x&&(x.textContent=`${Math.round(m*100)}%`)}),e("#cal-acro-expo",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,acroRates:{...f.acroRates,expo:m}});const x=this.root.querySelector("#val-acro-expo");x&&(x.textContent=`${Math.round(m*100)}%`)}),e("#cal-acro-rp",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,acroRates:{...f.acroRates,rollMaxDegPerSec:m,pitchMaxDegPerSec:m}});const x=this.root.querySelector("#val-acro-rp");x&&(x.textContent=`${Math.round(m)}°/s`)}),e("#cal-thr-mid",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,throttleMid:m});const x=this.root.querySelector("#val-thr-mid");x&&(x.textContent=`${Math.round(m*100)}%`)}),e("#cal-thr-expo",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,throttleExpo:m});const x=this.root.querySelector("#val-thr-expo");x&&(x.textContent=`${Math.round(m*100)}%`)}),e("#cal-acro-yaw",m=>{const f=this.controller.getConfig();this.controller.setConfig({...f,acroRates:{...f.acroRates,yawMaxDegPerSec:m}});const x=this.root.querySelector("#val-acro-yaw");x&&(x.textContent=`${Math.round(m)}°/s`)}),(g=this.root.querySelector("#cal-webhid-btn"))==null||g.addEventListener("click",async()=>{await this.controller.connectWebHID(),this.render()}),(v=this.root.querySelector("#cal-webhid-disc"))==null||v.addEventListener("click",()=>{this.controller.disconnectWebHID(),this.render()})}buildRatePolyline(t,e,n){const i=[];for(let o=0;o<=28;o++){const a=o/28,l=Yn(a,t,e)*n,c=26+a*204,d=108-Math.min(1,l/1e3)*96;i.push(`${c.toFixed(1)},${d.toFixed(1)}`)}return i.join(" ")}buildThrottlePolyline(t,e){const n=[];for(let s=0;s<=28;s++){const o=s/28,a=Kl(o,t,e),l=26+o*204,c=108-a*96;n.push(`${l.toFixed(1)},${c.toFixed(1)}`)}return n.join(" ")}solveModeSwitchFromSnapshots(){const t=this.modeSwitchSnapshots.N,e=this.modeSwitchSnapshots.S,n=this.modeSwitchSnapshots.M;if(!t||!e||!n)return;const i=this.controller.getConfig();let s=null,o=null,a=null;const l=Math.min(t.buttons.length,e.buttons.length,n.buttons.length),c=[],d=[],h=[];for(let u=0;u<l;u++){const p=t.buttons[u],g=e.buttons[u],v=n.buttons[u];p&&!g&&!v&&c.push(u),!p&&g&&!v&&d.push(u),!p&&!g&&v&&h.push(u)}if(c.length>0&&h.length>0&&(s={type:"gamepad_button",index:c[0]},a={type:"gamepad_button",index:h[0]},o=d.length>0?{type:"gamepad_button",index:d[0]}:{type:"gamepad_button_neither",indexA:c[0],indexB:h[0]}),!s){const u=new Set([i.axes.throttle.axisIndex,i.axes.yaw.axisIndex,i.axes.pitch.axisIndex,i.axes.roll.axisIndex]),p=Math.min(t.axes.length,e.axes.length,n.axes.length);for(let g=0;g<p;g++){if(u.has(g))continue;const v=t.axes[g],m=e.axes[g],f=n.axes[g];if(Math.abs(v-m)>.35&&Math.abs(m-f)>.35&&Math.abs(v-f)>.6){s={type:"gamepad_axis",index:g,targetValue:v},o={type:"gamepad_axis",index:g,targetValue:m},a={type:"gamepad_axis",index:g,targetValue:f};break}}}if(!s&&t.hid.size>0)for(const[u,p]of t.hid.entries()){const g=e.hid.get(u),v=n.hid.get(u);if(!g||!v)continue;const m=Math.min(p.length,g.length,v.length);for(let f=0;f<m;f++){const x=p[f],S=g[f],_=v[f],P=x^S|S^_|x^_,E=P.toString(2).replace(/0/g,"").length;if(P!==0&&E<=3&&(x&P)!==(S&P)&&(S&P)!==(_&P)){s={type:"hid_masked_val",reportId:u,byteIndex:f,mask:P,value:x&P},o={type:"hid_masked_val",reportId:u,byteIndex:f,mask:P,value:S&P},a={type:"hid_masked_val",reportId:u,byteIndex:f,mask:P,value:_&P};break}}if(s)break}s&&o&&a?(this.controller.setConfig({...i,preset:"custom",buttons:{...i.buttons,modeNormal:s,modeSport:o,modeAcro:a}}),this.statusBanner=`Mode Switch Mapped! N=${Hi(s)} · S=${Hi(o)} · M=${Hi(a)}`):this.statusBanner='No switch signal detected across N / S / M in Gamepad API. Click "Connect Direct USB (WebHID)" below and run the Mode Switch Wizard again!'}}class ng{constructor(t,e){C(this,"root");C(this,"isOpen",!1);C(this,"onSelectLesson");C(this,"onStopLesson");this.root=t,this.onSelectLesson=e.onSelectLesson,this.onStopLesson=e.onStopLesson}getIsOpen(){return this.isOpen}open(t){this.isOpen=!0,this.render(t)}close(){this.isOpen=!1,this.root.innerHTML=""}render(t){var e,n,i;this.root.innerHTML=`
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
            ${An.map(s=>{var c;const o=t.bestGrades[s.id],a=((c=t.lesson)==null?void 0:c.id)===s.id,l=s.difficulty==="Beginner"?"#4ade80":s.difficulty==="Intermediate"?"#fbbf24":"#f472b6";return`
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
    `,(e=this.root.querySelector("#cine-close"))==null||e.addEventListener("click",()=>this.close()),(n=this.root.querySelector("#cine-backdrop"))==null||n.addEventListener("click",s=>{s.target.id==="cine-backdrop"&&this.close()}),(i=this.root.querySelector("#cine-exit-btn"))==null||i.addEventListener("click",()=>{this.onStopLesson(),this.close()}),this.root.querySelectorAll("[data-start-lesson]").forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.startLesson;this.close(),this.onSelectLesson(o)})})}}const ig={bright_sun:5,partly_cloudy:3.4,overcast:1.2,rain:.2,snow:4},sg={none:0,nd8:3,nd16:4,nd32:5,nd64:6},Ws={none:"NO ND",nd8:"ND8",nd16:"ND16",nd32:"ND32",nd64:"ND64"},Zl={bright_sun:"Harsh Sun (Glare)",partly_cloudy:"Partly Cloudy",overcast:"Overcast / Fog",rain:"Light Rain",snow:"Snowfall (Alpine)"};function Ps(r,t){const e=ig[r],n=sg[t],i=e-n,s=J.clamp(1.05*Math.pow(1.22,i),.26,2.55);let o="none";if(i>1.4){const g=Math.min(4,i-1.4),v=1+g*.14,m=Math.max(.62,1-g*.08),f=1-g*.04;o=`brightness(${v.toFixed(2)}) saturate(${m.toFixed(2)}) contrast(${f.toFixed(2)})`}else if(i<-1.4){const g=Math.min(4.5,-i-1.4),v=Math.max(.38,1-g*.13),m=1+g*.04;o=`brightness(${v.toFixed(2)}) contrast(${m.toFixed(2)})`}else o="contrast(1.06) saturate(1.08)";const a=Math.round(120*Math.pow(2,Math.max(-1.5,i))),l=[30,50,60,100,120,240,500,1e3,2e3,4e3];let c=120,d=1/0;for(const g of l){const v=Math.abs(g-a);v<d&&(d=v,c=g)}const h=i>1.1?"over":i<-1.1?"under":"optimal",u=r==="bright_sun"?"nd32":r==="snow"?"nd16":r==="partly_cloudy"?"nd8":"none",p=i>.05?"+":"";return{netEv:i,toneMappingExposure:s,cssFilter:o,shutterLabel:`1/${c}`,ndLabel:Ws[t],evLabel:`EV ${p}${i.toFixed(1)}`,status:h,recommendedNd:u}}class rg{constructor(t){C(this,"count",420);C(this,"positions");C(this,"lineSegments");C(this,"drops",[]);this.positions=new Float32Array(this.count*2*3);for(let i=0;i<this.count;i++)this.drops.push({x:(Math.random()-.5)*44,y:Math.random()*28,z:(Math.random()-.5)*44,speed:19+Math.random()*8});const e=new pe;e.setAttribute("position",new Le(this.positions,3));const n=new Uo({color:13362425,transparent:!0,opacity:.42,depthWrite:!1});this.lineSegments=new Bh(e,n),this.lineSegments.frustumCulled=!1,this.lineSegments.visible=!1,t.add(this.lineSegments)}update(t,e,n,i){if(this.lineSegments.visible=e,!e)return;const s=44,o=s*.5,a=28,l=.72;for(let d=0;d<this.count;d++){const h=this.drops[d];h.y-=h.speed*t,h.x+=i.x*.65*t,h.z+=i.z*.65*t,h.y<-6&&(h.y+=a),h.x>o&&(h.x-=s),h.x<-o&&(h.x+=s),h.z>o&&(h.z-=s),h.z<-o&&(h.z+=s);const u=n.x+h.x,p=Math.max(.1,n.y+h.y),g=n.z+h.z,v=d*6;this.positions[v]=u,this.positions[v+1]=p,this.positions[v+2]=g,this.positions[v+3]=u-i.x*.03,this.positions[v+4]=p+l,this.positions[v+5]=g-i.z*.03}const c=this.lineSegments.geometry.getAttribute("position");c.needsUpdate=!0}}class og{constructor(t){C(this,"count",560);C(this,"positions");C(this,"points");C(this,"flakes",[]);this.positions=new Float32Array(this.count*3);for(let i=0;i<this.count;i++)this.flakes.push({x:(Math.random()-.5)*48,y:Math.random()*28,z:(Math.random()-.5)*48,fallSpeed:1.6+Math.random()*1.9,phase:Math.random()*Math.PI*2,driftAmp:.6+Math.random()*1.1});const e=new pe;e.setAttribute("position",new Le(this.positions,3));const n=new qs({color:16777215,size:.16,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0});this.points=new No(e,n),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points)}update(t,e,n,i,s){if(this.points.visible=n,!n)return;const o=48,a=o*.5,l=28;for(let d=0;d<this.count;d++){const h=this.flakes[d];h.y-=h.fallSpeed*t,h.x+=(s.x*.5+Math.sin(e*1.6+h.phase)*h.driftAmp)*t,h.z+=(s.z*.5+Math.cos(e*1.3+h.phase)*h.driftAmp)*t,h.y<-5&&(h.y+=l),h.x>a&&(h.x-=o),h.x<-a&&(h.x+=o),h.z>a&&(h.z-=o),h.z<-a&&(h.z+=o);const u=d*3;this.positions[u]=i.x+h.x,this.positions[u+1]=Math.max(.08,i.y+h.y),this.positions[u+2]=i.z+h.z}const c=this.points.geometry.getAttribute("position");c.needsUpdate=!0}}class ag{constructor(t){C(this,"canvas");C(this,"ctx");C(this,"size",136);C(this,"tmpEuler",new ge(0,0,0,"YXZ"));this.canvas=t;const e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=this.size*e,this.canvas.height=this.size*e,this.ctx=t.getContext("2d"),this.ctx.scale(e,e)}update(t){if(this.canvas.style.display=t.visible?"block":"none",!t.visible)return;const{state:e,gates:n,activeGateIndex:i,pads:s,people:o}=t,a=this.ctx,l=this.size,c=l*.5,d=l*.5,h=l*.46;a.clearRect(0,0,l,l),a.save(),a.beginPath(),a.arc(c,d,h,0,Math.PI*2),a.fillStyle="rgba(11, 17, 28, 0.78)",a.fill(),a.lineWidth=1.5,a.strokeStyle="rgba(148, 163, 184, 0.34)",a.stroke(),a.clip(),a.strokeStyle="rgba(148, 163, 184, 0.16)",a.lineWidth=1;for(const E of[.38,.72])a.beginPath(),a.arc(c,d,h*E,0,Math.PI*2),a.stroke();a.beginPath(),a.moveTo(c-h,d),a.lineTo(c+h,d),a.moveTo(c,d-h),a.lineTo(c,d+h),a.stroke(),a.fillStyle="rgba(56, 189, 248, 0.14)",a.beginPath(),a.moveTo(c,d),a.arc(c,d,h*.88,-Math.PI*.5-.42,-Math.PI*.5+.42),a.closePath(),a.fill(),this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const u=this.tmpEuler.y,p=Math.cos(u),g=Math.sin(u),v=Math.hypot(e.homePosition.x-e.position.x,e.homePosition.z-e.position.z),m=Math.max(95,Math.min(180,v*1.25)),f=(h-10)/m,x=(E,A)=>{const L=E-e.position.x,w=A-e.position.z,M=L*p-w*g,D=L*g+w*p;let z=M*f,O=D*f;const X=Math.hypot(z,O);let $=!1;if(X>h-8){const W=(h-8)/X;z*=W,O*=W,$=!0}return{x:c+z,y:d+O,clamped:$}},S=x(e.position.x,e.position.z-500);a.fillStyle="#f87171",a.font="bold 9px -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("N",S.x,S.y);for(const E of s){const A=x(E.position.x,E.position.z);a.fillStyle=E.id==="home"?"#f59e0b":"#22c55e",a.fillRect(A.x-2.5,A.y-2.5,5,5)}for(const E of o){const A=x(E.x,E.z);A.clamped||(a.fillStyle=E.ducking?"#ef4444":"#fb923c",a.beginPath(),a.arc(A.x,A.y,E.ducking?3.2:2.1,0,Math.PI*2),a.fill())}for(let E=0;E<n.length;E++){const A=x(n[E].position.x,n[E].position.z);E===i?(a.save(),a.translate(A.x,A.y),a.rotate(Math.PI/4),a.fillStyle="#fbbf24",a.fillRect(-3.5,-3.5,7,7),a.restore()):(a.fillStyle=E<i?"rgba(52,211,153,0.5)":"rgba(56,189,248,0.55)",a.beginPath(),a.arc(A.x,A.y,2,0,Math.PI*2),a.fill())}const _=x(e.homePosition.x,e.homePosition.z);if(a.fillStyle="#f59e0b",a.beginPath(),a.arc(_.x,_.y,6,0,Math.PI*2),a.fill(),a.fillStyle="#0b111c",a.font="bold 8px -apple-system, sans-serif",a.fillText("H",_.x,_.y+.5),Math.hypot(e.windVector.x,e.windVector.z)>.4){const E=e.windVector.x*p-e.windVector.z*g,A=e.windVector.x*g+e.windVector.z*p,L=Math.atan2(A,E);a.save(),a.translate(c,d),a.rotate(L),a.strokeStyle="rgba(103, 232, 249, 0.72)",a.lineWidth=1.6,a.beginPath(),a.moveTo(-14,0),a.lineTo(14,0),a.lineTo(9,-3.5),a.moveTo(14,0),a.lineTo(9,3.5),a.stroke(),a.restore()}a.fillStyle="#38bdf8",a.beginPath(),a.moveTo(c,d-7),a.lineTo(c+5,d+5),a.lineTo(c,d+2.5),a.lineTo(c-5,d+5),a.closePath(),a.fill(),a.restore()}}class lg{constructor(t,e,n){C(this,"root");C(this,"callbacks");C(this,"env");C(this,"settingsOpen",!1);C(this,"builderOpen",!1);C(this,"toastTimeout",null);C(this,"miniMap");C(this,"elModeBtns");C(this,"elCamBtns");C(this,"elProfileSelect");C(this,"elScenarioSelect");C(this,"elRthBtn");C(this,"elPauseBtn");C(this,"elCtrlDot");C(this,"elCtrlLabel");C(this,"elRotGrid");C(this,"elHorizonSvg");C(this,"elHorizonGroup");C(this,"elGimbalBadge");C(this,"elGimbalVal");C(this,"elGimbalThumb");C(this,"elWaypoint");C(this,"elWaypointLabel");C(this,"elCourseGate");C(this,"elCourseTime");C(this,"elCourseBest");C(this,"elCourseLanding");C(this,"elAlt");C(this,"elSpd");C(this,"elSpdMph");C(this,"elVspd");C(this,"elDist");C(this,"elHomeArrow");C(this,"elWind");C(this,"elBattLabel");C(this,"elBattHealth");C(this,"elBattPct");C(this,"elBattFill");C(this,"elBattVolts");C(this,"elBattAmps");C(this,"elBattTemp");C(this,"elFlightTime");C(this,"elStickOverlay");C(this,"elLeftDot");C(this,"elRightDot");C(this,"elKbHint");C(this,"elCrashBanner");C(this,"elCrashReason");C(this,"elArmBanner");C(this,"elArmProgressFill");C(this,"elRthBanner");C(this,"elRthPhase");C(this,"elPauseBanner");C(this,"elToast");C(this,"elToastTitle");C(this,"elToastSub");C(this,"elSettingsHost");C(this,"elCinePanel");C(this,"elCineTitle");C(this,"elCinePct");C(this,"elCineBar");C(this,"elCineFrame");C(this,"elCineSmooth");C(this,"elCinePath");C(this,"elCineTip");C(this,"elCineFramingBox");C(this,"elCineSubjectMarker");C(this,"elCineScorecard");C(this,"elCineScoreGrade");C(this,"elCineScoreTitle");C(this,"elCineScoreBreakdown");C(this,"elCamOsd");C(this,"elOsdIso");C(this,"elOsdShutter");C(this,"elOsdNdBtn");C(this,"elOsdWeatherBtn");C(this,"elOsdEv");C(this,"elPeopleWarn");C(this,"elPeopleWave");C(this,"elPropwashPill");C(this,"elBuilderBtn");C(this,"elBuilderBar");C(this,"elBuilderCount");C(this,"tmpEuler",new ge(0,0,0,"YXZ"));this.root=t,this.env={...e},this.callbacks=n,this.buildDOM()}buildDOM(){var t,e,n,i,s,o,a,l,c,d,h,u,p,g,v,m,f,x,S,_,P,E,A;this.root.innerHTML=`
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
    `,this.elModeBtns=this.root.querySelectorAll("[data-mode]"),this.elCamBtns=this.root.querySelectorAll("[data-cam]"),this.elProfileSelect=this.root.querySelector("#hud-profile"),this.elScenarioSelect=this.root.querySelector("#hud-scenario"),this.elRthBtn=this.root.querySelector("#hud-rth-btn"),this.elPauseBtn=this.root.querySelector("#hud-pause-btn"),this.elCtrlDot=this.root.querySelector("#hud-ctrl-dot"),this.elCtrlLabel=this.root.querySelector("#hud-ctrl-label"),this.elRotGrid=this.root.querySelector("#hud-rot"),this.elHorizonSvg=this.root.querySelector("#hud-horizon"),this.elHorizonGroup=this.root.querySelector("#hud-horizon-group"),this.elGimbalBadge=this.root.querySelector("#hud-gimbal"),this.elGimbalVal=this.root.querySelector("#hud-gimbal-val"),this.elGimbalThumb=this.root.querySelector("#hud-gimbal-thumb"),this.elWaypoint=this.root.querySelector("#hud-waypoint"),this.elWaypointLabel=this.root.querySelector("#hud-waypoint-label"),this.elCourseGate=this.root.querySelector("#hud-course-gate"),this.elCourseTime=this.root.querySelector("#hud-course-time"),this.elCourseBest=this.root.querySelector("#hud-course-best"),this.elCourseLanding=this.root.querySelector("#hud-course-landing"),this.elAlt=this.root.querySelector("#t-alt"),this.elSpd=this.root.querySelector("#t-spd"),this.elSpdMph=this.root.querySelector("#t-spd-mph"),this.elVspd=this.root.querySelector("#t-vspd"),this.elDist=this.root.querySelector("#t-dist"),this.elHomeArrow=this.root.querySelector("#t-home-arrow"),this.elWind=this.root.querySelector("#t-wind"),this.elBattLabel=this.root.querySelector("#t-batt-label"),this.elBattHealth=this.root.querySelector("#t-batt-health"),this.elBattPct=this.root.querySelector("#t-batt-pct"),this.elBattFill=this.root.querySelector("#t-batt-fill"),this.elBattVolts=this.root.querySelector("#t-batt-volts"),this.elBattAmps=this.root.querySelector("#t-batt-amps"),this.elBattTemp=this.root.querySelector("#t-batt-temp"),this.elFlightTime=this.root.querySelector("#t-flight-time"),this.elStickOverlay=this.root.querySelector("#hud-stick-overlay"),this.elLeftDot=this.root.querySelector("#stick-left-dot"),this.elRightDot=this.root.querySelector("#stick-right-dot"),this.elKbHint=this.root.querySelector("#hud-kb-hint"),this.elCrashBanner=this.root.querySelector("#hud-crash-banner"),this.elCrashReason=this.root.querySelector("#hud-crash-reason"),this.elArmBanner=this.root.querySelector("#hud-arm-banner"),this.elArmProgressFill=this.root.querySelector("#hud-arm-fill"),this.elRthBanner=this.root.querySelector("#hud-rth-banner"),this.elRthPhase=this.root.querySelector("#hud-rth-phase"),this.elPauseBanner=this.root.querySelector("#hud-pause-banner"),this.elToast=this.root.querySelector("#hud-toast"),this.elToastTitle=this.root.querySelector("#hud-toast-title"),this.elToastSub=this.root.querySelector("#hud-toast-sub"),this.elSettingsHost=this.root.querySelector("#hud-settings-host"),this.elCinePanel=this.root.querySelector("#hud-cine-panel"),this.elCineTitle=this.root.querySelector("#hud-cine-title"),this.elCinePct=this.root.querySelector("#hud-cine-pct"),this.elCineBar=this.root.querySelector("#hud-cine-bar"),this.elCineFrame=this.root.querySelector("#hud-cine-frame"),this.elCineSmooth=this.root.querySelector("#hud-cine-smooth"),this.elCinePath=this.root.querySelector("#hud-cine-path"),this.elCineTip=this.root.querySelector("#hud-cine-tip"),this.elCineFramingBox=this.root.querySelector("#hud-cine-framebox"),this.elCineSubjectMarker=this.root.querySelector("#hud-cine-subject"),this.elCineScorecard=this.root.querySelector("#hud-cine-scorecard"),this.elCineScoreGrade=this.root.querySelector("#hud-cine-score-grade"),this.elCineScoreTitle=this.root.querySelector("#hud-cine-score-title"),this.elCineScoreBreakdown=this.root.querySelector("#hud-cine-score-breakdown"),this.elCamOsd=this.root.querySelector("#hud-cam-osd"),this.elOsdIso=this.root.querySelector("#hud-osd-iso"),this.elOsdShutter=this.root.querySelector("#hud-osd-shutter"),this.elOsdNdBtn=this.root.querySelector("#hud-osd-nd"),this.elOsdWeatherBtn=this.root.querySelector("#hud-osd-weather"),this.elOsdEv=this.root.querySelector("#hud-osd-ev"),this.elPeopleWarn=this.root.querySelector("#hud-people-warn"),this.elPeopleWave=this.root.querySelector("#hud-people-wave"),this.elPropwashPill=this.root.querySelector("#hud-propwash"),this.elBuilderBtn=this.root.querySelector("#hud-builder-btn"),this.elBuilderBar=this.root.querySelector("#hud-builder-bar"),this.elBuilderCount=this.root.querySelector("#hud-builder-count"),this.miniMap=new ag(this.root.querySelector("#hud-minimap")),this.elModeBtns.forEach(L=>{L.addEventListener("click",()=>{this.callbacks.onFlightMode(L.dataset.mode)})}),this.elCamBtns.forEach(L=>{L.addEventListener("click",()=>{this.callbacks.onCameraMode(L.dataset.cam)})}),this.elOsdNdBtn.addEventListener("click",()=>{const L=["none","nd8","nd16","nd32","nd64"],w=L[(L.indexOf(this.env.ndFilter)+1)%L.length];this.env.ndFilter=w,this.callbacks.onEnvChanged({...this.env})}),this.elOsdWeatherBtn.addEventListener("click",()=>{const L=["bright_sun","partly_cloudy","overcast","rain","snow"],w=L[(L.indexOf(this.env.weather)+1)%L.length];this.env.weather=w;const M={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=M[w],this.callbacks.onEnvChanged({...this.env})}),this.elProfileSelect.addEventListener("change",()=>{this.env.droneProfile=this.elProfileSelect.value,this.callbacks.onEnvChanged({...this.env})}),this.elScenarioSelect.addEventListener("change",()=>{this.callbacks.onScenario(this.elScenarioSelect.value)}),(t=this.root.querySelector("#hud-flip-btn"))==null||t.addEventListener("click",()=>this.callbacks.onQuickFlip()),this.elRthBtn.addEventListener("click",()=>this.callbacks.onToggleRTH()),(e=this.root.querySelector("#hud-rth-cancel"))==null||e.addEventListener("click",()=>this.callbacks.onToggleRTH()),(n=this.root.querySelector("#hud-arm-btn"))==null||n.addEventListener("click",()=>this.callbacks.onArmMotors()),(i=this.root.querySelector("#hud-reset-btn"))==null||i.addEventListener("click",()=>this.callbacks.onReset()),(s=this.root.querySelector("#hud-crash-turtle"))==null||s.addEventListener("click",()=>this.callbacks.onTurtleFlip()),(o=this.root.querySelector("#hud-crash-reset"))==null||o.addEventListener("click",()=>this.callbacks.onReset()),this.elPauseBtn.addEventListener("click",()=>this.callbacks.onTogglePause()),(a=this.root.querySelector("#hud-pause-resume"))==null||a.addEventListener("click",()=>this.callbacks.onTogglePause()),(l=this.root.querySelector("#hud-cal-btn"))==null||l.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(c=this.root.querySelector("#hud-ctrl-pill"))==null||c.addEventListener("click",()=>this.callbacks.onOpenCalibration()),(d=this.root.querySelector("#hud-settings-btn"))==null||d.addEventListener("click",()=>this.toggleSettings()),(h=this.root.querySelector("#hud-cine-btn"))==null||h.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(u=this.root.querySelector("#hud-cine-lessons"))==null||u.addEventListener("click",()=>this.callbacks.onOpenCineAcademy()),(p=this.root.querySelector("#hud-cine-restart"))==null||p.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(g=this.root.querySelector("#hud-cine-sc-retry"))==null||g.addEventListener("click",()=>this.callbacks.onRestartCineLesson()),(v=this.root.querySelector("#hud-cine-sc-next"))==null||v.addEventListener("click",()=>this.callbacks.onNextCineLesson()),(m=this.root.querySelector("#hud-cine-exit"))==null||m.addEventListener("click",()=>this.callbacks.onExitCineLesson()),this.elBuilderBtn.addEventListener("click",()=>{this.builderOpen=!this.builderOpen,this.elBuilderBar.style.display=this.builderOpen?"flex":"none",this.elBuilderBtn.className=this.builderOpen?"hud-btn active":"hud-btn"}),(f=this.root.querySelector("#bld-gate"))==null||f.addEventListener("click",()=>this.callbacks.onBuilderPlace("g")),(x=this.root.querySelector("#bld-ring"))==null||x.addEventListener("click",()=>this.callbacks.onBuilderPlace("r")),(S=this.root.querySelector("#bld-pad"))==null||S.addEventListener("click",()=>this.callbacks.onBuilderPlace("p")),(_=this.root.querySelector("#bld-undo"))==null||_.addEventListener("click",()=>this.callbacks.onBuilderUndo()),(P=this.root.querySelector("#bld-clear"))==null||P.addEventListener("click",()=>this.callbacks.onBuilderClear()),(E=this.root.querySelector("#bld-share"))==null||E.addEventListener("click",()=>this.callbacks.onBuilderShare()),(A=this.root.querySelector("#bld-close"))==null||A.addEventListener("click",()=>{this.builderOpen=!1,this.elBuilderBar.style.display="none",this.elBuilderBtn.className="hud-btn"})}showToast(t,e){this.elToastTitle.textContent=t,this.elToastSub.textContent=e,this.elToast.style.display="block",this.elToast.style.opacity="1",this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.elToast.style.opacity="0",window.setTimeout(()=>{this.elToast.style.display="none"},260)},2400)}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.renderSettingsDrawer()}renderSettingsDrawer(){var i,s,o,a,l,c,d,h,u;if(!this.settingsOpen){this.elSettingsHost.innerHTML="";return}const t=this.env;this.elSettingsHost.innerHTML=`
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
    `;const e=()=>this.callbacks.onEnvChanged({...this.env});(i=this.elSettingsHost.querySelector("#set-close"))==null||i.addEventListener("click",()=>{this.settingsOpen=!1,this.renderSettingsDrawer()}),(s=this.elSettingsHost.querySelector("#set-weather"))==null||s.addEventListener("change",p=>{this.env.weather=p.target.value;const g={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=g[this.env.weather];const v=this.elSettingsHost.querySelector("#set-temp"),m=this.elSettingsHost.querySelector("#set-temp-val");v&&(v.value=String(this.env.ambientTempC)),m&&(m.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(o=this.elSettingsHost.querySelector("#set-temp"))==null||o.addEventListener("input",p=>{this.env.ambientTempC=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-temp-val");g&&(g.textContent=`${Math.round(this.env.ambientTempC)}°C (${Math.round(this.env.ambientTempC*9/5+32)}°F)`),e()}),(a=this.elSettingsHost.querySelector("#set-nd"))==null||a.addEventListener("change",p=>{this.env.ndFilter=p.target.value,e()}),(l=this.elSettingsHost.querySelector("#set-tod"))==null||l.addEventListener("change",p=>{this.env.timeOfDay=p.target.value,e()}),(c=this.elSettingsHost.querySelector("#set-wind"))==null||c.addEventListener("input",p=>{this.env.windSpeed=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wind-val");g&&(g.textContent=`${this.env.windSpeed.toFixed(1)} m/s`),e()}),(d=this.elSettingsHost.querySelector("#set-wdir"))==null||d.addEventListener("input",p=>{this.env.windDirectionDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-wdir-val");g&&(g.textContent=`${Math.round(this.env.windDirectionDeg)}°`),e()}),(h=this.elSettingsHost.querySelector("#set-tilt"))==null||h.addEventListener("input",p=>{this.env.fpvCameraTiltDeg=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-tilt-val");g&&(g.textContent=`${Math.round(this.env.fpvCameraTiltDeg)}°`),e()}),(u=this.elSettingsHost.querySelector("#set-vol"))==null||u.addEventListener("input",p=>{this.env.soundVolume=parseFloat(p.target.value);const g=this.elSettingsHost.querySelector("#set-vol-val");g&&(g.textContent=`${Math.round(this.env.soundVolume*100)}%`),e()});const n=(p,g)=>{var v;(v=this.elSettingsHost.querySelector(p))==null||v.addEventListener("change",m=>{this.env[g]=m.target.checked,e()})};n("#set-gusts","windGusts"),n("#set-batt","batterySimulation"),n("#set-csc","requireCscArm"),n("#set-horizon","showArtificialHorizon"),n("#set-rot","showRuleOfThirds"),n("#set-sticks","showStickOverlay"),n("#set-trail","showFlightTrail"),n("#set-minimap","showMiniMap"),n("#set-sound","soundEnabled")}update(t){const{state:e,cameraMode:n,input:i,gamepad:s,stickMode:o,course:a,env:l,paused:c,activeGateScreenPos:d,cineCoach:h,cineSubjectScreenPos:u,propwashIntensity:p,armHoldProgress:g,exposure:v,peopleTooClose:m,peopleWaving:f,gates:x,pads:S,peopleMarkers:_,customItemCount:P}=t;this.env=l,this.elModeBtns.forEach(Nt=>{const Y=Nt.dataset.mode;Nt.className=Y===e.flightMode?`hud-btn active-${Y}`:"hud-btn"}),this.elCamBtns.forEach(Nt=>{const Y=Nt.dataset.cam;Nt.className=Y===n?"hud-btn active":"hud-btn"}),this.elProfileSelect.value!==l.droneProfile&&(this.elProfileSelect.value=l.droneProfile),this.elScenarioSelect.value!==a.scenario&&(this.elScenarioSelect.value=a.scenario),this.elRthBtn.className=e.rthActive?"hud-btn warn-active":"hud-btn",this.elPauseBtn.textContent=c?"Resume":"Pause",s.connected?(this.elCtrlDot.className="status-dot connected",this.elCtrlLabel.textContent=s.isDJI?"DJI RC Connected":"Gamepad Connected"):(this.elCtrlDot.className="status-dot",this.elCtrlLabel.textContent="Keyboard (Plug DJI RC)");const E=n==="fpv";if(this.elRotGrid.style.display=l.showRuleOfThirds&&E?"block":"none",this.elHorizonSvg.style.display=l.showArtificialHorizon&&E?"block":"none",this.elGimbalBadge.style.display="flex",this.elCamOsd.style.display="flex",this.elOsdShutter.textContent=v.shutterLabel,this.elOsdIso.textContent=a.scenario==="night_city"?"ISO 1600":"ISO 100",this.elOsdNdBtn.textContent=v.ndLabel,this.elOsdWeatherBtn.textContent=Zl[l.weather],this.elBuilderCount.textContent=String(P),this.miniMap.update({visible:l.showMiniMap,state:e,gates:x,activeGateIndex:a.activeGateIndex,pads:S,people:_}),v.status==="over"?(this.elOsdEv.textContent=`${v.evLabel} OVER (Try ${Ws[v.recommendedNd]})`,this.elOsdEv.style.color="#f87171"):v.status==="under"?(this.elOsdEv.textContent=`${v.evLabel} DARK (Try ${Ws[v.recommendedNd]})`,this.elOsdEv.style.color="#fbbf24"):(this.elOsdEv.textContent=`${v.evLabel} OPTIMAL`,this.elOsdEv.style.color="#4ade80"),this.elPropwashPill.style.display=p>.25?"inline":"none",this.elPeopleWarn.style.display=m?"inline":"none",this.elPeopleWave.style.display=!m&&f?"inline":"none",l.showArtificialHorizon&&E){this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const Nt=J.radToDeg(this.tmpEuler.x),Y=J.radToDeg(this.tmpEuler.z),nt=J.clamp(Nt*3,-110,110);this.elHorizonGroup.setAttribute("transform",`rotate(${(-Y).toFixed(1)}) translate(0 ${nt.toFixed(1)})`)}const A=Math.round(e.gimbalPitchDeg);this.elGimbalVal.textContent=`${A>0?"+":""}${A}°`;const L=J.clamp(J.mapLinear(e.gimbalPitchDeg,45,-90,0,100),0,100);this.elGimbalThumb.style.top=`${L}%`,d&&d.visible?(this.elWaypoint.style.display="flex",this.elWaypoint.style.left=`${d.x}px`,this.elWaypoint.style.top=`${d.y}px`,this.elWaypointLabel.textContent=`${d.label} · ${Math.round(d.distance)}m`):this.elWaypoint.style.display="none",this.elCourseGate.textContent=a.totalGates>0?`${a.activeGateIndex+1} / ${a.totalGates}`:"--",this.elCourseTime.textContent=`${a.currentLapTimeSec.toFixed(2)}s`,this.elCourseBest.textContent=a.bestLapTimeSec!==null?`${a.bestLapTimeSec.toFixed(2)}s`:"--",this.elCourseLanding.textContent=a.lastLandingScore!==null?`${a.lastLandingScore}% (Best ${a.bestLandingScore}%)`:"--";const w=Math.max(0,e.position.y-.12),M=Math.hypot(e.velocity.x,e.velocity.z),D=e.homePosition.x-e.position.x,z=e.homePosition.z-e.position.z,O=Math.hypot(D,z);this.elAlt.textContent=w.toFixed(1),this.elSpd.textContent=M.toFixed(1),this.elSpdMph.textContent=`(${Math.round(M*2.23694)} mph)`,this.elVspd.textContent=`${e.velocity.y>=0?"+":""}${e.velocity.y.toFixed(1)}`,this.elDist.textContent=O.toFixed(1),this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const X=Math.atan2(-D,-z),$=J.radToDeg(this.tmpEuler.y-X);this.elHomeArrow.style.transform=`rotate(${$.toFixed(0)}deg)`;const W=Math.hypot(e.windVector.x,e.windVector.z);this.elWind.textContent=l.windSpeed<.1?"Calm (0.0 m/s)":`${W.toFixed(1)} m/s · ${String(Math.round(l.windDirectionDeg)).padStart(3,"0")}°`;const k=Yi[l.droneProfile];this.elBattLabel.textContent=k.batteryLabel,this.elBattHealth.textContent=e.batteryHealthLabel,this.elBattHealth.style.color=e.batteryHealthLabel==="OPTIMAL"?"#4ade80":e.batteryHealthLabel==="COLD BATT"?"#67e8f9":e.batteryHealthLabel==="WIND LOAD"?"#fbbf24":"#f87171";const B=Math.round(e.batteryPercent);this.elBattPct.textContent=`${B}%`,this.elBattFill.style.width=`${B}%`;const it=B>35?"#22c55e":B>18?"#f59e0b":"#ef4444";this.elBattFill.style.backgroundColor=it,this.elBattPct.style.color=it,this.elBattVolts.textContent=`${e.batteryVoltage.toFixed(1)}V`,this.elBattAmps.textContent=`${e.currentAmps.toFixed(1)}A`,this.elBattTemp.textContent=`${Math.round(e.batteryTempC)}°C`;const ot=Math.floor(e.estimatedRemainingSec/60),ft=Math.floor(e.estimatedRemainingSec%60);this.elFlightTime.textContent=`~${String(ot).padStart(2,"0")}:${String(ft).padStart(2,"0")} left`,this.elStickOverlay.style.display=l.showStickOverlay?"flex":"none",l.showStickOverlay&&(this.elLeftDot.style.left=`${(i.leftStickX+1)*.5*100}%`,this.elLeftDot.style.top=`${(1-i.leftStickY)*.5*100}%`,this.elRightDot.style.left=`${(i.rightStickX+1)*.5*100}%`,this.elRightDot.style.top=`${(1-i.rightStickY)*.5*100}%`,this.elKbHint.textContent=i.source==="gamepad"?`${o.toUpperCase()} · ${s.isDJI?"DJI RC Active":"Gamepad Active"} · Press Calibrate to customize`:"W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset"),this.elCrashBanner.style.display=e.crashed?"block":"none",e.crashed&&(this.elCrashReason.textContent=e.crashReason||"Impact detected"),this.elRthBanner.style.display=e.rthActive&&!e.crashed?"block":"none",e.rthActive&&(this.elRthPhase.textContent=e.rthPhase==="ascending"?"Climbing to safe altitude (26m)...":e.rthPhase==="returning"?"Returning to Home Pad...":"Landing gently..."),this.elPauseBanner.style.display=c&&!e.crashed?"block":"none";const Ct=!e.armed&&!e.crashed&&!c;if(this.elArmBanner.style.display=Ct?"block":"none",Ct&&(this.elArmProgressFill.style.width=`${Math.round(g*100)}%`),h.active&&h.lesson){this.elCinePanel.style.display="block",this.elCineTitle.textContent=h.lesson.title;const Nt=Math.round(h.progress*100);this.elCinePct.textContent=`${Nt}%`,this.elCineBar.style.width=`${Nt}%`,this.elCineFrame.textContent=`${h.framingScore}%`,this.elCineSmooth.textContent=`${h.smoothnessScore}%`,this.elCinePath.textContent=`${h.pathScore}%`,this.elCineTip.textContent=h.liveTip,this.elCineTip.className=`cine-tip-box ${h.framingQuality}`;const Y=!h.completed&&n==="fpv"&&h.lesson.gimbalTargetStartDeg===void 0;this.elCineFramingBox.style.display=Y?"block":"none",this.elCineFramingBox.className=`cine-framing-box ${h.framingQuality}`,Y&&u&&u.visible?(this.elCineSubjectMarker.style.display="block",this.elCineSubjectMarker.style.left=`${u.x}px`,this.elCineSubjectMarker.style.top=`${u.y}px`):this.elCineSubjectMarker.style.display="none",h.completed&&!e.crashed?(this.elCineScorecard.style.display="block",this.elCineScoreGrade.textContent=h.grade??"A",this.elCineScoreTitle.textContent=`${h.lesson.title} · ${h.overallScore}%`,this.elCineScoreBreakdown.textContent=`Framing ${h.framingScore}% · Smooth ${h.smoothnessScore}% · Path ${h.pathScore}%`):this.elCineScorecard.style.display="none"}else this.elCinePanel.style.display="none",this.elCineFramingBox.style.display="none",this.elCineSubjectMarker.style.display="none",this.elCineScorecard.style.display="none"}}class cg{constructor(t,e,n="avata2"){C(this,"group",new Ee);C(this,"gimbalPivot",new Ee);C(this,"trailLine");C(this,"airframeRoot",new Ee);C(this,"carbonMap");C(this,"propBlurTex");C(this,"propellers",[]);C(this,"propDiscs",[]);C(this,"rearLedMat");C(this,"batteryLedMats",[]);C(this,"currentProfile","avata2");C(this,"trailPositions");C(this,"maxTrailPoints",220);C(this,"trailCount",0);C(this,"trailTimer",0);this.carbonMap=e,this.propBlurTex=this.createPropBlurTexture(),this.group.add(this.airframeRoot),this.group.add(this.gimbalPivot),this.buildProfileMesh(n),t.add(this.group),this.trailPositions=new Float32Array(this.maxTrailPoints*3);const i=new pe;i.setAttribute("position",new Le(this.trailPositions,3)),i.setDrawRange(0,0);const s=new Uo({color:3718648,transparent:!0,opacity:.72});this.trailLine=new Fl(i,s),this.trailLine.frustumCulled=!1,t.add(this.trailLine)}createPropBlurTexture(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=256/2,s=256/2,o=n.createRadialGradient(i,s,12,i,s,122);o.addColorStop(0,"rgba(30, 36, 46, 0.55)"),o.addColorStop(.22,"rgba(60, 72, 88, 0.25)"),o.addColorStop(.78,"rgba(180, 195, 215, 0.14)"),o.addColorStop(.91,"rgba(255, 115, 45, 0.55)"),o.addColorStop(.97,"rgba(255, 115, 45, 0.2)"),o.addColorStop(1,"rgba(255, 115, 45, 0.0)"),n.fillStyle=o,n.beginPath(),n.arc(i,s,124,0,Math.PI*2),n.fill();for(let l=0;l<3;l++){const c=l/3*Math.PI*2;n.fillStyle="rgba(255, 255, 255, 0.12)",n.beginPath(),n.moveTo(i,s),n.arc(i,s,118,c,c+.45),n.closePath(),n.fill()}const a=new Ye(e);return a.colorSpace=_e,a}setProfile(t){this.currentProfile!==t&&this.buildProfileMesh(t)}buildProfileMesh(t){for(this.currentProfile=t;this.airframeRoot.children.length>0;)this.airframeRoot.remove(this.airframeRoot.children[0]);for(;this.gimbalPivot.children.length>0;)this.gimbalPivot.remove(this.gimbalPivot.children[0]);this.propellers=[],this.propDiscs=[],this.batteryLedMats=[];const e=t==="avata2"||t==="neo",n=t==="mini4pro",i=t==="neo"?.78:t==="fpv5"?1.15:1;this.airframeRoot.scale.setScalar(i),this.gimbalPivot.scale.setScalar(i);const s=new Rt({color:2501686,map:this.carbonMap??null,roughness:.34,metalness:.45}),o=new Rt({color:n?14541803:e?5397094:3094080,roughness:n?.28:.38,metalness:.22}),a=new Rt({color:1580066,roughness:.45,metalness:.3}),l=new Rt({color:16735770,roughness:.32,metalness:.2}),c=new Rt({color:4937059,roughness:.2,metalness:.9}),d=new Rt({color:12083754,roughness:.35,metalness:.85}),h=e?.072:n?.068:.056,u=e?.135:n?.125:.14,p=e?.29:n?.27:.28,g=new Q(new Vt(u*.92,h*.45,p*.88),a);g.position.set(0,-h*.25,.005),g.castShadow=!0,this.airframeRoot.add(g);const v=new ko(u*.46,p*.56,8,16);v.rotateX(Math.PI/2),v.scale(1.06,.58,1);const m=new Q(v,o);m.position.set(0,h*.28,.01),m.castShadow=!0,m.receiveShadow=!0,this.airframeRoot.add(m);const f=new Q(new Vt(u*.56,.014,p*.62),s);f.position.set(0,h*.62,.01),f.castShadow=!0,this.airframeRoot.add(f);for(let k=0;k<4;k++){const B=new Q(new Vt(u*.42,.006,.012),a);B.position.set(0,h*.72,-.055+k*.026),this.airframeRoot.add(B)}const x=new Q(new Vt(u*.72,.014,.026),l);x.position.set(0,h*.42,-p*.44),this.airframeRoot.add(x);const S=new Rt({color:725536,roughness:.1,metalness:.9});for(const k of[-.024,.024]){const B=new Q(new me(.011,.011,.01,12),S);B.position.set(k,-h*.5,-.02),this.airframeRoot.add(B)}if(n||e)for(const k of[-.036,.036]){const B=new Q(new sn(.013,12,12),S);B.position.set(k,h*.24,-p*.47),this.airframeRoot.add(B)}const _=new Q(new Vt(u*.76,h*.85,.115),t==="fpv5"?a:s);_.position.set(0,t==="fpv5"?h*.95:h*.16,p*.24),_.castShadow=!0,this.airframeRoot.add(_);for(let k=0;k<4;k++){const B=new he({color:2293640});this.batteryLedMats.push(B);const it=new Q(new Vt(.012,.006,.006),B);it.position.set(-.024+k*.016,h*.52,p*.44),this.airframeRoot.add(it)}for(const k of[-.036,.036]){const B=new Q(new me(.0035,.005,.075,8),a);B.position.set(k,h*.72,p*.42),B.rotation.x=.55,B.rotation.z=k>0?-.25:.25,this.airframeRoot.add(B)}this.gimbalPivot.position.set(0,-.008*i,-(p*.52)*i);const P=new Q(new Vt(.078,.014,.024),a);P.position.set(0,.026,.01);const E=new Q(new Vt(.062,.05,.056),a),A=new Q(new me(.022,.024,.028,20),c);A.rotation.x=Math.PI/2,A.position.set(0,0,-.032);const L=new Q(new Ri(.021,.0035,8,20),l);L.position.set(0,0,-.044);const w=new Q(new sn(.017,16,12,0,Math.PI*2,0,Math.PI*.45),new Rt({color:728118,emissive:596528,roughness:.06,metalness:.95}));w.rotation.x=-Math.PI/2,w.position.set(0,0,-.037),this.gimbalPivot.add(P,E,A,L,w);const M=e?[{x:-.155,z:-.145,front:!0,cw:!0},{x:.155,z:-.145,front:!0,cw:!1},{x:-.155,z:.145,front:!1,cw:!1},{x:.155,z:.145,front:!1,cw:!0}]:[{x:-.215,z:-.185,front:!0,cw:!0},{x:.215,z:-.185,front:!0,cw:!1},{x:-.205,z:.195,front:!1,cw:!1},{x:.205,z:.195,front:!1,cw:!0}],D=new he({color:2293640});this.rearLedMat=new he({color:16726832});const z=n?2:3,O=e?.095:.125,X=new Rt({color:1580325,roughness:.28,metalness:.35}),$=new Rt({color:16739115,roughness:.35,metalness:.15}),W=new Ys(O*1.03,28);if(W.rotateX(-Math.PI/2),!e)for(const k of[-.085,.085]){const B=new Q(new Vt(.014,.048,.21),s);B.position.set(k,-.056,.01),B.castShadow=!0,this.airframeRoot.add(B)}for(const k of M){const B=Math.hypot(k.x,k.z),it=new Q(new Vt(e?.022:.028,.018,B),n?o:s);if(it.position.set(k.x*.5,-.004,k.z*.5),it.rotation.y=Math.atan2(k.x,k.z),it.castShadow=!0,this.airframeRoot.add(it),e){const zt=O+.015,Mt=new Q(new me(zt,zt*.96,.048,28,1,!0),new Rt({color:3883597,roughness:.42,metalness:.22,side:Ne}));Mt.position.set(k.x,.014,k.z),Mt.castShadow=!0,this.airframeRoot.add(Mt);for(const Zt of[.038,-.01]){const Gt=new Q(new Ri(zt*(Zt>0?1:.96),.007,8,28),Zt>0?o:a);Gt.rotation.x=Math.PI/2,Gt.position.set(k.x,Zt,k.z),this.airframeRoot.add(Gt)}const ne=new Q(new Vt(zt*1.9,.008,.012),a);ne.position.set(k.x,-.008,k.z),ne.rotation.y=Math.atan2(k.x,k.z)+Math.PI/2,this.airframeRoot.add(ne)}const ot=new Q(new me(.022,.022,.018,16),d);ot.position.set(k.x,.014,k.z);const ft=new Q(new me(.025,.026,.02,16),c);ft.position.set(k.x,.026,k.z),ft.castShadow=!0;const Ct=new Q(new Rn(.009,.014,12),c);Ct.position.set(k.x,.044,k.z),this.airframeRoot.add(ot,ft,Ct);const Nt=new Q(new sn(.011,10,10),k.front?D:this.rearLedMat),Y=e?1.32:1.08;Nt.position.set(k.x*Y,-.006,k.z*Y),this.airframeRoot.add(Nt);const nt=new Ee;nt.position.set(k.x,.039,k.z);const _t=k.cw?.24:-.24;for(let zt=0;zt<z;zt++){const Mt=new Ee;Mt.rotation.y=zt/z*Math.PI*2;const ne=new Q(new Vt(O*.92,.0038,.021),X);ne.position.set(O*.48,0,0),ne.rotation.x=_t;const Zt=new Q(new Vt(.016,.004,.019),$);Zt.position.set(O*.93,0,0),Zt.rotation.x=_t,Mt.add(ne,Zt),nt.add(Mt)}nt.userData.spinDir=k.cw?-1:1,this.airframeRoot.add(nt),this.propellers.push(nt);const at=new he({map:this.propBlurTex,transparent:!0,opacity:0,side:Ne,depthWrite:!1}),Tt=new Q(W,at);Tt.position.set(k.x,.041,k.z),this.airframeRoot.add(Tt),this.propDiscs.push(Tt)}}clearTrail(){this.trailCount=0,this.trailLine.geometry.setDrawRange(0,0)}update(t,e,n,i){this.group.visible=i,this.group.position.copy(t.position),this.group.quaternion.copy(t.quaternion),this.gimbalPivot.rotation.x=J.degToRad(t.gimbalPitchDeg);for(let o=0;o<this.propellers.length;o++){const a=t.motorRpms[o],l=this.propellers[o].userData.spinDir;a>.01&&(this.propellers[o].rotation.y+=l*(10+a*105)*e),this.propellers[o].visible=a<.72||t.crashed;const c=this.propDiscs[o].material;c.opacity=t.crashed||a<.06?0:Math.min(.75,a*.85),this.propDiscs[o].rotation.y+=l*a*18*e}const s=Math.ceil(t.batteryPercent/100*4);for(let o=0;o<this.batteryLedMats.length;o++)o<s?this.batteryLedMats[o].color.setHex(t.batteryPercent<20?16726832:2293640):this.batteryLedMats[o].color.setHex(2042167);if(t.crashed)this.rearLedMat.color.setHex(16716049);else if(t.rthActive){const o=Math.floor(performance.now()/220)%2===0;this.rearLedMat.color.setHex(o?16759552:3351040)}else if(t.batteryPercent<20){const o=Math.floor(performance.now()/250)%2===0;this.rearLedMat.color.setHex(o?16720418:2228224)}else t.flightMode==="acro"?this.rearLedMat.color.setHex(16726832):t.flightMode==="sport"?this.rearLedMat.color.setHex(16752394):t.flightMode==="cine"?this.rearLedMat.color.setHex(6607615):this.rearLedMat.color.setHex(3199320);if(this.trailLine.visible=n,n&&!t.grounded&&(this.trailTimer+=e,this.trailTimer>=.04)){if(this.trailTimer=0,this.trailCount<this.maxTrailPoints){const a=this.trailCount*3;this.trailPositions[a]=t.position.x,this.trailPositions[a+1]=t.position.y,this.trailPositions[a+2]=t.position.z,this.trailCount++}else{this.trailPositions.copyWithin(0,3);const a=(this.maxTrailPoints-1)*3;this.trailPositions[a]=t.position.x,this.trailPositions[a+1]=t.position.y,this.trailPositions[a+2]=t.position.z}const o=this.trailLine.geometry.getAttribute("position");o.needsUpdate=!0,this.trailLine.geometry.setDrawRange(0,this.trailCount)}}}class hg{constructor(t){C(this,"maxParticles",140);C(this,"particles",[]);C(this,"positions");C(this,"colors");C(this,"points");C(this,"dustAccumulator",0);this.positions=new Float32Array(this.maxParticles*3),this.colors=new Float32Array(this.maxParticles*3);const e=new pe;e.setAttribute("position",new Le(this.positions,3)),e.setAttribute("color",new Le(this.colors,3)),e.setDrawRange(0,0);const n=new qs({size:.26,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});this.points=new No(e,n),this.points.frustumCulled=!1,t.add(this.points)}emitCrashBurst(t){for(let e=0;e<28;e++){this.particles.length>=this.maxParticles&&this.particles.shift();const n=Math.random()*Math.PI*2,i=2.5+Math.random()*6.5;this.particles.push({pos:t.clone().add(new y(0,.1,0)),vel:new y(Math.cos(n)*i,2+Math.random()*5.2,Math.sin(n)*i),age:0,maxAge:.4+Math.random()*.45,color:new Lt(Math.random()>.35?16756276:16733474),gravity:11.5})}for(let e=0;e<12;e++)this.particles.length>=this.maxParticles&&this.particles.shift(),this.particles.push({pos:t.clone().add(new y((Math.random()-.5)*.3,.12,(Math.random()-.5)*.3)),vel:new y((Math.random()-.5)*1.6,.9+Math.random()*1.4,(Math.random()-.5)*1.6),age:0,maxAge:.9+Math.random()*.7,color:new Lt(9741240),gravity:-.4})}clear(){this.particles.length=0,this.points.geometry.setDrawRange(0,0)}update(t,e){const n=(e.motorRpms[0]+e.motorRpms[1]+e.motorRpms[2]+e.motorRpms[3])*.25;if(!e.crashed&&e.position.y<2.4&&n>.22){const a=1-e.position.y/2.4,l=(14+n*42)*a;for(this.dustAccumulator+=l*t;this.dustAccumulator>=1;){this.dustAccumulator-=1,this.particles.length>=this.maxParticles&&this.particles.shift();const c=Math.random()*Math.PI*2,d=.25+Math.random()*.45,h=(1.6+n*4.2)*(.6+a*.6);this.particles.push({pos:new y(e.position.x+Math.cos(c)*d,Math.max(.06,e.position.y*.12),e.position.z+Math.sin(c)*d),vel:new y(Math.cos(c)*h+e.windVector.x*.35,.25+Math.random()*.55,Math.sin(c)*h+e.windVector.z*.35),age:0,maxAge:.45+Math.random()*.35,color:new Lt(12760475),gravity:.8})}}let i=0;for(let a=0;a<this.particles.length;a++){const l=this.particles[a];if(l.age+=t,l.age>=l.maxAge)continue;l.vel.y-=l.gravity*t,l.vel.multiplyScalar(1-1.6*t),l.pos.addScaledVector(l.vel,t),l.pos.y<.04&&(l.pos.y=.04,l.vel.y=Math.abs(l.vel.y)*.35);const c=1-l.age/l.maxAge,d=i*3;this.positions[d]=l.pos.x,this.positions[d+1]=l.pos.y,this.positions[d+2]=l.pos.z,this.colors[d]=l.color.r*c,this.colors[d+1]=l.color.g*c,this.colors[d+2]=l.color.b*c,this.particles[i]=l,i+=1}this.particles.length=i;const s=this.points.geometry.getAttribute("position"),o=this.points.geometry.getAttribute("color");s.needsUpdate=!0,o.needsUpdate=!0,this.points.geometry.setDrawRange(0,i)}}const ol=[14753096,2450411,14251782,366185,8141549,561586,15357964,16007006],al=[1976635,3359061,4144966,2042167,4674921],ll=[15843965,14724201,13010498,9262372,16767916];class dg{constructor(t){C(this,"group",new Ee);C(this,"people",[]);t.add(this.group)}populateForScenario(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.people=[],t==="park"?(this.addPerson([new y(-14,0,8),new y(-14,0,-35),new y(-8,0,-35),new y(-8,0,8)],1.4,"walker"),this.addPerson([new y(16,0,10),new y(34,0,-8),new y(30,0,-32),new y(14,0,-24)],2.9,"jogger"),this.addPerson([new y(-34,0,-10),new y(-12,0,-48),new y(18,0,-48),new y(12,0,-14)],1.5,"walker"),this.addPerson([new y(38,0,-20),new y(38,0,-52)],2.7,"jogger"),this.addPerson([new y(-4.5,0,8.2)],0,"spectator"),this.addPerson([new y(4.2,0,8.5)],0,"spectator"),this.addPerson([new y(10.5,0,6)],0,"spectator")):t==="cinematic"?(this.addPerson([new y(-18,0,-28),new y(18,0,-28),new y(18,0,-64),new y(-18,0,-64)],1.5,"walker"),this.addPerson([new y(-42,0,-16),new y(-26,0,-42),new y(-10,0,-38),new y(-24,0,-14)],3,"jogger"),this.addPerson([new y(24,0,-14),new y(42,0,-34),new y(28,0,-54),new y(14,0,-34)],1.6,"walker"),this.addPerson([new y(-10,0,-76),new y(10,0,-76),new y(10,0,-110),new y(-10,0,-110)],2.8,"jogger"),this.addPerson([new y(-7.2,0,-44)],0,"spectator"),this.addPerson([new y(7.5,0,-46)],0,"spectator"),this.addPerson([new y(-4.8,0,8.2)],0,"spectator")):(this.addPerson([new y(-6.5,0,7.5)],0,"spectator"),this.addPerson([new y(-4.8,0,8.2)],0,"spectator"),this.addPerson([new y(6.8,0,7.8)],0,"spectator"),this.addPerson([new y(-36,0,-10),new y(-36,0,-58)],1.5,"walker"),this.addPerson([new y(56,0,-12),new y(56,0,-48)],2.7,"jogger"))}getPeopleMarkers(){return this.people.map(t=>({x:t.group.position.x,z:t.group.position.z,ducking:t.mood==="ducking"}))}addPerson(t,e,n){const i=this.people.length,s=new Ee;s.position.copy(t[0]);const o=new Rt({color:ol[i%ol.length],roughness:.78}),a=new Rt({color:al[i%al.length],roughness:.85}),l=new Rt({color:ll[i%ll.length],roughness:.7}),c=new Rt({color:1841431,roughness:.9}),d=new Vt(.14,.78,.16);d.translate(0,-.39,0);const h=new Q(d,a);h.position.set(-.11,.82,0),h.castShadow=!0;const u=new Q(d,a);u.position.set(.11,.82,0),u.castShadow=!0;const p=new Q(new Vt(.42,.56,.22),o);p.position.set(0,1.1,0),p.castShadow=!0;const g=new Vt(.12,.54,.12);g.translate(0,-.25,0);const v=new Q(g,o);v.position.set(-.28,1.34,0),v.castShadow=!0;const m=new Q(g,o);m.position.set(.28,1.34,0),m.castShadow=!0;const f=new Q(new sn(.145,12,12),l);f.position.set(0,1.54,0),f.castShadow=!0;const x=new Q(new sn(.152,12,8,0,Math.PI*2,0,Math.PI*.52),c);x.position.set(0,1.56,0);const S=new Go(.75,.95,24);S.rotateX(-Math.PI/2);const _=new Q(S,new he({color:2278750,transparent:!0,opacity:0,side:Ne,depthWrite:!1}));_.position.y=.05,s.add(h,u,p,v,m,f,x,_),this.group.add(s),this.people.push({group:s,torso:p,head:f,cap:x,leftLeg:h,rightLeg:u,leftArm:v,rightArm:m,reactionRing:_,waypoints:t,currentTargetIdx:t.length>1?1:0,speed:e,phase:Math.random()*Math.PI*2,role:n,mood:"normal",wavePhase:Math.random()*Math.PI*2})}update(t,e,n){let i=1/0,s=!1,o=!1,a=0;for(const l of this.people){const c=e.x-l.group.position.x,d=e.z-l.group.position.z,h=Math.hypot(c,d);h<i&&(i=h);const u=!n&&h<.65&&e.y<1.85,p=!n&&h<3.8&&e.y<5.2,g=!n&&h>=3.8&&h<=12.5&&e.y>=1.5&&e.y<=11;u&&(o=!0),p?(s=!0,l.mood="ducking"):g?(l.mood="waving",a+=1):l.mood="normal";const v=l.reactionRing.material;if(t>0)if(l.mood==="ducking"){const m=h||.01;l.group.position.x-=c/m*2.4*t,l.group.position.z-=d/m*2.4*t,l.group.position.y=J.lerp(l.group.position.y,-.28,Math.min(1,t*10));const f=Math.atan2(c,d);l.group.rotation.y+=Math.atan2(Math.sin(f-l.group.rotation.y),Math.cos(f-l.group.rotation.y))*Math.min(1,t*8),l.leftArm.rotation.x=J.lerp(l.leftArm.rotation.x,-2.55,Math.min(1,t*12)),l.rightArm.rotation.x=J.lerp(l.rightArm.rotation.x,-2.55,Math.min(1,t*12)),l.leftArm.rotation.z=J.lerp(l.leftArm.rotation.z,-.45,Math.min(1,t*12)),l.rightArm.rotation.z=J.lerp(l.rightArm.rotation.z,.45,Math.min(1,t*12)),l.leftLeg.rotation.x=J.lerp(l.leftLeg.rotation.x,.35,Math.min(1,t*10)),l.rightLeg.rotation.x=J.lerp(l.rightLeg.rotation.x,-.35,Math.min(1,t*10)),v.color.setHex(15680580),v.opacity=.7,l.reactionRing.scale.setScalar(1.35)}else if(l.mood==="waving"){l.group.position.y=J.lerp(l.group.position.y,0,Math.min(1,t*8));const m=Math.atan2(c,d),f=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=f*Math.min(1,t*6),l.wavePhase+=t*9.5,l.rightArm.rotation.x=J.lerp(l.rightArm.rotation.x,-2.75,Math.min(1,t*10)),l.rightArm.rotation.z=.25+Math.sin(l.wavePhase)*.42,l.leftArm.rotation.x=J.lerp(l.leftArm.rotation.x,0,Math.min(1,t*8)),l.leftArm.rotation.z=J.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.leftLeg.rotation.x=J.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*8)),l.rightLeg.rotation.x=J.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*8)),v.color.setHex(2278750),v.opacity=.45,l.reactionRing.scale.setScalar(1)}else if(v.opacity=J.lerp(v.opacity,0,Math.min(1,t*6)),l.leftArm.rotation.z=J.lerp(l.leftArm.rotation.z,0,Math.min(1,t*8)),l.rightArm.rotation.z=J.lerp(l.rightArm.rotation.z,0,Math.min(1,t*8)),l.role!=="spectator"&&l.waypoints.length>1){const m=l.waypoints[l.currentTargetIdx],f=m.x-l.group.position.x,x=m.z-l.group.position.z,S=Math.hypot(f,x);if(S<.45)l.currentTargetIdx=(l.currentTargetIdx+1)%l.waypoints.length;else{const A=Math.min(S,l.speed*t);l.group.position.x+=f/S*A,l.group.position.z+=x/S*A;const L=Math.atan2(f,x),w=Math.atan2(Math.sin(L-l.group.rotation.y),Math.cos(L-l.group.rotation.y));l.group.rotation.y+=w*Math.min(1,t*7)}const _=l.role==="jogger"?10.5:5.6,P=l.role==="jogger"?.68:.42;l.phase+=_*t;const E=Math.sin(l.phase)*P;l.leftLeg.rotation.x=E,l.rightLeg.rotation.x=-E,l.leftArm.rotation.x=-E*.9,l.rightArm.rotation.x=E*.9,l.group.position.y=Math.abs(Math.cos(l.phase))*(l.role==="jogger"?.08:.025)}else{l.group.position.y=J.lerp(l.group.position.y,0,Math.min(1,t*8)),l.leftArm.rotation.x=J.lerp(l.leftArm.rotation.x,0,Math.min(1,t*6)),l.rightArm.rotation.x=J.lerp(l.rightArm.rotation.x,0,Math.min(1,t*6)),l.leftLeg.rotation.x=J.lerp(l.leftLeg.rotation.x,0,Math.min(1,t*6)),l.rightLeg.rotation.x=J.lerp(l.rightLeg.rotation.x,0,Math.min(1,t*6));const m=Math.atan2(c,d),f=Math.atan2(Math.sin(m-l.group.rotation.y),Math.cos(m-l.group.rotation.y));l.group.rotation.y+=f*Math.min(1,t*3.5)}}return{tooClose:s,hitPerson:o,wavingCount:a,nearestDistanceM:i}}}function ug(){return{grassMap:pg(),grassBump:fg(),asphaltMap:mg(),concreteMap:gg(),buildingGlassMap:vg(),buildingGlassRoughness:xg(),helipadMap:yg(),waterNormalMap:_g(),carbonMap:Sg()}}function pg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#476e3a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){const s=Math.random()*512,o=Math.random()*512,a=3+Math.random()*20,l=Math.random();l<.35?e.fillStyle="rgba(54, 88, 42, 0.24)":l<.72?e.fillStyle="rgba(84, 122, 58, 0.2)":l<.92?e.fillStyle="rgba(110, 134, 66, 0.16)":e.fillStyle="rgba(92, 78, 52, 0.14)",e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.fill()}e.lineWidth=1;for(let i=0;i<4500;i++){const s=Math.random()*512,o=Math.random()*512;e.strokeStyle=Math.random()>.5?"rgba(130, 165, 82, 0.22)":"rgba(38, 62, 28, 0.22)",e.beginPath(),e.moveTo(s,o),e.lineTo(s+(Math.random()-.5)*4,o+3+Math.random()*5),e.stroke()}const n=new Ye(t);return n.wrapS=ve,n.wrapT=ve,n.repeat.set(95,95),n.anisotropy=8,n.colorSpace=_e,n}function fg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let s=0;s<n.data.length;s+=4){const o=90+Math.floor(Math.random()*85);n.data[s]=o,n.data[s+1]=o,n.data[s+2]=o,n.data[s+3]=255}e.putImageData(n,0,0);const i=new Ye(t);return i.wrapS=ve,i.wrapT=ve,i.repeat.set(95,95),i}function mg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#2d323b",e.fillRect(0,0,256,256);for(let i=0;i<4e3;i++){const s=Math.random()*256,o=Math.random()*256,a=35+Math.floor(Math.random()*35);e.fillStyle=`rgb(${a},${a+2},${a+6})`,e.fillRect(s,o,2,2)}e.strokeStyle="rgba(18, 22, 28, 0.55)",e.lineWidth=2,e.strokeRect(1,1,254,254);const n=new Ye(t);return n.wrapS=ve,n.wrapT=ve,n.repeat.set(3,4),n.colorSpace=_e,n}function gg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#8b8f94",e.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const s=Math.random()*256,o=Math.random()*256,a=2+Math.random()*8,l=115+Math.floor(Math.random()*48);e.fillStyle=`rgba(${l},${l},${l-3},0.22)`,e.fillRect(s,o,a,a)}e.strokeStyle="rgba(55, 58, 64, 0.38)",e.lineWidth=2;for(let i=0;i<256;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const n=new Ye(t);return n.wrapS=ve,n.wrapT=ve,n.repeat.set(2,2),n.colorSpace=_e,n}function vg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,512,512);const n=8,i=12,s=6,o=6,a=512/n,l=512/i;for(let d=0;d<i;d++)for(let h=0;h<n;h++){const u=Math.random()<.24,p=e.createLinearGradient(h*a,d*l,h*a,(d+1)*l);if(u)p.addColorStop(0,"#f8deb0"),p.addColorStop(1,"#c99c62");else{const g=44+Math.floor(Math.random()*24);p.addColorStop(0,`rgb(${g+22}, ${g+42}, ${g+62})`),p.addColorStop(1,`rgb(${g}, ${g+16}, ${g+32})`)}e.fillStyle=p,e.fillRect(h*a+s*.5,d*l+o*.5,a-s,l-o)}const c=new Ye(t);return c.wrapS=ve,c.wrapT=ve,c.repeat.set(1.5,2),c.anisotropy=8,c.colorSpace=_e,c}function xg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#d0d0d0",e.fillRect(0,0,256,256);const n=8,i=12,s=256/n,o=256/i;e.fillStyle="#222222";for(let l=0;l<i;l++)for(let c=0;c<n;c++)e.fillRect(c*s+3,l*o+3,s-6,o-6);const a=new Ye(t);return a.wrapS=ve,a.wrapT=ve,a.repeat.set(1.5,2),a}function yg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#262c35",e.fillRect(0,0,512,512);for(let o=0;o<3500;o++){const a=32+Math.floor(Math.random()*28);e.fillStyle=`rgb(${a},${a+3},${a+7})`,e.fillRect(Math.random()*512,Math.random()*512,2,2)}const n=512/2,i=512/2;e.strokeStyle="#f59e0b",e.lineWidth=22,e.beginPath(),e.arc(n,i,224,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(248, 250, 252, 0.72)",e.lineWidth=8,e.setLineDash([22,16]),e.beginPath(),e.arc(n,i,165,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle="#f8fafc",e.fillRect(n-68,i-84,28,168),e.fillRect(n+40,i-84,28,168),e.fillRect(n-68,i-15,136,30);const s=new Ye(t);return s.anisotropy=8,s.colorSpace=_e,s}function _g(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let s=0;s<256;s++)for(let o=0;o<256;o++){const a=o/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.cos(a*3+l*2)*.35+Math.cos(a*7-l*5)*.2+Math.sin(a*11+l*9)*.1,d=Math.sin(a*2-l*4)*.35+Math.cos(a*6+l*8)*.2+Math.sin(a*9-l*12)*.1,h=(s*256+o)*4;n.data[h]=Math.floor((c*.5+.5)*255),n.data[h+1]=Math.floor((d*.5+.5)*255),n.data[h+2]=235,n.data[h+3]=255}e.putImageData(n,0,0);const i=new Ye(t);return i.wrapS=ve,i.wrapT=ve,i.repeat.set(28,28),i}function Sg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.fillStyle="#1b1f26",e.fillRect(0,0,64,64);for(let i=0;i<64;i+=8)for(let s=0;s<64;s+=8){const o=(s+i)/8%2===0;e.fillStyle=o?"#262c36":"#161a20",e.fillRect(s,i,7,7)}const n=new Ye(t);return n.wrapS=ve,n.wrapT=ve,n.repeat.set(4,4),n.colorSpace=_e,n}class Mg{constructor(t,e="golden",n="partly_cloudy"){C(this,"scene");C(this,"textures");C(this,"scenarioGroup",new Ee);C(this,"gateVisuals",[]);C(this,"windSocks",[]);C(this,"clouds",[]);C(this,"lighthouseBeam",null);C(this,"waterMesh",null);C(this,"waterfallTex",null);C(this,"nightStars",null);C(this,"forceNight",!1);C(this,"sunLight");C(this,"hemiLight");C(this,"skyMesh");C(this,"sunDisc");C(this,"groundMat");C(this,"currentTimeOfDay","golden");C(this,"currentWeather","partly_cloudy");this.scene=t,this.textures=ug(),this.setupLightingAndSky(),this.setupBaseTerrain(),this.setupClouds(),this.setupStarfield(),this.currentWeather=n,this.setTimeOfDay(e,n),this.scene.add(this.scenarioGroup)}setupStarfield(){const e=new Float32Array(1260);for(let s=0;s<420;s++){const o=Math.random()*Math.PI*2,a=Math.random()*Math.PI*.44,l=560;e[s*3]=l*Math.sin(a)*Math.cos(o),e[s*3+1]=l*Math.cos(a),e[s*3+2]=l*Math.sin(a)*Math.sin(o)}const n=new pe;n.setAttribute("position",new Le(e,3));const i=new qs({color:14871807,size:2.2,transparent:!0,opacity:.85,fog:!1});this.nightStars=new No(n,i),this.nightStars.visible=!1,this.scene.add(this.nightStars)}getTextures(){return this.textures}setupLightingAndSky(){const t=new sn(680,32,20),e=new he({side:Pe,depthWrite:!1,fog:!1});this.skyMesh=new Q(t,e),this.scene.add(this.skyMesh),this.sunDisc=new Q(new Ys(22,32),new he({color:16774097,fog:!1})),this.scene.add(this.sunDisc),this.hemiLight=new td(14676735,3887668,.85),this.scene.add(this.hemiLight),this.sunLight=new sd(16771010,2.2),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=450;const n=145;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight)}setTimeOfDay(t,e=this.currentWeather){this.currentTimeOfDay=t,this.currentWeather=e;const n=document.createElement("canvas");n.width=4,n.height=256;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,256);this.nightStars&&(this.nightStars.visible=this.forceNight),this.forceNight?(s.addColorStop(0,"#040814"),s.addColorStop(.35,"#0b1530"),s.addColorStop(.55,"#19264a"),s.addColorStop(1,"#080c16"),this.scene.background=new Lt(594212),this.scene.fog=new on(857904,.0028),this.sunLight.position.set(-120,140,-80),this.sunLight.color.setHex(8959231),this.sunLight.intensity=.72,this.hemiLight.color.setHex(3822218),this.hemiLight.groundColor.setHex(1251622),this.hemiLight.intensity=.62,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(14477567)):e==="snow"?(s.addColorStop(0,"#6c85a3"),s.addColorStop(.38,"#a6bdd4"),s.addColorStop(.58,"#dce7f2"),s.addColorStop(1,"#c8d6e3"),this.scene.background=new Lt(13360104),this.scene.fog=new on(14083312,.0042),this.sunLight.position.set(110,120,60),this.sunLight.color.setHex(15923199),this.sunLight.intensity=1.95,this.hemiLight.color.setHex(15266559),this.hemiLight.groundColor.setHex(13359334),this.hemiLight.intensity=1.15,this.sunDisc.visible=!1):e==="rain"?(s.addColorStop(0,"#1e2736"),s.addColorStop(.35,"#3b4859"),s.addColorStop(.55,"#647282"),s.addColorStop(1,"#2e3836"),this.scene.background=new Lt(5530226),this.scene.fog=new on(6056570,.0052),this.sunLight.position.set(80,110,40),this.sunLight.color.setHex(12110040),this.sunLight.intensity=.85,this.hemiLight.color.setHex(8952234),this.hemiLight.groundColor.setHex(2634284),this.hemiLight.intensity=.75,this.sunDisc.visible=!1):e==="overcast"?(s.addColorStop(0,"#5a6b7d"),s.addColorStop(.38,"#8fa0b0"),s.addColorStop(.56,"#c3ced6"),s.addColorStop(1,"#556159"),this.scene.background=new Lt(11122626),this.scene.fog=new on(12109006,.0042),this.sunLight.position.set(100,140,60),this.sunLight.color.setHex(14870768),this.sunLight.intensity=1.15,this.hemiLight.color.setHex(13358561),this.hemiLight.groundColor.setHex(4214848),this.hemiLight.intensity=.95,this.sunDisc.visible=!1):e==="bright_sun"?(s.addColorStop(0,"#1261c4"),s.addColorStop(.35,"#59a6f0"),s.addColorStop(.52,"#d9f0ff"),s.addColorStop(.62,"#f5fbff"),s.addColorStop(1,"#728d6b"),this.scene.background=new Lt(12378874),this.scene.fog=new on(14216956,.0014),this.sunLight.position.set(110,185,55),this.sunLight.color.setHex(16777215),this.sunLight.intensity=3.1,this.hemiLight.color.setHex(15792383),this.hemiLight.groundColor.setHex(5403977),this.hemiLight.intensity=1.15,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)):t==="golden"?(s.addColorStop(0,"#193b6b"),s.addColorStop(.32,"#4178ad"),s.addColorStop(.49,"#d8a57a"),s.addColorStop(.56,"#f6c88e"),s.addColorStop(.64,"#b88f76"),s.addColorStop(1,"#4d5c48"),this.scene.background=new Lt(14395776),this.scene.fog=new on(14201488,.0021),this.sunLight.position.set(170,68,-110),this.sunLight.color.setHex(16765590),this.sunLight.intensity=2.45,this.hemiLight.color.setHex(16770500),this.hemiLight.groundColor.setHex(3820085),this.hemiLight.intensity=.85,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16773580)):t==="sunset"?(s.addColorStop(0,"#131d3b"),s.addColorStop(.28,"#3b3766"),s.addColorStop(.46,"#a94f63"),s.addColorStop(.54,"#f08754"),s.addColorStop(.62,"#69414f"),s.addColorStop(1,"#272c2e"),this.scene.background=new Lt(12084830),this.scene.fog=new on(10773086,.0024),this.sunLight.position.set(190,34,-135),this.sunLight.color.setHex(16748115),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14059913),this.hemiLight.groundColor.setHex(2631990),this.hemiLight.intensity=.72,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16757882)):(s.addColorStop(0,"#1754a8"),s.addColorStop(.35,"#4c94de"),s.addColorStop(.51,"#b0dcf7"),s.addColorStop(.6,"#dceff9"),s.addColorStop(1,"#627d5f"),this.scene.background=new Lt(9882601),this.scene.fog=new on(11195886,.0018),this.sunLight.position.set(115,165,75),this.sunLight.color.setHex(16775661),this.sunLight.intensity=2.1,this.hemiLight.color.setHex(14873599),this.hemiLight.groundColor.setHex(4548160),this.hemiLight.intensity=.92,this.sunDisc.visible=!0,this.sunDisc.material.color.setHex(16777215)),this.groundMat&&(this.forceNight?(this.groundMat.map=this.textures.asphaltMap,this.groundMat.color.setHex(3883602),this.groundMat.roughness=.85):e==="snow"?(this.groundMat.map=null,this.groundMat.color.setHex(15003125),this.groundMat.roughness=.78):(this.groundMat.map=this.textures.grassMap,this.groundMat.color.setHex(16777215),this.groundMat.roughness=.93),this.groundMat.needsUpdate=!0);for(const c of this.clouds)for(const d of c.group.children)d.material.color.setHex(this.forceNight?1977157:e==="rain"?6056056:e==="overcast"?11845321:e==="snow"?15660540:16777215);i.fillStyle=s,i.fillRect(0,0,4,256);const o=new Ye(n);o.colorSpace=_e;const a=this.skyMesh.material;a.map&&a.map.dispose(),a.map=o,a.needsUpdate=!0;const l=this.sunLight.position.clone().normalize();this.sunDisc.position.copy(l.multiplyScalar(580)),this.sunDisc.lookAt(0,0,0)}setupBaseTerrain(){const t=new Jn(1200,1200);t.rotateX(-Math.PI/2),this.groundMat=new Rt({map:this.textures.grassMap,bumpMap:this.textures.grassBump,bumpScale:.14,roughness:.93,metalness:0});const e=new Q(t,this.groundMat);e.receiveShadow=!0,this.scene.add(e);const n=new Rt({color:4546380,roughness:.95,flatShading:!0}),i=new Rt({color:5727851,roughness:.92,flatShading:!0}),s=new Rt({color:15134709,roughness:.8,flatShading:!0}),o=42;for(let a=0;a<o;a++){const l=a/o*Math.PI*2,c=330+a%4*42,d=48+a*37%82,h=44+a*23%38,u=new Q(new Rn(h,d,7),a%3===0?n:i);if(u.position.set(Math.cos(l)*c,d*.44,Math.sin(l)*c),u.rotation.y=a*.9,this.scene.add(u),d>86){const p=new Q(new Rn(h*.34,d*.34,7),s);p.position.set(Math.cos(l)*c,d*.78,Math.sin(l)*c),p.rotation.y=a*.9,this.scene.add(p)}}}setupClouds(){const t=new Rt({color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.84});for(let e=0;e<22;e++){const n=new Ee,i=4+e%4;for(let s=0;s<i;s++){const o=10+(e*7+s*11)%14,a=new Q(new Vs(o,1),t);a.position.set((s-i*.5)*11,s*5%4-2,s*13%10-5),a.scale.set(1.35,.55,1),n.add(a)}n.position.set(e*97%620-310,92+e*29%58,e*131%620-310),this.scene.add(n),this.clouds.push({group:n,speed:1.2+e%5*.45})}}buildScenario(t){for(;this.scenarioGroup.children.length>0;)this.scenarioGroup.remove(this.scenarioGroup.children[0]);this.gateVisuals.length=0,this.windSocks.length=0,this.lighthouseBeam=null,this.waterMesh=null,this.waterfallTex=null,this.forceNight=t==="night_city",this.setTimeOfDay(this.currentTimeOfDay,this.currentWeather);const e=[],n=[],i=[],s=new y(0,.08,0),o=new Q(new Vt(11,.04,15),new Rt({map:this.textures.asphaltMap,roughness:.88}));return o.position.set(0,.02,-1),o.receiveShadow=!0,this.scenarioGroup.add(o),this.addLandingPad({id:"home",name:"Home Launch Pad",position:new y(0,.08,0),radius:2.2,difficulty:"Easy"},.08,i,e),t!=="bando"&&this.addWindSock(new y(6.5,0,-4.5),e),t==="park"?this.buildParkScenario(e,n,i):t==="racing"?this.buildRacingScenario(e,n,i):t==="technical"?this.buildTechnicalScenario(e,n,i):t==="bando"?this.buildBandoWarehouseScenario(e,n,i):t==="mountain"?this.buildMountainWaterfallScenario(e,n,i):t==="night_city"?this.buildNightCityScenario(e,n,i):this.buildCinematicScenario(e,n,i),{scenario:t,homePosition:s,obstacles:e,gates:n,pads:i}}addCustomGate(t,e,n,i,s,o){this.addRaceGate(t,e,n,i?7.2:6.4,i?7.2:5.2,s,o,i?Math.PI/2:0,0,i?"CUSTOM RING":"CUSTOM GATE")}addCustomPad(t,e,n,i,s){this.addLandingPad({id:t,name:e,position:n.clone(),radius:2.1,difficulty:"Medium"},.12,i,s)}addWaterPlane(t,e,n){const i=new Jn(e,n);i.rotateX(-Math.PI/2);const s=new Rt({color:this.currentTimeOfDay==="sunset"?2507870:1989752,normalMap:this.textures.waterNormalMap,normalScale:new pt(.42,.42),roughness:.14,metalness:.55,transparent:!0,opacity:.92}),o=new Q(i,s);o.position.copy(t),o.receiveShadow=!0,this.scenarioGroup.add(o),this.waterMesh=o}buildParkScenario(t,e,n){this.addWaterPlane(new y(66,.03,-24),56,84),this.addLandingPad({id:"east-pad",name:"East Lawn Pad",position:new y(24,.1,-18),radius:2,difficulty:"Easy"},.1,n,t),this.addArchitecturalBuilding(new y(-24,2.75,-24),new y(7,5.5,7),"concrete","Training Deck",t),this.addLandingPad({id:"deck-pad",name:"Elevated Deck Pad (5.5m)",position:new y(-24,5.58,-24),radius:1.9,difficulty:"Medium"},.08,n,t),this.addArchitecturalBuilding(new y(0,7,-56),new y(9,14,9),"glass","Observation Tower",t),this.addLandingPad({id:"tower-pad",name:"Tower Rooftop Pad (14m)",position:new y(0,14.08,-56),radius:2.1,difficulty:"Medium"},.08,n,t),this.addCylinderStructure(new y(34,0,-48),1.6,9,9741240,"Precision Pillar",t,!0),this.addLandingPad({id:"pillar-pad",name:"Precision Pillar (9m)",position:new y(34,9.08,-48),radius:1.35,difficulty:"Hard"},.08,n,t),[{pos:[0,4.2,-22],rotY:0},{pos:[20,5.5,-36],rotY:-.6},{pos:[16,6.5,-62],rotY:-1.7},{pos:[-18,6,-64],rotY:-2.9},{pos:[-20,4.5,-40],rotY:2.8}].forEach((o,a)=>{this.addRaceGate(a,new y(...o.pos),o.rotY,7.2,5.8,e,t)}),this.addSlalomPylons([new y(-12,0,-12),new y(-12,0,-28),new y(14,0,-10)],t),this.addWindSock(new y(-19,5.5,-20.5),t),this.addBoulders([[18,-8,1.4],[-16,-42,1.8],[26,-64,2.2],[-35,-14,1.6]]);const s=[[-45,0,-12],[-52,0,-34],[-42,0,-58],[-32,0,-82],[42,0,-16],[38,0,-68],[26,0,-86],[-15,0,26],[18,0,28],[-38,0,18],[40,0,16],[-65,0,-48],[4,0,-96],[-24,0,-98]];for(const[o,a,l]of s)this.addRealisticTree(new y(o,a,l),1+Math.abs(o*7+l)%5*.14,t)}buildRacingScenario(t,e,n){[{pos:[0,3.8,-24],rotY:0},{pos:[0,5,-56],rotY:.12},{pos:[18,7.5,-86],rotY:-.65},{pos:[52,10.5,-96],rotY:-1.45},{pos:[82,7,-76],rotY:-2.4},{pos:[74,4.2,-38],rotY:-3},{pos:[48,12,-18],rotY:2.35,w:7.4,h:6.2},{pos:[30,4,14],rotY:2},{pos:[-16,5.2,24],rotY:1.15},{pos:[-26,4.2,-6],rotY:.45}].forEach((s,o)=>{this.addRaceGate(o,new y(...s.pos),s.rotY,s.w??6.8,s.h??5.6,e,t)}),this.addSlalomPylons([new y(10,0,-40),new y(-10,0,-40),new y(38,0,-65),new y(56,0,-56),new y(12,0,8)],t),this.addLandingPad({id:"pit-pad",name:"Pit Stop Pad",position:new y(-11,.08,-10),radius:1.9,difficulty:"Easy"},.08,n,t);for(let s=0;s<24;s++){const o=s/24*Math.PI*2,a=118+s%3*16,l=25+Math.cos(o)*a,c=-35+Math.sin(o)*a;this.addRealisticTree(new y(l,0,c),1.15,t)}}buildTechnicalScenario(t,e,n){this.addBridgeArch(new y(0,0,-42),0,t),this.addArchitecturalBuilding(new y(0,8,-58),new y(6.5,16,6.5),"concrete","Chicane Center Pillar",t),this.addArchitecturalBuilding(new y(-4,9.5,-75),new y(6.5,19,6.5),"concrete","Chicane West Pillar",t),this.addArchitecturalBuilding(new y(6,11,-92),new y(6.5,22,6.5),"concrete","Chicane East Pillar",t),this.addArchitecturalBuilding(new y(8,13,-124),new y(14,26,12),"glass","North Skybridge Tower",t),this.addLandingPad({id:"tech-roof-pad",name:"Skybridge Rooftop Pad (26m)",position:new y(8,26.08,-124),radius:2.2,difficulty:"Hard"},.08,n,t),this.addArchitecturalBuilding(new y(15,14,-86),new y(9,28,14),"glass","Canyon West Wall",t),this.addArchitecturalBuilding(new y(41,14,-86),new y(9,28,14),"glass","Canyon East Wall",t),this.addCylinderStructure(new y(32,0,-56),4.5,24,4674921,"Corkscrew Tower",t,!0),this.addLandingPad({id:"corkscrew-pad",name:"Corkscrew Tower Top (24m)",position:new y(32,24.08,-56),radius:2.1,difficulty:"Hard"},.08,n,t),this.addSlalomPylons([new y(-22,0,-58),new y(22,0,-74),new y(-22,0,-92),new y(-24,0,-24),new y(-6,0,-18)],t);const i=[{pos:[0,3.8,-20],rotY:0,w:6.4,h:5.2,tag:"LAUNCH"},{pos:[0,3.8,-42],rotY:0,w:6.8,h:5.2,tag:"LOW TUNNEL"},{pos:[-14,5.5,-58],rotY:.35,rollZ:-.18,w:6.2,h:5.2,tag:"SIDEWAYS LEFT"},{pos:[14,7.5,-74],rotY:-.35,rollZ:.18,w:6.2,h:5.2,tag:"SIDEWAYS RIGHT"},{pos:[-12,10.5,-92],rotY:.25,rollZ:-.15,w:6.2,h:5.2,tag:"WEAVE LEFT"},{pos:[-12,16.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB UP ↑"},{pos:[-12,27.5,-108],rotY:0,pitchX:Math.PI/2,w:7.4,h:7.4,tag:"CLIMB TOP ↑"},{pos:[8,30,-108],rotY:-Math.PI/2,w:6.8,h:5.4,tag:"HIGH CREST →"},{pos:[28,25.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"DIVE DOWN ↓"},{pos:[28,13.5,-108],rotY:0,pitchX:-Math.PI/2,w:7.6,h:7.6,tag:"PULL OUT ↓"},{pos:[28,4.8,-86],rotY:Math.PI,w:6.8,h:5.4,tag:"CANYON LOW"},{pos:[45,9.5,-60],rotY:Math.PI-.5,rollZ:.2,w:6.4,h:5.4,tag:"SPIRAL UP"},{pos:[34,17,-40],rotY:Math.PI/2+.3,rollZ:.18,w:6.4,h:5.4,tag:"CORKSCREW"},{pos:[12,16.5,-24],rotY:Math.PI/2,w:7,h:5.4,tag:"SPLIT-S TOP"},{pos:[12,4.5,-24],rotY:-Math.PI/2,w:7,h:5.4,tag:"SPLIT-S UNDER"},{pos:[-14,4.4,-18],rotY:.75,rollZ:-.22,w:6.4,h:5.2,tag:"FINAL BANK"}];i.forEach((c,d)=>{this.addRaceGate(d,new y(...c.pos),c.rotY,c.w??6.5,c.h??5.4,e,t,c.pitchX??0,c.rollZ??0,c.tag)});const s=i.map(c=>new y(...c.pos)),o=new zo(s,!0,"catmullrom",.35),a=new js(o,200,.14,6,!0),l=new he({color:3718648,transparent:!0,opacity:.24});this.scenarioGroup.add(new Q(a,l)),this.addWaterPlane(new y(12,.03,-200),320,110);for(let c=0;c<20;c++){const d=c/20*Math.PI*2,h=115+c%3*18;this.addRealisticTree(new y(12+Math.cos(d)*h,0,-65+Math.sin(d)*h),1.2,t)}}buildBandoWarehouseScenario(t,e,n){const i=new Q(new Vt(86,.1,116),new Rt({map:this.textures.concreteMap,color:7041664,roughness:.9}));i.position.set(0,.03,-46),i.receiveShadow=!0,this.scenarioGroup.add(i);const s=18;this.addArchitecturalBuilding(new y(-42,s*.5,-46),new y(2,s,114),"concrete","Warehouse West Wall",t),this.addArchitecturalBuilding(new y(42,s*.5,-46),new y(2,s,114),"concrete","Warehouse East Wall",t),this.addArchitecturalBuilding(new y(0,s*.5,-103),new y(84,s,2),"concrete","Warehouse North Wall",t);const o=new Rt({color:3359061,metalness:.65,roughness:.4});for(let c=-10;c>=-96;c-=14){const d=new Q(new Vt(82,.85,.85),o);d.position.set(0,s-.5,c),d.castShadow=!0,this.scenarioGroup.add(d),t.push({type:"box",min:new y(-41,s-1,c-.45),max:new y(41,s,c+.45),label:"Roof Steel Truss"})}for(const c of[-18,18])for(const d of[-24,-52,-80])this.addArchitecturalBuilding(new y(c,s*.5,d),new y(2.4,s,2.4),"concrete","Bando Column",t);const a=[{pos:[-28,2.1,-34],size:[4.2,4.2,11],color:12730636,pad:!0},{pos:[28,2.1,-38],size:[4.2,4.2,11],color:1920728,pad:!0},{pos:[0,2.1,-56],size:[11,4.2,4.2],color:1013358},{pos:[0,6.3,-56],size:[11,4.2,4.2],color:12131356,pad:!0},{pos:[-26,2.1,-74],size:[4.2,4.2,12],color:10576391},{pos:[26,2.1,-74],size:[4.2,4.2,12],color:3621201}];for(const c of a){const d=new Q(new Vt(...c.size),new Rt({color:c.color,roughness:.65,metalness:.25}));if(d.position.set(...c.pos),d.castShadow=!0,d.receiveShadow=!0,this.scenarioGroup.add(d),t.push({type:"box",min:new y(c.pos[0]-c.size[0]/2,c.pos[1]-c.size[1]/2,c.pos[2]-c.size[2]/2),max:new y(c.pos[0]+c.size[0]/2,c.pos[1]+c.size[1]/2,c.pos[2]+c.size[2]/2),label:"Shipping Container"}),c.pad){const h=c.pos[1]+c.size[1]*.5;this.addLandingPad({id:`container-${c.pos[0]}-${c.pos[2]}`,name:`Container Roof Pad (${h.toFixed(1)}m)`,position:new y(c.pos[0],h+.08,c.pos[2]),radius:1.75,difficulty:h>6?"Hard":"Medium"},.08,n,t)}}this.addArchitecturalBuilding(new y(0,7.2,-88),new y(34,1.2,8),"concrete","Mezzanine Deck",t),[{pos:[0,3.6,-24],rotY:0,w:6.2,h:4.8,tag:"BAY ENTRY"},{pos:[-10,4.4,-40],rotY:.35,w:5.8,h:4.8,tag:"PILLAR GAP"},{pos:[0,12,-56],rotY:0,w:6.4,h:4.8,tag:"OVER STACK ↑"},{pos:[12,4.2,-74],rotY:-.4,w:5.8,h:4.8,tag:"DIVE GAP ↓"},{pos:[0,3.6,-88],rotY:Math.PI/2,w:6.2,h:4.6,tag:"UNDER MEZZANINE"},{pos:[-28,9.5,-60],rotY:Math.PI,w:6,h:4.8,tag:"WEST AISLE"},{pos:[-28,7.2,-24],rotY:Math.PI-.3,w:6,h:4.8,tag:"CONTAINERS"},{pos:[26,7.2,-20],rotY:-2.5,w:6.2,h:4.8,tag:"HAIRPIN FINISH"}].forEach((c,d)=>{this.addRaceGate(d,new y(...c.pos),c.rotY,c.w??6,c.h??4.8,e,t,0,0,c.tag)})}buildMountainWaterfallScenario(t,e,n){this.addWaterPlane(new y(0,.04,-78),110,96);const i=new Rt({map:this.textures.concreteMap,color:6054504,roughness:.92,flatShading:!0}),s=[{pos:[-38,28,-118],size:[44,56,36],label:"West Alpine Cliff"},{pos:[38,32,-118],size:[44,64,36],label:"East Alpine Cliff"},{pos:[0,35,-126],size:[44,70,26],label:"Waterfall Cliff Wall"},{pos:[-54,16,-78],size:[26,32,46],label:"West Canyon Ridge"},{pos:[54,19,-78],size:[26,38,46],label:"East Canyon Ridge"}];for(const u of s){const p=new Q(new Vt(...u.size),i);p.position.set(...u.pos),p.castShadow=!0,p.receiveShadow=!0,this.scenarioGroup.add(p),t.push({type:"box",min:new y(u.pos[0]-u.size[0]/2,u.pos[1]-u.size[1]/2,u.pos[2]-u.size[2]/2),max:new y(u.pos[0]+u.size[0]/2,u.pos[1]+u.size[1]/2,u.pos[2]+u.size[2]/2),label:u.label})}const o=document.createElement("canvas");o.width=128,o.height=256;const a=o.getContext("2d"),l=a.createLinearGradient(0,0,128,0);l.addColorStop(0,"rgba(186,230,253,0.15)"),l.addColorStop(.25,"rgba(224,242,254,0.88)"),l.addColorStop(.5,"rgba(255,255,255,0.95)"),l.addColorStop(.75,"rgba(186,230,253,0.85)"),l.addColorStop(1,"rgba(186,230,253,0.15)"),a.fillStyle=l,a.fillRect(0,0,128,256);for(let u=0;u<160;u++)a.fillStyle="rgba(255,255,255,0.45)",a.fillRect(18+Math.random()*92,Math.random()*256,3,18+Math.random()*28);this.waterfallTex=new Ye(o),this.waterfallTex.wrapS=ve,this.waterfallTex.wrapT=ve,this.waterfallTex.repeat.set(1,3);const c=new Q(new Jn(14,70),new he({map:this.waterfallTex,transparent:!0,opacity:.9,side:Ne}));c.position.set(0,35,-112.5),this.scenarioGroup.add(c);const d=new Q(new me(11,14,1.2,24),new he({color:14742270,transparent:!0,opacity:.55}));d.position.set(0,.6,-110),this.scenarioGroup.add(d),this.addLandingPad({id:"cliff-summit-pad",name:"Waterfall Summit Pad (70m)",position:new y(0,70.08,-122),radius:2.5,difficulty:"Hard"},.08,n,t),this.addLandingPad({id:"west-ridge-pad",name:"West Ridge Overlook (32m)",position:new y(-48,32.08,-72),radius:2.2,difficulty:"Medium"},.08,n,t),[{pos:[0,8,-26],rotY:0,w:7.5,h:6,tag:"VALLEY LAUNCH"},{pos:[-26,22,-52],rotY:.5,w:7.5,h:6,tag:"CLIMB RIDGE ↑"},{pos:[-38,42,-82],rotY:.25,w:7.5,h:6,tag:"SURF WEST WALL"},{pos:[-24,64,-104],rotY:-.9,w:7.5,h:6,tag:"SUMMIT CREST"},{pos:[0,75,-112],rotY:-Math.PI/2,w:8,h:6.4,tag:"OVER WATERFALL"},{pos:[14,58,-104],rotY:0,pitchX:-Math.PI/2,w:8.4,h:8.4,tag:"CLIFF DIVE ↓"},{pos:[14,34,-104],rotY:0,pitchX:-Math.PI/2,w:8.4,h:8.4,tag:"WATERFALL DROP ↓"},{pos:[14,11,-92],rotY:Math.PI,w:7.8,h:6.2,tag:"LAKE PULLOUT"},{pos:[30,14,-56],rotY:Math.PI-.3,w:7.5,h:6,tag:"EAST CANYON"},{pos:[16,7,-22],rotY:Math.PI-.7,w:7.5,h:6,tag:"VALLEY RETURN"}].forEach((u,p)=>{this.addRaceGate(p,new y(...u.pos),u.rotY,u.w??7.5,u.h??6,e,t,u.pitchX??0,0,u.tag)});for(const[u,p]of[[-22,-16],[-32,-32],[22,-18],[34,-34],[-18,16],[20,18],[-44,-22],[44,-26]])this.addRealisticTree(new y(u,0,p),1.3,t)}buildNightCityScenario(t,e,n){const i=[{pos:[-26,18,-34],size:[16,36,16],name:"Cyan Plaza Tower",neon:3718648,pad:!0},{pos:[26,22,-34],size:[16,44,16],name:"Magenta Spire",neon:16007006,pad:!0},{pos:[-28,25,-72],size:[18,50,18],name:"Metro West Tower",neon:11032055},{pos:[28,20,-72],size:[18,40,18],name:"Amber Exchange",neon:16096779,pad:!0},{pos:[-24,15,-110],size:[16,30,16],name:"North-West Lofts",neon:2278750},{pos:[24,28,-110],size:[16,56,16],name:"Skyline Apex",neon:3718648},{pos:[0,30,-142],size:[26,60,16],name:"Downtown Centerpiece",neon:15485081}];for(const l of i){this.addArchitecturalBuilding(new y(...l.pos),new y(...l.size),"glass",l.name,t);const c=l.pos[1]+l.size[1]*.5;if(l.neon){const d=new he({color:l.neon}),h=new Q(new Vt(l.size[0]+.35,.7,l.size[2]+.35),d);h.position.set(l.pos[0],c-1.2,l.pos[2]),this.scenarioGroup.add(h);const u=new Q(new Vt(l.size[0]*.65,3.2,.35),d);u.position.set(l.pos[0],l.pos[1]*.75,l.pos[2]+l.size[2]*.5+.35),this.scenarioGroup.add(u)}l.pad&&this.addLandingPad({id:`night-${l.name}`,name:`${l.name} Helipad (${c.toFixed(0)}m)`,position:new y(l.pos[0],c+.08,l.pos[2]),radius:2.5,difficulty:"Hard"},.08,n,t)}const s=new Rt({color:1976635,metalness:.7,roughness:.3}),o=new he({color:16707722});for(let l=-12;l>=-124;l-=18){const c=new Q(new Vt(.4,.03,7),new he({color:16096779}));c.position.set(0,.04,l),this.scenarioGroup.add(c);for(const d of[-12,12]){const h=new Q(new me(.12,.16,7.5,8),s);h.position.set(d,3.75,l);const u=new Q(new sn(.32,10,10),o);u.position.set(d+(d>0?-.9:.9),7.5,l),this.scenarioGroup.add(h,u),t.push({type:"cylinder",center:new y(d,0,l),radius:.22,height:7.6,label:"Streetlamp"})}}[{pos:[0,6.5,-24],rotY:0,tag:"AVENUE LAUNCH"},{pos:[0,14,-52],rotY:0,tag:"MIDTOWN CLIMB"},{pos:[0,22,-88],rotY:0,tag:"NEON CANYON"},{pos:[0,32,-120],rotY:0,tag:"HIGH SKYLINE"},{pos:[32,36,-128],rotY:-Math.PI/2,tag:"APEX TURN"},{pos:[48,28,-92],rotY:Math.PI,tag:"EAST CORRIDOR"},{pos:[46,18,-52],rotY:Math.PI,tag:"SPIRE SWEEP"},{pos:[26,10,-14],rotY:Math.PI+.7,tag:"DOWNTOWN DROP"},{pos:[-16,12,-14],rotY:Math.PI-.8,tag:"CROSSOVER"},{pos:[-10,6,-4],rotY:.5,tag:"FINAL APPROACH"}].forEach((l,c)=>{this.addRaceGate(c,new y(...l.pos),l.rotY,7.2,5.8,e,t,0,0,l.tag)})}buildCinematicScenario(t,e,n){this.addWaterPlane(new y(0,.03,-210),420,140);const i=0,s=-48;this.addCylinderStructure(new y(i,0,s),5.4,2.2,8159109,"Lighthouse Plinth",t,!0),this.addCylinderStructure(new y(i,2.2,s),4.2,8,15857145,"Lighthouse Base",t,!0),this.addCylinderStructure(new y(i,10.2,s),3.5,9.8,13183530,"Lighthouse Mid",t,!0),this.addCylinderStructure(new y(i,20,s),2.9,9,15857145,"Lighthouse Upper",t,!0);const o=new Q(new me(3.6,3.2,.65,24),new Rt({color:1976635,roughness:.5,metalness:.5}));o.position.set(i,29.1,s),o.castShadow=!0,this.scenarioGroup.add(o);const a=new Q(new me(2.4,2.4,3.6,16),new Rt({color:16708551,emissive:16096779,emissiveIntensity:1.25,roughness:.15}));a.position.set(i,31.1,s),this.scenarioGroup.add(a);const l=new Ee;l.position.set(i,31.1,s);const c=new he({color:16771491,transparent:!0,opacity:.14,depthWrite:!1,side:Ne});for(const p of[-1,1]){const g=new Q(new Rn(6.5,42,16,1,!0),c);g.rotation.z=p*(Math.PI/2),g.position.x=p*21,l.add(g)}this.scenarioGroup.add(l),this.lighthouseBeam=l;const d=new Q(new Rn(3.2,3.6,16),new Rt({color:1976635,roughness:.45,metalness:.35}));d.position.set(i,34.6,s),d.castShadow=!0,this.scenarioGroup.add(d),this.addBridgeArch(new y(-34,0,-28),0,t),this.addBridgeArch(new y(34,0,-28),0,t);const h=[{pos:[-26,9,-76],size:[14,18,14],style:"glass",name:"West Glass Tower",hasPad:!0},{pos:[26,12,-76],size:[14,24,14],style:"glass",name:"East Skyscraper",hasPad:!0},{pos:[-22,6.5,-108],size:[12,13,12],style:"concrete",name:"North-West Loft"},{pos:[22,8,-108],size:[12,16,12],style:"glass",name:"North-East Studio"},{pos:[0,14,-132],size:[22,28,12],style:"glass",name:"Canyon Backdrop"}];for(const p of h)if(this.addArchitecturalBuilding(new y(...p.pos),new y(...p.size),p.style,p.name,t),p.hasPad){const g=p.pos[1]+p.size[1]*.5;this.addLandingPad({id:`roof-${p.name}`,name:`${p.name} Helipad (${g.toFixed(0)}m)`,position:new y(p.pos[0],g+.08,p.pos[2]),radius:2.3,difficulty:"Medium"},.08,n,t)}[{pos:[-34,4.5,-28],rotY:0},{pos:[-16,11,-56],rotY:-.4},{pos:[0,9,-92],rotY:0},{pos:[16,11,-56],rotY:-2.7},{pos:[34,4.5,-28],rotY:Math.PI}].forEach((p,g)=>{this.addRaceGate(g,new y(...p.pos),p.rotY,7.5,6,e,t)}),this.addBoulders([[-14,-42,1.5],[15,-45,1.9],[-48,-32,2.3],[48,-34,2]]);for(const[p,g]of[[-54,-18],[-58,-48],[-50,-82],[54,-18],[58,-48],[50,-82]])this.addRealisticTree(new y(p,0,g),1.25,t)}addArchitecturalBuilding(t,e,n,i,s){const o=n==="glass"?new Rt({map:this.textures.buildingGlassMap,roughnessMap:this.textures.buildingGlassRoughness,roughness:.45,metalness:.62}):new Rt({map:this.textures.concreteMap,roughness:.85,metalness:.08}),a=new Rt({map:this.textures.concreteMap,color:6583435,roughness:.9}),l=new Q(new Vt(e.x,e.y,e.z),[o,o,a,a,o,o]);l.position.copy(t),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l);const c=t.y+e.y*.5,d=new Rt({color:3359061,roughness:.7}),h=.4,u=.25,p=new Q(new Vt(e.x,h,u),d);p.position.set(t.x,c+h*.5,t.z-e.z*.5+u*.5);const g=p.clone();g.position.z=t.z+e.z*.5-u*.5;const v=new Q(new Vt(u,h,e.z),d);v.position.set(t.x+e.x*.5-u*.5,c+h*.5,t.z);const m=v.clone();m.position.x=t.x-e.x*.5+u*.5,this.scenarioGroup.add(p,g,v,m),s.push({type:"box",min:new y(t.x-e.x*.5,t.y-e.y*.5,t.z-e.z*.5),max:new y(t.x+e.x*.5,t.y+e.y*.5,t.z+e.z*.5),label:i})}addLandingPad(t,e,n,i){const s=new me(t.radius,t.radius*1.04,e,32),o=new Rt({map:this.textures.helipadMap,roughness:.75}),a=new Rt({color:16096779,roughness:.5}),l=new Q(s,[a,o,a]);l.position.set(t.position.x,t.position.y-e*.5,t.position.z),l.receiveShadow=!0,l.castShadow=!0,this.scenarioGroup.add(l);const c=new he({color:t.difficulty==="Hard"?16007006:t.difficulty==="Medium"?16096779:2278750});for(let d=0;d<4;d++){const h=d/4*Math.PI*2+Math.PI/4,u=new Q(new sn(.11,8,8),c);u.position.set(t.position.x+Math.cos(h)*(t.radius-.12),t.position.y+.08,t.position.z+Math.sin(h)*(t.radius-.12)),this.scenarioGroup.add(u)}n.push(t),t.position.y>.2&&i.push({type:"cylinder",center:new y(t.position.x,t.position.y-e,t.position.z),radius:t.radius,height:e,label:t.name})}addRaceGate(t,e,n,i,s,o,a,l=0,c=0,d){const h=new Ee;h.position.copy(e);const u=new ge(l,n,c,"YXZ"),p=new nn().setFromEuler(u);h.quaternion.copy(p);const g=.42,v=Math.abs(l)>.7,m=new Rt({color:v?11032055:3718648,emissive:v?8266446:165063,emissiveIntensity:.45,roughness:.3}),f=new Rt({color:1976635,roughness:.6}),x=new Q(new Vt(i+g*2,g,g),m);x.position.set(0,s*.5+g*.5,0),x.castShadow=!0,h.add(x);const S=new Q(new Vt(i+g*2,g,g),m);S.position.set(0,-s*.5-g*.5,0),S.castShadow=!0,h.add(S);for(const M of[-1,1]){const D=new Q(new Vt(g,s,g),m);if(D.position.set(M*(i*.5+g*.5),0,0),D.castShadow=!0,h.add(D),!v&&Math.abs(c)<.05){const z=e.y-s*.5-g;if(z>.1&&z<18){const O=new Q(new me(.14,.18,z,8),f);O.position.set(M*(i*.5+g*.5),-s*.5-g-z*.5,0),O.castShadow=!0,h.add(O)}}}const _=new he({color:16096779}),P=new Q(new Ho(.65,0),_),E=v?0:s*.5+1.8;P.position.set(0,E,v?-1.4:0),h.add(P),this.scenarioGroup.add(h),this.gateVisuals.push({frameMat:m,beaconMesh:P,beaconMat:_,baseY:E});const A=new y(0,0,-1).applyQuaternion(p).normalize(),L=new y(1,0,0).applyQuaternion(p).normalize(),w=new y(0,1,0).applyQuaternion(p).normalize();if(o.push({id:t,position:e.clone(),normal:A,right:L,up:w,width:i,height:s,rotationY:n,pitchX:l,rollZ:c,tag:d}),!v)for(const M of[-1,1]){const D=e.clone().addScaledVector(L,M*(i*.5+g*.5));a.push({type:"cylinder",center:new y(D.x,0,D.z),radius:.28,height:e.y+s*.5+g,label:`Gate ${t+1} Post`})}}addCylinderStructure(t,e,n,i,s,o,a=!1){const l=new Q(new me(e,e,n,24),new Rt({color:i,map:a?this.textures.concreteMap:null,roughness:.72,metalness:.08}));l.position.set(t.x,t.y+n*.5,t.z),l.castShadow=!0,l.receiveShadow=!0,this.scenarioGroup.add(l),o.push({type:"cylinder",center:t.clone(),radius:e,height:n,label:s})}addBridgeArch(t,e,n){const l=new y(Math.cos(e),0,-Math.sin(e));for(const d of[-1,1]){const h=t.clone().addScaledVector(l,d*7.3);h.y=9.5*.5,this.addArchitecturalBuilding(h,new y(2.6,9.5,4.4),"concrete","Bridge Pillar",n)}const c=t.clone();c.y=9.5+1.1,this.addArchitecturalBuilding(c,new y(12+2.6*2,2.2,4.4+.6),"concrete","Bridge Deck",n)}addSlalomPylons(t,e){const n=new Rt({color:16347926,roughness:.35}),i=new Rt({color:16317180,roughness:.35});for(const s of t){const a=new Q(new me(.28,.4,8.5,12),n);a.position.set(s.x,8.5*.5,s.z),a.castShadow=!0,this.scenarioGroup.add(a);const l=new Q(new me(.32,.34,1.2,12),i);l.position.set(s.x,8.5*.72,s.z),this.scenarioGroup.add(l),e.push({type:"cylinder",center:new y(s.x,0,s.z),radius:.38,height:8.5,label:"Slalom Pylon"})}}addBoulders(t){const e=new Rt({map:this.textures.concreteMap,color:8157812,roughness:.92,flatShading:!0});for(const[n,i,s]of t){const o=new Q(new Vs(s,1),e);o.position.set(n,s*.42,i),o.scale.set(1.25,.68,1.05),o.rotation.set(n*.3,i*.2,.1),o.castShadow=!0,o.receiveShadow=!0,this.scenarioGroup.add(o)}}addRealisticTree(t,e,n){const i=3.4*e,s=new Q(new me(.24*e,.44*e,i,9),new Rt({color:6044708,roughness:.94}));s.position.set(t.x,i*.5,t.z),s.castShadow=!0,s.receiveShadow=!0,this.scenarioGroup.add(s);const o=[2511922,3106876,3897412];[{y:i+1.2*e,r:2.8*e,h:3.8*e},{y:i+3.2*e,r:2.2*e,h:3.4*e},{y:i+5*e,r:1.45*e,h:2.8*e}].forEach((l,c)=>{const d=new Rt({color:o[c%o.length],roughness:.88,flatShading:!0}),h=new Q(new Rn(l.r,l.h,9),d);h.position.set(t.x,l.y,t.z),h.rotation.y=c*.7,h.castShadow=!0,h.receiveShadow=!0,this.scenarioGroup.add(h)}),n.push({type:"cylinder",center:new y(t.x,0,t.z),radius:1.55*e,height:i+6*e,label:"Tree"})}addWindSock(t,e){const i=new Q(new me(.06,.08,5,8),new Rt({color:14870768,metalness:.45,roughness:.35}));i.position.set(t.x,t.y+5*.5,t.z),i.castShadow=!0,this.scenarioGroup.add(i);const s=new Ee;s.position.set(t.x,t.y+5-.15,t.z);const o=new me(.12,.32,1.9,12,1,!0);o.rotateX(Math.PI/2),o.translate(0,0,1);const a=new Rt({color:16734751,side:Ne,roughness:.6}),l=new Q(o,a);l.castShadow=!0,s.add(l),this.scenarioGroup.add(s),this.windSocks.push({pivot:s,cone:l}),e.push({type:"cylinder",center:t.clone(),radius:.14,height:5,label:"Windsock Pole"})}updateVisuals(t,e,n,i){for(const o of this.clouds)o.group.position.x+=(o.speed+i.x*.25)*t,o.group.position.z+=i.z*.25*t,o.group.position.x>340&&(o.group.position.x=-340),o.group.position.x<-340&&(o.group.position.x=340),o.group.position.z>340&&(o.group.position.z=-340),o.group.position.z<-340&&(o.group.position.z=340);this.waterMesh&&(this.textures.waterNormalMap.offset.x=e*.035%1,this.textures.waterNormalMap.offset.y=e*.022%1),this.waterfallTex&&(this.waterfallTex.offset.y=e*.68%1),this.lighthouseBeam&&(this.lighthouseBeam.rotation.y=e*.42);for(let o=0;o<this.gateVisuals.length;o++){const a=this.gateVisuals[o];if(o===n){const l=.65+.35*Math.sin(e*6);a.frameMat.color.setHex(16498468),a.frameMat.emissive.setHex(16096779),a.frameMat.emissiveIntensity=.55+l*.65,a.beaconMesh.visible=!0,a.beaconMat.color.setHex(16498468),a.beaconMesh.position.y=a.baseY+Math.sin(e*4.5)*.45,a.beaconMesh.rotation.y=e*2.4}else o===(n+1)%this.gateVisuals.length?(a.frameMat.color.setHex(3718648),a.frameMat.emissive.setHex(165063),a.frameMat.emissiveIntensity=.4,a.beaconMesh.visible=!1):o<n?(a.frameMat.color.setHex(3462041),a.frameMat.emissive.setHex(366185),a.frameMat.emissiveIntensity=.3,a.beaconMesh.visible=!1):(a.frameMat.color.setHex(6583435),a.frameMat.emissive.setHex(1976635),a.frameMat.emissiveIntensity=.15,a.beaconMesh.visible=!1)}const s=Math.hypot(i.x,i.z);for(const o of this.windSocks)if(s>.15){const a=Math.atan2(i.x,i.z);o.pivot.rotation.y=a+Math.sin(e*4.2)*.08;const l=J.clamp(s/9,0,1);o.cone.rotation.x=J.lerp(1.15,.05,l)+Math.sin(e*8)*.04*l}else o.cone.rotation.x=1.25}}const Ql="dji_drone_sim_env_v6";function bg(){const r={droneProfile:"avata2",timeOfDay:"golden",weather:"partly_cloudy",ambientTempC:21,ndFilter:"nd8",windSpeed:2,windDirectionDeg:45,windGusts:!0,fpvCameraTiltDeg:20,batterySimulation:!0,requireCscArm:!0,showArtificialHorizon:!0,showRuleOfThirds:!0,showStickOverlay:!0,showFlightTrail:!1,showMiniMap:!0,soundEnabled:!0,soundVolume:.65};try{const t=localStorage.getItem(Ql);if(t)return{...r,...JSON.parse(t)}}catch{}return r}class wg{constructor(){C(this,"canvas");C(this,"renderer");C(this,"scene");C(this,"camera");C(this,"sceneBuilder");C(this,"droneModel");C(this,"particles");C(this,"people");C(this,"rain");C(this,"snow");C(this,"physics");C(this,"controller");C(this,"course");C(this,"cineCoach");C(this,"sound");C(this,"hud");C(this,"calModal");C(this,"cineModal");C(this,"env");C(this,"cameraMode","chase");C(this,"paused",!1);C(this,"activeScenario");C(this,"customItems",[]);C(this,"chaseCamPos",new y(0,2.2,4));C(this,"chaseLookTarget",new y(0,.5,0));C(this,"smoothYaw",0);C(this,"lastTime",performance.now());C(this,"elapsedSec",0);C(this,"wasPeopleTooClose",!1);C(this,"wasPeopleWaving",!1);C(this,"tmpVec",new y);C(this,"tmpEuler",new ge(0,0,0,"YXZ"));C(this,"tmpQuat",new nn);C(this,"tmpTiltQuat",new nn);C(this,"tmpProj",new y);C(this,"animate",()=>{requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)/1e3,.05);this.lastTime=t;const{input:n,actions:i,gamepad:s}=this.controller.poll(e,this.physics.state.flightMode);if(s.connected&&Math.abs(n.throttleRaw)>.2&&this.sound.unlock(),this.calModal.getIsOpen()&&this.calModal.updateLive(s),i.pause&&(this.paused=!this.paused),i.reset&&this.resetDrone(),i.armToggle&&!this.physics.state.armed&&!this.physics.state.crashed&&(this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))),i.turtleFlip&&this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!"),i.quickFlip)if(this.physics.triggerQuickTrick(i.quickFlip)){const h={frontflip:"FRONTFLIP!",backflip:"BACKFLIP!",roll_left:"BARREL ROLL LEFT!",roll_right:"BARREL ROLL!"};this.hud.showToast(h[i.quickFlip],"Use ACRO (4) for free manual stick flips")}else this.hud.showToast("CLIMB ABOVE 2m TO FLIP","Need altitude clearance first");if(i.rth&&(this.physics.toggleRTH()?this.hud.showToast("RETURN TO HOME ACTIVE","Ascending to 26m and flying back to Home Pad"):this.physics.state.grounded&&this.physics.state.position.distanceTo(this.physics.state.homePosition)<2.5?this.hud.showToast("ALREADY AT HOME PAD","Take off & fly away from pad to engage RTH"):this.hud.showToast("RTH CANCELLED","Manual pilot control resumed")),i.rthShortTap&&this.hud.showToast("EMERGENCY BRAKE / HOVER","Hold RTH button (~0.6s) to Return to Home"),i.cameraToggle&&this.cycleCameraMode(),i.gimbalSnap){const h=this.physics.snapGimbalAngle();this.hud.showToast(`CAMERA ANGLE ${h>0?"+":""}${h}°`,"Scroll Gimbal Dial or Q/E for fine tilt")}if(i.cycleNdFilter){const h=["none","nd8","nd16","nd32","nd64"];this.env.ndFilter=h[(h.indexOf(this.env.ndFilter)+1)%h.length];const u=Ps(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${u.ndLabel}`,`${u.evLabel} · Shutter ${u.shutterLabel}`)}i.modeSelect&&this.setFlightMode(i.modeSelect);const o=!this.paused&&!this.calModal.getIsOpen()&&!this.cineModal.getIsOpen();if(o){this.elapsedSec+=e;const h=this.physics.step(e,n,this.env,this.controller.getConfig().acroRates,this.activeScenario.obstacles,i.brakePressed);h.justArmed&&(this.sound.unlock(),this.sound.playArmChime(),this.hud.showToast("ROTORS ACTIVE","Push Left Stick UP to take off & climb")),h.justDisarmed&&(this.sound.playDisarmChime(),this.hud.showToast("MOTORS STOPPED","Hold sticks DOWN & IN (↘ ↙) to restart")),h.justCrashed&&(this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position));const u=this.course.update(e,this.physics.state.position,h.justLanded,h.landingVerticalSpeed);for(const p of u)this.hud.showToast(p.title,p.subtitle),p.type==="gate_passed"?this.sound.playGateChime(p.gateIndex??1):p.type==="lap_complete"?this.sound.playLapFanfare():p.type==="landing_scored"&&this.sound.playLandingSuccess(p.score??80)}this.droneModel.update(this.physics.state,o?e:0,this.env.showFlightTrail,this.cameraMode!=="fpv");const a=this.course.getStatus();this.sceneBuilder.updateVisuals(o?e:0,this.elapsedSec,a.activeGateIndex,this.physics.state.windVector),this.particles.update(o?e:0,this.physics.state);const l=this.people.update(o?e:0,this.physics.state.position,this.physics.state.grounded);o&&!this.physics.state.crashed&&(l.hitPerson?(this.physics.forceCrash("Safety violation: Contact with pedestrian!"),this.sound.playCrash(),this.particles.emitCrashBurst(this.physics.state.position)):l.tooClose&&!this.wasPeopleTooClose?this.hud.showToast("⚠ SAFETY ALERT","Too close! Pedestrians are ducking & moving away"):l.wavingCount>0&&!l.tooClose&&!this.wasPeopleWaving&&this.hud.showToast("👋 SUBJECT WAVING!","Great safe filming distance (4–12m)"),this.wasPeopleTooClose=l.tooClose,this.wasPeopleWaving=l.wavingCount>0),this.updateCamera(e);const c=Ps(this.env.weather,this.env.ndFilter);this.renderer.toneMappingExposure=c.toneMappingExposure,this.canvas.style.filter=c.cssFilter,this.rain.update(o?e:0,this.env.weather==="rain",this.camera.position,this.physics.state.windVector),this.snow.update(o?e:0,this.elapsedSec,this.env.weather==="snow",this.camera.position,this.physics.state.windVector);const d=o?this.cineCoach.update(e,this.elapsedSec,this.physics.state,this.camera.quaternion,n):{justCompleted:!1,state:this.cineCoach.getState()};d.justCompleted&&this.sound.playLapFanfare(),this.sound.update(this.physics.state,this.env,e,!o,this.physics.propwashIntensity),this.hud.update({state:this.physics.state,cameraMode:this.cameraMode,input:n,gamepad:s,stickMode:this.controller.getConfig().stickMode,course:a,env:this.env,paused:this.paused,activeGateScreenPos:this.cineCoach.isActive()?null:this.computeGateWaypoint(),cineCoach:d.state,cineSubjectScreenPos:this.computeCineSubjectScreenPos(),propwashIntensity:this.physics.propwashIntensity,armHoldProgress:this.physics.armHoldProgress,exposure:c,peopleTooClose:l.tooClose,peopleWaving:l.wavingCount>0,gates:this.activeScenario.gates,pads:this.activeScenario.pads,peopleMarkers:this.people.getPeopleMarkers(),customItemCount:this.customItems.length}),this.renderer.render(this.scene,this.camera)});const t=document.getElementById("sim-canvas");this.canvas=t;const e=document.getElementById("hud-root"),n=document.getElementById("modal-root");this.env=bg(),this.renderer=new Vm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hl,this.renderer.toneMapping=ul,this.renderer.toneMappingExposure=1.08,this.scene=new Nl;const i=new So(this.renderer);this.scene.environment=i.fromScene(new Wm,.04).texture,this.scene.environmentIntensity=.68,i.dispose(),this.camera=new Ge(75,window.innerWidth/window.innerHeight,.08,950),this.sceneBuilder=new Mg(this.scene,this.env.timeOfDay,this.env.weather),this.droneModel=new cg(this.scene,this.sceneBuilder.getTextures().carbonMap,this.env.droneProfile),this.particles=new hg(this.scene),this.people=new dg(this.scene),this.rain=new rg(this.scene),this.snow=new og(this.scene),this.physics=new Qm(void 0,this.env.droneProfile),this.controller=new Zm,this.course=new Ym,this.cineCoach=new qm(this.scene),this.sound=new Xm,this.calModal=new eg(n,this.controller),this.cineModal=new ng(n,{onSelectLesson:o=>this.startCinematicLesson(o),onStopLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")}}),this.hud=new lg(e,this.env,{onFlightMode:o=>this.setFlightMode(o),onCameraMode:o=>this.setCameraMode(o),onScenario:o=>this.loadScenario(o),onToggleRTH:()=>{this.physics.toggleRTH()&&this.hud.showToast("RETURN TO HOME","Climbing to safe altitude (26m)")},onReset:()=>this.resetDrone(),onArmMotors:()=>{this.sound.unlock(),this.physics.armMotors()&&(this.sound.playArmChime(),this.hud.showToast("MOTORS STARTED","Push Left Stick UP to take off & climb"))},onTurtleFlip:()=>{this.physics.turtleFlip()&&this.hud.showToast("TURTLE MODE","Flipped upright — ready to fly!")},onQuickFlip:()=>{this.physics.triggerQuickTrick("frontflip")?this.hud.showToast("360° FLIP!","Switch to ACRO (4) for free manual flips on sticks"):this.hud.showToast("CLIMB HIGHER TO FLIP","Climb above 2m (or switch to ACRO mode for free flips)")},onTogglePause:()=>{this.paused=!this.paused},onOpenCalibration:()=>{this.cineModal.getIsOpen()&&this.cineModal.close(),this.calModal.open()},onOpenCineAcademy:()=>{this.calModal.getIsOpen()&&this.calModal.close(),this.cineModal.open(this.cineCoach.getState())},onRestartCineLesson:()=>{const o=this.cineCoach.getActiveLesson();o&&this.startCinematicLesson(o.id)},onNextCineLesson:()=>{const o=this.cineCoach.getNextLessonId();o&&this.startCinematicLesson(o)},onExitCineLesson:()=>{this.cineCoach.stop(),this.hud.showToast("FREE FLIGHT","Exited Cinematic Shot Coach")},onBuilderPlace:o=>this.placeCustomCourseItem(o),onBuilderUndo:()=>this.undoCustomCourseItem(),onBuilderClear:()=>this.clearCustomCourseItems(),onBuilderShare:()=>this.copyCustomCourseShareUrl(),onEnvChanged:o=>{const a=o.timeOfDay!==this.env.timeOfDay||o.weather!==this.env.weather,l=o.weather!==this.env.weather,c=o.ndFilter!==this.env.ndFilter,d=o.droneProfile!==this.env.droneProfile;if(this.env=o,a&&this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,this.env.weather),l){const h=Ps(this.env.weather,this.env.ndFilter);this.hud.showToast(Zl[this.env.weather],`Recommended filter: ${Ws[h.recommendedNd]} · Current: ${h.evLabel}`)}else if(c){const h=Ps(this.env.weather,this.env.ndFilter);this.hud.showToast(`FILTER: ${h.ndLabel}`,`${h.evLabel} · Shutter ${h.shutterLabel}`)}if(d){this.physics.setProfile(this.env.droneProfile),this.droneModel.setProfile(this.env.droneProfile);const h=Yi[this.env.droneProfile];this.hud.showToast(h.name,h.summary)}try{localStorage.setItem(Ql,JSON.stringify(this.env))}catch{}}}),this.loadScenario("park"),this.applyUrlParams();const s=()=>this.sound.unlock();window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0}),window.addEventListener("resize",()=>this.onResize()),this.animate()}applyUrlParams(){const t=new URLSearchParams(window.location.search),e=t.get("weather");if(e==="bright_sun"||e==="partly_cloudy"||e==="overcast"||e==="rain"||e==="snow"){this.env.weather=e;const d={snow:-5,rain:8,overcast:14,partly_cloudy:21,bright_sun:36};this.env.ambientTempC=d[e],this.sceneBuilder.setTimeOfDay(this.env.timeOfDay,e)}const n=t.get("nd");(n==="none"||n==="nd8"||n==="nd16"||n==="nd32"||n==="nd64")&&(this.env.ndFilter=n);const i=t.get("scenario");(i==="park"||i==="racing"||i==="technical"||i==="bando"||i==="mountain"||i==="night_city"||i==="cinematic")&&this.loadScenario(i);const s=t.get("custom");if(s){const d=jm(s);d.length>0&&(this.customItems=d,this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("CUSTOM COURSE LOADED",`${d.length} custom gates / rings / pads placed!`))}const o=t.get("cine");(o==="dronie"||o==="parallax_slide"||o==="tilt_reveal"||o==="orbit"||o==="arch_crane")&&this.startCinematicLesson(o);const a=t.get("cam");(a==="fpv"||a==="chase"||a==="los")&&(this.cameraMode=a);const l=t.get("profile");(l==="avata2"||l==="neo"||l==="mini4pro"||l==="fpv5")&&(this.env.droneProfile=l,this.physics.setProfile(l),this.droneModel.setProfile(l));const c=parseFloat(t.get("alt")??"");if(!Number.isNaN(c)&&c>.5){const d=parseFloat(t.get("z")??"0")||0,h=parseFloat(t.get("x")??"0")||0,u=parseFloat(t.get("yaw")??"0")||0;this.physics.teleportToPose(new y(h,c,d),J.degToRad(u),-6),this.smoothYaw=J.degToRad(u),this.chaseCamPos.set(h,c+.85,d+2.15),this.chaseLookTarget.set(h,c,d-2)}}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}loadScenario(t,e=!1){!e&&this.cineCoach.isActive()&&this.cineCoach.stop(),this.customItems=[],this.activeScenario=this.sceneBuilder.buildScenario(t),this.people.populateForScenario(t),this.course.configure(t,this.activeScenario.gates,this.activeScenario.pads),this.resetDrone();const n={park:"Training Park & Precision Pads",racing:"FPV Racing Circuit (10 Gates)",technical:"Pro 3D Technical Course (16 Gates · Up/Down/Sideways)",bando:"Indoor Bando Warehouse (8 Cinewhoop Gates)",mountain:"Mountain Ridge & 70m Waterfall Dive",night_city:"Night City Skyline (Neon Canyon)",cinematic:"Cinematic Orbit & Obstacle Alley"};e||this.hud.showToast(n[t],"Ready for takeoff")}placeCustomCourseItem(t){const e=this.physics.state;this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const n=t==="p"?Math.max(.08,e.position.y-.14):Math.max(2.6,e.position.y),i={k:t,x:e.position.x,y:n,z:e.position.z,ry:this.tmpEuler.y};this.customItems.push(i),this.rebuildActiveScenarioWithCustomItems(!1);const s={g:"CUSTOM GATE PLACED",r:"CUSTOM DIVE RING PLACED",p:"CUSTOM HELIPAD PLACED"};this.hud.showToast(s[t],`${this.customItems.length} custom objects · Click Copy Share URL to share!`)}undoCustomCourseItem(){this.customItems.length!==0&&(this.customItems.pop(),this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("UNDO",`${this.customItems.length} custom objects remaining`))}clearCustomCourseItems(){this.customItems.length!==0&&(this.customItems=[],this.rebuildActiveScenarioWithCustomItems(!1),this.hud.showToast("CLEARED","Removed all custom course objects"))}copyCustomCourseShareUrl(){const t=Jm(this.activeScenario.scenario,this.customItems);navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(t),this.hud.showToast("SHARE URL COPIED!",`${this.customItems.length} custom objects encoded in link`)):window.prompt("Copy your shareable course URL:",t)}rebuildActiveScenarioWithCustomItems(t){const e=this.activeScenario.scenario;this.activeScenario=this.sceneBuilder.buildScenario(e),this.customItems.forEach((n,i)=>{n.k==="p"?this.sceneBuilder.addCustomPad(`custom-pad-${i}`,`Custom Pad #${i+1}`,new y(n.x,n.y,n.z),this.activeScenario.pads,this.activeScenario.obstacles):this.sceneBuilder.addCustomGate(this.activeScenario.gates.length,new y(n.x,n.y,n.z),n.ry,n.k==="r",this.activeScenario.gates,this.activeScenario.obstacles)}),this.course.configure(e,this.activeScenario.gates,this.activeScenario.pads),t&&this.resetDrone()}startCinematicLesson(t){this.activeScenario.scenario!=="cinematic"&&this.loadScenario("cinematic",!0);const e=this.cineCoach.startLesson(t);this.physics.setFlightMode("cine"),this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.cameraMode="fpv",this.env.showRuleOfThirds=!0,this.smoothYaw=e.startYawRad,this.hud.showToast(e.title,e.stickTip)}setFlightMode(t){this.physics.setFlightMode(t,this.env.fpvCameraTiltDeg),t==="acro"&&this.cameraMode==="los"&&(this.cameraMode="fpv");const e={cine:["CINE MODE","Ultra-smooth stabilized camera flight · Max 6 m/s"],normal:["NORMAL MODE","GPS hover hold & smooth braking · Max 15 m/s"],sport:["SPORT MODE","High-speed stabilized flight · Max 27 m/s"],acro:["ACRO / MANUAL MODE","Full 6-DOF FPV manual rate control · No self-leveling"]};this.hud.showToast(e[t][0],e[t][1])}setCameraMode(t){this.cameraMode=t;const e={fpv:"FPV / Drone Camera View",chase:"3rd-Person Chase View",los:"Line-of-Sight Ground Pilot View"};this.hud.showToast(e[t],"Press C anytime to cycle views")}cycleCameraMode(){const t=["fpv","chase","los"],e=t[(t.indexOf(this.cameraMode)+1)%t.length];this.setCameraMode(e)}resetDrone(){const t=this.cineCoach.getActiveLesson();if(t){const e=this.cineCoach.startLesson(t.id);this.physics.teleportToPose(e.startPosition,e.startYawRad,e.startGimbalDeg),this.droneModel.clearTrail(),this.smoothYaw=e.startYawRad;return}this.physics.reset(this.activeScenario.homePosition,!0,!this.env.requireCscArm),this.controller.resetKeyboardThrottle(),this.droneModel.clearTrail(),this.particles.clear(),this.course.resetRun(),this.smoothYaw=0,this.chaseCamPos.set(this.activeScenario.homePosition.x,this.activeScenario.homePosition.y+1.8,this.activeScenario.homePosition.z+3.8),this.chaseLookTarget.copy(this.physics.state.position)}updateCamera(t){const e=this.physics.state;if(this.cameraMode==="fpv"){const n=e.velocity.length(),i=e.flightMode==="acro"?Math.min(14,n*.42):e.flightMode==="sport"?Math.min(7,n*.22):0,s=(e.flightMode==="acro"?94:76)+i;if(Math.abs(this.camera.fov-s)>.15&&(this.camera.fov=J.lerp(this.camera.fov,s,Math.min(1,t*7)),this.camera.updateProjectionMatrix()),this.tmpVec.set(0,.01,-.18).applyQuaternion(e.quaternion),this.camera.position.copy(e.position).add(this.tmpVec),e.flightMode==="acro"||e.crashed||this.physics.isPerformingTrick()){const o=e.flightMode==="acro"&&!e.grounded?this.physics.propwashIntensity*.014+Math.min(.005,n*15e-5):0,a=o*Math.sin(this.elapsedSec*53),l=o*Math.cos(this.elapsedSec*47);this.tmpTiltQuat.setFromEuler(new ge(J.degToRad(e.crashed||this.physics.isPerformingTrick()?0:e.gimbalPitchDeg)+a,0,l,"YXZ")),this.camera.quaternion.copy(e.quaternion).multiply(this.tmpTiltQuat)}else{this.tmpEuler.setFromQuaternion(e.quaternion,"YXZ");const o=J.degToRad(e.gimbalPitchDeg);this.tmpQuat.setFromEuler(new ge(o,this.tmpEuler.y,0,"YXZ")),this.camera.quaternion.slerp(this.tmpQuat,1-Math.exp(-t*24))}}else if(this.cameraMode==="chase"){Math.abs(this.camera.fov-72)>.2&&(this.camera.fov=J.lerp(this.camera.fov,72,Math.min(1,t*8)),this.camera.updateProjectionMatrix());const i=new y(0,1,0).applyQuaternion(e.quaternion);this.tmpVec.set(0,0,-1).applyQuaternion(e.quaternion);const s=Math.hypot(this.tmpVec.x,this.tmpVec.z);if(i.y>.35&&s>.45){const c=Math.atan2(-this.tmpVec.x,-this.tmpVec.z),d=Math.atan2(Math.sin(c-this.smoothYaw),Math.cos(c-this.smoothYaw));this.smoothYaw+=d*(1-Math.exp(-t*7.5))}const o=e.flightMode==="acro"?1.85:2.15,a=new y(e.position.x+Math.sin(this.smoothYaw)*o,Math.max(.4,e.position.y+.85),e.position.z+Math.cos(this.smoothYaw)*o);this.chaseCamPos.lerp(a,1-Math.exp(-t*9.5)),this.camera.position.copy(this.chaseCamPos);const l=new y(e.position.x-Math.sin(this.smoothYaw)*2.5,e.position.y+.15,e.position.z-Math.cos(this.smoothYaw)*2.5);this.chaseLookTarget.lerp(l,1-Math.exp(-t*12)),this.camera.lookAt(this.chaseLookTarget)}else{const n=new y(this.activeScenario.homePosition.x,1.75,this.activeScenario.homePosition.z+7.5);this.camera.position.copy(n),this.camera.lookAt(e.position);const i=n.distanceTo(e.position),s=J.clamp(68-(i-15)*.42,26,68);this.camera.fov=J.lerp(this.camera.fov,s,Math.min(1,t*6)),this.camera.updateProjectionMatrix()}}computeCineSubjectScreenPos(){const t=this.cineCoach.getActiveLesson();if(!t)return null;if(this.tmpProj.copy(t.subjectPosition).project(this.camera),this.tmpProj.z>=1)return{x:0,y:0,visible:!1};const e=(this.tmpProj.x*.5+.5)*window.innerWidth,n=(-this.tmpProj.y*.5+.5)*window.innerHeight,i=e>=0&&e<=window.innerWidth&&n>=0&&n<=window.innerHeight;return{x:e,y:n,visible:i}}computeGateWaypoint(){const t=this.course.getActiveGate();if(!t)return null;const e=this.physics.state.position.distanceTo(t.position);this.tmpProj.copy(t.position),Math.abs(t.pitchX??0)>.7||(this.tmpProj.y+=t.height*.5+1.2),this.tmpProj.project(this.camera);const i=this.tmpProj.z<1,s=window.innerWidth,o=window.innerHeight;let a=(this.tmpProj.x*.5+.5)*s,l=(-this.tmpProj.y*.5+.5)*o;i||(a=s-a,l=o-70);const c=42;a=J.clamp(a,c,s-c),l=J.clamp(l,78,o-108);const d=t.tag?` ${t.tag}`:"";return{x:a,y:l,visible:!0,distance:e,label:`G${t.id+1}${d}`}}}new wg;

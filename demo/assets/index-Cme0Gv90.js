(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="172",Jh=0,ul=1,jh=2,Yc=1,$c=2,Tn=3,Gn=0,Ge=1,le=2,On=0,Hi=1,dl=2,fl=3,pl=4,Qh=5,ti=100,tu=101,eu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,Ho=204,Go=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Vo=0,Wo=1,Xo=2,Xi=3,qo=4,Yo=5,$o=6,Ko=7,Kc=0,vu=1,xu=2,zn=0,_u=1,yu=2,Mu=3,Zc=4,Su=5,Tu=6,Eu=7,Jc=300,qi=301,Yi=302,Zo=303,Jo=304,Or=306,jo=1e3,ii=1001,Qo=1002,$e=1003,bu=1004,Fs=1005,un=1006,Yr=1007,si=1008,Rn=1009,jc=1010,Qc=1011,Cs=1012,ka=1013,li=1014,dn=1015,Ls=1016,Ha=1017,Ga=1018,$i=1020,th=35902,eh=1021,nh=1022,ln=1023,ih=1024,sh=1025,Gi=1026,Ki=1027,Va=1028,Wa=1029,rh=1030,Xa=1031,qa=1033,xr=33776,_r=33777,yr=33778,Mr=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,va=37818,xa=37819,_a=37820,ya=37821,Sr=36492,Ma=36494,Sa=36495,oh=36283,Ta=36284,Ea=36285,ba=36286,wu=3200,Au=3201,ah=0,Cu=1,Fn="",ge="srgb",Zi="srgb-linear",Cr="linear",se="srgb",fi=7680,ml=519,Ru=512,Pu=513,Iu=514,lh=515,Du=516,Lu=517,Uu=518,Nu=519,wa=35044,gl=35048,vl="300 es",wn=2e3,Rr=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const Ss=Math.PI/180,Rs=180/Math.PI;function fn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function Ya(s,t){return(s%t+t)%t}function Bu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Fu(s,t,e){return s!==t?(e-s)/(t-s):0}function Ts(s,t,e){return(1-e)*s+e*t}function Ou(s,t,e,n){return Ts(s,t,1-Math.exp(-e*n))}function zu(s,t=1){return t-Math.abs(Ya(s,t*2)-t)}function ku(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Hu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Gu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Vu(s,t){return s+Math.random()*(t-s)}function Wu(s){return s*(.5-Math.random())}function Xu(s){s!==void 0&&(xl=s);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qu(s){return s*Ss}function Yu(s){return s*Rs}function $u(s){return(s&s-1)===0&&s!==0}function Ku(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ju(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ie(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:Ss,RAD2DEG:Rs,generateUUID:fn,clamp:Wt,euclideanModulo:Ya,mapLinear:Bu,inverseLerp:Fu,lerp:Ts,damp:Ou,pingpong:zu,smoothstep:ku,smootherstep:Hu,randInt:Gu,randFloat:Vu,randFloatSpread:Wu,seededRandom:Xu,degToRad:qu,radToDeg:Yu,isPowerOfTwo:$u,ceilPowerOfTwo:Ku,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Ju,normalize:ie,denormalize:an};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,o,a,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],T=i[1],x=i[4],_=i[7],R=i[2],C=i[5],w=i[8];return r[0]=o*v+a*T+l*R,r[3]=o*g+a*x+l*C,r[6]=o*p+a*_+l*w,r[1]=c*v+u*T+d*R,r[4]=c*g+u*x+d*C,r[7]=c*p+u*_+d*w,r[2]=h*v+f*T+m*R,r[5]=h*g+f*x+m*C,r[8]=h*p+f*_+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*c-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=h*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($r.makeScale(t,e)),this}rotate(t){return this.premultiply($r.makeRotation(-t)),this}translate(t,e){return this.premultiply($r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $r=new Ht;function ch(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ju(){const s=Pr("canvas");return s.style.display="block",s}const _l={};function Li(s){s in _l||(_l[s]=!0,console.warn(s))}function Qu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function td(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const yl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const s={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zi]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:yl,fromXYZ:Ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:se,toXYZ:yl,fromXYZ:Ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),s}const Qt=nd();function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let pi;class id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pi===void 0&&(pi=Pr("canvas")),pi.width=t.width,pi.height=t.height;const n=pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sd=0;class hh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Kr(i[o].image)):r.push(Kr(i[o]))}else r=Kr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Kr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rd=0;class Re extends ji{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,n=ii,i=ii,r=un,o=si,a=ln,l=Rn,c=Re.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=fn(),this.name="",this.source=new hh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jo:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jo:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Jc;Re.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(f+1)/2,R=(p+1)/2,C=(u+h)/4,w=(d+v)/4,P=(m+g)/4;return x>_&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=C/n,r=w/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=C/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=w/r,i=P/r),this.set(n,i,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(d-v)/T,this.z=(h-u)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Re(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new hh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uh extends Re{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends Re{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==h||c!==f||u!==m){let g=1-a;const p=l*h+c*f+u*m+d*v,T=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),C=Math.atan2(R,p*T);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}const _=a*T;if(l=l*g+h*_,c=c*g+f*_,u=u*g+m*_,d=d*g+v*_,g===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-a*f,t[e+2]=c*m+u*f+a*h-l*d,t[e+3]=u*m-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new I,Sl=new Vn;class Wn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(r,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),zs.subVectors(this.max,ns),mi.subVectors(t.a,ns),gi.subVectors(t.b,ns),vi.subVectors(t.c,ns),Pn.subVectors(gi,mi),In.subVectors(vi,gi),Yn.subVectors(mi,vi);let e=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-Yn.z,Yn.y,Pn.z,0,-Pn.x,In.z,0,-In.x,Yn.z,0,-Yn.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-Yn.y,Yn.x,0];return!Jr(e,mi,gi,vi,zs)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,mi,gi,vi,zs))?!1:(ks.crossVectors(Pn,In),e=[ks.x,ks.y,ks.z],Jr(e,mi,gi,vi,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gn=[new I,new I,new I,new I,new I,new I,new I,new I],sn=new I,Os=new Wn,mi=new I,gi=new I,vi=new I,Pn=new I,In=new I,Yn=new I,ns=new I,zs=new I,ks=new I,$n=new I;function Jr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$n.fromArray(s,r);const a=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),u=n.dot($n);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ld=new Wn,is=new I,jr=new I;class Qi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(jr)),this.expandByPoint(is.copy(t.center).sub(jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new I,Qr=new I,Hs=new I,Dn=new I,to=new I,Gs=new I,eo=new I;class zr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Qr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hs),a=Dn.dot(this.direction),l=-Dn.dot(Hs),c=Dn.lengthSq(),u=Math.abs(1-o*o);let d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Qr).addScaledVector(Hs,h),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),i=vn.dot(vn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,i,r){to.subVectors(e,t),Gs.subVectors(n,t),eo.crossVectors(to,Gs);let o=this.direction.dot(eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Dn.subVectors(this.origin,t);const l=a*this.direction.dot(Gs.crossVectors(Dn,Gs));if(l<0)return null;const c=a*this.direction.dot(to.cross(Dn));if(c<0||l+c>o)return null;const u=-a*Dn.dot(eo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,i,r,o,a,l,c,u,d,h,f,m,v,g){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,d,h,f,m,v,g)}set(t,e,n,i,r,o,a,l,c,u,d,h,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/xi.setFromMatrixColumn(t,0).length(),r=1/xi.setFromMatrixColumn(t,1).length(),o=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*u,f=o*d,m=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,m=c*u,v=c*d;e[0]=h+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,m=c*u,v=c*d;e[0]=h-v*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,f=o*d,m=a*u,v=a*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=v-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-v*d}else if(t.order==="XZY"){const h=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=o*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Ln.crossVectors(n,We),Ln.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Ln.crossVectors(n,We)),Ln.normalize(),Vs.crossVectors(We,Ln),i[0]=Ln.x,i[4]=Vs.x,i[8]=We.x,i[1]=Ln.y,i[5]=Vs.y,i[9]=We.y,i[2]=Ln.z,i[6]=Vs.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],T=n[3],x=n[7],_=n[11],R=n[15],C=i[0],w=i[4],P=i[8],E=i[12],y=i[1],D=i[5],H=i[9],N=i[13],G=i[2],k=i[6],L=i[10],V=i[14],O=i[3],j=i[7],tt=i[11],ct=i[15];return r[0]=o*C+a*y+l*G+c*O,r[4]=o*w+a*D+l*k+c*j,r[8]=o*P+a*H+l*L+c*tt,r[12]=o*E+a*N+l*V+c*ct,r[1]=u*C+d*y+h*G+f*O,r[5]=u*w+d*D+h*k+f*j,r[9]=u*P+d*H+h*L+f*tt,r[13]=u*E+d*N+h*V+f*ct,r[2]=m*C+v*y+g*G+p*O,r[6]=m*w+v*D+g*k+p*j,r[10]=m*P+v*H+g*L+p*tt,r[14]=m*E+v*N+g*V+p*ct,r[3]=T*C+x*y+_*G+R*O,r[7]=T*w+x*D+_*k+R*j,r[11]=T*P+x*H+_*L+R*tt,r[15]=T*E+x*N+_*V+R*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*a*h+n*c*h+i*a*f-n*l*f)+v*(+e*l*f-e*c*h+r*o*h-i*o*f+i*c*u-r*l*u)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-e*l*d+e*a*h+i*o*d-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],T=d*g*c-v*h*c+v*l*f-a*g*f-d*l*p+a*h*p,x=m*h*c-u*g*c-m*l*f+o*g*f+u*l*p-o*h*p,_=u*v*c-m*d*c+m*a*f-o*v*f-u*a*p+o*d*p,R=m*d*l-u*v*l-m*a*h+o*v*h+u*a*g-o*d*g,C=e*T+n*x+i*_+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/C;return t[0]=T*w,t[1]=(v*h*r-d*g*r-v*i*f+n*g*f+d*i*p-n*h*p)*w,t[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*p+n*l*p)*w,t[3]=(d*l*r-a*h*r-d*i*c+n*h*c+a*i*f-n*l*f)*w,t[4]=x*w,t[5]=(u*g*r-m*h*r+m*i*f-e*g*f-u*i*p+e*h*p)*w,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*w,t[7]=(o*h*r-u*l*r+u*i*c-e*h*c-o*i*f+e*l*f)*w,t[8]=_*w,t[9]=(m*d*r-u*v*r-m*n*f+e*v*f+u*n*p-e*d*p)*w,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*f-e*a*f)*w,t[12]=R*w,t[13]=(u*v*i-m*d*i+m*n*h-e*v*h-u*n*g+e*d*g)*w,t[14]=(m*a*i-o*v*i-m*n*l+e*v*l+o*n*g-e*a*g)*w,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*h+e*a*h)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,v=o*u,g=o*d,p=a*d,T=l*c,x=l*u,_=l*d,R=n.x,C=n.y,w=n.z;return i[0]=(1-(v+p))*R,i[1]=(f+_)*R,i[2]=(m-x)*R,i[3]=0,i[4]=(f-_)*C,i[5]=(1-(h+p))*C,i[6]=(g+T)*C,i[7]=0,i[8]=(m+x)*w,i[9]=(g-T)*w,i[10]=(1-(h+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=xi.set(i[0],i[1],i[2]).length();const o=xi.set(i[4],i[5],i[6]).length(),a=xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],rn.copy(this);const c=1/r,u=1/o,d=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=wn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let f,m;if(a===wn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Rr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=wn){const l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(o-r),h=(e+t)*c,f=(n+i)*u;let m,v;if(a===wn)m=(o+r)*d,v=-2*d;else if(a===Rr)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xi=new I,rn=new Jt,cd=new I(0,0,0),hd=new I(1,1,1),Ln=new I,Vs=new I,We=new I,Tl=new Jt,El=new Vn;class cn{constructor(t=0,e=0,n=0,i=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class $a{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ud=0;const bl=new I,_i=new Vn,xn=new Jt,Ws=new I,ss=new I,dd=new I,fd=new Vn,wl=new I(1,0,0),Al=new I(0,1,0),Cl=new I(0,0,1),Rl={type:"added"},pd={type:"removed"},yi={type:"childadded",child:null},no={type:"childremoved",child:null};class ye extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new I,e=new cn,n=new Vn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ht}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ss,Ws,this.up):xn.lookAt(Ws,ss,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(xn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),yi.child=t,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),no.child=t,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new I(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new I,_n=new I,io=new I,yn=new I,Mi=new I,Si=new I,Pl=new I,so=new I,ro=new I,oo=new I,ao=new oe,lo=new oe,co=new oe;class tn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),on.subVectors(t,e),i.cross(on);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){on.subVectors(i,e),_n.subVectors(n,e),io.subVectors(t,e);const o=on.dot(on),a=on.dot(_n),l=on.dot(io),c=_n.dot(_n),u=_n.dot(io),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(a,yn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ao.setScalar(0),lo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ao,r.x),o.addScaledVector(lo,r.y),o.addScaledVector(co,r.z),o}static isFrontFacing(t,e,n,i){return on.subVectors(n,e),_n.subVectors(t,e),on.cross(_n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),on.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Mi.subVectors(i,n),Si.subVectors(r,n),so.subVectors(t,n);const l=Mi.dot(so),c=Si.dot(so);if(l<=0&&c<=0)return e.copy(n);ro.subVectors(t,i);const u=Mi.dot(ro),d=Si.dot(ro);if(u>=0&&d<=u)return e.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Mi,o);oo.subVectors(t,r);const f=Mi.dot(oo),m=Si.dot(oo);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Si,a);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Pl.subVectors(r,i),a=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector(Pl,a);const p=1/(g+v+h);return o=v*p,a=h*p,e.copy(n).addScaledVector(Mi,o).addScaledVector(Si,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ho(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Ya(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ho(o,r,t+1/3),this.g=ho(o,r,t),this.b=ho(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return Qt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Wt(Ae.r*255,0,255))*65536+Math.round(Wt(Ae.g*255,0,255))*256+Math.round(Wt(Ae.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=ge){Qt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Xs);const n=Ts(Un.h,Xs.h,e),i=Ts(Un.s,Xs.s,e),r=Ts(Un.l,Xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Rt;Rt.NAMES=dh;let md=0;class ui extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=Hi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class re extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new I,qs=new ot;class Ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=an(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=an(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=an(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=an(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class fh extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ph extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gd=0;const je=new Jt,uo=new ye,Ti=new I,Xe=new Wn,rs=new Wn,Te=new I;class ae extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?ph:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Xe.min,rs.min),Xe.expandByPoint(Te),Te.addVectors(Xe.max,rs.max),Xe.expandByPoint(Te)):(Xe.expandByPoint(rs.min),Xe.expandByPoint(rs.max))}Xe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Te.fromBufferAttribute(a,c),l&&(Ti.fromBufferAttribute(t,c),Te.add(Ti)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const c=new I,u=new I,d=new I,h=new ot,f=new ot,m=new ot,v=new I,g=new I;function p(P,E,y){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(h),m.sub(h);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(D),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(D),a[P].add(v),a[E].add(v),a[y].add(v),l[P].add(g),l[E].add(g),l[y].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,E=T.length;P<E;++P){const y=T[P],D=y.start,H=y.count;for(let N=D,G=D+H;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new I,_=new I,R=new I,C=new I;function w(P){R.fromBufferAttribute(i,P),C.copy(R);const E=a[P];x.copy(E),x.sub(R.multiplyScalar(R.dot(E))).normalize(),_.crossVectors(C,E);const D=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,E=T.length;P<E;++P){const y=T[P],D=y.start,H=y.count;for(let N=D,G=D+H;N<G;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,d=new I;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Ke(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new Jt,Kn=new zr,Ys=new Qi,Dl=new I,$s=new I,Ks=new I,Zs=new I,fo=new I,Js=new I,Ll=new I,js=new I;class Bt extends ye{constructor(t=new ae,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(fo.fromBufferAttribute(d,t),o?Js.addScaledVector(fo,u):Js.addScaledVector(fo.sub(e),u))}e.add(Js)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(Ys.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Ys,Dl)===null||Kn.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=T,R=x;_<R;_+=3){const C=a.getX(_),w=a.getX(_+1),P=a.getX(_+2);i=Qs(this,p,t,n,c,u,d,C,w,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const T=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=Qs(this,o,t,n,c,u,d,T,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=T,R=x;_<R;_+=3){const C=_,w=_+1,P=_+2;i=Qs(this,p,t,n,c,u,d,C,w,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const T=g,x=g+1,_=g+2;i=Qs(this,o,t,n,c,u,d,T,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function vd(s,t,e,n,i,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Gn,a),l===null)return null;js.copy(a),js.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(js);return c<e.near||c>e.far?null:{distance:c,point:js.clone(),object:s}}function Qs(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,$s),s.getVertexPosition(l,Ks),s.getVertexPosition(c,Zs);const u=vd(s,t,e,n,$s,Ks,Zs,Ll);if(u){const d=new I;tn.getBarycoord(Ll,$s,Ks,Zs,d),i&&(u.uv=tn.getInterpolatedAttribute(i,a,l,c,d,new ot)),r&&(u.uv1=tn.getInterpolatedAttribute(r,a,l,c,d,new ot)),o&&(u.normal=tn.getInterpolatedAttribute(o,a,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new I,materialIndex:0};tn.getNormal($s,Ks,Zs,h.normal),u.face=h,u.barycoord=d}return u}class Us extends ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function m(v,g,p,T,x,_,R,C,w,P,E){const y=_/w,D=R/P,H=_/2,N=R/2,G=C/2,k=w+1,L=P+1;let V=0,O=0;const j=new I;for(let tt=0;tt<L;tt++){const ct=tt*D-N;for(let At=0;At<k;At++){const yt=At*y-H;j[v]=yt*T,j[g]=ct*x,j[p]=G,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[p]=C>0?1:-1,u.push(j.x,j.y,j.z),d.push(At/w),d.push(1-tt/P),V+=1}}for(let tt=0;tt<P;tt++)for(let ct=0;ct<w;ct++){const At=h+ct+k*tt,yt=h+ct+k*(tt+1),Y=h+(ct+1)+k*(tt+1),at=h+(ct+1)+k*tt;l.push(At,yt,at),l.push(yt,Y,at),O+=6}a.addGroup(f,O,E),f+=O,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Be(s){const t={};for(let e=0;e<s.length;e++){const n=Ji(s[e]);for(const i in n)t[i]=n[i]}return t}function xd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const _d={clone:Ji,merge:Be};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gh extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new I,Ul=new ot,Nl=new ot;class Ye extends gh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,bi=1;class Sd extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(Ei,bi,t,e);i.layers=this.layers,this.add(i);const r=new Ye(Ei,bi,t,e);r.layers=this.layers,this.add(r);const o=new Ye(Ei,bi,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Ei,bi,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Ei,bi,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Ei,bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class vh extends Re{constructor(t,e,n,i,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Td extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Us(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:On});r.uniforms.tEquirect.value=e;const o=new Bt(i,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=un),new Sd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new Ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xh extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ed{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const De=new I;class Ir{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=an(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=an(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=an(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=an(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ui extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wi;const os=new I,Ai=new I,Ci=new I,Ri=new ot,as=new ot,_h=new Jt,tr=new I,ls=new I,er=new I,Bl=new ot,po=new ot,Fl=new ot;class cs extends ye{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ed(e,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new Ir(n,3,0,!1)),wi.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=wi,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),_h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ci.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;nr(tr.set(-.5,-.5,0),Ci,o,Ai,i,r),nr(ls.set(.5,-.5,0),Ci,o,Ai,i,r),nr(er.set(.5,.5,0),Ci,o,Ai,i,r),Bl.set(0,0),po.set(1,0),Fl.set(1,1);let a=t.ray.intersectTriangle(tr,ls,er,!1,os);if(a===null&&(nr(ls.set(-.5,.5,0),Ci,o,Ai,i,r),po.set(0,1),a=t.ray.intersectTriangle(tr,er,ls,!1,os),a===null))return;const l=t.ray.origin.distanceTo(os);l<t.near||l>t.far||e.push({distance:l,point:os.clone(),uv:tn.getInterpolation(os,tr,ls,er,Bl,po,Fl,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function nr(s,t,e,n,i,r){Ri.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(as.x=r*Ri.x-i*Ri.y,as.y=i*Ri.x+r*Ri.y):as.copy(Ri),s.copy(t),s.x+=as.x,s.y+=as.y,s.applyMatrix4(_h)}class bd extends Re{constructor(t=null,e=1,n=1,i,r,o,a,l,c=$e,u=$e,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ol extends Ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Pi=new Jt,zl=new Jt,ir=[],kl=new Wn,wd=new Jt,hs=new Bt,us=new Qi;class Aa extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),kl.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),us.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pi),zl.multiplyMatrices(n,Pi),hs.matrixWorld=zl,hs.raycast(t,ir);for(let o=0,a=ir.length;o<a;o++){const l=ir[o];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(i*this.count),i,this.count,Va,dn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const mo=new I,Ad=new I,Cd=new Ht;class En{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=mo.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cd.getNormalMatrix(t),i=this.coplanarPoint(mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new Qi,sr=new I;class kr{constructor(t=new En,e=new En,n=new En,i=new En,r=new En,o=new En){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],T=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,h-c,g-f,_-p).normalize(),n[1].setComponents(l+r,h+c,g+f,_+p).normalize(),n[2].setComponents(l+o,h+u,g+m,_+T).normalize(),n[3].setComponents(l-o,h-u,g-m,_-T).normalize(),n[4].setComponents(l-a,h-d,g-v,_-x).normalize(),e===wn)n[5].setComponents(l+a,h+d,g+v,_+x).normalize();else if(e===Rr)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(sr.x=i.normal.x>0?t.max.x:t.min.x,sr.y=i.normal.y>0?t.max.y:t.min.y,sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Za extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dr=new I,Lr=new I,Hl=new Jt,ds=new zr,rr=new Qi,go=new I,Gl=new I;class Ni extends ye{constructor(t=new ae,e=new Za){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Dr.fromBufferAttribute(e,i-1),Lr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Dr.distanceTo(Lr);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;Hl.copy(i).invert(),ds.copy(t.ray).applyMatrix4(Hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=u.getX(v),T=u.getX(v+1),x=or(this,t,ds,l,p,T);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(f),p=or(this,t,ds,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=or(this,t,ds,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=or(this,t,ds,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function or(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Dr.fromBufferAttribute(o,i),Lr.fromBufferAttribute(o,r),e.distanceSqToSegment(Dr,Lr,go,Gl)>n)return;go.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(go);if(!(l<t.near||l>t.far))return{distance:l,point:Gl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class he extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}class An extends Re{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yh extends Re{constructor(t,e,n,i,r,o,a,l,c,u=Gi){if(u!==Gi&&u!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gi&&(n=li),n===void 0&&u===Ki&&(n=$i),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],o=[],a=new I,l=new Jt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Wt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rd extends Ja{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ja(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const ar=new I,vo=new ja,xo=new ja,_o=new ja;class Mh extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ar.subVectors(i[0],i[1]).add(i[0]),c=ar);const d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ar.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),vo.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,v,g),xo.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,v,g),_o.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),xo.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),_o.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(vo.calc(l),xo.calc(l),_o.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Pd(s,t){const e=1-s;return e*e*t}function Id(s,t){return 2*(1-s)*s*t}function Dd(s,t){return s*s*t}function Es(s,t,e,n){return Pd(s,t)+Id(s,e)+Dd(s,n)}function Ld(s,t){const e=1-s;return e*e*e*t}function Ud(s,t){const e=1-s;return 3*e*e*s*t}function Nd(s,t){return 3*(1-s)*s*s*t}function Bd(s,t){return s*s*s*t}function bs(s,t,e,n,i){return Ld(s,t)+Ud(s,e)+Nd(s,n)+Bd(s,i)}class Sh extends pn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(t,i.x,r.x,o.x,a.x),bs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends pn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(t,i.x,r.x,o.x,a.x),bs(t,i.y,r.y,o.y,a.y),bs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Th extends pn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Od extends pn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends pn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,i.x,r.x,o.x),Es(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qa extends pn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,i.x,r.x,o.x),Es(t,i.y,r.y,o.y),Es(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Vl(a,l.x,c.x,u.x,d.x),Vl(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var Ur=Object.freeze({__proto__:null,ArcCurve:Rd,CatmullRomCurve3:Mh,CubicBezierCurve:Sh,CubicBezierCurve3:Fd,EllipseCurve:Ja,LineCurve:Th,LineCurve3:Od,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:Qa,SplineCurve:bh});class zd extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ur[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ur[i.type]().fromJSON(i))}return this}}class Wl extends zd{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Th(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Eh(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Sh(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Ja(t,e,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ri extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Hr extends Wl{constructor(t){super(t),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Wl().fromJSON(i))}return this}}const kd={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=wh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,h,f;if(n&&(r=Xd(s,t,r,e)),s.length>80*e){a=c=s[0],l=u=s[1];for(let m=e;m<i;m+=e)d=s[m],h=s[m+1],d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ps(r,o,e,a,l,f,0),o}};function wh(s,t,e,n,i){let r,o;if(i===nf(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Xl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Xl(r,s[r],s[r+1],o);return o&&Gr(o,o.next)&&(Ds(o),o=o.next),o}function hi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||de(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Zd(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Gd(s,n,i,r):Hd(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ds(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Vd(hi(s),t,e),Ps(s,t,e,n,i,r,2)):o===2&&Wd(s,t,e,n,i,r):Ps(hi(s),t,e,n,i,r,1);break}}}function Hd(s){const t=s.prev,e=s,n=s.next;if(de(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,h=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Bi(i,a,r,l,o,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gd(s,t,e,n){const i=s.prev,r=s,o=s.next;if(de(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,m=u<d?u<h?u:h:d<h?d:h,v=a>l?a>c?a:c:l>c?l:c,g=u>d?u>h?u:h:d>h?d:h,p=Ca(f,m,t,e,n),T=Ca(v,g,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=T;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Bi(a,u,l,d,c,h,x.x,x.y)&&de(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Bi(a,u,l,d,c,h,_.x,_.y)&&de(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Bi(a,u,l,d,c,h,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=T;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Bi(a,u,l,d,c,h,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vd(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Gr(i,r)&&Ah(i,n,n.next,r)&&Is(i,r)&&Is(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ds(n),Ds(n.next),n=s=r),n=n.next}while(n!==s);return hi(n)}function Wd(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qd(o,a)){let l=Ch(o,a);o=hi(o,o.next),l=hi(l,l.next),Ps(o,t,e,n,i,r,0),Ps(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Xd(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=wh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(jd(c));for(i.sort(qd),r=0;r<i.length;r++)e=Yd(i[r],e);return e}function qd(s,t){return s.x-t.x}function Yd(s,t){const e=$d(s,t);if(!e)return t;const n=Ch(e,s);return hi(n,n.next),hi(e,e.next)}function $d(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,i=e.x<e.next.x?e:e.next,h===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Bi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Is(e,s)&&(d<u||d===u&&(e.x>i.x||e.x===i.x&&Kd(i,e)))&&(i=e,u=d)),e=e.next;while(e!==a);return i}function Kd(s,t){return de(s.prev,s,t.prev)<0&&de(t.next,s,s.next)<0}function Zd(s,t,e,n){let i=s;do i.z===0&&(i.z=Ca(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jd(i)}function Jd(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Ca(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function jd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Bi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Qd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tf(s,t)&&(Is(s,t)&&Is(t,s)&&ef(s,t)&&(de(s.prev,s,t.prev)||de(s,t.prev,t))||Gr(s,t)&&de(s.prev,s,s.next)>0&&de(t.prev,t,t.next)>0)}function de(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gr(s,t){return s.x===t.x&&s.y===t.y}function Ah(s,t,e,n){const i=cr(de(s,t,e)),r=cr(de(s,t,n)),o=cr(de(e,n,s)),a=cr(de(e,n,t));return!!(i!==r&&o!==a||i===0&&lr(s,e,t)||r===0&&lr(s,n,t)||o===0&&lr(e,s,n)||a===0&&lr(e,t,n))}function lr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function cr(s){return s>0?1:s<0?-1:0}function tf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ah(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Is(s,t){return de(s.prev,s,s.next)<0?de(s,t,s.next)>=0&&de(s,s.prev,t)>=0:de(s,t,s.prev)<0||de(s,s.next,t)<0}function ef(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ch(s,t){const e=new Ra(s.i,s.x,s.y),n=new Ra(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xl(s,t,e,n){const i=new Ra(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ds(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ra(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nf(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class kn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return kn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ql(t),Yl(n,t);let o=t.length;e.forEach(ql);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Yl(n,e[l]);const a=kd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ql(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Yl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class tl extends ae{constructor(t=new Hr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:sf;let x,_=!1,R,C,w,P;p&&(x=p.getSpacedPoints(u),_=!0,h=!1,R=p.computeFrenetFrames(u,!1),C=new I,w=new I,P=new I),h||(g=0,f=0,m=0,v=0);const E=a.extractPoints(c);let y=E.shape;const D=E.holes;if(!kn.isClockWise(y)){y=y.reverse();for(let Z=0,nt=D.length;Z<nt;Z++){const A=D[Z];kn.isClockWise(A)&&(D[Z]=A.reverse())}}const N=kn.triangulateShape(y,D),G=y;for(let Z=0,nt=D.length;Z<nt;Z++){const A=D[Z];y=y.concat(A)}function k(Z,nt,A){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,A)}const L=y.length,V=N.length;function O(Z,nt,A){let bt,et,dt;const lt=Z.x-nt.x,Nt=Z.y-nt.y,gt=A.x-Z.x,b=A.y-Z.y,M=lt*lt+Nt*Nt,z=lt*b-Nt*gt;if(Math.abs(z)>Number.EPSILON){const $=Math.sqrt(M),Q=Math.sqrt(gt*gt+b*b),K=nt.x-Nt/$,wt=nt.y+lt/$,ut=A.x-b/Q,_t=A.y+gt/Q,Yt=((ut-K)*b-(_t-wt)*gt)/(lt*b-Nt*gt);bt=K+lt*Yt-Z.x,et=wt+Nt*Yt-Z.y;const rt=bt*bt+et*et;if(rt<=2)return new ot(bt,et);dt=Math.sqrt(rt/2)}else{let $=!1;lt>Number.EPSILON?gt>Number.EPSILON&&($=!0):lt<-Number.EPSILON?gt<-Number.EPSILON&&($=!0):Math.sign(Nt)===Math.sign(b)&&($=!0),$?(bt=-Nt,et=lt,dt=Math.sqrt(M)):(bt=lt,et=Nt,dt=Math.sqrt(M/2))}return new ot(bt/dt,et/dt)}const j=[];for(let Z=0,nt=G.length,A=nt-1,bt=Z+1;Z<nt;Z++,A++,bt++)A===nt&&(A=0),bt===nt&&(bt=0),j[Z]=O(G[Z],G[A],G[bt]);const tt=[];let ct,At=j.concat();for(let Z=0,nt=D.length;Z<nt;Z++){const A=D[Z];ct=[];for(let bt=0,et=A.length,dt=et-1,lt=bt+1;bt<et;bt++,dt++,lt++)dt===et&&(dt=0),lt===et&&(lt=0),ct[bt]=O(A[bt],A[dt],A[lt]);tt.push(ct),At=At.concat(ct)}for(let Z=0;Z<g;Z++){const nt=Z/g,A=f*Math.cos(nt*Math.PI/2),bt=m*Math.sin(nt*Math.PI/2)+v;for(let et=0,dt=G.length;et<dt;et++){const lt=k(G[et],j[et],bt);it(lt.x,lt.y,-A)}for(let et=0,dt=D.length;et<dt;et++){const lt=D[et];ct=tt[et];for(let Nt=0,gt=lt.length;Nt<gt;Nt++){const b=k(lt[Nt],ct[Nt],bt);it(b.x,b.y,-A)}}}const yt=m+v;for(let Z=0;Z<L;Z++){const nt=h?k(y[Z],At[Z],yt):y[Z];_?(w.copy(R.normals[0]).multiplyScalar(nt.x),C.copy(R.binormals[0]).multiplyScalar(nt.y),P.copy(x[0]).add(w).add(C),it(P.x,P.y,P.z)):it(nt.x,nt.y,0)}for(let Z=1;Z<=u;Z++)for(let nt=0;nt<L;nt++){const A=h?k(y[nt],At[nt],yt):y[nt];_?(w.copy(R.normals[Z]).multiplyScalar(A.x),C.copy(R.binormals[Z]).multiplyScalar(A.y),P.copy(x[Z]).add(w).add(C),it(P.x,P.y,P.z)):it(A.x,A.y,d/u*Z)}for(let Z=g-1;Z>=0;Z--){const nt=Z/g,A=f*Math.cos(nt*Math.PI/2),bt=m*Math.sin(nt*Math.PI/2)+v;for(let et=0,dt=G.length;et<dt;et++){const lt=k(G[et],j[et],bt);it(lt.x,lt.y,d+A)}for(let et=0,dt=D.length;et<dt;et++){const lt=D[et];ct=tt[et];for(let Nt=0,gt=lt.length;Nt<gt;Nt++){const b=k(lt[Nt],ct[Nt],bt);_?it(b.x,b.y+x[u-1].y,x[u-1].x+A):it(b.x,b.y,d+A)}}}Y(),at();function Y(){const Z=i.length/3;if(h){let nt=0,A=L*nt;for(let bt=0;bt<V;bt++){const et=N[bt];Ct(et[2]+A,et[1]+A,et[0]+A)}nt=u+g*2,A=L*nt;for(let bt=0;bt<V;bt++){const et=N[bt];Ct(et[0]+A,et[1]+A,et[2]+A)}}else{for(let nt=0;nt<V;nt++){const A=N[nt];Ct(A[2],A[1],A[0])}for(let nt=0;nt<V;nt++){const A=N[nt];Ct(A[0]+L*u,A[1]+L*u,A[2]+L*u)}}n.addGroup(Z,i.length/3-Z,0)}function at(){const Z=i.length/3;let nt=0;mt(G,nt),nt+=G.length;for(let A=0,bt=D.length;A<bt;A++){const et=D[A];mt(et,nt),nt+=et.length}n.addGroup(Z,i.length/3-Z,1)}function mt(Z,nt){let A=Z.length;for(;--A>=0;){const bt=A;let et=A-1;et<0&&(et=Z.length-1);for(let dt=0,lt=u+g*2;dt<lt;dt++){const Nt=L*dt,gt=L*(dt+1),b=nt+bt+Nt,M=nt+et+Nt,z=nt+et+gt,$=nt+bt+gt;Pt(b,M,z,$)}}}function it(Z,nt,A){l.push(Z),l.push(nt),l.push(A)}function Ct(Z,nt,A){Lt(Z),Lt(nt),Lt(A);const bt=i.length/3,et=T.generateTopUV(n,i,bt-3,bt-2,bt-1);Xt(et[0]),Xt(et[1]),Xt(et[2])}function Pt(Z,nt,A,bt){Lt(Z),Lt(nt),Lt(bt),Lt(nt),Lt(A),Lt(bt);const et=i.length/3,dt=T.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);Xt(dt[0]),Xt(dt[1]),Xt(dt[3]),Xt(dt[1]),Xt(dt[2]),Xt(dt[3])}function Lt(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function Xt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ur[i.type]().fromJSON(i)),new tl(n,t.options)}}const sf={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(h,1-m),new ot(v,1-p)]:[new ot(a,1-l),new ot(u,1-d),new ot(f,1-m),new ot(g,1-p)]}};function rf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ce extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const T=p*h-o;for(let x=0;x<c;x++){const _=x*d-r;m.push(_,-T,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const x=T+c*p,_=T+c*(p+1),R=T+1+c*(p+1),C=T+1+c*p;f.push(x,_,C),f.push(_,R,C)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nr extends ae{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let d=t;const h=(e-t)/i,f=new I,m=new ot;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const T=p+g,x=T,_=T+n+1,R=T+n+2,C=T+1;a.push(x,_,C),a.push(_,R,C)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class el extends ae{constructor(t=new Hr([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qt(i,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function c(u){const d=i.length/3,h=u.extractPoints(e);let f=h.shape;const m=h.holes;kn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const T=m[g];kn.isClockWise(T)===!0&&(m[g]=T.reverse())}const v=kn.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const T=m[g];f=f.concat(T)}for(let g=0,p=f.length;g<p;g++){const T=f[g];i.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let g=0,p=v.length;g<p;g++){const T=v[g],x=T[0]+d,_=T[1]+d,R=T[2]+d;n.push(x,_,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return of(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new el(n,t.curveSegments)}}function of(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Fi extends ae{constructor(t=new Qa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new ot;let u=new I;const d=[],h=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),T(),p()}function g(x){u=t.getPointAt(x/e,u);const _=o.normals[x],R=o.binormals[x];for(let C=0;C<=i;C++){const w=C/i*Math.PI*2,P=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+P*R.x,l.y=E*_.y+P*R.y,l.z=E*_.z+P*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const R=(i+1)*(x-1)+(_-1),C=(i+1)*x+(_-1),w=(i+1)*x+_,P=(i+1)*(x-1)+_;m.push(R,C,P),m.push(C,w,P)}}function T(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)c.x=x/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fi(new Ur[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rh extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class af extends Rh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lf extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cf extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hr extends Za{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class Vr extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hf extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new Jt,$l=new I,Kl=new I;class Ph{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zl=new Jt,fs=new I,Mo=new I;class uf extends Ph{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),Mo.copy(n.position),Mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mo),n.updateMatrixWorld(),i.makeTranslation(-fs.x,-fs.y,-fs.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class df extends Vr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ih extends gh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ff extends Ph{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class So extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new ff}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pf extends Vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class mf extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const Jl=new Jt;class Dh{constructor(t,e,n=0,i=1/0){this.ray=new zr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new $a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,n=[]){return Pa(t,this,n,e),n.sort(jl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pa(t[i],this,n,e);return n.sort(jl),n}}function jl(s,t){return s.distance-t.distance}function Pa(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Pa(r[o],t,e,!0)}}function Ql(s,t,e,n){const i=gf(n);switch(e){case eh:return s*t;case ih:return s*t;case sh:return s*t*2;case Va:return s*t/i.components*i.byteLength;case Wa:return s*t/i.components*i.byteLength;case rh:return s*t*2/i.components*i.byteLength;case Xa:return s*t*2/i.components*i.byteLength;case nh:return s*t*3/i.components*i.byteLength;case ln:return s*t*4/i.components*i.byteLength;case qa:return s*t*4/i.components*i.byteLength;case xr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(s,16)*Math.max(t,8)/4;case ta:case na:return Math.max(s,8)*Math.max(t,8)/2;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sr:case Ma:case Sa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oh:case Ta:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ea:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gf(s){switch(s){case Rn:case jc:return{byteLength:1,components:1};case Cs:case Qc:case Ls:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case li:case ka:case dn:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vf(s){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:xf,alphahash_pars_fragment:_f,alphamap_fragment:yf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:Tf,aomap_fragment:Ef,aomap_pars_fragment:bf,batching_pars_vertex:wf,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Df,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Bf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:zf,color_vertex:kf,common:Hf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Kf,envmap_fragment:Zf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:vp,lights_fragment_maps:xp,lights_fragment_end:_p,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:Tp,map_fragment:Ep,map_pars_fragment:bp,map_particle_fragment:wp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Dp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Up,normal_fragment_begin:Np,normal_fragment_maps:Bp,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:zp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:$p,dithering_fragment:Kp,dithering_pars_fragment:Zp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:vm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:Sm,depth_vert:Tm,depth_frag:Em,distanceRGBA_vert:bm,distanceRGBA_frag:wm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Bm,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:Km,sprite_frag:Zm},ht={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},hn={basic:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Be([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Be([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Be([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Be([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Be([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Be([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Be([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Be([ht.lights,ht.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};hn.physical={uniforms:Be([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const ur={r:0,b:0,g:0},Jn=new cn,Jm=new Jt;function jm(s,t,e,n,i,r,o){const a=new Rt(0);let l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const R=m(x);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,_){const R=m(_);R&&(R.isCubeTexture||R.mapping===Or)?(u===void 0&&(u=new Bt(new Us(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Ji(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Jn.copy(_.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Jn)),u.material.toneMapped=Qt.getTransfer(R.colorSpace)!==se,(d!==R||h!==R.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Bt(new Ce(2,2),new Pe({name:"BackgroundMaterial",uniforms:Ji(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(R.colorSpace)!==se,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=R,h=R.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(ur,mh(s)),n.buffers.color.setClear(ur.r,ur.g,ur.b,_,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:T}}function Qm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(y,D,H,N,G){let k=!1;const L=d(N,H,D);r!==L&&(r=L,c(r.object)),k=f(y,N,H,G),k&&m(y,N,H,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(y,D,H,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,D,H){const N=H.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let k=G[D.id];k===void 0&&(k={},G[D.id]=k);let L=k[N];return L===void 0&&(L=h(l()),k[N]=L),L}function h(y){const D=[],H=[],N=[];for(let G=0;G<e;G++)D[G]=0,H[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,D,H,N){const G=r.attributes,k=D.attributes;let L=0;const V=H.getAttributes();for(const O in V)if(V[O].location>=0){const tt=G[O];let ct=k[O];if(ct===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function m(y,D,H,N){const G={},k=D.attributes;let L=0;const V=H.getAttributes();for(const O in V)if(V[O].location>=0){let tt=k[O];tt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor));const ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),G[O]=ct,L++}r.attributes=G,r.attributesNum=L,r.index=N}function v(){const y=r.newAttributes;for(let D=0,H=y.length;D<H;D++)y[D]=0}function g(y){p(y,0)}function p(y,D){const H=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;H[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),G[y]!==D&&(s.vertexAttribDivisor(y,D),G[y]=D)}function T(){const y=r.newAttributes,D=r.enabledAttributes;for(let H=0,N=D.length;H<N;H++)D[H]!==y[H]&&(s.disableVertexAttribArray(H),D[H]=0)}function x(y,D,H,N,G,k,L){L===!0?s.vertexAttribIPointer(y,D,H,G,k):s.vertexAttribPointer(y,D,H,N,G,k)}function _(y,D,H,N){v();const G=N.attributes,k=H.getAttributes(),L=D.defaultAttributeValues;for(const V in k){const O=k[V];if(O.location>=0){let j=G[V];if(j===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const tt=j.normalized,ct=j.itemSize,At=t.get(j);if(At===void 0)continue;const yt=At.buffer,Y=At.type,at=At.bytesPerElement,mt=Y===s.INT||Y===s.UNSIGNED_INT||j.gpuType===ka;if(j.isInterleavedBufferAttribute){const it=j.data,Ct=it.stride,Pt=j.offset;if(it.isInstancedInterleavedBuffer){for(let Lt=0;Lt<O.locationSize;Lt++)p(O.location+Lt,it.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Lt=0;Lt<O.locationSize;Lt++)g(O.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let Lt=0;Lt<O.locationSize;Lt++)x(O.location+Lt,ct/O.locationSize,Y,tt,Ct*at,(Pt+ct/O.locationSize*Lt)*at,mt)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)p(O.location+it,j.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<O.locationSize;it++)g(O.location+it);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let it=0;it<O.locationSize;it++)x(O.location+it,ct/O.locationSize,Y,tt,ct*at,ct/O.locationSize*it*at,mt)}}else if(L!==void 0){const tt=L[V];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(O.location,tt);break;case 3:s.vertexAttrib3fv(O.location,tt);break;case 4:s.vertexAttrib4fv(O.location,tt);break;default:s.vertexAttrib1fv(O.location,tt)}}}}T()}function R(){P();for(const y in n){const D=n[y];for(const H in D){const N=D[H];for(const G in N)u(N[G].object),delete N[G];delete D[H]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const H in D){const N=D[H];for(const G in N)u(N[G].object),delete N[G];delete D[H]}delete n[y.id]}function w(y){for(const D in n){const H=n[D];if(H[y.id]===void 0)continue;const N=H[y.id];for(const G in N)u(N[G].object),delete N[G];delete H[y.id]}}function P(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function tg(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v]*h[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==ln&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Rn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!P)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:C}}function ng(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new En,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{const T=r?0:n,x=T*4;let _=p.clippingState||null;l.value=_,_=u(m,h,x,f);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(d[x]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function ig(s){let t=new WeakMap;function e(o,a){return a===Zo?o.mapping=qi:a===Jo&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===Jo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Td(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Oi=4,tc=[.125,.215,.35,.446,.526,.582],ei=20,To=new Ih,ec=new Rt;let Eo=null,bo=0,wo=0,Ao=!1;const Qn=(1+Math.sqrt(5))/2,Ii=1/Qn,nc=[new I(-Qn,Ii,0),new I(Qn,Ii,0),new I(-Ii,0,Qn),new I(Ii,0,Qn),new I(0,Qn,-Ii),new I(0,Qn,Ii),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Eo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,bo,wo),this._renderer.xr.enabled=Ao,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Ls,format:ln,colorSpace:Zi,depthBuffer:!1},i=ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return i}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,n,i){const a=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(ec),u.toneMapping=zn,u.autoClear=!1;const f=new re({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new Bt(new Us,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(ec),v=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;dr(i,T*x,p>2?x:0,x,x),u.setRenderTarget(i),v&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qi||t.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,To)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nc[(i-r-1)%nc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Bt(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ei-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):ei;g>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ei}`);const p=[];let T=0;for(let w=0;w<ei;++w){const P=w/v,E=Math.exp(-P*P/2);p.push(E),w===0?T+=E:w<g&&(T+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/T;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-n;const _=this._sizeLods[i],R=3*_*(i>x-Oi?i-x+Oi:0),C=4*(this._cubeSize-_);dr(e,R,C,3*_,2*_),l.setRenderTarget(e),l.render(d,To)}}function sg(s){const t=[],e=[],n=[];let i=s;const r=s-Oi+1+tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Oi?l=tc[o-s+Oi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,v=3,g=2,p=1,T=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let C=0;C<f;C++){const w=C%3*2/3-1,P=C>2?0:-1,E=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];T.set(E,v*m*C),x.set(h,g*m*C);const y=[C,C,C,C,C,C];_.set(y,p*m*C)}const R=new ae;R.setAttribute("position",new Ke(T,v)),R.setAttribute("uv",new Ke(x,g)),R.setAttribute("faceIndex",new Ke(_,p)),t.push(R),i>Oi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ic(s,t,e){const n=new ci(s,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function rg(s,t,e){const n=new Float32Array(ei),i=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function sc(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function rc(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function og(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Zo||l===Jo,u=l===qi||l===Yi;if(c||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ia(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Ia(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function lg(s,t,e,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete i[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const T=f.array;v=f.version;for(let x=0,_=T.length;x<_;x+=3){const R=T[x+0],C=T[x+1],w=T[x+2];h.push(R,C,C,w,w,R)}}else if(m!==void 0){const T=m.array;v=m.version;for(let x=0,_=T.length/3-1;x<_;x+=3){const R=x+0,C=x+1,w=x+2;h.push(R,C,C,w,w,R)}}else return;const g=new(ch(h)?ph:fh)(h,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function cg(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,h*o,m),e.update(f,n,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(h,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,v,0,m);let p=0;for(let T=0;T<m;T++)p+=f[T]*v[T];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function hg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ug(s,t,e){const n=new WeakMap,i=new oe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let R=a.attributes.position.count*_,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*C*4*d),P=new uh(w,R,C,d);P.type=dn,P.needsUpdate=!0;const E=_*4;for(let D=0;D<d;D++){const H=p[D],N=T[D],G=x[D],k=R*C*4*D;for(let L=0;L<H.count;L++){const V=L*E;m===!0&&(i.fromBufferAttribute(H,L),w[k+V+0]=i.x,w[k+V+1]=i.y,w[k+V+2]=i.z,w[k+V+3]=0),v===!0&&(i.fromBufferAttribute(N,L),w[k+V+4]=i.x,w[k+V+5]=i.y,w[k+V+6]=i.z,w[k+V+7]=0),g===!0&&(i.fromBufferAttribute(G,L),w[k+V+8]=i.x,w[k+V+9]=i.y,w[k+V+10]=i.z,w[k+V+11]=G.itemSize===4?i.w:1)}}h={count:d,texture:P,size:new ot(R,C)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function dg(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Uh=new Re,oc=new yh(1,1),Nh=new uh,Bh=new ad,Fh=new vh,ac=[],lc=[],cc=new Float32Array(16),hc=new Float32Array(9),uc=new Float32Array(4);function ts(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ac[i];if(r===void 0&&(r=new Float32Array(i),ac[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wr(s,t){let e=lc[t];e===void 0&&(e=new Int32Array(t),lc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function fg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function gg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function vg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;uc.set(n),s.uniformMatrix2fv(this.addr,!1,uc),Se(e,n)}}function xg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;hc.set(n),s.uniformMatrix3fv(this.addr,!1,hc),Se(e,n)}}function _g(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;cc.set(n),s.uniformMatrix4fv(this.addr,!1,cc),Se(e,n)}}function yg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function Sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function Tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function Eg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function Ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function Cg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(oc.compareFunction=lh,r=oc):r=Uh,e.setTexture2D(t||r,i)}function Rg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bh,i)}function Pg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Fh,i)}function Ig(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nh,i)}function Dg(s){switch(s){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return bg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(s,t){s.uniform1fv(this.addr,t)}function Ug(s,t){const e=ts(t,this.size,2);s.uniform2fv(this.addr,e)}function Ng(s,t){const e=ts(t,this.size,3);s.uniform3fv(this.addr,e)}function Bg(s,t){const e=ts(t,this.size,4);s.uniform4fv(this.addr,e)}function Fg(s,t){const e=ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Og(s,t){const e=ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zg(s,t){const e=ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kg(s,t){s.uniform1iv(this.addr,t)}function Hg(s,t){s.uniform2iv(this.addr,t)}function Gg(s,t){s.uniform3iv(this.addr,t)}function Vg(s,t){s.uniform4iv(this.addr,t)}function Wg(s,t){s.uniform1uiv(this.addr,t)}function Xg(s,t){s.uniform2uiv(this.addr,t)}function qg(s,t){s.uniform3uiv(this.addr,t)}function Yg(s,t){s.uniform4uiv(this.addr,t)}function $g(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Uh,r[o])}function Kg(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Bh,r[o])}function Zg(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Fh,r[o])}function Jg(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Nh,r[o])}function jg(s){switch(s){case 5126:return Lg;case 35664:return Ug;case 35665:return Ng;case 35666:return Bg;case 35674:return Fg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dg(e.type)}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function dc(s,t){s.seq.push(t),s.map[t.id]=t}function nv(s,t,e){const n=s.name,i=n.length;for(Co.lastIndex=0;;){const r=Co.exec(n),o=Co.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){dc(e,c===void 0?new Qg(a,s,t):new tv(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new ev(a),dc(e,d)),e=d}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);nv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function fc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const iv=37297;let sv=0;function rv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const pc=new Ht;function ov(s){Qt._getMatrix(pc,Qt.workingColorSpace,s);const t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Cr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+rv(s.getShaderSource(t),o)}else return i}function av(s,t){const e=ov(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(s,t){let e;switch(t){case _u:e="Linear";break;case yu:e="Reinhard";break;case Mu:e="Cineon";break;case Zc:e="ACESFilmic";break;case Tu:e="AgX";break;case Eu:e="Neutral";break;case Su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new I;function cv(){Qt.getLuminanceCoefficients(fr);const s=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function uv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ys(s){return s!==""}function gc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(s){return s.replace(fv,mv)}const pv=new Map;function mv(s,t){let e=Vt[t];if(e===void 0){const n=pv.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Da(e)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(s){return s.replace(gv,vv)}function vv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _c(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function xv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function _v(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Mv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kc:t="ENVMAP_BLENDING_MULTIPLY";break;case vu:t="ENVMAP_BLENDING_MIX";break;case xu:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=xv(e),c=_v(e),u=yv(e),d=Mv(e),h=Sv(e),f=hv(e),m=uv(r),v=i.createProgram();let g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(g=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==zn?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Da(o),o=gc(o,e),o=vc(o,e),a=Da(a),a=gc(a,e),a=vc(a,e),o=xc(o),a=xc(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=T+g+o,_=T+p+a,R=fc(i,i.VERTEX_SHADER,x),C=fc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(D){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(R).trim(),G=i.getShaderInfoLog(C).trim();let k=!0,L=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,C);else{const V=mc(i,R,"vertex"),O=mc(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+V+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||G==="")&&(L=!1);L&&(D.diagnostics={runnable:k,programLog:H,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(R),i.deleteShader(C),P=new Tr(i,v),E=dv(i,v)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,iv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let Ev=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wv(t),e.set(t,n)),n}}class wv{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}}function Av(s,t,e,n,i,r,o){const a=new $a,l=new bv,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,y,D,H,N){const G=H.fog,k=N.geometry,L=E.isMeshStandardMaterial?H.environment:null,V=(E.isMeshStandardMaterial?e:t).get(E.envMap||L),O=V&&V.mapping===Or?V.image.height:null,j=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=tt!==void 0?tt.length:0;let At=0;k.morphAttributes.position!==void 0&&(At=1),k.morphAttributes.normal!==void 0&&(At=2),k.morphAttributes.color!==void 0&&(At=3);let yt,Y,at,mt;if(j){const ne=hn[j];yt=ne.vertexShader,Y=ne.fragmentShader}else yt=E.vertexShader,Y=E.fragmentShader,l.update(E),at=l.getVertexShaderID(E),mt=l.getFragmentShaderID(E);const it=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,Xt=!!E.map,Z=!!E.matcap,nt=!!V,A=!!E.aoMap,bt=!!E.lightMap,et=!!E.bumpMap,dt=!!E.normalMap,lt=!!E.displacementMap,Nt=!!E.emissiveMap,gt=!!E.metalnessMap,b=!!E.roughnessMap,M=E.anisotropy>0,z=E.clearcoat>0,$=E.dispersion>0,Q=E.iridescence>0,K=E.sheen>0,wt=E.transmission>0,ut=M&&!!E.anisotropyMap,_t=z&&!!E.clearcoatMap,Yt=z&&!!E.clearcoatNormalMap,rt=z&&!!E.clearcoatRoughnessMap,St=Q&&!!E.iridescenceMap,Ut=Q&&!!E.iridescenceThicknessMap,Ft=K&&!!E.sheenColorMap,Tt=K&&!!E.sheenRoughnessMap,Kt=!!E.specularMap,Gt=!!E.specularColorMap,ce=!!E.specularIntensityMap,U=wt&&!!E.transmissionMap,ft=wt&&!!E.thicknessMap,q=!!E.gradientMap,J=!!E.alphaMap,xt=E.alphaTest>0,vt=!!E.alphaHash,kt=!!E.extensions;let fe=zn;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fe=s.toneMapping);const be={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:yt,fragmentShader:Y,defines:E.defines,customVertexShaderID:at,customFragmentShaderID:mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Zi,alphaToCoverage:!!E.alphaToCoverage,map:Xt,matcap:Z,envMap:nt,envMapMode:nt&&V.mapping,envMapCubeUVHeight:O,aoMap:A,lightMap:bt,bumpMap:et,normalMap:dt,displacementMap:h&&lt,emissiveMap:Nt,normalMapObjectSpace:dt&&E.normalMapType===Cu,normalMapTangentSpace:dt&&E.normalMapType===ah,metalnessMap:gt,roughnessMap:b,anisotropy:M,anisotropyMap:ut,clearcoat:z,clearcoatMap:_t,clearcoatNormalMap:Yt,clearcoatRoughnessMap:rt,dispersion:$,iridescence:Q,iridescenceMap:St,iridescenceThicknessMap:Ut,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:Tt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:ce,transmission:wt,transmissionMap:U,thicknessMap:ft,gradientMap:q,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:vt,combine:E.combine,mapUv:Xt&&v(E.map.channel),aoMapUv:A&&v(E.aoMap.channel),lightMapUv:bt&&v(E.lightMap.channel),bumpMapUv:et&&v(E.bumpMap.channel),normalMapUv:dt&&v(E.normalMap.channel),displacementMapUv:lt&&v(E.displacementMap.channel),emissiveMapUv:Nt&&v(E.emissiveMap.channel),metalnessMapUv:gt&&v(E.metalnessMap.channel),roughnessMapUv:b&&v(E.roughnessMap.channel),anisotropyMapUv:ut&&v(E.anisotropyMap.channel),clearcoatMapUv:_t&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(E.sheenRoughnessMap.channel),specularMapUv:Kt&&v(E.specularMap.channel),specularColorMapUv:Gt&&v(E.specularColorMap.channel),specularIntensityMapUv:ce&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:ft&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(dt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Xt||J),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:Xt&&E.map.isVideoTexture===!0&&Qt.getTransfer(E.map.colorSpace)===se,decodeVideoTextureEmissive:Nt&&E.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(E.emissiveMap.colorSpace)===se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===le,flipSided:E.side===Ge,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)y.push(D),y.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(T(y,E),x(y,E),y.push(s.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function T(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const y=m[E.type];let D;if(y){const H=hn[y];D=_d.clone(H.uniforms)}else D=E.uniforms;return D}function R(E,y){let D;for(let H=0,N=u.length;H<N;H++){const G=u[H];if(G.cacheKey===y){D=G,++D.usedTimes;break}}return D===void 0&&(D=new Tv(s,y,E,r),u.push(D)),D}function C(E){if(--E.usedTimes===0){const y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),E.destroy()}}function w(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:P}}function Cv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Rv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,f,m,v,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,h,f,m,v,g){const p=o(d,h,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,h,f,m,v,g){const p=o(d,h,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||Rv),n.length>1&&n.sort(h||yc),i.length>1&&i.sort(h||yc)}function u(){for(let d=t,h=s.length;d<h;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Pv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Mc,s.set(n,[o])):i>=r.length?(o=new Mc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Iv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Rt};break;case"SpotLight":e={position:new I,direction:new I,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Dv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Lv=0;function Uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nv(s){const t=new Iv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Jt,o=new Jt;function a(c){let u=0,d=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,T=0,x=0,_=0,R=0,C=0,w=0;c.sort(Uv);for(let E=0,y=c.length;E<y;E++){const D=c[E],H=D.color,N=D.intensity,G=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*N,d+=H.g*N,h+=H.b*N;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],N);w++}else if(D.isDirectionalLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,O=e.get(D);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=L,f++}else if(D.isSpotLight){const L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(H).multiplyScalar(N),L.distance=G,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[v]=L;const V=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,V.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=V.matrix,D.castShadow){const O=e.get(D);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=k,_++}v++}else if(D.isRectAreaLight){const L=t.get(D);L.color.copy(H).multiplyScalar(N),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=L,g++}else if(D.isPointLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){const V=D.shadow,O=e.get(D);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,x++}n.point[m]=L,m++}else if(D.isHemisphereLight){const L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(N),L.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[p]=L,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,P.directionalLength=f,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=w,n.version=Lv++)}function l(c,u){let d=0,h=0,f=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const x=c[p];if(x.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Sc(s){const t=new Nv(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bv(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Sc(s),t.set(i,[a])):r>=o.length?(a=new Sc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function zv(s,t,e){let n=new kr;const i=new ot,r=new ot,o=new oe,a=new lf({depthPacking:Au}),l=new cf,c={},u=e.maxTextureSize,d={[Gn]:Ge,[Ge]:Gn,[le]:le},h=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new ae;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Bt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let p=this.type;this.render=function(C,w,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const E=s.getRenderTarget(),y=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),H=s.state;H.setBlending(On),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const N=p!==Tn&&this.type===Tn,G=p===Tn&&this.type!==Tn;for(let k=0,L=C.length;k<L;k++){const V=C[k],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const j=O.getFrameExtents();if(i.multiply(j),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||N===!0||G===!0){const ct=this.type!==Tn?{minFilter:$e,magFilter:$e}:{};O.map!==null&&O.map.dispose(),O.map=new ci(i.x,i.y,ct),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const tt=O.getViewportCount();for(let ct=0;ct<tt;ct++){const At=O.getViewport(ct);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),H.viewport(o),O.updateMatrices(V,ct),n=O.getFrustum(),_(w,P,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===Tn&&T(O,P),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,y,D)};function T(C,w){const P=t.update(v);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ci(i.x,i.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(w,null,P,h,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(w,null,P,f,v,null)}function x(C,w,P,E){let y=null;const D=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const H=y.uuid,N=w.uuid;let G=c[H];G===void 0&&(G={},c[H]=G);let k=G[N];k===void 0&&(k=y.clone(),G[N]=k,w.addEventListener("dispose",R)),y=k}if(y.visible=w.visible,y.wireframe=w.wireframe,E===Tn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=s.properties.get(y);H.light=P}return y}function _(C,w,P,E,y){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Tn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const N=t.update(C),G=C.material;if(Array.isArray(G)){const k=N.groups;for(let L=0,V=k.length;L<V;L++){const O=k[L],j=G[O.materialIndex];if(j&&j.visible){const tt=x(C,j,E,y);C.onBeforeShadow(s,C,w,P,N,tt,O),s.renderBufferDirect(P,null,N,tt,C,O),C.onAfterShadow(s,C,w,P,N,tt,O)}}}else if(G.visible){const k=x(C,G,E,y);C.onBeforeShadow(s,C,w,P,N,k,null),s.renderBufferDirect(P,null,N,k,C,null),C.onAfterShadow(s,C,w,P,N,k,null)}}const H=C.children;for(let N=0,G=H.length;N<G;N++)_(H[N],w,P,E,y)}function R(C){C.target.removeEventListener("dispose",R);for(const P in c){const E=c[P],y=C.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const kv={[Vo]:Wo,[Xo]:$o,[qo]:Ko,[Xi]:Yo,[Wo]:Vo,[$o]:Xo,[Ko]:qo,[Yo]:Xi};function Hv(s,t){function e(){let U=!1;const ft=new oe;let q=null;const J=new oe(0,0,0,0);return{setMask:function(xt){q!==xt&&!U&&(s.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){U=xt},setClear:function(xt,vt,kt,fe,be){be===!0&&(xt*=fe,vt*=fe,kt*=fe),ft.set(xt,vt,kt,fe),J.equals(ft)===!1&&(s.clearColor(xt,vt,kt,fe),J.copy(ft))},reset:function(){U=!1,q=null,J.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,q=null,J=null,xt=null;return{setReversed:function(vt){if(ft!==vt){const kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const fe=xt;xt=null,this.setClear(fe)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?it(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(vt){q!==vt&&!U&&(s.depthMask(vt),q=vt)},setFunc:function(vt){if(ft&&(vt=kv[vt]),J!==vt){switch(vt){case Vo:s.depthFunc(s.NEVER);break;case Wo:s.depthFunc(s.ALWAYS);break;case Xo:s.depthFunc(s.LESS);break;case Xi:s.depthFunc(s.LEQUAL);break;case qo:s.depthFunc(s.EQUAL);break;case Yo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case Ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=vt}},setLocked:function(vt){U=vt},setClear:function(vt){xt!==vt&&(ft&&(vt=1-vt),s.clearDepth(vt),xt=vt)},reset:function(){U=!1,q=null,J=null,xt=null,ft=!1}}}function i(){let U=!1,ft=null,q=null,J=null,xt=null,vt=null,kt=null,fe=null,be=null;return{setTest:function(ne){U||(ne?it(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(ne){ft!==ne&&!U&&(s.stencilMask(ne),ft=ne)},setFunc:function(ne,en,mn){(q!==ne||J!==en||xt!==mn)&&(s.stencilFunc(ne,en,mn),q=ne,J=en,xt=mn)},setOp:function(ne,en,mn){(vt!==ne||kt!==en||fe!==mn)&&(s.stencilOp(ne,en,mn),vt=ne,kt=en,fe=mn)},setLocked:function(ne){U=ne},setClear:function(ne){be!==ne&&(s.clearStencil(ne),be=ne)},reset:function(){U=!1,ft=null,q=null,J=null,xt=null,vt=null,kt=null,fe=null,be=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],m=null,v=!1,g=null,p=null,T=null,x=null,_=null,R=null,C=null,w=new Rt(0,0,0),P=0,E=!1,y=null,D=null,H=null,N=null,G=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,V=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=V>=2);let j=null,tt={};const ct=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),yt=new oe().fromArray(ct),Y=new oe().fromArray(At);function at(U,ft,q,J){const xt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(U,vt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<q;kt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(ft+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return vt}const mt={};mt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(Xi),et(!1),dt(ul),it(s.CULL_FACE),A(On);function it(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Ct(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Pt(U,ft){return d[U]!==ft?(s.bindFramebuffer(U,ft),d[U]=ft,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ft),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Lt(U,ft){let q=f,J=!1;if(U){q=h.get(ft),q===void 0&&(q=[],h.set(ft,q));const xt=U.textures;if(q.length!==xt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,kt=xt.length;vt<kt;vt++)q[vt]=s.COLOR_ATTACHMENT0+vt;q.length=xt.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function Xt(U){return m!==U?(s.useProgram(U),m=U,!0):!1}const Z={[ti]:s.FUNC_ADD,[tu]:s.FUNC_SUBTRACT,[eu]:s.FUNC_REVERSE_SUBTRACT};Z[nu]=s.MIN,Z[iu]=s.MAX;const nt={[su]:s.ZERO,[ru]:s.ONE,[ou]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[du]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function A(U,ft,q,J,xt,vt,kt,fe,be,ne){if(U===On){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),U!==Qh){if(U!==g||ne!==E){if((p!==ti||_!==ti)&&(s.blendEquation(s.FUNC_ADD),p=ti,_=ti),ne)switch(U){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dl:s.blendFunc(s.ONE,s.ONE);break;case fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,x=null,R=null,C=null,w.set(0,0,0),P=0,g=U,E=ne}return}xt=xt||ft,vt=vt||q,kt=kt||J,(ft!==p||xt!==_)&&(s.blendEquationSeparate(Z[ft],Z[xt]),p=ft,_=xt),(q!==T||J!==x||vt!==R||kt!==C)&&(s.blendFuncSeparate(nt[q],nt[J],nt[vt],nt[kt]),T=q,x=J,R=vt,C=kt),(fe.equals(w)===!1||be!==P)&&(s.blendColor(fe.r,fe.g,fe.b,be),w.copy(fe),P=be),g=U,E=!1}function bt(U,ft){U.side===le?Ct(s.CULL_FACE):it(s.CULL_FACE);let q=U.side===Ge;ft&&(q=!q),et(q),U.blending===Hi&&U.transparent===!1?A(On):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function dt(U){U!==Jh?(it(s.CULL_FACE),U!==D&&(U===ul?s.cullFace(s.BACK):U===jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),D=U}function lt(U){U!==H&&(L&&s.lineWidth(U),H=U)}function Nt(U,ft,q){U?(it(s.POLYGON_OFFSET_FILL),(N!==ft||G!==q)&&(s.polygonOffset(ft,q),N=ft,G=q)):Ct(s.POLYGON_OFFSET_FILL)}function gt(U){U?it(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function b(U){U===void 0&&(U=s.TEXTURE0+k-1),j!==U&&(s.activeTexture(U),j=U)}function M(U,ft,q){q===void 0&&(j===null?q=s.TEXTURE0+k-1:q=j);let J=tt[q];J===void 0&&(J={type:void 0,texture:void 0},tt[q]=J),(J.type!==U||J.texture!==ft)&&(j!==q&&(s.activeTexture(q),j=q),s.bindTexture(U,ft||mt[U]),J.type=U,J.texture=ft)}function z(){const U=tt[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){yt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function Tt(U){Y.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Kt(U,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let J=q.get(U);J===void 0&&(J=s.getUniformBlockIndex(ft,U.name),q.set(U,J))}function Gt(U,ft){const J=c.get(ft).get(U);l.get(ft)!==J&&(s.uniformBlockBinding(ft,J,U.__bindingPointIndex),l.set(ft,J))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},j=null,tt={},d={},h=new WeakMap,f=[],m=null,v=!1,g=null,p=null,T=null,x=null,_=null,R=null,C=null,w=new Rt(0,0,0),P=0,E=!1,y=null,D=null,H=null,N=null,G=null,yt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Ct,bindFramebuffer:Pt,drawBuffers:Lt,useProgram:Xt,setBlending:A,setMaterial:bt,setFlipSided:et,setCullFace:dt,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:gt,activeTexture:b,bindTexture:M,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:St,texImage3D:Ut,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:Yt,texStorage3D:rt,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Ft,viewport:Tt,reset:ce}}function Gv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,M){return f?new OffscreenCanvas(b,M):Pr("canvas")}function v(b,M,z){let $=1;const Q=gt(b);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const K=Math.floor($*Q.width),wt=Math.floor($*Q.height);d===void 0&&(d=m(K,wt));const ut=M?m(K,wt):d;return ut.width=K,ut.height=wt,ut.getContext("2d").drawImage(b,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+wt+")."),ut}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){s.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(b,M,z,$,Q=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let K=M;if(M===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),M===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),M===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),M===s.RGBA){const wt=Q?Cr:Qt.getTransfer($);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=wt===se?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(b,M){let z;return b?M===null||M===li||M===$i?z=s.DEPTH24_STENCIL8:M===dn?z=s.DEPTH32F_STENCIL8:M===Cs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===li||M===$i?z=s.DEPTH_COMPONENT24:M===dn?z=s.DEPTH_COMPONENT32F:M===Cs&&(z=s.DEPTH_COMPONENT16),z}function R(b,M){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==$e&&b.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function C(b){const M=b.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&u.delete(M)}function w(b){const M=b.target;M.removeEventListener("dispose",w),y(M)}function P(b){const M=n.get(b);if(M.__webglInit===void 0)return;const z=b.source,$=h.get(z);if($){const Q=$[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(b),Object.keys($).length===0&&h.delete(z)}n.remove(b)}function E(b){const M=n.get(b);s.deleteTexture(M.__webglTexture);const z=b.source,$=h.get(z);delete $[M.__cacheKey],o.memory.textures--}function y(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let Q=0;Q<M.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)s.deleteFramebuffer(M.__webglFramebuffer[$]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=b.textures;for(let $=0,Q=z.length;$<Q;$++){const K=n.get(z[$]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[$])}n.remove(b)}let D=0;function H(){D=0}function N(){const b=D;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),D+=1,b}function G(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function k(b,M){const z=n.get(b);if(b.isVideoTexture&&lt(b),b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){const $=b.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,b,M);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function L(b,M){const z=n.get(b);if(b.version>0&&z.__version!==b.version){Y(z,b,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function V(b,M){const z=n.get(b);if(b.version>0&&z.__version!==b.version){Y(z,b,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function O(b,M){const z=n.get(b);if(b.version>0&&z.__version!==b.version){at(z,b,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}const j={[jo]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},tt={[$e]:s.NEAREST,[bu]:s.NEAREST_MIPMAP_NEAREST,[Fs]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},ct={[Ru]:s.NEVER,[Nu]:s.ALWAYS,[Pu]:s.LESS,[lh]:s.LEQUAL,[Iu]:s.EQUAL,[Uu]:s.GEQUAL,[Du]:s.GREATER,[Lu]:s.NOTEQUAL};function At(b,M){if(M.type===dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===un||M.magFilter===Yr||M.magFilter===Fs||M.magFilter===si||M.minFilter===un||M.minFilter===Yr||M.minFilter===Fs||M.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,j[M.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,j[M.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,j[M.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,tt[M.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,tt[M.minFilter]),M.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==Fs&&M.minFilter!==si||M.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function yt(b,M){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",C));const $=M.source;let Q=h.get($);Q===void 0&&(Q={},h.set($,Q));const K=G(M);if(K!==b.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[K].usedTimes++;const wt=Q[b.__cacheKey];wt!==void 0&&(Q[b.__cacheKey].usedTimes--,wt.usedTimes===0&&E(M)),b.__cacheKey=K,b.__webglTexture=Q[K].texture}return z}function Y(b,M,z){let $=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=s.TEXTURE_3D);const Q=yt(b,M),K=M.source;e.bindTexture($,b.__webglTexture,s.TEXTURE0+z);const wt=n.get(K);if(K.version!==wt.__version||Q===!0){e.activeTexture(s.TEXTURE0+z);const ut=Qt.getPrimaries(Qt.workingColorSpace),_t=M.colorSpace===Fn?null:Qt.getPrimaries(M.colorSpace),Yt=M.colorSpace===Fn||ut===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let rt=v(M.image,!1,i.maxTextureSize);rt=Nt(M,rt);const St=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type);let Ft=x(M.internalFormat,St,Ut,M.colorSpace,M.isVideoTexture);At($,M);let Tt;const Kt=M.mipmaps,Gt=M.isVideoTexture!==!0,ce=wt.__version===void 0||Q===!0,U=K.dataReady,ft=R(M,rt);if(M.isDepthTexture)Ft=_(M.format===Ki,M.type),ce&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,Ft,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,rt.width,rt.height,0,St,Ut,null));else if(M.isDataTexture)if(Kt.length>0){Gt&&ce&&e.texStorage2D(s.TEXTURE_2D,ft,Ft,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)Tt=Kt[q],Gt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,St,Ut,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Ft,Tt.width,Tt.height,0,St,Ut,Tt.data);M.generateMipmaps=!1}else Gt?(ce&&e.texStorage2D(s.TEXTURE_2D,ft,Ft,rt.width,rt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Ut,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,rt.width,rt.height,0,St,Ut,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ft,Kt[0].width,Kt[0].height,rt.depth);for(let q=0,J=Kt.length;q<J;q++)if(Tt=Kt[q],M.format!==ln)if(St!==null)if(Gt){if(U)if(M.layerUpdates.size>0){const xt=Ql(Tt.width,Tt.height,M.format,M.type);for(const vt of M.layerUpdates){const kt=Tt.data.subarray(vt*xt/Tt.data.BYTES_PER_ELEMENT,(vt+1)*xt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,vt,Tt.width,Tt.height,1,St,kt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,rt.depth,St,Tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Ft,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,rt.depth,St,Ut,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Ft,Tt.width,Tt.height,rt.depth,0,St,Ut,Tt.data)}else{Gt&&ce&&e.texStorage2D(s.TEXTURE_2D,ft,Ft,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)Tt=Kt[q],M.format!==ln?St!==null?Gt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,St,Ut,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Ft,Tt.width,Tt.height,0,St,Ut,Tt.data)}else if(M.isDataArrayTexture)if(Gt){if(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ft,rt.width,rt.height,rt.depth),U)if(M.layerUpdates.size>0){const q=Ql(rt.width,rt.height,M.format,M.type);for(const J of M.layerUpdates){const xt=rt.data.subarray(J*q/rt.data.BYTES_PER_ELEMENT,(J+1)*q/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,St,Ut,xt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Ut,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,rt.width,rt.height,rt.depth,0,St,Ut,rt.data);else if(M.isData3DTexture)Gt?(ce&&e.texStorage3D(s.TEXTURE_3D,ft,Ft,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Ut,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,rt.width,rt.height,rt.depth,0,St,Ut,rt.data);else if(M.isFramebufferTexture){if(ce)if(Gt)e.texStorage2D(s.TEXTURE_2D,ft,Ft,rt.width,rt.height);else{let q=rt.width,J=rt.height;for(let xt=0;xt<ft;xt++)e.texImage2D(s.TEXTURE_2D,xt,Ft,q,J,0,St,Ut,null),q>>=1,J>>=1}}else if(Kt.length>0){if(Gt&&ce){const q=gt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,ft,Ft,q.width,q.height)}for(let q=0,J=Kt.length;q<J;q++)Tt=Kt[q],Gt?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,St,Ut,Tt):e.texImage2D(s.TEXTURE_2D,q,Ft,St,Ut,Tt);M.generateMipmaps=!1}else if(Gt){if(ce){const q=gt(rt);e.texStorage2D(s.TEXTURE_2D,ft,Ft,q.width,q.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Ut,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,St,Ut,rt);g(M)&&p($),wt.__version=K.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function at(b,M,z){if(M.image.length!==6)return;const $=yt(b,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+z);const K=n.get(Q);if(Q.version!==K.__version||$===!0){e.activeTexture(s.TEXTURE0+z);const wt=Qt.getPrimaries(Qt.workingColorSpace),ut=M.colorSpace===Fn?null:Qt.getPrimaries(M.colorSpace),_t=M.colorSpace===Fn||wt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let J=0;J<6;J++)!Yt&&!rt?St[J]=v(M.image[J],!0,i.maxCubemapSize):St[J]=rt?M.image[J].image:M.image[J],St[J]=Nt(M,St[J]);const Ut=St[0],Ft=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type),Kt=x(M.internalFormat,Ft,Tt,M.colorSpace),Gt=M.isVideoTexture!==!0,ce=K.__version===void 0||$===!0,U=Q.dataReady;let ft=R(M,Ut);At(s.TEXTURE_CUBE_MAP,M);let q;if(Yt){Gt&&ce&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Kt,Ut.width,Ut.height);for(let J=0;J<6;J++){q=St[J].mipmaps;for(let xt=0;xt<q.length;xt++){const vt=q[xt];M.format!==ln?Ft!==null?Gt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,vt.width,vt.height,Ft,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Kt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,vt.width,vt.height,Ft,Tt,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Kt,vt.width,vt.height,0,Ft,Tt,vt.data)}}}else{if(q=M.mipmaps,Gt&&ce){q.length>0&&ft++;const J=gt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(rt){Gt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St[J].width,St[J].height,Ft,Tt,St[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,St[J].width,St[J].height,0,Ft,Tt,St[J].data);for(let xt=0;xt<q.length;xt++){const kt=q[xt].image[J].image;Gt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,kt.width,kt.height,Ft,Tt,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Kt,kt.width,kt.height,0,Ft,Tt,kt.data)}}else{Gt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ft,Tt,St[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Ft,Tt,St[J]);for(let xt=0;xt<q.length;xt++){const vt=q[xt];Gt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Ft,Tt,vt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Kt,Ft,Tt,vt.image[J])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),K.__version=Q.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function mt(b,M,z,$,Q,K){const wt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),_t=x(z.internalFormat,wt,ut,z.colorSpace),Yt=n.get(M),rt=n.get(z);if(rt.__renderTarget=M,!Yt.__hasExternalTextures){const St=Math.max(1,M.width>>K),Ut=Math.max(1,M.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,_t,St,Ut,M.depth,0,wt,ut,null):e.texImage2D(Q,K,_t,St,Ut,0,wt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),dt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,rt.__webglTexture,0,et(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,rt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(b,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,b),M.depthBuffer){const $=M.depthTexture,Q=$&&$.isDepthTexture?$.type:null,K=_(M.stencilBuffer,Q),wt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=et(M);dt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,K,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,b)}else{const $=M.textures;for(let Q=0;Q<$.length;Q++){const K=$[Q],wt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),_t=x(K.internalFormat,wt,ut,K.colorSpace),Yt=et(M);z&&dt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,_t,M.width,M.height):dt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,_t,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_t,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);const Q=$.__webglTexture,K=et(M);if(M.depthTexture.format===Gi)dt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===Ki)dt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Pt(b){const M=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const $=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=$}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ct(M.__webglFramebuffer,b)}else if(z){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=s.createRenderbuffer(),it(M.__webglDepthbuffer[$],b,!1);else{const Q=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),it(M.__webglDepthbuffer,b,!1);else{const $=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(b,M,z){const $=n.get(b);M!==void 0&&mt($.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Pt(b)}function Xt(b){const M=b.texture,z=n.get(b),$=n.get(M);b.addEventListener("dispose",w);const Q=b.textures,K=b.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=M.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let _t=0;_t<M.mipmaps.length;_t++)z.__webglFramebuffer[ut][_t]=s.createFramebuffer()}else z.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)z.__webglFramebuffer[ut]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ut=0,_t=Q.length;ut<_t;ut++){const Yt=n.get(Q[ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&dt(b)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){const _t=Q[ut];z.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Yt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),St=x(_t.internalFormat,Yt,rt,_t.colorSpace,b.isXRRenderTarget===!0),Ut=et(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,St,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),it(z.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),At(s.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)mt(z.__webglFramebuffer[ut][_t],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else mt(z.__webglFramebuffer[ut],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,_t=Q.length;ut<_t;ut++){const Yt=Q[ut],rt=n.get(Yt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),At(s.TEXTURE_2D,Yt),mt(z.__webglFramebuffer,b,Yt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),g(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ut=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,$.__webglTexture),At(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)mt(z.__webglFramebuffer[_t],b,M,s.COLOR_ATTACHMENT0,ut,_t);else mt(z.__webglFramebuffer,b,M,s.COLOR_ATTACHMENT0,ut,0);g(M)&&p(ut),e.unbindTexture()}b.depthBuffer&&Pt(b)}function Z(b){const M=b.textures;for(let z=0,$=M.length;z<$;z++){const Q=M[z];if(g(Q)){const K=T(b),wt=n.get(Q).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const nt=[],A=[];function bt(b){if(b.samples>0){if(dt(b)===!1){const M=b.textures,z=b.width,$=b.height;let Q=s.COLOR_BUFFER_BIT;const K=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(b),ut=M.length>1;if(ut)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const Yt=n.get(M[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,z,$,0,0,z,$,Q,s.NEAREST),l===!0&&(nt.length=0,A.length=0,nt.push(s.COLOR_ATTACHMENT0+_t),b.depthBuffer&&b.resolveDepthBuffer===!1&&(nt.push(K),A.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const Yt=n.get(M[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function et(b){return Math.min(i.maxSamples,b.samples)}function dt(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function lt(b){const M=o.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function Nt(b,M){const z=b.colorSpace,$=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==Zi&&z!==Fn&&(Qt.getTransfer(z)===se?($!==ln||Q!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function gt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=H,this.setTexture2D=k,this.setTexture2DArray=L,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=Lt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=dt}function Vv(s,t){function e(n,i=Fn){let r;const o=Qt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===th)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.BYTE;if(n===Qc)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===eh)return s.ALPHA;if(n===nh)return s.RGB;if(n===ln)return s.RGBA;if(n===ih)return s.LUMINANCE;if(n===sh)return s.LUMINANCE_ALPHA;if(n===Gi)return s.DEPTH_COMPONENT;if(n===Ki)return s.DEPTH_STENCIL;if(n===Va)return s.RED;if(n===Wa)return s.RED_INTEGER;if(n===rh)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===xr||n===_r||n===yr||n===Mr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===Ma||n===Sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===Ta||n===Ea||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Wv={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`;class Yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Re,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends ji{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const v=new Yv,g=e.getContextAttributes();let p=null,T=null;const x=[],_=[],R=new ot;let C=null;const w=new Ye;w.viewport=new oe;const P=new Ye;P.viewport=new oe;const E=[w,P],y=new mf;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=x[Y];return at===void 0&&(at=new Ro,x[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=x[Y];return at===void 0&&(at=new Ro,x[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=x[Y];return at===void 0&&(at=new Ro,x[Y]=at),at.getHandSpace()};function N(Y){const at=_.indexOf(Y.inputSource);if(at===-1)return;const mt=x[at];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",k);for(let Y=0;Y<x.length;Y++){const at=_[Y];at!==null&&(_[Y]=null,x[Y].disconnect(at))}D=null,H=null,v.reset(),t.setRenderTarget(p),f=null,h=null,d=null,i=null,T=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let mt=null,it=null,Ct=null;g.depth&&(Ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Ki:Gi,it=g.stencil?$i:li);const Pt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(Pt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new ci(h.textureWidth,h.textureHeight,{format:ln,type:Rn,depthTexture:new yh(h.textureWidth,h.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ci(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(Y){for(let at=0;at<Y.removed.length;at++){const mt=Y.removed[at],it=_.indexOf(mt);it>=0&&(_[it]=null,x[it].disconnect(mt))}for(let at=0;at<Y.added.length;at++){const mt=Y.added[at];let it=_.indexOf(mt);if(it===-1){for(let Pt=0;Pt<x.length;Pt++)if(Pt>=_.length){_.push(mt),it=Pt;break}else if(_[Pt]===null){_[Pt]=mt,it=Pt;break}if(it===-1)break}const Ct=x[it];Ct&&Ct.connect(mt)}}const L=new I,V=new I;function O(Y,at,mt){L.setFromMatrixPosition(at.matrixWorld),V.setFromMatrixPosition(mt.matrixWorld);const it=L.distanceTo(V),Ct=at.projectionMatrix.elements,Pt=mt.projectionMatrix.elements,Lt=Ct[14]/(Ct[10]-1),Xt=Ct[14]/(Ct[10]+1),Z=(Ct[9]+1)/Ct[5],nt=(Ct[9]-1)/Ct[5],A=(Ct[8]-1)/Ct[0],bt=(Pt[8]+1)/Pt[0],et=Lt*A,dt=Lt*bt,lt=it/(-A+bt),Nt=lt*-A;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const gt=Lt+lt,b=Xt+lt,M=et-Nt,z=dt+(it-Nt),$=Z*Xt/b*gt,Q=nt*Xt/b*gt;Y.projectionMatrix.makePerspective(M,z,$,Q,gt,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let at=Y.near,mt=Y.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),y.near=P.near=w.near=at,y.far=P.far=w.far=mt,(D!==y.near||H!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,H=y.far),w.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,y.layers.mask=w.layers.mask|P.layers.mask;const it=Y.parent,Ct=y.cameras;j(y,it);for(let Pt=0;Pt<Ct.length;Pt++)j(Ct[Pt],it);Ct.length===2?O(y,w,P):y.projectionMatrix.copy(w.projectionMatrix),tt(Y,y,it)};function tt(Y,at,mt){mt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ct=null;function At(Y,at){if(u=at.getViewerPose(c||o),m=at,u!==null){const mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let it=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let Pt=0;Pt<mt.length;Pt++){const Lt=mt[Pt];let Xt=null;if(f!==null)Xt=f.getViewport(Lt);else{const nt=d.getViewSubImage(h,Lt);Xt=nt.viewport,Pt===0&&(t.setRenderTargetTextures(T,nt.colorTexture,h.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(T))}let Z=E[Pt];Z===void 0&&(Z=new Ye,Z.layers.enable(Pt),Z.viewport=new oe,E[Pt]=Z),Z.matrix.fromArray(Lt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Lt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Pt===0&&(y.matrix.copy(Z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(Z)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Pt=d.getDepthInformation(mt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,i.renderState)}}for(let mt=0;mt<x.length;mt++){const it=_[mt],Ct=x[mt];it!==null&&Ct!==void 0&&Ct.update(it,at,c||o)}ct&&ct(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}const yt=new Lh;yt.setAnimationLoop(At),this.setAnimationLoop=function(Y){ct=Y},this.dispose=function(){}}}const jn=new cn,Kv=new Jt;function Zv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,T,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ge&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ge&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const T=t.get(p),x=T.envMap,_=T.envMapRotation;x&&(g.envMap.value=x,jn.copy(_),jn.x*=-1,jn.y*=-1,jn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(jn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,x){const _=x.program;n.uniformBlockBinding(T,_)}function c(T,x){let _=i[T.id];_===void 0&&(m(T),_=u(T),i[T.id]=_,T.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(T,R);const C=t.render.frame;r[T.id]!==C&&(h(T),r[T.id]=C)}function u(T){const x=d();T.__bindingPointIndex=x;const _=s.createBuffer(),R=T.__size,C=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const x=i[T.id],_=T.uniforms,R=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let C=0,w=_.length;C<w;C++){const P=Array.isArray(_[C])?_[C]:[_[C]];for(let E=0,y=P.length;E<y;E++){const D=P[E];if(f(D,C,E,R)===!0){const H=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let k=0;k<N.length;k++){const L=N[k],V=v(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,H+G,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,G),G+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(T,x,_,R){const C=T.value,w=x+"_"+_;if(R[w]===void 0)return typeof C=="number"||typeof C=="boolean"?R[w]=C:R[w]=C.clone(),!0;{const P=R[w];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[w]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function m(T){const x=T.uniforms;let _=0;const R=16;for(let w=0,P=x.length;w<P;w++){const E=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,D=E.length;y<D;y++){const H=E[y],N=Array.isArray(H.value)?H.value:[H.value];for(let G=0,k=N.length;G<k;G++){const L=N[G],V=v(L),O=_%R,j=O%V.boundary,tt=O+j;_+=j,tt!==0&&R-tt<V.storage&&(_+=R-tt),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=V.storage}}}const C=_%R;return C>0&&(_+=R-C),T.__size=_,T.__cache={},this}function v(T){const x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function g(T){const x=T.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class jv{constructor(t={}){const{canvas:e=ju(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const T=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=zn,this.toneMappingExposure=1;const _=this;let R=!1,C=0,w=0,P=null,E=-1,y=null;const D=new oe,H=new oe;let N=null;const G=new Rt(0);let k=0,L=e.width,V=e.height,O=1,j=null,tt=null;const ct=new oe(0,0,L,V),At=new oe(0,0,L,V);let yt=!1;const Y=new kr;let at=!1,mt=!1;this.transmissionResolutionScale=1;const it=new Jt,Ct=new Jt,Pt=new I,Lt=new oe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function nt(){return P===null?O:1}let A=n;function bt(S,B){return e.getContext(S,B)}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),A===null){const B="webgl2";if(A=bt(B,S),A===null)throw bt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,dt,lt,Nt,gt,b,M,z,$,Q,K,wt,ut,_t,Yt,rt,St,Ut,Ft,Tt,Kt,Gt,ce,U;function ft(){et=new ag(A),et.init(),Gt=new Vv(A,et),dt=new eg(A,et,t,Gt),lt=new Hv(A,et),dt.reverseDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),Nt=new hg(A),gt=new Cv,b=new Gv(A,et,lt,gt,dt,Gt,Nt),M=new ig(_),z=new og(_),$=new vf(A),ce=new Qm(A,$),Q=new lg(A,$,Nt,ce),K=new dg(A,Q,$,Nt),Ft=new ug(A,dt,b),rt=new ng(gt),wt=new Av(_,M,z,et,dt,ce,rt),ut=new Zv(_,gt),_t=new Pv,Yt=new Bv(et),Ut=new jm(_,M,z,lt,K,f,l),St=new zv(_,K,dt),U=new Jv(A,Nt,dt,lt),Tt=new tg(A,et,Nt),Kt=new cg(A,et,Nt),Nt.programs=wt.programs,_.capabilities=dt,_.extensions=et,_.properties=gt,_.renderLists=_t,_.shadowMap=St,_.state=lt,_.info=Nt}ft();const q=new $v(_,A);this.xr=q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(L,V,!1))},this.getSize=function(S){return S.set(L,V)},this.setSize=function(S,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=S,V=B,e.width=Math.floor(S*O),e.height=Math.floor(B*O),W===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(L*O,V*O).floor()},this.setDrawingBufferSize=function(S,B,W){L=S,V=B,O=W,e.width=Math.floor(S*W),e.height=Math.floor(B*W),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(ct)},this.setViewport=function(S,B,W,X){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,B,W,X),lt.viewport(D.copy(ct).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(At)},this.setScissor=function(S,B,W,X){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,B,W,X),lt.scissor(H.copy(At).multiplyScalar(O).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){lt.setScissorTest(yt=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){tt=S},this.getClearColor=function(S){return S.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(S=!0,B=!0,W=!0){let X=0;if(S){let F=!1;if(P!==null){const st=P.texture.format;F=st===qa||st===Xa||st===Wa}if(F){const st=P.texture.type,pt=st===Rn||st===li||st===Cs||st===$i||st===Ha||st===Ga,Mt=Ut.getClearColor(),Et=Ut.getClearAlpha(),Ot=Mt.r,zt=Mt.g,It=Mt.b;pt?(m[0]=Ot,m[1]=zt,m[2]=It,m[3]=Et,A.clearBufferuiv(A.COLOR,0,m)):(v[0]=Ot,v[1]=zt,v[2]=It,v[3]=Et,A.clearBufferiv(A.COLOR,0,v))}else X|=A.COLOR_BUFFER_BIT}B&&(X|=A.DEPTH_BUFFER_BIT),W&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ut.dispose(),_t.dispose(),Yt.dispose(),gt.dispose(),M.dispose(),z.dispose(),K.dispose(),ce.dispose(),U.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",sl),q.removeEventListener("sessionend",rl),Xn.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Nt.autoReset,B=St.enabled,W=St.autoUpdate,X=St.needsUpdate,F=St.type;ft(),Nt.autoReset=S,St.enabled=B,St.autoUpdate=W,St.needsUpdate=X,St.type=F}function vt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){const B=S.target;B.removeEventListener("dispose",kt),fe(B)}function fe(S){be(S),gt.remove(S)}function be(S){const B=gt.get(S).programs;B!==void 0&&(B.forEach(function(W){wt.releaseProgram(W)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,X,F,st){B===null&&(B=Xt);const pt=F.isMesh&&F.matrixWorld.determinant()<0,Mt=Xh(S,B,W,X,F);lt.setMaterial(X,pt);let Et=W.index,Ot=1;if(X.wireframe===!0){if(Et=Q.getWireframeAttribute(W),Et===void 0)return;Ot=2}const zt=W.drawRange,It=W.attributes.position;let Zt=zt.start*Ot,te=(zt.start+zt.count)*Ot;st!==null&&(Zt=Math.max(Zt,st.start*Ot),te=Math.min(te,(st.start+st.count)*Ot)),Et!==null?(Zt=Math.max(Zt,0),te=Math.min(te,Et.count)):It!=null&&(Zt=Math.max(Zt,0),te=Math.min(te,It.count));const xe=te-Zt;if(xe<0||xe===1/0)return;ce.setup(F,X,Mt,W,Et);let pe,jt=Tt;if(Et!==null&&(pe=$.get(Et),jt=Kt,jt.setIndex(pe)),F.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*nt()),jt.setMode(A.LINES)):jt.setMode(A.TRIANGLES);else if(F.isLine){let Dt=X.linewidth;Dt===void 0&&(Dt=1),lt.setLineWidth(Dt*nt()),F.isLineSegments?jt.setMode(A.LINES):F.isLineLoop?jt.setMode(A.LINE_LOOP):jt.setMode(A.LINE_STRIP)}else F.isPoints?jt.setMode(A.POINTS):F.isSprite&&jt.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Dt=F._multiDrawStarts,Ee=F._multiDrawCounts,ee=F._multiDrawCount,nn=Et?$.get(Et).bytesPerElement:1,di=gt.get(X).currentProgram.getUniforms();for(let Ve=0;Ve<ee;Ve++)di.setValue(A,"_gl_DrawID",Ve),jt.render(Dt[Ve]/nn,Ee[Ve])}else if(F.isInstancedMesh)jt.renderInstances(Zt,xe,F.count);else if(W.isInstancedBufferGeometry){const Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Dt);jt.renderInstances(Zt,xe,Ee)}else jt.render(Zt,xe)};function ne(S,B,W){S.transparent===!0&&S.side===le&&S.forceSinglePass===!1?(S.side=Ge,S.needsUpdate=!0,Bs(S,B,W),S.side=Gn,S.needsUpdate=!0,Bs(S,B,W),S.side=le):Bs(S,B,W)}this.compile=function(S,B,W=null){W===null&&(W=S),p=Yt.get(W),p.init(B),x.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==W&&S.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const st=F.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){const Mt=st[pt];ne(Mt,W,F),X.add(Mt)}else ne(st,W,F),X.add(st)}),x.pop(),p=null,X},this.compileAsync=function(S,B,W=null){const X=this.compile(S,B,W);return new Promise(F=>{function st(){if(X.forEach(function(pt){gt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){F(S);return}setTimeout(st,10)}et.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let en=null;function mn(S){en&&en(S)}function sl(){Xn.stop()}function rl(){Xn.start()}const Xn=new Lh;Xn.setAnimationLoop(mn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(S){en=S,q.setAnimationLoop(S),S===null?Xn.stop():Xn.start()},q.addEventListener("sessionstart",sl),q.addEventListener("sessionend",rl),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,P),p=Yt.get(S,x.length),p.init(B),x.push(p),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),mt=this.localClippingEnabled,at=rt.init(this.clippingPlanes,mt),g=_t.get(S,T.length),g.init(),T.push(g),q.enabled===!0&&q.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&Xr(st,B,-1/0,_.sortObjects)}Xr(S,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(j,tt),Z=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Z&&Ut.addToRenderList(g,S),this.info.render.frame++,at===!0&&rt.beginShadows();const W=p.state.shadowsArray;St.render(W,S,B),at===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(p.setupLights(),B.isArrayCamera){const st=B.cameras;if(F.length>0)for(let pt=0,Mt=st.length;pt<Mt;pt++){const Et=st[pt];al(X,F,S,Et)}Z&&Ut.render(S);for(let pt=0,Mt=st.length;pt<Mt;pt++){const Et=st[pt];ol(g,S,Et,Et.viewport)}}else F.length>0&&al(X,F,S,B),Z&&Ut.render(S),ol(g,S,B);P!==null&&w===0&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,B),ce.resetDefaultState(),E=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],at===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Xr(S,B,W,X){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){X&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct);const pt=K.update(S),Mt=S.material;Mt.visible&&g.push(S,pt,Mt,W,Lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const pt=K.update(S),Mt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Lt.copy(pt.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),Array.isArray(Mt)){const Et=pt.groups;for(let Ot=0,zt=Et.length;Ot<zt;Ot++){const It=Et[Ot],Zt=Mt[It.materialIndex];Zt&&Zt.visible&&g.push(S,pt,Zt,W,Lt.z,It)}}else Mt.visible&&g.push(S,pt,Mt,W,Lt.z,null)}}const st=S.children;for(let pt=0,Mt=st.length;pt<Mt;pt++)Xr(st[pt],B,W,X)}function ol(S,B,W,X){const F=S.opaque,st=S.transmissive,pt=S.transparent;p.setupLightsView(W),at===!0&&rt.setGlobalState(_.clippingPlanes,W),X&&lt.viewport(D.copy(X)),F.length>0&&Ns(F,B,W),st.length>0&&Ns(st,B,W),pt.length>0&&Ns(pt,B,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function al(S,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ci(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ls:Rn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const st=p.state.transmissionRenderTarget[X.id],pt=X.viewport||D;st.setSize(pt.z*_.transmissionResolutionScale,pt.w*_.transmissionResolutionScale);const Mt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(G),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Z&&Ut.render(W);const Et=_.toneMapping;_.toneMapping=zn;const Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),at===!0&&rt.setGlobalState(_.clippingPlanes,X),Ns(S,W,X),b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st),et.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let It=0,Zt=B.length;It<Zt;It++){const te=B[It],xe=te.object,pe=te.geometry,jt=te.material,Dt=te.group;if(jt.side===le&&xe.layers.test(X.layers)){const Ee=jt.side;jt.side=Ge,jt.needsUpdate=!0,ll(xe,W,X,pe,jt,Dt),jt.side=Ee,jt.needsUpdate=!0,zt=!0}}zt===!0&&(b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st))}_.setRenderTarget(Mt),_.setClearColor(G,k),Ot!==void 0&&(X.viewport=Ot),_.toneMapping=Et}function Ns(S,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let F=0,st=S.length;F<st;F++){const pt=S[F],Mt=pt.object,Et=pt.geometry,Ot=X===null?pt.material:X,zt=pt.group;Mt.layers.test(W.layers)&&ll(Mt,B,W,Et,Ot,zt)}}function ll(S,B,W,X,F,st){S.onBeforeRender(_,B,W,X,F,st),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,B,W,X,S,st),F.transparent===!0&&F.side===le&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,_.renderBufferDirect(W,B,X,F,S,st),F.side=Gn,F.needsUpdate=!0,_.renderBufferDirect(W,B,X,F,S,st),F.side=le):_.renderBufferDirect(W,B,X,F,S,st),S.onAfterRender(_,B,W,X,F,st)}function Bs(S,B,W){B.isScene!==!0&&(B=Xt);const X=gt.get(S),F=p.state.lights,st=p.state.shadowsArray,pt=F.state.version,Mt=wt.getParameters(S,F.state,st,B,W),Et=wt.getProgramCacheKey(Mt);let Ot=X.programs;X.environment=S.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(S.isMeshStandardMaterial?z:M).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",kt),Ot=new Map,X.programs=Ot);let zt=Ot.get(Et);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===pt)return hl(S,Mt),zt}else Mt.uniforms=wt.getUniforms(S),S.onBeforeCompile(Mt,_),zt=wt.acquireProgram(Mt,Et),Ot.set(Et,zt),X.uniforms=Mt.uniforms;const It=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=rt.uniform),hl(S,Mt),X.needsLights=Yh(S),X.lightsStateVersion=pt,X.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function cl(S){if(S.uniformsList===null){const B=S.currentProgram.getUniforms();S.uniformsList=Tr.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function hl(S,B){const W=gt.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Xh(S,B,W,X,F){B.isScene!==!0&&(B=Xt),b.resetTextureUnits();const st=B.fog,pt=X.isMeshStandardMaterial?B.environment:null,Mt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,Et=(X.isMeshStandardMaterial?z:M).get(X.envMap||pt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,te=!!W.morphAttributes.color;let xe=zn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=_.toneMapping);const pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=pe!==void 0?pe.length:0,Dt=gt.get(X),Ee=p.state.lights;if(at===!0&&(mt===!0||S!==y)){const Ie=S===y&&X.id===E;rt.setState(X,S,Ie)}let ee=!1;X.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ee.state.version||Dt.outputColorSpace!==Mt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Et||X.fog===!0&&Dt.fog!==st||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==rt.numPlanes||Dt.numIntersection!==rt.numIntersection)||Dt.vertexAlphas!==Ot||Dt.vertexTangents!==zt||Dt.morphTargets!==It||Dt.morphNormals!==Zt||Dt.morphColors!==te||Dt.toneMapping!==xe||Dt.morphTargetsCount!==jt)&&(ee=!0):(ee=!0,Dt.__version=X.version);let nn=Dt.currentProgram;ee===!0&&(nn=Bs(X,B,F));let di=!1,Ve=!1,es=!1;const ue=nn.getUniforms(),Ze=Dt.uniforms;if(lt.useProgram(nn.program)&&(di=!0,Ve=!0,es=!0),X.id!==E&&(E=X.id,Ve=!0),di||y!==S){lt.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),td(it),ed(it),ue.setValue(A,"projectionMatrix",it)):ue.setValue(A,"projectionMatrix",S.projectionMatrix),ue.setValue(A,"viewMatrix",S.matrixWorldInverse);const ze=ue.map.cameraPosition;ze!==void 0&&ze.setValue(A,Pt.setFromMatrixPosition(S.matrixWorld)),dt.logarithmicDepthBuffer&&ue.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Ve=!0,es=!0)}if(F.isSkinnedMesh){ue.setOptional(A,F,"bindMatrix"),ue.setOptional(A,F,"bindMatrixInverse");const Ie=F.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ue.setValue(A,"boneTexture",Ie.boneTexture,b))}F.isBatchedMesh&&(ue.setOptional(A,F,"batchingTexture"),ue.setValue(A,"batchingTexture",F._matricesTexture,b),ue.setOptional(A,F,"batchingIdTexture"),ue.setValue(A,"batchingIdTexture",F._indirectTexture,b),ue.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&ue.setValue(A,"batchingColorTexture",F._colorsTexture,b));const Je=W.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Ft.update(F,W,nn),(Ve||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,ue.setValue(A,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ze.envMap.value=Et,Ze.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Ze.envMapIntensity.value=B.environmentIntensity),Ve&&(ue.setValue(A,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&qh(Ze,es),st&&X.fog===!0&&ut.refreshFogUniforms(Ze,st),ut.refreshMaterialUniforms(Ze,X,O,V,p.state.transmissionRenderTarget[S.id]),Tr.upload(A,cl(Dt),Ze,b)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Tr.upload(A,cl(Dt),Ze,b),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(A,"center",F.center),ue.setValue(A,"modelViewMatrix",F.modelViewMatrix),ue.setValue(A,"normalMatrix",F.normalMatrix),ue.setValue(A,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ie=X.uniformsGroups;for(let ze=0,qr=Ie.length;ze<qr;ze++){const qn=Ie[ze];U.update(qn,nn),U.bind(qn,nn)}}return nn}function qh(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Yh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,B,W){gt.get(S.texture).__webglTexture=B,gt.get(S.depthTexture).__webglTexture=W;const X=gt.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){const W=gt.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const $h=A.createFramebuffer();this.setRenderTarget=function(S,B=0,W=0){P=S,C=B,w=W;let X=!0,F=null,st=!1,pt=!1;if(S){const Et=gt.get(S);if(Et.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)b.setupRenderTarget(S);else if(Et.__hasExternalTextures)b.rebindTextures(S,gt.get(S.texture).__webglTexture,gt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const It=S.depthTexture;if(Et.__boundDepthTexture!==It){if(It!==null&&gt.has(It)&&(S.width!==It.image.width||S.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(S)}}const Ot=S.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);const zt=gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?F=zt[B][W]:F=zt[B],st=!0):S.samples>0&&b.useMultisampledRTT(S)===!1?F=gt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?F=zt[W]:F=zt,D.copy(S.viewport),H.copy(S.scissor),N=S.scissorTest}else D.copy(ct).multiplyScalar(O).floor(),H.copy(At).multiplyScalar(O).floor(),N=yt;if(W!==0&&(F=$h),lt.bindFramebuffer(A.FRAMEBUFFER,F)&&X&&lt.drawBuffers(S,F),lt.viewport(D),lt.scissor(H),lt.setScissorTest(N),st){const Et=gt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,W)}else if(pt){const Et=gt.get(S.texture),Ot=B;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Et.__webglTexture,W,Ot)}else if(S!==null&&W!==0){const Et=gt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Et.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(S,B,W,X,F,st,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){lt.bindFramebuffer(A.FRAMEBUFFER,Mt);try{const Et=S.texture,Ot=Et.format,zt=Et.type;if(!dt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-X&&W>=0&&W<=S.height-F&&A.readPixels(B,W,X,F,Gt.convert(Ot),Gt.convert(zt),st)}finally{const Et=P!==null?gt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,X,F,st,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const Et=S.texture,Ot=Et.format,zt=Et.type;if(!dt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-X&&W>=0&&W<=S.height-F){lt.bindFramebuffer(A.FRAMEBUFFER,Mt);const It=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,It),A.bufferData(A.PIXEL_PACK_BUFFER,st.byteLength,A.STREAM_READ),A.readPixels(B,W,X,F,Gt.convert(Ot),Gt.convert(zt),0);const Zt=P!==null?gt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Zt);const te=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Qu(A,te,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,It),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,st),A.deleteBuffer(It),A.deleteSync(te),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,W=0){S.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(S.image.width*X),st=Math.floor(S.image.height*X),pt=B!==null?B.x:0,Mt=B!==null?B.y:0;b.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,pt,Mt,F,st),lt.unbindTexture()};const Kh=A.createFramebuffer(),Zh=A.createFramebuffer();this.copyTextureToTexture=function(S,B,W=null,X=null,F=0,st=null){S.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],B=arguments[2],st=arguments[3]||0,W=null),st===null&&(F!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=F,F=0):st=0);let pt,Mt,Et,Ot,zt,It,Zt,te,xe;const pe=S.isCompressedTexture?S.mipmaps[st]:S.image;if(W!==null)pt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,zt=W.min.y,It=W.isBox3?W.min.z:0;else{const Je=Math.pow(2,-F);pt=Math.floor(pe.width*Je),Mt=Math.floor(pe.height*Je),S.isDataArrayTexture?Et=pe.depth:S.isData3DTexture?Et=Math.floor(pe.depth*Je):Et=1,Ot=0,zt=0,It=0}X!==null?(Zt=X.x,te=X.y,xe=X.z):(Zt=0,te=0,xe=0);const jt=Gt.convert(B.format),Dt=Gt.convert(B.type);let Ee;B.isData3DTexture?(b.setTexture3D(B,0),Ee=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(b.setTexture2DArray(B,0),Ee=A.TEXTURE_2D_ARRAY):(b.setTexture2D(B,0),Ee=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);const ee=A.getParameter(A.UNPACK_ROW_LENGTH),nn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),di=A.getParameter(A.UNPACK_SKIP_PIXELS),Ve=A.getParameter(A.UNPACK_SKIP_ROWS),es=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ot),A.pixelStorei(A.UNPACK_SKIP_ROWS,zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,It);const ue=S.isDataArrayTexture||S.isData3DTexture,Ze=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){const Je=gt.get(S),Ie=gt.get(B),ze=gt.get(Je.__renderTarget),qr=gt.get(Ie.__renderTarget);lt.bindFramebuffer(A.READ_FRAMEBUFFER,ze.__webglFramebuffer),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let qn=0;qn<Et;qn++)ue&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(S).__webglTexture,F,It+qn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(B).__webglTexture,st,xe+qn)),A.blitFramebuffer(Ot,zt,pt,Mt,Zt,te,pt,Mt,A.DEPTH_BUFFER_BIT,A.NEAREST);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||gt.has(S)){const Je=gt.get(S),Ie=gt.get(B);lt.bindFramebuffer(A.READ_FRAMEBUFFER,Kh),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Zh);for(let ze=0;ze<Et;ze++)ue?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,F,It+ze):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,F),Ze?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.__webglTexture,st,xe+ze):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ie.__webglTexture,st),F!==0?A.blitFramebuffer(Ot,zt,pt,Mt,Zt,te,pt,Mt,A.COLOR_BUFFER_BIT,A.NEAREST):Ze?A.copyTexSubImage3D(Ee,st,Zt,te,xe+ze,Ot,zt,pt,Mt):A.copyTexSubImage2D(Ee,st,Zt,te,Ot,zt,pt,Mt);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ze?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Ee,st,Zt,te,xe,pt,Mt,Et,jt,Dt,pe.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(Ee,st,Zt,te,xe,pt,Mt,Et,jt,pe.data):A.texSubImage3D(Ee,st,Zt,te,xe,pt,Mt,Et,jt,Dt,pe):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,st,Zt,te,pt,Mt,jt,Dt,pe.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,st,Zt,te,pe.width,pe.height,jt,pe.data):A.texSubImage2D(A.TEXTURE_2D,st,Zt,te,pt,Mt,jt,Dt,pe);A.pixelStorei(A.UNPACK_ROW_LENGTH,ee),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,nn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,di),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ve),A.pixelStorei(A.UNPACK_SKIP_IMAGES,es),st===0&&B.generateMipmaps&&A.generateMipmap(Ee),lt.unbindTexture()},this.copyTextureToTexture3D=function(S,B,W=null,X=null,F=0){return S.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,S=arguments[2],B=arguments[3],F=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,W,X,F)},this.initRenderTarget=function(S){gt.get(S).__webglFramebuffer===void 0&&b.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?b.setTextureCube(S,0):S.isData3DTexture?b.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?b.setTexture2DArray(S,0):b.setTexture2D(S,0),lt.unbindTexture()},this.resetState=function(){C=0,w=0,P=null,lt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const me=1,Qv=.045,Oe=me-Qv,Fe=.42,La=Math.sqrt(3);function Hn(s,t,e=me){const n=e*(1.5*s),i=e*(La*.5*s+La*t);return{x:n,z:i}}function ws(s,t,e=me){const n=.6666666666666666*s/e,i=(-1/3*s+La/3*t)/e;return Oh(n,i,-n-i)}function Oh(s,t,e){let n=Math.round(s),i=Math.round(t);const r=Math.round(e),o=Math.abs(n-s),a=Math.abs(i-t),l=Math.abs(r-e);return o>a&&o>l?n=-i-r:a>l&&(i=-n-r),{q:n,r:i}}function ve(s,t){return`${s},${t}`}function As(s,t){const e=s.q-t.q,n=s.r-t.r;return(Math.abs(e)+Math.abs(e+n)+Math.abs(n))*.5}const oi=[{q:1,r:0},{q:1,r:-1},{q:0,r:-1},{q:-1,r:0},{q:-1,r:1},{q:0,r:1}];function Br(s,t){const e=Math.max(1,Math.round(As(s,t))),n=[],i=-s.q-s.r,r=-t.q-t.r;for(let o=0;o<=e;o++){const a=o/e,l=s.q+(t.q-s.q)*a+1e-6,c=s.r+(t.r-s.r)*a+1e-6,u=i+(r-i)*a-2e-6;n.push(Oh(l,c,u))}return n}const He=16,Le=He*He,t0=Math.sqrt(3),pr=He*1.5*me,mr=He*t0*me,e0=10,Bn=18,gr=46,Po={background:15724524,fogColor:15724524,hexBase:[16250869,16250869,16250869,16250869,16250869],hexEdge:12763836,hexHoverEdge:592139,hexSelectedEdge:592139,ambientLight:16777215,ambientIntensity:.42,hemiSky:16777215,hemiGround:13684938,hemiIntensity:.42,keyLight:16777215,keyIntensity:2.15,rimLight:15133941,rimIntensity:.52,fillLight:16053489,fillIntensity:.28,hoverLightColor:16777215,hoverLightIntensity:5,routeCore:592139,routeGlow:5395035,routePreview:2565930,routeArrow:592139,beaconColor:592139};function Io(s,t){return`${s},${t}`}function n0(s,t){const e=s,n=t+Math.floor(s/2),i=Math.floor(e/He),r=Math.floor(n/He),o=e-i*He,a=n-r*He;return{cx:i,cz:r,slot:o*He+a}}function i0(s){const t=new Ia(s),e=new xh;e.background=new Rt(1447449);const n=new Bt(new Ce(30,18),new re({color:16777215,side:le}));n.position.set(0,15,2),n.rotation.x=Math.PI/2,e.add(n);const i=new Bt(new Ce(24,9),new re({color:16119287,side:le}));i.position.set(16,8,12),i.lookAt(0,0,0),e.add(i);const r=new Bt(new Ce(22,7),new re({color:14412542,side:le}));r.position.set(-16,7,-14),r.lookAt(0,0,0),e.add(r);const o=new Bt(new Ce(16,6),new re({color:15000807,side:le}));o.position.set(-12,10,14),o.lookAt(0,0,0),e.add(o);const a=t.fromScene(e,.04);return t.dispose(),n.geometry.dispose(),n.material.dispose(),i.geometry.dispose(),i.material.dispose(),r.geometry.dispose(),r.material.dispose(),o.geometry.dispose(),o.material.dispose(),a.texture}function s0(){const s=new Hr,t=.044,e=.04,n=Oe-t;for(let c=0;c<6;c++){const u=c*Math.PI/3,d=Math.cos(u)*n,h=Math.sin(u)*n;c===0?s.moveTo(d,h):s.lineTo(d,h)}s.closePath();const r=Math.max(.08,Fe-e*2)+2.2,o=new tl(s,{depth:r,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:t,bevelThickness:e});o.rotateX(Math.PI/2),o.translate(0,Fe-e,0);const a=o.attributes.position,l=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){const u=a.getY(c),d=$t.clamp((u+.15)/(Fe+.15),0,1),h=.72+Math.pow(d,.72)*.28;l[c*3]=h,l[c*3+1]=h,l[c*3+2]=h}return o.setAttribute("color",new Ke(l,3)),o.computeVertexNormals(),o}function Do(s,t,e){const n=[],i=[];for(let o=0;o<6;o++){const a=o*Math.PI/3,l=Math.cos(a),c=Math.sin(a);n.push(l*s,e,c*s),n.push(l*t,e,c*t)}for(let o=0;o<6;o++){const a=o*2,l=o*2+1,c=(o+1)%6*2,u=(o+1)%6*2+1;i.push(a,l,c),i.push(c,l,u)}const r=new ae;return r.setAttribute("position",new qt(n,3)),r.setIndex(i),r.computeVertexNormals(),r}class r0{scene;camera;renderer;tilesById=new Map;coordToId=new Map;nextTileId=1;bodyGeom;rimGeom;bodyMaterial;rimMaterial;studioEnvMap;chunkGroup=new he;activeChunks=new Map;chunkPool=[];streamCenterX=0;streamCenterZ=0;lastStreamCamX=Number.NaN;lastStreamCamY=Number.NaN;lastStreamCamZ=Number.NaN;lastStreamTargetX=Number.NaN;lastStreamTargetZ=Number.NaN;hasPendingStreamChunks=!0;frustum=new kr;projScreenMatrix=new Jt;tmpBox=new Wn;tmpRay=new zr;tmpVec3=new I;ambientLight;hemiLight;keyLight;rimLight;fillLight;hoverLight;hoverLightTargetPos=new I(0,11.5,0);floorMesh;floorMaterial;hoverFrame;hoverFrameMat;selectedFrame;selectedFrameMat;impulses=[];shockwaves=[];markedEmitters=[];channelTiles=new Map;channelTileByKey=new Map;disruptedChannelTiles=new Set;weatherMode=!1;weatherAlpha=1;weatherColorByKey=new Map;hoveredIndex=-1;selectedIndex=-1;elapsedTime=0;tmpColor=new Rt;tmpRimColor=new Rt;tmpDarkColor=new Rt(592139);tmpWhiteColor=new Rt(16777215);tmpAltColorA=new Rt;tmpAltColorB=new Rt;tmpMatrix=new Jt;raycaster=new Dh;tmpNdc=new ot;tmpPlane=new En(new I(0,1,0),0);tmpHit=new I;constructor(t){this.scene=new xh;const e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;this.camera=new Ye(40,e/n,.5,920),this.renderer=new jv({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e,n),this.renderer.toneMapping=Zc,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$c,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,t.appendChild(this.renderer.domElement),this.studioEnvMap=i0(this.renderer),this.scene.environment=this.studioEnvMap,this.ambientLight=new pf(16777215,.28),this.scene.add(this.ambientLight),this.hemiLight=new hf(16053494,526346,.52),this.scene.add(this.hemiLight),this.keyLight=new So(16777215,2.05),this.keyLight.position.set(44,33,24),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=10,this.keyLight.shadow.camera.far=280;const i=108;this.keyLight.shadow.camera.left=-i,this.keyLight.shadow.camera.right=i,this.keyLight.shadow.camera.top=i,this.keyLight.shadow.camera.bottom=-i,this.keyLight.shadow.bias=-45e-5,this.keyLight.shadow.normalBias=.022,this.keyLight.shadow.radius=2.6,this.scene.add(this.keyLight),this.scene.add(this.keyLight.target),this.rimLight=new So(14412542,.95),this.rimLight.position.set(-42,24,-34),this.scene.add(this.rimLight),this.fillLight=new So(15000807,.45),this.fillLight.position.set(-18,34,38),this.scene.add(this.fillLight),this.hoverLight=new df(16777215,7.5,34,1.5),this.hoverLight.position.set(0,11.5,0),this.scene.add(this.hoverLight),this.floorMaterial=new Rh({color:10855840,roughness:.95,metalness:0}),this.floorMesh=new Bt(new Ce(1800,1800),this.floorMaterial),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.position.y=-2.25,this.floorMesh.receiveShadow=!0,this.scene.add(this.floorMesh),this.bodyGeom=s0(),this.bodyMaterial=new af({color:16777215,vertexColors:!0,roughness:.36,metalness:.03,clearcoat:.48,clearcoatRoughness:.26,reflectivity:.58,envMapIntensity:.72}),this.rimGeom=Do(Oe-.056,Oe-.082,Fe+.004),this.rimMaterial=new re({color:16777215,transparent:!0,opacity:.3,depthWrite:!1}),this.scene.add(this.chunkGroup);const r=Do(Oe+.01,Oe-.075,.024);this.hoverFrameMat=new re({color:592139,transparent:!0,opacity:.9,depthWrite:!1}),this.hoverFrame=new Bt(r,this.hoverFrameMat),this.hoverFrame.visible=!1,this.hoverFrame.renderOrder=10,this.scene.add(this.hoverFrame);const o=Do(Oe+.035,Oe-.055,.032);this.selectedFrameMat=new re({color:592139,transparent:!0,opacity:1,depthWrite:!1}),this.selectedFrame=new Bt(o,this.selectedFrameMat),this.selectedFrame.visible=!1,this.selectedFrame.renderOrder=11,this.scene.add(this.selectedFrame),this.applyLightPalette()}get tileCount(){return this.activeChunks.size*Le}get palette(){return Po}getStreamCenterCoord(){return ws(this.streamCenterX,this.streamCenterZ,me)}getStreamCenterWorld(){return{x:this.streamCenterX,z:this.streamCenterZ}}getModifiedTiles(){return Array.from(this.tilesById.values())}getMarkedTiles(){const t=[];for(const e of this.tilesById.values())this.isMarkedTile(e.index)&&t.push(e);return t}getTileByIndex(t){return this.tilesById.get(t)}getExistingTileByCoord(t,e){const n=this.coordToId.get(ve(t,e));return n!==void 0?this.tilesById.get(n):void 0}getTileByCoord(t,e){const n=ve(t,e),i=this.coordToId.get(n);if(i!==void 0)return this.tilesById.get(i);const r=this.nextTileId++,{x:o,z:a}=Hn(t,e),l={index:r,q:t,r:e,key:n,x:o,z:a,baseY:0,elevationLevel:0,customColor:null,diffusionRing:null,annotation:null,surfaceText:null,isStartPoint:!1,isEndPoint:!1,terrainKind:null,waveImmune:!1};return this.tilesById.set(r,l),this.coordToId.set(n,r),l}getLoadedSlot(t,e){const{cx:n,cz:i,slot:r}=n0(t,e),o=this.activeChunks.get(Io(n,i));return o?{chunk:o,slot:r}:null}getTileTopY(t){const e=this.tilesById.get(t);if(!e)return Fe;const n=this.getLoadedSlot(e.q,e.r);return n?Fe+n.chunk.currentBaseY[n.slot]+n.chunk.waveOffset[n.slot]:Fe+e.baseY}getTileRestTopY(t){const e=this.tilesById.get(t);return e?Fe+e.baseY:Fe}getTopYByCoord(t,e){const n=this.getLoadedSlot(t,e);if(n)return Fe+n.chunk.currentBaseY[n.slot]+n.chunk.waveOffset[n.slot];const i=this.getExistingTileByCoord(t,e);return Fe+(i?i.baseY:0)}updateStreaming(t,e,n=!1){this.streamCenterX=t,this.streamCenterZ=e,this.floorMesh.position.x=t,this.floorMesh.position.z=e;const i=Math.round(t/4)*4,r=Math.round(e/4)*4;(this.keyLight.target.position.x!==i||this.keyLight.target.position.z!==r)&&(this.keyLight.target.position.set(i,0,r),this.keyLight.position.set(i+44,33,r+24),this.keyLight.target.updateMatrixWorld(),this.renderer.shadowMap.needsUpdate=!0);const o=this.camera.position;if(!n&&!this.hasPendingStreamChunks&&Math.abs(o.x-this.lastStreamCamX)<.6&&Math.abs(o.y-this.lastStreamCamY)<.6&&Math.abs(o.z-this.lastStreamCamZ)<.6&&Math.abs(t-this.lastStreamTargetX)<.6&&Math.abs(e-this.lastStreamTargetZ)<.6)return;this.lastStreamCamX=o.x,this.lastStreamCamY=o.y,this.lastStreamCamZ=o.z,this.lastStreamTargetX=t,this.lastStreamTargetZ=e,this.camera.updateMatrixWorld(),this.projScreenMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreenMatrix);const a=Math.min(540,Math.max(260,o.y*5.6));let l=t-48,c=t+48,u=e-48,d=e+48;const h=[[-1.12,-1.12],[0,-1.12],[1.12,-1.12],[-1.12,0],[1.12,0],[-1.12,1.12],[0,1.12],[1.12,1.12]];for(let R=0;R<h.length;R++){const[C,w]=h[R];this.tmpVec3.set(C,w,.5).unproject(this.camera).sub(o).normalize(),this.tmpRay.set(o,this.tmpVec3);let P,E;if(this.tmpVec3.y<-.025){const G=Math.min(a,Math.max(0,-o.y/this.tmpVec3.y));P=o.x+this.tmpVec3.x*G,E=o.z+this.tmpVec3.z*G}else{const G=Math.hypot(this.tmpVec3.x,this.tmpVec3.z)||1;P=o.x+this.tmpVec3.x/G*a,E=o.z+this.tmpVec3.z/G*a}const y=$t.clamp(P-t,-a,a),D=$t.clamp(E-e,-a,a),H=t+y,N=e+D;H<l&&(l=H),H>c&&(c=H),N<u&&(u=N),N>d&&(d=N)}const f=(a+76)*(a+76);for(const[R,C]of this.activeChunks){const w=(C.minX+C.maxX)*.5,P=(C.minZ+C.maxZ)*.5,E=(w-t)*(w-t)+(P-e)*(P-e);this.tmpBox.min.set(C.minX-gr,-3,C.minZ-gr),this.tmpBox.max.set(C.maxX+gr,4,C.maxZ+gr),(E>f||!this.frustum.intersectsBox(this.tmpBox))&&(C.bodyMesh.visible=!1,C.rimMesh.visible=!1,this.activeChunks.delete(R),this.chunkPool.push(C))}const m=Math.floor((l-Bn)/pr),v=Math.floor((c+Bn)/pr),g=Math.floor((u-Bn)/mr),p=Math.floor((d+Bn)/mr),T=(a+42)*(a+42),x=[];for(let R=m;R<=v;R++){const C=R*pr-2,w=(R+1)*pr+2,P=(C+w)*.5;for(let E=g;E<=p;E++){const y=Io(R,E);if(this.activeChunks.has(y))continue;const D=E*mr-2,H=(E+1)*mr+2,N=(D+H)*.5,G=(P-t)*(P-t)+(N-e)*(N-e);G>T||(this.tmpBox.min.set(C-Bn,-3,D-Bn),this.tmpBox.max.set(w+Bn,4,H+Bn),this.frustum.intersectsBox(this.tmpBox)&&x.push({cx:R,cz:E,distSq:G}))}}if(x.length===0){this.hasPendingStreamChunks=!1;return}x.sort((R,C)=>R.distSq-C.distSq);const _=n?x.length:Math.min(x.length,e0);for(let R=0;R<_;R++){const C=x[R],w=this.acquireChunk(C.cx,C.cz);this.activeChunks.set(w.key,w)}this.hasPendingStreamChunks=_<x.length,this.renderer.shadowMap.needsUpdate=!0}acquireChunk(t,e){let n=this.chunkPool.pop();if(!n){const u=new Aa(this.bodyGeom,this.bodyMaterial,Le);u.instanceMatrix.setUsage(gl),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0;const d=new Aa(this.rimGeom,this.rimMaterial,Le);d.instanceMatrix.setUsage(gl),d.frustumCulled=!1,this.chunkGroup.add(u),this.chunkGroup.add(d),n={cx:t,cz:e,key:"",bodyMesh:u,rimMesh:d,slotQ:new Int32Array(Le),slotR:new Int32Array(Le),slotX:new Float32Array(Le),slotZ:new Float32Array(Le),slotKeys:new Array(Le),waveOffset:new Float32Array(Le),waveVelocity:new Float32Array(Le),targetBaseY:new Float32Array(Le),currentBaseY:new Float32Array(Le),minX:0,maxX:0,minZ:0,maxZ:0,hasActiveWaveMotion:!1,hasPendingElevationLerp:!1}}n.cx=t,n.cz=e,n.key=Io(t,e),n.hasActiveWaveMotion=!1,n.hasPendingElevationLerp=!1;let i=1/0,r=-1/0,o=1/0,a=-1/0;const l=t*He,c=e*He;for(let u=0;u<He;u++){const d=l+u,h=d,f=-Math.floor(d/2);for(let m=0;m<He;m++){const v=u*He+m,g=c+m+f,{x:p,z:T}=Hn(h,g),x=ve(h,g);n.slotQ[v]=h,n.slotR[v]=g,n.slotX[v]=p,n.slotZ[v]=T,n.slotKeys[v]=x,n.waveOffset[v]=0,n.waveVelocity[v]=0,p<i&&(i=p),p>r&&(r=p),T<o&&(o=T),T>a&&(a=T);const _=this.coordToId.get(x),R=_!==void 0?this.tilesById.get(_):void 0,C=R?R.baseY:0;n.targetBaseY[v]=C,n.currentBaseY[v]=C,this.tmpMatrix.makeTranslation(p,C,T),n.bodyMesh.setMatrixAt(v,this.tmpMatrix),n.rimMesh.setMatrixAt(v,this.tmpMatrix),this.applyChunkSlotColor(n,v,R,x)}}return n.minX=i-2,n.maxX=r+2,n.minZ=o-2,n.maxZ=a+2,n.bodyMesh.instanceMatrix.needsUpdate=!0,n.rimMesh.instanceMatrix.needsUpdate=!0,n.bodyMesh.instanceColor&&(n.bodyMesh.instanceColor.needsUpdate=!0),n.rimMesh.instanceColor&&(n.rimMesh.instanceColor.needsUpdate=!0),n.bodyMesh.visible=!0,n.rimMesh.visible=!0,n}applyLightPalette(){const t=Po;this.scene.background=new Rt(t.background),this.scene.fog=new Ka(t.fogColor,.0017),this.floorMaterial.color.setHex(10855840),this.ambientLight.color.setHex(t.ambientLight),this.ambientLight.intensity=t.ambientIntensity,this.hemiLight.color.setHex(t.hemiSky),this.hemiLight.groundColor.setHex(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.keyLight.color.setHex(t.keyLight),this.keyLight.intensity=t.keyIntensity,this.rimLight.color.setHex(t.rimLight),this.rimLight.intensity=t.rimIntensity,this.fillLight.color.setHex(t.fillLight),this.fillLight.intensity=t.fillIntensity,this.hoverLight.color.setHex(t.hoverLightColor),this.hoverLight.intensity=t.hoverLightIntensity,this.bodyMaterial.envMapIntensity=.56,this.bodyMaterial.clearcoat=.48,this.bodyMaterial.clearcoatRoughness=.22,this.bodyMaterial.roughness=.33,this.rimMaterial.opacity=.32,this.hoverFrameMat.color.setHex(t.hexHoverEdge),this.selectedFrameMat.color.setHex(t.hexSelectedEdge),this.renderer.shadowMap.needsUpdate=!0}setTilesTerrainState(t){const e=new Set;for(const n of t){const i=this.tilesById.get(n.index);if(!i)continue;i.baseY=n.targetY,i.terrainKind=n.terrainKind,i.waveImmune=n.waveImmune;const r=this.getLoadedSlot(i.q,i.r);r&&(r.chunk.targetBaseY[r.slot]=n.targetY,r.chunk.hasPendingElevationLerp=!0,this.applyChunkSlotColor(r.chunk,r.slot,i,i.key),e.add(r.chunk))}for(const n of e)n.bodyMesh.instanceColor&&(n.bodyMesh.instanceColor.needsUpdate=!0),n.rimMesh.instanceColor&&(n.rimMesh.instanceColor.needsUpdate=!0);this.renderer.shadowMap.needsUpdate=!0}resetAllTiles(){this.tilesById.clear(),this.coordToId.clear(),this.impulses.length=0,this.shockwaves.length=0,this.markedEmitters=[],this.channelTiles.clear(),this.channelTileByKey.clear(),this.disruptedChannelTiles.clear(),this.hoveredIndex=-1,this.selectedIndex=-1,this.hoverFrame.visible=!1,this.selectedFrame.visible=!1;for(const t of this.activeChunks.values()){const e=t.bodyMesh.instanceMatrix.array,n=t.rimMesh.instanceMatrix.array;for(let i=0;i<Le;i++){t.targetBaseY[i]=0,t.currentBaseY[i]=0,t.waveOffset[i]=0,t.waveVelocity[i]=0;const r=i*16+13;e[r]=0,n[r]=0,this.applyChunkSlotColor(t,i,void 0,t.slotKeys[i])}t.hasActiveWaveMotion=!1,t.hasPendingElevationLerp=!1,t.bodyMesh.instanceMatrix.needsUpdate=!0,t.rimMesh.instanceMatrix.needsUpdate=!0,t.bodyMesh.instanceColor&&(t.bodyMesh.instanceColor.needsUpdate=!0),t.rimMesh.instanceColor&&(t.rimMesh.instanceColor.needsUpdate=!0)}this.renderer.shadowMap.needsUpdate=!0}snapTileElevation(t,e){const n=this.tilesById.get(t);if(!n)return;n.baseY=e;const i=this.getLoadedSlot(n.q,n.r);if(i){const{chunk:r,slot:o}=i;r.targetBaseY[o]=e,r.currentBaseY[o]=e,r.waveOffset[o]=0,r.waveVelocity[o]=0;const a=o*16+13;r.bodyMesh.instanceMatrix.array[a]=e,r.rimMesh.instanceMatrix.array[a]=e,r.bodyMesh.instanceMatrix.needsUpdate=!0,r.rimMesh.instanceMatrix.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0}}setTileColor(t,e){const n=this.tilesById.get(t);if(!n)return;n.customColor=e;const i=this.getLoadedSlot(n.q,n.r);i&&(this.applyChunkSlotColor(i.chunk,i.slot,n,n.key),i.chunk.bodyMesh.instanceColor&&(i.chunk.bodyMesh.instanceColor.needsUpdate=!0),i.chunk.rimMesh.instanceColor&&(i.chunk.rimMesh.instanceColor.needsUpdate=!0))}refreshAllTileColors(){for(const t of this.activeChunks.values()){for(let e=0;e<Le;e++){const n=t.slotKeys[e],i=this.coordToId.get(n),r=i!==void 0?this.tilesById.get(i):void 0;this.applyChunkSlotColor(t,e,r,n)}t.bodyMesh.instanceColor&&(t.bodyMesh.instanceColor.needsUpdate=!0),t.rimMesh.instanceColor&&(t.rimMesh.instanceColor.needsUpdate=!0)}}setTilePulseFlash(t,e,n){const i=this.tilesById.get(t);if(!i)return;const r=this.getLoadedSlot(i.q,i.r);if(!r)return;const o=$t.clamp(n,0,1);this.tmpColor.set(e),this.tmpAltColorA.copy(this.tmpColor).lerp(this.tmpWhiteColor,o*.72),r.chunk.bodyMesh.setColorAt(r.slot,this.tmpAltColorA),this.tmpRimColor.copy(this.tmpColor).lerp(this.tmpDarkColor,.35).lerp(this.tmpWhiteColor,o*.85),r.chunk.rimMesh.setColorAt(r.slot,this.tmpRimColor),r.chunk.bodyMesh.instanceColor&&(r.chunk.bodyMesh.instanceColor.needsUpdate=!0),r.chunk.rimMesh.instanceColor&&(r.chunk.rimMesh.instanceColor.needsUpdate=!0)}isMarkedTile(t){const e=this.tilesById.get(t);return e?e.customColor!==null||e.diffusionRing!==null||e.annotation!==null||e.surfaceText!==null||e.isStartPoint||e.isEndPoint||this.channelTiles.has(t):!1}setWeatherOverlay(t,e,n=t?1:0){this.weatherMode=t,this.weatherAlpha=$t.clamp(n,0,1),this.weatherColorByKey=t&&e?e:new Map,t||this.disruptedChannelTiles.clear(),this.refreshAllTileColors()}setWeatherFadeAlpha(t){const e=$t.clamp(t,0,1);Math.abs(e-this.weatherAlpha)<.002||(this.weatherAlpha=e,this.weatherMode&&this.weatherColorByKey.size>0&&this.refreshWeatherKeys(this.weatherColorByKey.keys()))}refreshWeatherKeys(t){const e=new Set;for(const n of t){const i=n.indexOf(",");if(i===-1)continue;const r=Number(n.slice(0,i)),o=Number(n.slice(i+1)),a=this.getLoadedSlot(r,o);if(!a)continue;const l=this.coordToId.get(n),c=l!==void 0?this.tilesById.get(l):void 0;this.applyChunkSlotColor(a.chunk,a.slot,c,n),e.add(a.chunk)}for(const n of e)n.bodyMesh.instanceColor&&(n.bodyMesh.instanceColor.needsUpdate=!0),n.rimMesh.instanceColor&&(n.rimMesh.instanceColor.needsUpdate=!0)}setDisruptedChannelTiles(t){const e=[];for(const i of this.disruptedChannelTiles)t.has(i)||e.push(i);for(const i of t)this.disruptedChannelTiles.has(i)||e.push(i);if(e.length===0)return;this.disruptedChannelTiles.clear();for(const i of t)this.disruptedChannelTiles.add(i);const n=new Set;for(const i of e){const r=this.tilesById.get(i);if(!r)continue;const o=this.getLoadedSlot(r.q,r.r);o&&(this.applyChunkSlotColor(o.chunk,o.slot,r,r.key),n.add(o.chunk))}for(const i of n)i.bodyMesh.instanceColor&&(i.bodyMesh.instanceColor.needsUpdate=!0),i.rimMesh.instanceColor&&(i.rimMesh.instanceColor.needsUpdate=!0)}restoreTileColor(t){const e=this.tilesById.get(t);if(!e)return;const n=this.getLoadedSlot(e.q,e.r);n&&(this.applyChunkSlotColor(n.chunk,n.slot,e,e.key),n.chunk.bodyMesh.instanceColor&&(n.chunk.bodyMesh.instanceColor.needsUpdate=!0),n.chunk.rimMesh.instanceColor&&(n.chunk.rimMesh.instanceColor.needsUpdate=!0))}refreshMarkedEmitters(){const t=[];for(const e of this.tilesById.values())(e.customColor||e.diffusionRing||e.annotation||e.surfaceText||e.isStartPoint||e.isEndPoint)&&t.push({x:e.x,z:e.z});this.markedEmitters=t}setChannelTiles(t){this.channelTiles.clear(),this.channelTileByKey.clear();for(const e of t){const n=this.channelTiles.get(e.tileIndex);if(!n||e.isEndpoint){const i={orderIndex:e.orderIndex,isEndpoint:e.isEndpoint||!!n?.isEndpoint};this.channelTiles.set(e.tileIndex,i);const r=this.tilesById.get(e.tileIndex);r&&this.channelTileByKey.set(r.key,{tileId:e.tileIndex,orderIndex:i.orderIndex,isEndpoint:i.isEndpoint})}}this.refreshAllTileColors()}applyChunkSlotColor(t,e,n,i){const r=Po,o=n?this.channelTiles.get(n.index):void 0;let a=!1;if(n?.customColor)this.tmpColor.set(n.customColor),this.tmpRimColor.copy(this.tmpColor).lerp(this.tmpDarkColor,.35),a=!0;else if(n?.terrainKind==="controlled")this.tmpColor.setHex(14427686),this.tmpRimColor.setHex(10033947),a=!0;else if(o)this.tmpColor.setHex(o.isEndpoint?3718648:8246268),this.tmpRimColor.setHex(165063),a=!0;else if(n&&(n.terrainKind==="mountain"||n.terrainKind==="plateau")){const l=$t.clamp(t.targetBaseY[e]/1.8,0,1);this.tmpColor.setHex(15395558).lerp(this.tmpWhiteColor,l*.85),this.tmpRimColor.setHex(r.hexEdge)}else if(n&&(n.terrainKind==="basin"||n.terrainKind==="valley")){const l=$t.clamp(-t.targetBaseY[e]/1.1,0,1);this.tmpColor.setHex(14869214),this.tmpAltColorB.setHex(12763836),this.tmpColor.lerp(this.tmpAltColorB,l*.85),this.tmpRimColor.setHex(r.hexEdge)}else this.tmpColor.setHex(r.hexBase[2]),this.tmpRimColor.setHex(r.hexEdge);if(this.weatherMode&&this.weatherAlpha>.002){if(n&&o&&this.disruptedChannelTiles.has(n.index)){this.tmpAltColorA.setHex(15680580),this.tmpColor.lerp(this.tmpAltColorA,this.weatherAlpha),this.tmpAltColorB.setHex(10033947),this.tmpRimColor.lerp(this.tmpAltColorB,this.weatherAlpha),t.bodyMesh.setColorAt(e,this.tmpColor),t.rimMesh.setColorAt(e,this.tmpRimColor);return}const l=this.weatherColorByKey.get(i);if(l){this.tmpAltColorA.set(l);const c=(a?.44:1)*this.weatherAlpha;this.tmpColor.lerp(this.tmpAltColorA,c),this.tmpAltColorB.copy(this.tmpAltColorA).lerp(this.tmpDarkColor,a?.3:.28),this.tmpRimColor.lerp(this.tmpAltColorB,c)}}t.bodyMesh.setColorAt(e,this.tmpColor),t.rimMesh.setColorAt(e,this.tmpRimColor)}pickTileAt(t,e){const n=this.renderer.domElement.getBoundingClientRect();if(this.tmpNdc.set((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.tmpPlane.constant=-.58,!this.raycaster.ray.intersectPlane(this.tmpPlane,this.tmpHit))return null;const r=ws(this.tmpHit.x,this.tmpHit.z,me);let o=r.q,a=r.r,l=!1,c=1/0;const u=new I,d=new I;for(let f=-2;f<=2;f++)for(let m=-2;m<=2;m++){if(Math.abs(f+m)>2)continue;const v=r.q+f,g=r.r+m,{x:p,z:T}=Hn(v,g),x=this.getTopYByCoord(v,g);if(this.tmpPlane.constant=-x,!!this.raycaster.ray.intersectPlane(this.tmpPlane,d)&&this.isPointInFlatHex(d.x-p,d.z-T,me)){const R=this.camera.position.distanceToSquared(d);R<c&&(c=R,o=v,a=g,l=!0,u.copy(d))}}return l||u.set(this.tmpHit.x,this.getTopYByCoord(r.q,r.r),this.tmpHit.z),{tile:this.getTileByCoord(o,a),hitPoint:u}}isPointInFlatHex(t,e,n){const i=Math.abs(t),r=Math.abs(e);return i>n||r>n*.8660254?!1:r*.57735027+i<=n}setHoveredTile(t,e=!0){if(t===this.hoveredIndex)return;this.hoveredIndex=t;const n=t>=0?this.tilesById.get(t):void 0;n&&(this.hoverLightTargetPos.set(n.x,11.5,n.z),e&&this.triggerRippleAt(n.x,n.z,.16))}setSelectedTile(t){this.selectedIndex=t,this.selectedFrame.visible=t>=0&&this.tilesById.has(t)}getHoveredIndex(){return this.hoveredIndex}triggerRippleAt(t,e,n=.48){this.impulses.push({x:t,z:e,startTime:this.elapsedTime,strength:n}),this.impulses.length>14&&this.impulses.shift()}triggerStrikeShockwave(t,e){this.shockwaves.push({x:t,z:e,startTime:this.elapsedTime,speed:28,maxAge:5.8,strength:1.08}),this.shockwaves.length>6&&this.shockwaves.shift()}projectToScreen(t){const e=t.clone().project(this.camera),n=this.renderer.domElement.getBoundingClientRect(),i=e.z>=-1&&e.z<=1;return{x:(e.x*.5+.5)*n.width,y:(-e.y*.5+.5)*n.height,visible:i}}update(t){const e=Math.min(t,.035);for(this.elapsedTime+=e,this.hoverLight.position.lerp(this.hoverLightTargetPos,1-Math.exp(-9*e));this.impulses.length>0&&this.elapsedTime-this.impulses[0].startTime>1.45;)this.impulses.shift();for(;this.shockwaves.length>0&&this.elapsedTime-this.shockwaves[0].startTime>this.shockwaves[0].maxAge;)this.shockwaves.shift();const n=this.hoveredIndex>=0?this.tilesById.get(this.hoveredIndex)??null:null,i=this.impulses.length,r=this.shockwaves.length,o=this.markedEmitters.length,a=this.channelTileByKey.size>0,l=138,c=12.5,u=1-Math.exp(-8.5*e);let d=!1;for(const h of this.activeChunks.values()){let f=h.hasActiveWaveMotion||h.hasPendingElevationLerp||a;if(!f&&n&&n.x>=h.minX-7&&n.x<=h.maxX+7&&n.z>=h.minZ-7&&n.z<=h.maxZ+7&&(f=!0),!f&&i>0)for(let x=0;x<i;x++){const _=this.impulses[x];if(_.x>=h.minX-15&&_.x<=h.maxX+15&&_.z>=h.minZ-15&&_.z<=h.maxZ+15){f=!0;break}}if(!f&&r>0){const x=(h.minX+h.maxX)*.5,_=(h.minZ+h.maxZ)*.5;for(let R=0;R<r;R++){const C=this.shockwaves[R],P=(this.elapsedTime-C.startTime)*C.speed,E=Math.hypot(x-C.x,_-C.z);if(Math.abs(E-P)<38){f=!0;break}}}if(!f&&o>0)for(let x=0;x<o;x++){const _=this.markedEmitters[x];if(_.x>=h.minX-10&&_.x<=h.maxX+10&&_.z>=h.minZ-10&&_.z<=h.maxZ+10){f=!0;break}}if(!f)continue;const m=h.bodyMesh.instanceMatrix.array,v=h.rimMesh.instanceMatrix.array;let g=!1,p=!1,T=!1;for(let x=0;x<Le;x++){const _=h.slotKeys[x],R=this.coordToId.get(_),C=R!==void 0?this.tilesById.get(R):void 0,w=h.slotX[x],P=h.slotZ[x],E=h.targetBaseY[x]-h.currentBaseY[x];Math.abs(E)>4e-4&&(h.currentBaseY[x]+=E*u,g=!0,T=!0);let y=0;const D=a?this.channelTileByKey.get(_):void 0,H=C?C.waveImmune:!1;if(H)y=0;else if(D)this.weatherMode&&this.disruptedChannelTiles.has(D.tileId)?y=Math.sin(D.orderIndex*1.45-this.elapsedTime*11.5)*.13+.08:y=Math.sin(D.orderIndex*.65-this.elapsedTime*4.4)*.24+.06;else{for(let k=0;k<o;k++){const L=this.markedEmitters[k],V=w-L.x,O=P-L.z,j=V*V+O*O;if(j>96)continue;const tt=Math.sqrt(j);y+=Math.sin(tt*1.25-this.elapsedTime*3.8)*Math.exp(-tt*.26)*.24}if(y=Math.max(-.28,Math.min(.32,y)),n){const k=w-n.x,L=P-n.z,V=k*k+L*L;V<36&&(y+=Math.exp(-V/11.5)*.15)}}if(!H&&i>0)for(let k=0;k<i;k++){const L=this.impulses[k],V=this.elapsedTime-L.startTime;if(V<0)continue;const O=w-L.x,j=P-L.z,tt=O*O+j*j;if(tt>200)continue;const ct=Math.sqrt(tt),At=V*11.2,yt=ct-At;if(Math.abs(yt)>5.2)continue;const Y=Math.exp(-(yt*yt)/3.4),at=Math.exp(-V*2.35),mt=Math.exp(-ct*.11);y+=Y*at*mt*L.strength*Math.cos(yt*1.15)}if(!H&&r>0)for(let k=0;k<r;k++){const L=this.shockwaves[k],V=this.elapsedTime-L.startTime;if(V<0)continue;const O=Math.hypot(w-L.x,P-L.z),j=V*L.speed,tt=O-j;if(Math.abs(tt)>16.5)continue;const ct=Math.exp(-(tt*tt)/26),At=Math.exp(-V*.42),yt=1/(1+O*.012);y+=ct*At*yt*L.strength*Math.cos(tt*.82)}const N=h.waveOffset[x],G=h.waveVelocity[x];if(Math.abs(y-N)>5e-4||Math.abs(G)>8e-4){const k=(y-N)*l-G*c,L=G+k*e,V=N+L*e;h.waveVelocity[x]=L,h.waveOffset[x]=V;const O=h.currentBaseY[x]+V,j=x*16+13;m[j]=O,v[j]=O,g=!0,p=!0}else if(N!==0||G!==0){h.waveOffset[x]=0,h.waveVelocity[x]=0;const k=x*16+13;m[k]=h.currentBaseY[x],v[k]=h.currentBaseY[x],g=!0}else if(Math.abs(E)>4e-4){const k=x*16+13;m[k]=h.currentBaseY[x],v[k]=h.currentBaseY[x]}}h.hasActiveWaveMotion=p,h.hasPendingElevationLerp=T,g&&(h.bodyMesh.instanceMatrix.needsUpdate=!0,h.rimMesh.instanceMatrix.needsUpdate=!0,d=!0)}if(d&&(this.renderer.shadowMap.needsUpdate=!0),this.weatherMode&&this.disruptedChannelTiles.size>0){const h=.5+.5*Math.sin(this.elapsedTime*6.8);this.tmpAltColorA.setHex(15680580),this.tmpAltColorB.setHex(16347926),this.tmpColor.copy(this.tmpAltColorA).lerp(this.tmpAltColorB,h),this.tmpRimColor.setHex(10033947).lerp(this.tmpWhiteColor,h*.28);const f=new Set;for(const m of this.disruptedChannelTiles){const v=this.tilesById.get(m);if(!v)continue;const g=this.getLoadedSlot(v.q,v.r);g&&(g.chunk.bodyMesh.setColorAt(g.slot,this.tmpColor),g.chunk.rimMesh.setColorAt(g.slot,this.tmpRimColor),f.add(g.chunk))}for(const m of f)m.bodyMesh.instanceColor&&(m.bodyMesh.instanceColor.needsUpdate=!0),m.rimMesh.instanceColor&&(m.rimMesh.instanceColor.needsUpdate=!0)}if(n?(this.hoverFrame.visible=!0,this.hoverFrame.position.set(n.x,this.getTileTopY(n.index),n.z)):this.hoverFrame.visible=!1,this.selectedIndex>=0){const h=this.tilesById.get(this.selectedIndex);h&&(this.selectedFrame.visible=!0,this.selectedFrame.position.set(h.x,this.getTileTopY(h.index),h.z))}}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.hasPendingStreamChunks=!0)}render(){this.renderer.render(this.scene,this.camera)}dispose(){this.studioEnvMap.dispose(),this.bodyGeom.dispose(),this.rimGeom.dispose(),this.bodyMaterial.dispose(),this.rimMaterial.dispose(),this.renderer.dispose()}}class o0{camera;domElement;target=new I(0,0,0);desiredTarget=new I(0,0,0);distance=48;desiredDistance=48;polarAngle=.72;desiredPolarAngle=.72;azimuthAngle=0;desiredAzimuthAngle=0;minDistance=12;maxDistance=230;minPolar=.16;maxPolar=1.24;isPanning=!1;isOrbiting=!1;panAnchorWorld=new I;lastPointerX=0;lastPointerY=0;raycaster=new Dh;groundPlane=new En(new I(0,1,0),0);tmpNdc=new ot;tmpIntersect=new I;tmpOffset=new I;defaultState={target:new I(0,0,0),distance:48,polar:.72,azimuth:0};constructor(t,e){this.camera=t,this.domElement=e,this.applyCameraTransform()}beginPan(t,e){this.raycastGroundPlane(t,e,this.panAnchorWorld)&&(this.isPanning=!0,this.lastPointerX=t,this.lastPointerY=e)}movePan(t,e){if(!this.isPanning||!this.raycastGroundPlane(t,e,this.tmpIntersect))return;const i=this.panAnchorWorld.x-this.tmpIntersect.x,r=this.panAnchorWorld.z-this.tmpIntersect.z;this.desiredTarget.x+=i,this.desiredTarget.z+=r,this.target.x=$t.lerp(this.target.x,this.desiredTarget.x,.55),this.target.z=$t.lerp(this.target.z,this.desiredTarget.z,.55),this.applyCameraTransform(),this.raycastGroundPlane(t,e,this.panAnchorWorld),this.lastPointerX=t,this.lastPointerY=e}beginOrbit(t,e){this.isOrbiting=!0,this.lastPointerX=t,this.lastPointerY=e}moveOrbit(t,e){if(!this.isOrbiting)return;const n=t-this.lastPointerX,i=e-this.lastPointerY;this.lastPointerX=t,this.lastPointerY=e,this.desiredAzimuthAngle-=n*.0055,this.desiredPolarAngle=$t.clamp(this.desiredPolarAngle-i*.0048,this.minPolar,this.maxPolar)}endDrag(){this.isPanning=!1,this.isOrbiting=!1}get dragging(){return this.isPanning||this.isOrbiting}zoom(t,e,n){const i=this.raycastGroundPlane(e,n,this.tmpIntersect),r=this.tmpIntersect.x,o=this.tmpIntersect.z,a=Math.exp(t*.00115),l=$t.clamp(this.desiredDistance*a,this.minDistance,this.maxDistance);if(i&&Math.abs(l-this.desiredDistance)>.001){const c=1-l/this.desiredDistance;this.desiredTarget.x+=(r-this.desiredTarget.x)*c*.55,this.desiredTarget.z+=(o-this.desiredTarget.z)*c*.55}this.desiredDistance=l}zoomByStep(t){const e=t>0?.82:1.22;this.desiredDistance=$t.clamp(this.desiredDistance*e,this.minDistance,this.maxDistance)}setTopDownToggle(){const t=this.desiredPolarAngle<.3;return t?this.desiredPolarAngle=this.defaultState.polar:this.desiredPolarAngle=.18,!t}resetView(){this.desiredTarget.copy(this.defaultState.target),this.desiredDistance=this.defaultState.distance,this.desiredPolarAngle=this.defaultState.polar,this.desiredAzimuthAngle=this.defaultState.azimuth}focusOn(t,e){this.desiredTarget.set(t,0,e)}getTarget(){return{x:this.target.x,z:this.target.z}}applyKeyboardControl(t,e,n,i,r){if(t!==0||e!==0){const o=Math.hypot(t,e),a=o>1?t/o:t,l=o>1?e/o:e,c=Math.max(14,this.distance*.95)*r,u=-Math.sin(this.azimuthAngle),d=-Math.cos(this.azimuthAngle),h=Math.cos(this.azimuthAngle),f=-Math.sin(this.azimuthAngle);this.desiredTarget.x+=(h*a+u*l)*c,this.desiredTarget.z+=(f*a+d*l)*c}n!==0&&(this.desiredAzimuthAngle+=n*1.35*r),i!==0&&(this.desiredPolarAngle=$t.clamp(this.desiredPolarAngle+i*1.05*r,this.minPolar,this.maxPolar))}getState(){return{tx:this.target.x,tz:this.target.z,distance:this.distance,polar:this.polarAngle,azimuth:this.azimuthAngle}}setState(t){const e=$t.clamp(t.distance,this.minDistance,this.maxDistance),n=$t.clamp(t.polar,this.minPolar,this.maxPolar);this.target.set(t.tx,0,t.tz),this.desiredTarget.set(t.tx,0,t.tz),this.distance=e,this.desiredDistance=e,this.polarAngle=n,this.desiredPolarAngle=n,this.azimuthAngle=t.azimuth,this.desiredAzimuthAngle=t.azimuth,this.applyCameraTransform()}getTelemetry(){const t=Math.round(90-$t.radToDeg(this.polarAngle));let e=Math.round($t.radToDeg(this.azimuthAngle))%360;return e<0&&(e+=360),{distance:Math.round(this.distance*10)/10,pitchDeg:t,yawDeg:e}}update(t){const e=1-Math.exp(-11.5*Math.min(t,.05));this.target.lerp(this.desiredTarget,e),this.distance=$t.lerp(this.distance,this.desiredDistance,e),this.polarAngle=$t.lerp(this.polarAngle,this.desiredPolarAngle,e),this.azimuthAngle=$t.lerp(this.azimuthAngle,this.desiredAzimuthAngle,e),this.applyCameraTransform()}raycastGroundPlane(t,e,n,i=.42){const r=this.domElement.getBoundingClientRect();return this.tmpNdc.set((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.groundPlane.constant=-i,this.raycaster.ray.intersectPlane(this.groundPlane,n)!==null}applyCameraTransform(){const t=Math.sin(this.polarAngle),e=Math.cos(this.polarAngle),n=Math.sin(this.azimuthAngle),i=Math.cos(this.azimuthAngle);this.tmpOffset.set(this.distance*t*n,this.distance*e,this.distance*t*i),this.camera.position.copy(this.target).add(this.tmpOffset),this.camera.lookAt(this.target),this.camera.updateMatrixWorld()}}const a0=.06;function l0(){const s=new Hr;s.moveTo(0,.34),s.lineTo(.26,-.18),s.lineTo(0,-.05),s.lineTo(-.26,-.18),s.closePath();const t=new el(s);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t}function c0(s,t,e=16){const n=6*e,i=[],r=[],o=[],a=[],l=[];for(let d=0;d<6;d++){const h=d*Math.PI/3;l.push({x:Math.cos(h)*s,z:Math.sin(h)*s})}for(let d=0;d<6;d++){const h=l[d],f=l[(d+1)%6],m=f.x-h.x,v=f.z-h.z,g=Math.hypot(m,v)||1,p=v/g,T=-m/g,x=e;for(let _=0;_<x;_++){const R=_/e,C=h.x+m*R,w=h.z+v*R,P=(d*e+_)/n;i.push(C-p*t,0,w-T*t),r.push(-1),o.push(P),i.push(C+p*t,0,w+T*t),r.push(1),o.push(P)}}{const d=l[0],h=l[1],f=h.x-d.x,m=h.z-d.z,v=Math.hypot(f,m)||1,g=m/v,p=-f/v;i.push(d.x-g*t,0,d.z-p*t),r.push(-1),o.push(1),i.push(d.x+g*t,0,d.z+p*t),r.push(1),o.push(1)}const c=n;for(let d=0;d<c;d++){const h=d*2;a.push(h,h+1,h+2),a.push(h+1,h+3,h+2)}const u=new ae;return u.setAttribute("position",new qt(i,3)),u.setAttribute("aSide",new qt(r,1)),u.setAttribute("aProgress",new qt(o,1)),u.setIndex(a),u}function h0(){return new Pe({transparent:!0,depthTest:!1,depthWrite:!1,side:le,uniforms:{uTime:{value:0},uBaseColor:{value:new Rt("#0284c7")},uHeadColor:{value:new Rt("#38bdf8")}},vertexShader:`
      attribute float aSide;
      attribute float aProgress;
      varying float vSide;
      varying float vProgress;
      void main() {
        vSide = aSide;
        vProgress = aProgress;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uHeadColor;
      varying float vSide;
      varying float vProgress;
      void main() {
        // Windows-style clockwise spinner: variable-speed head + breathing arc length
        float head = fract(uTime * 0.56 + 0.14 * sin(uTime * 2.3));
        float arcLen = 0.20 + 0.26 * (0.5 - 0.5 * cos(uTime * 2.3));
        float d = fract(head - vProgress);

        // Soft anti-aliased edge across ribbon thickness
        float edgeMask = 1.0 - smoothstep(0.5, 1.0, abs(vSide));

        // Subtle continuous guide outline + bright sweeping clockwise highlight arc
        float trackAlpha = 0.18;
        float arcAlpha = 0.0;
        float headMix = 0.0;
        if (d < arcLen) {
          float tail = 1.0 - d / arcLen;
          arcAlpha = pow(tail, 1.35) * 0.96;
          headMix = pow(tail, 3.0);
        }

        float alpha = max(trackAlpha, arcAlpha) * edgeMask;
        vec3 col = mix(uBaseColor, uHeadColor, headMix);
        gl_FragColor = vec4(col, alpha);
      }
    `})}class u0{engine;rootGroup=new he;routes=[];detourPreviews=new Map;emergencyEvasions=new Map;chevronGeom;loadingRingGeom;activeStartTileIndex=-1;activeWaypoints=[];snapMode="hex";draftGroup=new he;draftStartRing=null;previewLine=null;previewLineMat;previewEndDot;previewEndMat;lastDragFreePoint=new I;hasDragFreePoint=!1;routeCounter=0;elapsedTime=0;weatherDimmed=!1;onChangeCallback;constructor(t,e){this.engine=t,this.onChangeCallback=e,this.chevronGeom=l0(),this.loadingRingGeom=c0(Oe-.015,.058,16),this.engine.scene.add(this.rootGroup),this.rootGroup.add(this.draftGroup);const n=this.engine.palette;this.previewLineMat=new hr({color:n.routePreview,dashSize:.38,gapSize:.24,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),this.previewEndMat=new re({color:n.routeCore,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1}),this.previewEndDot=new Bt(new Nr(.14,.25,24),this.previewEndMat),this.previewEndDot.rotation.x=-Math.PI/2,this.previewEndDot.renderOrder=51,this.previewEndDot.visible=!1,this.rootGroup.add(this.previewEndDot)}getElevatedRouteY(){return 1.25}setWeatherDimmed(t){this.weatherDimmed!==t&&(this.weatherDimmed=t,this.applyDimToGroup(this.rootGroup,t))}applyDimToGroup(t,e){t.traverse(n=>{const i=n.material;if(i){if(i instanceof Pe&&i.uniforms?.uColor?.value instanceof Rt)i.userData.origUniformHex===void 0&&(i.userData.origUniformHex=i.uniforms.uColor.value.getHex()),i.uniforms.uColor.value.setHex(e?4934482:i.userData.origUniformHex);else if("color"in i&&i.color instanceof Rt){const r=i;r.userData.origHex===void 0&&(r.userData.origHex=r.color.getHex()),r.color.setHex(e?4934482:r.userData.origHex)}}})}setSnapMode(t){this.snapMode=t}getSnapMode(){return this.snapMode}getRoutes(){return this.routes.map(t=>t.data)}getActiveWaypointCount(){return this.activeWaypoints.length}isDrawing(){return this.activeStartTileIndex>=0}findUnconfirmedRouteByEndTile(t){for(let e=this.routes.length-1;e>=0;e--){const n=this.routes[e].data;if(!n.isChannelConfirmed&&n.endTileIndex===t&&n.startTileIndex!==t)return n}return null}confirmRouteEndPoint(t){let e=null;for(const n of this.routes){if(n.data.isChannelConfirmed||n.data.endTileIndex!==t)continue;n.data.isChannelConfirmed=!0,n.arrowGroup.visible=!1;const i=this.engine.getTileByIndex(t);i&&(i.isEndPoint=!0,n.endRing||(n.endRing=this.createHexLoadingRing(t),n.rootGroup.add(n.endRing.group))),e=n.data}return e&&this.onChangeCallback?.(),e}getAllConfirmedChannelTileEntries(){const t=[];for(const e of this.routes){if(!e.data.isChannelConfirmed)continue;e.data.traversedTileIndices.forEach((i,r)=>{const o=i===e.data.startTileIndex||i===e.data.endTileIndex;t.push({tileIndex:i,orderIndex:r,isEndpoint:o})})}return t}startRouteFromTile(t){const e=this.engine.getTileByIndex(t);if(!e)return;this.clearDraft(),this.activeStartTileIndex=t,e.isStartPoint=!0;const n=new I(e.x,this.getElevatedRouteY(),e.z);this.activeWaypoints=[{position:n,tileIndex:t,coord:{q:e.q,r:e.r}}],this.lastDragFreePoint.copy(n),this.hasDragFreePoint=!0,this.rebuildDraftVisuals(),this.onChangeCallback?.()}addHexWaypoint(t,e=!1){if(!this.isDrawing())return!1;const n=this.engine.getTileByIndex(t);if(!n)return!1;const i=this.activeWaypoints[this.activeWaypoints.length-1];if(i&&i.tileIndex===t)return!1;const r=this.getElevatedRouteY();if(e&&i&&i.coord){const o=Br(i.coord,{q:n.q,r:n.r});let a=!1;for(let l=1;l<o.length;l++){const c=this.engine.getTileByCoord(o[l].q,o[l].r);if(!c)continue;const u=this.activeWaypoints[this.activeWaypoints.length-1];u&&u.tileIndex===c.index||(this.activeWaypoints.push({position:new I(c.x,r,c.z),tileIndex:c.index,coord:{q:c.q,r:c.r}}),a=!0)}return a&&(this.rebuildDraftVisuals(),this.onChangeCallback?.()),a}return this.activeWaypoints.push({position:new I(n.x,r,n.z),tileIndex:t,coord:{q:n.q,r:n.r}}),this.rebuildDraftVisuals(),this.onChangeCallback?.(),!0}addFreeWaypoint(t,e=.75){if(!this.isDrawing())return!1;const n=new I(t.x,this.getElevatedRouteY(),t.z);if(this.hasDragFreePoint&&n.distanceTo(this.lastDragFreePoint)<e)return!1;const i=ws(n.x,n.z,me),r=this.engine.getTileByCoord(i.q,i.r);return this.lastDragFreePoint.copy(n),this.hasDragFreePoint=!0,this.activeWaypoints.push({position:n,tileIndex:r?.index??null,coord:r?{q:r.q,r:r.r}:null}),this.rebuildDraftVisuals(),this.onChangeCallback?.(),!0}updatePreview(t){if(!this.isDrawing()||!t||this.activeWaypoints.length===0){this.previewLine&&(this.previewLine.visible=!1),this.previewEndDot.visible=!1;return}const e=this.activeWaypoints[this.activeWaypoints.length-1].position,n=new I(t.x,this.getElevatedRouteY(),t.z);if(e.distanceTo(n)<.15){this.previewLine&&(this.previewLine.visible=!1),this.previewEndDot.visible=!1;return}const i=e.clone().lerp(n,.5);i.y+=Math.min(.45,e.distanceTo(n)*.06);const o=new Qa(e,i,n).getPoints(24);if(this.previewLine)this.previewLine.geometry.dispose(),this.previewLine.geometry=new ae().setFromPoints(o),this.previewLine.computeLineDistances(),this.previewLine.visible=!0;else{const a=new ae().setFromPoints(o);this.previewLine=new Ni(a,this.previewLineMat),this.previewLine.computeLineDistances(),this.previewLine.renderOrder=50,this.rootGroup.add(this.previewLine)}this.previewEndDot.position.set(n.x,n.y-.12,n.z),this.previewEndDot.visible=!0}undoLastWaypoint(){if(!this.isDrawing()||this.activeWaypoints.length<=1)return!1;this.activeWaypoints.pop();const t=this.activeWaypoints[this.activeWaypoints.length-1];return t&&this.lastDragFreePoint.copy(t.position),this.rebuildDraftVisuals(),this.onChangeCallback?.(),!0}finishRoute(){if(!this.isDrawing())return null;if(this.activeWaypoints.length<2)return this.cancelDraft(),null;this.routeCounter++;const t=this.activeWaypoints.map(c=>({position:c.position.clone(),tileIndex:c.tileIndex,coord:c.coord?{...c.coord}:null})),e=this.buildSmoothCurve(t),n=Math.round(e.getLength()*10)/10,i=t[t.length-1];let r=i.tileIndex??-1;if(r<0){const c=ws(i.position.x,i.position.z,me);r=this.engine.getTileByCoord(c.q,c.r)?.index??this.activeStartTileIndex}const o=this.computeTraversedTileIndices(t,e,this.activeStartTileIndex,r),a={id:`route-${Date.now()}-${this.routeCounter}`,name:`航道 ${String(this.routeCounter).padStart(2,"0")}`,startTileIndex:this.activeStartTileIndex,endTileIndex:r,traversedTileIndices:o,isChannelConfirmed:!1,waypoints:t,snapMode:this.snapMode,lengthUnits:n,createdAt:Date.now()},l=this.createRenderedRoute(a,e);return this.routes.push(l),this.rootGroup.add(l.rootGroup),this.clearDraft(),this.onChangeCallback?.(),a}cancelDraft(){if(!this.isDrawing())return;const t=this.engine.getTileByIndex(this.activeStartTileIndex);t&&!this.hasAnyRouteStartAt(t.index)&&(t.isStartPoint=!1),this.clearDraft(),this.onChangeCallback?.()}deleteRoute(t){this.cancelDetourPreview(t),this.clearEmergencyEvasion(t);const e=this.routes.findIndex(o=>o.data.id===t);if(e===-1)return;const n=this.routes.splice(e,1)[0];this.disposeRenderedRoute(n),this.rootGroup.remove(n.rootGroup);const i=this.engine.getTileByIndex(n.data.startTileIndex);i&&!this.hasAnyRouteStartAt(i.index)&&(i.isStartPoint=!1);const r=this.engine.getTileByIndex(n.data.endTileIndex);r&&!this.hasAnyConfirmedRouteEndAt(r.index)&&(r.isEndPoint=!1),this.onChangeCallback?.()}clearAllRoutes(){for(const t of this.detourPreviews.values())this.disposeGroup(t.group),this.rootGroup.remove(t.group);this.detourPreviews.clear(),this.clearAllEmergencyEvasions();for(const t of this.routes){const e=this.engine.getTileByIndex(t.data.startTileIndex);e&&(e.isStartPoint=!1);const n=this.engine.getTileByIndex(t.data.endTileIndex);n&&(n.isEndPoint=!1),this.disposeRenderedRoute(t),this.rootGroup.remove(t.rootGroup)}this.routes.length=0,this.onChangeCallback?.()}hasDetourPreview(t){return this.detourPreviews.has(t)}cancelDetourPreview(t){const e=this.detourPreviews.get(t);e&&(this.disposeGroup(e.group),this.rootGroup.remove(e.group),this.detourPreviews.delete(t))}computeDetourPreview(t,e){const n=this.routes.find(L=>L.data.id===t);if(!n||!n.data.isChannelConfirmed)return!1;const i=this.engine.getTileByIndex(n.data.startTileIndex),r=this.engine.getTileByIndex(n.data.endTileIndex);if(!i||!r)return!1;const o={q:i.q,r:i.r},a={q:r.q,r:r.r},l=ve(o.q,o.r),c=ve(a.q,a.r),u=As(o,a),d=Math.max(28,Math.round(u*1.9+24)),h=Math.round((o.q+a.q)/2),f=Math.round((o.r+a.r)/2),m=[{q:o.q,r:o.r,key:l,g:0,f:u}],v=new Map([[l,0]]),g=new Map,p=new Set,T=L=>{m.push(L);let V=m.length-1;for(;V>0;){const O=V-1>>1;if(m[O].f<=m[V].f)break;const j=m[O];m[O]=m[V],m[V]=j,V=O}},x=()=>{const L=m[0],V=m.pop();if(m.length>0){m[0]=V;let O=0;const j=m.length;for(;;){let tt=O;const ct=O*2+1,At=O*2+2;if(ct<j&&m[ct].f<m[tt].f&&(tt=ct),At<j&&m[At].f<m[tt].f&&(tt=At),tt===O)break;const yt=m[O];m[O]=m[tt],m[tt]=yt,O=tt}}return L};let _=!1,R=0;const C=7e3;for(;m.length>0&&R<C;){const L=x();if(!p.has(L.key)){if(p.add(L.key),R++,L.key===c){_=!0;break}for(let V=0;V<6;V++){const O=L.q+oi[V].q,j=L.r+oi[V].r,tt=ve(O,j);if(p.has(tt)||As({q:O,r:j},{q:h,r:f})>d)continue;const ct=tt===c?1:e(O,j);if(!Number.isFinite(ct))continue;const At=L.g+ct,yt=v.get(tt);if(yt===void 0||At<yt){v.set(tt,At),g.set(tt,{q:L.q,r:L.r});const Y=As({q:O,r:j},a);T({q:O,r:j,key:tt,g:At,f:At+Y*1.05})}}}}if(!_)return!1;const w=[];let P=a;for(;P;){w.push(P);const L=ve(P.q,P.r);if(L===l)break;P=g.get(L)}if(w.reverse(),w.length<2)return!1;this.cancelDetourPreview(t);const E=new he,y=w.map(L=>{const V=Hn(L.q,L.r,me);return new I(V.x,this.engine.getTopYByCoord(L.q,L.r)+.55,V.z)}),D=new ae().setFromPoints(y),H=new hr({color:366185,dashSize:.72,gapSize:.42,transparent:!0,opacity:.96,depthTest:!1,depthWrite:!1}),N=new Ni(D,H);N.computeLineDistances(),N.renderOrder=53,E.add(N);const G=new ri(.18,16);G.rotateX(-Math.PI/2);const k=new re({color:1096065,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1});for(let L=1;L<y.length-1;L+=3){const V=new Bt(G,k);V.position.copy(y[L]),V.renderOrder=53,E.add(V)}return this.rootGroup.add(E),this.detourPreviews.set(t,{routeId:t,coords:w,group:E}),!0}applyDetourPreview(t){const e=this.detourPreviews.get(t),n=this.routes.find(a=>a.data.id===t);if(!e||!n)return!1;const i=[],r=[];let o=0;for(let a=0;a<e.coords.length;a++){const l=e.coords[a],c=this.engine.getTileByCoord(l.q,l.r),u=new I(c.x,this.engine.getTileRestTopY(c.index),c.z);a>0&&(o+=u.distanceTo(i[a-1].position)),i.push({position:u,tileIndex:c.index,coord:{q:l.q,r:l.r}}),r.push(c.index)}return n.data.waypoints=i,n.data.traversedTileIndices=r,n.data.lengthUnits=o,n.data.snapMode="hex",this.cancelDetourPreview(t),this.onChangeCallback?.(),!0}clearEmergencyEvasion(t){const e=this.emergencyEvasions.get(t);e&&(this.disposeGroup(e.group),this.rootGroup.remove(e.group),this.emergencyEvasions.delete(t))}clearAllEmergencyEvasions(){for(const t of this.emergencyEvasions.values())this.disposeGroup(t.group),this.rootGroup.remove(t.group);this.emergencyEvasions.clear()}syncEmergencyEvasion(t,e,n,i){if(e.length===0)return this.clearEmergencyEvasion(t),!1;const r=[];for(const d of e){const h=this.findNearestWeatherEscapePath(d,n,i);h&&h.length>=2&&r.push(h)}if(r.length===0)return this.clearEmergencyEvasion(t),!1;const o=r.map(d=>`${d[0].q},${d[0].r}->${d[d.length-1].q},${d[d.length-1].r}:${d.length}`).join("|"),a=this.emergencyEvasions.get(t);if(a&&a.pathSig===o)return!0;this.clearEmergencyEvasion(t);const l=new he,c=new ri(.18,16);c.rotateX(-Math.PI/2);const u=new re({color:1096065,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1});for(const d of r){const h=d.map(p=>{const T=Hn(p.q,p.r,me);return new I(T.x,this.engine.getTopYByCoord(p.q,p.r)+.55,T.z)}),f=new ae().setFromPoints(h),m=new hr({color:366185,dashSize:.72,gapSize:.42,transparent:!0,opacity:.96,depthTest:!1,depthWrite:!1}),v=new Ni(f,m);v.computeLineDistances(),v.renderOrder=53,l.add(v);for(let p=1;p<h.length;p+=3){const T=new Bt(c,u);T.position.copy(h[p]),T.renderOrder=53,l.add(T)}const g=new Bt(c,u);g.position.copy(h[h.length-1]),g.renderOrder=53,l.add(g)}return this.rootGroup.add(l),this.emergencyEvasions.set(t,{pathSig:o,group:l}),!0}findNearestWeatherEscapePath(t,e,n){const i=ve(t.q,t.r),r=new Set([i]),o=new Map,a=[{q:t.q,r:t.r,clearDepth:0}];let l=0;const c=5e3;let u=null;for(;l<a.length&&r.size<c;){const f=a[l++];if(f.clearDepth>=2){u={q:f.q,r:f.r};break}for(let m=0;m<6;m++){const v=f.q+oi[m].q,g=f.r+oi[m].r,p=ve(v,g);if(r.has(p)||n(v,g))continue;r.add(p),o.set(p,{q:f.q,r:f.r});const x=e(v,g)?0:f.clearDepth+1;a.push({q:v,r:g,clearDepth:x})}}if(!u)return null;const d=[];let h=u;for(;h;){d.push(h);const f=ve(h.q,h.r);if(f===i)break;h=o.get(f)}return d.reverse(),d}exportRoutes(){return this.routes.map(t=>{const e=this.engine.getTileByIndex(t.data.startTileIndex),n=this.engine.getTileByIndex(t.data.endTileIndex);return{id:t.data.id,name:t.data.name,startCoord:e?{q:e.q,r:e.r}:{q:0,r:0},endCoord:n?{q:n.q,r:n.r}:{q:0,r:0},traversedCoords:t.data.traversedTileIndices.map(i=>this.engine.getTileByIndex(i)).filter(i=>i!==null).map(i=>({q:i.q,r:i.r})),isChannelConfirmed:t.data.isChannelConfirmed,waypoints:t.data.waypoints.map(i=>({x:i.position.x,y:i.position.y,z:i.position.z,q:i.coord?.q??null,r:i.coord?.r??null})),snapMode:t.data.snapMode,lengthUnits:t.data.lengthUnits,createdAt:t.data.createdAt}})}restoreRoutes(t){this.clearAllRoutes(),this.clearDraft(),this.routeCounter=0;for(const e of t){const n=this.engine.getTileByCoord(e.startCoord.q,e.startCoord.r),i=this.engine.getTileByCoord(e.endCoord.q,e.endCoord.r);if(!n||!i)continue;n.isStartPoint=!0,e.isChannelConfirmed&&(i.isEndPoint=!0);const r=this.getElevatedRouteY(),o=e.waypoints.map(d=>{const h=d.q!==null&&d.r!==null?this.engine.getTileByCoord(d.q,d.r):null;return{position:new I(d.x,r,d.z),tileIndex:h?.index??null,coord:h?{q:h.q,r:h.r}:null}});if(o.length<2)continue;const a=e.traversedCoords.map(d=>this.engine.getTileByCoord(d.q,d.r)?.index??-1).filter(d=>d>=0),l={id:e.id,name:e.name,startTileIndex:n.index,endTileIndex:i.index,traversedTileIndices:a,isChannelConfirmed:e.isChannelConfirmed,waypoints:o,snapMode:e.snapMode,lengthUnits:e.lengthUnits,createdAt:e.createdAt},c=this.buildSmoothCurve(o),u=this.createRenderedRoute(l,c);l.isChannelConfirmed&&(u.arrowGroup.visible=!1,u.endRing=this.createHexLoadingRing(l.endTileIndex),u.rootGroup.add(u.endRing.group)),this.routes.push(u),this.rootGroup.add(u.rootGroup),this.routeCounter++}this.onChangeCallback?.()}refreshElevations(){const t=this.getElevatedRouteY();for(const e of this.routes){for(const o of e.data.waypoints)o.position.y=t;const n=e.data.isChannelConfirmed,i=this.buildSmoothCurve(e.data.waypoints),r=this.createRenderedRoute(e.data,i);n&&(r.arrowGroup.visible=!1,r.endRing=this.createHexLoadingRing(e.data.endTileIndex),r.rootGroup.add(r.endRing.group)),this.disposeRenderedRoute(e),this.rootGroup.remove(e.rootGroup),Object.assign(e,r),this.rootGroup.add(e.rootGroup)}if(this.isDrawing()){for(const e of this.activeWaypoints)e.position.y=t;this.rebuildDraftVisuals()}}update(t){this.elapsedTime+=Math.min(t,.05),this.draftStartRing&&this.updateHexLoadingRing(this.draftStartRing);const e=new I,n=new I;for(const i of this.routes){if(this.updateHexLoadingRing(i.startRing),i.endRing&&this.updateHexLoadingRing(i.endRing),!i.arrowGroup.visible)continue;const r=i.chevronMeshes.length;if(r===0)continue;const a=3.8/Math.max(i.curve.getLength(),1);for(let l=0;l<r;l++){const c=(l/r+this.elapsedTime*a)%1;i.curve.getPointAt(c,e);const u=Math.min(.999,c+.015);i.curve.getPointAt(u,n);const d=i.chevronMeshes[l];d.position.set(e.x,e.y+.08,e.z),d.lookAt(n.x,n.y+.08,n.z)}}}hasAnyRouteStartAt(t){return this.routes.some(e=>e.data.startTileIndex===t)}hasAnyConfirmedRouteEndAt(t){return this.routes.some(e=>e.data.isChannelConfirmed&&e.data.endTileIndex===t)}computeTraversedTileIndices(t,e,n,i){const r=[],o=new Set,a=h=>{h<0||o.has(h)||(o.add(h),r.push(h))};a(n);const l=Math.max(24,Math.min(220,Math.round(e.getLength()*5)));let c=null;const u=this.engine.getTileByIndex(n);u&&(c={q:u.q,r:u.r});const d=new I;for(let h=1;h<=l;h++){e.getPointAt(h/l,d);const f=ws(d.x,d.z,me);if(c){const m=Br(c,f);for(const v of m){const g=this.engine.getTileByCoord(v.q,v.r);g&&a(g.index)}}else{const m=this.engine.getTileByCoord(f.q,f.r);m&&a(m.index)}c=f}for(const h of t)h.tileIndex!==null&&a(h.tileIndex);return a(i),r}createHexLoadingRing(t){const e=new he,n=h0(),i=new Bt(this.loadingRingGeom,n);return i.renderOrder=48,i.frustumCulled=!1,e.add(i),{group:e,material:n,tileIndex:t}}updateHexLoadingRing(t){const e=this.engine.getTileByIndex(t.tileIndex);e&&(t.group.position.set(e.x,this.engine.getTileTopY(t.tileIndex)+.025,e.z),t.material.uniforms.uTime.value=this.elapsedTime)}buildSmoothCurve(t){const e=t.map(n=>n.position.clone());if(e.length===2){const n=e[0].clone().lerp(e[1],.5);n.y+=Math.min(.45,e[0].distanceTo(e[1])*.04),e.splice(1,0,n)}return new Mh(e,!1,"centripetal",.45)}createRenderedRoute(t,e){const n=this.engine.palette,i=new he,r=new he;i.add(r);const o=e.getLength(),a=Math.max(24,Math.min(240,Math.round(o*8))),l=new re({color:n.routeCore,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.96}),c=new Bt(new Fi(e,a,.056,8,!1),l);c.renderOrder=50,r.add(c);const u=new re({color:n.routeGlow,transparent:!0,opacity:.2,depthTest:!1,depthWrite:!1}),d=new Bt(new Fi(e,a,.145,8,!1),u);d.renderOrder=49,r.add(d);const f=e.getPoints(a).map(w=>new I(w.x,this.engine.getTileRestTopY(t.startTileIndex)+a0,w.z)),m=new hr({color:n.routePreview,dashSize:.34,gapSize:.22,transparent:!0,opacity:.42,depthTest:!1,depthWrite:!1}),v=new Ni(new ae().setFromPoints(f),m);v.computeLineDistances(),v.renderOrder=47,r.add(v);const g=new re({color:n.routeCore,transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),p=new Nr(.12,.19,18),T=new ri(.2,24);t.waypoints.forEach((w,P)=>{if(P===0)return;const E=P===t.waypoints.length-1;if(!E&&t.snapMode==="free"&&P%5!==0)return;const y=new Bt(E?T:p,g);y.rotation.x=-Math.PI/2,y.position.set(w.position.x,w.position.y+.04,w.position.z),y.renderOrder=51,r.add(y)});const x=new re({color:n.routeArrow,side:le,depthTest:!1,depthWrite:!1}),_=Math.max(2,Math.min(28,Math.floor(o/2.6))),R=[];for(let w=0;w<_;w++){const P=new Bt(this.chevronGeom,x);P.renderOrder=52,r.add(P),R.push(P)}const C=this.createHexLoadingRing(t.startTileIndex);return i.add(C.group),{data:t,rootGroup:i,arrowGroup:r,curve:e,chevronMeshes:R,startRing:C,endRing:null}}rebuildDraftVisuals(){if(this.disposeGroup(this.draftGroup),this.draftGroup.clear(),this.draftStartRing=null,this.activeWaypoints.length===0)return;const t=this.engine.palette;if(this.draftStartRing=this.createHexLoadingRing(this.activeStartTileIndex),this.draftGroup.add(this.draftStartRing.group),this.activeWaypoints.length>=2){const e=this.buildSmoothCurve(this.activeWaypoints),n=Math.max(20,Math.min(200,Math.round(e.getLength()*7))),i=new re({color:t.routeCore,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.96}),r=new Bt(new Fi(e,n,.056,8,!1),i);r.renderOrder=50,this.draftGroup.add(r);const o=new re({color:t.routeGlow,transparent:!0,opacity:.22,depthTest:!1,depthWrite:!1}),a=new Bt(new Fi(e,n,.14,8,!1),o);a.renderOrder=49,this.draftGroup.add(a);const l=new re({color:t.routeCore,depthTest:!1,depthWrite:!1}),c=new ri(.14,16);for(let u=1;u<this.activeWaypoints.length;u++){if(this.snapMode==="free"&&u!==this.activeWaypoints.length-1&&u%4!==0)continue;const d=this.activeWaypoints[u],h=new Bt(c,l);h.rotation.x=-Math.PI/2,h.position.set(d.position.x,d.position.y+.04,d.position.z),h.renderOrder=51,this.draftGroup.add(h)}}}clearDraft(){this.disposeGroup(this.draftGroup),this.draftGroup.clear(),this.draftStartRing=null,this.activeWaypoints=[],this.activeStartTileIndex=-1,this.hasDragFreePoint=!1,this.previewLine&&(this.previewLine.visible=!1),this.previewEndDot.visible=!1}disposeRenderedRoute(t){this.disposeGroup(t.rootGroup)}disposeGroup(t){t.traverse(e=>{(e instanceof Bt||e instanceof Ni)&&(e.geometry&&e.geometry!==this.chevronGeom&&e.geometry!==this.loadingRingGeom&&e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material&&e.material.dispose())})}}const d0="'Inter', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif";function Lo(s,t,e){const n=$t.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}function f0(s){return 1-Math.pow(1-s,3)}function p0(s){const t=s.replace("#",""),e=parseInt(t.slice(0,2),16)/255,n=parseInt(t.slice(2,4),16)/255,i=parseInt(t.slice(4,6),16)/255;return .2126*e+.7152*n+.0722*i}function Tc(s,t){const e=document.createElement("canvas");e.width=t.canvasWidth,e.height=t.canvasHeight;const n=e.getContext("2d");n.clearRect(0,0,e.width,e.height),n.textAlign="center",n.textBaseline="middle";let i=t.fontSize;const r=e.width-56;do{if(n.font=`${t.fontWeight} ${i}px ${d0}`,n.measureText(s).width<=r||i<=24)break;i-=3}while(i>24);t.haloColor&&(n.shadowColor=t.haloColor,n.shadowBlur=14,n.shadowOffsetX=0,n.shadowOffsetY=2),n.fillStyle=t.color,n.fillText(s,e.width/2,e.height/2);const o=new An(e);return o.colorSpace=ge,o.anisotropy=8,o.needsUpdate=!0,o}class m0{engine;rootGroup=new he;visuals=new Map;flatQuat=new Vn().setFromEuler(new cn(-Math.PI/2,0,0));tmpQuat=new Vn;weatherDimmed=!1;constructor(t){this.engine=t,this.engine.scene.add(this.rootGroup)}setWeatherDimmed(t){if(this.weatherDimmed===t)return;this.weatherDimmed=t;const e=t?9079442:16777215,n=t?9079442:592139;for(const i of this.visuals.values())i.flatTextMat.color.setHex(e),i.liftedTextMat.color.setHex(e),i.stemMat.color.setHex(n),i.anchorMat.color.setHex(n)}syncTile(t){this.removeTile(t.index);const e=t.surfaceText?.englishText.trim();if(!t.surfaceText||!e)return;const n=this.buildVisual(t,t.surfaceText);this.visuals.set(t.index,n),this.rootGroup.add(n.root)}clearAll(){for(const t of this.visuals.values())this.disposeVisual(t),this.rootGroup.remove(t.root);this.visuals.clear()}removeTile(t){const e=this.visuals.get(t);e&&(this.disposeVisual(e),this.rootGroup.remove(e.root),this.visuals.delete(t))}refreshThemeOrColors(){for(const[t]of this.visuals){const e=this.engine.getTileByIndex(t);if(e&&e.surfaceText){const n=this.visuals.get(t)?.hoverT??0;this.syncTile(e);const i=this.visuals.get(t);i&&(i.hoverT=n)}}}refreshSingleTileColor(t){const e=this.engine.getTileByIndex(t);if(!e||!e.surfaceText||!this.visuals.has(t))return;const n=this.visuals.get(t)?.hoverT??0;this.syncTile(e);const i=this.visuals.get(t);i&&(i.hoverT=n)}update(t,e){if(this.visuals.size===0)return;const n=Math.min(t,.05),i=this.engine.camera.quaternion;for(const[r,o]of this.visuals){const a=this.engine.getTileByIndex(r);if(!a)continue;const l=e===r?1:0,c=l>o.hoverT?8.5:7;o.hoverT+=(l-o.hoverT)*(1-Math.exp(-c*n)),Math.abs(l-o.hoverT)<.001&&(o.hoverT=l);const u=o.hoverT,d=f0(u),h=this.engine.getTileTopY(r),m=h+.018+d*1.55;o.labelGroup.position.set(a.x,m,a.z),this.tmpQuat.slerpQuaternions(this.flatQuat,i,d),o.labelGroup.quaternion.copy(this.tmpQuat);const v=1+d*.34;o.labelGroup.scale.set(v,v,1);const g=this.weatherDimmed?.48:1;o.flatTextMat.opacity=(1-Lo(.12,.62,u))*g,o.flatTextMesh.visible=o.flatTextMat.opacity>.005,o.liftedTextMat.opacity=Lo(.08,.58,u)*g,o.liftedTextMesh.visible=o.liftedTextMat.opacity>.005;const p=Lo(.06,.65,u)*g;if(o.stemLine.visible=p>.005,o.anchorDot.visible=p>.005,o.stemMat.opacity=p*.88,o.anchorMat.opacity=p,o.stemLine.visible){const T=Math.max(h+.02,m-o.textHalfHeight*v-.06),x=o.stemLine.geometry.getAttribute("position");x.setXYZ(0,a.x,h+.018,a.z),x.setXYZ(1,a.x,T,a.z),x.needsUpdate=!0,o.anchorDot.position.set(a.x,h+.02,a.z)}}}buildVisual(t,e){const n=new he,i=new he;n.add(i);const r=e.englishText.trim();let o="#09090b";t.customColor&&(o=p0(t.customColor)>.5?"#09090b":"#ffffff");const a="#09090b",l="rgba(255, 255, 255, 0.88)",c=this.weatherDimmed?9079442:592139,u=Math.min(2.7,Math.max(1.75,r.length*.2+.85)),d=u*(160/512),h=d*.28,f=Tc(r,{fontSize:64,fontWeight:700,color:o,canvasWidth:512,canvasHeight:160}),m=new re({map:f,color:this.weatherDimmed?9079442:16777215,transparent:!0,opacity:this.weatherDimmed?.48:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v=new Bt(new Ce(u,d),m);v.position.z=.004,v.renderOrder=21,i.add(v);const g=Tc(r,{fontSize:66,fontWeight:700,color:a,haloColor:l,canvasWidth:512,canvasHeight:160}),p=new re({map:g,color:this.weatherDimmed?9079442:16777215,transparent:!0,opacity:0,depthWrite:!1}),T=new Bt(new Ce(u,d),p);T.position.z=.006,T.renderOrder=22,T.visible=!1,i.add(T);const x=new ae().setFromPoints([new I(t.x,t.baseY+.44,t.z),new I(t.x,t.baseY+.45,t.z)]),_=new Za({color:c,transparent:!0,opacity:0,depthWrite:!1}),R=new Ni(x,_);R.renderOrder=19,R.visible=!1,n.add(R);const C=new re({color:c,transparent:!0,opacity:0,depthWrite:!1}),w=new Bt(new ri(.08,20),C);w.rotation.x=-Math.PI/2,w.renderOrder=19,w.visible=!1,n.add(w);const P=this.engine.getTileTopY(t.index);return i.position.set(t.x,P+.018,t.z),i.quaternion.copy(this.flatQuat),{tileIndex:t.index,data:{...e},root:n,labelGroup:i,flatTextMesh:v,flatTextMat:m,liftedTextMesh:T,liftedTextMat:p,stemLine:R,stemMat:_,anchorDot:w,anchorMat:C,hoverT:0,textHalfHeight:h}}disposeVisual(t){const e=[t.flatTextMesh,t.liftedTextMesh,t.anchorDot];for(const n of e){n.geometry.dispose();const i=n.material;i.map?.dispose(),i.dispose()}t.stemLine.geometry.dispose(),t.stemMat.dispose()}}const g0=me*Math.sqrt(3),Er=1.5;function v0(s=128){const t=[],e=[],n=[];for(let r=0;r<=s;r++){const o=r/s*Math.PI*2,a=Math.cos(o),l=Math.sin(o);if(e.push(a,0,l),t.push(-1),e.push(a,0,l),t.push(1),r<s){const c=r*2;n.push(c,c+1,c+2),n.push(c+1,c+3,c+2)}}const i=new ae;return i.setAttribute("position",new qt(e,3)),i.setAttribute("aSide",new qt(t,1)),i.setIndex(n),i}function x0(s){return new Pe({transparent:!0,depthTest:!1,depthWrite:!1,side:le,uniforms:{uRadius:{value:.4},uHalfWidth:{value:.036},uColor:{value:new Rt(s)},uOpacity:{value:0}},vertexShader:`
      attribute float aSide;
      uniform float uRadius;
      uniform float uHalfWidth;
      varying float vSide;
      void main() {
        vSide = aSide;
        float r = max(0.05, uRadius + aSide * uHalfWidth);
        vec3 displaced = vec3(position.x * r, 0.0, position.z * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vSide;
      void main() {
        // Crisp anti-aliased thin stroke profile across ribbon width
        float edge = 1.0 - smoothstep(0.45, 1.0, abs(vSide));
        float alpha = edge * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `})}function Ec(s){if(s==="infinity")return{maxRadius:190,lifetimeSec:9,slotCount:6};const t=s*g0,e=s<=2?1.5:s<=4?3:4.5,n=Math.round(e/Er);return{maxRadius:t,lifetimeSec:e,slotCount:n}}class _0{engine;rootGroup=new he;sharedGeom;emitters=new Map;previewEmitter=null;elapsedTime=0;weatherDimmed=!1;constructor(t){this.engine=t,this.sharedGeom=v0(128),this.engine.scene.add(this.rootGroup)}syncTile(t){if(this.removeTile(t.index),!t.diffusionRing)return;const e=this.createEmitter(t.index,t.diffusionRing);this.emitters.set(t.index,e),this.rootGroup.add(e.group)}clearAll(){this.clearPreview(!1);for(const t of this.emitters.values())this.disposeEmitter(t),this.rootGroup.remove(t.group);this.emitters.clear()}removeTile(t){const e=this.emitters.get(t);e&&(this.disposeEmitter(e),this.rootGroup.remove(e.group),this.emitters.delete(t),(!this.previewEmitter||this.previewEmitter.tileIndex!==t)&&this.engine.restoreTileColor(t))}setWeatherDimmed(t){if(this.weatherDimmed!==t){this.weatherDimmed=t;for(const e of this.emitters.values()){const n=t?"#52525b":e.config.color;for(const i of e.pulses)i.material.uniforms.uColor.value.set(n)}if(this.previewEmitter){const e=t?"#52525b":this.previewEmitter.config.color;for(const n of this.previewEmitter.pulses)n.material.uniforms.uColor.value.set(e)}}}updateTileColor(t,e){const n=this.emitters.get(t),i=this.weatherDimmed?"#52525b":e;if(n){n.config.color=e;for(const r of n.pulses)r.material.uniforms.uColor.value.set(i)}if(this.previewEmitter&&this.previewEmitter.tileIndex===t){this.previewEmitter.config.color=e;for(const r of this.previewEmitter.pulses)r.material.uniforms.uColor.value.set(i)}}setPreview(t,e){if(!e){this.clearPreview();return}const n=this.emitters.get(t);if(n&&(n.group.visible=!1),this.previewEmitter&&this.previewEmitter.tileIndex===t&&this.previewEmitter.config.radius===e.radius){this.updateTileColor(t,e.color);return}this.clearPreview(!1),this.previewEmitter=this.createEmitter(t,e),this.rootGroup.add(this.previewEmitter.group)}clearPreview(t=!0){if(this.previewEmitter){const e=this.previewEmitter.tileIndex;if(this.disposeEmitter(this.previewEmitter),this.rootGroup.remove(this.previewEmitter.group),this.previewEmitter=null,t){const n=this.emitters.get(e);n?n.group.visible=!0:this.engine.restoreTileColor(e)}}}update(t){this.elapsedTime+=Math.min(t,.05);for(const e of this.emitters.values())e.group.visible&&this.updateEmitter(e);this.previewEmitter&&this.updateEmitter(this.previewEmitter)}createEmitter(t,e){const{slotCount:n}=Ec(e.radius),i=new he,r=[];for(let o=0;o<n;o++){const a=x0(this.weatherDimmed?"#52525b":e.color),l=new Bt(this.sharedGeom,a);l.frustumCulled=!1,l.renderOrder=14,i.add(l),r.push({mesh:l,material:a,phaseOffset:o*Er})}return{tileIndex:t,config:{...e},group:i,pulses:r,originTime:this.elapsedTime}}updateEmitter(t){const e=this.engine.getTileByIndex(t.tileIndex);if(!e)return;const{maxRadius:n,lifetimeSec:i}=Ec(t.config.radius),o=this.engine.getTileRestTopY(t.tileIndex)+.14,a=t.config.radius==="infinity"?.048:.04;t.group.position.set(e.x,o,e.z);const l=.28,c=Math.max(0,this.elapsedTime-t.originTime),u=c%Er/Er,d=Math.exp(-u*5.2);this.engine.setTilePulseFlash(t.tileIndex,t.config.color,d);for(const h of t.pulses){const f=c-h.phaseOffset;if(f<0){h.mesh.visible=!1;continue}h.mesh.visible=!0;const m=f%i/i,v=t.config.radius==="infinity"?Math.pow(m,.88):1-Math.pow(1-m,1.55),g=l+(n-l)*v,p=Math.min(1,m/.06),T=Math.pow(1-m,1.35),x=.92;h.material.uniforms.uRadius.value=g,h.material.uniforms.uHalfWidth.value=a,h.material.uniforms.uOpacity.value=p*T*x}}disposeEmitter(t){for(const e of t.pulses)e.material.dispose()}}const bc="'DengXian', '等线', 'Microsoft YaHei', sans-serif",Uo={plateau:{enPrefix:"Plateau",zhName:"高原"},basin:{enPrefix:"Basin",zhName:"盆地"},mountain:{enPrefix:"Mountain",zhName:"山脉"},valley:{enPrefix:"Valley",zhName:"谷地"}};function No(s){const t=["零","一","二","三","四","五","六","七","八","九"];if(s<=0)return"零";if(s<10)return t[s];if(s===10)return"十";if(s<20)return`十${t[s%10]}`;if(s<100){const e=Math.floor(s/10),n=s%10;return`${t[e]}十${n>0?t[n]:""}`}return String(s)}function y0(s,t,e=13){const n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}function M0(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256);const n=256/2,i=256/2,r=256*.455,o=()=>{e.beginPath();for(let c=0;c<6;c++){const u=c*Math.PI/3,d=n+Math.cos(u)*r,h=i+Math.sin(u)*r;c===0?e.moveTo(d,h):e.lineTo(d,h)}e.closePath()};o(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.fill(),e.save(),o(),e.clip(),e.strokeStyle="#09090b",e.lineWidth=7,e.lineCap="round";const a=36;for(let c=-256;c<=256*2;c+=a)e.beginPath(),e.moveTo(c-90,276),e.lineTo(c+90,-20),e.stroke();e.restore(),o(),e.strokeStyle="#09090b",e.lineWidth=7,e.stroke();const l=new An(t);return l.colorSpace=ge,l.anisotropy=8,l.needsUpdate=!0,l}function Bo(s,t,e){const r=document.createElement("canvas");r.width=1024,r.height=384;const o=r.getContext("2d");o.clearRect(0,0,1024,384),o.textAlign="center",o.textBaseline="middle";let a=e?112:148;const l=944;do{if(o.font=`600 ${a}px ${bc}`,o.measureText(s).width<=l||a<=56)break;a-=6}while(a>56);o.shadowColor=e?"rgba(90, 8, 8, 0.78)":"rgba(255, 255, 255, 0.92)",o.shadowBlur=18,o.fillStyle=e?"#ffffff":"#09090b",o.fillText(s,1024/2,384*.41),o.shadowBlur=16,o.font=`600 80px ${bc}`,o.fillStyle=e?"#ffffff":"#09090b",o.fillText(t,1024/2,384*.75);const c=new An(r);return c.colorSpace=ge,c.anisotropy=8,c.needsUpdate=!0,c}function wc(s,t){const e=me+.025,n=[],i=[];for(let o=0;o<s.length;o++){const a=s[o],l=o*7;n.push(a.x,t,a.z);for(let c=0;c<6;c++){const u=c*Math.PI/3;n.push(a.x+Math.cos(u)*e,t,a.z+Math.sin(u)*e)}for(let c=0;c<6;c++){const u=l+1+c,d=l+1+(c+1)%6;i.push(l,d,u)}}const r=new ae;return r.setAttribute("position",new qt(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function Ac(){return new Pe({transparent:!0,depthWrite:!1,side:le,uniforms:{uTime:{value:0},uDimmed:{value:0}},vertexShader:`
      varying vec2 vWorldXZ;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldXZ = wp.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDimmed;
      varying vec2 vWorldXZ;

      float hash21(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        // Primary coarse flickering red square noise blocks (isotropic, zero banding)
        vec2 cellA = floor(vWorldXZ * 4.2);
        float tickA = floor(uTime * 10.0);
        float nA = hash21(cellA + vec2(tickA * 19.3, tickA * 47.9));

        // Secondary finer rapid red pixel noise
        vec2 cellB = floor(vWorldXZ * 9.0);
        float tickB = floor(uTime * 16.0);
        float nB = hash21(cellB + vec2(tickB * 37.1, tickB * 13.7));

        // Solid crimson red foundation
        vec3 baseRed = vec3(0.84, 0.11, 0.13);
        vec3 brightRed = vec3(1.0, 0.28, 0.28);
        vec3 hotRed = vec3(1.0, 0.56, 0.52);
        vec3 darkRed = vec3(0.56, 0.04, 0.06);

        vec3 col = baseRed;

        if (nA > 0.78) {
          col = brightRed;
        } else if (nA < 0.22) {
          col = darkRed;
        }

        if (nB > 0.86) {
          col = mix(col, hotRed, 0.85);
        } else if (nB < 0.16) {
          col = mix(col, darkRed, 0.75);
        }

        if (uDimmed > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(0.26 + lum * 0.14);
        }

        gl_FragColor = vec4(col, 0.94);
      }
    `})}class S0{engine;rootGroup=new he;hatchMesh;hatchMat;selectedIndices=new Set;dragPath=[];isDragging=!1;dragStartIndex=-1;dragMovedAcrossMultiple=!1;dragStartWasSelected=!1;regions=[];counters={plateau:0,basin:0,mountain:0,valley:0};elapsedTime=0;weatherDimmed=!1;tmpMatrix=new Jt;tmpPos=new I;tmpQuat=new Vn;tmpScale=new I(1,1,1);onSelectionChange;constructor(t,e){this.engine=t,this.onSelectionChange=e,this.engine.scene.add(this.rootGroup);const n=new Ce(me*1.98,me*1.98);n.rotateX(-Math.PI/2);const i=M0();this.hatchMat=new re({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,side:le}),this.hatchMesh=new Aa(n,this.hatchMat,16384),this.hatchMesh.count=0,this.hatchMesh.frustumCulled=!1,this.hatchMesh.renderOrder=32,this.rootGroup.add(this.hatchMesh)}getSelectionCount(){return this.selectedIndices.size}isSelected(t){return this.selectedIndices.has(t)}hasSelection(){return this.selectedIndices.size>0}isTerrainLocked(t){const e=this.engine.getTileByIndex(t);return!!(e&&e.terrainKind!==null&&e.terrainKind!=="plain")}selectSingle(t){this.isTerrainLocked(t)||(this.selectedIndices.add(t),this.onSelectionChange?.(this.selectedIndices.size))}clearSelection(){this.selectedIndices.clear(),this.dragPath.length=0,this.hatchMesh.count=0,this.onSelectionChange?.(0)}beginDragSelection(t){this.isTerrainLocked(t)||(this.isDragging=!0,this.dragStartIndex=t,this.dragStartWasSelected=this.selectedIndices.has(t),this.dragMovedAcrossMultiple=!1,this.dragPath.length=0,this.dragPath.push(t),this.selectedIndices.add(t),this.onSelectionChange?.(this.selectedIndices.size))}extendDragSelection(t){if(!this.isDragging)return;const e=this.dragPath[this.dragPath.length-1];if(e===t)return;this.dragMovedAcrossMultiple=!0;const n=this.engine.getTileByIndex(e),i=this.engine.getTileByIndex(t);if(!n||!i)return;const r=Br({q:n.q,r:n.r},{q:i.q,r:i.r});let o=!1;for(let a=1;a<r.length;a++){const l=this.engine.getTileByCoord(r[a].q,r[a].r);if(!l||this.isTerrainLocked(l.index))continue;const c=this.dragPath.indexOf(l.index);c>=0&&this.dragPath.length-c>=4&&(o=!0),this.dragPath[this.dragPath.length-1]!==l.index&&this.dragPath.push(l.index),this.selectedIndices.add(l.index)}o&&this.fillEnclosedRegion(this.dragPath),this.onSelectionChange?.(this.selectedIndices.size)}endDragSelection(){if(this.isDragging){if(this.isDragging=!1,!this.dragMovedAcrossMultiple&&this.dragStartIndex>=0&&this.dragStartWasSelected)this.selectedIndices.delete(this.dragStartIndex),this.onSelectionChange?.(this.selectedIndices.size);else if(this.dragPath.length>=5){const t=this.engine.getTileByIndex(this.dragPath[0]),e=this.engine.getTileByIndex(this.dragPath[this.dragPath.length-1]);if(t&&e&&As({q:t.q,r:t.r},{q:e.q,r:e.r})<=2.5){const i=Br({q:e.q,r:e.r},{q:t.q,r:t.r});for(const r of i){const o=this.engine.getTileByCoord(r.q,r.r);o&&(this.dragPath.push(o.index),this.selectedIndices.add(o.index))}this.fillEnclosedRegion(this.dragPath),this.onSelectionChange?.(this.selectedIndices.size)}}this.dragPath.length=0,this.dragStartIndex=-1}}fillEnclosedRegion(t){const e=new Set;let n=1/0,i=-1/0,r=1/0,o=-1/0;for(const f of t){const m=this.engine.getTileByIndex(f);m&&(e.add(ve(m.q,m.r)),m.q<n&&(n=m.q),m.q>i&&(i=m.q),m.r<r&&(r=m.r),m.r>o&&(o=m.r))}if(e.size<4)return;const a=n-1,l=i+1,c=r-1,u=o+1,d=new Set,h=[{q:a,r:c}];for(d.add(ve(a,c));h.length>0;){const f=h.shift();for(const m of oi){const v=f.q+m.q,g=f.r+m.r;if(v<a||v>l||g<c||g>u)continue;const p=ve(v,g);d.has(p)||e.has(p)||(d.add(p),h.push({q:v,r:g}))}}for(let f=n;f<=i;f++)for(let m=r;m<=o;m++){const v=ve(f,m);if(!d.has(v)&&!e.has(v)){const g=this.engine.getTileByCoord(f,m);g&&!this.isTerrainLocked(g.index)&&this.selectedIndices.add(g.index)}}}applyTerrainToSelection(t){if(this.selectedIndices.size===0)return null;if(t==="plain")return this.clearSelection(),null;const e=Array.from(this.selectedIndices).filter(H=>!this.isTerrainLocked(H));if(e.length===0)return this.clearSelection(),null;const n=new Set(e),i=new Map,r=[];for(const H of e){const N=this.engine.getTileByIndex(H);if(!N)continue;let G=!1;for(const k of oi){const L=this.engine.getTileByCoord(N.q+k.q,N.r+k.r);if(!L||!n.has(L.index)){G=!0;break}}G&&(i.set(H,0),r.push(H))}for(;r.length>0;){const H=r.shift(),N=this.engine.getTileByIndex(H),G=i.get(H);for(const k of oi){const L=this.engine.getTileByCoord(N.q+k.q,N.r+k.r);L&&n.has(L.index)&&!i.has(L.index)&&(i.set(L.index,G+1),r.push(L.index))}}const o=[],a=[];let l=-1/0,c=1/0,u=-1/0,d=1/0,h=-1/0;for(const H of e){const N=this.engine.getTileByIndex(H);if(!N)continue;a.push(N);const G=i.get(H)??0,k=y0(N.q,N.r,t.length*7);let L=N.baseY;t==="plateau"?L=.42+Math.min(G,2)*.16+k*.04:t==="mountain"?L=.56+G*.54+k*.42:t==="basin"?L=-.22-Math.min(G,2)*.09-k*.03:t==="valley"?L=-.32-G*.34-k*.15:t==="controlled"&&(L=Math.max(N.baseY,.06)),L>l&&(l=L),N.x<c&&(c=N.x),N.x>u&&(u=N.x),N.z<d&&(d=N.z),N.z>h&&(h=N.z),o.push({index:H,targetY:L,terrainKind:t,waveImmune:!0})}this.engine.setTilesTerrainState(o);let f=0,m="Controlled Area",v="实控区域";if(t!=="controlled"){this.counters[t]+=1,f=this.counters[t];const H=Uo[t];m=`${H.enPrefix}${String(f).padStart(2,"0")}`,v=`${No(f)}号${H.zhName}`}const g={id:`terrain-${t}-${Date.now()}`,kind:t,sequence:f,tileIndices:e},p=new he;let T=null,x=null;if(t==="controlled"){const H=wc(a,l+.42+.02);x=Ac(),T=new Bt(H,x),T.renderOrder=22,p.add(T)}const _=Math.max(3,u-c+me*1.8),R=Math.max(2.2,h-d+me*1.8),C=Bo(m,v,t==="controlled"),w=new re({map:C,transparent:!0,depthWrite:!1,side:le}),P=$t.clamp(_*.92,3.4,24),E=$t.clamp(P*(384/1024),1.3,R*.95),y=new Bt(new Ce(P,E),w);y.rotation.x=-Math.PI/2,y.position.set((c+u)/2,l+.42+.14,(d+h)/2),y.renderOrder=26,p.add(y),this.rootGroup.add(p);const D={data:g,group:p,labelMesh:y,controlledMesh:T,controlledMat:x};return this.regions.push(D),this.weatherDimmed&&this.applyDimToRegion(D,!0),this.clearSelection(),g}setWeatherDimmed(t){if(this.weatherDimmed!==t){this.weatherDimmed=t;for(const e of this.regions)this.applyDimToRegion(e,t)}}applyDimToRegion(t,e){if(t.controlledMat&&(t.controlledMat.uniforms.uDimmed.value=e?1:0),t.labelMesh){const n=t.labelMesh.material;e?(n.color.setHex(8947856),n.opacity=.58):(n.color.setHex(16777215),n.opacity=1)}}getRegionAtTile(t){const e=this.regions.find(r=>r.data.tileIndices.includes(t));if(!e)return null;let n=e.data.customEnTitle??"Controlled Area",i=e.data.customZhSubtitle??"实控区域";if(e.data.kind!=="controlled"&&e.data.kind!=="plain"){const r=Uo[e.data.kind];n=e.data.customEnTitle??`${r.enPrefix}${String(e.data.sequence).padStart(2,"0")}`,i=e.data.customZhSubtitle??`${No(e.data.sequence)}号${r.zhName}`}return{id:e.data.id,kind:e.data.kind,enTitle:n,zhSubtitle:i,tileCount:e.data.tileIndices.length}}undoTerrainAtTile(t){const e=this.regions.findIndex(i=>i.data.tileIndices.includes(t));if(e===-1){const i=this.engine.getTileByIndex(t);return!i||!i.terrainKind||i.terrainKind==="plain"?!1:(this.engine.setTilesTerrainState([{index:t,targetY:0,terrainKind:null,waveImmune:!1}]),!0)}const n=this.regions.splice(e,1)[0];return this.engine.setTilesTerrainState(n.data.tileIndices.map(i=>({index:i,targetY:0,terrainKind:null,waveImmune:!1}))),n.group.traverse(i=>{if(i instanceof Bt){if(i.geometry?.dispose(),Array.isArray(i.material))i.material.forEach(r=>r.dispose());else if(i.material){const r=i.material;r.map?.dispose(),r.dispose()}}}),this.rootGroup.remove(n.group),!0}renameRegion(t,e,n){const i=this.regions.find(u=>u.data.id===t);if(!i||!i.labelMesh)return!1;const r=e.trim()||"Terrain",o=n.trim();i.data.customEnTitle=r,i.data.customZhSubtitle=o;const a=i.data.kind==="controlled",l=Bo(r,o,a),c=i.labelMesh.material;return c.map?.dispose(),c.map=l,c.needsUpdate=!0,!0}exportState(){return{regions:this.regions.map(t=>({id:t.data.id,kind:t.data.kind,sequence:t.data.sequence,customEnTitle:t.data.customEnTitle,customZhSubtitle:t.data.customZhSubtitle,coords:t.data.tileIndices.map(e=>this.engine.getTileByIndex(e)).filter(e=>!!e).map(e=>({q:e.q,r:e.r}))})),counters:{...this.counters}}}clearAll(){this.clearSelection();for(const t of this.regions)t.group.traverse(e=>{if(e instanceof Bt){if(e.geometry?.dispose(),Array.isArray(e.material))e.material.forEach(n=>n.dispose());else if(e.material){const n=e.material;n.map?.dispose(),n.dispose()}}}),this.rootGroup.remove(t.group);this.regions.length=0,this.counters.plateau=0,this.counters.basin=0,this.counters.mountain=0,this.counters.valley=0}restoreState(t,e){this.clearAll(),this.counters.plateau=e.plateau??0,this.counters.basin=e.basin??0,this.counters.mountain=e.mountain??0,this.counters.valley=e.valley??0;for(const n of t){if(n.kind==="plain")continue;const i=[];let r=-1/0,o=1/0,a=-1/0,l=1/0,c=-1/0;for(const w of n.coords){const P=this.engine.getTileByCoord(w.q,w.r);P&&(i.push(P),P.baseY>r&&(r=P.baseY),P.x<o&&(o=P.x),P.x>a&&(a=P.x),P.z<l&&(l=P.z),P.z>c&&(c=P.z))}if(i.length===0)continue;let u=n.customEnTitle??"Controlled Area",d=n.customZhSubtitle??"实控区域";if(n.kind!=="controlled"){const w=Uo[n.kind];u=n.customEnTitle??`${w.enPrefix}${String(n.sequence).padStart(2,"0")}`,d=n.customZhSubtitle??`${No(n.sequence)}号${w.zhName}`}const h=new he;let f=null,m=null;if(n.kind==="controlled"){const w=wc(i,r+.42+.02);m=Ac(),f=new Bt(w,m),f.renderOrder=22,h.add(f)}const v=Math.max(3,a-o+me*1.8),g=Math.max(2.2,c-l+me*1.8),p=Bo(u,d,n.kind==="controlled"),T=new re({map:p,transparent:!0,depthWrite:!1,side:le}),x=$t.clamp(v*.92,3.4,24),_=$t.clamp(x*(384/1024),1.3,g*.95),R=new Bt(new Ce(x,_),T);R.rotation.x=-Math.PI/2,R.position.set((o+a)/2,r+.42+.14,(l+c)/2),R.renderOrder=26,h.add(R),this.rootGroup.add(h);const C={data:{id:n.id,kind:n.kind,sequence:n.sequence,customEnTitle:n.customEnTitle,customZhSubtitle:n.customZhSubtitle,tileIndices:i.map(w=>w.index)},group:h,labelMesh:R,controlledMesh:f,controlledMat:m};this.regions.push(C),this.weatherDimmed&&this.applyDimToRegion(C,!0)}}update(t){this.elapsedTime+=Math.min(t,.05);for(const i of this.regions)i.controlledMat&&(i.controlledMat.uniforms.uTime.value=this.elapsedTime);if(this.selectedIndices.size===0){this.hatchMesh.count=0;return}let n=0;for(const i of this.selectedIndices){if(n>=16384)break;const r=this.engine.getTileByIndex(i);r&&(this.tmpPos.set(r.x,this.engine.getTileTopY(i)+.024,r.z),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.hatchMesh.setMatrixAt(n++,this.tmpMatrix))}this.hatchMesh.count=n,this.hatchMesh.instanceMatrix.needsUpdate=!0}}const Cc=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]],Rc='"DengXian", "等线", "Microsoft YaHei", sans-serif',T0={disaster:{enPrefix:"Disaster",zhName:"受灾区域"},strike:{enPrefix:"Strike",zhName:"打击区域"}};function E0(s){const t=["零","一","二","三","四","五","六","七","八","九"];if(s<=0)return"零";if(s<10)return t[s];if(s===10)return"十";if(s<20)return`十${t[s%10]}`;if(s<100){const e=Math.floor(s/10),n=s%10;return`${t[e]}十${n===0?"":t[n]}`}return String(s)}function b0(s,t){const i=document.createElement("canvas");i.width=1024,i.height=384;const r=i.getContext("2d");r.clearRect(0,0,1024,384),r.textAlign="center",r.textBaseline="middle";let o=148;const a=944;do{if(r.font=`600 ${o}px ${Rc}`,r.measureText(s).width<=a||o<=56)break;o-=6}while(o>56);r.shadowColor="rgba(255, 255, 255, 0.94)",r.shadowBlur=18,r.fillStyle="#09090b",r.fillText(s,1024/2,384*.41),r.shadowBlur=16,r.font=`600 80px ${Rc}`,r.fillStyle="#09090b",r.fillText(t,1024/2,384*.75);const l=new An(i);return l.colorSpace=ge,l.anisotropy=8,l.needsUpdate=!0,l}function w0(s,t){const e=Oe+.012,n=[],i=[],r=[],o=[];for(let l=0;l<s.length;l++){const c=s[l],u=t.getTileRestTopY(c.index)+.022,d=l*7,h=(l*.37+Math.abs(c.q*.19+c.r*.29))%1,f=l===0||l%3!==2?1:0;n.push(c.x,u,c.z),i.push(h),r.push(f);for(let m=0;m<6;m++){const v=m*Math.PI/3;n.push(c.x+Math.cos(v)*e,u,c.z+Math.sin(v)*e),i.push(h),r.push(f)}for(let m=0;m<6;m++){const v=d+1+m,g=d+1+(m+1)%6;o.push(d,g,v)}}const a=new ae;return a.setAttribute("position",new qt(n,3)),a.setAttribute("aTilePhase",new qt(i,1)),a.setAttribute("aStrobe",new qt(r,1)),a.setIndex(o),a.computeVertexNormals(),a}function A0(){return new Pe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:le,uniforms:{uTime:{value:0}},vertexShader:`
      attribute float aTilePhase;
      attribute float aStrobe;
      varying float vPhase;
      varying float vStrobe;
      void main() {
        vPhase = aTilePhase;
        vStrobe = aStrobe;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying float vPhase;
      varying float vStrobe;
      void main() {
        if (vStrobe > 0.5) {
          // Staggered crisp alternation between bright yellow and deep black
          float cycle = fract(uTime * 1.85 + vPhase);
          float isYellow = step(0.5, cycle);
          vec3 brightYellow = vec3(0.99, 0.88, 0.18);
          vec3 pureBlack = vec3(0.05, 0.05, 0.06);
          vec3 col = mix(pureBlack, brightYellow, isYellow);
          gl_FragColor = vec4(col, 0.94);
        } else {
          // Leave non-flashing tiles completely clean (avoid orange+white peach tint)
          discard;
        }
      }
    `})}function C0(){return new Pe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:le,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vWorldXZ;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldXZ = wp.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vWorldXZ;
      void main() {
        // Stripes oriented along (-1, +1) translating along (+1, +1) = top-left -> bottom-right
        float coord = (vWorldXZ.x + vWorldXZ.y) * 1.15 - uTime * 1.65;
        float band = fract(coord);
        float stripe = smoothstep(0.05, 0.11, band) * (1.0 - smoothstep(0.46, 0.52, band));

        vec3 stripeRed = vec3(0.92, 0.15, 0.15);
        vec3 baseTint = vec3(0.86, 0.15, 0.15);
        vec3 col = mix(baseTint, stripeRed, stripe);
        float alpha = mix(0.16, 0.90, stripe);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function R0(s,t){const e=s,n=Math.max(.4,s-t),i=[-e,0,-e,e,0,-e,e,0,e,-e,0,e,-n,0,-n,n,0,-n,n,0,n,-n,0,n],r=[0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7],o=new ae;return o.setAttribute("position",new qt(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function P0(){return new Pe({transparent:!0,depthTest:!1,depthWrite:!1,side:le,uniforms:{uOpacity:{value:0},uFlash:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vLocalXZ;
      void main() {
        vLocalXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uFlash;
      uniform float uTime;
      varying vec2 vLocalXZ;
      void main() {
        vec3 pureYellow = vec3(0.98, 0.80, 0.08);
        // Brighten toward luminous yellow-white during the two warning flashes
        vec3 col = mix(pureYellow, vec3(1.0, 0.97, 0.65), uFlash * 0.72);
        gl_FragColor = vec4(col, uOpacity * 0.96);
      }
    `})}class I0{engine;rootGroup=new he;zones=[];pendingCordons=[];counters={disaster:0,strike:0};elapsedTime=0;constructor(t){this.engine=t,this.engine.scene.add(this.rootGroup)}markZoneAt(t,e){const n=this.engine.getTileByIndex(t);if(!n)return[];const i=[n.index],r=new Set([n.index]);for(const[l,c]of Cc){const u=this.engine.getTileByCoord(n.q+l,n.r+c);u&&!r.has(u.index)&&(r.add(u.index),i.push(u.index))}if(i.length<7)for(let l=1;l<i.length&&i.length<7;l++){const c=this.engine.getTileByIndex(i[l]);for(const[u,d]of Cc){if(i.length>=7)break;const h=this.engine.getTileByCoord(c.q+u,c.r+d);h&&!r.has(h.index)&&(r.add(h.index),i.push(h.index))}}this.counters[e]+=1;const o=this.counters[e],a=`tz-${e}-${Date.now()}-${o}`;return e==="strike"?(this.engine.triggerStrikeShockwave(n.x,n.z),this.createRenderedZone(a,e,o,i)):this.spawnDisasterCordon(a,o,i),i}spawnDisasterCordon(t,e,n){let i=1/0,r=-1/0,o=1/0,a=-1/0,l=0;for(const m of n){const v=this.engine.getTileByIndex(m);v&&(v.x<i&&(i=v.x),v.x>r&&(r=v.x),v.z<o&&(o=v.z),v.z>a&&(a=v.z),v.baseY>l&&(l=v.baseY))}const c=Math.max(r-i,a-o)+Oe*2.7,u=Math.max(3.6,c*.52),d=R0(u,.56),h=P0(),f=new Bt(d,h);f.position.set((i+r)/2,l+Fe+.09,(o+a)/2),f.scale.setScalar(1.28),f.renderOrder=52,this.rootGroup.add(f),this.pendingCordons.push({id:t,sequence:e,tileIndices:[...n],mesh:f,material:h,age:0})}removeZonesContaining(t){let e=!1;for(let n=this.zones.length-1;n>=0;n--)this.zones[n].tileIndices.includes(t)&&(this.disposeZone(this.zones[n]),this.zones.splice(n,1),e=!0);return e}hasTile(t){for(const e of this.zones)if(e.tileIndices.includes(t))return!0;return!1}isStrikeTile(t){for(const e of this.zones)if(e.kind==="strike"&&e.tileIndices.includes(t))return!0;return!1}isDisasterTile(t){for(const e of this.zones)if(e.kind==="disaster"&&e.tileIndices.includes(t))return!0;return!1}exportState(){return{zones:this.zones.map(t=>({id:t.id,kind:t.kind,sequence:t.sequence,coords:t.tileIndices.map(e=>this.engine.getTileByIndex(e)).filter(e=>!!e).map(e=>({q:e.q,r:e.r}))})),counters:{...this.counters}}}clearAll(){for(const t of this.pendingCordons)this.rootGroup.remove(t.mesh),t.mesh.geometry.dispose(),t.material.dispose();this.pendingCordons.length=0;for(const t of this.zones)this.disposeZone(t);this.zones.length=0,this.counters.disaster=0,this.counters.strike=0}restoreState(t,e){if(this.clearAll(),e&&(this.counters.disaster=e.disaster??0,this.counters.strike=e.strike??0),!!t)for(const n of t){const i=[];for(const r of n.coords){const o=this.engine.getTileByCoord(r.q,r.r);o&&i.push(o.index)}i.length>0&&this.createRenderedZone(n.id,n.kind,n.sequence,i)}}update(t){const e=Math.min(t,.05);if(!(this.zones.length===0&&this.pendingCordons.length===0)){this.elapsedTime+=e;for(const n of this.zones)n.overlayMat.uniforms.uTime.value=this.elapsedTime;for(let n=this.pendingCordons.length-1;n>=0;n--){const i=this.pendingCordons[n];i.age+=e,i.material.uniforms.uTime.value=this.elapsedTime;const r=i.age;if(r<.28){const o=r/.28,a=1-Math.pow(1-o,3);i.mesh.scale.setScalar(1.28-.28*a),i.material.uniforms.uOpacity.value=a,i.material.uniforms.uFlash.value=0}else if(r<.92){i.mesh.scale.setScalar(1);const a=(r-.28)%.32/.32,l=a<.45?Math.sin(a/.45*Math.PI):0,c=a>=.45&&a<.72?.22:1;i.material.uniforms.uOpacity.value=c,i.material.uniforms.uFlash.value=l}else if(r<1.32){const o=(r-.92)/.4,a=1-o*o;i.mesh.scale.setScalar(1+o*.06),i.material.uniforms.uOpacity.value=Math.max(0,a),i.material.uniforms.uFlash.value=0}else this.rootGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.material.dispose(),this.pendingCordons.splice(n,1),this.createRenderedZone(i.id,"disaster",i.sequence,i.tileIndices)}}}createRenderedZone(t,e,n,i){const r=i.map(y=>this.engine.getTileByIndex(y)).filter(y=>!!y);if(r.length===0)return;const o=new he,a=w0(r,this.engine),l=e==="disaster"?A0():C0(),c=new Bt(a,l);c.renderOrder=24,o.add(c);let u=1/0,d=-1/0,h=1/0,f=-1/0,m=0;for(const y of r)y.x<u&&(u=y.x),y.x>d&&(d=y.x),y.z<h&&(h=y.z),y.z>f&&(f=y.z),y.baseY>m&&(m=y.baseY);const v=T0[e],g=String(n).padStart(2,"0"),p=`${v.enPrefix}${g}`,T=`${E0(n)}号${v.zhName}`,x=b0(p,T),_=new re({map:x,transparent:!0,depthWrite:!1,side:le}),R=Math.max(4.4,d-u+Oe*2),C=Math.max(3.6,f-h+Oe*2),w=$t.clamp(R*.94,4.4,24),P=$t.clamp(w*(384/1024),1.65,C*.95),E=new Bt(new Ce(w,P),_);E.rotation.x=-Math.PI/2,E.position.set((u+d)/2,m+Fe+.18,(h+f)/2),E.renderOrder=28,o.add(E),this.rootGroup.add(o),this.zones.push({id:t,kind:e,sequence:n,tileIndices:[...i],group:o,overlayMesh:c,overlayMat:l,labelMesh:E})}disposeZone(t){this.rootGroup.remove(t.group),t.overlayMesh.geometry.dispose(),t.overlayMat.dispose(),t.labelMesh.geometry.dispose();const e=t.labelMesh.material;e.map?.dispose(),e.dispose()}}const zi={thunderstorm:{kind:"thunderstorm",en:"Thunderstorm",zh:"雷暴",color:"#93c5fd",hasStrikes:!0,movable:!1,stepIntervalSec:0,defaultProb:30},sandstorm:{kind:"sandstorm",en:"Sandstorm",zh:"沙尘暴",color:"#c49a5c",hasStrikes:!1,movable:!0,stepIntervalSec:3.4,defaultProb:45},emp:{kind:"emp",en:"EMP Storm",zh:"电磁风暴",color:"#facc15",hasStrikes:!0,movable:!0,stepIntervalSec:2.6,defaultProb:75},heavy_rain:{kind:"heavy_rain",en:"Heavy Rain",zh:"强降雨",color:"#7c90a6",hasStrikes:!1,movable:!1,stepIntervalSec:0,defaultProb:65}},Pc={thunderstorm:zi.thunderstorm.defaultProb,sandstorm:zi.sandstorm.defaultProb,emp:zi.emp.defaultProb,heavy_rain:zi.heavy_rain.defaultProb},D0=["thunderstorm","sandstorm","emp","heavy_rain"],Ua=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]],ps=Ua.map(([s,t])=>{const e=Hn(s,t,me),n=Math.hypot(e.x,e.z)||1;return{dq:s,dr:t,dx:e.x,dz:e.z,ux:e.x/n,uz:e.z/n,stepLen:n}}),ai='"DengXian", "等线", "Microsoft YaHei", sans-serif',L0={emp:4,thunderstorm:3,sandstorm:2,heavy_rain:1},Ic=new Set;function U0(s,t,e=16){const n=6*e,i=[],r=[],o=[],a=[],l=[];for(let u=0;u<6;u++){const d=u*Math.PI/3;l.push({x:Math.cos(d)*s,z:Math.sin(d)*s})}for(let u=0;u<6;u++){const d=l[u],h=l[(u+1)%6],f=h.x-d.x,m=h.z-d.z,v=Math.hypot(f,m)||1,g=m/v,p=-f/v;for(let T=0;T<e;T++){const x=T/e,_=d.x+f*x,R=d.z+m*x,C=(u*e+T)/n;i.push(_-g*t,0,R-p*t),r.push(-1),o.push(C),i.push(_+g*t,0,R+p*t),r.push(1),o.push(C)}}{const u=l[0],d=l[1],h=d.x-u.x,f=d.z-u.z,m=Math.hypot(h,f)||1,v=f/m,g=-h/m;i.push(u.x-v*t,0,u.z-g*t),r.push(-1),o.push(1),i.push(u.x+v*t,0,u.z+g*t),r.push(1),o.push(1)}for(let u=0;u<n;u++){const d=u*2;a.push(d,d+1,d+2),a.push(d+1,d+3,d+2)}const c=new ae;return c.setAttribute("position",new qt(i,3)),c.setAttribute("aSide",new qt(r,1)),c.setAttribute("aProgress",new qt(o,1)),c.setIndex(a),c}function N0(s=5.4,t=3.4,e=1.15){const n=e*.5,i=-e*.5,r=n-t,o=i-t,a=[n,0,0,i,0,0,r,0,-s,o,0,-s,r,0,s,o,0,s],l=[0,2,1,1,2,3,0,1,4,1,5,4],c=new ae;return c.setAttribute("position",new qt(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function Dc(s){return new Pe({transparent:!0,depthTest:!1,depthWrite:!1,side:le,uniforms:{uTime:{value:0},uPhase:{value:s},uBaseColor:{value:new Rt("#dc2626")},uHeadColor:{value:new Rt("#ff4d4d")},uHotColor:{value:new Rt("#ffe4e6")}},vertexShader:`
      attribute float aSide;
      attribute float aProgress;
      varying float vSide;
      varying float vProgress;
      void main() {
        vSide = aSide;
        vProgress = aProgress;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPhase;
      uniform vec3 uBaseColor;
      uniform vec3 uHeadColor;
      uniform vec3 uHotColor;
      varying float vSide;
      varying float vProgress;
      void main() {
        float head1 = fract(-uTime * 0.75 + uPhase);
        float head2 = fract(head1 + 0.5);
        float arcLen = 0.34;

        float d1 = fract(vProgress - head1);
        float d2 = fract(vProgress - head2);

        float edgeMask = 1.0 - smoothstep(0.68, 1.0, abs(vSide));

        float trackAlpha = 0.42;
        float arcAlpha = 0.0;
        float headMix = 0.0;

        if (d1 < arcLen) {
          float tail = 1.0 - d1 / arcLen;
          arcAlpha = max(arcAlpha, pow(tail, 1.1) * 1.0);
          headMix = max(headMix, pow(tail, 2.4));
        }
        if (d2 < arcLen) {
          float tail = 1.0 - d2 / arcLen;
          arcAlpha = max(arcAlpha, pow(tail, 1.25) * 0.92);
          headMix = max(headMix, pow(tail, 2.8) * 0.85);
        }

        float pulse = 0.92 + 0.08 * sin(uTime * 8.0 + uPhase * 6.2831);
        float alpha = max(trackAlpha, arcAlpha) * edgeMask * pulse;
        vec3 col = mix(uBaseColor, uHeadColor, clamp(arcAlpha, 0.0, 1.0));
        col = mix(col, uHotColor, headMix * 0.45);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function B0(s,t){const e=s>=0?`+${s}`:`${s}`,n=t>=0?`+${t}`:`${t}`;return`Q ${e} · R ${n}`}function Lc(s,t){const e=document.createElement("canvas");e.width=1024,e.height=384;const n=e.getContext("2d");n.clearRect(0,0,e.width,e.height),n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(255, 255, 255, 0.9)",n.shadowBlur=18;let i=128;const r=e.width-64;do{if(n.font=`700 ${i}px ${ai}`,n.measureText(s).width<=r||i<=64)break;i-=6}while(i>64);n.fillStyle="#dc2626",n.fillText(s,e.width/2,138),n.font=`600 80px ${ai}`,n.fillStyle="#dc2626",n.fillText(t,e.width/2,276);const o=new An(e);return o.colorSpace=ge,o.anisotropy=4,o.needsUpdate=!0,o}function Fo(s,t,e){const n=s.getContext("2d"),i=s.width,r=s.height;n.clearRect(0,0,i,r),n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(255, 255, 255, 0.9)",n.shadowBlur=8,n.font='700 32px "JetBrains Mono", "Cascadia Mono", Consolas, monospace',n.fillStyle="#09090b",n.fillText(B0(t,e),i/2,r/2)}function Uc(s,t){const e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i),e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(255, 255, 255, 0.92)",e.shadowBlur=14,e.font=`700 104px ${ai}`,e.fillStyle="#ea580c",e.fillText("INTERCEPT",n/2,118),e.font=`600 58px ${ai}`,e.fillStyle="#09090b",e.fillText(`预计交汇 · 约 ${t}s`,n/2,232)}function Nc(s,t,e,n){const i=s.width,r=s.height,o=s.getContext("2d");o.clearRect(0,0,i,r),o.textAlign="center",o.textBaseline="middle";let a=132;const l=i-72;do{if(o.font=`700 ${a}px ${ai}`,o.measureText(t).width<=l||a<=54)break;a-=6}while(a>54);o.shadowColor="rgba(255, 255, 255, 0.82)",o.shadowBlur=18,o.fillStyle="#09090b",o.fillText(t,i/2,r*.28),o.shadowBlur=14,o.font=`600 74px ${ai}`,o.fillStyle="#09090b",o.fillText(e,i/2,r*.56);const c=Math.max(0,Math.ceil(n));o.shadowColor="rgba(9, 9, 11, 0.78)",o.shadowBlur=12,o.font=`600 48px ${ai}`,o.fillStyle="#ffffff",o.fillText(`预计 ${c} 秒后结束`,i/2,r*.82)}class F0{engine;rootGroup=new he;strikeGeom;chevronGeom;sharedImpactTitleTex=null;sharedContactTitleTex=null;active=!1;hasGenerated=!1;fadeState="hidden";fadeAlpha=0;anchorX=0;anchorZ=0;probabilities={...Pc};tileColorByKey=new Map;tileKindByKey=new Map;zones=[];strikes=[];contactWarnings=[];interceptMarkers=new Map;scratchDisruptedTiles=new Set;dirtyKeySet=new Set;contactCheckAccum=0;lastContactKey="";elapsedTime=0;constructor(t){this.engine=t,this.strikeGeom=U0(Oe+.03,.115,16),this.chevronGeom=N0(5.4,3.4,1.15),this.rootGroup.visible=!1,this.engine.scene.add(this.rootGroup)}getSharedImpactTitleTexture(){return this.sharedImpactTitleTex||(this.sharedImpactTitleTex=Lc("IMPACT POINT","预计落点")),this.sharedImpactTitleTex}getSharedContactTitleTexture(){return this.sharedContactTitleTex||(this.sharedContactTitleTex=Lc("CONTACT IMMINENT","即将接触")),this.sharedContactTitleTex}isActive(){return this.active}getWeatherKindAtKey(t){return this.active?this.tileKindByKey.get(t)??null:null}getProbabilities(){return{...this.probabilities}}getActiveSummary(){return{zoneCount:this.zones.length,tileCount:this.tileColorByKey.size}}setActive(t){if(this.active=t,t){const e=this.engine.getStreamCenterWorld(),n=Math.hypot(e.x-this.anchorX,e.z-this.anchorZ)>175;(!this.hasGenerated||n)&&this.generateZones(),this.fadeAlpha=Math.max(.01,this.fadeAlpha),this.fadeState="fading_in",this.rootGroup.visible=!0,this.engine.setWeatherOverlay(!0,this.tileColorByKey,this.fadeAlpha),this.applyOverlayFade(this.fadeAlpha),this.refreshContactWarnings()}else{if(this.fadeState==="hidden")return;this.fadeState="fading_out_to_off",this.clearInterceptMarkers(),this.engine.setDisruptedChannelTiles(Ic)}}setProbability(t,e){this.probabilities[t]=Math.round($t.clamp(e,0,100)),this.regenerate()}resetProbabilities(){this.probabilities={...Pc},this.regenerate()}regenerate(){if(this.active&&this.hasGenerated&&this.fadeAlpha>.15){this.fadeState="fading_out_to_regen";return}this.generateZones(),this.active&&(this.fadeAlpha=.01,this.fadeState="fading_in",this.rootGroup.visible=!0,this.engine.setWeatherOverlay(!0,this.tileColorByKey,this.fadeAlpha),this.applyOverlayFade(this.fadeAlpha),this.refreshContactWarnings())}applyOverlayFade(t){const e=this.engine.getStreamCenterWorld();for(const n of this.zones){const i=Math.hypot(n.centerX-e.x,n.centerZ-e.z),r=1-$t.smoothstep(i,165,245),o=t*r;n.labelMesh.material.opacity=o}for(const n of this.strikes)n.topLabelSprite.material.opacity=t,n.coordSprite.material.opacity=t,n.ringMesh.visible=t>.12;for(const n of this.contactWarnings)n.topLabelSprite&&(n.topLabelSprite.material.opacity=t),n.coordSprite&&(n.coordSprite.material.opacity=t);for(const n of this.interceptMarkers.values())n.sprite.material.opacity=t}update(t){if(this.fadeState==="hidden")return!1;const e=Math.min(t,.05);if(this.elapsedTime+=e,this.fadeState==="fading_in"){this.fadeAlpha=Math.min(1,this.fadeAlpha+e/.55);const r=1-Math.pow(1-this.fadeAlpha,2.2);this.engine.setWeatherFadeAlpha(r),this.applyOverlayFade(r),this.fadeAlpha>=1&&(this.fadeState="visible",this.engine.setWeatherFadeAlpha(1),this.applyOverlayFade(1))}else if(this.fadeState==="fading_out_to_off"){this.fadeAlpha=Math.max(0,this.fadeAlpha-e/.42);const r=this.fadeAlpha*this.fadeAlpha;return this.engine.setWeatherFadeAlpha(r),this.applyOverlayFade(r),this.fadeAlpha<=0&&(this.fadeState="hidden",this.rootGroup.visible=!1,this.engine.setWeatherOverlay(!1,null,0)),!1}else if(this.fadeState==="fading_out_to_regen"){this.fadeAlpha=Math.max(0,this.fadeAlpha-e/.38);const r=this.fadeAlpha*this.fadeAlpha;return this.engine.setWeatherFadeAlpha(r),this.applyOverlayFade(r),this.fadeAlpha<=0?(this.generateZones(),this.fadeAlpha=.01,this.fadeState="fading_in",this.rootGroup.visible=!0,this.engine.setWeatherOverlay(!0,this.tileColorByKey,.01),this.applyOverlayFade(.01),this.refreshContactWarnings(),!0):!1}if(!this.active)return!1;const n=this.engine.getStreamCenterWorld();if(this.fadeState==="visible"&&Math.hypot(n.x-this.anchorX,n.z-this.anchorZ)>175)return this.fadeState="fading_out_to_regen",!1;for(const r of this.zones){r.remainingSeconds=Math.max(0,r.remainingSeconds-e);const o=Math.ceil(r.remainingSeconds);if(o!==r.lastRenderedSec){r.lastRenderedSec=o,o<=0&&(r.remainingSeconds=180+Math.floor(Math.random()*900),r.lastRenderedSec=Math.ceil(r.remainingSeconds));const a=zi[r.kind];Nc(r.labelCanvas,a.en,a.zh,r.lastRenderedSec),r.labelTex.needsUpdate=!0}if(this.fadeState==="visible"){const a=Math.hypot(r.centerX-n.x,r.centerZ-n.z),l=1-$t.smoothstep(a,165,245);r.labelMesh.material.opacity=l}}let i=!1;this.dirtyKeySet.clear();for(const r of this.zones){if(!r.movable||r.cells.length===0)continue;const o=ps[r.dirIndex];r.stepAccum+=e;const a=o.stepLen/r.stepInterval;if(r.centerX+=o.ux*a*e,r.centerZ+=o.uz*a*e,r.labelMesh.position.set(r.centerX,r.labelY,r.centerZ),r.pathGroup){r.pathGroup.position.set(r.centerX,r.labelY+.12,r.centerZ),r.pathGroup.rotation.y=Math.atan2(-o.uz,o.ux);const l=r.pathChevrons.length,c=Math.hypot(r.centerX-n.x,r.centerZ-n.z),u=this.fadeAlpha*(1-$t.smoothstep(c,165,245));for(let d=0;d<l;d++){const h=r.pathChevrons[d],f=.5+.5*Math.sin(this.elapsedTime*3.6-d*.72);h.material.opacity=(.36+f*.64)*u}}r.stepAccum>=r.stepInterval&&(r.stepAccum-=r.stepInterval,this.stepMovingZone(r,n.x,n.z),i=!0)}i&&this.dirtyKeySet.size>0&&(this.rebuildTileColorsForDirty(this.dirtyKeySet),this.engine.refreshWeatherKeys(this.dirtyKeySet),this.refreshContactWarnings()),this.contactCheckAccum+=e,this.contactCheckAccum>=.6&&(this.contactCheckAccum=0,this.refreshContactWarnings());for(const r of this.strikes){r.hopTimer-=e,r.hopTimer<=0&&r.zone.cells.length>1&&(r.cell=r.zone.cells[Math.floor(Math.random()*r.zone.cells.length)],r.hopTimer=5+Math.random()*4,Fo(r.coordCanvas,r.cell.q,r.cell.r),r.coordTex.needsUpdate=!0);const o=this.engine.getTopYByCoord(r.cell.q,r.cell.r);r.group.position.set(r.cell.x,o+.06,r.cell.z),r.ringMat.uniforms.uTime.value=this.elapsedTime}for(const r of this.contactWarnings){const o=this.engine.getTileByIndex(r.tileIndex);o&&r.group.position.set(o.x,this.engine.getTileTopY(r.tileIndex)+.06,o.z),r.ringMat.uniforms.uTime.value=this.elapsedTime}for(const r of this.interceptMarkers.values()){const o=this.engine.getTileByIndex(r.tileIndex);o&&r.sprite.position.set(o.x,this.engine.getTileTopY(r.tileIndex)+.35,o.z)}return i}stepMovingZone(t,e,n){if(Math.hypot(t.centerX-e,t.centerZ-n)>170){const h=ps[t.dirIndex];(t.centerX-e)*h.ux+(t.centerZ-n)*h.uz>0&&(t.dirIndex=(t.dirIndex+3)%6)}const r=ps[t.dirIndex],o=new Array(t.cells.length);let a=1/0,l=-1/0,c=1/0,u=-1/0,d=0;for(let h=0;h<t.cells.length;h++){const f=t.cells[h];this.dirtyKeySet.add(f.key);const m=f.q+r.dq,v=f.r+r.dr,g=ve(m,v),p=f.x+r.dx,T=f.z+r.dz;this.dirtyKeySet.add(g),o[h]={q:m,r:v,key:g,x:p,z:T},p<a&&(a=p),p>l&&(l=p),T<c&&(c=T),T>u&&(u=T);const x=this.engine.getExistingTileByCoord(m,v);x&&x.baseY>d&&(d=x.baseY)}t.cells=o,t.centerX=(a+l)/2,t.centerZ=(c+u)/2,t.labelY=d+Fe+.24}rebuildTileColorsForDirty(t){for(const e of t)this.tileColorByKey.delete(e),this.tileKindByKey.delete(e);for(const e of this.zones)if(!e.movable)for(let n=0;n<e.cells.length;n++){const i=e.cells[n].key;t.has(i)&&(this.tileColorByKey.set(i,e.color),this.tileKindByKey.set(i,e.kind))}for(const e of this.zones)if(e.movable)for(let n=0;n<e.cells.length;n++){const i=e.cells[n].key;t.has(i)&&(this.tileColorByKey.set(i,e.color),this.tileKindByKey.set(i,e.kind))}}clearContactWarnings(){for(const t of this.contactWarnings)this.rootGroup.remove(t.group),t.ringMat.dispose(),t.topLabelSprite&&t.topLabelSprite.material.dispose(),t.coordTex&&t.coordTex.dispose(),t.coordSprite&&t.coordSprite.material.dispose();this.contactWarnings=[],this.lastContactKey=""}refreshContactWarnings(){if(!this.active||this.tileColorByKey.size===0){this.contactWarnings.length>0&&this.clearContactWarnings();return}const t=this.engine.getMarkedTiles();if(t.length===0){this.contactWarnings.length>0&&this.clearContactWarnings();return}const e=[];for(const o of t){if(this.tileColorByKey.has(o.key))continue;let a=!1;for(let l=-3;l<=3&&!a;l++)for(let c=-3;c<=3;c++)if(!(l===0&&c===0)&&!(Math.abs(l+c)>3)&&this.tileColorByKey.has(ve(o.q+l,o.r+c))){a=!0;break}if(a&&(e.push(o.index),e.length>=24))break}const n=e.join(",");if(n===this.lastContactKey||(this.clearContactWarnings(),this.lastContactKey=n,e.length===0))return;const i=this.getSharedContactTitleTexture(),r=[];for(const o of e){const a=this.engine.getTileByIndex(o);if(!a)continue;const l=new he;l.position.set(a.x,this.engine.getTileTopY(o)+.06,a.z);const c=Dc(Math.random()),u=new Bt(this.strikeGeom,c);u.renderOrder=55,l.add(u);let d=!1;for(const v of r)if(Math.hypot(a.x-v.x,a.z-v.z)<6.5){d=!0;break}let h=null,f=null,m=null;if(!d){r.push({x:a.x,z:a.z});const v=new Ui({map:i,transparent:!0,depthTest:!1,depthWrite:!1});h=new cs(v),h.center.set(.5,-.18),h.scale.set(10.8,4.05,1),h.position.set(0,.08,0),h.renderOrder=56,l.add(h);const g=document.createElement("canvas");g.width=280,g.height=76,Fo(g,a.q,a.r),m=new An(g),m.colorSpace=ge,m.needsUpdate=!0;const p=new Ui({map:m,transparent:!0,depthTest:!1,depthWrite:!1});f=new cs(p),f.center.set(.5,1.68),f.scale.set(3.4,.92,1),f.position.set(0,.06,0),f.renderOrder=56,l.add(f)}this.rootGroup.add(l),this.contactWarnings.push({tileIndex:o,group:l,ringMat:c,topLabelSprite:h,coordSprite:f,coordTex:m})}}clearInterceptMarkers(){for(const t of this.interceptMarkers.values())this.rootGroup.remove(t.sprite),t.tex.dispose(),t.sprite.material.dispose();this.interceptMarkers.clear()}evaluateRouteHazards(t){const e=new Map;if(this.scratchDisruptedTiles.clear(),!this.active)return this.clearInterceptMarkers(),this.engine.setDisruptedChannelTiles(Ic),e;const n=new Set;for(const i of t){if(!i.isChannelConfirmed||i.traversedTileIndices.length===0)continue;let r=null,o=0,a=null;for(let d=0;d<i.traversedTileIndices.length;d++){const h=i.traversedTileIndices[d],f=this.engine.getTileByIndex(h);if(!f)continue;const m=this.tileKindByKey.get(f.key);if(!m)continue;this.scratchDisruptedTiles.add(h),a===null&&(a=h);const v=L0[m];v>o&&(o=v,r=m)}if(r!==null&&a!==null){const d=r==="emp"||r==="thunderstorm",h=r==="emp"?"电磁风暴阻断":r==="thunderstorm"?"受雷暴影响":r==="sandstorm"?"受沙尘暴影响":"受强降雨影响";e.set(i.id,{routeId:i.id,severity:d?"blocked":"affected",label:h,weatherKind:r,conflictTileIndex:a,etaSeconds:null,canDetour:d});continue}let l=1/0,c=null,u=null;for(let d=0;d<this.zones.length;d++){const h=this.zones[d];if(!h.movable||h.cells.length===0)continue;const f=ps[h.dirIndex],m=f.stepLen/h.stepInterval,v=h.pathStartDist+8*4.8+2.4,g=Math.max(4.6,h.pathStartDist*.72);for(let p=0;p<i.traversedTileIndices.length;p++){const T=i.traversedTileIndices[p],x=this.engine.getTileByIndex(T);if(!x)continue;const _=x.x-h.centerX,R=x.z-h.centerZ,C=_*f.ux+R*f.uz;if(C<=h.pathStartDist*.35||C>v||Math.abs(-_*f.uz+R*f.ux)>g)continue;const P=Math.max(.6,C-h.pathStartDist),E=Math.max(1,Math.round(P/m));E<l&&(l=E,c=T,u=h.kind)}}if(c!==null&&u!==null&&Number.isFinite(l)){n.add(i.id),e.set(i.id,{routeId:i.id,severity:"intercept",label:`预计交汇 · 约 ${l}s`,weatherKind:u,conflictTileIndex:c,etaSeconds:l});const d=this.interceptMarkers.get(i.id),h=this.engine.getTileByIndex(c);if(d)d.tileIndex=c,d.etaSeconds!==l&&(d.etaSeconds=l,Uc(d.canvas,l),d.tex.needsUpdate=!0),h&&d.sprite.position.set(h.x,this.engine.getTileTopY(c)+.35,h.z);else if(h){const f=document.createElement("canvas");f.width=768,f.height=300,Uc(f,l);const m=new An(f);m.colorSpace=ge,m.anisotropy=4,m.needsUpdate=!0;const v=new Ui({map:m,transparent:!0,depthTest:!1,depthWrite:!1}),g=new cs(v);g.center.set(.5,-.08),g.scale.set(8.2,3.2,1),g.position.set(h.x,this.engine.getTileTopY(c)+.35,h.z),g.renderOrder=57,this.rootGroup.add(g),this.interceptMarkers.set(i.id,{routeId:i.id,tileIndex:c,etaSeconds:l,sprite:g,canvas:f,tex:m})}}else e.set(i.id,{routeId:i.id,severity:"clear",label:"畅通",weatherKind:null,conflictTileIndex:null,etaSeconds:null})}for(const[i,r]of this.interceptMarkers)n.has(i)||(this.rootGroup.remove(r.sprite),r.tex.dispose(),r.sprite.material.dispose(),this.interceptMarkers.delete(i));return this.engine.setDisruptedChannelTiles(this.scratchDisruptedTiles),e}clearVisuals(){this.clearContactWarnings(),this.clearInterceptMarkers();for(const t of this.zones)if(this.rootGroup.remove(t.labelMesh),t.labelMesh.geometry.dispose(),t.labelTex.dispose(),t.labelMesh.material.dispose(),t.pathGroup){this.rootGroup.remove(t.pathGroup);for(const e of t.pathChevrons)e.material.dispose()}for(const t of this.strikes)this.rootGroup.remove(t.group),t.ringMat.dispose(),t.topLabelSprite.material.dispose(),t.coordTex.dispose(),t.coordSprite.material.dispose();this.zones=[],this.strikes=[],this.tileColorByKey.clear(),this.tileKindByKey.clear()}createPredictedPathGroup(t,e,n,i,r){const o=new he,a=ps[i];o.position.set(t,e,n),o.rotation.y=Math.atan2(-a.uz,a.ux);const l=[],c=8,u=4.8;for(let d=0;d<c;d++){const h=new re({color:13930496,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:le}),f=new Bt(this.chevronGeom,h);f.position.set(r+d*u,0,0),f.renderOrder=50,o.add(f),l.push({mesh:f,material:h,index:d})}return this.rootGroup.add(o),{group:o,chevrons:l}}generateZones(){this.clearVisuals();const t=this.engine.getStreamCenterCoord(),e=this.engine.getStreamCenterWorld();this.anchorX=e.x,this.anchorZ=e.z;const n=new Set,i=18,r=135,o=[...D0];for(let a=o.length-1;a>0;a--){const l=Math.floor(Math.random()*(a+1)),c=o[a];o[a]=o[l],o[l]=c}for(const a of o){const l=this.probabilities[a];if(l<=0)continue;let c=0;Math.random()*100<l&&c++,l>=40&&Math.random()*100<(l-20)*1.15&&c++,l>=75&&Math.random()*100<(l-55)*1.4&&c++;const u=zi[a];for(let d=0;d<c;d++){const h=$t.clamp(Math.round(10*Math.pow(600,Math.random())),10,6e3);let f=t.q,m=t.r,v=!1;for(let yt=0;yt<48;yt++){const Y=Math.floor((Math.random()-.5)*184),at=Math.floor((Math.random()-.5)*184),mt=t.q+Y,it=t.r+at;if(!n.has(ve(mt,it))){f=mt,m=it,v=!0;break}}if(!v)break;const g=this.growConnectedRegion(f,m,h,t.q,t.r,r,n);if(g.length<10){for(const yt of g)n.delete(yt.key);continue}let p=1/0,T=-1/0,x=1/0,_=-1/0,R=0;for(const yt of g){this.tileColorByKey.set(yt.key,u.color),this.tileKindByKey.set(yt.key,a),yt.x<p&&(p=yt.x),yt.x>T&&(T=yt.x),yt.z<x&&(x=yt.z),yt.z>_&&(_=yt.z);const Y=this.engine.getExistingTileByCoord(yt.q,yt.r);Y&&Y.baseY>R&&(R=Y.baseY)}const C=(p+T)/2,w=(x+_)/2,P=R+Fe+.24,E=Math.max(4.5,T-p+Oe*2),y=Math.max(3.6,_-x+Oe*2),D=$t.clamp(E*.78,5.8,44),H=$t.clamp(D*(460/1024),2.5,Math.max(3.2,y*.88)),N=180+Math.floor(Math.random()*1400),G=document.createElement("canvas");G.width=1024,G.height=460,Nc(G,u.en,u.zh,N);const k=new An(G);k.colorSpace=ge,k.anisotropy=8,k.needsUpdate=!0;const L=new re({map:k,transparent:!0,depthWrite:!1,side:le}),V=new Bt(new Ce(D,H),L);V.rotation.x=-Math.PI/2,V.position.set(C,P,w),V.renderOrder=46,this.rootGroup.add(V);const O=Math.floor(Math.random()*6),j=Math.max(2.8,Math.min(E,y)*.34);let tt=null,ct=[];if(u.movable){const yt=this.createPredictedPathGroup(C,P+.12,w,O,j);tt=yt.group,ct=yt.chevrons}const At={kind:a,color:u.color,cells:g,labelMesh:V,labelCanvas:G,labelTex:k,remainingSeconds:N,lastRenderedSec:Math.ceil(N),centerX:C,centerZ:w,labelY:P,movable:u.movable,dirIndex:O,stepInterval:u.stepIntervalSec,stepAccum:0,pathGroup:tt,pathChevrons:ct,pathStartDist:j};if(this.zones.push(At),u.hasStrikes&&this.strikes.length<i){const yt=i-this.strikes.length,Y=Math.min(yt,Math.max(1,Math.min(8,Math.round(Math.sqrt(g.length)*.16)))),at=this.getSharedImpactTitleTexture();for(let mt=0;mt<Y;mt++){const it=g[Math.floor(Math.random()*g.length)],Ct=Math.random(),Pt=new he;Pt.position.set(it.x,this.engine.getTopYByCoord(it.q,it.r)+.06,it.z);const Lt=Dc(Ct),Xt=new Bt(this.strikeGeom,Lt);Xt.renderOrder=55,Pt.add(Xt);const Z=new Ui({map:at,transparent:!0,depthTest:!1,depthWrite:!1}),nt=new cs(Z);nt.center.set(.5,-.18),nt.scale.set(10.8,4.05,1),nt.position.set(0,.08,0),nt.renderOrder=56,Pt.add(nt);const A=document.createElement("canvas");A.width=280,A.height=76,Fo(A,it.q,it.r);const bt=new An(A);bt.colorSpace=ge,bt.needsUpdate=!0;const et=new Ui({map:bt,transparent:!0,depthTest:!1,depthWrite:!1}),dt=new cs(et);dt.center.set(.5,1.68),dt.scale.set(3.4,.92,1),dt.position.set(0,.06,0),dt.renderOrder=56,Pt.add(dt),this.rootGroup.add(Pt),this.strikes.push({zone:At,cell:it,group:Pt,ringMesh:Xt,ringMat:Lt,topLabelSprite:nt,coordSprite:dt,coordCanvas:A,coordTex:bt,phase:Ct,hopTimer:5+Math.random()*4})}}}}this.hasGenerated=!0}growConnectedRegion(t,e,n,i,r,o,a){const l=Hn(t,e),c=Math.random()*Math.PI*2,u=Math.cos(c),d=Math.sin(c),h=.45+Math.random()*.45,f=[],m=[],v=new Set,g=ve(t,e),p={q:t,r:e,key:g,x:l.x,z:l.z};a.add(g),f.push(p);const T=x=>{for(let _=0;_<6;_++){const R=x.q+Ua[_][0],C=x.r+Ua[_][1],w=R-i,P=C-r;if(Math.abs(w)>o||Math.abs(P)>o||Math.abs(w+P)>o)continue;const E=ve(R,C);if(!a.has(E)&&!v.has(E)){v.add(E);const y=Hn(R,C);m.push({q:R,r:C,key:E,x:y.x,z:y.z})}}};for(T(p);f.length<n&&m.length>0;){const x=Math.min(3,m.length);let _=Math.floor(Math.random()*m.length),R=1/0;for(let w=0;w<x;w++){const P=Math.floor(Math.random()*m.length),E=m[P],y=E.x-l.x,D=E.z-l.z,H=y*u+D*d,N=-y*d+D*u,G=H*H*h+N*N,k=(Math.random()-.35)*48,L=G+k;L<R&&(R=L,_=P)}const C=m[_];m[_]=m[m.length-1],m.pop(),!a.has(C.key)&&(a.add(C.key),f.push(C),T(C))}return f}}const Bc="gcat_map_saves_v1";class O0{loadAllRecords(){try{const t=window.localStorage.getItem(Bc);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e.filter(n=>n&&typeof n=="object"&&n.meta&&typeof n.meta.id=="string"&&n.snapshot&&n.snapshot.version===1):[]}catch{return[]}}persistRecords(t){window.localStorage.setItem(Bc,JSON.stringify(t))}listSlots(){return this.loadAllRecords().map(t=>t.meta).sort((t,e)=>e.savedAt-t.savedAt)}saveSlot(t,e){const n=t.trim()||this.formatDefaultName(),r={id:`save-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,savedAt:e.savedAt,tileCount:e.tiles.length,routeCount:e.routes.length,terrainCount:e.terrainRegions.length},o=this.loadAllRecords();return o.unshift({meta:r,snapshot:e}),this.persistRecords(o),r}loadSlot(t){const e=this.loadAllRecords().find(n=>n.meta.id===t);return e?e.snapshot:null}deleteSlot(t){const e=this.loadAllRecords(),n=e.filter(i=>i.meta.id!==t);return n.length===e.length?!1:(this.persistRecords(n),!0)}exportSlotToFile(t){const e=this.loadAllRecords().find(a=>a.meta.id===t);if(!e)return!1;const n=new Blob([JSON.stringify(e.snapshot,null,2)],{type:"application/json;charset=utf-8"}),i=URL.createObjectURL(n),r=document.createElement("a");r.href=i;const o=e.meta.name.replace(/[\\/:*?"<>|]/g,"_");return r.download=`${o}.gcat.json`,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(i),!0}parseImportedJson(t){try{const e=JSON.parse(t);return!e||e.version!==1||!Array.isArray(e.tiles)||!Array.isArray(e.routes)||!Array.isArray(e.terrainRegions)?null:e}catch{return null}}formatDefaultName(){const t=new Date,e=n=>String(n).padStart(2,"0");return`存档 ${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}}const qe=280,ms=qe/2,gs=qe/2,vs=46,Mn=122,z0=85,Fc=3.2,ke=440,Ue=ke/2,Ne=ke/2,br=134,Ms=204,k0=(br+Ms)/2,Na=20,wr=62,H0=(Na+wr)/2,ki=500,xs=ki/2,_s=ki/2,zh=132,kh=176,G0=(zh+kh)/2,V0=46.6,W0=133.4,Hh=184,Ba=228,X0=(Hh+Ba)/2,Oc=46.6,zc=133.4,Di=[{value:1,label:"1x"},{value:2,label:"2x"},{value:3,label:"3x"},{value:4,label:"4x"},{value:5,label:"5x"},{value:6,label:"6x"},{value:"infinity",label:"∞"}],Gh=132,Fa=204,q0=(Gh+Fa)/2,kc=2.6,Oo=[{kind:"plain",zh:"平原",en:"Plain",midDeg:-90},{kind:"plateau",zh:"高原",en:"Plateau",midDeg:-30},{kind:"mountain",zh:"山脉",en:"Mountain",midDeg:30},{kind:"basin",zh:"盆地",en:"Basin",midDeg:90},{kind:"valley",zh:"谷地",en:"Valley",midDeg:150},{kind:"controlled",zh:"实控区域",en:"Control",midDeg:-150}].map(s=>({...s,startDeg:s.midDeg-30+kc/2,endDeg:s.midDeg+30-kc/2})),Vh=[{label:"警示红",hex:"#ef4444"},{label:"航标橙",hex:"#f59e0b"},{label:"安全绿",hex:"#10b981"},{label:"海图蓝",hex:"#3b82f6"},{label:"信标青",hex:"#06b6d4"},{label:"炭墨灰",hex:"#27272a"}],il=-58,Y0=14,Hc=(Y0-il)/Vh.length,vr=Vh.map((s,t)=>{const e=il+t*Hc,n=e+Hc;return{...s,startDeg:e,endDeg:n,midDeg:(e+n)/2}});function bn(s,t,e,n,i,r){const o=i/2,a=n*Math.PI/180;return{id:s,label:t,sublabel:e,startDeg:n-o+Fc/2,endDeg:n+o-Fc/2,midDeg:n,halfSpan:o,dirX:Math.cos(a),dirY:Math.sin(a),iconPath:r}}const zo=[bn("surface-text","批注文本","统一英文",-90,90,"M4 6h16M4 12h10M4 18h7M15 14l4 6m-4 0l4-6"),bn("color","颜色轮盘","区块高亮",0,90,"M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 6a3 3 0 1 1-3 3 3 3 0 0 1 3-3z"),bn("route","航道起点","绘制航线",90,90,"M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 13.5L15.5 6.5"),bn("annotation","悬浮标注","引线卡片",180,90,"M4 5h16v11H9l-5 4V5z")],$0=[bn("color","颜色轮盘","区块高亮",0,72,"M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 6a3 3 0 1 1-3 3 3 3 0 0 1 3-3z"),bn("route-end","航道终点","确认航道",72,72,"M5 5h14v14H5zM9 9h6v6H9z"),bn("route","航道起点","绘制航线",144,72,"M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 13.5L15.5 6.5"),bn("annotation","悬浮标注","引线卡片",216,72,"M4 5h16v11H9l-5 4V5z"),bn("surface-text","批注文本","统一英文",-72,72,"M4 6h16M4 12h10M4 18h7M15 14l4 6m-4 0l4-6")];function Qe(s,t,e,n){const i=n*Math.PI/180;return{x:s+e*Math.cos(i),y:t+e*Math.sin(i)}}function Sn(s,t,e,n,i,r){const o=Qe(s,t,n,i),a=Qe(s,t,n,r),l=Qe(s,t,e,r),c=Qe(s,t,e,i),u=r-i>180?1:0;return[`M ${o.x.toFixed(2)} ${o.y.toFixed(2)}`,`A ${n} ${n} 0 ${u} 1 ${a.x.toFixed(2)} ${a.y.toFixed(2)}`,`L ${l.x.toFixed(2)} ${l.y.toFixed(2)}`,`A ${e} ${e} 0 ${u} 0 ${c.x.toFixed(2)} ${c.y.toFixed(2)}`,"Z"].join(" ")}function ko(s,t,e,n,i){const r=Qe(s,t,e,n),o=Qe(s,t,e,i),a=i-n>180?1:0;return`M ${r.x.toFixed(2)} ${r.y.toFixed(2)} A ${e} ${e} 0 ${a} 1 ${o.x.toFixed(2)} ${o.y.toFixed(2)}`}function K0(s,t){let e=(s-t+540)%360-180;return e<-180&&(e+=360),Math.abs(e)}function Gc(s){return s==="infinity"?"∞":`${s}x`}class Z0{host;callbacks;stage;wheel3d;sheenEl;sectorsGroup;edgesGroup;buttonsContainer;hubBtn;hubCoordEl;hubMetaEl;hubUndoLabelEl;hubUndoTipEl;resetBtn;renameRingWrap;renameRingPath;renameRingBtn;renameTipEl;isMarkedTerrainTile=!1;activeRenameRegionId=null;hubUndoHovered=!1;renameRingHovered=!1;subArcWrap;subBridgePath;colorSegElements=new Map;diffArcPath;diffEdgePath;diffBtn;diffColorDot;diffSubLabel;terrainWrap;terrainRingActive=!1;routeSubWrap;routeSubBridge;disasterArcPath;strikeArcPath;disasterBtn;strikeBtn;routeSubOpen=!1;routeSubCloseTimer=null;sliderPop;sliderColorChip;sliderReadout;sliderTrack;sliderFill;sliderThumb;sliderDisableBtn;sliderStopButtons=[];activeSectors=zo;sectorElements=new Map;activeTileIndex=-1;currentTileColor=null;currentDiffusion=null;isOpen=!1;colorSubOpen=!1;sliderOpen=!1;isDraggingSlider=!1;subCloseTimer=null;closeTimer=null;openedAtMs=0;centerX=0;centerY=0;targetRotX=0;targetRotY=0;targetShiftX=0;targetShiftY=0;currentRotX=0;currentRotY=0;currentShiftX=0;currentShiftY=0;hoveredSectorId=null;rafId=null;constructor(t,e){this.host=t,this.callbacks=e,this.host.innerHTML=this.renderTemplate(),this.stage=this.host.querySelector(".rw-stage"),this.wheel3d=this.host.querySelector(".rw-wheel-3d"),this.sheenEl=this.host.querySelector(".rw-sheen"),this.sectorsGroup=this.host.querySelector(".rw-sectors"),this.edgesGroup=this.host.querySelector(".rw-sector-edges"),this.buttonsContainer=this.host.querySelector(".rw-buttons"),this.hubBtn=this.host.querySelector(".rw-hub"),this.hubCoordEl=this.host.querySelector(".rw-hub-coord"),this.hubMetaEl=this.host.querySelector(".rw-hub-meta"),this.hubUndoLabelEl=this.host.querySelector(".rw-hub-undo-label"),this.hubUndoTipEl=this.host.querySelector(".rw-hub-undo-tip"),this.resetBtn=this.host.querySelector(".rw-reset-pill"),this.renameRingWrap=this.host.querySelector(".rw-rename-ring-wrap"),this.renameRingPath=this.host.querySelector(".rw-rename-ring-path"),this.renameRingBtn=this.host.querySelector(".rw-rename-ring-btn"),this.renameTipEl=this.host.querySelector(".rw-rename-tip"),this.subArcWrap=this.host.querySelector(".rw-sub-wrap"),this.subBridgePath=this.host.querySelector(".rw-sub-bridge"),this.diffArcPath=this.host.querySelector(".rw-diff-arc"),this.diffEdgePath=this.host.querySelector(".rw-diff-edge"),this.diffBtn=this.host.querySelector(".rw-diff-btn"),this.diffColorDot=this.host.querySelector(".rw-diff-dot"),this.diffSubLabel=this.host.querySelector(".rw-diff-sub");for(const n of vr){const i=this.host.querySelector(`[data-color-seg="${n.hex}"]`),r=this.host.querySelector(`[data-color-dot="${n.hex}"]`);this.colorSegElements.set(n.hex.toLowerCase(),{path:i,dot:r})}this.terrainWrap=this.host.querySelector(".rw-terrain-wrap"),this.routeSubWrap=this.host.querySelector(".rw-route-sub-wrap"),this.routeSubBridge=this.host.querySelector(".rw-route-sub-bridge"),this.disasterArcPath=this.host.querySelector(".rw-disaster-arc"),this.strikeArcPath=this.host.querySelector(".rw-strike-arc"),this.disasterBtn=this.host.querySelector(".rw-disaster-btn"),this.strikeBtn=this.host.querySelector(".rw-strike-btn"),this.sliderPop=this.host.querySelector(".rw-slider-pop"),this.sliderColorChip=this.host.querySelector(".rw-slider-chip"),this.sliderReadout=this.host.querySelector(".rw-slider-value"),this.sliderTrack=this.host.querySelector(".rw-line-track"),this.sliderFill=this.host.querySelector(".rw-line-fill"),this.sliderThumb=this.host.querySelector(".rw-line-thumb"),this.sliderDisableBtn=this.host.querySelector(".rw-slider-off"),this.sliderStopButtons.push(...Array.from(this.host.querySelectorAll(".rw-stop-btn"))),this.renderMainSectors(zo),this.bindEvents()}get opened(){return this.isOpen}confirmSliderIfOpen(){return!this.isOpen||!this.sliderOpen?!1:(this.close(!0),!0)}handleSpaceKey(){if(!this.isOpen||this.activeTileIndex<0)return!1;const t=this.activeTileIndex;if(this.renameRingHovered&&this.activeRenameRegionId){const e=this.activeRenameRegionId;return this.close(!0),this.callbacks.onRenameTerrainRegion(e,t),!0}return this.isMarkedTerrainTile&&(this.hubUndoHovered||!this.activeRenameRegionId)?(this.close(!0),this.callbacks.onUndoTerrain(t),!0):!1}open(t,e,n,i){const r=!!i?.showRouteEnd,o=!!i?.showTerrainRing,a=!!(i?.isMarkedTerrain&&!o),l=o?null:i?.renameableRegionId??null;this.closeTimer!==null&&(window.clearTimeout(this.closeTimer),this.closeTimer=null),this.clearSubCloseTimer();const c=r?$0:zo;this.activeSectors!==c&&this.renderMainSectors(c),this.activeTileIndex=t.index,this.terrainRingActive=o,this.isMarkedTerrainTile=a,this.activeRenameRegionId=l,this.hubUndoHovered=!1,this.renameRingHovered=!1,this.currentTileColor=t.customColor?t.customColor.toLowerCase():null,this.currentDiffusion=t.diffusionRing?{...t.diffusionRing}:null,this.isOpen=!0,this.openedAtMs=performance.now(),this.colorSubOpen=!1,this.sliderOpen=!1,this.isDraggingSlider=!1,this.hoveredSectorId=null,this.targetRotX=0,this.targetRotY=0,this.targetShiftX=0,this.targetShiftY=0,this.currentRotX=0,this.currentRotY=0,this.currentShiftX=0,this.currentShiftY=0,this.applyTiltTransform();const u=t.q>=0?`+${t.q}`:`${t.q}`,d=t.r>=0?`+${t.r}`:`${t.r}`;this.hubCoordEl.textContent=`${u}, ${d}`,this.hubMetaEl.textContent=`LV.${t.elevationLevel}`,this.hubBtn.classList.toggle("is-terrain-undo",a),this.hubCoordEl.hidden=a,this.hubMetaEl.hidden=a,this.hubUndoLabelEl.hidden=!a,this.hubUndoTipEl.classList.remove("is-visible");const h=!!l;this.renameRingWrap.classList.toggle("is-open",h),this.renameRingWrap.setAttribute("aria-hidden",String(!h)),this.renameTipEl.classList.remove("is-visible"),this.renameRingPath.classList.remove("is-hovered"),this.renameRingBtn.classList.remove("is-hovered");const f=this.sectorElements.get("surface-text");f&&(f.btn.querySelector(".rw-sub").textContent=t.surfaceText?"编辑英文":"统一英文");const m=this.sectorElements.get("annotation");m&&(m.btn.querySelector(".rw-sub").textContent=t.annotation?"编辑标注":"引线卡片"),this.syncColorSubmenuState(),this.syncResetPill(t),this.subArcWrap.classList.remove("is-open"),this.subArcWrap.setAttribute("aria-hidden","true"),this.routeSubWrap.classList.remove("is-open"),this.routeSubWrap.setAttribute("aria-hidden","true"),this.terrainWrap.classList.toggle("is-open",o),this.terrainWrap.setAttribute("aria-hidden",String(!o)),this.sliderPop.hidden=!0,this.colorSubOpen=!1,this.routeSubOpen=!1,this.sliderOpen=!1,this.clearRouteSubCloseTimer();const v=o||h?222:qe/2+18,g=o||h?222:250,p=o||h?226:qe/2+44,T=238;this.centerX=Math.max(v,Math.min(window.innerWidth-g,e)),this.centerY=Math.max(p,Math.min(window.innerHeight-T,n)),this.stage.style.left=`${this.centerX}px`,this.stage.style.top=`${this.centerY}px`,this.host.hidden=!1,this.host.classList.remove("is-closing"),this.host.offsetWidth,this.host.classList.add("is-open"),this.setActiveSectorVisual(null),this.startTiltLoop()}close(t=!0){this.isOpen&&(this.isOpen=!1,this.hoveredSectorId=null,this.clearSubCloseTimer(),this.clearRouteSubCloseTimer(),this.setActiveSectorVisual(null),this.setColorSubOpen(!1),this.setRouteSubOpen(!1),this.setSliderOpen(!1),this.terrainWrap.classList.remove("is-open"),this.terrainWrap.setAttribute("aria-hidden","true"),this.terrainRingActive=!1,this.renameRingWrap.classList.remove("is-open"),this.renameRingWrap.setAttribute("aria-hidden","true"),this.hubUndoTipEl.classList.remove("is-visible"),this.renameTipEl.classList.remove("is-visible"),this.isMarkedTerrainTile=!1,this.activeRenameRegionId=null,this.hubUndoHovered=!1,this.renameRingHovered=!1,this.stopTiltLoop(),this.activeTileIndex>=0&&this.callbacks.onDiffusionPreview(this.activeTileIndex,null),this.host.classList.remove("is-open"),this.host.classList.add("is-closing"),this.closeTimer=window.setTimeout(()=>{this.host.hidden=!0,this.host.classList.remove("is-closing"),this.closeTimer=null},170),t&&this.callbacks.onClose())}renderMainSectors(t){this.activeSectors=t,this.sectorElements.clear(),this.sectorsGroup.innerHTML=t.map((n,i)=>{const r=Sn(ms,gs,vs,Mn,n.startDeg,n.endDeg);return`<path class="rw-sector-path" data-sector-path="${n.id}" style="--idx:${i}" d="${r}" />`}).join(""),this.edgesGroup.innerHTML=t.map(n=>{const i=Sn(ms,gs,vs+.6,Mn-.6,n.startDeg,n.endDeg),r=ko(ms,gs,Mn+2.5,n.startDeg,n.endDeg);return`
          <path class="rw-sector-edge" data-sector-edge="${n.id}" d="${i}" />
          <path class="rw-sector-rim-arc" data-sector-rim="${n.id}" d="${r}" />
        `}).join("");const e=t.length===5?86:z0;this.buttonsContainer.innerHTML=t.map((n,i)=>{const r=Qe(ms,gs,e,n.midDeg);return`
          <button
            type="button"
            class="rw-sector-btn${n.id==="route-end"?" rw-sector-btn--accent":""}"
            data-sector-btn="${n.id}"
            data-action="${n.id}"
            style="left:${r.x.toFixed(1)}px; top:${r.y.toFixed(1)}px; --idx:${i}; --dx:${n.dirX.toFixed(3)}; --dy:${n.dirY.toFixed(3)};"
            aria-label="${n.label}"
          >
            <svg class="rw-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">
              <path d="${n.iconPath}" />
            </svg>
            <span class="rw-label">${n.label}</span>
            <span class="rw-sub">${n.sublabel}</span>
          </button>
        `}).join("");for(const n of t){const i=this.host.querySelector(`[data-sector-path="${n.id}"]`),r=this.host.querySelector(`[data-sector-edge="${n.id}"]`),o=this.host.querySelector(`[data-sector-rim="${n.id}"]`),a=this.host.querySelector(`[data-sector-btn="${n.id}"]`);this.sectorElements.set(n.id,{path:i,edge:r,rimArc:o,btn:a,spec:n}),a.addEventListener("focus",()=>{this.hoveredSectorId=n.id,this.setActiveSectorVisual(n.id),n.id==="color"&&this.setColorSubOpen(!0),this.targetRotY=n.dirX*13,this.targetRotX=-n.dirY*13,this.targetShiftX=n.dirX*4,this.targetShiftY=n.dirY*4})}}renderTemplate(){const t=Sn(Ue,Ne,Mn-10,br+4,il,wr),e=vr.map((p,T)=>{const x=T===0?0:-.18,_=T===vr.length-1?0:.18,R=Sn(Ue,Ne,br,Ms,p.startDeg+x,p.endDeg+_),C=Qe(Ue,Ne,Ms-11,p.midDeg);return`
        <g class="rw-color-seg-group" style="--cidx:${T}">
          <path
            class="rw-color-seg"
            data-color-seg="${p.hex}"
            d="${R}"
            fill="${p.hex}"
            role="menuitem"
            tabindex="-1"
            aria-label="高亮颜色：${p.label}"
          >
            <title>${p.label}</title>
          </path>
          <circle
            class="rw-color-selected-dot"
            data-color-dot="${p.hex}"
            cx="${C.x.toFixed(1)}"
            cy="${C.y.toFixed(1)}"
            r="4"
          />
        </g>
      `}).join(""),n=Sn(Ue,Ne,br,Ms,Na,wr),i=ko(Ue,Ne,Ms+2.5,Na,wr),r=Qe(Ue,Ne,k0,H0),o=Sn(xs,_s,Mn-10,Ba+4,Oc-4,zc+4),a=Sn(xs,_s,zh,kh,V0,W0),l=Sn(xs,_s,Hh,Ba,Oc,zc),c=Qe(xs,_s,G0,90),u=Qe(xs,_s,X0,90),d=Di.map((p,T)=>`
        <button
          type="button"
          class="rw-stop-btn"
          data-radius-stop="${p.value}"
          data-stop-index="${T}"
          style="left: ${(T/(Di.length-1)*100).toFixed(2)}%"
        >
          <span class="rw-stop-tick" aria-hidden="true"></span>
          <span class="rw-stop-label">${p.label}</span>
        </button>
      `).join(""),h=Oo.map(p=>{const T=Sn(Ue,Ne,Gh,Fa,p.startDeg,p.endDeg),x=ko(Ue,Ne,Fa+2.5,p.startDeg,p.endDeg),_=p.kind==="controlled";return`
        <path class="rw-terrain-arc${_?" rw-terrain-arc--controlled":""}" data-terrain-arc="${p.kind}" d="${T}" />
        <path class="rw-terrain-edge${_?" rw-terrain-edge--controlled":""}" data-terrain-edge="${p.kind}" d="${x}" />
      `}).join(""),f=Oo.map(p=>{const T=Qe(Ue,Ne,q0,p.midDeg);return`
        <button
          type="button"
          class="rw-terrain-btn${p.kind==="controlled"?" rw-terrain-btn--controlled":""}"
          data-terrain-btn="${p.kind}"
          style="left:${T.x.toFixed(1)}px; top:${T.y.toFixed(1)}px;"
          aria-label="${p.zh}"
        >
          <span class="rw-t-zh">${p.zh}</span>
          <span class="rw-t-en">${p.en}</span>
        </button>
      `}).join(""),m=178,v=136,g=[`M ${Ue} ${Ne-m}`,`A ${m} ${m} 0 1 0 ${Ue} ${Ne+m}`,`A ${m} ${m} 0 1 0 ${Ue} ${Ne-m} Z`,`M ${Ue} ${Ne-v}`,`A ${v} ${v} 0 1 1 ${Ue} ${Ne+v}`,`A ${v} ${v} 0 1 1 ${Ue} ${Ne-v} Z`].join(" ");return`
      <div class="rw-stage" role="menu" aria-label="六边形区块轮盘菜单">
        <div class="rw-wheel-3d">
          <div class="rw-sheen" aria-hidden="true"></div>
          <svg class="rw-svg" width="${qe}" height="${qe}" viewBox="0 0 ${qe} ${qe}" aria-hidden="true">
            <g class="rw-sectors"></g>
            <g class="rw-sector-edges"></g>
            <circle class="rw-inner-ring" cx="${ms}" cy="${gs}" r="${vs-2}" />
          </svg>
          <div class="rw-buttons"></div>
          <button type="button" class="rw-hub" aria-label="关闭轮盘">
            <span class="rw-hub-coord">+0, +0</span>
            <span class="rw-hub-meta">LV.0</span>
            <span class="rw-hub-undo-label" hidden>撤销地形</span>
          </button>
        </div>

        <div class="rw-hub-undo-tip" role="status">是否撤销该地形标注？&nbsp;&nbsp;按空格撤销</div>

        <!-- Outer Blue Concentric Ring for Renaming Terrain Regions (>= 2 connected tiles) -->
        <div class="rw-rename-ring-wrap" aria-hidden="true">
          <svg class="rw-rename-ring-svg" width="${ke}" height="${ke}" viewBox="0 0 ${ke} ${ke}">
            <path class="rw-rename-ring-path" fill-rule="evenodd" d="${g}" />
          </svg>
          <button type="button" class="rw-rename-ring-btn">重命名地形区</button>
          <div class="rw-rename-tip" role="status">是否重命名该地形区？&nbsp;&nbsp;按空格重命名</div>
        </div>

        <!-- Curved 2-Part Secondary Submenu -->
        <div class="rw-sub-wrap" aria-hidden="true">
          <svg class="rw-sub-svg" width="${ke}" height="${ke}" viewBox="0 0 ${ke} ${ke}">
            <path class="rw-sub-bridge" d="${t}" />
            <g class="rw-color-segs">${e}</g>
            <path class="rw-diff-arc" d="${n}" />
            <path class="rw-diff-edge" d="${i}" />
          </svg>
          <button
            type="button"
            class="rw-diff-btn"
            style="left:${r.x.toFixed(1)}px; top:${r.y.toFixed(1)}px;"
            aria-disabled="true"
          >
            <span class="rw-diff-title-row">
              <span class="rw-diff-dot" aria-hidden="true"></span>
              <span class="rw-diff-label">标记扩散环</span>
            </span>
            <span class="rw-diff-sub">先选颜色</span>
          </button>
        </div>

        <!-- Bottom Stacked Secondary Submenu under "航道起点" (Orange: 受灾区域, Red: 打击区域) -->
        <div class="rw-route-sub-wrap" aria-hidden="true">
          <svg class="rw-route-sub-svg" width="${ki}" height="${ki}" viewBox="0 0 ${ki} ${ki}">
            <path class="rw-route-sub-bridge" d="${o}" />
            <path class="rw-disaster-arc" d="${a}" />
            <path class="rw-strike-arc" d="${l}" />
          </svg>
          <button
            type="button"
            class="rw-route-sub-btn rw-disaster-btn"
            style="left:${c.x.toFixed(1)}px; top:${c.y.toFixed(1)}px;"
          >
            标记受灾区域
          </button>
          <button
            type="button"
            class="rw-route-sub-btn rw-strike-btn"
            style="left:${u.x.toFixed(1)}px; top:${u.y.toFixed(1)}px;"
          >
            标记打击区域
          </button>
        </div>

        <!-- Nested 6-Sector Outer Terrain Annotation Ring -->
        <div class="rw-terrain-wrap" aria-hidden="true">
          <svg class="rw-terrain-svg" width="${ke}" height="${ke}" viewBox="0 0 ${ke} ${ke}">
            <g class="rw-terrain-arcs">${h}</g>
          </svg>
          <div class="rw-terrain-buttons">${f}</div>
        </div>

        <!-- Minimalist Thin-Line Diffusion Radius Slider Popout (Large Full-Width Footer Buttons) -->
        <div class="rw-slider-pop" hidden role="region" aria-label="扩散半径设置">
          <div class="rw-slider-head">
            <span class="rw-slider-head-left">
              <span class="rw-slider-chip" aria-hidden="true"></span>
              <span class="rw-slider-title">扩散环</span>
              <span class="rw-slider-value">2x</span>
            </span>
            <span class="rw-slider-keyhint">Enter 完成</span>
          </div>
          <div class="rw-line-slider">
            <div class="rw-line-track">
              <div class="rw-line-fill"></div>
              <div class="rw-line-thumb"></div>
            </div>
            <div class="rw-stops">${d}</div>
          </div>
          <div class="rw-slider-caption">
            <span class="rw-cap-zh">请选择扩散半径</span>
            <span class="rw-cap-en">Please select diffusion radius</span>
          </div>
          <div class="rw-slider-footer">
            <button type="button" class="rw-slider-off">关闭环</button>
            <button type="button" class="rw-slider-done">完成</button>
          </div>
        </div>

        <button type="button" class="rw-reset-pill" hidden>重置此区块</button>
      </div>
    `}bindEvents(){this.host.addEventListener("pointerdown",h=>{h.target===this.host&&(h.stopPropagation(),this.close(!0))});const t=this.hubBtn;t.addEventListener("pointerenter",()=>{this.hoveredSectorId=null,this.resetTiltTarget(),this.setActiveSectorVisual(null),this.scheduleSubClose(),this.isMarkedTerrainTile&&(this.hubUndoHovered=!0,this.hubUndoTipEl.classList.add("is-visible"))}),t.addEventListener("pointerleave",()=>{this.hubUndoHovered=!1,this.hubUndoTipEl.classList.remove("is-visible")}),t.addEventListener("click",h=>{if(h.stopPropagation(),this.isMarkedTerrainTile){this.hubUndoHovered=!0,this.hubUndoTipEl.classList.add("is-visible");return}this.close(!0)});const e=h=>{this.activeRenameRegionId&&(this.renameRingHovered=h,this.renameRingPath.classList.toggle("is-hovered",h),this.renameRingBtn.classList.toggle("is-hovered",h),this.renameTipEl.classList.toggle("is-visible",h))};this.renameRingPath.addEventListener("pointerenter",()=>e(!0)),this.renameRingPath.addEventListener("pointerleave",()=>e(!1)),this.renameRingBtn.addEventListener("pointerenter",()=>e(!0)),this.renameRingBtn.addEventListener("pointerleave",()=>e(!1));const n=h=>{h.stopPropagation(),e(!0)};this.renameRingPath.addEventListener("click",n),this.renameRingBtn.addEventListener("click",n),this.resetBtn.addEventListener("click",h=>{h.stopPropagation();const f=this.activeTileIndex;this.close(!0),f>=0&&this.callbacks.onAction("reset",f)}),this.wheel3d.addEventListener("pointermove",h=>{if(!this.isOpen)return;const f=this.stage.getBoundingClientRect(),m=h.clientX-(f.left+f.width/2),v=h.clientY-(f.top+f.height/2),g=Math.hypot(m,v);if(g<vs-2||g>Mn+18){this.hoveredSectorId!==null&&(this.hoveredSectorId=null,this.setActiveSectorVisual(null)),this.resetTiltTarget();return}const p=this.findSectorByVector(m,v);if(p){this.hoveredSectorId!==p.id&&(this.hoveredSectorId=p.id,this.setActiveSectorVisual(p.id));const T=performance.now()-this.openedAtMs>220;p.id==="color"&&!this.terrainRingActive&&T?(this.clearSubCloseTimer(),this.setColorSubOpen(!0),this.setRouteSubOpen(!1)):p.id==="route"&&!this.terrainRingActive&&T?(this.clearRouteSubCloseTimer(),this.setRouteSubOpen(!0),this.sliderOpen||this.scheduleSubClose()):T&&(this.sliderOpen||this.scheduleSubClose(),this.scheduleRouteSubClose());const x=m/Mn,_=v/Mn,R=p.id==="color"&&this.colorSubOpen?9.5:14.5;this.targetRotY=p.dirX*R+x*3.8,this.targetRotX=-p.dirY*R-_*3.8,this.targetShiftX=p.dirX*4.5+x*1.8,this.targetShiftY=p.dirY*4.5+_*1.8;const C=50+p.dirX*34+x*12,w=50+p.dirY*34+_*12;this.sheenEl.style.setProperty("--sheen-x",`${C.toFixed(1)}%`),this.sheenEl.style.setProperty("--sheen-y",`${w.toFixed(1)}%`)}}),this.wheel3d.addEventListener("pointerleave",()=>{this.sliderOpen||this.scheduleSubClose(),this.scheduleRouteSubClose(),!this.colorSubOpen&&!this.routeSubOpen&&(this.hoveredSectorId=null,this.setActiveSectorVisual(null),this.resetTiltTarget())}),this.wheel3d.addEventListener("click",h=>{const f=h.target;if(f.closest(".rw-hub"))return;const m=f.closest("[data-action]");if(m){h.stopPropagation(),this.triggerSectorAction(m.dataset.action);return}const v=this.stage.getBoundingClientRect(),g=h.clientX-(v.left+v.width/2),p=h.clientY-(v.top+v.height/2),T=Math.hypot(g,p);if(T>=vs&&T<=Mn+6){const x=this.findSectorByVector(g,p);x&&(h.stopPropagation(),this.triggerSectorAction(x.id))}}),this.subArcWrap.addEventListener("pointerenter",()=>{this.clearSubCloseTimer(),this.setActiveSectorVisual("color"),this.targetRotX=0,this.targetRotY=6.5,this.targetShiftX=2.5,this.targetShiftY=0}),this.subArcWrap.addEventListener("pointerleave",()=>{this.sliderOpen||this.scheduleSubClose()}),this.subBridgePath.addEventListener("pointerenter",()=>{this.clearSubCloseTimer()}),this.routeSubWrap.addEventListener("pointerenter",()=>{this.clearRouteSubCloseTimer(),this.setActiveSectorVisual("route"),this.targetRotX=-8.5,this.targetRotY=0,this.targetShiftX=0,this.targetShiftY=3.2}),this.routeSubWrap.addEventListener("pointerleave",()=>{this.scheduleRouteSubClose()}),this.routeSubBridge.addEventListener("pointerenter",()=>{this.clearRouteSubCloseTimer()});const i=h=>{this.disasterArcPath.classList.toggle("is-hovered",h),this.disasterBtn.classList.toggle("is-hovered",h)};this.disasterArcPath.addEventListener("pointerenter",()=>i(!0)),this.disasterArcPath.addEventListener("pointerleave",()=>i(!1)),this.disasterBtn.addEventListener("pointerenter",()=>i(!0)),this.disasterBtn.addEventListener("pointerleave",()=>i(!1));const r=h=>{this.strikeArcPath.classList.toggle("is-hovered",h),this.strikeBtn.classList.toggle("is-hovered",h)};this.strikeArcPath.addEventListener("pointerenter",()=>r(!0)),this.strikeArcPath.addEventListener("pointerleave",()=>r(!1)),this.strikeBtn.addEventListener("pointerenter",()=>r(!0)),this.strikeBtn.addEventListener("pointerleave",()=>r(!1));const o=h=>f=>{f.stopPropagation();const m=this.activeTileIndex;this.close(!0),m>=0&&this.callbacks.onMarkZone(h,m)};this.disasterArcPath.addEventListener("click",o("disaster")),this.disasterBtn.addEventListener("click",o("disaster")),this.strikeArcPath.addEventListener("click",o("strike")),this.strikeBtn.addEventListener("click",o("strike"));for(const h of vr)this.colorSegElements.get(h.hex.toLowerCase()).path.addEventListener("click",m=>{m.stopPropagation(),this.selectCommonColor(h.hex)});const a=h=>{const f=this.currentTileColor!==null;this.diffArcPath.classList.toggle("is-hovered",h&&f),this.diffEdgePath.classList.toggle("is-hovered",h&&f),this.diffBtn.classList.toggle("is-hovered",h&&f)};this.diffArcPath.addEventListener("pointerenter",()=>a(!0)),this.diffArcPath.addEventListener("pointerleave",()=>a(!1)),this.diffBtn.addEventListener("pointerenter",()=>a(!0)),this.diffBtn.addEventListener("pointerleave",()=>a(!1));const l=h=>{if(h.stopPropagation(),!this.currentTileColor)return;const f=!this.sliderOpen;if(this.setSliderOpen(f),f){const m=this.currentDiffusion?.radius??2,v={radius:m,color:this.currentTileColor};this.currentDiffusion=v,this.syncSliderUI(m),this.syncColorSubmenuState(),this.callbacks.onDiffusionChange(this.activeTileIndex,v)}};this.diffArcPath.addEventListener("click",l),this.diffBtn.addEventListener("click",l),this.sliderPop.addEventListener("pointerenter",()=>{this.clearSubCloseTimer(),this.targetRotX=0,this.targetRotY=4,this.targetShiftX=1.5,this.targetShiftY=0}),this.sliderStopButtons.forEach(h=>{h.addEventListener("click",f=>{f.stopPropagation();const m=h.dataset.radiusStop,v=m==="infinity"?"infinity":Number(m);this.applySliderOption(v)})});const c=h=>{const f=this.sliderTrack.getBoundingClientRect(),m=Math.max(0,Math.min(1,(h-f.left)/Math.max(1,f.width))),v=Math.round(m*(Di.length-1));this.applySliderOption(Di[v].value)};this.sliderTrack.addEventListener("pointerdown",h=>{h.stopPropagation(),h.preventDefault(),this.isDraggingSlider=!0,this.sliderTrack.setPointerCapture(h.pointerId),c(h.clientX)}),this.sliderTrack.addEventListener("pointermove",h=>{this.isDraggingSlider&&c(h.clientX)});const u=h=>{this.isDraggingSlider&&(this.isDraggingSlider=!1,this.sliderTrack.hasPointerCapture(h.pointerId)&&this.sliderTrack.releasePointerCapture(h.pointerId))};this.sliderTrack.addEventListener("pointerup",u),this.sliderTrack.addEventListener("pointercancel",u),this.sliderDisableBtn.addEventListener("click",h=>{h.stopPropagation(),this.currentDiffusion=null,this.callbacks.onDiffusionChange(this.activeTileIndex,null),this.syncColorSubmenuState(),this.setSliderOpen(!1)});for(const h of Oo){const f=this.host.querySelector(`[data-terrain-arc="${h.kind}"]`),m=this.host.querySelector(`[data-terrain-edge="${h.kind}"]`),v=this.host.querySelector(`[data-terrain-btn="${h.kind}"]`),g=T=>{if(f.classList.toggle("is-hovered",T),m.classList.toggle("is-hovered",T),v.classList.toggle("is-hovered",T),T){const x=h.midDeg*Math.PI/180;this.targetRotY=Math.cos(x)*10,this.targetRotX=-Math.sin(x)*10}},p=T=>{T.stopPropagation(),this.close(!0),this.callbacks.onSelectTerrain(h.kind)};f.addEventListener("pointerenter",()=>g(!0)),f.addEventListener("pointerleave",()=>g(!1)),v.addEventListener("pointerenter",()=>g(!0)),v.addEventListener("pointerleave",()=>g(!1)),f.addEventListener("click",p),v.addEventListener("click",p)}this.host.querySelector(".rw-slider-done").addEventListener("click",h=>{h.stopPropagation(),this.close(!0)})}selectCommonColor(t){const e=t.toLowerCase();this.currentTileColor=e,this.callbacks.onColorChange(this.activeTileIndex,t),this.resetBtn.hidden=!1,this.currentDiffusion&&(this.currentDiffusion={...this.currentDiffusion,color:t},this.callbacks.onDiffusionChange(this.activeTileIndex,this.currentDiffusion)),this.syncColorSubmenuState(),this.syncSliderUI(this.currentDiffusion?.radius??2)}applySliderOption(t){if(!this.currentTileColor)return;const e={radius:t,color:this.currentTileColor};this.currentDiffusion=e,this.syncSliderUI(t),this.syncColorSubmenuState(),this.callbacks.onDiffusionChange(this.activeTileIndex,e)}syncColorSubmenuState(){for(const[e,n]of this.colorSegElements){const i=this.currentTileColor===e;n.path.classList.toggle("is-selected",i),n.dot.classList.toggle("is-selected",i)}const t=this.currentTileColor!==null;this.diffArcPath.classList.toggle("is-disabled",!t),this.diffArcPath.classList.toggle("is-active",t&&this.currentDiffusion!==null),this.diffBtn.setAttribute("aria-disabled",String(!t)),this.diffBtn.classList.toggle("is-disabled",!t),this.diffBtn.classList.toggle("is-active",t&&this.currentDiffusion!==null),t&&this.currentTileColor?(this.diffColorDot.style.background=this.currentTileColor,this.diffColorDot.hidden=!1,this.diffSubLabel.textContent=this.currentDiffusion?`当前 ${Gc(this.currentDiffusion.radius)}`:"扩散半径"):(this.diffColorDot.hidden=!0,this.diffSubLabel.textContent="先选颜色")}syncSliderUI(t){const e=Math.max(0,Di.findIndex(i=>i.value===t)),n=e/(Di.length-1)*100;this.sliderFill.style.width=`${n}%`,this.sliderThumb.style.left=`${n}%`,this.sliderReadout.textContent=Gc(t),this.currentTileColor&&(this.sliderColorChip.style.background=this.currentTileColor,this.sliderFill.style.background=this.currentTileColor,this.sliderThumb.style.borderColor=this.currentTileColor),this.sliderStopButtons.forEach((i,r)=>{i.setAttribute("aria-pressed",String(r===e))})}syncResetPill(t){const e=!!(t.customColor||t.annotation||t.surfaceText||t.diffusionRing||t.isStartPoint||t.isEndPoint);this.resetBtn.hidden=!e}setColorSubOpen(t){this.colorSubOpen!==t&&(this.colorSubOpen=t,this.subArcWrap.classList.toggle("is-open",t),this.subArcWrap.setAttribute("aria-hidden",String(!t)),!t&&this.hoveredSectorId!=="color"&&this.setSliderOpen(!1))}setSliderOpen(t){if(this.sliderOpen=t,this.sliderPop.hidden=!t,t){this.setColorSubOpen(!0),this.syncSliderUI(this.currentDiffusion?.radius??2);const e=286,n=176;let i=304,r=204;this.centerX-qe/2+i+e>window.innerWidth-14&&(i=228,r=286),this.centerX-qe/2+i+e>window.innerWidth-14&&(i=qe-e+24),this.centerY-qe/2+r+n>window.innerHeight-14&&(r=Math.max(8,window.innerHeight-14-n-(this.centerY-qe/2))),this.sliderPop.style.left=`${i}px`,this.sliderPop.style.top=`${r}px`}}scheduleSubClose(){this.clearSubCloseTimer(),this.subCloseTimer=window.setTimeout(()=>{this.sliderOpen||this.setColorSubOpen(!1),this.subCloseTimer=null},180)}clearSubCloseTimer(){this.subCloseTimer!==null&&(window.clearTimeout(this.subCloseTimer),this.subCloseTimer=null)}setRouteSubOpen(t){this.routeSubOpen!==t&&(this.routeSubOpen=t,this.routeSubWrap.classList.toggle("is-open",t),this.routeSubWrap.setAttribute("aria-hidden",String(!t)))}scheduleRouteSubClose(){this.clearRouteSubCloseTimer(),this.routeSubCloseTimer=window.setTimeout(()=>{this.setRouteSubOpen(!1),this.routeSubCloseTimer=null},180)}clearRouteSubCloseTimer(){this.routeSubCloseTimer!==null&&(window.clearTimeout(this.routeSubCloseTimer),this.routeSubCloseTimer=null)}triggerSectorAction(t){const e=this.activeTileIndex;if(!(e<0)){if(t==="color"){this.terrainRingActive||this.setColorSubOpen(!this.colorSubOpen);return}this.close(!0),this.callbacks.onAction(t,e)}}findSectorByVector(t,e){const n=Math.atan2(e,t)*180/Math.PI;for(const i of this.activeSectors)if(K0(n,i.midDeg)<=i.halfSpan)return i;return null}setActiveSectorVisual(t){this.wheel3d.classList.toggle("has-hover",t!==null);for(const[e,n]of this.sectorElements){const i=e===t;n.path.classList.toggle("is-hovered",i),n.edge.classList.toggle("is-hovered",i),n.rimArc.classList.toggle("is-hovered",i),n.btn.classList.toggle("is-hovered",i)}}resetTiltTarget(){this.targetRotX=0,this.targetRotY=0,this.targetShiftX=0,this.targetShiftY=0}startTiltLoop(){if(this.rafId!==null)return;const t=()=>{if(!this.isOpen){this.rafId=null;return}const e=.16;this.currentRotX+=(this.targetRotX-this.currentRotX)*e,this.currentRotY+=(this.targetRotY-this.currentRotY)*e,this.currentShiftX+=(this.targetShiftX-this.currentShiftX)*e,this.currentShiftY+=(this.targetShiftY-this.currentShiftY)*e,this.applyTiltTransform(),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}stopTiltLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}applyTiltTransform(){this.wheel3d.style.transform=`perspective(680px) translate3d(${this.currentShiftX.toFixed(2)}px, ${this.currentShiftY.toFixed(2)}px, 0) rotateX(${this.currentRotX.toFixed(2)}deg) rotateY(${this.currentRotY.toFixed(2)}deg)`}}function Fr(s){const t=s.trim();if(!t)return"neutral";const e=t.replace(/[\d\s\p{P}\p{S}]+/gu,"");if(!e)return"neutral";const n=e.match(/[\u4e00-\u9fff]/g)??[],i=e.match(/[a-zA-Z]/g)??[];return n.length===0&&i.length===0?"neutral":n.length>0?"zh":"en"}const Wi={中央:"Central",中央区:"Central Zone",中央航道:"Central Channel",中央枢纽:"Central Hub",中央广场:"Central Plaza",中心:"Center",中心区:"Center Zone",中心点:"Center Point",核心:"Core",核心区:"Core Zone",中枢:"Hub",枢纽:"Hub",原点:"Origin",基准点:"Datum Point",主控:"Control",总部:"HQ",区域:"Zone",扇区:"Sector",分区:"District",地块:"Sector",区块:"Block",节点:"Node",点位:"Point",位置:"Position",主航道:"Main Channel",辅航道:"Secondary Channel",支航道:"Branch Channel",深水航道:"Deep Channel",浅水航道:"Shallow Channel",航道:"Channel",航道入口:"Channel Entrance",主航道入口:"Main Channel Entrance",航道出口:"Channel Exit",北口主航道:"North Main Channel",南口主航道:"South Main Channel",东口主航道:"East Main Channel",西口主航道:"West Main Channel",北口:"North Entrance",南口:"South Entrance",东口:"East Entrance",西口:"West Entrance",航线:"Route",航路:"Fairway",航路点:"Waypoint",航标:"Nav Buoy",信标:"Beacon",浮标:"Buoy",灯塔:"Lighthouse",锚地:"Anchorage",深水锚地:"Deep Anchorage",临时锚地:"Temp Anchorage",浅滩:"Shoal",沙洲:"Sandbar",礁石:"Reef",暗礁:"Submerged Reef",港口:"Harbor",港区:"Port Area",海港:"Seaport",码头:"Terminal",泊位:"Berth",船坞:"Dock",船闸:"Lock",防波堤:"Breakwater",堤坝:"Dam",禁航区:"Restricted Zone",警戒区:"Caution Area",安全区:"Safe Zone",危险区:"Hazard Zone",作业区:"Work Zone",演习区:"Drill Zone",停泊区:"Mooring Area",深水区:"Deep Water",浅水区:"Shallow Water",深水:"Deep Water",浅水:"Shallow Water",海域:"Sea Area",水域:"Waterway",海峡:"Strait",海湾:"Bay",海口:"Estuary",岛屿:"Island",半岛:"Peninsula",海岸:"Coast",岸线:"Shoreline",补给站:"Supply Station",补给点:"Supply Point",检查站:"Checkpoint",观测站:"Observatory",监测站:"Monitor Station",雷达站:"Radar Station",信号站:"Signal Station",控制塔:"Control Tower",塔台:"Tower",桥梁:"Bridge",大桥:"Bridge",隧道:"Tunnel",通道:"Passage",转向点:"Turning Point",汇合点:"Junction",分叉点:"Split Point",交汇处:"Intersection",起点:"Origin",终点:"Destination",入口:"Entrance",出口:"Exit",边界:"Boundary",前哨:"Outpost",前哨站:"Outpost",基地:"Base",站点:"Station",仓库:"Depot",平台:"Platform",机场:"Airport",车站:"Station",地形:"Terrain",高地:"Highland",高原:"Plateau",山峰:"Peak",山脉:"Range",山谷:"Valley",丘陵:"Hills",低洼:"Basin",盆地:"Basin",平原:"Plain",湿地:"Wetland",沼泽:"Marsh",沙漠:"Desert",森林:"Forest",湖泊:"Lake",河流:"River",河口:"River Mouth",运河:"Canal",水库:"Reservoir",东北:"Northeast",西北:"Northwest",东南:"Southeast",西南:"Southwest",北部:"North",南部:"South",东部:"East",西部:"West",北方:"North",南方:"South",东方:"East",西方:"West",北:"North",南:"South",东:"East",西:"West",中:"Central",上:"Upper",下:"Lower",左:"Left",右:"Right",前:"Front",后:"Rear",内:"Inner",外:"Outer",第一:"First",第二:"Second",第三:"Third",第四:"Fourth",第五:"Fifth",一号:"No.1",二号:"No.2",三号:"No.3",四号:"No.4",五号:"No.5",一:"1",二:"2",三:"3",四:"4",五:"5",六:"6",七:"7",八:"8",九:"9",十:"10",号:"No.",主:"Main",副:"Sub",次:"Minor",大:"Grand",小:"Minor",新:"New",旧:"Old",高:"High",低:"Low",区:"Zone",口:"Gate",站:"Station",港:"Port",湾:"Bay",岛:"Island",角:"Cape",点:"Point",线:"Line",段:"Segment",级:"Level",警示:"Warning",警告:"Alert",注意:"Caution",安全:"Safe",危险:"Hazard",禁止:"No Entry",优先:"Priority",备用:"Backup",临时:"Temp",永久:"Perm",测试:"Test",示例:"Sample",目标:"Target",标记:"Marker",标注:"Label",未知:"Unknown",重要:"Key",你好:"Hello",世界:"World"},J0=Object.keys(Wi).sort((s,t)=>t.length-s.length),ni=new Map;function Oa(s){const t=s.replace(/\s+/g," ").trim();return t?t.split(" ").map(e=>e?/^[A-Z0-9._-]+$/.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1):"").join(" "):""}function Vc(s){return/[\u4e00-\u9fff]/.test(s)}function Wh(s){const t=s.trim();if(Wi[t])return Wi[t];let e=t;const n=[];for(;e.length>0;){const i=e.match(/^[a-zA-Z0-9._/-]+/);if(i){n.push(i[0]),e=e.slice(i[0].length);continue}const r=e.match(/^[\s,，、。·\-]+/);if(r){e=e.slice(r[0].length);continue}let o=!1;for(const a of J0)if(e.startsWith(a)){n.push(Wi[a]),e=e.slice(a.length),o=!0;break}o||(e=e.slice(1))}return Oa(n.join(" "))}function Ar(s){const t=s.trim(),e=Fr(t);if(e!=="zh")return{primaryLang:e,english:t,source:"direct"};const n=ni.get(t);if(n)return n;const i=Wi[t];if(i){const o={primaryLang:"zh",english:i,source:"local"};return ni.set(t,o),o}const r=Wh(t);return{primaryLang:"zh",english:r,source:r?"composed":"local"}}async function Wc(s,t,e){const n=new AbortController,i=setTimeout(()=>n.abort(),t),r=()=>n.abort();e?.addEventListener("abort",r,{once:!0});try{return await fetch(s,{signal:n.signal})}finally{clearTimeout(i),e?.removeEventListener("abort",r)}}async function Xc(s,t){const e=s.trim(),n=Fr(e);if(n!=="zh")return{primaryLang:n,english:e,source:"direct"};const i=ni.get(e);if(i&&(i.source==="local"||i.source==="online"))return i;const r=Wi[e];if(r){const l={primaryLang:"zh",english:r,source:"local"};return ni.set(e,l),l}try{const l=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q=${encodeURIComponent(e)}`,c=await Wc(l,2500,t);if(c.ok){const u=await c.json();if(Array.isArray(u)&&Array.isArray(u[0])){const d=u[0].map(h=>Array.isArray(h)&&typeof h[0]=="string"?h[0]:"").join("").trim();if(d&&!Vc(d)){const h={primaryLang:"zh",english:Oa(d),source:"online"};return ni.set(e,h),h}}}}catch{}if(t?.aborted)return Ar(e);try{const l=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${encodeURIComponent("zh-CN|en")}`,c=await Wc(l,2500,t);if(c.ok){const d=(await c.json()).responseData?.translatedText?.trim()??"";if(d&&!Vc(d)&&!d.toUpperCase().includes("MYMEMORY WARNING")){const h={primaryLang:"zh",english:Oa(d),source:"online"};return ni.set(e,h),h}}}catch{}const o=Wh(e),a={primaryLang:"zh",english:o||e,source:o?"composed":"local"};return o&&ni.set(e,a),a}class j0{engine;handlers;radialMenu;annotationDialog;annotationForm;annotationCoordTag;annotationTitleInput;annotationNoteInput;annotationDeleteBtn;editingAnnotationTile=-1;surfaceDialog;surfaceForm;surfaceCoordTag;surfacePrimaryInput;surfaceSecondaryInput;surfaceLangBadge;surfacePreviewPrimary;surfaceRetranslateBtn;surfaceDeleteBtn;editingSurfaceTile=-1;secondaryManuallyEdited=!1;translateDebounce=null;translateAbort=null;statusBar;statusModeDot;statusModeTitle;statusHint;routeSubbar;terrainSubbar;terrainCountEl;terrainClearBtn;liveStatus;tileCountEl;hoverCoordEl;fpsEl;cornerFpsEl;terrainModeBtn;topDownToggleBtn;snapHexBtn;snapFreeBtn;routeUndoBtn;routeFinishBtn;routePointCountEl;layerPanel;routeListEl;routeCountBadge;saveOpenBtn;loadToggleBtn;shortcutsToggleBtn;saveCountBadge;loadDrawer;shortcutsDrawer;saveSlotListEl;saveEmptyHint;saveDialog;saveForm;saveNameInput;terrainRenameDialog;terrainRenameForm;terrainRenameEnInput;terrainRenameZhInput;renamingRegionId=null;importJsonBtn;importJsonInput;weatherToggleBtn;weatherProbBtn;weatherProbPanel;weatherProbInputs;weatherProbVals;weatherProbDebounce=null;labelLayer;labelSvg;annotationNodes=new Map;currentMode="NAVIGATE";tmpWorldPos=new I;constructor(t,e){this.engine=t,this.handlers=e;const n=document.getElementById("radial-menu-host");this.radialMenu=new Z0(n,{onAction:(i,r)=>{const o=this.engine.getTileByIndex(r);o&&(i==="surface-text"?this.openSurfaceTextDialog(o):i==="annotation"?this.openAnnotationDialog(o):i==="route"?this.handlers.onSetStartPoint(r):i==="route-end"?this.handlers.onConfirmRouteEnd(r):i==="reset"&&this.handlers.onResetTile(r))},onColorChange:(i,r)=>{this.handlers.onTileColorChange(i,r)},onDiffusionPreview:(i,r)=>{this.handlers.onDiffusionPreview(i,r)},onDiffusionChange:(i,r)=>{this.handlers.onDiffusionChange(i,r)},onSelectTerrain:i=>{this.handlers.onSelectTerrain(i)},onMarkZone:(i,r)=>{this.handlers.onMarkZone(i,r)},onUndoTerrain:i=>{this.handlers.onUndoTerrain(i)},onRenameTerrainRegion:(i,r)=>{this.handlers.onRequestRenameTerrainRegion(i,r)},onClose:()=>{this.engine.setSelectedTile(-1)}}),this.annotationDialog=document.getElementById("annotation-dialog"),this.annotationForm=document.getElementById("annotation-form"),this.annotationCoordTag=document.getElementById("annotation-coord-tag"),this.annotationTitleInput=document.getElementById("annotation-title-input"),this.annotationNoteInput=document.getElementById("annotation-note-input"),this.annotationDeleteBtn=document.getElementById("annotation-delete-btn"),this.surfaceDialog=document.getElementById("surface-text-dialog"),this.surfaceForm=document.getElementById("surface-text-form"),this.surfaceCoordTag=document.getElementById("surface-coord-tag"),this.surfacePrimaryInput=document.getElementById("surface-primary-input"),this.surfaceSecondaryInput=document.getElementById("surface-secondary-input"),this.surfaceLangBadge=document.getElementById("surface-lang-badge"),this.surfacePreviewPrimary=document.getElementById("surface-preview-primary"),this.surfaceRetranslateBtn=document.getElementById("surface-retranslate-btn"),this.surfaceDeleteBtn=document.getElementById("surface-delete-btn"),this.statusBar=document.getElementById("status-bar"),this.statusModeDot=document.getElementById("status-mode-dot"),this.statusModeTitle=document.getElementById("status-mode-title"),this.statusHint=document.getElementById("status-hint"),this.routeSubbar=document.getElementById("route-subbar"),this.terrainSubbar=document.getElementById("terrain-subbar"),this.terrainCountEl=document.getElementById("terrain-selected-count"),this.terrainClearBtn=document.getElementById("btn-terrain-clear"),this.liveStatus=document.getElementById("live-status"),this.tileCountEl=document.getElementById("telemetry-tiles"),this.hoverCoordEl=document.getElementById("telemetry-coord"),this.fpsEl=document.getElementById("telemetry-fps"),this.cornerFpsEl=document.getElementById("corner-fps"),this.terrainModeBtn=document.getElementById("btn-terrain-mark"),this.topDownToggleBtn=document.getElementById("btn-topdown"),this.snapHexBtn=document.getElementById("btn-snap-hex"),this.snapFreeBtn=document.getElementById("btn-snap-free"),this.routeUndoBtn=document.getElementById("btn-route-undo"),this.routeFinishBtn=document.getElementById("btn-route-finish"),this.routePointCountEl=document.getElementById("route-point-count"),this.layerPanel=document.getElementById("route-ledger"),this.routeListEl=document.getElementById("route-list"),this.routeCountBadge=document.getElementById("route-count-badge"),this.labelLayer=document.getElementById("annotation-layer"),this.labelSvg=document.getElementById("annotation-svg"),this.saveOpenBtn=document.getElementById("btn-save-open"),this.loadToggleBtn=document.getElementById("btn-load-toggle"),this.shortcutsToggleBtn=document.getElementById("btn-shortcuts-toggle"),this.saveCountBadge=document.getElementById("save-count-badge"),this.loadDrawer=document.getElementById("load-drawer"),this.shortcutsDrawer=document.getElementById("shortcuts-drawer"),this.saveSlotListEl=document.getElementById("save-slot-list"),this.saveEmptyHint=document.getElementById("save-empty-hint"),this.saveDialog=document.getElementById("save-dialog"),this.saveForm=document.getElementById("save-form"),this.saveNameInput=document.getElementById("save-name-input"),this.terrainRenameDialog=document.getElementById("terrain-rename-dialog"),this.terrainRenameForm=document.getElementById("terrain-rename-form"),this.terrainRenameEnInput=document.getElementById("terrain-rename-en-input"),this.terrainRenameZhInput=document.getElementById("terrain-rename-zh-input"),this.importJsonBtn=document.getElementById("btn-import-json"),this.importJsonInput=document.getElementById("input-import-json"),this.weatherToggleBtn=document.getElementById("btn-weather-toggle"),this.weatherProbBtn=document.getElementById("btn-weather-prob"),this.weatherProbPanel=document.getElementById("weather-prob-panel"),this.weatherProbInputs={thunderstorm:document.getElementById("prob-thunderstorm"),sandstorm:document.getElementById("prob-sandstorm"),emp:document.getElementById("prob-emp"),heavy_rain:document.getElementById("prob-heavy-rain")},this.weatherProbVals={thunderstorm:document.getElementById("prob-val-thunderstorm"),sandstorm:document.getElementById("prob-val-sandstorm"),emp:document.getElementById("prob-val-emp"),heavy_rain:document.getElementById("prob-val-heavy-rain")},this.tileCountEl.textContent="∞ HEX",this.initToolbarsKeyboardFallback(),this.initDialogLightDismissFallback(this.annotationDialog),this.initDialogLightDismissFallback(this.surfaceDialog),this.initDialogLightDismissFallback(this.saveDialog),this.initDialogLightDismissFallback(this.terrainRenameDialog),this.bindUIEvents(),this.setMode("NAVIGATE")}announce(t){this.liveStatus.textContent="",requestAnimationFrame(()=>{this.liveStatus.textContent=t})}isOverlayOpen(){return this.annotationDialog.open||this.surfaceDialog.open||this.saveDialog.open||this.terrainRenameDialog.open||this.radialMenu.opened}handleRadialSpaceKey(){return this.radialMenu.handleSpaceKey()}openTerrainRenameDialog(t,e,n){this.renamingRegionId=t,this.terrainRenameEnInput.value=e,this.terrainRenameZhInput.value=n,this.terrainRenameDialog.open||this.terrainRenameDialog.showModal(),requestAnimationFrame(()=>{this.terrainRenameEnInput.focus(),this.terrainRenameEnInput.select()})}clearAllAnnotationNodes(){for(const t of this.annotationNodes.values())t.card.remove(),t.line.remove(),t.dot.remove();this.annotationNodes.clear()}syncSaveSlots(t){this.saveCountBadge.textContent=String(t.length),this.saveEmptyHint.hidden=t.length>0,this.saveSlotListEl.innerHTML="";for(const e of t){const n=document.createElement("li");n.className="save-slot-item";const i=new Date(e.savedAt),r=a=>String(a).padStart(2,"0"),o=`${r(i.getMonth()+1)}-${r(i.getDate())} ${r(i.getHours())}:${r(i.getMinutes())}`;n.innerHTML=`
        <div class="save-slot-top">
          <span class="save-slot-name" title="${this.escapeHtml(e.name)}">${this.escapeHtml(e.name)}</span>
          <span class="save-slot-meta">${o}</span>
        </div>
        <div class="save-slot-meta">标记 ${e.tileCount} · 航道 ${e.routeCount} · 地形 ${e.terrainCount}</div>
        <div class="save-slot-actions">
          <button type="button" class="slot-action-btn slot-action-btn--primary" data-slot-load="${e.id}">读取</button>
          <button type="button" class="slot-action-btn" data-slot-export="${e.id}">导出</button>
          <button type="button" class="slot-action-btn slot-action-btn--del" data-slot-del="${e.id}" aria-label="删除存档">×</button>
        </div>
      `,n.querySelector("[data-slot-load]").addEventListener("click",()=>{this.handlers.onLoadSlot(e.id)}),n.querySelector("[data-slot-export]").addEventListener("click",()=>{this.handlers.onExportSlot(e.id)}),n.querySelector("[data-slot-del]").addEventListener("click",()=>{this.handlers.onDeleteSlot(e.id)}),this.saveSlotListEl.append(n)}}isRadialMenuOpen(){return this.radialMenu.opened}closeRadialMenu(){this.radialMenu.close(!0)}confirmRadialSliderIfOpen(){return this.radialMenu.confirmSliderIfOpen()}openRadialMenu(t,e,n,i){this.engine.setSelectedTile(t.index),this.radialMenu.open(t,e,n,i)}openAnnotationDialog(t){this.editingAnnotationTile=t.index;const e=t.q>=0?`+${t.q}`:`${t.q}`,n=t.r>=0?`+${t.r}`:`${t.r}`;this.annotationCoordTag.textContent=`HEX [ ${e}, ${n} ]`,this.annotationTitleInput.value=t.annotation?.title??"",this.annotationNoteInput.value=t.annotation?.note??"",this.annotationDeleteBtn.hidden=!t.annotation,this.annotationDialog.open||this.annotationDialog.showModal(),requestAnimationFrame(()=>{this.annotationTitleInput.focus(),this.annotationTitleInput.select()})}openSurfaceTextDialog(t){this.editingSurfaceTile=t.index,this.secondaryManuallyEdited=!1;const e=t.q>=0?`+${t.q}`:`${t.q}`,n=t.r>=0?`+${t.r}`:`${t.r}`;if(this.surfaceCoordTag.textContent=`HEX [ ${e}, ${n} ]`,this.surfacePrimaryInput.value=t.surfaceText?.sourceText??"",this.surfaceSecondaryInput.value=t.surfaceText?.englishText??"",this.surfaceDeleteBtn.hidden=!t.surfaceText,this.updateSurfaceTextPreview(),t.surfaceText?.englishText){const i=t.surfaceText.primaryLang;this.surfaceLangBadge.textContent=i==="zh"?"中文 → 已统一显示英文":i==="en"?"英文直接显示":"数字/符号直接显示"}else this.surfaceLangBadge.textContent="统一英文输出";this.surfaceDialog.open||this.surfaceDialog.showModal(),requestAnimationFrame(()=>{this.surfacePrimaryInput.focus(),this.surfacePrimaryInput.select()})}setMode(t){this.currentMode=t,document.body.dataset.mode=t,this.routeSubbar.hidden=t!=="ROUTE_DRAW",this.terrainSubbar.hidden=t!=="TERRAIN_MARK",this.terrainModeBtn.setAttribute("aria-pressed",String(t==="TERRAIN_MARK")),this.statusBar.dataset.mode=t,t==="NAVIGATE"?(this.statusModeTitle.textContent="浏览模式",this.statusHint.textContent="左键单击区块打开轮盘 · WASD 平移 · 方向键视角 · 滚轮缩放",this.statusModeDot.className="mode-dot mode-dot--navigate"):t==="ROUTE_DRAW"?(this.statusModeTitle.textContent="航道绘制模式",this.statusHint.textContent="左键点击或拖拽绘制航道 · 双击 / Enter 完成 · Backspace 撤销点 · Esc 退出",this.statusModeDot.className="mode-dot mode-dot--route"):t==="TERRAIN_MARK"&&(this.statusModeTitle.textContent="地形标注模式",this.statusHint.textContent="左键点击或滑动连选（成环自动填充） · 右键选区打开地形轮盘 · Esc 退出",this.statusModeDot.className="mode-dot mode-dot--terrain")}syncTerrainSelectionUI(t){this.terrainCountEl.textContent=`已选 ${t} 区块`,this.terrainClearBtn.setAttribute("aria-disabled",String(t===0))}syncTopDownUI(t){this.topDownToggleBtn.setAttribute("aria-pressed",String(t))}syncWeatherUI(t,e){this.weatherToggleBtn.setAttribute("aria-pressed",String(t));const n=["thunderstorm","sandstorm","emp","heavy_rain"];for(const i of n){const r=Math.round(e[i]);this.weatherProbInputs[i].value=String(r),this.weatherProbVals[i].textContent=`${r}%`}}syncRouteDraftUI(t,e){this.routePointCountEl.textContent=`${t} 节点`,this.snapHexBtn.setAttribute("aria-pressed",String(e==="hex")),this.snapFreeBtn.setAttribute("aria-pressed",String(e==="free")),this.routeUndoBtn.setAttribute("aria-disabled",String(t<=1)),this.routeFinishBtn.setAttribute("aria-disabled",String(t<2))}syncRouteLedger(t,e,n){this.routeCountBadge.textContent=String(t.length),this.layerPanel.hidden=t.length===0,this.routeListEl.innerHTML="";for(const i of t){const r=e?.get(i.id)??null,o=n?.has(i.id)??!1,a=r?.conflictTileIndex??i.startTileIndex,l=document.createElement("li");l.className="route-item";const c=document.createElement("button");c.type="button",c.className="route-focus-btn",r&&r.severity!=="clear"&&(c.title=`${i.name} · ${r.label}（点击定位到冲突区块）`);const u=r?`<span class="route-status route-status--${r.severity}">${this.escapeHtml(r.label)}</span>`:"";c.innerHTML=`
        <span class="route-info">
          <span class="route-top-line">
            <span class="route-name">${this.escapeHtml(i.name)}</span>
            <span class="route-meta">${i.lengthUnits.toFixed(1)}u · ${i.waypoints.length}pts</span>
          </span>
          ${u}
        </span>
      `,c.addEventListener("click",()=>{this.handlers.onRouteFocus(a)});const d=document.createElement("div");if(d.className="route-actions-row",o){const f=document.createElement("button");f.type="button",f.className="route-detour-btn route-detour-btn--apply",f.textContent="切换绕行",f.title="一键切换到 A* 安全绕行航道",f.addEventListener("click",v=>{v.stopPropagation(),this.handlers.onRouteApplyDetour(i.id)});const m=document.createElement("button");m.type="button",m.className="route-detour-btn",m.textContent="取消",m.addEventListener("click",v=>{v.stopPropagation(),this.handlers.onRouteCancelDetour(i.id)}),d.append(f,m)}else if(r?.canDetour){const f=document.createElement("button");f.type="button",f.className="route-detour-btn",f.textContent="绕行",f.title="使用 A* 自动推演避开高危区与陡峭山脉的备用航道",f.addEventListener("click",m=>{m.stopPropagation(),this.handlers.onRouteDetour(i.id)}),d.append(f)}const h=document.createElement("button");h.type="button",h.className="route-del-btn",h.setAttribute("aria-label",`删除${i.name}`),h.title=`删除${i.name}`,h.textContent="×",h.addEventListener("click",()=>{this.handlers.onRouteDelete(i.id)}),d.append(h),l.append(c,d),this.routeListEl.append(l)}}syncTileAnnotationNode(t){const e=this.annotationNodes.get(t.index);if(!t.annotation){e&&(e.card.remove(),e.line.remove(),e.dot.remove(),this.annotationNodes.delete(t.index));return}if(e){e.titleEl.textContent=t.annotation.title,e.noteEl.textContent=t.annotation.note,e.noteEl.hidden=!t.annotation.note;return}const n="http://www.w3.org/2000/svg",i=document.createElementNS(n,"line");i.setAttribute("class","anno-leader-line");const r=document.createElementNS(n,"circle");r.setAttribute("class","anno-anchor-dot"),r.setAttribute("r","2.5"),this.labelSvg.append(i,r);const o=document.createElement("button");o.type="button",o.className="anno-card",o.setAttribute("aria-label",`编辑标注：${t.annotation.title}`);const a=t.q>=0?`+${t.q}`:`${t.q}`,l=t.r>=0?`+${t.r}`:`${t.r}`,c=document.createElement("span");c.className="anno-coord",c.textContent=`${a},${l}`;const u=document.createElement("span");u.className="anno-title",u.textContent=t.annotation.title;const d=document.createElement("span");d.className="anno-note",d.textContent=t.annotation.note,d.hidden=!t.annotation.note,o.append(c,u,d),o.addEventListener("click",h=>{h.stopPropagation(),this.currentMode==="NAVIGATE"&&this.openAnnotationDialog(t)}),this.labelLayer.append(o),this.annotationNodes.set(t.index,{tileIndex:t.index,card:o,line:i,dot:r,titleEl:u,noteEl:d})}updateAnnotations(){if(this.annotationNodes.size===0)return;const t=window.innerWidth,e=window.innerHeight;for(const[n,i]of this.annotationNodes){const r=this.engine.getTileByIndex(n);if(!r)continue;const o=this.engine.getTileTopY(n);this.tmpWorldPos.set(r.x,o+.04,r.z);const a=this.engine.projectToScreen(this.tmpWorldPos);if(!(a.visible&&a.x>-80&&a.x<t+80&&a.y>-80&&a.y<e+80)){i.card.style.display="none",i.line.style.display="none",i.dot.style.display="none";continue}const c=18,u=-44,d=a.x+c,h=a.y+u;i.card.style.display="",i.line.style.display="",i.dot.style.display="",i.card.style.transform=`translate3d(${d.toFixed(1)}px, ${h.toFixed(1)}px, 0) translateY(-100%)`,i.dot.setAttribute("cx",a.x.toFixed(1)),i.dot.setAttribute("cy",a.y.toFixed(1)),i.line.setAttribute("x1",a.x.toFixed(1)),i.line.setAttribute("y1",a.y.toFixed(1)),i.line.setAttribute("x2",d.toFixed(1)),i.line.setAttribute("y2",h.toFixed(1))}}updateTelemetry(t,e){const n=`${e} FPS`;if(this.fpsEl.textContent=n,this.cornerFpsEl.textContent=n,t){const i=t.q>=0?`+${t.q}`:`${t.q}`,r=t.r>=0?`+${t.r}`:`${t.r}`;this.hoverCoordEl.textContent=`Q ${i} · R ${r} · LV.${t.elevationLevel}`}else this.hoverCoordEl.textContent="Q -- · R --"}scheduleSurfaceTranslation(t=!1){this.translateDebounce!==null&&(window.clearTimeout(this.translateDebounce),this.translateDebounce=null),this.translateAbort?.abort();const e=this.surfacePrimaryInput.value.trim(),n=Fr(e);if(!e){this.surfaceLangBadge.textContent="统一英文输出",(!this.secondaryManuallyEdited||t)&&(this.surfaceSecondaryInput.value=""),this.updateSurfaceTextPreview();return}if(n!=="zh"){this.surfaceLangBadge.textContent=n==="en"?"英文直接显示":"数字/符号直接显示",(!this.secondaryManuallyEdited||t)&&(this.surfaceSecondaryInput.value=e),this.updateSurfaceTextPreview();return}if(this.secondaryManuallyEdited&&!t){this.updateSurfaceTextPreview();return}const i=Ar(e);if(i.english&&(this.surfaceSecondaryInput.value=i.english,this.updateSurfaceTextPreview()),i.source==="local"){this.surfaceLangBadge.textContent="中文 → 英文（已就绪）";return}this.surfaceLangBadge.textContent="中文 → 正在优化英文翻译…";const r=t?0:260;this.translateDebounce=window.setTimeout(()=>{this.translateDebounce=null,this.runSurfaceTranslation(e)},r)}async runSurfaceTranslation(t){const e=new AbortController;this.translateAbort=e;const n=await Xc(t,e.signal);e.signal.aborted||this.surfacePrimaryInput.value.trim()===t&&(n.english&&(this.surfaceSecondaryInput.value=n.english,this.surfaceLangBadge.textContent="中文 → 已统一显示英文"),this.updateSurfaceTextPreview())}updateSurfaceTextPreview(){const t=this.surfaceSecondaryInput.value.trim(),e=Ar(this.surfacePrimaryInput.value.trim()).english,n=t||e;this.surfacePreviewPrimary.textContent=n||"English Text",this.surfacePreviewPrimary.classList.toggle("is-placeholder",!n)}bindUIEvents(){this.annotationForm.addEventListener("submit",o=>{if(o.submitter?.value==="save"&&!this.annotationTitleInput.value.trim()){o.preventDefault(),this.annotationTitleInput.focus();return}}),this.annotationDialog.addEventListener("close",()=>{const o=this.annotationDialog.returnValue;if(this.annotationDialog.returnValue="",!(this.editingAnnotationTile<0)){if(o==="save"){const a=this.annotationTitleInput.value.trim(),l=this.annotationNoteInput.value.trim();a&&this.handlers.onSaveAnnotation(this.editingAnnotationTile,{title:a,note:l,updatedAt:Date.now()})}else o==="delete"&&this.handlers.onSaveAnnotation(this.editingAnnotationTile,null);this.editingAnnotationTile=-1}}),this.surfacePrimaryInput.addEventListener("input",()=>{this.updateSurfaceTextPreview(),this.scheduleSurfaceTranslation(!1)}),this.surfaceSecondaryInput.addEventListener("input",()=>{this.secondaryManuallyEdited=this.surfaceSecondaryInput.value.trim().length>0,this.updateSurfaceTextPreview()}),this.surfaceRetranslateBtn.addEventListener("click",()=>{this.secondaryManuallyEdited=!1,this.scheduleSurfaceTranslation(!0)}),this.surfaceForm.addEventListener("submit",o=>{if(o.submitter?.value==="save"&&!this.surfacePrimaryInput.value.trim()){o.preventDefault(),this.surfacePrimaryInput.focus();return}}),this.surfaceDialog.addEventListener("close",()=>{const o=this.surfaceDialog.returnValue;if(this.surfaceDialog.returnValue="",this.translateDebounce!==null&&(window.clearTimeout(this.translateDebounce),this.translateDebounce=null),this.translateAbort?.abort(),this.editingSurfaceTile<0)return;const a=this.editingSurfaceTile;if(this.editingSurfaceTile=-1,o==="save"){const l=this.surfacePrimaryInput.value.trim(),c=this.surfaceSecondaryInput.value.trim();if(!l&&!c)return;const u=l||c,d=Fr(u),h=Ar(u),f=c||h.english||u;this.handlers.onSaveSurfaceText(a,{sourceText:u,englishText:f,primaryLang:d,updatedAt:Date.now()}),d==="zh"&&!this.secondaryManuallyEdited&&h.source!=="local"&&Xc(u).then(m=>{if(!m.english)return;this.engine.getTileByIndex(a)?.surfaceText?.sourceText===u&&this.handlers.onSaveSurfaceText(a,{sourceText:u,englishText:m.english,primaryLang:"zh",updatedAt:Date.now()})})}else o==="delete"&&this.handlers.onSaveSurfaceText(a,null)}),this.terrainModeBtn.addEventListener("click",()=>this.handlers.onToggleTerrainMode()),this.topDownToggleBtn.addEventListener("click",()=>this.handlers.onTopDownToggle()),this.terrainClearBtn.addEventListener("click",()=>{this.terrainClearBtn.getAttribute("aria-disabled")!=="true"&&this.handlers.onClearTerrainSelection()}),document.getElementById("btn-terrain-exit").addEventListener("click",()=>{this.handlers.onToggleTerrainMode()}),document.getElementById("btn-reset-view").addEventListener("click",()=>{this.handlers.onResetCamera()}),document.getElementById("btn-zoom-in").addEventListener("click",()=>this.handlers.onZoomStep(1)),document.getElementById("btn-zoom-out").addEventListener("click",()=>this.handlers.onZoomStep(-1)),this.snapHexBtn.addEventListener("click",()=>this.handlers.onRouteSnapChange("hex")),this.snapFreeBtn.addEventListener("click",()=>this.handlers.onRouteSnapChange("free")),this.routeUndoBtn.addEventListener("click",()=>{this.routeUndoBtn.getAttribute("aria-disabled")!=="true"&&this.handlers.onRouteUndo()}),this.routeFinishBtn.addEventListener("click",()=>{this.routeFinishBtn.getAttribute("aria-disabled")!=="true"&&this.handlers.onRouteFinish()}),document.getElementById("btn-route-cancel").addEventListener("click",()=>{this.handlers.onRouteCancel()}),document.getElementById("btn-clear-routes").addEventListener("click",()=>{this.handlers.onRouteClearAll()}),this.saveOpenBtn.addEventListener("click",()=>{this.saveNameInput.value=this.handlers.getDefaultSaveName(),this.saveDialog.open||this.saveDialog.showModal(),requestAnimationFrame(()=>{this.saveNameInput.focus(),this.saveNameInput.select()})});const t=o=>{const a=o??this.loadDrawer.hidden;this.loadDrawer.hidden=!a,this.loadToggleBtn.setAttribute("aria-pressed",String(a)),this.loadToggleBtn.setAttribute("aria-expanded",String(a)),a&&(this.shortcutsDrawer.hidden=!0,this.shortcutsToggleBtn.setAttribute("aria-pressed","false"),this.shortcutsToggleBtn.setAttribute("aria-expanded","false"))},e=o=>{const a=o??this.shortcutsDrawer.hidden;this.shortcutsDrawer.hidden=!a,this.shortcutsToggleBtn.setAttribute("aria-pressed",String(a)),this.shortcutsToggleBtn.setAttribute("aria-expanded",String(a)),a&&(this.loadDrawer.hidden=!0,this.loadToggleBtn.setAttribute("aria-pressed","false"),this.loadToggleBtn.setAttribute("aria-expanded","false"))};this.loadToggleBtn.addEventListener("click",()=>t()),document.getElementById("btn-load-close").addEventListener("click",()=>t(!1)),this.shortcutsToggleBtn.addEventListener("click",()=>e()),document.getElementById("btn-shortcuts-close").addEventListener("click",()=>e(!1));const n=document.getElementById("btn-reset-sandbox");n.addEventListener("click",()=>{n.blur(),this.handlers.onResetSandbox()}),this.saveForm.addEventListener("submit",()=>{}),this.saveDialog.addEventListener("close",()=>{const o=this.saveDialog.returnValue;this.saveDialog.returnValue="",o==="save"&&(this.handlers.onSaveMap(this.saveNameInput.value.trim()),t(!0))}),this.terrainRenameForm.addEventListener("submit",()=>{}),this.terrainRenameDialog.addEventListener("close",()=>{const o=this.terrainRenameDialog.returnValue;this.terrainRenameDialog.returnValue="";const a=this.renamingRegionId;this.renamingRegionId=null,o==="save"&&a&&this.handlers.onRenameTerrainRegion(a,this.terrainRenameEnInput.value.trim(),this.terrainRenameZhInput.value.trim())}),this.importJsonBtn.addEventListener("click",()=>{this.importJsonInput.value="",this.importJsonInput.click()}),this.importJsonInput.addEventListener("change",()=>{const o=this.importJsonInput.files?.[0];if(!o)return;const a=new FileReader;a.onload=()=>{typeof a.result=="string"&&this.handlers.onImportJson(a.result)},a.readAsText(o,"utf-8")}),this.weatherToggleBtn.addEventListener("click",()=>{this.weatherToggleBtn.blur(),this.handlers.onToggleWeather()});const i=o=>{const a=this.weatherProbPanel.classList.contains("is-open"),l=o??!a;this.weatherProbPanel.classList.toggle("is-open",l),this.weatherProbPanel.setAttribute("aria-hidden",String(!l)),this.weatherProbBtn.setAttribute("aria-pressed",String(l)),this.weatherProbBtn.setAttribute("aria-expanded",String(l)),this.weatherProbBtn.blur()};this.weatherProbBtn.addEventListener("click",()=>i()),document.getElementById("btn-weather-prob-close").addEventListener("click",()=>i(!1));const r=["thunderstorm","sandstorm","emp","heavy_rain"];for(const o of r){const a=this.weatherProbInputs[o];a.addEventListener("input",()=>{const l=Number(a.value);this.weatherProbVals[o].textContent=`${l}%`,this.weatherProbDebounce!==null&&window.clearTimeout(this.weatherProbDebounce),this.weatherProbDebounce=window.setTimeout(()=>{this.weatherProbDebounce=null,this.handlers.onWeatherProbChange(o,l)},120)})}document.getElementById("btn-weather-regen").addEventListener("click",()=>{this.handlers.onWeatherRegenerate()}),document.getElementById("btn-weather-reset").addEventListener("click",()=>{this.handlers.onWeatherResetProbs()})}initToolbarsKeyboardFallback(){"focusGroup"in HTMLElement.prototype||document.querySelectorAll('[role="toolbar"]').forEach(t=>{const e=()=>Array.from(t.querySelectorAll("button:not([hidden])"));e().forEach((i,r)=>{i.tabIndex=r===0?0:-1}),t.addEventListener("focusin",i=>{const r=e(),o=i.target;r.includes(o)&&r.forEach(a=>{a.tabIndex=a===o?0:-1})}),t.addEventListener("keydown",i=>{const r=e();if(r.length===0)return;const o=r.indexOf(document.activeElement);if(o===-1)return;const a=t.getAttribute("aria-orientation")==="vertical",l=getComputedStyle(t).direction==="rtl",c=a?{ArrowDown:1,ArrowUp:-1}:{ArrowRight:l?-1:1,ArrowLeft:l?1:-1};if(i.key in c){i.preventDefault();const u=(o+c[i.key]+r.length)%r.length;r[u].focus()}else i.key==="Home"?(i.preventDefault(),r[0].focus()):i.key==="End"&&(i.preventDefault(),r[r.length-1].focus())})})}initDialogLightDismissFallback(t){if("closedBy"in HTMLDialogElement.prototype)return;const e=(i,r)=>{const o=r.getBoundingClientRect();return i.clientX<o.left||i.clientX>o.right||i.clientY<o.top||i.clientY>o.bottom};let n=!1;t.addEventListener("pointerdown",i=>{n=e(i,t)}),t.addEventListener("pointerup",i=>{n&&e(i,t)&&t.close(),n=!1})}escapeHtml(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}const qc=5,Q0=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class tx{viewport;engine;cameraCtrl;routes;surfaceText;diffusionRings;terrain;zoneMarks;weather;saves;ui;mode="NAVIGATE";leftDownPos=null;rightDownPos=null;isPanPending=!1;isRouteDragging=!1;isTerrainDragging=!1;lastRouteClickTime=0;pressedNavKeys=new Set;lastFrameTime=performance.now();fpsFrames=0;fpsAccumulator=0;currentFps=60;hazardEvalAccum=0;lastHazardSig="";constructor(){this.viewport=document.getElementById("viewport"),this.engine=new r0(this.viewport),this.cameraCtrl=new o0(this.engine.camera,this.engine.renderer.domElement),this.engine.updateStreaming(0,0,!0),this.surfaceText=new m0(this.engine),this.diffusionRings=new _0(this.engine),this.terrain=new S0(this.engine,e=>{this.ui.syncTerrainSelectionUI(e)}),this.zoneMarks=new I0(this.engine),this.weather=new F0(this.engine),this.saves=new O0,this.routes=new u0(this.engine,()=>{this.ui.syncRouteDraftUI(this.routes.getActiveWaypointCount(),this.routes.getSnapMode()),this.refreshRouteHazards(!0)}),this.ui=new j0(this.engine,{onSaveMap:e=>{const n=this.exportSnapshot(),i=this.saves.saveSlot(e,n);this.ui.syncSaveSlots(this.saves.listSlots()),this.ui.announce(`已保存存档：${i.name}`)},onLoadSlot:e=>{const n=this.saves.loadSlot(e);n&&(this.importSnapshot(n),this.ui.announce("存档读取成功"))},onDeleteSlot:e=>{this.saves.deleteSlot(e)&&(this.ui.syncSaveSlots(this.saves.listSlots()),this.ui.announce("已删除存档"))},onExportSlot:e=>{this.saves.exportSlotToFile(e)&&this.ui.announce("已导出存档 JSON 文件")},onImportJson:e=>{const n=this.saves.parseImportedJson(e);if(!n){this.ui.announce("无效的存档文件格式");return}this.importSnapshot(n);const i=this.saves.saveSlot(`导入 ${this.saves.formatDefaultName()}`,n);this.ui.syncSaveSlots(this.saves.listSlots()),this.ui.announce(`已导入并读取存档：${i.name}`)},getDefaultSaveName:()=>this.saves.formatDefaultName(),onResetSandbox:()=>{window.confirm("确认重构沙盘？将清空当前地图上的全部地形、航道、文本与标注（已保存的存档不受影响）。")&&this.resetSandbox()},onToggleTerrainMode:()=>{const e=this.mode==="TERRAIN_MARK"?"NAVIGATE":"TERRAIN_MARK";this.transitionMode(e),this.ui.announce(e==="TERRAIN_MARK"?"已进入地形标注模式":"已退出地形标注模式")},onClearTerrainSelection:()=>{this.terrain.clearSelection(),this.ui.announce("已清除地形选区")},onSelectTerrain:e=>{this.terrain.applyTerrainToSelection(e)?this.ui.announce(`已完成地形标注：${e==="controlled"?"实控区域":e}`):this.ui.announce("平原保持原状，未做修改")},onMarkZone:(e,n)=>{const i=this.zoneMarks.markZoneAt(n,e);i.length>0&&(this.refreshRouteHazards(!0),this.ui.announce(e==="disaster"?`已标记受灾区域（${i.length} 区块）`:`已标记打击区域（${i.length} 区块）`))},onUndoTerrain:e=>{this.terrain.undoTerrainAtTile(e)&&(this.routes.refreshElevations(),this.refreshRouteHazards(!0),this.ui.announce("已撤销该地形标注"))},onRequestRenameTerrainRegion:(e,n)=>{const i=this.terrain.getRegionAtTile(n);i&&i.id===e&&this.ui.openTerrainRenameDialog(i.id,i.enTitle,i.zhSubtitle)},onRenameTerrainRegion:(e,n,i)=>{this.terrain.renameRegion(e,n,i)&&this.ui.announce(`已重命名地形区：${n}`)},onTopDownToggle:()=>{const e=this.cameraCtrl.setTopDownToggle();this.ui.syncTopDownUI(e),this.ui.announce(e?"已切换至垂直俯视视角":"已切换至三维斜视视角")},onResetCamera:()=>{this.cameraCtrl.resetView(),this.ui.syncTopDownUI(!1),this.ui.announce("视角已重置")},onZoomStep:e=>{this.cameraCtrl.zoomByStep(e)},onSaveAnnotation:(e,n)=>{const i=this.engine.getTileByIndex(e);i&&(i.annotation=n,this.ui.syncTileAnnotationNode(i),this.engine.refreshMarkedEmitters(),this.ui.announce(n?`已保存悬浮标注：${n.title}`:"已删除悬浮标注"))},onSaveSurfaceText:(e,n)=>{const i=this.engine.getTileByIndex(e);i&&(i.surfaceText=n,this.surfaceText.syncTile(i),this.engine.refreshMarkedEmitters(),this.ui.announce(n?`已应用批注文本：${n.englishText}`:"已清除批注文本"))},onTileColorChange:(e,n)=>{const i=this.engine.getTileByIndex(e);this.engine.setTileColor(e,n),this.surfaceText.refreshSingleTileColor(e),i&&i.diffusionRing&&(n?(i.diffusionRing.color=n,this.diffusionRings.updateTileColor(e,n)):(i.diffusionRing=null,this.diffusionRings.removeTile(e))),this.engine.refreshMarkedEmitters()},onDiffusionPreview:(e,n)=>{this.diffusionRings.setPreview(e,n)},onDiffusionChange:(e,n)=>{const i=this.engine.getTileByIndex(e);if(i)if(i.diffusionRing=n,this.diffusionRings.clearPreview(!1),this.diffusionRings.syncTile(i),this.engine.refreshMarkedEmitters(),n){const r=n.radius==="infinity"?"无限":`${n.radius}x`;this.ui.announce(`已设置扩散环：半径 ${r}`)}else this.ui.announce("已关闭扩散环")},onSetStartPoint:e=>{this.routes.startRouteFromTile(e),this.engine.refreshMarkedEmitters(),this.transitionMode("ROUTE_DRAW"),this.ui.announce("已设为航道起始点，进入航道绘制模式")},onConfirmRouteEnd:e=>{const n=this.routes.confirmRouteEndPoint(e);n&&(this.engine.setChannelTiles(this.routes.getAllConfirmedChannelTileEntries()),this.engine.refreshMarkedEmitters(),this.ui.announce(`已确认航道终点，${n.name} 已转为浅蓝起伏航道`))},onResetTile:e=>{const n=this.engine.getTileByIndex(e);n&&(this.engine.setTileColor(e,null),n.annotation=null,n.surfaceText=null,n.diffusionRing=null,this.ui.syncTileAnnotationNode(n),this.surfaceText.removeTile(e),this.diffusionRings.removeTile(e),this.zoneMarks.removeZonesContaining(e),this.engine.refreshMarkedEmitters(),this.ui.announce("已重置该区块"))},onRouteSnapChange:e=>{this.routes.setSnapMode(e),this.ui.syncRouteDraftUI(this.routes.getActiveWaypointCount(),e),this.ui.announce(e==="hex"?"航道切换为六边形网格吸附":"航道切换为自由路径")},onRouteUndo:()=>{this.routes.undoLastWaypoint()&&this.ui.announce("已撤销上一个航道节点")},onRouteFinish:()=>{this.completeActiveRoute()},onRouteCancel:()=>{this.routes.cancelDraft(),this.engine.refreshMarkedEmitters(),this.transitionMode("NAVIGATE"),this.ui.announce("已取消航道绘制")},onRouteDelete:e=>{this.routes.deleteRoute(e),this.engine.setChannelTiles(this.routes.getAllConfirmedChannelTileEntries()),this.engine.refreshMarkedEmitters(),this.ui.announce("已删除该条航道")},onRouteClearAll:()=>{this.routes.clearAllRoutes(),this.engine.setChannelTiles([]),this.engine.refreshMarkedEmitters(),this.ui.announce("已清空所有航道")},onRouteFocus:e=>{const n=this.engine.getTileByIndex(e);n&&this.cameraCtrl.focusOn(n.x,n.z)},onRouteDetour:e=>{this.routes.computeDetourPreview(e,(i,r)=>{const o=ve(i,r),a=this.weather.getWeatherKindAtKey(o);if(a==="emp"||a==="thunderstorm")return Number.POSITIVE_INFINITY;const l=this.engine.getExistingTileByCoord(i,r);if(l){if(l.terrainKind==="controlled"||this.zoneMarks.isStrikeTile(l.index))return Number.POSITIVE_INFINITY;if(l.terrainKind==="mountain")return 18;if(this.zoneMarks.isDisasterTile(l.index))return 5}return a==="sandstorm"||a==="heavy_rain"?4:1})?(this.refreshRouteHazards(!0),this.ui.announce("已生成 A* 安全绕行虚线备用航道，点击「切换绕行」一键应用")):this.ui.announce("未找到可行的安全绕行路径")},onRouteApplyDetour:e=>{this.routes.applyDetourPreview(e)&&(this.engine.setChannelTiles(this.routes.getAllConfirmedChannelTileEntries()),this.engine.refreshMarkedEmitters(),this.refreshRouteHazards(!0),this.ui.announce("已切换至安全绕行航道"))},onRouteCancelDetour:e=>{this.routes.cancelDetourPreview(e),this.refreshRouteHazards(!0),this.ui.announce("已取消绕行预览")},onToggleWeather:()=>{this.setWeatherMode(!this.weather.isActive())},onWeatherProbChange:(e,n)=>{this.weather.setProbability(e,n),this.ui.syncWeatherUI(this.weather.isActive(),this.weather.getProbabilities()),this.refreshRouteHazards(!0)},onWeatherRegenerate:()=>{if(this.weather.regenerate(),!this.weather.isActive())this.setWeatherMode(!0);else{this.refreshRouteHazards(!0);const e=this.weather.getActiveSummary();this.ui.announce(`已重新生成天气分布（${e.zoneCount} 个气象区）`)}},onWeatherResetProbs:()=>{this.weather.resetProbabilities(),this.ui.syncWeatherUI(this.weather.isActive(),this.weather.getProbabilities()),this.refreshRouteHazards(!0),this.ui.announce("已恢复默认灾害天气概率")}}),this.ui.syncTerrainSelectionUI(0),this.ui.syncRouteDraftUI(0,this.routes.getSnapMode()),this.ui.syncSaveSlots(this.saves.listSlots()),this.ui.syncWeatherUI(!1,this.weather.getProbabilities()),window.GCATMap={appName:"G.C.A.T.map_test01",version:"1.0.0",getStats:()=>({tileCount:this.engine.tileCount,routeCount:this.routes.getRoutes().length,mode:this.mode,saveCount:this.saves.listSlots().length}),exportSnapshot:()=>this.exportSnapshot(),importSnapshot:e=>this.importSnapshot(e),listSaves:()=>this.saves.listSlots(),saveAs:e=>{const n=this.saves.saveSlot(e,this.exportSnapshot());return this.ui.syncSaveSlots(this.saves.listSlots()),n},loadSave:e=>{const n=this.saves.loadSlot(e);return n?(this.importSnapshot(n),!0):!1},setMode:e=>this.transitionMode(e),resetCamera:()=>this.cameraCtrl.resetView()},this.bindCanvasEvents(),this.bindKeyboardEvents(),this.bindResizeEvent(),this.bindDesktopLifecycle();const t=this.saves.listSlots();if(t.length>0){const e=this.saves.loadSlot(t[0].id);e&&this.importSnapshot(e)}this.animate()}exportSnapshot(){const t=[];for(const i of this.engine.getModifiedTiles())(i.baseY!==0||i.customColor!==null||i.diffusionRing!==null||i.annotation!==null||i.surfaceText!==null||i.isStartPoint||i.isEndPoint||i.terrainKind!==null||i.waveImmune)&&t.push({q:i.q,r:i.r,baseY:i.baseY,customColor:i.customColor,diffusionRing:i.diffusionRing?{...i.diffusionRing}:null,annotation:i.annotation?{...i.annotation}:null,surfaceText:i.surfaceText?{...i.surfaceText}:null,isStartPoint:i.isStartPoint,isEndPoint:i.isEndPoint,terrainKind:i.terrainKind,waveImmune:i.waveImmune});const e=this.terrain.exportState(),n=this.zoneMarks.exportState();return{version:1,appName:"G.C.A.T.map_test01",savedAt:Date.now(),tiles:t,routes:this.routes.exportRoutes(),terrainRegions:e.regions,terrainCounters:e.counters,tacticalZones:n.zones,tacticalCounters:n.counters,camera:this.cameraCtrl.getState()}}importSnapshot(t){this.transitionMode("NAVIGATE"),this.ui.clearAllAnnotationNodes(),this.surfaceText.clearAll(),this.diffusionRings.clearAll(),this.terrain.clearAll(),this.zoneMarks.clearAll(),this.routes.clearAllRoutes(),this.engine.resetAllTiles();for(const n of t.tiles){const i=this.engine.getTileByCoord(n.q,n.r);i&&(i.customColor=n.customColor,i.diffusionRing=n.diffusionRing?{...n.diffusionRing}:null,i.annotation=n.annotation?{...n.annotation}:null,i.surfaceText=n.surfaceText?{...n.surfaceText}:null,i.isStartPoint=n.isStartPoint,i.isEndPoint=n.isEndPoint,i.terrainKind=n.terrainKind,i.waveImmune=n.waveImmune,n.baseY!==0&&this.engine.snapTileElevation(i.index,n.baseY),i.annotation&&this.ui.syncTileAnnotationNode(i),i.surfaceText&&this.surfaceText.syncTile(i),i.diffusionRing&&this.diffusionRings.syncTile(i))}this.terrain.restoreState(t.terrainRegions,t.terrainCounters),this.zoneMarks.restoreState(t.tacticalZones,t.tacticalCounters),this.routes.restoreRoutes(t.routes),this.engine.setChannelTiles(this.routes.getAllConfirmedChannelTileEntries()),this.engine.refreshAllTileColors(),this.engine.refreshMarkedEmitters(),t.camera&&this.cameraCtrl.setState(t.camera);const e=this.cameraCtrl.getTarget();this.engine.updateStreaming(e.x,e.z,!0)}resetSandbox(){this.transitionMode("NAVIGATE"),this.weather.isActive()&&this.setWeatherMode(!1),this.ui.clearAllAnnotationNodes(),this.surfaceText.clearAll(),this.diffusionRings.clearAll(),this.terrain.clearAll(),this.zoneMarks.clearAll(),this.routes.clearAllRoutes(),this.engine.resetAllTiles(),this.cameraCtrl.resetView(),this.engine.updateStreaming(0,0,!0),this.refreshRouteHazards(!0),this.ui.announce("已重构空白沙盘")}setWeatherMode(t){if(this.weather.setActive(t),document.body.dataset.weather="off",this.ui.syncWeatherUI(t,this.weather.getProbabilities()),this.refreshRouteHazards(!0),t){const e=this.weather.getActiveSummary();this.ui.announce(`已开启天气模式（${e.zoneCount} 个气象区）`)}else this.ui.announce("已关闭天气模式")}refreshRouteHazards(t=!1){const e=this.routes.getRoutes(),n=this.weather.isActive()?this.weather.evaluateRouteHazards(e):new Map;if(!this.weather.isActive())this.weather.evaluateRouteHazards(e),this.routes.clearAllEmergencyEvasions();else{const o=(l,c)=>this.weather.getWeatherKindAtKey(ve(l,c))!==null,a=(l,c)=>{const u=this.engine.getExistingTileByCoord(l,c);return u?u.terrainKind==="controlled"||u.terrainKind==="mountain"||this.zoneMarks.isStrikeTile(u.index):!1};for(const l of e){if(!l.isChannelConfirmed){this.routes.clearEmergencyEvasion(l.id);continue}const c=this.engine.getTileByIndex(l.startTileIndex),u=this.engine.getTileByIndex(l.endTileIndex),d=[];if(c&&this.weather.getWeatherKindAtKey(c.key)!==null&&d.push({q:c.q,r:c.r}),u&&this.weather.getWeatherKindAtKey(u.key)!==null&&d.push({q:u.q,r:u.r}),d.length>0){this.routes.cancelDetourPreview(l.id);const h=this.routes.syncEmergencyEvasion(l.id,d,o,a),f=n.get(l.id),m=c&&this.weather.getWeatherKindAtKey(c.key)!==null?l.startTileIndex:l.endTileIndex;n.set(l.id,{routeId:l.id,severity:"blocked",label:h?"起终点受灾 · 应急规避":f?.label??"起终点受灾",weatherKind:f?.weatherKind??null,conflictTileIndex:m,etaSeconds:null,canDetour:!1})}else this.routes.clearEmergencyEvasion(l.id)}}for(const o of e){if(!o.isChannelConfirmed||o.traversedTileIndices.length===0)continue;const a=n.get(o.id);if(a&&a.canDetour)continue;let l=null,c=null;for(let u=0;u<o.traversedTileIndices.length;u++){const d=o.traversedTileIndices[u];if(this.zoneMarks.isStrikeTile(d)){l="打击区域阻断",c=d;break}const h=this.engine.getTileByIndex(d);if(h&&h.terrainKind==="controlled"){l="实控区域阻断",c=d;break}}l&&c!==null&&n.set(o.id,{routeId:o.id,severity:"blocked",label:l,weatherKind:null,conflictTileIndex:c,etaSeconds:null,canDetour:!0})}const i=new Set;for(const o of e)this.routes.hasDetourPreview(o.id)&&i.add(o.id);let r="";for(const o of e){const a=n.get(o.id),l=i.has(o.id)?"1":"0";r+=`${o.id}:${a?`${a.severity}:${a.label}:${a.conflictTileIndex}:${a.canDetour?1:0}`:""}:${l}|`}(t||r!==this.lastHazardSig)&&(this.lastHazardSig=r,this.ui.syncRouteLedger(e,n.size>0?n:void 0,i.size>0?i:void 0))}transitionMode(t){this.mode!==t&&(this.mode==="ROUTE_DRAW"&&t!=="ROUTE_DRAW"&&this.routes.isDrawing()&&this.routes.cancelDraft(),this.mode==="TERRAIN_MARK"&&t!=="TERRAIN_MARK"&&(this.terrain.endDragSelection(),this.terrain.clearSelection(),this.isTerrainDragging=!1),this.cameraCtrl.endDrag(),document.body.classList.remove("is-dragging"),this.leftDownPos=null,this.rightDownPos=null,this.isPanPending=!1,this.isRouteDragging=!1,this.ui.closeRadialMenu(),this.mode=t,this.ui.setMode(t))}completeActiveRoute(){const t=this.routes.finishRoute();this.transitionMode("NAVIGATE"),t?this.ui.announce(`已完成并保存 ${t.name}`):this.ui.announce("航道节点不足，已退出绘制模式")}bindCanvasEvents(){const t=this.engine.renderer.domElement;window.addEventListener("contextmenu",e=>{const n=e.target;n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable)||e.preventDefault()},!0),t.addEventListener("pointerdown",e=>{if(!this.ui.isOverlayOpen()){if(document.activeElement instanceof HTMLElement&&document.activeElement!==document.body&&document.activeElement.blur(),e.button===1||e.button===0&&e.altKey){e.preventDefault(),t.setPointerCapture(e.pointerId),this.cameraCtrl.beginOrbit(e.clientX,e.clientY),document.body.classList.add("is-dragging");return}if(e.button===0){if(this.mode==="NAVIGATE")this.leftDownPos={x:e.clientX,y:e.clientY,pointerId:e.pointerId},this.isPanPending=!0;else if(this.mode==="ROUTE_DRAW"){const n=performance.now(),i=n-this.lastRouteClickTime<280;if(this.lastRouteClickTime=n,i&&this.routes.getActiveWaypointCount()>=2){this.completeActiveRoute();return}t.setPointerCapture(e.pointerId),this.isRouteDragging=!0,this.addRoutePointAtPointer(e.clientX,e.clientY,!1)}else if(this.mode==="TERRAIN_MARK"){const n=this.engine.pickTileAt(e.clientX,e.clientY);n&&(t.setPointerCapture(e.pointerId),this.isTerrainDragging=!0,this.terrain.beginDragSelection(n.tile.index))}}e.button===2&&this.mode==="TERRAIN_MARK"&&(this.rightDownPos={x:e.clientX,y:e.clientY}),e.button===2&&this.mode==="ROUTE_DRAW"&&(this.routes.getActiveWaypointCount()>=2?this.completeActiveRoute():(this.routes.cancelDraft(),this.transitionMode("NAVIGATE")))}}),t.addEventListener("pointermove",e=>{if(this.isPanPending&&this.leftDownPos&&Math.hypot(e.clientX-this.leftDownPos.x,e.clientY-this.leftDownPos.y)>qc){this.isPanPending=!1,t.setPointerCapture(this.leftDownPos.pointerId),this.cameraCtrl.beginPan(this.leftDownPos.x,this.leftDownPos.y),document.body.classList.add("is-dragging"),this.cameraCtrl.movePan(e.clientX,e.clientY);return}if(this.cameraCtrl.dragging){this.cameraCtrl.movePan(e.clientX,e.clientY),this.cameraCtrl.moveOrbit(e.clientX,e.clientY);return}if(this.ui.isOverlayOpen())return;const n=this.engine.pickTileAt(e.clientX,e.clientY);if(n?(this.engine.setHoveredTile(n.tile.index,!0),this.ui.updateTelemetry(n.tile,this.currentFps)):(this.engine.setHoveredTile(-1,!1),this.ui.updateTelemetry(null,this.currentFps)),this.mode==="TERRAIN_MARK"&&this.isTerrainDragging&&n){this.terrain.extendDragSelection(n.tile.index);return}if(this.mode==="ROUTE_DRAW")if(this.isRouteDragging&&this.addRoutePointAtPointer(e.clientX,e.clientY,!0),n){const i=this.routes.getSnapMode()==="hex"?new I(n.tile.x,this.engine.getTileRestTopY(n.tile.index),n.tile.z):n.hitPoint;this.routes.updatePreview(i)}else this.routes.updatePreview(null)}),t.addEventListener("pointerup",e=>{if(this.cameraCtrl.dragging){this.cameraCtrl.endDrag(),document.body.classList.remove("is-dragging"),this.leftDownPos=null,this.isPanPending=!1,t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId);return}if(this.isRouteDragging){this.isRouteDragging=!1,t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId);return}if(this.isTerrainDragging){this.isTerrainDragging=!1,this.terrain.endDragSelection(),t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId);return}if(e.button===2&&this.mode==="TERRAIN_MARK"&&this.rightDownPos){const n=Math.hypot(e.clientX-this.rightDownPos.x,e.clientY-this.rightDownPos.y);if(this.rightDownPos=null,n<6&&!this.ui.isOverlayOpen()){const i=this.engine.pickTileAt(e.clientX,e.clientY);if(i){this.terrain.hasSelection()||this.terrain.selectSingle(i.tile.index);const r=this.routes.findUnconfirmedRouteByEndTile(i.tile.index)!==null;this.ui.openRadialMenu(i.tile,e.clientX,e.clientY,{showRouteEnd:r,showTerrainRing:!0})}}return}if(e.button===0&&this.isPanPending&&this.leftDownPos){const n=Math.hypot(e.clientX-this.leftDownPos.x,e.clientY-this.leftDownPos.y);if(this.leftDownPos=null,this.isPanPending=!1,n<=qc&&this.mode==="NAVIGATE"&&!this.ui.isOverlayOpen()){const i=this.engine.pickTileAt(e.clientX,e.clientY);if(i){const r=this.routes.findUnconfirmedRouteByEndTile(i.tile.index)!==null,o=i.tile.terrainKind!==null&&i.tile.terrainKind!=="plain",a=o?this.terrain.getRegionAtTile(i.tile.index):null,l=a&&a.tileCount>=2?a.id:null;this.ui.openRadialMenu(i.tile,e.clientX,e.clientY,{showRouteEnd:r,isMarkedTerrain:o,renameableRegionId:l})}}}}),t.addEventListener("pointerleave",()=>{this.engine.setHoveredTile(-1,!1),this.routes.updatePreview(null)}),t.addEventListener("wheel",e=>{this.ui.isOverlayOpen()||(e.preventDefault(),this.cameraCtrl.zoom(e.deltaY,e.clientX,e.clientY))},{passive:!1})}addRoutePointAtPointer(t,e,n){const i=this.engine.pickTileAt(t,e);if(i)if(this.routes.getSnapMode()==="hex")this.routes.addHexWaypoint(i.tile.index,n);else{const r=new I(i.hitPoint.x,this.engine.getTileRestTopY(i.tile.index),i.hitPoint.z);this.routes.addFreeWaypoint(r,n?.85:.25)}}bindKeyboardEvents(){window.addEventListener("keydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))return;if(!t.ctrlKey&&!t.metaKey&&!t.altKey&&!this.ui.isOverlayOpen()&&Q0.has(t.code)){if(t.code.startsWith("Arrow")&&e?.closest('[role="toolbar"]'))return;t.preventDefault(),this.pressedNavKeys.add(t.code);return}if(t.key==="Enter"&&this.ui.confirmRadialSliderIfOpen()){t.preventDefault(),this.ui.announce("已完成扩散环设置");return}if(t.code==="Space"&&this.ui.handleRadialSpaceKey()){t.preventDefault();return}if(t.key==="Escape"&&this.ui.isRadialMenuOpen()){t.preventDefault(),this.ui.closeRadialMenu();return}if(this.ui.isOverlayOpen())return;if(t.key==="Escape"&&this.mode==="ROUTE_DRAW"){t.preventDefault(),this.routes.getActiveWaypointCount()>=2?this.completeActiveRoute():(this.routes.cancelDraft(),this.transitionMode("NAVIGATE"),this.ui.announce("已退出航道绘制模式"));return}if(t.key==="Escape"&&this.mode==="TERRAIN_MARK"){t.preventDefault(),this.terrain.hasSelection()?(this.terrain.clearSelection(),this.ui.announce("已清除地形选区")):(this.transitionMode("NAVIGATE"),this.ui.announce("已退出地形标注模式"));return}if(t.key==="Enter"&&this.mode==="ROUTE_DRAW"){t.preventDefault(),this.completeActiveRoute();return}if((t.key==="Backspace"||(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="z")&&this.mode==="ROUTE_DRAW"){t.preventDefault(),this.routes.undoLastWaypoint()&&this.ui.announce("已撤销上一个航道节点");return}if(t.ctrlKey||t.metaKey||t.altKey)return;const n=t.key.toLowerCase();if(n==="r")t.preventDefault(),this.cameraCtrl.resetView(),this.ui.syncTopDownUI(!1);else if(n==="g"){t.preventDefault();const i=this.mode==="TERRAIN_MARK"?"NAVIGATE":"TERRAIN_MARK";this.transitionMode(i)}else if(n==="v"){t.preventDefault();const i=this.cameraCtrl.setTopDownToggle();this.ui.syncTopDownUI(i)}}),window.addEventListener("keyup",t=>{this.pressedNavKeys.delete(t.code)}),window.addEventListener("blur",()=>{this.pressedNavKeys.clear()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pressedNavKeys.clear()})}bindResizeEvent(){window.addEventListener("resize",()=>{this.engine.resize(window.innerWidth,window.innerHeight)})}bindDesktopLifecycle(){const t=()=>{fetch("/__ping",{method:"POST",keepalive:!0}).catch(()=>{})};t(),window.setInterval(t,2500);let e=!1;const n=()=>{e||(e=!0,navigator.sendBeacon?navigator.sendBeacon("/__closing"):fetch("/__closing",{method:"POST",keepalive:!0}).catch(()=>{}))};window.addEventListener("pagehide",n),window.addEventListener("beforeunload",n)}animate=()=>{requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastFrameTime)/1e3,.05);if(this.lastFrameTime=t,this.fpsFrames++,this.fpsAccumulator+=e,this.fpsAccumulator>=.5){this.currentFps=Math.round(this.fpsFrames/this.fpsAccumulator),this.fpsFrames=0,this.fpsAccumulator=0;const r=this.engine.getTileByIndex(this.engine.getHoveredIndex())??null;this.ui.updateTelemetry(r,this.currentFps)}if(this.ui.isOverlayOpen())this.pressedNavKeys.clear();else if(this.pressedNavKeys.size>0){const r=(this.pressedNavKeys.has("KeyD")?1:0)-(this.pressedNavKeys.has("KeyA")?1:0),o=(this.pressedNavKeys.has("KeyW")?1:0)-(this.pressedNavKeys.has("KeyS")?1:0),a=(this.pressedNavKeys.has("ArrowLeft")?1:0)-(this.pressedNavKeys.has("ArrowRight")?1:0),l=(this.pressedNavKeys.has("ArrowDown")?1:0)-(this.pressedNavKeys.has("ArrowUp")?1:0);this.cameraCtrl.applyKeyboardControl(r,o,a,l,e)}this.cameraCtrl.update(e);const n=this.cameraCtrl.getTarget();this.engine.updateStreaming(n.x,n.z),this.engine.update(e),this.routes.update(e),this.diffusionRings.update(e),this.terrain.update(e),this.zoneMarks.update(e);const i=this.weather.update(e);this.weather.isActive()&&(this.hazardEvalAccum+=e,(i||this.hazardEvalAccum>=.5)&&(this.hazardEvalAccum=0,this.refreshRouteHazards(!1))),this.surfaceText.update(e,this.engine.getHoveredIndex()),this.engine.render(),this.ui.updateAnnotations()}}new tx;

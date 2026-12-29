(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Oh="186",X0=0,Cd=1,q0=2,Cr=1,K0=2,wr=3,Yi=0,Hn=1,re=2,hs=0,Va=1,Us=2,Pd=3,Ld=4,$0=5,Da=100,Z0=101,J0=102,Q0=103,j0=104,tp=200,ep=201,np=202,ip=203,Cf=204,Pf=205,sp=206,ap=207,rp=208,op=209,lp=210,cp=211,hp=212,dp=213,up=214,Oc=0,Bc=1,Hc=2,Nr=3,Vc=4,Gc=5,Wc=6,Yc=7,Bh=0,fp=1,pp=2,Wi=0,Lf=1,kf=2,Df=3,Hh=4,If=5,Uf=6,Nf=7,Ff=300,js=301,qa=302,kl=303,Dl=304,Sl=306,Xc=1e3,cs=1001,qc=1002,on=1003,mp=1004,Zr=1005,Bn=1006,Il=1007,Zs=1008,hi=1009,zf=1010,Of=1011,Fr=1012,Vh=1013,Xi=1014,Pi=1015,ki=1016,Gh=1017,Wh=1018,zr=1020,Bf=35902,Hf=35899,Vf=1021,Gf=1022,$n=1023,ps=1026,Js=1027,Yh=1028,Xh=1029,ta=1030,qh=1031,Kh=1033,Zo=33776,Jo=33777,Qo=33778,jo=33779,Kc=35840,$c=35841,Zc=35842,Jc=35843,Qc=36196,jc=37492,th=37496,eh=37488,nh=37489,sl=37490,ih=37491,sh=37808,ah=37809,rh=37810,oh=37811,lh=37812,ch=37813,hh=37814,dh=37815,uh=37816,fh=37817,ph=37818,mh=37819,gh=37820,vh=37821,xh=36492,_h=36494,yh=36495,Mh=36283,bh=36284,al=36285,wh=36286,gp=3200,rl=0,vp=1,Ls="",yn="srgb",ol="srgb-linear",ll="linear",Ve="srgb",Ul=7680,xp=519,_p=512,yp=513,Mp=514,$h=515,bp=516,wp=517,Zh=518,Sp=519,Wf=35044,kd="300 es",Gi=2e3,Or=2001;function Ep(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){const i=cl("canvas");return i.style.display="block",i}const Dd={};function hl(...i){const t="THREE."+i.shift();console.log(t,...i)}function Yf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Yf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=Yf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ga(...i){const t=i.join(" ");t in Dd||(Dd[t]=!0,Qt(...i))}function Ap(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Rp={[Oc]:Bc,[Hc]:Wc,[Vc]:Yc,[Nr]:Gc,[Bc]:Oc,[Wc]:Hc,[Yc]:Vc,[Gc]:Nr};class ia{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Id=1234567;const Pr=Math.PI/180,Br=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Jh(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function kp(i,t=1){return t-Math.abs(Jh(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Up(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Np(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(Id=i);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(i){return i*Pr}function Bp(i){return i*Br}function Hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),d=a((t-n)/2),u=r((t-n)/2),m=a((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Qh={DEG2RAD:Pr,RAD2DEG:Br,generateUUID:ds,clamp:_e,euclideanModulo:Jh,mapLinear:Cp,inverseLerp:Pp,lerp:Lr,damp:Lp,pingpong:kp,smoothstep:Dp,smootherstep:Ip,randInt:Up,randFloat:Np,randFloatSpread:Fp,seededRandom:zp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:Hp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Gp,setQuaternionFromProperEuler:Wp,normalize:Ge,denormalize:Ci},wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;let Kt=wd;class gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=a[r+0],m=a[r+1],g=a[r+2],_=a[r+3];if(d!==_||l!==u||c!==m||h!==g){let f=l*u+c*m+h*g+d*_;f<0&&(u=-u,m=-m,g=-g,_=-_,f=-f);let p=1-o;if(f<.9995){const v=Math.acos(f),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=a[r],u=a[r+1],m=a[r+2],g=a[r+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(a/2),u=l(n/2),m=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sd=class Sd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),d=2*(a*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;let C=Sd;const Nl=new C,Ud=new gn,Ed=class Ed{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],_=s[0],f=s[3],p=s[6],v=s[1],E=s[4],y=s[7],M=s[2],w=s[5],T=s[8];return a[0]=r*_+o*v+l*M,a[3]=r*f+o*E+l*w,a[6]=r*p+o*y+l*T,a[1]=c*_+h*v+d*M,a[4]=c*f+h*E+d*w,a[7]=c*p+h*y+d*T,a[2]=u*_+m*v+g*M,a[5]=u*f+m*E+g*w,a[8]=u*p+m*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,m=c*a-r*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*r)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*a-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return Ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return Ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;let ee=Ed;const Fl=new ee,Nd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:ol,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ve&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ve&&(s.r=Wa(s.r),s.g=Wa(s.g),s.b=Wa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ga("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ga("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ol]:{primaries:t,whitePoint:n,transfer:ll,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const be=Yp();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let la;class Xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{la===void 0&&(la=cl("canvas")),la.width=t.width,la.height=t.height;const s=la.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=la}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=us(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qp=0;class jh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(zl(s[r].image)):a.push(zl(s[r]))}else a=zl(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}let Kp=0;const Ol=new C;class Vn extends ia{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,n=cs,s=cs,a=Bn,r=Zs,o=$n,l=hi,c=Vn.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ds(),this.name="",this.source=new jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Ff;Vn.DEFAULT_ANISOTROPY=1;const Td=class Td{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(m+1)/2,M=(p+1)/2,w=(h+u)/4,T=(d+_)/4,x=(g+f)/4;return E>y&&E>M?E<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(E),s=w/n,a=T/n):y>M?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=w/s,a=x/s):M<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(M),n=T/a,s=x/a),this.set(n,s,a,e),this}let v=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;let $e=Td;class $p extends ia{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new Vn(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jh(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends $p{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xf extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zp extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const wl=class wl{constructor(t,e,n,s,a,r,o,l,c,h,d,u,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,d,u,m,g,_,f)}set(t,e,n,s,a,r,o,l,c,h,d,u,m,g,_,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ca.setFromMatrixColumn(t,0).length(),a=1/ca.setFromMatrixColumn(t,1).length(),r=1/ca.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,m=r*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+m*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=m*o-g,e[6]=_+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-r*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=r*h,e[9]=_-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,m=r*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,m=r*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+m,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=r*l,m=r*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=r*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,Qp)}lookAt(t,e,n){const s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ys.crossVectors(n,ri),ys.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ys.crossVectors(n,ri)),ys.normalize(),Jr.crossVectors(ri,ys),s[0]=ys.x,s[4]=Jr.x,s[8]=ri.x,s[1]=ys.y,s[5]=Jr.y,s[9]=ri.y,s[2]=ys.z,s[6]=Jr.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],_=n[6],f=n[10],p=n[14],v=n[3],E=n[7],y=n[11],M=n[15],w=s[0],T=s[4],x=s[8],A=s[12],L=s[1],U=s[5],z=s[9],P=s[13],R=s[2],I=s[6],N=s[10],F=s[14],K=s[3],V=s[7],Q=s[11],et=s[15];return a[0]=r*w+o*L+l*R+c*K,a[4]=r*T+o*U+l*I+c*V,a[8]=r*x+o*z+l*N+c*Q,a[12]=r*A+o*P+l*F+c*et,a[1]=h*w+d*L+u*R+m*K,a[5]=h*T+d*U+u*I+m*V,a[9]=h*x+d*z+u*N+m*Q,a[13]=h*A+d*P+u*F+m*et,a[2]=g*w+_*L+f*R+p*K,a[6]=g*T+_*U+f*I+p*V,a[10]=g*x+_*z+f*N+p*Q,a[14]=g*A+_*P+f*F+p*et,a[3]=v*w+E*L+y*R+M*K,a[7]=v*T+E*U+y*I+M*V,a[11]=v*x+E*z+y*N+M*Q,a[15]=v*A+E*P+y*F+M*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15],v=l*m-c*u,E=o*m-c*d,y=o*u-l*d,M=r*m-c*h,w=r*u-l*h,T=r*d-o*h;return e*(_*v-f*E+p*y)-n*(g*v-f*M+p*w)+s*(g*E-_*M+p*T)-a*(g*y-_*w+f*T)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],v=e*o-n*r,E=e*l-s*r,y=e*c-a*r,M=n*l-s*o,w=n*c-a*o,T=s*c-a*l,x=h*_-d*g,A=h*f-u*g,L=h*p-m*g,U=d*f-u*_,z=d*p-m*_,P=u*p-m*f,R=v*P-E*z+y*U+M*L-w*A+T*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=(o*P-l*z+c*U)*I,t[1]=(s*z-n*P-a*U)*I,t[2]=(_*T-f*w+p*M)*I,t[3]=(u*w-d*T-m*M)*I,t[4]=(l*L-r*P-c*A)*I,t[5]=(e*P-s*L+a*A)*I,t[6]=(f*y-g*T-p*E)*I,t[7]=(h*T-u*y+m*E)*I,t[8]=(r*z-o*L+c*x)*I,t[9]=(n*L-e*z-a*x)*I,t[10]=(g*w-_*y+p*v)*I,t[11]=(d*y-h*w-m*v)*I,t[12]=(o*A-r*U-l*x)*I,t[13]=(e*U-n*A+s*x)*I,t[14]=(_*E-g*M-f*v)*I,t[15]=(h*M-d*E+u*v)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,m=a*h,g=a*d,_=r*h,f=r*d,p=o*d,v=l*c,E=l*h,y=l*d,M=n.x,w=n.y,T=n.z;return s[0]=(1-(_+p))*M,s[1]=(m+y)*M,s[2]=(g-E)*M,s[3]=0,s[4]=(m-y)*w,s[5]=(1-(u+p))*w,s[6]=(f+v)*w,s[7]=0,s[8]=(g+E)*T,s[9]=(f-v)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ca.set(s[0],s[1],s[2]).length();const o=ca.set(s[4],s[5],s[6]).length(),l=ca.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Ei.copy(this);const c=1/r,h=1/o,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,e.setFromRotationMatrix(Ei),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Gi,l=!1){const c=this.elements,h=2*a/(e-t),d=2*a/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let g,_;if(l)g=a/(r-a),_=r*a/(r-a);else if(o===Gi)g=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Or)g=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Gi,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s);let g,_;if(l)g=1/(r-a),_=r/(r-a);else if(o===Gi)g=-2/(r-a),_=-(r+a)/(r-a);else if(o===Or)g=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wl.prototype.isMatrix4=!0;let pe=wl;const ca=new C,Ei=new pe,Jp=new C(0,0,0),Qp=new C(1,1,1),ys=new C,Jr=new C,ri=new C,zd=new pe,Od=new gn;class Di{constructor(t=0,e=0,n=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Od.setFromEuler(this),this.setFromQuaternion(Od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class qf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jp=0;const Bd=new C,ha=new gn,Ki=new pe,Qr=new C,er=new C,tm=new C,em=new gn,Hd=new C(1,0,0),Vd=new C(0,1,0),Gd=new C(0,0,1),Wd={type:"added"},nm={type:"removed"},da={type:"childadded",child:null},Bl={type:"childremoved",child:null};class vn extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const t=new C,e=new Di,n=new gn,s=new C(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ha.setFromAxisAngle(t,e),this.quaternion.multiply(ha),this}rotateOnWorldAxis(t,e){return ha.setFromAxisAngle(t,e),this.quaternion.premultiply(ha),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(er,Qr,this.up):Ki.lookAt(Qr,er,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),ha.setFromRotationMatrix(Ki),this.quaternion.premultiply(ha.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),da.child=t,this.dispatchEvent(da),da.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),da.child=t,this.dispatchEvent(da),da.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),m=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vn.DEFAULT_UP=new C(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rn extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class Hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Jh(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Vl(r,a,t+1/3),this.g=Vl(r,a,t),this.b=Vl(r,a,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(a){a!==void 0&&parseFloat(a)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){const n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Wa(t.r),this.g=Wa(t.g),this.b=Wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return be.workingToColorSpace(Un.copy(this),t),Math.round(_e(Un.r*255,0,255))*65536+Math.round(_e(Un.g*255,0,255))*256+Math.round(_e(Un.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Un.copy(this),e);const n=Un.r,s=Un.g,a=Un.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=yn){be.workingToColorSpace(Un.copy(this),t);const e=Un.r,n=Un.g,s=Un.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(jr);const n=Lr(Ms.h,jr.h,e),s=Lr(Ms.s,jr.s,e),a=Lr(Ms.l,jr.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Yt;Yt.NAMES=Kf;class td{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new td(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $f extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ti=new C,$i=new C,Gl=new C,Zi=new C,ua=new C,fa=new C,Yd=new C,Wl=new C,Yl=new C,Xl=new C,ql=new $e,Kl=new $e,$l=new $e;class Mi{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Ti.subVectors(s,e),$i.subVectors(n,e),Gl.subVectors(t,e);const r=Ti.dot(Ti),o=Ti.dot($i),l=Ti.dot(Gl),c=$i.dot($i),h=$i.dot(Gl),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,g=(r*h-o*l)*u;return a.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zi.x),l.addScaledVector(r,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return ql.setScalar(0),Kl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ql,a.x),r.addScaledVector(Kl,a.y),r.addScaledVector($l,a.z),r}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),$i.subVectors(t,e),Ti.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ti.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Mi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ua.subVectors(s,n),fa.subVectors(a,n),Wl.subVectors(t,n);const l=ua.dot(Wl),c=fa.dot(Wl);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,s);const h=ua.dot(Yl),d=fa.dot(Yl);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ua,r);Xl.subVectors(t,a);const m=ua.dot(Xl),g=fa.dot(Xl);if(g>=0&&m<=g)return e.copy(a);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(fa,o);const f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return Yd.subVectors(a,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Yd,o);const p=1/(f+_+u);return r=_*p,o=u*p,e.copy(n).addScaledVector(ua,r).addScaledVector(fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sa{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(a,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),eo.subVectors(this.max,nr),pa.subVectors(t.a,nr),ma.subVectors(t.b,nr),ga.subVectors(t.c,nr),bs.subVectors(ma,pa),ws.subVectors(ga,ma),Fs.subVectors(pa,ga);let e=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-Fs.z,Fs.y,bs.z,0,-bs.x,ws.z,0,-ws.x,Fs.z,0,-Fs.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-Fs.y,Fs.x,0];return!Zl(e,pa,ma,ga,eo)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,pa,ma,ga,eo))?!1:(no.crossVectors(bs,ws),e=[no.x,no.y,no.z],Zl(e,pa,ma,ga,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ji=[new C,new C,new C,new C,new C,new C,new C,new C],Ai=new C,to=new sa,pa=new C,ma=new C,ga=new C,bs=new C,ws=new C,Fs=new C,nr=new C,eo=new C,no=new C,zs=new C;function Zl(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){zs.fromArray(i,a);const o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pn=new C,io=new Kt;let sm=0;class ze extends ia{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),a=Ge(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Zf extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jf extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}const am=new sa,ir=new C,Jl=new C;class aa{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Jl)),this.expandByPoint(ir.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rm=0;const pi=new pe,Ql=new vn,va=new C,oi=new sa,sr=new sa,En=new C;class Ce extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Jf:Zf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ee().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];oi.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(oi.min,sr.min),oi.expandByPoint(En),En.addVectors(oi.max,sr.max),oi.expandByPoint(En)):(oi.expandByPoint(sr.min),oi.expandByPoint(sr.max))}oi.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)En.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(En));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)En.fromBufferAttribute(o,c),l&&(va.fromBufferAttribute(t,c),En.add(va)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new C,l[x]=new C;const c=new C,h=new C,d=new C,u=new Kt,m=new Kt,g=new Kt,_=new C,f=new C;function p(x,A,L){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),u.fromBufferAttribute(a,x),m.fromBufferAttribute(a,A),g.fromBufferAttribute(a,L),h.sub(c),d.sub(c),m.sub(u),g.sub(u);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(U),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(U),o[x].add(_),o[A].add(_),o[L].add(_),l[x].add(f),l[A].add(f),l[L].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,A=v.length;x<A;++x){const L=v[x],U=L.start,z=L.count;for(let P=U,R=U+z;P<R;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const E=new C,y=new C,M=new C,w=new C;function T(x){M.fromBufferAttribute(s,x),w.copy(M);const A=o[x];E.copy(A),E.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(w,A);const U=y.dot(l[x])<0?-1:1;r.setXYZW(x,E.x,E.y,E.z,U)}for(let x=0,A=v.length;x<A;++x){const L=v[x],U=L.start,z=L.count;for(let P=U,R=U+z;P<R;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new C,a=new C,r=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,f),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new ze(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class om{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Wn=new C;class dl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),a=Ge(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const jl=new C,lm=new C,cm=new ee;class Ps{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=jl.subVectors(n,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(jl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hm=0;class gs extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Va,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Pf,this.blendEquation=Da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ps().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ed extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xa;const ar=new C,_a=new C,ya=new C,Ma=new Kt,rr=new Kt,Qf=new pe,so=new C,or=new C,ao=new C,Xd=new Kt,tc=new Kt,qd=new Kt;class jf extends vn{constructor(t=new ed){if(super(),this.isSprite=!0,this.type="Sprite",xa===void 0){xa=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new om(e,5);xa.setIndex([0,1,2,0,2,3]),xa.setAttribute("position",new dl(n,3,0,!1)),xa.setAttribute("uv",new dl(n,2,3,!1))}this.geometry=xa,this.material=t,this.center=new Kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_a.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ya.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_a.multiplyScalar(-ya.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;ro(so.set(-.5,-.5,0),ya,r,_a,s,a),ro(or.set(.5,-.5,0),ya,r,_a,s,a),ro(ao.set(.5,.5,0),ya,r,_a,s,a),Xd.set(0,0),tc.set(1,0),qd.set(1,1);let o=t.ray.intersectTriangle(so,or,ao,!1,ar);if(o===null&&(ro(or.set(-.5,.5,0),ya,r,_a,s,a),tc.set(0,1),o=t.ray.intersectTriangle(so,ao,or,!1,ar),o===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Mi.getInterpolation(ar,so,or,ao,Xd,tc,qd,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ro(i,t,e,n,s,a){Ma.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=a*Ma.x-s*Ma.y,rr.y=s*Ma.x+a*Ma.y):rr.copy(Ma),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(Qf)}const Qi=new C,ec=new C,oo=new C,lo=new C;class nd{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(ec);const a=t.distanceTo(e)*.5,r=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-r*r);let d,u,m,g;if(h>0)if(d=r*l-o,u=r*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,m=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ec).addScaledVector(oo,u),m}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);const n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,m=t.z-r.z,g=e.x-r.x,_=e.y-r.y,f=e.z-r.z,p=n.x-r.x,v=n.y-r.y,E=n.z-r.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(h);let T,x,A,L,U,z,P,R,I,N,F,K;if(y>=M&&y>=w?(A=l,z=d,I=g,K=p,l>=0?(T=c,x=h,L=u,U=m,P=_,R=f,N=v,F=E):(T=h,x=c,L=m,U=u,P=f,R=_,N=E,F=v)):M>=w?(A=c,z=u,I=_,K=v,c>=0?(T=h,x=l,L=m,U=d,P=f,R=g,N=E,F=p):(T=l,x=h,L=d,U=m,P=g,R=f,N=p,F=E)):(A=h,z=m,I=f,K=E,h>=0?(T=l,x=c,L=d,U=u,P=g,R=_,N=p,F=v):(T=c,x=l,L=u,U=d,P=_,R=g,N=v,F=p)),A===0)return null;const V=T/A,Q=x/A,et=1/A,lt=L-V*z,ht=U-Q*z,ft=P-V*I,gt=R-Q*I,Ut=N-V*K,Z=F-Q*K,D=Ut*gt-Z*ft,G=lt*Z-ht*Ut,rt=ft*ht-gt*lt;if(s){if(D<0||G<0||rt<0)return null}else if((D<0||G<0||rt<0)&&(D>0||G>0||rt>0))return null;const at=D+G+rt;if(at===0)return null;const Lt=et*(D*z+G*I+rt*K);return(at>0?Lt<0:Lt>0)?null:this.at(Lt/at,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ea extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kd=new pe,Os=new nd,co=new aa,$d=new C,ho=new C,uo=new C,fo=new C,nc=new C,po=new C,Zd=new C,mo=new C;class je extends vn{constructor(t=new Ce,e=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){po.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(nc.fromBufferAttribute(d,t),r?po.addScaledVector(nc,h):po.addScaledVector(nc.sub(e),h))}e.add(po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(a),Os.copy(t.ray).recast(t.near),!(co.containsPoint(Os.origin)===!1&&(Os.intersectSphere(co,$d)===null||Os.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Kd.copy(a).invert(),Os.copy(t.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=r[f.materialIndex],v=Math.max(f.start,m.start),E=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let y=v,M=E;y<M;y+=3){const w=o.getX(y),T=o.getX(y+1),x=o.getX(y+2);s=go(this,p,t,n,c,h,d,w,T,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const v=o.getX(f),E=o.getX(f+1),y=o.getX(f+2);s=go(this,r,t,n,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=r[f.materialIndex],v=Math.max(f.start,m.start),E=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=v,M=E;y<M;y+=3){const w=y,T=y+1,x=y+2;s=go(this,p,t,n,c,h,d,w,T,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const v=f,E=f+1,y=f+2;s=go(this,r,t,n,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function dm(i,t,e,n,s,a,r,o){let l;if(t.side===Hn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Yi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);const h=dm(i,t,e,n,ho,uo,fo,Zd);if(h){const d=new C;Mi.getBarycoord(Zd,ho,uo,fo,d),s&&(h.uv=Mi.getInterpolatedAttribute(s,o,l,c,d,new Kt)),a&&(h.uv1=Mi.getInterpolatedAttribute(a,o,l,c,d,new Kt)),r&&(h.normal=Mi.getInterpolatedAttribute(r,o,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};Mi.getNormal(ho,uo,fo,u.normal),h.face=u,h.barycoord=d}return h}class Qa extends Vn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=on,h=on,d,u){super(null,r,o,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jd extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ba=new pe,Qd=new pe,vo=[],jd=new sa,um=new pe,lr=new je,cr=new aa;class Sr extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,um)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sa),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),jd.copy(t.boundingBox).applyMatrix4(ba),this.boundingBox.union(jd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new aa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),cr.copy(t.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ba),Qd.multiplyMatrices(n,ba),lr.matrixWorld=Qd,lr.raycast(t,vo);for(let r=0,o=vo.length;r<o;r++){const l=vo[r];l.instanceId=a,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,Yh,Pi));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bs=new aa,fm=new Kt(.5,.5),xo=new C;class id{constructor(t=new Ps,e=new Ps,n=new Ps,s=new Ps,a=new Ps,r=new Ps){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],m=a[7],g=a[8],_=a[9],f=a[10],p=a[11],v=a[12],E=a[13],y=a[14],M=a[15];if(s[0].setComponents(c-r,m-h,p-g,M-v).normalize(),s[1].setComponents(c+r,m+h,p+g,M+v).normalize(),s[2].setComponents(c+o,m+d,p+_,M+E).normalize(),s[3].setComponents(c-o,m-d,p-_,M-E).normalize(),n)s[4].setComponents(l,u,f,y).normalize(),s[5].setComponents(c-l,m-u,p-f,M-y).normalize();else if(s[4].setComponents(c-l,m-u,p-f,M-y).normalize(),e===Gi)s[5].setComponents(c+l,m+u,p+f,M+y).normalize();else if(e===Or)s[5].setComponents(l,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);const e=fm.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sd extends gs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ul=new C,fl=new C,tu=new pe,hr=new nd,_o=new aa,ic=new C,eu=new C;class t0 extends vn{constructor(t=new Ce,e=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)ul.fromBufferAttribute(e,s-1),fl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ul.distanceTo(fl);t.setAttribute("lineDistance",new $t(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=a,t.ray.intersectsSphere(_o)===!1)return;tu.copy(s).invert(),hr.copy(t.ray).applyMatrix4(tu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const m=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=m,f=g-1;_<f;_+=c){const p=h.getX(_),v=h.getX(_+1),E=yo(this,t,hr,l,p,v,_);E&&e.push(E)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(m),p=yo(this,t,hr,l,_,f,g-1);p&&e.push(p)}}else{const m=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=m,f=g-1;_<f;_+=c){const p=yo(this,t,hr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=yo(this,t,hr,l,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function yo(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(ul.fromBufferAttribute(o,s),fl.fromBufferAttribute(o,a),e.distanceSqToSegment(ul,fl,ic,eu)>n)return;ic.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ic);if(!(c<t.near||c>t.far))return{distance:c,point:eu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const nu=new C,iu=new C;class pm extends t0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)nu.fromBufferAttribute(e,s),iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nu.distanceTo(iu);t.setAttribute("lineDistance",new $t(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mm extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new pe,Sh=new nd,Mo=new aa,bo=new C;class e0 extends vn{constructor(t=new Ce,e=new mm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=a,t.ray.intersectsSphere(Mo)===!1)return;su.copy(s).invert(),Sh.copy(t.ray).applyMatrix4(su);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=u,_=m;g<_;g++){const f=c.getX(g);bo.fromBufferAttribute(d,f),au(bo,f,l,s,t,e,this)}}else{const u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=u,_=m;g<_;g++)bo.fromBufferAttribute(d,g),au(bo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function au(i,t,e,n,s,a,r){const o=Sh.distanceSqToPoint(i);if(o<e){const l=new C;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class n0 extends Vn{constructor(t=[],e=js,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ad extends Vn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hr extends Vn{constructor(t,e,n=Xi,s,a,r,o=on,l=on,c,h=ps,d=1){if(h!==ps&&h!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class gm extends Hr{constructor(t,e=Xi,n=js,s,a,r=on,o=on,l,c=ps){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class i0 extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class si extends Ce{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function g(_,f,p,v,E,y,M,w,T,x,A){const L=y/T,U=M/x,z=y/2,P=M/2,R=w/2,I=T+1,N=x+1;let F=0,K=0;const V=new C;for(let Q=0;Q<N;Q++){const et=Q*U-P;for(let lt=0;lt<I;lt++){const ht=lt*L-z;V[_]=ht*v,V[f]=et*E,V[p]=R,c.push(V.x,V.y,V.z),V[_]=0,V[f]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),d.push(lt/T),d.push(1-Q/x),F+=1}}for(let Q=0;Q<x;Q++)for(let et=0;et<T;et++){const lt=u+et+I*Q,ht=u+et+I*(Q+1),ft=u+(et+1)+I*(Q+1),gt=u+(et+1)+I*Q;l.push(lt,ht,gt),l.push(ht,ft,gt),K+=6}o.addGroup(m,K,A),m+=K,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class rd extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new C,h=new Kt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ri extends Ce{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],m=[];let g=0;const _=[],f=n/2;let p=0;v(),r===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(m,2));function v(){const y=new C,M=new C;let w=0;const T=(e-t)/n;for(let x=0;x<=a;x++){const A=[],L=x/a,U=L*(e-t)+t;for(let z=0;z<=s;z++){const P=z/s,R=P*l+o,I=Math.sin(R),N=Math.cos(R);M.x=U*I,M.y=-L*n+f,M.z=U*N,d.push(M.x,M.y,M.z),y.set(I,T,N).normalize(),u.push(y.x,y.y,y.z),m.push(P,1-L),A.push(g++)}_.push(A)}for(let x=0;x<s;x++)for(let A=0;A<a;A++){const L=_[A][x],U=_[A+1][x],z=_[A+1][x+1],P=_[A][x+1];(t>0||A!==0)&&(h.push(L,U,P),w+=3),(e>0||A!==a-1)&&(h.push(U,z,P),w+=3)}c.addGroup(p,w,0),p+=w}function E(y){const M=g,w=new Kt,T=new C;let x=0;const A=y===!0?t:e,L=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,f*L,0),u.push(0,L,0),m.push(.5,.5),g++;const U=g;for(let z=0;z<=s;z++){const R=z/s*l+o,I=Math.cos(R),N=Math.sin(R);T.x=A*N,T.y=f*L,T.z=A*I,d.push(T.x,T.y,T.z),u.push(0,L,0),w.x=I*.5+.5,w.y=N*.5*L+.5,m.push(w.x,w.y),g++}for(let z=0;z<s;z++){const P=M+z,R=U+z;y===!0?h.push(R,R+1,P):h.push(R+1,R,P),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(a.slice(),3)),this.setAttribute("uv",new $t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new C,y=new C,M=new C;for(let w=0;w<e.length;w+=3)m(e[w+0],E),m(e[w+1],y),m(e[w+2],M),l(E,y,M,v)}function l(v,E,y,M){const w=M+1,T=[];for(let x=0;x<=w;x++){T[x]=[];const A=v.clone().lerp(y,x/w),L=E.clone().lerp(y,x/w),U=w-x;for(let z=0;z<=U;z++)z===0&&x===w?T[x][z]=A:T[x][z]=A.clone().lerp(L,z/U)}for(let x=0;x<w;x++)for(let A=0;A<2*(w-x)-1;A++){const L=Math.floor(A/2);A%2===0?(u(T[x][L+1]),u(T[x+1][L]),u(T[x][L])):(u(T[x][L+1]),u(T[x+1][L+1]),u(T[x+1][L]))}}function c(v){const E=new C;for(let y=0;y<a.length;y+=3)E.x=a[y+0],E.y=a[y+1],E.z=a[y+2],E.normalize().multiplyScalar(v),a[y+0]=E.x,a[y+1]=E.y,a[y+2]=E.z}function h(){const v=new C;for(let E=0;E<a.length;E+=3){v.x=a[E+0],v.y=a[E+1],v.z=a[E+2];const y=f(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;r.push(y,1-M)}g(),d()}function d(){for(let v=0;v<r.length;v+=6){const E=r[v+0],y=r[v+2],M=r[v+4],w=Math.max(E,y,M),T=Math.min(E,y,M);w>.9&&T<.1&&(E<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),M<.2&&(r[v+4]+=1))}}function u(v){a.push(v.x,v.y,v.z)}function m(v,E){const y=v*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){const v=new C,E=new C,y=new C,M=new C,w=new Kt,T=new Kt,x=new Kt;for(let A=0,L=0;A<a.length;A+=9,L+=6){v.set(a[A+0],a[A+1],a[A+2]),E.set(a[A+3],a[A+4],a[A+5]),y.set(a[A+6],a[A+7],a[A+8]),w.set(r[L+0],r[L+1]),T.set(r[L+2],r[L+3]),x.set(r[L+4],r[L+5]),M.copy(v).add(E).add(y).divideScalar(3);const U=f(M);_(w,L+0,v,U),_(T,L+2,E,U),_(x,L+4,y,U)}}function _(v,E,y,M){M<0&&v.x===1&&(r[E]=v.x-1),y.x===0&&y.z===0&&(r[E]=M/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.vertices,t.indices,t.radius,t.detail)}}class pl extends ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class ml extends ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class od extends ja{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new od(t.radius,t.detail)}}class ms extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){const v=p*u-r;for(let E=0;E<c;E++){const y=E*d-a;g.push(y,-v,0),_.push(0,0,1),f.push(E/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const E=v+c*p,y=v+c*(p+1),M=v+1+c*(p+1),w=v+1+c*p;m.push(E,y,w),m.push(y,M,w)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}class ld extends Ce{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,m=new C,g=new Kt;for(let _=0;_<=s;_++){for(let f=0;f<=n;f++){const p=a+f/n*r;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const f=_*(n+1);for(let p=0;p<n;p++){const v=p+f,E=v,y=v+n+1,M=v+n+2,w=v+1;o.push(E,y,w),o.push(y,M,w)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ld(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class gl extends Ce{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new C,u=new C,m=[],g=[],_=[],f=[];for(let p=0;p<=n;p++){const v=[],E=p/n,y=r+E*o,M=t*Math.cos(y),w=Math.sqrt(t*t-M*M);let T=0;p===0&&r===0?T=.5/e:p===n&&l===Math.PI&&(T=-.5/e);for(let x=0;x<=e;x++){const A=x/e,L=s+A*a;d.x=-w*Math.cos(L),d.y=M,d.z=w*Math.sin(L),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(A+T,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const E=h[p][v+1],y=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||r>0)&&m.push(E,y,w),(p!==n-1||l<Math.PI)&&m.push(y,M,w)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cd extends ja{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cd(t.radius,t.detail)}}function Ka(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ru(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xn(i){const t={};for(let e=0;e<i.length;e++){const n=Ka(i[e]);for(const s in n)t[s]=n[s]}return t}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function s0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const a0={clone:Ka,merge:Xn};var xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ka(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ym extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mm extends gs{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class rs extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Bh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bm extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wm extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hd extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Sm extends hd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const sc=new pe,ou=new C,lu=new C;class Em{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new id,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sc,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wo=new C,So=new gn,Ui=new C;class r0 extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,So,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wo,So,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new C,cu=new Kt,hu=new Kt;class yi extends r0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class El extends r0{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tm extends Em{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Am extends hd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Tm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Rm extends hd{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const wa=-90,Sa=1;class Cm extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yi(wa,Sa,t,e);s.layers=this.layers,this.add(s);const a=new yi(wa,Sa,t,e);a.layers=this.layers,this.add(a);const r=new yi(wa,Sa,t,e);r.layers=this.layers,this.add(r);const o=new yi(wa,Sa,t,e);o.layers=this.layers,this.add(o);const l=new yi(wa,Sa,t,e);l.layers=this.layers,this.add(l);const c=new yi(wa,Sa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pm extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ad=class Ad{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};Ad.prototype.isMatrix2=!0;let du=Ad;function uu(i,t,e,n){const s=Lm(n);switch(e){case Vf:return i*t;case Yh:return i*t/s.components*s.byteLength;case Xh:return i*t/s.components*s.byteLength;case ta:return i*t*2/s.components*s.byteLength;case qh:return i*t*2/s.components*s.byteLength;case Gf:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Kh:return i*t*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Qc:case jc:case eh:case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case th:case sl:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xh:case _h:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case hi:case zf:return{byteLength:1,components:1};case Fr:case Of:case ki:return{byteLength:2,components:1};case Gh:case Wh:return{byteLength:2,components:4};case Xi:case Vh:case Pi:return{byteLength:4,components:1};case Bf:case Hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oh}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oh);function o0(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function km(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Lg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,x1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,J1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ev=`#define PHONG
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
}`,nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,av=`#define TOON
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
}`,rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ov=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,dv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Dm,alphahash_pars_fragment:Im,alphamap_fragment:Um,alphamap_pars_fragment:Nm,alphatest_fragment:Fm,alphatest_pars_fragment:zm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:Ym,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Qm,color_pars_fragment:jm,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:ag,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:dg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:vg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:wg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:kg,lights_fragment_maps:Dg,lights_fragment_end:Ig,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Kg,morphtarget_pars_vertex:$g,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Qg,normal_pars_fragment:jg,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:v1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:M1,skinnormal_vertex:b1,specularmap_fragment:w1,specularmap_pars_fragment:S1,tonemapping_fragment:E1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:L1,worldpos_vertex:k1,background_vert:D1,background_frag:I1,backgroundCube_vert:U1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:z1,depth_vert:O1,depth_frag:B1,distance_vert:H1,distance_frag:V1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:Y1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:K1,meshlambert_vert:$1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:Q1,meshnormal_vert:j1,meshnormal_frag:tv,meshphong_vert:ev,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:av,meshtoon_frag:rv,points_vert:ov,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:dv,sprite_frag:uv},St={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Vi={basic:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Xn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Xn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Xn([St.points,St.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Xn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Xn([St.common,St.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Xn([St.sprite,St.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Xn([St.common,St.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Xn([St.lights,St.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Vi.physical={uniforms:Xn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Eo={r:0,b:0,g:0},fv=new pe,l0=new ee;l0.set(-1,0,0,0,1,0,0,0,1);function pv(i,t,e,n,s,a){const r=new Yt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function m(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){const y=v.backgroundBlurriness>0;E=t.get(E,y)}return E}function g(v){let E=!1;const y=m(v);y===null?f(r,o):y&&y.isColor&&(f(y,1),E=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,E){const y=m(E);y&&(y.isCubeTexture||y.mapping===Sl)?(c===void 0&&(c=new je(new si(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ka(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l0),c.material.toneMapped=be.getTransfer(y.colorSpace)!==Ve,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new je(new ms(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ka(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=be.getTransfer(y.colorSpace)!==Ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,E){v.getRGB(Eo,s0(i)),e.buffers.color.setClear(Eo.r,Eo.g,Eo.b,E,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,E=1){r.set(v),o=E,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(r,o)},render:g,addToRenderList:_,dispose:p}}function mv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(U,z,P,R,I){let N=!1;const F=d(U,R,P,z);a!==F&&(a=F,c(a.object)),N=m(U,R,P,I),N&&g(U,R,P,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,y(U,z,P,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,z,P,R){const I=R.wireframe===!0;let N=n[z.id];N===void 0&&(N={},n[z.id]=N);const F=U.isInstancedMesh===!0?U.id:0;let K=N[F];K===void 0&&(K={},N[F]=K);let V=K[P.id];V===void 0&&(V={},K[P.id]=V);let Q=V[I];return Q===void 0&&(Q=u(l()),V[I]=Q),Q}function u(U){const z=[],P=[],R=[];for(let I=0;I<e;I++)z[I]=0,P[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:R,object:U,attributes:{},index:null}}function m(U,z,P,R){const I=a.attributes,N=z.attributes;let F=0;const K=P.getAttributes();for(const V in K)if(K[V].location>=0){const et=I[V];let lt=N[V];if(lt===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(lt=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(lt=U.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;F++}return a.attributesNum!==F||a.index!==R}function g(U,z,P,R){const I={},N=z.attributes;let F=0;const K=P.getAttributes();for(const V in K)if(K[V].location>=0){let et=N[V];et===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(et=U.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),I[V]=lt,F++}a.attributes=I,a.attributesNum=F,a.index=R}function _(){const U=a.newAttributes;for(let z=0,P=U.length;z<P;z++)U[z]=0}function f(U){p(U,0)}function p(U,z){const P=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;P[U]=1,R[U]===0&&(i.enableVertexAttribArray(U),R[U]=1),I[U]!==z&&(i.vertexAttribDivisor(U,z),I[U]=z)}function v(){const U=a.newAttributes,z=a.enabledAttributes;for(let P=0,R=z.length;P<R;P++)z[P]!==U[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function E(U,z,P,R,I,N,F){F===!0?i.vertexAttribIPointer(U,z,P,I,N):i.vertexAttribPointer(U,z,P,R,I,N)}function y(U,z,P,R){_();const I=R.attributes,N=P.getAttributes(),F=z.defaultAttributeValues;for(const K in N){const V=N[K];if(V.location>=0){let Q=I[K];if(Q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){const et=Q.normalized,lt=Q.itemSize,ht=t.get(Q);if(ht===void 0)continue;const ft=ht.buffer,gt=ht.type,Ut=ht.bytesPerElement,Z=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===Vh;if(Q.isInterleavedBufferAttribute){const D=Q.data,G=D.stride,rt=Q.offset;if(D.isInstancedInterleavedBuffer){for(let at=0;at<V.locationSize;at++)p(V.location+at,D.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let at=0;at<V.locationSize;at++)f(V.location+at);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let at=0;at<V.locationSize;at++)E(V.location+at,lt/V.locationSize,gt,et,G*Ut,(rt+lt/V.locationSize*at)*Ut,Z)}else{if(Q.isInstancedBufferAttribute){for(let D=0;D<V.locationSize;D++)p(V.location+D,Q.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let D=0;D<V.locationSize;D++)f(V.location+D);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let D=0;D<V.locationSize;D++)E(V.location+D,lt/V.locationSize,gt,et,lt*Ut,lt/V.locationSize*D*Ut,Z)}}else if(F!==void 0){const et=F[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}v()}function M(){A();for(const U in n){const z=n[U];for(const P in z){const R=z[P];for(const I in R){const N=R[I];for(const F in N)h(N[F].object),delete N[F];delete R[I]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;const z=n[U.id];for(const P in z){const R=z[P];for(const I in R){const N=R[I];for(const F in N)h(N[F].object),delete N[F];delete R[I]}}delete n[U.id]}function T(U){for(const z in n){const P=n[z];for(const R in P){const I=P[R];if(I[U.id]===void 0)continue;const N=I[U.id];for(const F in N)h(N[F].object),delete N[F];delete I[U.id]}}}function x(U){for(const z in n){const P=n[z],R=U.isInstancedMesh===!0?U.id:0,I=P[R];if(I!==void 0){for(const N in I){const F=I[N];for(const K in F)h(F[K].object),delete F[K];delete I[N]}delete P[R],Object.keys(P).length===0&&delete n[z]}}}function A(){L(),r=!0,a!==s&&(a=s,c(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function gv(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function vv(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==$n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const x=T===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==hi&&T!==Pi&&!x&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:M,samples:w}}function xv(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Ps,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||a&&!f)a?h(null):c();else{const v=a?0:n,E=v*4;let y=p.clippingState||null;l.value=y,y=h(g,u,E,m);for(let M=0;M!==E;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const p=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,y=m;E!==_;++E,y+=4)r.copy(d[E]).applyMatrix4(v,o),r.normal.toArray(f,y),f[y+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}const za=4,_v=6,yv=20,Mv=256,dr=new El,fu=new Yt;let ac=null,rc=0,oc=0,lc=!1;const bv=new C,Hs=new C;class pu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=bv}=a;ac=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ac,rc,oc),this._renderer.xr.enabled=lc,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===qa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ac=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ki,format:$n,colorSpace:ol,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=wv(a)),this._blurMaterial=Ev(a,t,e),this._ggxMaterial=Sv(a,t,e)}return s}_compileMaterial(t){const e=new je(new Ce,t);this._renderer.compile(e,dr)}_sceneToCubeUV(t,e,n,s,a){const l=new yi(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(fu),d.toneMapping=Wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new si,new ea({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,f=_.material;let p=!1;const v=t.background;v?v.isColor&&(f.color.copy(v),t.background=null,p=!0):(f.color.copy(fu),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[E],a.y,a.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[E],a.z)):(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[E]));const M=this._cubeSize;Ea(s,y*M,E>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(_,l),d.render(t,l)}d.toneMapping=m,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===js||t.mapping===qa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ea(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,dr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,m=d*u,{_lodMax:g}=this,_=this._sizeLods[n],f=3*_*(n>g-za?n-g+za:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,Ea(a,f,p,3*_,2*_),s.setRenderTarget(a),s.render(o,dr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Ea(t,f,p,3*_,2*_),s.setRenderTarget(t),s.render(o,dr)}_blur(t,e,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,n,r),this._blurPass(a,t,n,n,r)}_blurPass(t,e,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],d=3*h*(s>this._lodMax-za?s-this._lodMax+za:0),u=4*(this._cubeSize-h);Ea(e,d,u,3*h,2*h),r.setRenderTarget(e),r.render(l,dr)}}function wv(i){const t=[],e=[];let n=i;const s=i-za+1+_v;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);const o=1/(r-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,m=3,g=new Float32Array(m*u*d),_=new Float32Array(m*u*d);for(let p=0;p<d;p++){const v=p%3*2/3-1,E=p>2?0:-1,y=[v,E,0,v+2/3,E,0,v+2/3,E+1,0,v,E,0,v+2/3,E+1,0,v,E+1,0];g.set(y,m*u*p);for(let M=0;M<u;M++){const w=h[M*2]*2-1,T=h[M*2+1]*2-1;p===0?Hs.set(1,T,w):p===1?Hs.set(-w,1,-T):p===2?Hs.set(-w,T,1):p===3?Hs.set(-1,T,-w):p===4?Hs.set(-w,-1,T):Hs.set(w,T,-1),Hs.toArray(_,(p*u+M)*m)}}const f=new Ce;f.setAttribute("position",new ze(g,m)),f.setAttribute("outputDirection",new ze(_,m)),e.push(new je(f,null)),n>za&&n--}return{lodMeshes:e,sizeLods:t}}function mu(i,t,e){const n=new bi(i,t,e);return n.texture.mapping=Sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sv(i,t,e){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ev(i,t,e){return new Ln({name:"SphericalGaussianBlur",defines:{SAMPLES:yv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function gu(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function vu(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Tl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class c0 extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new n0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),a=new Ln({name:"CubemapFromEquirect",uniforms:Ka(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:hs});a.uniforms.tEquirect.value=e;const r=new je(s,a),o=e.minFilter;return e.minFilter===Zs&&(e.minFilter=Bn),new Cm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function Tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?r(u):a(u)}function a(u){if(u&&u.isTexture){const m=u.mapping;if(m===kl||m===Dl)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new c0(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const m=u.mapping,g=m===kl||m===Dl,_=m===js||m===qa;if(g||_){let f=e.get(u);const p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new pu(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{const v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new pu(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===kl?u.mapping=js:m===Dl&&(u.mapping=qa),u}function l(u){let m=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&m++;return m===g}function c(u){const m=u.target;m.removeEventListener("dispose",c);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Av(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ga("WebGLRenderer: "+n+" extension not supported."),s}}}function Rv(i,t,e,n){const s={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const m=a.get(u);m&&(t.remove(m),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER)}function c(d){const u=[],m=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(m!==null){const v=m.array;_=m.version;for(let E=0,y=v.length;E<y;E+=3){const M=v[E+0],w=v[E+1],T=v[E+2];u.push(M,w,w,T,T,M)}}else{const v=g.array;_=g.version;for(let E=0,y=v.length/3-1;E<y;E+=3){const M=E+0,w=E+1,T=E+2;u.push(M,w,w,T,T,M)}}const f=new(g.count>=65535?Jf:Zf)(u,1);f.version=_;const p=a.get(d);p&&t.remove(p),a.set(d,f)}function h(d){const u=a.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Cv(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){i.drawElements(n,u,a,d*r),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,a,d*r,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,m);let _=0;for(let f=0;f<m;f++)_+=u[f];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Te("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,t,e){const n=new WeakMap,s=new $e;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};var m=L;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),f===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const T=new Float32Array(M*w*4*d),x=new Xf(T,M,w,d);x.type=Pi,x.needsUpdate=!0;const A=y*4;for(let U=0;U<d;U++){const z=p[U],P=v[U],R=E[U],I=M*w*4*U;for(let N=0;N<z.count;N++){const F=N*A;g===!0&&(s.fromBufferAttribute(z,N),T[I+F+0]=s.x,T[I+F+1]=s.y,T[I+F+2]=s.z,T[I+F+3]=0),_===!0&&(s.fromBufferAttribute(P,N),T[I+F+4]=s.x,T[I+F+5]=s.y,T[I+F+6]=s.z,T[I+F+7]=0),f===!0&&(s.fromBufferAttribute(R,N),T[I+F+8]=s.x,T[I+F+9]=s.y,T[I+F+10]=s.z,T[I+F+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Kt(M,w)},n.set(o,u),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function kv(i,t,e,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Dv={[Lf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Df]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[Uf]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function Iv(i,t,e,n,s,a){const r=new bi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Ce;c.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $t([0,2,0,0,2,0],2));const h=new ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new je(c,h),u=new El(-1,1,1,-1,0,1);let m=null,g=null,_=!1,f,p=null,v=[],E=!1;this.setSize=function(y,M){r.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let w=0;w<v.length;w++){const T=v[w];T.setSize&&T.setSize(y,M)}},this.setEffects=function(y){v=y,E=v.length>0&&v[0].isRenderPass===!0;const M=r.width,w=r.height;v.length>0&&o===null&&(o=new bi(M,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new bi(M,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<v.length;T++){const x=v[T];x.setSize&&x.setSize(M,w)}},this.begin=function(y,M){if(_||y.toneMapping===Wi&&v.length===0)return!1;if(p=M,M!==null){const w=M.width,T=M.height;(r.width!==w||r.height!==T)&&this.setSize(w,T)}return E===!1&&y.setRenderTarget(r),f=y.toneMapping,y.toneMapping=Wi,!0},this.hasRenderPass=function(){return E},this.end=function(y,M){y.toneMapping=f,_=!0;let w=r,T=o;for(let x=0;x<v.length;x++){const A=v[x];A.enabled!==!1&&(A.render(y,T,w,M),A.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(m!==y.outputColorSpace||g!==y.toneMapping){m=y.outputColorSpace,g=y.toneMapping,h.defines={},be.getTransfer(m)===Ve&&(h.defines.SRGB_TRANSFER="");const x=Dv[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(p),y.render(d,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const h0=new Vn,Eh=new Hr(1,1),d0=new Xf,u0=new Zp,f0=new n0,xu=[],_u=[],yu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=xu[s];if(a===void 0&&(a=new Float32Array(s),xu[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function Ov(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),wn(e,n)}}function Bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),wn(e,n)}}function Hv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),wn(e,n)}}function Vv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?Zh:$h,a=Eh):a=h0,e.setTexture2D(t||a,s)}function Jv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||u0,s)}function Qv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||f0,s)}function jv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function tx(i){switch(i){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return zv;case 35674:return Ov;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Yv;case 5125:return Xv;case 36294:return qv;case 36295:return Kv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return jv}}function ex(i,t){i.uniform1fv(this.addr,t)}function nx(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function ix(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function sx(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ox(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lx(i,t){i.uniform1iv(this.addr,t)}function cx(i,t){i.uniform2iv(this.addr,t)}function hx(i,t){i.uniform3iv(this.addr,t)}function dx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function fx(i,t){i.uniform2uiv(this.addr,t)}function px(i,t){i.uniform3uiv(this.addr,t)}function mx(i,t){i.uniform4uiv(this.addr,t)}function gx(i,t,e){const n=this.cache,s=t.length,a=Al(e,s);bn(n,a)||(i.uniform1iv(this.addr,a),wn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Eh:r=h0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function vx(i,t,e){const n=this.cache,s=t.length,a=Al(e,s);bn(n,a)||(i.uniform1iv(this.addr,a),wn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||u0,a[r])}function xx(i,t,e){const n=this.cache,s=t.length,a=Al(e,s);bn(n,a)||(i.uniform1iv(this.addr,a),wn(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||f0,a[r])}function _x(i,t,e){const n=this.cache,s=t.length,a=Al(e,s);bn(n,a)||(i.uniform1iv(this.addr,a),wn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||d0,a[r])}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return ax;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return dx;case 5125:return ux;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}class Mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tx(e.type)}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}}class wx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function Sx(i,t,e){const n=i.name,s=n.length;for(cc.lastIndex=0;;){const a=cc.exec(n),r=cc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){wu(e,c===void 0?new Mx(o,i,t):new bx(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new wx(o),wu(e,d)),e=d}}}class tl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Sx(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Su(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ex=37297;let Tx=0;function Ax(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Eu=new ee;function Rx(i){be._getMatrix(Eu,be.workingColorSpace,i);const t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case ll:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Ax(i.getShaderSource(t),o)}else return a}function Cx(i,t){const e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Px={[Lf]:"Linear",[kf]:"Reinhard",[Df]:"Cineon",[Hh]:"ACESFilmic",[Uf]:"AgX",[Nf]:"Neutral",[If]:"Custom"};function Lx(i,t){const e=Px[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const To=new C;function kx(){be.getLuminanceCoefficients(To);const i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Ix(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Er(i){return i!==""}function Au(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(Nx,zx)}const Fx=new Map;function zx(i,t){let e=fe[t];if(e===void 0){const n=Fx.get(t);if(n!==void 0)e=fe[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Th(e)}const Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Pu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Hx={[Cr]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gx={[js]:"ENVMAP_TYPE_CUBE",[qa]:"ENVMAP_TYPE_CUBE",[Sl]:"ENVMAP_TYPE_CUBE_UV"};function Wx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Gx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Yx={[qa]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qx={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Vx(e),c=Wx(e),h=Xx(e),d=Kx(e),u=$x(e),m=Dx(e),g=Ix(a),_=s.createProgram();let f,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(f=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),r=Th(r),r=Au(r,e),r=Ru(r,e),o=Th(o),o=Au(o,e),o=Ru(o,e),r=Cu(r),o=Cu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=v+f+r,y=v+p+o,M=Su(s,s.VERTEX_SHADER,E),w=Su(s,s.FRAGMENT_SHADER,y);s.attachShader(_,M),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(U){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(w)||"",I=z.trim(),N=P.trim(),F=R.trim();let K=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,w);else{const Q=Tu(s,M,"vertex"),et=Tu(s,w,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+Q+`
`+et)}else I!==""?Qt("WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(V=!1);V&&(U.diagnostics={runnable:K,programLog:I,vertexShader:{log:N,prefix:f},fragmentShader:{log:F,prefix:p}})}s.deleteShader(M),s.deleteShader(w),x=new tl(s,_),A=Ux(s,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Ex)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let Jx=0;class Qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jx(t),e.set(t,n)),n}}class jx{constructor(t){this.id=Jx++,this.code=t,this.usedTimes=0}}function t_(i){return i===ta||i===sl||i===al}function e_(i,t,e,n,s,a){const r=new qf,o=new Qx,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,A,L,U,z,P){const R=U.fog,I=z.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||N,F),V=K&&K.mapping===Sl?K.image.height:null,Q=m[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Qt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=et!==void 0?et.length:0;let ht=0;I.morphAttributes.position!==void 0&&(ht=1),I.morphAttributes.normal!==void 0&&(ht=2),I.morphAttributes.color!==void 0&&(ht=3);let ft,gt,Ut,Z;if(Q){const We=Vi[Q];ft=We.vertexShader,gt=We.fragmentShader}else{ft=x.vertexShader,gt=x.fragmentShader;const We=o.getVertexShaderStage(x),Se=o.getFragmentShaderStage(x);o.update(x,We,Se),Ut=We.id,Z=Se.id}const D=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),rt=z.isInstancedMesh===!0,at=z.isBatchedMesh===!0,Lt=!!x.map,we=!!x.matcap,le=!!K,ye=!!x.aoMap,Oe=!!x.lightMap,he=!!x.bumpMap&&x.wireframe===!1,De=!!x.normalMap,Pe=!!x.displacementMap,xn=!!x.emissiveMap,Be=!!x.metalnessMap,tn=!!x.roughnessMap,H=x.anisotropy>0,_n=x.clearcoat>0,Le=x.dispersion>0,k=x.retroreflectivity>0,b=x.iridescence>0,Y=x.sheen>0,J=x.transmission>0,j=H&&!!x.anisotropyMap,dt=_n&&!!x.clearcoatMap,vt=_n&&!!x.clearcoatNormalMap,tt=_n&&!!x.clearcoatRoughnessMap,st=b&&!!x.iridescenceMap,xt=b&&!!x.iridescenceThicknessMap,Bt=Y&&!!x.sheenColorMap,Mt=Y&&!!x.sheenRoughnessMap,_t=!!x.specularMap,zt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,jt=J&&!!x.transmissionMap,B=J&&!!x.thicknessMap,yt=!!x.gradientMap,it=!!x.alphaMap,pt=x.alphaTest>0,Et=!!x.alphaHash,ot=!!x.extensions;let Vt=Wi;x.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const Nt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:gt,defines:x.defines,customVertexShaderID:Ut,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:at,batchingColor:at&&z._colorsTexture!==null,instancing:rt,instancingColor:rt&&z.instanceColor!==null,instancingMorph:rt&&z.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:we,envMap:le,envMapMode:le&&K.mapping,envMapCubeUVHeight:V,aoMap:ye,lightMap:Oe,bumpMap:he,normalMap:De,displacementMap:Pe,emissiveMap:xn,normalMapObjectSpace:De&&x.normalMapType===vp,normalMapTangentSpace:De&&x.normalMapType===rl,packedNormalMap:De&&x.normalMapType===rl&&t_(x.normalMap.format),metalnessMap:Be,roughnessMap:tn,anisotropy:H,anisotropyMap:j,clearcoat:_n,clearcoatMap:dt,clearcoatNormalMap:vt,clearcoatRoughnessMap:tt,dispersion:Le,retroreflection:k,iridescence:b,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:Y,sheenColorMap:Bt,sheenRoughnessMap:Mt,specularMap:_t,specularColorMap:zt,specularIntensityMap:Wt,transmission:J,transmissionMap:jt,thicknessMap:B,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Va&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:pt,alphaHash:Et,combine:x.combine,mapUv:Lt&&g(x.map.channel),aoMapUv:ye&&g(x.aoMap.channel),lightMapUv:Oe&&g(x.lightMap.channel),bumpMapUv:he&&g(x.bumpMap.channel),normalMapUv:De&&g(x.normalMap.channel),displacementMapUv:Pe&&g(x.displacementMap.channel),emissiveMapUv:xn&&g(x.emissiveMap.channel),metalnessMapUv:Be&&g(x.metalnessMap.channel),roughnessMapUv:tn&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:dt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(x.sheenRoughnessMap.channel),specularMapUv:_t&&g(x.specularMap.channel),specularColorMapUv:zt&&g(x.specularColorMap.channel),specularIntensityMapUv:Wt&&g(x.specularIntensityMap.channel),transmissionMapUv:jt&&g(x.transmissionMap.channel),thicknessMapUv:B&&g(x.thicknessMap.channel),alphaMapUv:it&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||H),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!I.attributes.uv&&(Lt||it),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&De===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:G,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ht,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Ve,decodeVideoTextureEmissive:xn&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===re,flipSided:x.side===Hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function f(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)A.push(L),A.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(A,x),v(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function v(x,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.retroreflection&&r.enable(24),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function E(x){const A=m[x.type];let L;if(A){const U=Vi[A];L=a0.clone(U.uniforms)}else L=x.uniforms;return L}function y(x,A){let L=h.get(A);return L!==void 0?++L.usedTimes:(L=new Zx(i,A,x,s),c.push(L),h.set(A,L)),L}function M(x){if(--x.usedTimes===0){const A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:E,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function n_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function i_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,_,f,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=g,v.materialVariant=r(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=f,v.group=p),t++,v}function l(u,m,g,_,f,p,v){v.reversedDepth===!0&&(f=-f);const E=o(u,m,g,_,f,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,m,g,_,f,p){const v=o(u,m,g,_,f,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||i_),n.length>1&&n.sort(m||Lu),s.length>1&&s.sort(m||Lu)}function d(){for(let u=t,m=i.length;u<m;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function s_(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new ku,i.set(n,[r])):s>=a.length?(r=new ku,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function a_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Yt};break;case"SpotLight":e={position:new C,direction:new C,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function r_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let o_=0;function l_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c_(i){const t=new a_,e=r_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,a=new pe,r=new pe;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,v=0,E=0,y=0,M=0,w=0,T=0,x=0,A=0,L=0;c.sort(l_);for(let z=0,P=c.length;z<P;z++){const R=c[z],I=R.color,N=R.intensity,F=R.distance;let K=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ta?K=R.shadow.map.texture:K=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*N,d+=I.g*N,u+=I.b*N;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],N);L++}else if(R.isSunLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=K;const lt=Q.getViewportCount();for(let ht=0;ht<lt;ht++)n.sunShadowMatrix[_+ht]=Q.getMatrix(ht),n.sunShadowCascade[_+ht]=Q._cascadeData[ht];_+=lt,g++}n.sun[m]=V,m++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[f]=et,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=V,f++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(I).multiplyScalar(N),V.distance=F,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;const Q=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=Q.matrix,R.castShadow){const et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=K,T++}v++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(I).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=V,E++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=R.shadow.matrix,w++}n.point[p]=V,p++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[y]=V,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const U=n.hash;(U.sunLength!==m||U.directionalLength!==f||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==E||U.hemiLength!==y||U.numSunShadows!==g||U.numDirectionalShadows!==M||U.numPointShadows!==w||U.numSpotShadows!==T||U.numSpotMaps!==x||U.numLightProbes!==L)&&(n.sun.length=m,n.directional.length=f,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,U.sunLength=m,U.directionalLength=f,U.pointLength=p,U.spotLength=v,U.rectAreaLength=E,U.hemiLength=y,U.numSunShadows=g,U.numDirectionalShadows=M,U.numPointShadows=w,U.numSpotShadows=T,U.numSpotMaps=x,U.numLightProbes=L,n.version=o_++)}function l(c,h){let d=0,u=0,m=0,g=0,_=0,f=0;const p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const y=c[v];if(y.isSunLight){const M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(y.isSpotLight){const M=n.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),r.identity(),a.copy(y.matrixWorld),a.premultiply(p),r.extractRotation(a),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const M=n.point[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){const M=n.hemi[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function Du(i){const t=new c_(i),e=[],n=[],s=[];function a(u){d.camera=u,e.length=0,n.length=0,s.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function h_(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Du(i),t.set(s,[o])):a>=r.length?(o=new Du(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],p_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Iu=new pe,ur=new C,hc=new C;function m_(i,t,e){let n=new id;const s=new Kt,a=new Kt,r=new $e,o=new bm,l=new wm,c={},h=e.maxTextureSize,d={[Yi]:Hn,[Hn]:Yi,[re]:re},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:d_,fragmentShader:u_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let p=this.type;this.render=function(w,T,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===K0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);const A=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(hs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const P=p!==this.type;P&&T.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=w.length;R<I;R++){const N=w[R],F=N.shadow;if(F===void 0){Qt("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();s.multiply(K),a.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/K.x),s.x=a.x*K.x,F.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/K.y),s.y=a.y*K.y,F.mapSize.y=a.y));const V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===wr){if(N.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bi(s.x,s.y,{format:ta,type:ki,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Hr(s.x,s.y,Pi),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=ps,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on}else N.isPointLight?(F.map=new c0(s.x),F.map.depthTexture=new gm(s.x,Xi)):(F.map=new bi(s.x,s.y),F.map.depthTexture=new Hr(s.x,s.y,Xi)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=ps,this.type===Cr?(F.map.depthTexture.compareFunction=V?Zh:$h,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const Q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,x);for(let et=0;et<Q;et++){const lt=F.getCamera(et);if(N.isPointLight){const ht=F.camera,ft=F.matrix,gt=N.distance||ht.far;gt!==ht.far&&(ht.far=gt,ht.updateProjectionMatrix()),ur.setFromMatrixPosition(N.matrixWorld),ht.position.copy(ur),hc.copy(ht.position),hc.add(f_[et]),ht.up.copy(p_[et]),ht.lookAt(hc),ht.updateMatrixWorld(),ft.makeTranslation(-ur.x,-ur.y,-ur.z),Iu.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Iu,ht.coordinateSystem,ht.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,et),i.clear();else{et===0&&(i.setRenderTarget(F.map),i.clear());const ht=F.getViewport(et);r.set(a.x*ht.x,a.y*ht.y,a.x*ht.z,a.y*ht.w),z.viewport(r)}n=F.getFrustum(et),y(T,x,lt,N,this.type)}F.isPointLightShadow!==!0&&this.type===wr&&v(F,x),F.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(A,L,U)};function v(w,T){const x=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(s.x,s.y,{format:ta,type:ki}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,x,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,x,m,_,null)}function E(w,T,x,A){let L=null;const U=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)L=U;else if(L=x.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const z=L.uuid,P=T.uuid;let R=c[z];R===void 0&&(R={},c[z]=R);let I=R[P];I===void 0&&(I=L.clone(),R[P]=I,T.addEventListener("dispose",M)),L=I}if(L.visible=T.visible,L.wireframe=T.wireframe,A===wr?L.side=T.shadowSide!==null?T.shadowSide:T.side:L.side=T.shadowSide!==null?T.shadowSide:d[T.side],L.alphaMap=T.alphaMap,L.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,L.map=T.map,L.clipShadows=T.clipShadows,L.clippingPlanes=T.clippingPlanes,L.clipIntersection=T.clipIntersection,L.displacementMap=T.displacementMap,L.displacementScale=T.displacementScale,L.displacementBias=T.displacementBias,L.wireframeLinewidth=T.wireframeLinewidth,L.linewidth=T.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=i.properties.get(L);z.light=x}return L}function y(w,T,x,A,L){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===wr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const P=t.update(w),R=w.material;if(Array.isArray(R)){const I=P.groups;for(let N=0,F=I.length;N<F;N++){const K=I[N],V=R[K.materialIndex];if(V&&V.visible){const Q=E(w,V,A,L);w.onBeforeShadow(i,w,T,x,P,Q,K),i.renderBufferDirect(x,null,P,Q,w,K),w.onAfterShadow(i,w,T,x,P,Q,K)}}}else if(R.visible){const I=E(w,R,A,L);w.onBeforeShadow(i,w,T,x,P,I,null),i.renderBufferDirect(x,null,P,I,w,null),w.onAfterShadow(i,w,T,x,P,I,null)}}const z=w.children;for(let P=0,R=z.length;P<R;P++)y(z[P],T,x,A,L)}function M(w){w.target.removeEventListener("dispose",M);for(const x in c){const A=c[x],L=w.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}}function g_(i,t){function e(){let B=!1;const yt=new $e;let it=null;const pt=new $e(0,0,0,0);return{setMask:function(Et){it!==Et&&!B&&(i.colorMask(Et,Et,Et,Et),it=Et)},setLocked:function(Et){B=Et},setClear:function(Et,ot,Vt,Nt,We){We===!0&&(Et*=Nt,ot*=Nt,Vt*=Nt),yt.set(Et,ot,Vt,Nt),pt.equals(yt)===!1&&(i.clearColor(Et,ot,Vt,Nt),pt.copy(yt))},reset:function(){B=!1,it=null,pt.set(-1,0,0,0)}}}function n(){let B=!1,yt=!1,it=null,pt=null,Et=null;return{setReversed:function(ot){if(yt!==ot){const Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),yt=ot;const Nt=Et;Et=null,this.setClear(Nt)}},getReversed:function(){return yt},setTest:function(ot){ot?D(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(ot){it!==ot&&!B&&(i.depthMask(ot),it=ot)},setFunc:function(ot){if(yt&&(ot=Rp[ot]),pt!==ot){switch(ot){case Oc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ot}},setLocked:function(ot){B=ot},setClear:function(ot){Et!==ot&&(Et=ot,yt&&(ot=1-ot),i.clearDepth(ot))},reset:function(){B=!1,it=null,pt=null,Et=null,yt=!1}}}function s(){let B=!1,yt=null,it=null,pt=null,Et=null,ot=null,Vt=null,Nt=null,We=null;return{setTest:function(Se){B||(Se?D(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Se){yt!==Se&&!B&&(i.stencilMask(Se),yt=Se)},setFunc:function(Se,ai,ui){(it!==Se||pt!==ai||Et!==ui)&&(i.stencilFunc(Se,ai,ui),it=Se,pt=ai,Et=ui)},setOp:function(Se,ai,ui){(ot!==Se||Vt!==ai||Nt!==ui)&&(i.stencilOp(Se,ai,ui),ot=Se,Vt=ai,Nt=ui)},setLocked:function(Se){B=Se},setClear:function(Se){We!==Se&&(i.clearStencil(Se),We=Se)},reset:function(){B=!1,yt=null,it=null,pt=null,Et=null,ot=null,Vt=null,Nt=null,We=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u={},m=new WeakMap,g=[],_=null,f=!1,p=null,v=null,E=null,y=null,M=null,w=null,T=null,x=new Yt(0,0,0),A=0,L=!1,U=null,z=null,P=null,R=null,I=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=K>=2);let Q=null,et={};const lt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),ft=new $e().fromArray(lt),gt=new $e().fromArray(ht);function Ut(B,yt,it,pt){const Et=new Uint8Array(4),ot=i.createTexture();i.bindTexture(B,ot),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<it;Vt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(yt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ot}const Z={};Z[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),D(i.DEPTH_TEST),r.setFunc(Nr),he(!1),De(Cd),D(i.CULL_FACE),ye(hs);function D(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function G(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function rt(B,yt){return u[B]!==yt?(i.bindFramebuffer(B,yt),u[B]=yt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function at(B,yt){let it=g,pt=!1;if(B){it=m.get(yt),it===void 0&&(it=[],m.set(yt,it));const Et=B.textures;if(it.length!==Et.length||it[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Vt=Et.length;ot<Vt;ot++)it[ot]=i.COLOR_ATTACHMENT0+ot;it.length=Et.length,pt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,pt=!0);pt&&i.drawBuffers(it)}function Lt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const we={[Da]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};we[Q0]=i.MIN,we[j0]=i.MAX;const le={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[Pf]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(B,yt,it,pt,Et,ot,Vt,Nt,We,Se){if(B===hs){f===!0&&(G(i.BLEND),f=!1);return}if(f===!1&&(D(i.BLEND),f=!0),B!==$0){if(B!==p||Se!==L){if((v!==Da||M!==Da)&&(i.blendEquation(i.FUNC_ADD),v=Da,M=Da),Se)switch(B){case Va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",B);break}else switch(B){case Va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pd:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ld:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",B);break}E=null,y=null,w=null,T=null,x.set(0,0,0),A=0,p=B,L=Se}return}Et=Et||yt,ot=ot||it,Vt=Vt||pt,(yt!==v||Et!==M)&&(i.blendEquationSeparate(we[yt],we[Et]),v=yt,M=Et),(it!==E||pt!==y||ot!==w||Vt!==T)&&(i.blendFuncSeparate(le[it],le[pt],le[ot],le[Vt]),E=it,y=pt,w=ot,T=Vt),(Nt.equals(x)===!1||We!==A)&&(i.blendColor(Nt.r,Nt.g,Nt.b,We),x.copy(Nt),A=We),p=B,L=!1}function Oe(B,yt){B.side===re?G(i.CULL_FACE):D(i.CULL_FACE);let it=B.side===Hn;yt&&(it=!it),he(it),B.blending===Va&&B.transparent===!1?ye(hs):ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const pt=B.stencilWrite;o.setTest(pt),pt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function De(B){B!==X0?(D(i.CULL_FACE),B!==z&&(B===Cd?i.cullFace(i.BACK):B===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),z=B}function Pe(B){B!==P&&(F&&i.lineWidth(B),P=B)}function xn(B,yt,it){B?(D(i.POLYGON_OFFSET_FILL),(R!==yt||I!==it)&&(R=yt,I=it,r.getReversed()&&(yt=-yt),i.polygonOffset(yt,it))):G(i.POLYGON_OFFSET_FILL)}function Be(B){B?D(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function tn(B){B===void 0&&(B=i.TEXTURE0+N-1),Q!==B&&(i.activeTexture(B),Q=B)}function H(B,yt,it){it===void 0&&(Q===null?it=i.TEXTURE0+N-1:it=Q);let pt=et[it];pt===void 0&&(pt={type:void 0,texture:void 0},et[it]=pt),(pt.type!==B||pt.texture!==yt)&&(Q!==it&&(i.activeTexture(it),Q=it),i.bindTexture(B,yt||Z[B]),pt.type=B,pt.texture=yt)}function _n(){const B=et[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(B){Te("WebGLState:",B)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(B){Te("WebGLState:",B)}}function b(){try{i.texSubImage2D(...arguments)}catch(B){Te("WebGLState:",B)}}function Y(){try{i.texSubImage3D(...arguments)}catch(B){Te("WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Te("WebGLState:",B)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Te("WebGLState:",B)}}function dt(){try{i.texStorage2D(...arguments)}catch(B){Te("WebGLState:",B)}}function vt(){try{i.texStorage3D(...arguments)}catch(B){Te("WebGLState:",B)}}function tt(){try{i.texImage2D(...arguments)}catch(B){Te("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){Te("WebGLState:",B)}}function xt(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Bt(B,yt){d[B]!==yt&&(i.pixelStorei(B,yt),d[B]=yt)}function Mt(B){ft.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ft.copy(B))}function _t(B){gt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),gt.copy(B))}function zt(B,yt){let it=c.get(yt);it===void 0&&(it=new WeakMap,c.set(yt,it));let pt=it.get(B);pt===void 0&&(pt=i.getUniformBlockIndex(yt,B.name),it.set(B,pt))}function Wt(B,yt){const pt=c.get(yt).get(B);l.get(yt)!==pt&&(i.uniformBlockBinding(yt,pt,B.__bindingPointIndex),l.set(yt,pt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,et={},u={},m=new WeakMap,g=[],_=null,f=!1,p=null,v=null,E=null,y=null,M=null,w=null,T=null,x=new Yt(0,0,0),A=0,L=!1,U=null,z=null,P=null,R=null,I=null,ft.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:D,disable:G,bindFramebuffer:rt,drawBuffers:at,useProgram:Lt,setBlending:ye,setMaterial:Oe,setFlipSided:he,setCullFace:De,setLineWidth:Pe,setPolygonOffset:xn,setScissorTest:Be,activeTexture:tn,bindTexture:H,unbindTexture:_n,compressedTexImage2D:Le,compressedTexImage3D:k,texImage2D:tt,texImage3D:st,pixelStorei:Bt,getParameter:xt,updateUBOMapping:zt,uniformBlockBinding:Wt,texStorage2D:dt,texStorage3D:vt,texSubImage2D:b,texSubImage3D:Y,compressedTexSubImage2D:J,compressedTexSubImage3D:j,scissor:Mt,viewport:_t,reset:jt}}function v_(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,d=new Set;let u;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,b){return g?new OffscreenCanvas(k,b):cl("canvas")}function f(k,b,Y){let J=1;const j=Le(k);if((j.width>Y||j.height>Y)&&(J=Y/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const dt=Math.floor(J*j.width),vt=Math.floor(J*j.height);u===void 0&&(u=_(dt,vt));const tt=b?_(dt,vt):u;return tt.width=dt,tt.height=vt,tt.getContext("2d").drawImage(k,0,0,dt,vt),Qt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+vt+")."),tt}else return"data"in k&&Qt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),k;return k}function p(k){return k.generateMipmaps}function v(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(k,b,Y,J,j,dt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let vt;J&&(vt=t.get("EXT_texture_norm16"),vt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8),Y===i.UNSIGNED_SHORT&&vt&&(tt=vt.R16_EXT),Y===i.SHORT&&vt&&(tt=vt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8),Y===i.UNSIGNED_SHORT&&vt&&(tt=vt.RG16_EXT),Y===i.SHORT&&vt&&(tt=vt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGB16_EXT),Y===i.SHORT&&vt&&(tt=vt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),b===i.RGBA){const st=dt?ll:be.getTransfer(j);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=st===Ve?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGBA16_EXT),Y===i.SHORT&&vt&&(tt=vt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(k,b){let Y;return k?b===null||b===Xi||b===zr?Y=i.DEPTH24_STENCIL8:b===Pi?Y=i.DEPTH32F_STENCIL8:b===Fr&&(Y=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===zr?Y=i.DEPTH_COMPONENT24:b===Pi?Y=i.DEPTH_COMPONENT32F:b===Fr&&(Y=i.DEPTH_COMPONENT16),Y}function w(k,b){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==on&&k.minFilter!==Bn?Math.log2(Math.max(b.width,b.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?b.mipmaps.length:1}function T(k){const b=k.target;b.removeEventListener("dispose",T),A(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function x(k){const b=k.target;b.removeEventListener("dispose",x),U(b)}function A(k){const b=n.get(k);if(b.__webglInit===void 0)return;const Y=k.source,J=m.get(Y);if(J){const j=J[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(k),Object.keys(J).length===0&&m.delete(Y)}n.remove(k)}function L(k){const b=n.get(k);i.deleteTexture(b.__webglTexture);const Y=k.source,J=m.get(Y);delete J[b.__cacheKey],r.memory.textures--}function U(k){const b=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let j=0;j<b.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[J][j]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=k.textures;for(let J=0,j=Y.length;J<j;J++){const dt=n.get(Y[J]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(Y[J])}n.remove(k)}let z=0;function P(){z=0}function R(){return z}function I(k){z=k}function N(){const k=z;return k>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,k}function F(k){const b=[];return b.push(k.wrapS),b.push(k.wrapT),b.push(k.wrapR||0),b.push(k.magFilter),b.push(k.minFilter),b.push(k.anisotropy),b.push(k.internalFormat),b.push(k.format),b.push(k.type),b.push(k.generateMipmaps),b.push(k.premultiplyAlpha),b.push(k.flipY),b.push(k.unpackAlignment),b.push(k.colorSpace),b.join()}function K(k,b){const Y=n.get(k);if(k.isVideoTexture&&H(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){const J=k.image;if(J===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,k,b);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function V(k,b){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){G(Y,k,b);return}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function Q(k,b){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){G(Y,k,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function et(k,b){const Y=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&Y.__version!==k.version){rt(Y,k,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}const lt={[Xc]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},ht={[on]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},ft={[_p]:i.NEVER,[Sp]:i.ALWAYS,[yp]:i.LESS,[$h]:i.LEQUAL,[Mp]:i.EQUAL,[Zh]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function gt(k,b){if(b.type===Pi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Bn||b.magFilter===Il||b.magFilter===Zr||b.magFilter===Zs||b.minFilter===Bn||b.minFilter===Il||b.minFilter===Zr||b.minFilter===Zs)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,lt[b.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Zr&&b.minFilter!==Zs||b.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ut(k,b){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,b.addEventListener("dispose",T));const J=b.source;let j=m.get(J);j===void 0&&(j={},m.set(J,j));const dt=F(b);if(dt!==k.__cacheKey){j[dt]===void 0&&(j[dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),j[dt].usedTimes++;const vt=j[k.__cacheKey];vt!==void 0&&(j[k.__cacheKey].usedTimes--,vt.usedTimes===0&&L(b)),k.__cacheKey=dt,k.__webglTexture=j[dt].texture}return Y}function Z(k,b,Y){return Math.floor(Math.floor(k/Y)/b)}function D(k,b,Y,J){const dt=k.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,J,b.data);else{dt.sort((Bt,Mt)=>Bt.start-Mt.start);let vt=0;for(let Bt=1;Bt<dt.length;Bt++){const Mt=dt[vt],_t=dt[Bt],zt=Mt.start+Mt.count,Wt=Z(_t.start,b.width,4),jt=Z(Mt.start,b.width,4);_t.start<=zt+1&&Wt===jt&&Z(_t.start+_t.count-1,b.width,4)===Wt?Mt.count=Math.max(Mt.count,_t.start+_t.count-Mt.start):(++vt,dt[vt]=_t)}dt.length=vt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Bt=0,Mt=dt.length;Bt<Mt;Bt++){const _t=dt[Bt],zt=Math.floor(_t.start/4),Wt=Math.ceil(_t.count/4),jt=zt%b.width,B=Math.floor(zt/b.width),yt=Wt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,jt,B,yt,it,Y,J,b.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function G(k,b,Y){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const j=Ut(k,b),dt=b.source;e.bindTexture(J,k.__webglTexture,i.TEXTURE0+Y);const vt=n.get(dt);if(dt.version!==vt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const it=be.getPrimaries(be.workingColorSpace),pt=b.colorSpace===Ls?null:be.getPrimaries(b.colorSpace),Et=b.colorSpace===Ls||it===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let st=f(b.image,!1,s.maxTextureSize);st=_n(b,st);const xt=a.convert(b.format,b.colorSpace),Bt=a.convert(b.type);let Mt=y(b.internalFormat,xt,Bt,b.normalized,b.colorSpace,b.isVideoTexture);gt(J,b);let _t;const zt=b.mipmaps,Wt=b.isVideoTexture!==!0,jt=vt.__version===void 0||j===!0,B=dt.dataReady,yt=w(b,st);if(b.isDepthTexture)Mt=M(b.format===Js,b.type),jt&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Mt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Mt,st.width,st.height,0,xt,Bt,null));else if(b.isDataTexture)if(zt.length>0){Wt&&jt&&e.texStorage2D(i.TEXTURE_2D,yt,Mt,zt[0].width,zt[0].height);for(let it=0,pt=zt.length;it<pt;it++)_t=zt[it],Wt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,_t.width,_t.height,xt,Bt,_t.data):e.texImage2D(i.TEXTURE_2D,it,Mt,_t.width,_t.height,0,xt,Bt,_t.data);b.generateMipmaps=!1}else Wt?(jt&&e.texStorage2D(i.TEXTURE_2D,yt,Mt,st.width,st.height),B&&D(b,st,xt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Mt,st.width,st.height,0,xt,Bt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Mt,zt[0].width,zt[0].height,st.depth);for(let it=0,pt=zt.length;it<pt;it++)if(_t=zt[it],b.format!==$n)if(xt!==null)if(Wt){if(B)if(b.layerUpdates.size>0){const Et=uu(_t.width,_t.height,b.format,b.type);for(const ot of b.layerUpdates){const Vt=_t.data.subarray(ot*Et/_t.data.BYTES_PER_ELEMENT,(ot+1)*Et/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,ot,_t.width,_t.height,1,xt,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,_t.width,_t.height,st.depth,xt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Mt,_t.width,_t.height,st.depth,0,_t.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,_t.width,_t.height,st.depth,xt,Bt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Mt,_t.width,_t.height,st.depth,0,xt,Bt,_t.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Wt&&jt&&e.texStorage2D(i.TEXTURE_2D,yt,Mt,zt[0].width,zt[0].height);for(let it=0,pt=zt.length;it<pt;it++)_t=zt[it],b.format!==$n?xt!==null?Wt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Mt,_t.width,_t.height,0,_t.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,_t.width,_t.height,xt,Bt,_t.data):e.texImage2D(i.TEXTURE_2D,it,Mt,_t.width,_t.height,0,xt,Bt,_t.data)}else if(b.isDataArrayTexture)if(Wt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Mt,st.width,st.height,st.depth),B)if(b.layerUpdates.size>0){const it=uu(st.width,st.height,b.format,b.type);for(const pt of b.layerUpdates){const Et=st.data.subarray(pt*it/st.data.BYTES_PER_ELEMENT,(pt+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,st.width,st.height,1,xt,Bt,Et)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Bt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,st.width,st.height,st.depth,0,xt,Bt,st.data);else if(b.isData3DTexture)Wt?(jt&&e.texStorage3D(i.TEXTURE_3D,yt,Mt,st.width,st.height,st.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Bt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,st.width,st.height,st.depth,0,xt,Bt,st.data);else if(b.isFramebufferTexture){if(jt)if(Wt)e.texStorage2D(i.TEXTURE_2D,yt,Mt,st.width,st.height);else{let it=st.width,pt=st.height;for(let Et=0;Et<yt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Mt,it,pt,0,xt,Bt,null),it>>=1,pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),st.parentNode!==it){it.appendChild(st),d.add(b),it.onpaint=pt=>{const Et=pt.changedElements;for(const ot of d)Et.includes(ot.image)&&(ot.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const Et=i.RGBA,ot=i.RGBA,Vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Et,ot,Vt,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Wt&&jt){const it=Le(zt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Mt,it.width,it.height)}for(let it=0,pt=zt.length;it<pt;it++)_t=zt[it],Wt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,xt,Bt,_t):e.texImage2D(i.TEXTURE_2D,it,Mt,xt,Bt,_t);b.generateMipmaps=!1}else if(Wt){if(jt){const it=Le(st);e.texStorage2D(i.TEXTURE_2D,yt,Mt,it.width,it.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Bt,st)}else e.texImage2D(i.TEXTURE_2D,0,Mt,xt,Bt,st);p(b)&&v(J),vt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function rt(k,b,Y){if(b.image.length!==6)return;const J=Ut(k,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Y);const dt=n.get(j);if(j.version!==dt.__version||J===!0){e.activeTexture(i.TEXTURE0+Y);const vt=be.getPrimaries(be.workingColorSpace),tt=b.colorSpace===Ls?null:be.getPrimaries(b.colorSpace),st=b.colorSpace===Ls||vt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const xt=b.isCompressedTexture||b.image[0].isCompressedTexture,Bt=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!xt&&!Bt?Mt[ot]=f(b.image[ot],!0,s.maxCubemapSize):Mt[ot]=Bt?b.image[ot].image:b.image[ot],Mt[ot]=_n(b,Mt[ot]);const _t=Mt[0],zt=a.convert(b.format,b.colorSpace),Wt=a.convert(b.type),jt=y(b.internalFormat,zt,Wt,b.normalized,b.colorSpace),B=b.isVideoTexture!==!0,yt=dt.__version===void 0||J===!0,it=j.dataReady;let pt=w(b,_t);gt(i.TEXTURE_CUBE_MAP,b);let Et;if(xt){B&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,_t.width,_t.height);for(let ot=0;ot<6;ot++){Et=Mt[ot].mipmaps;for(let Vt=0;Vt<Et.length;Vt++){const Nt=Et[Vt];b.format!==$n?zt!==null?B?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Nt.width,Nt.height,zt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,jt,Nt.width,Nt.height,0,Nt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Nt.width,Nt.height,zt,Wt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,jt,Nt.width,Nt.height,0,zt,Wt,Nt.data)}}}else{if(Et=b.mipmaps,B&&yt){Et.length>0&&pt++;const ot=Le(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,zt,Wt,Mt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,jt,Mt[ot].width,Mt[ot].height,0,zt,Wt,Mt[ot].data);for(let Vt=0;Vt<Et.length;Vt++){const We=Et[Vt].image[ot].image;B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,We.width,We.height,zt,Wt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,jt,We.width,We.height,0,zt,Wt,We.data)}}else{B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Wt,Mt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,jt,zt,Wt,Mt[ot]);for(let Vt=0;Vt<Et.length;Vt++){const Nt=Et[Vt];B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,zt,Wt,Nt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,jt,zt,Wt,Nt.image[ot])}}}p(b)&&v(i.TEXTURE_CUBE_MAP),dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function at(k,b,Y,J,j,dt){const vt=a.convert(Y.format,Y.colorSpace),tt=a.convert(Y.type),st=y(Y.internalFormat,vt,tt,Y.normalized,Y.colorSpace),xt=n.get(b),Bt=n.get(Y);if(Bt.__renderTarget=b,!xt.__hasExternalTextures){const Mt=Math.max(1,b.width>>dt),_t=Math.max(1,b.height>>dt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,st,Mt,_t,b.depth,0,vt,tt,null):e.texImage2D(j,dt,st,Mt,_t,0,vt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),tn(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,Bt.__webglTexture,0,Be(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,Bt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(k,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,k),b.depthBuffer){const J=b.depthTexture,j=J&&J.isDepthTexture?J.type:null,dt=M(b.stencilBuffer,j),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tn(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(b),dt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,k)}else{const J=b.textures;for(let j=0;j<J.length;j++){const dt=J[j],vt=a.convert(dt.format,dt.colorSpace),tt=a.convert(dt.type),st=y(dt.internalFormat,vt,tt,dt.normalized,dt.colorSpace);tn(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(b),st,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(b),st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(k,b,Y){const J=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(b.depthTexture);if(j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J){if(j.__webglInit===void 0&&(j.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),gt(i.TEXTURE_CUBE_MAP,b.depthTexture);const xt=a.convert(b.depthTexture.format),Bt=a.convert(b.depthTexture.type);let Mt;b.depthTexture.format===ps?Mt=i.DEPTH_COMPONENT24:b.depthTexture.format===Js&&(Mt=i.DEPTH24_STENCIL8);for(let _t=0;_t<6;_t++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Mt,b.width,b.height,0,xt,Bt,null)}}else K(b.depthTexture,0);const dt=j.__webglTexture,vt=Be(b),tt=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,st=b.depthTexture.format===Js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ps)tn(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,dt,0);else if(b.depthTexture.format===Js)tn(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(k){const b=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==k.depthTexture){const J=k.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=J}if(k.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let J=0;J<6;J++)we(b.__webglFramebuffer[J],k,J);else{const J=k.texture.mipmaps;J&&J.length>0?we(b.__webglFramebuffer[0],k,0):we(b.__webglFramebuffer,k,0)}else if(Y){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Lt(b.__webglDepthbuffer[J],k,!1);else{const j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}else{const J=k.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Lt(b.__webglDepthbuffer,k,!1);else{const j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(k,b,Y){const J=n.get(k);b!==void 0&&at(J.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&le(k)}function Oe(k){const b=k.texture,Y=n.get(k),J=n.get(b);k.addEventListener("dispose",x);const j=k.textures,dt=k.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,r.memory.textures++),dt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let st=0;st<b.mipmaps.length;st++)Y.__webglFramebuffer[tt][st]=i.createFramebuffer()}else Y.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let tt=0,st=j.length;tt<st;tt++){const xt=n.get(j[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&tn(k)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<j.length;tt++){const st=j[tt];Y.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);const xt=a.convert(st.format,st.colorSpace),Bt=a.convert(st.type),Mt=y(st.internalFormat,xt,Bt,st.normalized,st.colorSpace,k.isXRRenderTarget===!0),_t=Be(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Mt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),gt(i.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0)for(let st=0;st<b.mipmaps.length;st++)at(Y.__webglFramebuffer[tt][st],k,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else at(Y.__webglFramebuffer[tt],k,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(b)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let tt=0,st=j.length;tt<st;tt++){const xt=j[tt],Bt=n.get(xt);let Mt=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Mt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Bt.__webglTexture),gt(Mt,xt),at(Y.__webglFramebuffer,k,xt,i.COLOR_ATTACHMENT0+tt,Mt,0),p(xt)&&v(Mt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(tt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,J.__webglTexture),gt(tt,b),b.mipmaps&&b.mipmaps.length>0)for(let st=0;st<b.mipmaps.length;st++)at(Y.__webglFramebuffer[st],k,b,i.COLOR_ATTACHMENT0,tt,st);else at(Y.__webglFramebuffer,k,b,i.COLOR_ATTACHMENT0,tt,0);p(b)&&v(tt),e.unbindTexture()}k.depthBuffer&&le(k)}function he(k){const b=k.textures;for(let Y=0,J=b.length;Y<J;Y++){const j=b[Y];if(p(j)){const dt=E(k),vt=n.get(j).__webglTexture;e.bindTexture(dt,vt),v(dt),e.unbindTexture()}}}const De=[],Pe=[];function xn(k){if(k.samples>0){if(tn(k)===!1){const b=k.textures,Y=k.width,J=k.height;let j=i.COLOR_BUFFER_BIT;const dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(k),tt=b.length>1;if(tt)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const st=k.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);const Bt=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Y,J,0,0,Y,J,j,i.NEAREST),l===!0&&(De.length=0,Pe.length=0,De.push(i.COLOR_ATTACHMENT0+xt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(De.push(dt),Pe.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);const Bt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const b=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Be(k){return Math.min(s.maxSamples,k.samples)}function tn(k){const b=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(k){const b=r.render.frame;h.get(k)!==b&&(h.set(k,b),k.update())}function _n(k,b){const Y=k.colorSpace,J=k.format,j=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==ol&&Y!==Ls&&(be.getTransfer(Y)===Ve?(J!==$n||j!==hi)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",Y)),b}function Le(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.getTextureUnits=R,this.setTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=et,this.rebindTextures=ye,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=at,this.useMultisampledRTT=tn,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function x_(i,t){function e(n,s=Ls){let a;const r=be.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zf)return i.BYTE;if(n===Of)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===Vf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===$n)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Yh)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===ta)return i.RG;if(n===qh)return i.RG_INTEGER;if(n===Kh)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===Qo||n===jo)if(r===Ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Zo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Zo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===$c||n===Zc||n===Jc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Kc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===jc||n===th||n===eh||n===nh||n===sl||n===ih)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Qc||n===jc)return r===Ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===th)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===eh)return a.COMPRESSED_R11_EAC;if(n===nh)return a.COMPRESSED_SIGNED_R11_EAC;if(n===sl)return a.COMPRESSED_RG11_EAC;if(n===ih)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sh||n===ah||n===rh||n===oh||n===lh||n===ch||n===hh||n===dh||n===uh||n===fh||n===ph||n===mh||n===gh||n===vh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===sh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return r===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xh||n===_h||n===yh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===xh)return r===Ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===bh||n===al||n===wh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Mh)return a.COMPRESSED_RED_RGTC1_EXT;if(n===bh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class M_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new i0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:__,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends ia{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",f=new M_,p={},v=e.getContextAttributes();let E=null,y=null;const M=[],w=[],T=new Kt;let x=null,A=null;const L=new yi;L.viewport=new $e;const U=new yi;U.viewport=new $e;const z=[L,U],P=new Pm;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let D=M[Z];return D===void 0&&(D=new Hl,M[Z]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Z){let D=M[Z];return D===void 0&&(D=new Hl,M[Z]=D),D.getGripSpace()},this.getHand=function(Z){let D=M[Z];return D===void 0&&(D=new Hl,M[Z]=D),D.getHandSpace()};function N(Z){const D=w.indexOf(Z.inputSource);if(D===-1)return;const G=M[D];G!==void 0&&(G.update(Z.inputSource,Z.frame,c||r),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<M.length;Z++){const D=w[Z];D!==null&&(w[Z]=null,M[Z].disconnect(D))}R=null,I=null,f.reset();for(const Z in p)delete p[Z];if(t.setRenderTarget(E),m=null,u=null,d=null,s=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(T.width,T.height,!1),A!==null){const Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,rt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=v.stencil?Js:ps,rt=v.stencil?zr:Xi);const Lt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new bi(u.textureWidth,u.textureHeight,{format:$n,type:hi,depthTexture:new Hr(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new bi(m.framebufferWidth,m.framebufferHeight,{format:$n,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(Z){for(let D=0;D<Z.removed.length;D++){const G=Z.removed[D],rt=w.indexOf(G);rt>=0&&(w[rt]=null,M[rt].disconnect(G))}for(let D=0;D<Z.added.length;D++){const G=Z.added[D];let rt=w.indexOf(G);if(rt===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=w.length){w.push(G),rt=Lt;break}else if(w[Lt]===null){w[Lt]=G,rt=Lt;break}if(rt===-1)break}const at=M[rt];at&&at.connect(G)}}const V=new C,Q=new C;function et(Z,D,G){V.setFromMatrixPosition(D.matrixWorld),Q.setFromMatrixPosition(G.matrixWorld);const rt=V.distanceTo(Q),at=D.projectionMatrix.elements,Lt=G.projectionMatrix.elements,we=at[14]/(at[10]-1),le=at[14]/(at[10]+1),ye=(at[9]+1)/at[5],Oe=(at[9]-1)/at[5],he=(at[8]-1)/at[0],De=(Lt[8]+1)/Lt[0],Pe=we*he,xn=we*De,Be=rt/(-he+De),tn=Be*-he;if(D.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(tn),Z.translateZ(Be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),at[10]===-1)Z.projectionMatrix.copy(D.projectionMatrix),Z.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const H=we+Be,_n=le+Be,Le=Pe-tn,k=xn+(rt-tn),b=ye*le/_n*H,Y=Oe*le/_n*H;Z.projectionMatrix.makePerspective(Le,k,b,Y,H,_n),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,D){D===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(D.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let D=Z.near,G=Z.far;f.texture!==null&&(f.depthNear>0&&(D=f.depthNear),f.depthFar>0&&(G=f.depthFar)),P.near=U.near=L.near=D,P.far=U.far=L.far=G,(R!==P.near||I!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,I=P.far),P.layers.mask=Z.layers.mask|6,L.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;const rt=Z.parent,at=P.cameras;lt(P,rt);for(let Lt=0;Lt<at.length;Lt++)lt(at[Lt],rt);at.length===2?et(P,L,U):P.projectionMatrix.copy(L.projectionMatrix),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),ht(Z,P,rt)};function ht(Z,D,G){G===null?Z.matrix.copy(D.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(D.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(D.projectionMatrix),Z.projectionMatrixInverse.copy(D.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Br*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let ft=null;function gt(Z,D){if(h=D.getViewerPose(c||r),g=D,h!==null){const G=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let rt=!1;G.length!==P.cameras.length&&(P.cameras.length=0,rt=!0);for(let le=0;le<G.length;le++){const ye=G[le];let Oe=null;if(m!==null)Oe=m.getViewport(ye);else{const De=d.getViewSubImage(u,ye);Oe=De.viewport,le===0&&(t.setRenderTargetTextures(y,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(y))}let he=z[le];he===void 0&&(he=new yi,he.layers.enable(le),he.viewport=new $e,z[le]=he),he.matrix.fromArray(ye.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ye.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),le===0&&(P.matrix.copy(he.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),rt===!0&&P.cameras.push(he)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const le=d.getDepthInformation(G[0]);le&&le.isValid&&le.texture&&f.init(le,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let le=0;le<G.length;le++){const ye=G[le].camera;if(ye){let Oe=p[ye];Oe||(Oe=new i0,p[ye]=Oe);const he=d.getCameraImage(ye);Oe.sourceTexture=he}}}}for(let G=0;G<M.length;G++){const rt=w[G],at=M[G];rt!==null&&at!==void 0&&at.update(rt,D,c||r)}ft&&ft(Z,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}const Ut=new o0;Ut.setAnimationLoop(gt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}}const w_=new pe,p0=new ee;p0.set(-1,0,0,0,1,0,0,0,1);function S_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,s0(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(f,p):p.isMeshLambertMaterial?(a(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(f,p),d(f,p)):p.isMeshPhongMaterial?(a(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,y)):p.isMeshMatcapMaterial?(a(f,p),g(f,p)):p.isMeshDepthMaterial?a(f,p):p.isMeshDistanceMaterial?(a(f,p),_(f,p)):p.isMeshNormalMaterial?a(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,v,E):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Hn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Hn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const v=t.get(p),E=v.envMap,y=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(p0),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,v,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=E*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,v){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){const v=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const w=M.program;n.uniformBlockBinding(y,w)}function c(y,M){let w=s[y.id];w===void 0&&(f(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",v));const T=M.program;n.updateUBOMapping(y,T);const x=t.render.frame;a[y.id]!==x&&(u(y),a[y.id]=x)}function h(y){const M=d();y.__bindingPointIndex=M;const w=i.createBuffer(),T=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=s[y.id],w=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,A=w.length;x<A;x++){const L=w[x];if(Array.isArray(L))for(let U=0,z=L.length;U<z;U++)m(L[U],x,U,T);else m(L,x,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,w,T){if(_(y,M,w,T)===!0){const x=y.__offset,A=y.value;if(Array.isArray(A)){let L=0;for(let U=0;U<A.length;U++){const z=A[U],P=p(z);g(z,y.__data,L),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(L+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function g(y,M,w){typeof y=="number"||typeof y=="boolean"?M[0]=y:y.isMatrix3?(M[0]=y.elements[0],M[1]=y.elements[1],M[2]=y.elements[2],M[3]=0,M[4]=y.elements[3],M[5]=y.elements[4],M[6]=y.elements[5],M[7]=0,M[8]=y.elements[6],M[9]=y.elements[7],M[10]=y.elements[8],M[11]=0):ArrayBuffer.isView(y)?M.set(new y.constructor(y.buffer,y.byteOffset,M.length)):y.toArray(M,w)}function _(y,M,w,T){const x=y.value,A=M+"_"+w;if(T[A]===void 0)return typeof x=="number"||typeof x=="boolean"?T[A]=x:ArrayBuffer.isView(x)?T[A]=x.slice():T[A]=x.clone(),!0;{const L=T[A];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return T[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function f(y){const M=y.uniforms;let w=0;const T=16;for(let A=0,L=M.length;A<L;A++){const U=Array.isArray(M[A])?M[A]:[M[A]];for(let z=0,P=U.length;z<P;z++){const R=U[z],I=Array.isArray(R.value)?R.value:[R.value];for(let N=0,F=I.length;N<F;N++){const K=I[N],V=p(K),Q=w%T,et=Q%V.boundary,lt=Q+et;w+=et,lt!==0&&T-lt<V.storage&&(w+=T-lt),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=w,w+=V.storage}}}const x=w%T;return x>0&&(w+=T-x),y.__size=w,y.__cache={},this}function p(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),M}function v(y){const M=y.target;M.removeEventListener("dispose",v);const w=r.indexOf(M.__bindingPointIndex);r.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function E(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:E}}const T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function A_(){return Ni===null&&(Ni=new Qa(T_,16,16,ta,ki),Ni.name="DFG_LUT",Ni.minFilter=Bn,Ni.magFilter=Bn,Ni.wrapS=cs,Ni.wrapT=cs,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class R_{constructor(t={}){const{canvas:e=Tp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=hi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const _=m,f=new Set([Kh,qh,Xh]),p=new Set([hi,Xi,Fr,zr,Gh,Wh]),v=new Uint32Array(4),E=new Int32Array(4),y=new C;let M=null,w=null;const T=[],x=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,z=null,P=null,R=null,I=null;this._outputColorSpace=yn;let N=0,F=0,K=null,V=-1,Q=null;const et=new $e,lt=new $e;let ht=null;const ft=new Yt(0);let gt=0,Ut=e.width,Z=e.height,D=1,G=null,rt=null;const at=new $e(0,0,Ut,Z),Lt=new $e(0,0,Ut,Z);let we=!1;const le=new id;let ye=!1,Oe=!1;const he=new pe,De=new C,Pe=new $e,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function tn(){return K===null?D:1}let H=n;function _n(S,O){return e.getContext(S,O)}let Le,k,b,Y,J,j,dt,vt,tt,st,xt,Bt,Mt,_t,zt,Wt,jt,B,yt,it,pt,Et,ot;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oh}`),e.addEventListener("webglcontextlost",We,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",ai,!1),H===null){const O="webgl2";if(H=_n(O,S),H===null)throw _n(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ai,!1),Te("WebGLRenderer: "+S.message),S}function Vt(){Le=new Av(H),Le.init(),pt=new x_(H,Le),k=new vv(H,Le,t,pt),b=new g_(H,Le),k.reversedDepthBuffer&&u&&b.buffers.depth.setReversed(!0),P=H.createFramebuffer(),R=H.createFramebuffer(),I=H.createFramebuffer(),Y=new Pv(H),J=new n_,j=new v_(H,Le,b,J,k,pt,Y),dt=new Tv(L),vt=new km(H),Et=new mv(H,vt),tt=new Rv(H,vt,Y,Et),st=new kv(H,tt,vt,Et,Y),B=new Lv(H,k,j),zt=new xv(J),xt=new e_(L,dt,Le,k,Et,zt),Bt=new S_(L,J),Mt=new s_,_t=new h_(Le),jt=new pv(L,dt,b,st,g,l),Wt=new m_(L,st,k),ot=new E_(H,Y,k,b),yt=new gv(H,Le,Y),it=new Cv(H,Le,Y),Y.programs=xt.programs,L.capabilities=k,L.extensions=Le,L.properties=J,L.renderLists=Mt,L.shadowMap=Wt,L.state=b,L.info=Y}_!==hi&&(A=new Iv(_,e.width,e.height,o,s,a));const Nt=new b_(L,H);this.xr=Nt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const S=Le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(Ut,Z,!1))},this.getSize=function(S){return S.set(Ut,Z)},this.setSize=function(S,O,$=!0){if(Nt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=S,Z=O,e.width=Math.floor(S*D),e.height=Math.floor(O*D),$===!0&&(e.style.width=S+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Ut*D,Z*D).floor()},this.setDrawingBufferSize=function(S,O,$){Ut=S,Z=O,D=$,e.width=Math.floor(S*$),e.height=Math.floor(O*$),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(_===hi){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(at)},this.setViewport=function(S,O,$,q){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,O,$,q),b.viewport(et.copy(at).multiplyScalar(D).round())},this.getScissor=function(S){return S.copy(Lt)},this.setScissor=function(S,O,$,q){S.isVector4?Lt.set(S.x,S.y,S.z,S.w):Lt.set(S,O,$,q),b.scissor(lt.copy(Lt).multiplyScalar(D).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(S){b.setScissorTest(we=S)},this.setOpaqueSort=function(S){G=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,$=!0){let q=0;if(S){let X=!1;if(K!==null){const Tt=K.texture.format;X=f.has(Tt)}if(X){const Tt=K.texture.type,At=p.has(Tt),bt=jt.getClearColor(),Pt=jt.getClearAlpha(),Dt=bt.r,se=bt.g,ve=bt.b;At?(v[0]=Dt,v[1]=se,v[2]=ve,v[3]=Pt,H.clearBufferuiv(H.COLOR,0,v)):(E[0]=Dt,E[1]=se,E[2]=ve,E[3]=Pt,H.clearBufferiv(H.COLOR,0,E))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ai,!1),jt.dispose(),Mt.dispose(),_t.dispose(),J.dispose(),dt.dispose(),st.dispose(),Et.dispose(),ot.dispose(),xt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Ot),Nt.removeEventListener("sessionend",Ht),ie.stop()};function We(S){S.preventDefault(),hl("WebGLRenderer: Context Lost."),U=!0}function Se(){hl("WebGLRenderer: Context Restored."),U=!1;const S=Y.autoReset,O=Wt.enabled,$=Wt.autoUpdate,q=Wt.needsUpdate,X=Wt.type;Vt(),Y.autoReset=S,Wt.enabled=O,Wt.autoUpdate=$,Wt.needsUpdate=q,Wt.type=X}function ai(S){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ui(S){const O=S.target;O.removeEventListener("dispose",ui),nt(O)}function nt(S){mt(S),J.remove(S)}function mt(S){const O=J.get(S).programs;O!==void 0&&(O.forEach(function($){xt.releaseProgram($)}),S.isShaderMaterial&&xt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,$,q,X,Tt){O===null&&(O=xn);const At=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=en(S,O,$,q,X);b.setMaterial(q,At);let Pt=$.index,Dt=1;if(q.wireframe===!0){if(Pt=tt.getWireframeAttribute($),Pt===void 0)return;Dt=2}const se=$.drawRange,ve=$.attributes.position;let Ft=se.start*Dt,Ie=(se.start+se.count)*Dt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Dt),Ie=Math.min(Ie,(Tt.start+Tt.count)*Dt)),Pt!==null?(Ft=Math.max(Ft,0),Ie=Math.min(Ie,Pt.count)):ve!=null&&(Ft=Math.max(Ft,0),Ie=Math.min(Ie,ve.count));const fn=Ie-Ft;if(fn<0||fn===1/0)return;Et.setup(X,q,bt,$,Pt);let Ze,Xe=yt;if(Pt!==null&&(Ze=vt.get(Pt),Xe=it,Xe.setIndex(Ze)),X.isMesh)q.wireframe===!0?(b.setLineWidth(q.wireframeLinewidth*tn()),Xe.setMode(H.LINES)):Xe.setMode(H.TRIANGLES);else if(X.isLine){let Dn=q.linewidth;Dn===void 0&&(Dn=1),b.setLineWidth(Dn*tn()),X.isLineSegments?Xe.setMode(H.LINES):X.isLineLoop?Xe.setMode(H.LINE_LOOP):Xe.setMode(H.LINE_STRIP)}else X.isPoints?Xe.setMode(H.POINTS):X.isSprite&&Xe.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Dn=X._multiDrawStarts,Rt=X._multiDrawCounts,Gn=X._multiDrawCount,Ee=Pt?vt.get(Pt).bytesPerElement:1,fi=J.get(q).currentProgram.getUniforms();for(let Ii=0;Ii<Gn;Ii++)fi.setValue(H,"_gl_DrawID",Ii),Xe.render(Dn[Ii]/Ee,Rt[Ii])}else if(X.isInstancedMesh)Xe.renderInstances(Ft,fn,X.count);else if($.isInstancedBufferGeometry){const Dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Dn);Xe.renderInstances(Ft,fn,Rt)}else Xe.render(Ft,fn)};function wt(S,O,$,q){z!==null&&S.isNodeMaterial&&z.setObject(q,S),ye===!0&&zt.setState(S,$,!1),S.transparent===!0&&S.side===re&&S.forceSinglePass===!1?(S.side=Hn,S.needsUpdate=!0,de(S,O,q),S.side=Yi,S.needsUpdate=!0,de(S,O,q),S.side=re):de(S,O,q)}this.compile=function(S,O,$=null){$===null&&($=S),z!==null&&z.renderStart(S,O,$),w=_t.get($),w.init(O),x.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),S!==$&&S.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,ye=zt.init(this.clippingPlanes,Oe),ye===!0&&zt.setGlobalState(this.clippingPlanes,O),z!==null&&Wt.render(w.state.shadowsArray,$,O);const q=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let At=0;At<Tt.length;At++){const bt=Tt[At];wt(bt,$,O,X),q.add(bt)}else wt(Tt,$,O,X),q.add(Tt)}),w=x.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(S,O,$=null){const q=this.compile(S,O,$);return new Promise(X=>{function Tt(){if(q.forEach(function(At){const Pt=J.get(At).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(At)}),q.size===0){X(S);return}setTimeout(Tt,10)}Le.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ct=null;function kt(S){Ct&&Ct(S)}function Ot(){ie.stop()}function Ht(){ie.start()}const ie=new o0;ie.setAnimationLoop(kt),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(S){Ct=S,Nt.setAnimationLoop(S),S===null?ie.stop():ie.start()},Nt.addEventListener("sessionstart",Ot),Nt.addEventListener("sessionend",Ht),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(S,O);const $=Nt.enabled===!0&&Nt.isPresenting===!0,q=A!==null&&(K===null||$)&&A.begin(L,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(O),O=Nt.getCamera()),S.isScene===!0&&S.onBeforeRender(L,S,O,K),w=_t.get(S,x.length),w.init(O),w.state.textureUnits=j.getTextureUnits(),x.push(w),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),le.setFromProjectionMatrix(he,Gi,O.reversedDepth),Oe=this.localClippingEnabled,ye=zt.init(this.clippingPlanes,Oe),M=Mt.get(S,T.length),M.init(),T.push(M),Nt.enabled===!0&&Nt.isPresenting===!0){const At=L.xr.getDepthSensingMesh();At!==null&&ae(At,O,-1/0,L.sortObjects)}ae(S,O,0,L.sortObjects),M.finish(),z!==null&&z.updateLights(w.state.lightsArray),L.sortObjects===!0&&M.sort(G,rt),Be=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Be&&jt.addToRenderList(M,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ye===!0&&zt.beginShadows();const X=w.state.shadowsArray;if(Wt.render(X,S,O),ye===!0&&zt.endShadows(),(q&&A.hasRenderPass())===!1){const At=M.opaque,bt=M.transmissive;if(w.setupLights(),O.isArrayCamera){const Pt=O.cameras;if(bt.length>0)for(let Dt=0,se=Pt.length;Dt<se;Dt++){const ve=Pt[Dt];te(At,bt,S,ve)}Be&&jt.render(S);for(let Dt=0,se=Pt.length;Dt<se;Dt++){const ve=Pt[Dt];Zt(M,S,ve,ve.viewport)}}else bt.length>0&&te(At,bt,S,O),Be&&jt.render(S),Zt(M,S,O)}K!==null&&F===0&&(j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K)),q&&A.end(L),S.isScene===!0&&S.onAfterRender(L,S,O),Et.resetDefaultState(),V=-1,Q=null,x.pop(),x.length>0?(w=x[x.length-1],j.setTextureUnits(w.state.textureUnits),ye===!0&&zt.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?M=T[T.length-1]:M=null,z!==null&&z.renderEnd()};function ae(S,O,$,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLightProbeGrid)w.pushLightProbeGrid(S);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(le)){q&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);const At=st.update(S),bt=S.material;bt.visible&&M.push(S,At,bt,$,Pe.z,null,O)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(le))){const At=st.update(S),bt=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Pe.copy(At.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(bt)){const Pt=At.groups;for(let Dt=0,se=Pt.length;Dt<se;Dt++){const ve=Pt[Dt],Ft=bt[ve.materialIndex];Ft&&Ft.visible&&M.push(S,At,Ft,$,Pe.z,ve,O)}}else bt.visible&&M.push(S,At,bt,$,Pe.z,null,O)}}const Tt=S.children;for(let At=0,bt=Tt.length;At<bt;At++)ae(Tt[At],O,$,q)}function Zt(S,O,$,q){const{opaque:X,transmissive:Tt,transparent:At}=S;w.setupLightsView($),ye===!0&&zt.setGlobalState(L.clippingPlanes,$),q&&b.viewport(et.copy(q)),X.length>0&&Jt(X,O,$),Tt.length>0&&Jt(Tt,O,$),At.length>0&&Jt(At,O,$),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function te(S,O,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const Ft=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new bi(1,1,{generateMipmaps:!0,type:Ft?ki:hi,minFilter:Zs,samples:Math.max(4,k.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}const Tt=w.state.transmissionRenderTarget[q.id],At=q.viewport||et;Tt.setSize(At.z*L.transmissionResolutionScale,At.w*L.transmissionResolutionScale);const bt=L.getRenderTarget(),Pt=L.getActiveCubeFace(),Dt=L.getActiveMipmapLevel();L.setRenderTarget(Tt),L.getClearColor(ft),gt=L.getClearAlpha(),gt<1&&L.setClearColor(16777215,.5),L.clear(),Be&&jt.render($);const se=L.toneMapping;L.toneMapping=Wi;const ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),ye===!0&&zt.setGlobalState(L.clippingPlanes,q),Jt(S,$,q),j.updateMultisampleRenderTarget(Tt),j.updateRenderTargetMipmap(Tt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Ie=0,fn=O.length;Ie<fn;Ie++){const Ze=O[Ie],{object:Xe,geometry:Dn,material:Rt,group:Gn}=Ze;if(Rt.side===re&&Xe.layers.test(q.layers)){const Ee=Rt.side;Rt.side=Hn,Rt.needsUpdate=!0,Ae(Xe,$,q,Dn,Rt,Gn),Rt.side=Ee,Rt.needsUpdate=!0,Ft=!0}}Ft===!0&&(j.updateMultisampleRenderTarget(Tt),j.updateRenderTargetMipmap(Tt))}L.setRenderTarget(bt,Pt,Dt),L.setClearColor(ft,gt),ve!==void 0&&(q.viewport=ve),L.toneMapping=se}function Jt(S,O,$){const q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Tt=S.length;X<Tt;X++){const At=S[X],{object:bt,geometry:Pt,group:Dt}=At;let se=At.material;se.allowOverride===!0&&q!==null&&(se=q),bt.layers.test($.layers)&&Ae(bt,O,$,Pt,se,Dt)}}function Ae(S,O,$,q,X,Tt){z!==null&&X.isNodeMaterial&&z.setObject(S,X),S.onBeforeRender(L,O,$,q,X,Tt),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(L,O,$,q,S,Tt),X.transparent===!0&&X.side===re&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,L.renderBufferDirect($,O,q,X,S,Tt),X.side=Yi,X.needsUpdate=!0,L.renderBufferDirect($,O,q,X,S,Tt),X.side=re):L.renderBufferDirect($,O,q,X,S,Tt),S.onAfterRender(L,O,$,q,X,Tt)}function de(S,O,$){O.isScene!==!0&&(O=xn);const q=J.get(S),X=w.state.lights,Tt=w.state.shadowsArray,At=X.state.version,bt=xt.getParameters(S,X.state,Tt,O,$,w.state.lightProbeGridArray),Pt=xt.getProgramCacheKey(bt);let Dt=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const se=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=dt.get(S.envMap||q.environment,se),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",ui),Dt=new Map,q.programs=Dt);let ve=Dt.get(Pt);if(ve!==void 0){if(q.currentProgram===ve&&q.lightsStateVersion===At)return ce(S,bt),ve}else bt.uniforms=xt.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,$,bt),S.onBeforeCompile(bt,L),ve=xt.acquireProgram(bt,Pt),Dt.set(Pt,ve),q.uniforms=bt.uniforms;const Ft=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=zt.uniform),ce(S,bt),q.needsLights=Si(S),q.lightsStateVersion=At,q.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.lightProbe.value=X.state.probe,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),q.lightProbeGrid=w.state.lightProbeGridArray.length>0,q.currentProgram=ve,q.uniformsList=null,ve}function ue(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=tl.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function ce(S,O){const $=J.get(S);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function qe(S,O){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(O.matrixWorld);for(let $=0,q=S.length;$<q;$++){const X=S[$];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function en(S,O,$,q,X){O.isScene!==!0&&(O=xn),j.resetTextureUnits();const Tt=O.fog,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,bt=K===null?L.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:be.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Dt=dt.get(q.envMap||At,Pt),se=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ve=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!$.morphAttributes.position,Ie=!!$.morphAttributes.normal,fn=!!$.morphAttributes.color;let Ze=Wi;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ze=L.toneMapping);const Xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dn=Xe!==void 0?Xe.length:0,Rt=J.get(q),Gn=w.state.lights;if(ye===!0&&(Oe===!0||S!==Q)){const Ke=S===Q&&q.id===V;zt.setState(q,S,Ke)}let Ee=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Gn.state.version||Rt.outputColorSpace!==bt||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Dt||q.fog===!0&&Rt.fog!==Tt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==zt.numPlanes||Rt.numIntersection!==zt.numIntersection)||Rt.vertexAlphas!==se||Rt.vertexTangents!==ve||Rt.morphTargets!==Ft||Rt.morphNormals!==Ie||Rt.morphColors!==fn||Rt.toneMapping!==Ze||Rt.morphTargetsCount!==Dn||!!Rt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Ee=!0):(Ee=!0,Rt.__version=q.version);let fi=Rt.currentProgram;Ee===!0&&(fi=de(q,O,X),z&&q.isNodeMaterial&&z.onUpdateProgram(q,fi,Rt));let Ii=!1,vs=!1,ra=!1;const Ye=fi.getUniforms(),dn=Rt.uniforms;if(b.useProgram(fi.program)&&(Ii=!0,vs=!0,ra=!0),q.id!==V&&(V=q.id,vs=!0),Rt.needsLights){const Ke=qe(w.state.lightProbeGridArray,X);Rt.lightProbeGrid!==Ke&&(Rt.lightProbeGrid=Ke,vs=!0)}if(Ii||Q!==S){b.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ye.setValue(H,"projectionMatrix",S.projectionMatrix),Ye.setValue(H,"viewMatrix",S.matrixWorldInverse);const _s=Ye.map.cameraPosition;_s!==void 0&&_s.setValue(H,De.setFromMatrixPosition(S.matrixWorld)),k.logarithmicDepthBuffer&&Ye.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ye.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,vs=!0,ra=!0)}if(Rt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ye.setValue(H,"sunShadowMap",Gn.state.sunShadowMap,j),Gn.state.directionalShadowMap.length>0&&Ye.setValue(H,"directionalShadowMap",Gn.state.directionalShadowMap,j),Gn.state.spotShadowMap.length>0&&Ye.setValue(H,"spotShadowMap",Gn.state.spotShadowMap,j),Gn.state.pointShadowMap.length>0&&Ye.setValue(H,"pointShadowMap",Gn.state.pointShadowMap,j)),X.isSkinnedMesh){Ye.setOptional(H,X,"bindMatrix"),Ye.setOptional(H,X,"bindMatrixInverse");const Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ye.setValue(H,"boneTexture",Ke.boneTexture,j))}X.isBatchedMesh&&(Ye.setOptional(H,X,"batchingTexture"),Ye.setValue(H,"batchingTexture",X._matricesTexture,j),Ye.setOptional(H,X,"batchingIdTexture"),Ye.setValue(H,"batchingIdTexture",X._indirectTexture,j),Ye.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&Ye.setValue(H,"batchingColorTexture",X._colorsTexture,j));const xs=$.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&B.update(X,$,fi),(vs||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,Ye.setValue(H,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=A_()),vs){if(Ye.setValue(H,"toneMappingExposure",L.toneMappingExposure),Rt.needsLights&&Sn(dn,ra),Tt&&q.fog===!0&&Bt.refreshFogUniforms(dn,Tt),Bt.refreshMaterialUniforms(dn,q,D,Z,w.state.transmissionRenderTarget[S.id]),Rt.needsLights&&Rt.lightProbeGrid){const Ke=Rt.lightProbeGrid;dn.probesSH.value=Ke.texture,dn.probesMin.value.copy(Ke.boundingBox.min),dn.probesMax.value.copy(Ke.boundingBox.max),dn.probesResolution.value.copy(Ke.resolution)}tl.upload(H,ue(Rt),dn,j)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(tl.upload(H,ue(Rt),dn,j),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ye.setValue(H,"center",X.center),Ye.setValue(H,"modelViewMatrix",X.modelViewMatrix),Ye.setValue(H,"normalMatrix",X.normalMatrix),Ye.setValue(H,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){const Ke=q.uniformsGroups;for(let _s=0,oa=Ke.length;_s<oa;_s++){const Rd=Ke[_s];ot.update(Rd,fi),ot.bind(Rd,fi)}}return fi}function Sn(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Si(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,O,$){const q=J.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),J.get(S.texture).__webglTexture=O,J.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const $=J.get(S);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,$=0){K=S,N=O,F=$;let q=null,X=!1,Tt=!1;if(S){const bt=J.get(S);if(bt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(S.viewport),lt.copy(S.scissor),ht=S.scissorTest,b.viewport(et),b.scissor(lt),b.setScissorTest(ht),V=-1;return}else if(bt.__webglFramebuffer===void 0)j.setupRenderTarget(S);else if(bt.__hasExternalTextures)j.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const se=S.depthTexture;if(bt.__boundDepthTexture!==se){if(se!==null&&J.has(se)&&(S.width!==se.image.width||S.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(S)}}const Pt=S.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);const Dt=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?q=Dt[O][$]:q=Dt[O],X=!0):S.samples>0&&j.useMultisampledRTT(S)===!1?q=J.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[$]:q=Dt,et.copy(S.viewport),lt.copy(S.scissor),ht=S.scissorTest}else et.copy(at).multiplyScalar(D).floor(),lt.copy(Lt).multiplyScalar(D).floor(),ht=we;if($!==0&&(q=P),b.bindFramebuffer(H.FRAMEBUFFER,q)&&b.drawBuffers(S,q),b.viewport(et),b.scissor(lt),b.setScissorTest(ht),X){const bt=J.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,$)}else if(Tt){const bt=O;for(let Pt=0;Pt<S.textures.length;Pt++){const Dt=J.get(S.textures[Pt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pt,Dt.__webglTexture,$,bt)}}else if(S!==null&&$!==0){const bt=J.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,$)}V=-1};function kn(S){const O=J.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=k.textureFormatReadable(S.format),O.__typeReadable=k.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,$,q,X,Tt,At,bt=0){if(!(S&&S.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){b.bindFramebuffer(H.FRAMEBUFFER,Pt);try{const Dt=S.textures[bt],se=Dt.format,ve=Dt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);const Ft=kn(Dt);if(Ft.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&$>=0&&$<=S.height-X&&H.readPixels(O,$,q,X,pt.convert(se),pt.convert(ve),Tt)}finally{const Dt=K!==null?J.get(K).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,O,$,q,X,Tt,At,bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt)if(O>=0&&O<=S.width-q&&$>=0&&$<=S.height-X){b.bindFramebuffer(H.FRAMEBUFFER,Pt);const Dt=S.textures[bt],se=Dt.format,ve=Dt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);const Ft=kn(Dt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ie),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(O,$,q,X,pt.convert(se),pt.convert(ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const fn=K!==null?J.get(K).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,fn);const Ze=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ap(H,Ze,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ie),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ie),H.deleteSync(Ze),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,$=0){const q=Math.pow(2,-$),X=Math.floor(S.image.width*q),Tt=Math.floor(S.image.height*q),At=O!==null?O.x:0,bt=O!==null?O.y:0;j.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,At,bt,X,Tt),b.unbindTexture()},this.copyTextureToTexture=function(S,O,$=null,q=null,X=0,Tt=0){let At,bt,Pt,Dt,se,ve,Ft,Ie,fn;const Ze=S.isCompressedTexture?S.mipmaps[Tt]:S.image;if($!==null)At=$.max.x-$.min.x,bt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,se=$.min.y,ve=$.isBox3?$.min.z:0;else{const dn=Math.pow(2,-X);At=Math.floor(Ze.width*dn),bt=Math.floor(Ze.height*dn),S.isDataArrayTexture?Pt=Ze.depth:S.isData3DTexture?Pt=Math.floor(Ze.depth*dn):Pt=1,Dt=0,se=0,ve=0}q!==null?(Ft=q.x,Ie=q.y,fn=q.z):(Ft=0,Ie=0,fn=0);const Xe=pt.convert(O.format),Dn=pt.convert(O.type);let Rt;O.isData3DTexture?(j.setTexture3D(O,0),Rt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(j.setTexture2DArray(O,0),Rt=H.TEXTURE_2D_ARRAY):(j.setTexture2D(O,0),Rt=H.TEXTURE_2D),b.activeTexture(H.TEXTURE0),b.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),b.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),b.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);const Gn=b.getParameter(H.UNPACK_ROW_LENGTH),Ee=b.getParameter(H.UNPACK_IMAGE_HEIGHT),fi=b.getParameter(H.UNPACK_SKIP_PIXELS),Ii=b.getParameter(H.UNPACK_SKIP_ROWS),vs=b.getParameter(H.UNPACK_SKIP_IMAGES);b.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),b.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),b.pixelStorei(H.UNPACK_SKIP_ROWS,se),b.pixelStorei(H.UNPACK_SKIP_IMAGES,ve);const ra=S.isDataArrayTexture||S.isData3DTexture,Ye=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const dn=J.get(S),xs=J.get(O),Ke=J.get(dn.__renderTarget),_s=J.get(xs.__renderTarget);b.bindFramebuffer(H.READ_FRAMEBUFFER,Ke.__webglFramebuffer),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let oa=0;oa<Pt;oa++)ra&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,J.get(S).__webglTexture,X,ve+oa),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,J.get(O).__webglTexture,Tt,fn+oa)),H.blitFramebuffer(Dt,se,At,bt,Ft,Ie,At,bt,H.DEPTH_BUFFER_BIT,H.NEAREST);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||J.has(S)){const dn=J.get(S),xs=J.get(O);b.bindFramebuffer(H.READ_FRAMEBUFFER,R),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let Ke=0;Ke<Pt;Ke++)ra?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,X,ve+Ke):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,X),Ye?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xs.__webglTexture,Tt,fn+Ke):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xs.__webglTexture,Tt),X!==0?H.blitFramebuffer(Dt,se,At,bt,Ft,Ie,At,bt,H.COLOR_BUFFER_BIT,H.NEAREST):Ye?H.copyTexSubImage3D(Rt,Tt,Ft,Ie,fn+Ke,Dt,se,At,bt):H.copyTexSubImage2D(Rt,Tt,Ft,Ie,Dt,se,At,bt);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ye?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Rt,Tt,Ft,Ie,fn,At,bt,Pt,Xe,Dn,Ze.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Rt,Tt,Ft,Ie,fn,At,bt,Pt,Xe,Ze.data):H.texSubImage3D(Rt,Tt,Ft,Ie,fn,At,bt,Pt,Xe,Dn,Ze):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,Ie,At,bt,Xe,Dn,Ze.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Ft,Ie,Ze.width,Ze.height,Xe,Ze.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,Ie,At,bt,Xe,Dn,Ze);b.pixelStorei(H.UNPACK_ROW_LENGTH,Gn),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),b.pixelStorei(H.UNPACK_SKIP_PIXELS,fi),b.pixelStorei(H.UNPACK_SKIP_ROWS,Ii),b.pixelStorei(H.UNPACK_SKIP_IMAGES,vs),Tt===0&&O.generateMipmaps&&H.generateMipmap(Rt),b.unbindTexture()},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&j.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?j.setTextureCube(S,0):S.isData3DTexture?j.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?j.setTexture2DArray(S,0):j.setTexture2D(S,0),b.unbindTexture()},this.resetState=function(){N=0,F=0,K=null,b.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const mi={result:"normal",dmgMul:1,postureMul:1},Ia=(i,t)=>({result:"effective",dmgMul:i,postureMul:t}),Ah={ronin:{id:"ronin",name:"낭인 검사",kanji:"浪人",hp:60,posture:60,radius:.42,speed:3.6,turnRate:.14,defense:{slash:mi,thrust:mi,blunt:mi},arrow:{bodyMul:1,headMul:1},weakness:null,moves:[{move:"ro_cut1",weight:5,minRange:0,maxRange:2.8},{move:"ro_lunge",weight:2,minRange:2.2,maxRange:4.6},{move:"ro_feint",weight:1,minRange:0,maxRange:3.2}],ai:{preferredRange:2.4,aggression:.5,guardChance:.35,courage:.5,cooldown:[75,150],comboChance:.55,feintChance:.15,poise:3,breakout:"parry"},tip:"베기·찌르기 모두 통한다. 파란 링 공격은 막을 수 없으니 튕기기로 받아내라."},shield:{id:"shield",name:"방패 무사",kanji:"盾持",hp:70,posture:80,radius:.5,speed:3,turnRate:.1,defense:{slash:{result:"bounce",dmgMul:0,postureMul:.25,frontalOnly:!0},thrust:Ia(1.25,2),blunt:{result:"effective",dmgMul:1,postureMul:1.4}},arrow:{bodyMul:1,headMul:1,shieldFront:!0},weakness:"thrust",moves:[{move:"sh_stab",weight:5,minRange:0,maxRange:2.8},{move:"sh_charge",weight:2,minRange:1.5,maxRange:4.8}],ai:{preferredRange:2.3,aggression:.45,guardChance:0,courage:.7,cooldown:[70,140],comboChance:0,feintChance:0,poise:2,breakout:"bash"},tip:"정면 베기는 방패에 튕겨난다. 찌르기로 방패 틈을 꿰뚫거나, 방패 치기·관통 화살로 방패를 걷어내라."},spear:{id:"spear",name:"창병",kanji:"槍足軽",hp:60,posture:60,radius:.42,speed:3.3,turnRate:.11,defense:{slash:Ia(1.2,2),thrust:{result:"haft",dmgMul:.25,postureMul:.3,frontalOnly:!0},blunt:mi},arrow:{bodyMul:1,headMul:1},weakness:"slash",moves:[{move:"sp_thrust",weight:5,minRange:1.8,maxRange:4.5},{move:"sp_sweep",weight:2,minRange:0,maxRange:4}],ai:{preferredRange:3.6,aggression:.5,guardChance:0,courage:.4,cooldown:[60,120],comboChance:.45,feintChance:0,poise:2,breakout:"backstep"},tip:"찌르기는 긴 창대에 막힌다. 베기로 창대를 쳐내며 파고들어라. 빨간 링 휩쓸기는 회피나 흘리기로."},armored:{id:"armored",name:"갑주 무사",kanji:"鎧武者",hp:130,posture:110,radius:.55,speed:2.6,turnRate:.08,defense:{slash:{result:"glance",dmgMul:.25,postureMul:.45},thrust:Ia(1.6,1.6),blunt:{result:"glance",dmgMul:.3,postureMul:.6}},arrow:{bodyMul:.3,headMul:1.2,glanceBody:!0},weakness:"thrust",moves:[{move:"ar_cleave",weight:4,minRange:0,maxRange:3.2},{move:"ar_sweep",weight:2,minRange:0,maxRange:3.3},{move:"ar_crush",weight:2,minRange:1,maxRange:4.2}],ai:{preferredRange:2.6,aggression:.6,guardChance:0,courage:.9,cooldown:[80,150],comboChance:0,feintChance:0,poise:99,breakout:"none"},heavyBody:!0,tip:"베기는 갑옷에 미끄러진다. 찌르기로 갑옷 틈을 노려라. 관통 화살은 갑옷을 뚫는다."},duelist:{id:"duelist",name:"쌍검 시노비",kanji:"双刃",hp:45,posture:45,radius:.38,speed:4.6,turnRate:.2,defense:{slash:Ia(1.4,1.5),thrust:{result:"evade",dmgMul:0,postureMul:0},blunt:mi},arrow:{bodyMul:1,headMul:1},weakness:"slash",moves:[{move:"du_f1",weight:5,minRange:0,maxRange:2.6},{move:"du_leap",weight:2,minRange:2.6,maxRange:5.5},{move:"du_kunai",weight:1,minRange:4,maxRange:12}],ai:{preferredRange:3.2,aggression:.7,guardChance:0,courage:.35,cooldown:[40,100],comboChance:.8,feintChance:0,poise:2,breakout:"backstep"},tip:"찌르기는 몸을 틀어 피한다. 넓게 휘두르는 베기로 잡아라. 연속 공격은 튕기기로 끊어낼 수 있다."},archer:{id:"archer",name:"궁수",kanji:"弓兵",hp:35,posture:30,radius:.4,speed:3.4,turnRate:.12,defense:{slash:mi,thrust:mi,blunt:mi},arrow:{bodyMul:1,headMul:1},weakness:null,moves:[{move:"ac_shot",weight:5,minRange:5,maxRange:30},{move:"ac_knife",weight:3,minRange:0,maxRange:2.2}],ai:{preferredRange:13,aggression:.5,guardChance:0,courage:.2,cooldown:[90,160],comboChance:0,feintChance:0,ranged:!0,poise:3,breakout:"backstep"},tip:"날아오는 화살도 튕기기로 쳐낼 수 있다. 활 헤드샷(만작)이면 한 발에 쓰러진다."},boss:{id:"boss",name:"철갑 대장 카게토라",kanji:"影虎",hp:540,posture:150,radius:.55,speed:3.8,turnRate:.16,defense:{slash:{result:"glance",dmgMul:.35,postureMul:.5},thrust:Ia(1.4,1.5),blunt:{result:"glance",dmgMul:.3,postureMul:.6}},arrow:{bodyMul:.4,headMul:1.2,glanceBody:!0},weakness:"thrust",moves:[{move:"bo_c1",weight:5,minRange:0,maxRange:2.9},{move:"bo_lunge",weight:2,minRange:2.4,maxRange:5},{move:"bo_red",weight:2,minRange:0,maxRange:3.6},{move:"bo_feint",weight:1,minRange:0,maxRange:3.4}],ai:{preferredRange:2.6,aggression:.8,guardChance:.5,courage:1,cooldown:[30,80],comboChance:.75,feintChance:.2,poise:2,breakout:"parry"},isBoss:!0,heavyBody:!0,tip:"갑옷을 두른 1막에는 찌르기, 갑옷이 부서진 2막에는 베기가 통한다."},dummy:{id:"dummy",name:"수련용 허수아비",kanji:"藁人形",hp:9999,posture:80,radius:.4,speed:0,turnRate:0,defense:{slash:mi,thrust:mi,blunt:mi},arrow:{bodyMul:1,headMul:1},weakness:null,moves:[],ai:{preferredRange:2,aggression:0,guardChance:0,courage:1,cooldown:[9999,9999],comboChance:0,feintChance:0,poise:99,breakout:"none"},tip:"마음껏 연격을 연습하라."}},C_={slash:Ia(1.4,1.5),thrust:{result:"normal",dmgMul:.7,postureMul:.7},blunt:mi},rn=(i,t)=>({x:i.x+t.x,z:i.z+t.z}),ge=(i,t)=>({x:i.x-t.x,z:i.z-t.z}),Gt=(i,t)=>({x:i.x*t,z:i.z*t}),Rh=(i,t)=>i.x*t.x+i.z*t.z,an=i=>Math.hypot(i.x,i.z),Ns=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),hn=i=>{const t=an(i);return t>1e-6?{x:i.x/t,z:i.z/t}:{x:0,z:0}},P_=(i,t,e)=>i+(t-i)*e,dd=(i,t,e)=>i<t?t:i>e?e:i,L_=i=>dd(i,0,1),Rl=i=>({x:Math.sin(i),z:Math.cos(i)}),wi=i=>Math.atan2(i.x,i.z),m0=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),g0=(i,t)=>m0(t-i),Kn=(i,t,e)=>{const n=g0(i,t);return Math.abs(n)<=e?t:m0(i+Math.sign(n)*e)},k_=(i,t,e)=>{const n=ge(e,t),s=Rh(n,n);if(s<1e-9)return Ns(i,t);const a=L_(Rh(ge(i,t),n)/s);return Ns(i,{x:t.x+n.x*a,z:t.z+n.z*a})};class D_{s;constructor(t=1234567){this.s=t>>>0}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){const e=t.reduce((s,a)=>s+a,0);let n=this.next()*e;for(let s=0;s<t.length;s++)if(n-=t[s],n<=0)return s;return t.length-1}}const I_=60,qn=1/I_,W={inputBuffer:10,deflectWindow:12,deflectHeatCool:24,deflectHeatLimit:1.4,deflectHeatMax:4,guardArc:70*Math.PI/180,deflectRecoil:42,deflectPostureDmg:26,hajikiIssenWindow:20,riposteWindow:40,playerMaxPosture:100,blockPostureMul:.9,guardBreakStun:55,flowWindow:14,flowStepDur:22,flowAnimDur:26,flowSideStep:1.3,overextendDur:70,issenWindow:7,issenChainTime:110,issenChainWindow:10,issenMashLockout:24,issenDur:34,bossIssenFrac:.16,dodgeDur:18,dodgeIFrames:[2,11],dodgeIFramesBonus:5,dodgeDist:2.6,dodgeCancelFrom:12,perfectDodgeFrames:8,rollDur:30,rollDist:4.4,rollIFrames:[2,18],dodgeCounterWindow:45,chargeCheck:4,chargeMin:16,chargeMax:40,mercyTicks:70,mercyTicksHard:54,recoilCancel:4,hitstun:18,stagger:34,brokenDur:170,postureRegenDelay:100,postureRegen:.35,playerPostureRegen:.6,finishHpFrac:.2,finisherRange:3.4,finisherSlashDur:64,finisherThrustDur:70,finisherFlowDur:44,finisherImpact:{slash:30,thrust:34,flow:12},finisherChainFrom:40,finisherChainRange:7,bossFinisherFrac:.2,terrifyRadius:9,terrifyChance:.35,terrifyWeaknessBonus:.25,fearDur:110,resolveMax:3,resolveGain:{deflect:.3,flow:.45,issen:.6,finisher:1,kill:.2,headshot:.3,perfectDodge:.15},healCost:1,healDur:48,healFrac:.45,galeCost:2,focusDrainPerSec:.5,drawTicks:{standard:34,heavy:52,fire:40},perfectDrawWindow:18,fatigueTicks:120,arrowSpeed:[20,62],arrowGravity:9.8,arrowDamage:{standard:22,heavy:34,fire:14},headshotMul:2.6,perfectMul:1.3,maxArrows:{standard:24,heavy:6,fire:4},quickshotDur:20,quickshotDamage:11,aimMoveSpeed:2.4,focusScale:.3,dodgeAimSlowmoSec:1.1,burnTicks:150,burnDps:5,runSpeed:5.4,accel:.45,brake:.27,brakeRun:.03,strafeSpeed:.68,backSpeed:.5,guardMoveSpeed:2.3,playerTurnRate:.3,runTurnRate:.2,arenaRadius:24,softTargetRange:6.5,maxAttackers:2,maxShooters:1,enemyShotSpeed:{arrow:24,kunai:18},glintLead:20,attackSpacing:40,arrowSpacing:36,restBeat:60,tokenPatience:110,telegraphLead:48,standoffStrikeWindow:14,standoffChainMax:3,standoffFailDamage:30},Mn={light:3,heavy:6,effective:5,block:3,deflect:7,bounce:6,flow:5,issen:10,finisher:8};class Uu{id;team;arch;pos;prevPos;yaw;prevYaw;radius;vel={x:0,z:0};gait={x:0,z:0};kb={x:0,z:0};hp;maxHp;posture=0;maxPosture;postureIdle=0;act={kind:"free",t:0,dur:1/0};serial=0;replaced=null;shieldOpen=0;burning=0;phase=1;hitFlash=0;glint=null;age=0;deadTicks=0;speed=0;deathKind=null;brain=null;size=1;poiseHits=0;poiseTimer=0;constructor(t,e,n,s,a,r,o,l){this.id=t,this.team=e,this.arch=n,this.pos={...s},this.prevPos={...s},this.yaw=a,this.prevYaw=a,this.hp=r,this.maxHp=r,this.maxPosture=o,this.radius=l}get alive(){return this.hp>0&&this.act.kind!=="dead"}get targetable(){return this.alive&&this.act.kind!=="finished"}get isPlayer(){return this.team==="player"}set(t,e,n={}){const s=this.act;return s.kind==="attack"&&s.move&&(this.replaced={move:s.move,t:s.t,serial:this.serial}),this.act={kind:t,t:0,dur:e,...n},this.serial++,this.act}is(...t){return t.includes(this.act.kind)}get free(){return this.act.kind==="free"}get attacking(){const t=this.act;return t.kind==="attack"&&!!t.move&&t.t<t.move.startup+t.move.active}get attackPhase(){const t=this.act;return t.kind!=="attack"||!t.move?null:t.t<t.move.startup?"startup":t.t<t.move.startup+t.move.active?"active":"recovery"}get defenseless(){return this.is("broken","recoil","overextended","guardbreak","fear","stagger")}forward(){return Rl(this.yaw)}angleTo(t){return Math.abs(g0(this.yaw,wi(ge(t,this.pos))))}yawTo(t){return wi(ge(t,this.pos))}distTo(t){return Ns(this.pos,t.pos)}gapTo(t){return Math.max(0,Ns(this.pos,t.pos)-this.radius-t.radius)}addPosture(t){return this.posture=Math.min(this.maxPosture,this.posture+t),this.postureIdle=0,this.posture>=this.maxPosture}regenPosture(){this.poiseTimer>0&&--this.poiseTimer===0&&(this.poiseHits=0),this.postureIdle++;const t=this.act.kind==="guard";this.isPlayer?this.postureIdle>40&&(this.posture=Math.max(0,this.posture-W.playerPostureRegen*(t?.5:1))):this.postureIdle>W.postureRegenDelay&&!this.is("broken")&&(this.posture=Math.max(0,this.posture-W.postureRegen*(t?1.6:1)))}}const Ta=["slash","thrust","guard","dodge","aim","fire","quickshot","focus","heal","gale","standoff","lock","arrowNext","arrowPrev","arrow1","arrow2","arrow3"],ud=()=>({move:{x:0,z:0},camYaw:0,aimOrigin:{x:0,y:1.6,z:0},aimDir:{x:0,y:0,z:1},held:{},pressed:{},released:{}});class U_{last=new Map;consumed=new Map;pressTick=new Map;prevPressTick=new Map;record(t,e){for(const n of Object.keys(t.pressed))t.pressed[n]&&(this.last.set(n,e),this.prevPressTick.set(n,this.pressTick.get(n)??-9999),this.pressTick.set(n,e))}peek(t,e,n){const s=this.last.get(t);return s===void 0||(this.consumed.get(t)??-1)>=s?!1:e-s<=n}consume(t,e,n){return this.peek(t,e,n)?(this.consumed.set(t,this.last.get(t)),!0):!1}clear(t){if(t)this.consumed.set(t,this.last.get(t)??-1);else for(const[e,n]of this.last)this.consumed.set(e,n)}}const N_=Math.PI/180;function me(i){const t=i.startup+i.active;return{chainFrom:t,cancelFrom:t+2,...i}}function v0(i){const t=i.type==="thrust";switch(i.id.slice(0,2)){case"r_":return i.type==="blunt"?.15:t?.46:.3;case"ar":return .7;case"sp":return 1.4;case"sh":return i.type==="blunt"?.25:.7;case"du":return .26;case"ac":return .12;case"bo":return t?.65:.55;default:return t?.55:.45}}function F_(i,t){const e=i.startup>20?Math.min(i.startup,i.id==="du_leap"?22:9+t*6.5):i.startup;return[i.startup-e,i.startup]}const nn=(i,t)=>({kind:"arc",range:i,halfAngle:t*N_}),ei=(i,t)=>({kind:"line",range:i,width:t}),z_=[me({id:"r_s1",name:"역베기",kanji:"逆袈裟",type:"slash",startup:7,active:4,recovery:16,damage:12,posture:14,shape:nn(2.3,70),lunge:1.8,next:{slash:"r_s2",thrust:"r_st"},trackUntil:5}),me({id:"r_s2",name:"가사베기",kanji:"袈裟斬",type:"slash",startup:8,active:4,recovery:17,damage:13,posture:15,shape:nn(2.3,75),lunge:1.4,next:{slash:"r_s3",thrust:"r_t3"},trackUntil:5}),me({id:"r_s3",name:"횡베기",kanji:"横一文字",type:"slash",startup:9,active:5,recovery:18,damage:14,posture:16,shape:nn(2.5,105),lunge:1.2,next:{slash:"r_s4",thrust:"r_t3"},trackUntil:6}),me({id:"r_s4",name:"회전베기",kanji:"旋風",type:"slash",startup:12,active:8,recovery:26,damage:20,posture:28,shape:nn(2.7,180),lunge:1,knockback:1.2,hitstop:6,finale:!0,trackUntil:6}),me({id:"r_t1",name:"찌르기",kanji:"突",type:"thrust",startup:6,active:3,recovery:15,damage:11,posture:12,shape:ei(2.8,.6),lunge:2,next:{thrust:"r_t2",slash:"r_ts"},trackUntil:4}),me({id:"r_t2",name:"연속 찌르기",kanji:"二段突",type:"thrust",startup:6,active:3,recovery:16,damage:12,posture:13,shape:ei(2.8,.6),lunge:1.4,next:{thrust:"r_t3",slash:"r_s3"},trackUntil:4}),me({id:"r_t3",name:"관통 찌르기",kanji:"諸手突",type:"thrust",startup:11,active:4,recovery:24,damage:22,posture:30,shape:ei(3.4,.7),lunge:2.6,knockback:1.5,hitstop:6,finale:!0,trackUntil:7}),me({id:"r_st",name:"되돌려 찌르기",kanji:"返突",type:"thrust",startup:6,active:3,recovery:17,damage:12,posture:15,shape:ei(2.9,.6),lunge:1.6,next:{slash:"r_s3",thrust:"r_t2"},trackUntil:4}),me({id:"r_ts",name:"뽑아베기",kanji:"抜払",type:"slash",startup:7,active:4,recovery:18,damage:13,posture:15,shape:nn(2.4,95),lunge:1,next:{slash:"r_s2",thrust:"r_t2"},trackUntil:5}),me({id:"r_hs",name:"강베기",kanji:"唐竹割",type:"slash",startup:8,active:5,recovery:24,damage:26,posture:42,shape:nn(2.6,80),lunge:2.4,heavy:!0,knockback:1,hitstop:7,finale:!0}),me({id:"r_ht",name:"강찌르기",kanji:"破突",type:"thrust",startup:7,active:4,recovery:24,damage:28,posture:46,shape:ei(3.6,.7),lunge:3,heavy:!0,knockback:1.6,hitstop:7,finale:!0}),me({id:"r_bash",name:"방패 치기",kanji:"盾打",type:"blunt",startup:5,active:3,recovery:16,damage:3,posture:22,shape:nn(1.8,60),lunge:1.4,interrupt:!0,shieldBreak:!0,next:{slash:"r_s2",thrust:"r_t2"},hitstop:5}),me({id:"r_gale",name:"질풍참",kanji:"疾風斬",type:"slash",startup:8,active:2,recovery:8,damage:18,posture:70,shape:nn(2.4,60),lunge:5,trueStrike:!0,heavy:!0,hitstop:5})],O_=[me({id:"ro_cut1",name:"내려베기",type:"slash",startup:40,active:4,recovery:24,damage:12,posture:18,shape:nn(2.5,60),lunge:1.9,trackUntil:28,next:{slash:"ro_cut2"}}),me({id:"ro_cut2",name:"되베기",type:"slash",startup:34,active:4,recovery:26,damage:12,posture:18,shape:nn(2.5,70),lunge:1,trackUntil:22}),me({id:"ro_lunge",name:"돌진 찌르기",type:"thrust",startup:48,active:5,recovery:32,damage:20,posture:25,shape:ei(3.8,.7),lunge:3.4,unblockable:"blue",trackUntil:36}),me({id:"ro_feint",name:"허초",type:"slash",startup:26,active:0,recovery:10,damage:0,posture:0,shape:nn(0,0),lunge:.4,feint:!0}),me({id:"sh_stab",name:"방패 뒤 찌르기",type:"thrust",startup:40,active:4,recovery:22,damage:11,posture:16,shape:ei(2.7,.6),lunge:1.4,trackUntil:28}),me({id:"sh_charge",name:"방패 돌격",type:"blunt",startup:48,active:7,recovery:30,damage:16,posture:38,shape:ei(2.3,1.3),lunge:3.6,unblockable:"blue",trackUntil:36,hyperArmor:!0}),me({id:"sp_thrust",name:"창 찌르기",type:"thrust",startup:40,active:4,recovery:22,damage:14,posture:18,shape:ei(4.3,.55),lunge:.8,trackUntil:28,next:{slash:"sp_thrust2"}}),me({id:"sp_thrust2",name:"창 연속 찌르기",type:"thrust",startup:34,active:4,recovery:26,damage:12,posture:16,shape:ei(4.3,.55),lunge:.6,trackUntil:22}),me({id:"sp_sweep",name:"창 휩쓸기",type:"slash",startup:52,active:6,recovery:34,damage:22,posture:30,shape:nn(4.1,110),lunge:.4,unblockable:"red",trackUntil:40}),me({id:"ar_cleave",name:"대도 내려치기",type:"slash",startup:46,active:5,recovery:34,damage:24,posture:40,shape:nn(3,50),lunge:1.8,hyperArmor:!0,trackUntil:34}),me({id:"ar_sweep",name:"대도 휘두르기",type:"slash",startup:50,active:7,recovery:36,damage:26,posture:40,shape:nn(3.1,120),lunge:.8,unblockable:"blue",hyperArmor:!0,trackUntil:38}),me({id:"ar_crush",name:"투구 깨기",type:"slash",startup:58,active:6,recovery:42,damage:34,posture:60,shape:nn(2.9,45),lunge:2.4,unblockable:"red",hyperArmor:!0,trackUntil:46}),me({id:"du_f1",name:"쌍검 연참",type:"slash",startup:38,active:3,recovery:12,damage:8,posture:10,shape:nn(2.1,70),lunge:1.7,trackUntil:26,next:{slash:"du_f2"}}),me({id:"du_f2",name:"쌍검 연참",type:"slash",startup:32,active:3,recovery:12,damage:8,posture:10,shape:nn(2.1,70),lunge:.8,trackUntil:20,next:{slash:"du_f3"}}),me({id:"du_f3",name:"쌍검 연참",type:"slash",startup:32,active:4,recovery:24,damage:10,posture:12,shape:nn(2.2,90),lunge:.8,trackUntil:20}),me({id:"du_leap",name:"도약 베기",type:"slash",startup:46,active:5,recovery:28,damage:18,posture:26,shape:nn(2.3,70),lunge:4.2,unblockable:"blue",trackUntil:34}),me({id:"du_kunai",name:"쿠나이 투척",type:"thrust",startup:40,active:1,recovery:22,damage:7,posture:8,shape:ei(0,0),lunge:0,projectile:"kunai",trackUntil:28}),me({id:"ac_shot",name:"활 사격",type:"thrust",startup:64,active:1,recovery:26,damage:14,posture:14,shape:ei(0,0),lunge:0,projectile:"arrow",trackUntil:52}),me({id:"ac_knife",name:"단도 베기",type:"slash",startup:38,active:3,recovery:20,damage:7,posture:10,shape:nn(1.9,70),lunge:1.4,trackUntil:26}),me({id:"bo_c1",name:"연참",type:"slash",startup:40,active:4,recovery:16,damage:14,posture:20,shape:nn(2.7,70),lunge:2,trackUntil:28,next:{slash:"bo_c2"}}),me({id:"bo_c2",name:"연참",type:"slash",startup:32,active:4,recovery:16,damage:14,posture:20,shape:nn(2.7,80),lunge:1.2,trackUntil:20,next:{slash:"bo_c3"}}),me({id:"bo_c3",name:"연참 마무리",type:"thrust",startup:36,active:4,recovery:28,damage:18,posture:26,shape:ei(3.4,.7),lunge:2,trackUntil:24,unblockable:"blue"}),me({id:"bo_lunge",name:"섬광 찌르기",type:"thrust",startup:46,active:5,recovery:30,damage:22,posture:30,shape:ei(4.2,.7),lunge:3.8,unblockable:"blue",trackUntil:34}),me({id:"bo_red",name:"귀신베기",type:"slash",startup:56,active:6,recovery:38,damage:34,posture:50,shape:nn(3.1,85),lunge:2.8,unblockable:"red",hyperArmor:!0,trackUntil:44}),me({id:"bo_feint",name:"허초",type:"slash",startup:26,active:0,recovery:8,damage:0,posture:0,shape:nn(0,0),lunge:.6,feint:!0})],Vr=Object.fromEntries([...z_,...O_].map(i=>[i.id,i])),fd={slash:"r_s1",thrust:"r_t1"},B_={slash:"r_hs",thrust:"r_ht"};function Pn(i){const t=Vr[i];if(!t)throw new Error(`Unknown move ${i}`);return t}const Zn=(i,t,e)=>({x:i,y:t,z:e}),vl=(i,t)=>Zn(i.x+t.x,i.y+t.y,i.z+t.z),pd=(i,t)=>Zn(i.x-t.x,i.y-t.y,i.z-t.z),$a=(i,t)=>Zn(i.x*t,i.y*t,i.z*t),Cl=i=>Math.hypot(i.x,i.y,i.z),xl=i=>{const t=Cl(i);return t>1e-9?$a(i,1/t):Zn(0,0,1)},x0=i=>Zn(i.pos.x,1.62*i.size,i.pos.z),_0=.17;function H_(i,t){const e=x0(i),n=_0*i.size;if((t.x-e.x)**2+(t.y-e.y)**2+(t.z-e.z)**2<=n*n)return"head";if(t.y<.1||t.y>1.45*i.size)return null;const s=i.radius*.85;return(t.x-i.pos.x)**2+(t.z-i.pos.z)**2<=s*s?"body":null}function Gr(i,t,e=1){const n=W.drawTicks[t],s=Math.min(1,i/n),a=n+W.perfectDrawWindow*e,r=i>=n&&i<=a,o=Math.max(0,(i-a)/W.fatigueTicks),l=r?0:(1-s)*.07+Math.min(1,o)*.06;return{amount:s,perfect:r,fatigue:o,spread:l,full:n}}function V_(i,t,e,n){const s=pd(i,e),a=s.x*t.x+s.y*t.y+s.z*t.z,r=s.x*s.x+s.y*s.y+s.z*s.z-n*n,o=a*a-r;if(o<0)return-1;const l=-a-Math.sqrt(o);return l>0?l:-1}function G_(i,t,e){let n=90;for(const s of i.fighters){if(s.team!=="enemy"||!s.targetable)continue;const a=s.size,r=[[x0(s),_0*a],[Zn(s.pos.x,1.2*a,s.pos.z),s.radius*.8],[Zn(s.pos.x,.8*a,s.pos.z),s.radius*.85],[Zn(s.pos.x,.4*a,s.pos.z),s.radius*.8]];for(const[o,l]of r){const c=V_(t,e,o,l);c>0&&c<n&&(n=c)}}if(e.y<-.001){const s=-t.y/e.y;s>0&&s<n&&(n=s)}return vl(t,$a(e,n))}function md(i,t,e,n){const s=pd(t,i),r=Cl(s)/e,o=$a(xl(s),e);return o.y+=.5*n*r,o}function gd(i,t,e){if(e<=0)return t;const n=Cl(t),s=xl(t),a=xl(Zn(s.x+i.rng.range(-e,e),s.y+i.rng.range(-e,e)*.8,s.z+i.rng.range(-e,e)));return $a(a,n)}function y0(i){const t=i.forward();return Zn(i.pos.x+t.x*.35-t.z*.12,1.48,i.pos.z+t.z*.35+t.x*.12)}function vd(i,t,e,n,s,a,r,o,l){const c={id:i.newProjectileId(),kind:e,arrowType:n,ownerId:t.id,team:t.team,pos:{...s},prevPos:{...s},vel:a,damage:r,gravity:o,alive:!0,stuck:!1,age:0,perfect:l};if(i.projectiles.push(c),i.projectiles.length>90){const h=i.projectiles.findIndex(d=>d.stuck);h>=0&&i.projectiles.splice(h,1)}return c}function W_(i,t,e,n){const s=i.ps,a=s.arrowType;if(s.arrows[a]<=0)return;const r=Gr(n,a,i.settings.windowScale),o=P_(W.arrowSpeed[0],W.arrowSpeed[1],Math.pow(r.amount,.8))*(a==="heavy"?.8:1),l=W.arrowGravity*(a==="heavy"?.6:.4),c=y0(t),h=G_(i,e.aimOrigin,xl(e.aimDir)),d=gd(i,md(c,h,o,l),r.spread),u=W.arrowDamage[a]*(.35+.65*r.amount)*(r.perfect?W.perfectMul:1);vd(i,t,"arrow",a,c,d,u,l,r.perfect),s.arrows[a]--,i.emit({type:"arrowFire",id:t.id,owner:t.id,arrowType:a,perfect:r.perfect}),r.perfect&&i.emit({type:"text",text:"정사",sub:"만작",style:"info",id:t.id})}function Y_(i,t){const e=i.ps;if(e.arrows.standard<=0)return;const n=i.get(t.act.targetId),s=y0(t),a=W.arrowGravity*.4,r=n&&n.targetable?Zn(n.pos.x,1.15*n.size,n.pos.z):vl(s,Zn(t.forward().x*30,0,t.forward().z*30)),o=gd(i,md(s,r,55,a),.01);vd(i,t,"arrow","standard",s,o,W.quickshotDamage,a,!1),e.arrows.standard--,i.emit({type:"arrowFire",id:t.id,owner:t.id,arrowType:"standard",perfect:!1})}function X_(i,t,e){const n=i.player,s=e.projectile==="kunai",a=W.enemyShotSpeed[s?"kunai":"arrow"],r=W.arrowGravity*(s?.5:.4),o=t.forward(),l=Zn(t.pos.x+o.x*.4,1.45,t.pos.z+o.z*.4),h=Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)/a*.5,d=Zn(n.pos.x+n.vel.x*h,1.15,n.pos.z+n.vel.z*h),u=gd(i,md(l,d,a,r),.012);vd(i,t,s?"kunai":"arrow","standard",l,u,e.damage,r,!1),i.emit({type:"arrowFire",id:t.id,owner:t.id,arrowType:"standard",perfect:!1})}function q_(i){for(const t of i.projectiles){if(t.age++,!t.alive)continue;if(t.stuck){t.age>900&&(t.alive=!1);continue}t.prevPos={...t.pos},t.vel.y-=t.gravity*qn;const e=vl(t.pos,$a(t.vel,qn)),n=pd(e,t.pos),s=Math.max(1,Math.ceil(Cl(n)/.08));let a=!1;for(let r=1;r<=s&&!a;r++){const o=vl(t.pos,$a(n,r/s));if(o.y<=0){t.pos=Zn(o.x,.02,o.z),t.stuck=!0,a=!0,t.team==="player"&&i.emit({type:"arrowMiss",pos:t.pos});break}for(const l of i.fighters){if(l.team===t.team||!l.targetable)continue;const c=H_(l,o);if(c){if(t.team==="enemy"){if(w0(i,l))continue;a=K_(i,t,l,o)}else a=$_(i,t,l,c==="head",o);if(a){t.pos=o;break}}}}a||(t.pos=e),(t.age>240||Math.hypot(t.pos.x,t.pos.z)>140)&&(t.alive=!1)}for(let t=i.projectiles.length-1;t>=0;t--)i.projectiles[t].alive||i.projectiles.splice(t,1)}function Ch(i,t,e){i.stuck=!0,i.stuckTo=t.id;const n=e.x-t.pos.x,s=e.z-t.pos.z,a=Math.cos(-t.yaw),r=Math.sin(-t.yaw),o=Math.atan2(i.vel.x,i.vel.z)-t.yaw;i.stuckOffset={x:n*a+s*r,y:e.y,z:-n*r+s*a,yaw:o},i.age=0}function K_(i,t,e,n){const s={x:e.pos.x-t.vel.x,z:e.pos.z-t.vel.z},a=e.angleTo(s)<=W.guardArc,r=i.get(t.ownerId)??e,o=E0(i,e);return o||e.is("guard","deflect","blockstun")&&a?(t.alive=!1,o?(e.yaw=Math.atan2(s.x-e.pos.x,s.z-e.pos.z),Md(i),i.stats.deflects++,i.gainResolve(W.resolveGain.deflect*.5),i.freeze(Mn.block),i.emit({type:"deflect",defender:e.id,attacker:r.id,pos:{x:n.x,z:n.z},arrow:!0}),i.emit({type:"text",text:"화살 튕기기",sub:"矢弾き",style:"deflect",id:e.id})):(e.addPosture(8),i.emit({type:"block",defender:e.id,attacker:r.id,pos:{x:n.x,z:n.z},enemy:!1})),!0):(Ch(t,e,n),t.alive=!1,_l(i,r,e,t.damage,!1,"arrow"),!0)}function $_(i,t,e,n,s){const a=i.player,r=e.arch,o=wi({x:-t.vel.x,z:-t.vel.z}),l=Math.abs((o-e.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)<=70*Math.PI/180,c=t.arrowType==="heavy";if(r.arrow.shieldFront&&l&&e.shieldOpen<=0&&!e.defenseless&&!(n&&t.perfect))return Ch(t,e,s),c?(e.shieldOpen=160,e.set("stagger",30),e.brain&&(e.brain.token=!1),i.emit({type:"shieldOpen",id:e.id}),i.emit({type:"text",text:"방패 걷어냄",sub:"관통 화살",style:"effective",id:e.id})):i.emit({type:"text",text:"방패에 막힘",sub:"관통 화살(2)을 써라",style:"bad",id:e.id}),i.emit({type:"arrowHit",target:e.id,pos:s,headshot:!1,dmg:0,lethal:!1,blocked:!c}),!0;let h=n?W.headshotMul*r.arrow.headMul:r.arrow.bodyMul;const d=!n&&r.arrow.glanceBody&&!c;!n&&r.arrow.glanceBody&&c&&(h=1.1);const u=t.damage*h;Ch(t,e,s),d&&i.emit({type:"text",text:"갑옷에 튕김",sub:"관통 화살 / 머리를 노려라",style:"bad",id:e.id});const m=e.hp;R0(i,a,e,u,u*.6,{heavy:c||n,interrupt:!0,result:d?"glance":n?"effective":"normal",atkType:"thrust",knockback:c?.6:0,arrow:!0});const g=m>0&&e.hp<=0;return n&&(i.stats.headshots++,i.gainResolve(W.resolveGain.headshot),i.emit({type:"text",text:"헤드샷",sub:t.perfect?"정사 · 頭":"頭",style:"effective",id:e.id})),t.arrowType==="fire"&&e.alive&&(e.burning=W.burnTicks,!r.heavyBody&&!r.isBoss&&!e.is("broken","finished")&&(e.set("fear",90),e.brain&&(e.brain.token=!1)),i.emit({type:"burn",id:e.id})),i.emit({type:"arrowHit",target:e.id,pos:s,headshot:n,dmg:u,lethal:g,blocked:!1}),g&&e.deathKind!=="arrow"&&(e.deathKind="arrow"),g&&!e.alive&&e.brain&&(e.brain.token=!1),!0}const M0=(i,t)=>Math.max(0,t-.8)/W.enemyShotSpeed[i.projectile]*60;function qr(i,t){if(t.isPlayer)return null;const e=i.player;for(const a of i.projectiles){if(a.ownerId!==t.id||!a.alive||a.stuck||a.team!=="enemy")continue;const r=e.pos.x-a.pos.x,o=e.pos.z-a.pos.z,l=Math.hypot(r,o),c=Math.hypot(a.vel.x,a.vel.z)||1;if(!((r*a.vel.x+o*a.vel.z)/c<0||Math.abs(r*a.vel.z-o*a.vel.x)/c>.9))return Math.max(0,l-.35)/c*60}const n=t.act.move;if(!t.alive||t.act.kind!=="attack"||!n||n.feint)return null;const s=n.startup-t.act.t;return s<0?null:n.projectile?s+M0(n,t.distTo(e)):s}function Nu(i,t,e=0,n){const s=t.act,a=s.kind==="attack"?s.move:void 0,r=qr(i,t);if(r===null)return null;const o=r-e;if(o<0||o>W.telegraphLead)return null;const l=n??{};return l.grade=a?.unblockable==="red"?"red":a?.unblockable==="blue"?"blue":"white",l.left=o,l.open=o/W.telegraphLead,l.band=i.win(l.grade==="red"?W.flowWindow:W.deflectWindow)/W.telegraphLead,l.issenBand=i.win(W.issenWindow)/W.telegraphLead,l}function xd(i){return i.feint||i.projectile?0:i.id.startsWith("ar_")?9:i.type==="thrust"?Math.max(2,Math.min(6,Math.round(i.startup*.62))):Math.max(2,Math.min(6,Math.round(i.startup*.34)))}function Z_(i){const t=xd(i),e=i.startup,n=e-t,s=i.startup+i.active,a=Math.min(s+i.recovery,s+Math.max(3,Math.round(i.recovery*.38)));return{windupEnd:Math.max(1,Math.round(n*.78)),release:n,contact:e,activeEnd:s,followEnd:a,end:s+i.recovery,trail:[n,Math.min(a,s+3)]}}function dc(i){const t=W.finisherImpact[i];if(i==="slash"){const n=W.finisherSlashDur;return{dur:n,dash:7,windupEnd:t-10,release:t-4,contact:t,followEnd:t+4,holdEnd:t+20,pull:t+24,trail:[t-4,t+6],victimFall:t+8,victimDown:t+38,victimDur:n+6,stand:1.05}}if(i==="thrust"){const n=W.finisherThrustDur;return{dur:n,dash:7,windupEnd:t-12,release:t-4,contact:t,followEnd:t+2,holdEnd:t+14,pull:t+19,trail:[t-4,t+2],victimFall:t+19,victimDown:t+54,victimDur:n+6,stand:1.2}}const e=W.finisherFlowDur;return{dur:e,dash:5,windupEnd:t-5,release:t-3,contact:t,followEnd:t+4,holdEnd:t+18,pull:t+22,trail:[t-3,t+5],victimFall:t+3,victimDown:t+34,victimDur:e+6,stand:1.02}}const fs={slash:dc("slash"),thrust:dc("thrust"),flow:dc("flow")},Li={dur:W.issenDur,travel:5,contact:1,trail:[0,7],victimFreeze:22,victimDown:52,victimDur:56},di={seg:15,contact:3,trail:[1,8]};function Ph(i){return((i-1)%di.seg+di.seg)%di.seg}const Ua={result:"normal",dmgMul:1,postureMul:1},J_=75*Math.PI/180,Ds=i=>(i=Math.max(0,Math.min(1,i)),1-(1-i)*(1-i)),Fu=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Qs=i=>({x:-Math.cos(i),z:Math.sin(i)});function b0(i,t){return i.arch?i.arch.isBoss&&i.phase===2?C_[t]:i.arch.defense[t]:Ua}function Q_(i,t,e){const n=e.shape,s=Ns(i.pos,t.pos);if(n.kind==="arc"){if(n.range<=0||s>n.range+t.radius)return!1;if(n.halfAngle>=Math.PI-.001)return!0;const r=s>.001?Math.asin(Math.min(1,t.radius/s)):Math.PI;return i.angleTo(t.pos)<=n.halfAngle+r}if(n.range<=0)return!1;const a=i.forward();return Rh(ge(t.pos,i.pos),a)<-t.radius?!1:k_(t.pos,i.pos,rn(i.pos,Gt(a,n.range)))<=n.width/2+t.radius}function uc(i){const t=i.act;if(!t.from||!t.to||!t.travel)return{x:0,z:0};if(t.t>t.travel)return{x:0,z:0};const e=Ds((t.t-1)/t.travel),n=Ds(t.t/t.travel);return Gt(ge(t.to,t.from),n-e)}function j_(i,t){const e=t.act;switch(e.kind){case"attack":return ty(i,t);case"charge":{const n=i.get(e.targetId);return n&&n.targetable&&(t.yaw=Kn(t.yaw,t.yawTo(n.pos),.08)),{x:0,z:0}}case"dodge":{const n=e.value===1?W.rollDist:W.dodgeDist,s=Ds((e.t-1)/(e.dur*.8)),a=Ds(e.t/(e.dur*.8));return Gt(e.dir??{x:0,z:0},n*(a-s))}case"flowStep":{const n=Ds((e.t-1)/10),s=Ds(e.t/10);return Gt(e.dir??{x:0,z:0},.8*(s-n))}case"flow":case"issen":{const n=i.get(e.targetId);return n&&e.kind==="flow"&&(t.yaw=Kn(t.yaw,t.yawTo(n.pos),.3)),uc(t)}case"finisher":{const n=i.get(e.targetId);if(n){e.t<=8&&(t.yaw=Kn(t.yaw,t.yawTo(n.pos),.5)),e.finisher!=="flow"&&(n.yaw=Kn(n.yaw,n.yawTo(t.pos),.4));const s=fs[e.finisher].contact;e.t===s&&!e.done&&(e.done=!0,fy(i,t,n,e.finisher??"slash"))}return uc(t)}case"overextended":case"evade":case"standoff":return uc(t);case"gale":return my(i,t);case"quickshot":{const n=i.get(e.targetId);n&&e.t<6&&(t.yaw=Kn(t.yaw,t.yawTo(n.pos),.6))}return e.t===6&&Y_(i,t),Gt(t.gait,.78/60);default:return{x:0,z:0}}}function ty(i,t){const e=t.act,n=e.move,s=i.get(e.targetId);if(s&&s.targetable&&e.t<=(n.trackUntil??0)){const d=t.isPlayer?.6:(t.arch?.turnRate??.12)*1.4;t.yaw=Kn(t.yaw,t.yawTo(s.pos),d)}else t.isPlayer&&e.dir&&e.t<=(n.trackUntil??0)&&(t.yaw=Kn(t.yaw,wi(e.dir),.6));if(!e.lunge)return{x:0,z:0};const[a,r]=F_(n,e.lunge);if(e.t<=a||e.t>r)return{x:0,z:0};const o=Fu((e.t-1-a)/(r-a)),l=Fu((e.t-a)/(r-a));let c=e.lunge*(l-o);s&&s.targetable&&t.gapTo(s)<.25&&(c=0);const h=t.isPlayer&&s&&s.targetable?hn(ge(s.pos,t.pos)):t.isPlayer&&e.dir?e.dir:t.forward();return Gt(h,c)}function ey(i,t){const e=t.act,n=e.move;if(!t.isPlayer&&n.unblockable&&n.unblockable!=="none"&&e.t===Math.max(1,n.startup-W.glintLead)&&(t.glint={color:n.unblockable,t:0},i.emit({type:"glint",id:t.id,color:n.unblockable,move:n})),n.feint)return;if(!t.isPlayer&&!n.projectile&&e.t===Math.max(1,n.startup-i.win(n.unblockable==="red"?W.flowWindow:W.deflectWindow))&&i.emit({type:"cue",id:t.id,grade:n.unblockable==="red"?"red":n.unblockable==="blue"?"blue":"white"}),!n.projectile&&e.t===Math.max(1,n.startup-xd(n))&&i.emit({type:"swing",id:t.id,move:n}),e.t===n.startup){!t.isPlayer&&!n.projectile&&(i.lastEnemyContact.tick=i.tick,i.lastEnemyContact.id=t.id,i.blowCount++),n.projectile&&(i.emit({type:"swing",id:t.id,move:n}),X_(i,t,n));const a=i.player;!t.isPlayer&&!n.projectile&&a.is("dodge")&&a.distTo(t)<=n.shape.range+W.dodgeDist+a.radius&&T0(i,t,a)}if(n.projectile||e.t<n.startup||e.t>=n.startup+n.active)return;e.hit??=new Set;const s=t.isPlayer?i.fighters.filter(a=>a.team==="enemy"&&a.targetable):i.player.targetable?[i.player]:[];for(const a of s)if(!(e.hit.has(a.id)||!Q_(t,a,n))&&(e.hit.add(a.id),t.isPlayer?A0(i,t,a,n):iy(i,t,a,n),t.act!==e))break}function w0(i,t){const e=t.act;if(e.kind==="dodge"){const[n,s]=e.value===1?W.rollIFrames:W.dodgeIFrames;return e.t>=n&&e.t<=s+(i.settings.forgiving?W.dodgeIFramesBonus:0)}return e.kind==="flowStep"&&e.t<=i.win(W.flowWindow)?!1:t.is("finisher","issen","flow","gale","dead")}function _d(i){const t=i.ps,e=Math.max(W.deflectHeatCool,i.win(W.deflectWindow)*1.8),n=Math.max(0,t.guardHeat-(i.tick-t.guardHeatTick)/e);t.guardMashed=n>=W.deflectHeatLimit,t.guardHeat=Math.min(W.deflectHeatMax,n+1),t.guardHeatTick=i.tick}function yd(i,t){let e=null,n=i.win(W.deflectWindow)+6;for(const s of i.fighters){if(s.team!=="enemy")continue;const a=qr(i,s),r=s.act.move;a===null||a>n||r&&s.act.kind==="attack"&&!r.projectile&&s.distTo(t)>r.shape.range+r.lunge+1.5||(n=a,e=s)}e&&(t.yaw=t.yawTo(e.pos))}function S0(i){i.ps.guardHeat=Math.max(0,i.ps.guardHeat-1)}function Md(i){i.ps.guardHeat=0,i.ps.guardMashed=!1}function E0(i,t){return!t.is("guard","deflect","blockstun")||i.tick-i.ps.guardStartTick>i.win(W.deflectWindow)?!1:!i.ps.guardMashed}function T0(i,t,e){const n=e.act,s=i.ps;if(n.kind!=="dodge")return;const a=n.value===1?W.rollIFrames[0]:W.dodgeIFrames[0],r=i.tick-n.t;n.t<a||n.t-a>W.perfectDodgeFrames||s.perfectDodgeTick===r||i.tick-s.lastPerfectDodgeTick<30||(s.perfectDodgeTick=r,s.lastPerfectDodgeTick=i.tick,s.dodgeCounterUntil=i.tick+W.dodgeCounterWindow,i.stats.perfectDodges++,i.gainResolve(W.resolveGain.perfectDodge),i.slowmo(.35,.4),i.emit({type:"perfectDodge",id:e.id,attacker:t.id}),i.emit({type:"text",text:"완벽 회피",sub:"見切り",style:"info",id:e.id}))}function ny(i,t,e){const n=t.act;if(n.kind!=="attack"||!n.move)return!1;const s=i.ps,a=i.tick<=s.issenChainUntil,r=i.win(a?W.issenChainWindow:W.issenWindow);return n.t>r||n.t>=n.move.startup+n.move.active||!a&&s.attackPressTick-s.prevAttackPressTick<W.issenMashLockout?!1:t.angleTo(e.pos)<=Math.PI*.6}function iy(i,t,e,n){const s=e.act;if(w0(i,e)){T0(i,t,e);return}if(ny(i,e,t)){Pl(i,e,t,!1);return}if(s.kind==="flowStep"&&s.t<=i.win(W.flowWindow)){ly(i,e,t,s.side??1);return}const a=n.unblockable??"none",r=e.angleTo(t.pos)<=W.guardArc;if(a!=="red"&&E0(i,e)){oy(i,e,t);return}if(e.is("guard","deflect","blockstun")&&r){const o=a!=="red"?sy(i):null;if(a==="none"){o&&i.emit({type:"text",text:o.text,sub:o.sub,style:"info",id:e.id}),ry(i,e,t,n);return}o?i.emit({type:"text",text:o.text,sub:`${o.sub} · 파란 링은 튕기기로만`,style:"bad",id:e.id}):i.emit({type:"text",text:a==="red"?"막을 수 없다":"튕기기로만 막힌다",style:"bad",id:e.id})}else a!=="red"&&!n.projectile&&!e.is("guard","deflect","blockstun","hitstun","stagger","guardbreak","recoil")&&(i.ps.struckTick=i.tick);if(a==="blue"&&i.settings.forgiving&&r&&e.is("guard","deflect","blockstun")){_l(i,t,e,n.damage*.5,!1);return}_l(i,t,e,n.damage,a!=="none"||n.damage>=20)}function sy(i){const t=i.ps,e=i.tick-t.guardStartTick,n=i.win(W.deflectWindow);return e<=n?{text:"방패 연타",sub:"연타한 방패는 막기만 된다"}:e>n+30?null:{text:"빨랐다",sub:e-n<=12?"아주 조금 일찍 — 링이 닿을 때":"너무 일찍 — 링이 닿을 때"}}function ay(i,t){const e=i.ps;if(e.struckTick<0||!t.pressed.guard)return;const n=i.tick-e.struckTick<=10&&i.player.alive;if(e.struckTick=-9999,!n)return;const s=i.win(W.deflectWindow)+W.inputBuffer;for(const a of i.fighters){const r=a.act.move;if(a.team!=="enemy"||!a.alive||a.act.kind!=="attack"||!r||r.feint||r.projectile)continue;const o=r.startup-a.act.t;if(o>0&&o<=s)return}i.emit({type:"text",text:"늦었다",sub:"링이 닿기 전에",style:"bad",id:i.player.id})}function _l(i,t,e,n,s,a="blow"){if(i.tick<i.ps.mercyUntil){e.alive&&!e.is("dodge")&&i.emit({type:"graze",attacker:t.id,target:e.id,pos:e.pos});return}i.ps.mercyUntil=i.tick+(i.settings.forgiving?W.mercyTicks:W.mercyTicksHard),i.lastBlow={by:t.arch?.name??"적",grade:t.act.move?.unblockable??"none",arrow:a==="arrow"||!!t.act.move?.projectile,standoff:a==="standoff"};const r=n*i.settings.enemyDamage;i.settings.invincible||(e.hp-=r),i.stats.damageTaken+=r,e.hitFlash=8,i.ps.combo=0,i.ps.draw=0,i.ps.focusing=!1;const o=hn(ge(e.pos,t.pos));if(i.emit({type:"hit",attacker:t.id,target:e.id,pos:e.pos,dmg:r,result:"normal",atkType:"slash",lethal:e.hp<=0,heavy:s}),e.hp<=0){e.hp=0,e.set("dead",1/0),i.pushBack(e,o,1.2),i.mode="defeat",i.slowmo(.3,1.6),i.emit({type:"defeat"});return}e.set(s?"stagger":"hitstun",s?W.stagger:W.hitstun),i.pushBack(e,o,s?1.2:.45),i.freeze(s?Mn.heavy:Mn.light)}function ry(i,t,e,n){const s=t.addPosture(n.posture*W.blockPostureMul);if(i.emit({type:"block",defender:t.id,attacker:e.id,pos:qi(t,e),enemy:!1}),s){t.set("guardbreak",W.guardBreakStun),t.posture=t.maxPosture*.6,i.pushBack(t,ge(t.pos,e.pos),.8),i.emit({type:"guardBreak",id:t.id,pos:t.pos}),i.emit({type:"text",text:"방패가 밀렸다",sub:"체간 붕괴",style:"bad",id:t.id}),i.freeze(Mn.heavy);return}t.set("blockstun",10),i.pushBack(t,ge(t.pos,e.pos),.3),i.freeze(Mn.block)}function oy(i,t,e){const n=i.ps;e.addPosture(W.deflectPostureDmg*(e.arch?.isBoss?.8:1))?Kr(i,e):e.set("recoil",W.deflectRecoil),i.pushBack(e,ge(e.pos,t.pos),.5),e.brain&&(e.brain.token=!1),t.set("deflect",14,{targetId:e.id}),t.yaw=t.yawTo(e.pos),n.hajikiTarget=e.id,n.hajikiUntil=i.tick+i.win(W.hajikiIssenWindow),n.riposteTarget=e.id,n.riposteUntil=i.tick+W.riposteWindow,n.lastDeflectTick=i.tick,Md(i),i.stats.deflects++,i.gainResolve(W.resolveGain.deflect),i.freeze(Mn.deflect),i.slowmo(.55,.15),i.emit({type:"deflect",defender:t.id,attacker:e.id,pos:qi(t,e)}),i.emit({type:"text",text:"튕기기",sub:"弾き",style:"deflect",id:t.id})}function ly(i,t,e,n){const s=i.ps;Md(i);const a=Qs(t.yaw),r=rn(t.pos,rn(Gt(a,n*W.flowSideStep),Gt(t.forward(),.2)));t.set("flow",W.flowAnimDur,{targetId:e.id,from:{...t.pos},to:r,travel:8,side:n});const o=e.forward();e.set("overextended",W.overextendDur,{from:{...e.pos},to:rn(e.pos,Gt(o,1.7)),travel:18}),e.addPosture(20),e.brain&&(e.brain.token=!1),s.flowTarget=e.id,s.flowUntil=i.tick+W.overextendDur,i.stats.flows++,i.gainResolve(W.resolveGain.flow),i.freeze(Mn.flow),i.slowmo(.35,.35),i.emit({type:"flow",defender:t.id,attacker:e.id,pos:qi(t,e),side:n}),i.emit({type:"text",text:"흘리기",sub:"流し",style:"flow",id:t.id})}function Pl(i,t,e,n,s=!1){const a=i.ps,r=!n&&!s&&i.tick<=a.issenChainUntil?a.issenChain+1:1;!n&&!s&&(a.issenChain=r,a.issenChainUntil=i.tick+W.issenChainTime,i.stats.maxIssenChain=Math.max(i.stats.maxIssenChain,r));const o=hn(ge(e.pos,t.pos)),l=rn(rn(e.pos,Gt(o,e.radius+1.1)),{x:o.z*.75,z:-o.x*.75}),c=s?"standoff":n?"hajiki":"issen";t.set("issen",Li.dur,{targetId:e.id,from:{...t.pos},to:l,travel:Li.travel,finisher:c}),(n||s)&&(t.act.t=-1),t.yaw=wi(o),a.hajikiTarget=-1,e.brain&&(e.brain.token=!1),e.arch?.isBoss?(e.hp=Math.max(0,e.hp-e.maxHp*W.bossIssenFrac),e.addPosture(40),e.set("finished",40,{finisher:c,targetId:t.id}),e.hp<=0?na(i,e,c):bd(i,e)):(e.hp=0,e.set("finished",Li.victimDur,{finisher:c,targetId:t.id}),e.deathKind=c,na(i,e,c)),s?i.stats.standoffKills++:i.stats.issens++,i.gainResolve(W.resolveGain.issen),i.freeze(Mn.issen),i.slowmo(.18,r>1?.45:.7),i.emit({type:"issen",performer:t.id,victim:e.id,pos:qi(t,e),chain:r,hajiki:n});const h=s?"대치 참":n?"튕기기 일섬":r>1?`연쇄 일섬 ×${r}`:"일섬",d=s?"対峙斬り":n?"弾き一閃":r>1?"連鎖一閃":"一閃";i.emit({type:"text",text:h,sub:d,style:"issen",id:t.id})}function A0(i,t,e,n){if(!e.targetable||e.is("evade"))return;const s=t.act,a=e.angleTo(t.pos)<=J_;let r=n.trueStrike?Ua:b0(e,n.type);if(r.frontalOnly&&!a&&(r=Ua),e.arch?.id==="shield"&&e.shieldOpen>0&&r.result==="bounce"&&(r=Ua),(r.result==="bounce"||r.result==="evade"||r.result==="haft")&&e.defenseless&&(r=Ua),r.result==="evade")if(e.is("attack","hitstun","stagger","blockstun","finished"))r=Ua;else return hy(i,e,t);if(r.result==="bounce")return dy(i,t,e,n,r);if(r.result==="haft")return uy(i,t,e,n,r);if(e.act.kind==="guard"&&a&&!n.trueStrike){if(e.act.value===1&&!n.heavy&&!n.finale&&!n.interrupt)return cy(i,t,e);if(n.heavy||n.interrupt){e.set("guardbreak",50),e.addPosture(n.posture*.5),i.pushBack(e,ge(e.pos,t.pos),.6),i.emit({type:"guardBreak",id:e.id,pos:e.pos}),i.emit({type:"text",text:"가드 붕괴",sub:"崩し",style:"effective",id:e.id}),i.freeze(Mn.heavy);return}const d=e.addPosture(n.posture*.6*r.postureMul);i.emit({type:"block",defender:e.id,attacker:t.id,pos:qi(t,e),enemy:!0}),i.freeze(Mn.block),d?Kr(i,e):e.brain&&i.rng.chance(.35)&&(e.brain.counter=!0);return}n.shieldBreak&&e.arch?.id==="shield"&&e.shieldOpen<=0&&(e.shieldOpen=150,i.emit({type:"shieldOpen",id:e.id}),i.emit({type:"text",text:"방패 걷어냄",sub:"盾崩し",style:"effective",id:e.id}));const l=s.kind==="attack"&&n.heavy?1+.3*(s.value??0):1;let c=n.damage*r.dmgMul*(s.dmgBonus??1)*l,h=n.posture*r.postureMul*(s.postureBonus??1)*l;e.is("fear")&&(h*=1.5),e.is("overextended")&&(c*=1.5),R0(i,t,e,c,h,{heavy:!!(n.heavy||n.finale),interrupt:!!n.interrupt,result:r.result,atkType:n.type,knockback:n.knockback??0})}function R0(i,t,e,n,s,a){e.hp-=n,e.hitFlash=6,a.result==="effective"&&i.stats.effectiveHits++,a.result==="glance"&&(i.stats.badHits++,i.emit({type:"glance",attacker:t.id,target:e.id,pos:qi(t,e)}),i.emit({type:"text",text:"미끄러짐",sub:e.arch?.weakness==="thrust"?"갑옷 틈을 찔러라":"",style:"bad",id:e.id})),i.ps.combo++,i.ps.comboTimer=120;const r=e.hp<=0,o=hn(ge(e.pos,t.pos));if(i.emit({type:"hit",attacker:t.id,target:e.id,pos:qi(t,e),dmg:n,result:a.result,atkType:a.atkType,lethal:r,heavy:a.heavy}),r){e.hp=0,e.set("dead",1/0),e.deathKind=a.arrow?"arrow":a.atkType,i.pushBack(e,o,a.heavy?1.6:1),na(i,e,a.arrow?"arrow":a.atkType),i.freeze(Mn.heavy);return}const l=e.addPosture(s);if(bd(i,e),!e.is("finished")){if(l&&!e.is("broken")){Kr(i,e),i.freeze(Mn.heavy);return}if(!e.is("broken","overextended")){const c=!!e.arch?.heavyBody||e.attacking&&!!e.act.move?.hyperArmor;a.interrupt&&e.attackPhase==="startup"&&!(a.arrow&&c)?(e.set("hitstun",W.hitstun),i.pushBack(e,o,.5)):a.result==="glance"||c?a.heavy&&!e.attacking&&!e.arch?.isBoss&&(e.set("stagger",26),i.pushBack(e,o,.4+a.knockback*.5)):a.heavy?(e.set("stagger",W.stagger),i.pushBack(e,o,.6+a.knockback)):(e.set("hitstun",W.hitstun),i.pushBack(e,o,.35)),e.brain&&(e.brain.token=e.brain.token&&!e.is("hitstun","stagger"),e.arch&&i.rng.chance(e.arch.ai.guardChance)&&(e.brain.pendingGuard=!0),e.arch&&!a.arrow&&e.arch.ai.breakout!=="none"&&(e.poiseHits++,e.poiseTimer=90,e.poiseHits>=e.arch.ai.poise&&(e.poiseHits=0,e.brain.breakout=!0,e.brain.pendingGuard=!1,e.is("hitstun")&&(e.act.dur=Math.min(e.act.dur,8)))))}i.freeze(a.result==="effective"?Mn.effective:a.heavy?Mn.heavy:Mn.light)}}function cy(i,t,e){t.set("recoil",30),i.pushBack(t,ge(t.pos,e.pos),.5),e.set("guard",16,{value:0}),e.brain&&(e.brain.counter=!0,e.brain.guardTimer=16),i.stats.badHits++,i.freeze(Mn.deflect),i.emit({type:"deflect",defender:e.id,attacker:t.id,pos:qi(t,e)}),i.emit({type:"text",text:"튕겨냈다",sub:"적의 튕기기 — 강공격·방패 치기로 깨라",style:"bad",id:e.id})}function hy(i,t,e){const n=i.rng.chance(.5)?1:-1,s=Qs(t.yawTo(e.pos)),a=hn(ge(t.pos,e.pos));t.set("evade",20,{from:{...t.pos},to:rn(t.pos,rn(Gt(s,1.7*n),Gt(a,.4))),travel:10,side:n}),t.brain&&(t.brain.counter=!0),i.stats.badHits++,i.emit({type:"evade",id:t.id,attacker:e.id}),i.emit({type:"text",text:"회피당함",sub:"넓게 베어라",style:"bad",id:t.id})}function dy(i,t,e,n,s){t.set("recoil",n.heavy?30:24),i.pushBack(t,ge(t.pos,e.pos),.5),e.addPosture(n.posture*s.postureMul)?Kr(i,e):e.brain&&(e.brain.counter=!0),i.stats.badHits++,i.freeze(Mn.bounce),i.emit({type:"bounce",attacker:t.id,target:e.id,pos:qi(t,e)}),i.emit({type:"text",text:"튕겨남",sub:"방패엔 찌르기",style:"bad",id:e.id})}function uy(i,t,e,n,s){if(t.set("recoil",14),i.pushBack(t,ge(t.pos,e.pos),.8),e.hp-=n.damage*s.dmgMul,e.hp<=0){e.hp=0,e.set("dead",1/0),e.deathKind=n.type,na(i,e,n.type);return}e.addPosture(n.posture*s.postureMul)&&Kr(i,e),i.stats.badHits++,i.freeze(Mn.block),i.emit({type:"haft",attacker:t.id,target:e.id,pos:qi(t,e)}),i.emit({type:"text",text:"창대에 막힘",sub:"창병엔 베기",style:"bad",id:e.id})}function Kr(i,t){t.set("broken",W.brokenDur),t.posture=t.maxPosture,t.glint=null,t.brain&&(t.brain.token=!1),i.emit({type:"postureBreak",id:t.id,pos:t.pos}),i.emit({type:"text",text:"체간 붕괴",sub:"피니쉬!",style:"finisher",id:t.id})}function na(i,t,e){i.stats.kills++,i.ps.arrows.standard=Math.min(W.maxArrows.standard,i.ps.arrows.standard+1),i.gainResolve(W.resolveGain.kill),t.brain&&(t.brain.token=!1),t.glint=null,i.emit({type:"kill",victim:t.id,killer:i.player.id,cause:e}),i.liveEnemies().length===0&&i.mode==="combat"&&i.slowmo(.22,1.2)}function bd(i,t){!t.arch?.isBoss||t.phase!==1||t.hp>t.maxHp*.55||(t.phase=2,t.posture=0,t.is("finished")||t.set("stagger",60),i.emit({type:"armorShatter",id:t.id,pos:t.pos}),i.emit({type:"text",text:"갑옷 파쇄",sub:"이제 베기가 통한다",style:"warn",id:t.id}),i.slowmo(.3,.8))}function Lh(i,t,e=-1){const n=i.ps,s=i.get(n.flowTarget);if(s&&s.id!==e&&s.targetable&&s.is("overextended")&&i.tick<=n.flowUntil&&t.distTo(s)<=4)return{target:s,kind:"flow"};const a=i.get(n.hajikiTarget);if(a&&a.id!==e&&a.targetable&&a.is("recoil")&&i.tick<=n.hajikiUntil&&t.distTo(a)<=4.2)return{target:a,kind:"hajiki"};let r=null,o=1/0;for(const l of i.fighters){if(l.team!=="enemy"||l.id===e||!l.targetable)continue;const c=!l.arch?.isBoss&&l.hp<=l.maxHp*W.finishHpFrac&&l.is("stagger","guardbreak","fear","hitstun");if(!l.is("broken")&&!c)continue;const h=t.distTo(l)-l.radius,d=e>=0?W.finisherChainRange:W.finisherRange;if(h>d)continue;const u=h+t.angleTo(l.pos)*.8;u<o&&(o=u,r=l)}return r?{target:r,kind:"finisher"}:null}function kh(i,t,e,n){const s=fs[n],a=s.dur,r=hn(ge(e.pos,t.pos)),o=s.stand+e.radius*.6,l=ge(e.pos,Gt(r,o));t.set("finisher",a,{finisher:n,targetId:e.id,from:{...t.pos},to:l,travel:s.dash}),e.kb={x:0,z:0},e.vel={x:0,z:0},t.yaw=wi(r),e.set("finished",s.victimDur,{finisher:n,targetId:t.id}),e.glint=null,n!=="flow"&&(e.yaw=wi(Gt(r,-1))),e.brain&&(e.brain.token=!1);const c=n!=="flow"&&e.arch?.weakness===n;i.ps.flowTarget=-1,i.emit({type:"finisherStart",performer:t.id,victim:e.id,kind:n,weakness:c})}function fy(i,t,e,n){const s=e.arch?.weakness===n;e.hp<=0||(e.arch?.isBoss?(e.hp=Math.max(0,e.hp-e.maxHp*W.bossFinisherFrac*(s?1.2:1)),e.posture=0,e.hp<=0?(e.deathKind=n,na(i,e,n)):bd(i,e)):(e.hp=0,e.deathKind=n,na(i,e,n))),i.stats.finishers++,i.gainResolve(W.resolveGain.finisher+(s?.25:0)),i.freeze(Mn.finisher),i.slowmo(.3,.5),i.emit({type:"finisherImpact",performer:t.id,victim:e.id,kind:n,pos:e.pos});const a=n==="slash"?["일도양단","一刀両断"]:n==="thrust"?["심장 관통","心突"]:["흘려베기","流し斬り"];i.emit({type:"text",text:a[0],sub:s?`${a[1]} · 약점 마무리`:a[1],style:"finisher",id:t.id}),py(i,e.pos,s)}function py(i,t,e){for(const n of i.fighters){if(n.team!=="enemy"||!n.targetable||n.arch?.isBoss||n.is("broken","fear")||Ns(n.pos,t)>W.terrifyRadius)continue;const s=W.terrifyChance*(1-(n.arch?.ai.courage??.5)*.6)+(e?W.terrifyWeaknessBonus:0);i.rng.chance(s)&&(n.set("fear",W.fearDur),n.brain&&(n.brain.token=!1),i.emit({type:"fear",id:n.id}),i.emit({type:"text",text:"겁먹음",sub:"怯え",style:"info",id:n.id}))}}const Wr=di.seg;function my(i,t){const e=t.act,n=Math.floor((e.t-1)/Wr),s=(e.t-1)%Wr,a=i.get(i.ps.galeTargets[n]);if(!a)return{x:0,z:0};if(s===0){const l=hn(ge(a.pos,t.pos));e.from={...t.pos},e.to=rn(a.pos,Gt(l,a.radius+.9)),t.yaw=wi(l)}if(!e.from||!e.to||s>5)return{x:0,z:0};const r=Ds(s/5),o=Ds((s+1)/5);return Gt(ge(e.to,e.from),o-r)}function gy(i,t){const e=t.act,n=Math.floor((e.t-1)/Wr),s=(e.t-1)%Wr,a=i.get(i.ps.galeTargets[n]);s===di.contact-2&&a&&a.targetable&&i.emit({type:"swing",id:t.id,move:Vr.r_gale}),s===di.contact&&a&&a.targetable&&A0(i,t,a,Vr.r_gale)}function qi(i,t){return Gt(rn(i.pos,t.pos),.5)}function vy(i,t){const e=i.player,n=i.ps,s=i.buffer,a=i.tick;{const c=u=>s.pressTick.get(u)??-9999,h=u=>s.prevPressTick.get(u)??-9999,d=[c("slash"),c("thrust"),h("slash"),h("thrust")].sort((u,m)=>m-u);n.attackPressTick=d[0],n.prevAttackPressTick=d[1]}if(t.pressed.arrow1&&(n.arrowType="standard"),t.pressed.arrow2&&(n.arrowType="heavy"),t.pressed.arrow3&&(n.arrowType="fire"),t.pressed.arrowNext||t.pressed.arrowPrev){const c=["standard","heavy","fire"];n.arrowType=c[(c.indexOf(n.arrowType)+(t.pressed.arrowPrev?2:1))%c.length]}if(t.pressed.lock){const c=i.get(n.lockTarget);c&&c.targetable?n.lockTarget=null:n.lockTarget=kr(i,e,t,14)?.id??null}if(n.lockTarget!==null&&!i.get(n.lockTarget)?.targetable&&(n.lockTarget=null),!e.alive||i.mode==="victory"){e.vel={x:0,z:0};return}const r=Lh(i,e);n.finisherTarget=r?.target.id??null,n.finisherKindHint=r?.kind??null,n.softTarget=kr(i,e,t,W.softTargetRange)?.id??null;const o=W.inputBuffer,l=e.act;switch(e.vel={x:0,z:0},l.kind){case"free":if(t.pressed.standoff&&i.waves?.standoffAvailable&&i.standoff.begin(i)||Ys(i,e)||Dh(i,e,t))return;if(t.held.heal&&!t.held.guard&&!s.peek("guard",a,o)&&!s.peek("dodge",a,o)&&n.resolve>=W.healCost&&e.hp<e.maxHp){e.set("heal",W.healDur);return}if(t.held.aim)return el(i,e);if(s.consume("quickshot",a,o)&&P0(i,e))return;if(s.consume("dodge",a,o))return vi(i,e,t);if(t.held.guard)return os(i,e,Hi(i));if(s.peek("slash",a,o)||s.peek("thrust",a,o))return Aa(i,e,t);fc(i,e,t,W.runSpeed);return;case"guard":{{const c=Hi(i);c!==null&&(n.prevGuardStartTick=n.guardStartTick,n.guardStartTick=c,_d(i),yd(i,e),n.guardKeep=C0(i,e))}if(Ys(i,e))return;if(!t.held.guard&&a-n.guardStartTick>i.win(W.deflectWindow)&&a>n.guardKeep){e.set("free",1/0),fc(i,e,t,W.runSpeed);return}if(!t.held.guard&&a-n.guardStartTick>i.win(W.deflectWindow)){if(s.consume("dodge",a,o))return vi(i,e,t);if(s.peek("slash",a,o)||s.peek("thrust",a,o))return Aa(i,e,t)}if(s.consume("dodge",a,o))return _y(i,e,t);if(s.consume("slash",a,o))return S0(i),Ya(i,e,t,Pn("r_bash"),"slash",!1);if(s.peek("thrust",a,o))return s.consume("thrust",a,o),Ya(i,e,t,Pn(fd.thrust),"thrust",!0);if(t.held.aim)return el(i,e);fc(i,e,t,W.guardMoveSpeed,!0);return}case"deflect":if(Ys(i,e))return;{const c=Hi(i);if(c!==null)return os(i,e,c)}return l.t>=6&&s.consume("dodge",a,o)?vi(i,e,t):l.t>=8&&(s.peek("slash",a,o)||s.peek("thrust",a,o))?Aa(i,e,t):void 0;case"blockstun":{const c=Hi(i);if(c!==null)return os(i,e,c)}return;case"flow":return l.t>=6&&Ys(i,e)?void 0:l.t>=14&&s.consume("dodge",a,o)?vi(i,e,t):void 0;case"flowStep":if(l.t>i.win(W.flowWindow)+4){if(s.peek("slash",a,o)||s.peek("thrust",a,o))return Aa(i,e,t);{const c=Hi(i);if(c!==null)return os(i,e,c)}}return;case"attack":return xy(i,e,t);case"charge":{const c=l.button??"slash",h=kr(i,e,t,W.softTargetRange);if(h?l.targetId=h.id:an(t.move)>.2&&(e.yaw=Kn(e.yaw,wi(t.move),.1)),s.consume("dodge",a,o))return vi(i,e,t);if(!t.held[c]&&l.t>=W.chargeMin||l.t>=W.chargeMax){const d=Math.min(1,l.t/W.chargeMax),u=Pn(B_[c]);Ya(i,e,t,u,c,!1,d)}return}case"dodge":if(l.value!==1&&l.t>=3&&l.t<=14&&s.consume("dodge",a,o)){e.set("dodge",W.rollDur,{dir:l.dir,value:1});return}if(l.t>=(l.value===1?22:W.dodgeCancelFrom)){if(Ys(i,e))return;if(t.held.aim)return el(i,e);if(s.peek("slash",a,o)||s.peek("thrust",a,o))return Aa(i,e,t);if(t.held.guard&&s.peek("guard",a,o))return os(i,e,Hi(i))}return;case"aim":return yy(i,e,t);case"quickshot":if(l.t>=12){if(s.peek("slash",a,o)||s.peek("thrust",a,o))return Aa(i,e,t);if(s.consume("dodge",a,o))return vi(i,e,t)}return;case"finisher":if(l.t>=W.finisherChainFrom){const c=Lh(i,e,l.targetId??-1);if(c&&(s.peek("slash",a,o)||s.peek("thrust",a,o))){const h=Ll(i);c.kind==="hajiki"?Pl(i,e,c.target,!0):kh(i,e,c.target,c.kind==="flow"?"flow":h),i.emit({type:"text",text:"연쇄 피니쉬",sub:"連殺",style:"finisher",id:e.id});return}if(l.t>=l.dur-12&&s.consume("dodge",a,o))return vi(i,e,t)}return;case"issen":if(l.t>=l.dur-12){if(Ys(i,e))return;if(s.consume("dodge",a,o))return vi(i,e,t);if(s.peek("guard",a,o))return os(i,e,Hi(i))}return;case"recoil":if(l.t>=W.recoilCancel){if(s.peek("guard",a,o))return os(i,e,Hi(i));if(s.consume("dodge",a,o))return vi(i,e,t)}return;case"hitstun":return l.t>=10&&s.consume("dodge",a,o)?vi(i,e,t):void 0;case"heal":(t.pressed.dodge||t.pressed.guard)&&e.set("free",1/0);return;default:return}}function fc(i,t,e,n,s=!1){const a=e.move,r=Math.min(1,an(a));t.vel=Gt(a,n*r);const o=i.get(i.ps.lockTarget);if(o&&o.targetable){if(i.faceToward(t,o.pos,W.playerTurnRate),r>.1){const l=t.forward(),c=(a.x*l.x+a.z*l.z)/Math.max(1e-6,an(a)),h=c>=0?W.strafeSpeed+(1-W.strafeSpeed)*c:W.strafeSpeed+(W.backSpeed-W.strafeSpeed)*-c;t.vel=Gt(t.vel,s?Math.max(.85,h):h)}}else if(s){const l=i.get(i.ps.softTarget);l?i.faceToward(t,l.pos,.2):r>.1&&(t.yaw=Kn(t.yaw,wi(a),.15))}else r>.1&&(t.yaw=Kn(t.yaw,wi(a),an(t.gait)>3?W.runTurnRate:W.playerTurnRate))}function kr(i,t,e,n){const s=i.get(i.ps.lockTarget);if(s&&s.targetable&&t.distTo(s)<n+4)return s;const a=an(e.move)>.25?hn(e.move):t.forward();let r=null,o=1/0;for(const l of i.fighters){if(l.team!=="enemy"||!l.targetable)continue;const c=ge(l.pos,t.pos),h=an(c)-l.radius;if(h>n)continue;const d=Math.abs(Math.atan2(a.x*c.z-a.z*c.x,a.x*c.x+a.z*c.z));if(d>Math.PI*.6&&h>1.8)continue;const u=h*(1+d*1.3);u<o&&(o=u,r=l)}return r}function Ll(i){const t=W.inputBuffer,e=i.buffer.pressTick.get("slash")??-1,n=i.buffer.pressTick.get("thrust")??-1,s=i.buffer.peek("slash",i.tick,t),a=i.buffer.peek("thrust",i.tick,t),r=s&&a?n>e?"thrust":"slash":a?"thrust":"slash";return i.buffer.consume("slash",i.tick,t),i.buffer.consume("thrust",i.tick,t),r}function Ys(i,t){const e=W.inputBuffer;if(!i.buffer.peek("slash",i.tick,e)&&!i.buffer.peek("thrust",i.tick,e))return!1;const n=Lh(i,t);if(!n)return!1;const s=Ll(i);return n.kind==="hajiki"?Pl(i,t,n.target,!0):n.kind==="flow"?kh(i,t,n.target,"flow"):kh(i,t,n.target,s),!0}function Dh(i,t,e){const n=i.ps,s=i.buffer.pressTick.get("slash")??-99,a=i.buffer.pressTick.get("thrust")??-999,r=Math.abs(s-a)<=3&&i.tick-Math.max(s,a)<=4;if(!(e.pressed.gale||r))return!1;if(n.resolve<W.galeCost)return e.pressed.gale&&i.emit({type:"text",text:"결의 부족",style:"bad",id:t.id}),!1;const o=i.fighters.filter(l=>l.team==="enemy"&&l.targetable&&t.distTo(l)<10).sort((l,c)=>t.distTo(l)-t.distTo(c)).slice(0,3);return o.length===0?!1:(i.buffer.clear("slash"),i.buffer.clear("thrust"),n.resolve-=W.galeCost,n.galeTargets=o.map(l=>l.id),t.set("gale",Wr*o.length+12),i.slowmo(.5,.6),i.emit({type:"gale",id:t.id}),i.emit({type:"text",text:"질풍참",sub:"疾風斬",style:"issen",id:t.id}),!0)}function Aa(i,t,e){const n=Ll(i);Ya(i,t,e,Pn(fd[n]),n,!0)}function Ya(i,t,e,n,s,a,r=0){const o=i.ps,l=kr(i,t,e,W.softTargetRange);let c=n.lunge*.3;const h=n.trackUntil?.7:3.2;let d;if(l){t.yaw=Kn(t.yaw,t.yawTo(l.pos),h);const g=Ns(t.pos,l.pos)-t.radius-l.radius;c=Math.max(0,Math.min(n.lunge,g-v0(n)))}else an(e.move)>.2&&(t.yaw=Kn(t.yaw,wi(e.move),h),d=hn(e.move));let u=1,m=1;i.tick<=o.dodgeCounterUntil&&(u*=1.6,m*=1.25,o.dodgeCounterUntil=-1,i.emit({type:"text",text:"회피 반격",style:"info",id:t.id})),l&&l.id===o.riposteTarget&&i.tick<=o.riposteUntil&&(u*=2,o.riposteUntil=-1),t.set("attack",n.startup+n.active+n.recovery,{move:n,hit:new Set,targetId:l?.id,dir:d,lunge:c,opener:a,button:s,value:r,postureBonus:u,dmgBonus:m})}function xy(i,t,e){const n=t.act,s=n.move,a=i.buffer,r=i.tick,o=W.inputBuffer;if(!(n.opener&&n.t<=4&&Dh(i,t,e))){if(e.pressed.guard&&n.t<s.startup-1&&s.id!=="r_bash")return os(i,t,Hi(i));if(n.button&&!s.heavy&&s.id!=="r_bash"&&n.t===s.startup+s.active+W.chargeCheck&&e.held[n.button]&&!a.peek(n.button,r,o)){t.set("charge",1/0,{button:n.button,targetId:n.targetId});return}if(n.t>=s.chainFrom){if(Ys(i,t)||Dh(i,t,e))return;const l=a.peek("slash",r,o),c=a.peek("thrust",r,o);if(l||c){const h=l&&c?Ll(i):l?"slash":"thrust",d=s.next?.[h];if(d){a.consume(h,r,o),Ya(i,t,e,Pn(d),h,!1);return}if(n.t>=s.cancelFrom+4){a.consume(h,r,o),Ya(i,t,e,Pn(fd[h]),h,!0);return}}}if(n.t>=s.cancelFrom){if(a.consume("dodge",r,o))return vi(i,t,e);if(a.peek("guard",r,o)&&e.held.guard)return os(i,t,Hi(i));if(e.held.aim)return el(i,t);if(a.consume("quickshot",r,o)&&P0(i,t))return}}}function Hi(i){const t=i.buffer.pressTick.get("guard");return t===void 0||!i.buffer.consume("guard",i.tick,W.inputBuffer)?null:t}function C0(i,t){if(!i.settings.forgiving)return-1;let e=1/0;for(const n of i.fighters){if(n.team!=="enemy"||!n.alive)continue;const s=qr(i,n),a=n.act.move;a&&n.act.kind==="attack"&&!a.projectile&&n.distTo(t)>a.shape.range+a.lunge+1.5||s!==null&&s<=W.telegraphLead&&s<e&&n.distTo(t)<6&&(e=s)}return e===1/0?-1:i.tick+Math.ceil(e)+2}function os(i,t,e){const n=i.ps;n.prevGuardStartTick=n.guardStartTick,n.guardStartTick=e??-9999,e!==null?(_d(i),yd(i,t),n.guardKeep=C0(i,t)):n.guardMashed=!1,t.set("guard",1/0)}function vi(i,t,e){const n=an(e.move)>.2?hn(e.move):Gt(t.forward(),-1);i.ps.dodgePressTick=i.tick,t.set("dodge",W.dodgeDur,{dir:n}),i.ps.draw=0}function _y(i,t,e){S0(i);const n=Qs(t.yaw),a=e.move.x*n.x+e.move.z*n.z<-.2?-1:1;t.set("flowStep",W.flowStepDur,{side:a,dir:Gt(n,a)})}function el(i,t){const e=i.ps;(i.tick-e.lastDodgeEnd<20||t.is("dodge"))&&(e.dodgeAimSlowmo=W.dodgeAimSlowmoSec),e.draw=0,t.set("aim",1/0)}function yy(i,t,e){const n=i.ps;if(!e.held.aim){n.draw=0,n.focusing=!1,n.dodgeAimSlowmo=0,t.set("free",1/0);return}if(i.buffer.consume("dodge",i.tick,W.inputBuffer))return n.focusing=!1,vi(i,t,e);t.yaw=e.camYaw,t.vel=Gt(e.move,W.aimMoveSpeed*Math.min(1,an(e.move))),n.focusing=!!(e.held.focus||e.held.guard)&&n.resolve>.02,!!(e.held.slash||e.held.fire)?n.arrows[n.arrowType]>0?n.draw++:(e.pressed.slash||e.pressed.fire)&&i.emit({type:"text",text:"화살이 없다",style:"bad",id:t.id}):n.draw>0&&(n.draw>=8&&W_(i,t,e,n.draw),n.draw=0)}function P0(i,t){if(i.ps.arrows.standard<=0)return i.emit({type:"text",text:"화살이 없다",style:"bad",id:t.id}),!1;const e=kr(i,t,i.input,28);return e&&(t.yaw=Kn(t.yaw,t.yawTo(e.pos),.6)),t.set("quickshot",W.quickshotDur,{targetId:e?.id}),!0}function My(i,t){const e=t.arch?.ai.cooldown??[60,120];return{token:!1,cooldown:Math.round(i.rng.range(e[0]*.5,e[1])),strafeDir:i.rng.chance(.5)?1:-1,strafeTimer:Math.round(i.rng.range(60,180)),plan:null,guardTimer:0,pendingGuard:!1,counter:!1,aware:!0,slot:0,rangedCooldown:Math.round(i.rng.range(60,140)),breakout:!1,post:0,held:0,passed:0,posted:!1,drift:0,reach:0,gaitPace:i.rng.range(.88,1.1)}}function Xa(i){return i.player.is("finisher","issen","gale")}function Ih(i,t){if(Xa(i))return!1;if(t.arch?.ai.ranged||t.brain?.token)return!0;const e=i.fighters.filter(a=>a!==t&&a.team==="enemy"&&a.targetable&&a.brain&&!a.arch.ai.ranged),n=e.some(a=>a.arch.isBoss)||t.arch?.isBoss?1:W.maxAttackers;return e.filter(a=>a.brain.token||a.is("attack")&&!a.act.move?.feint).length>=n?!1:(t.brain.token=!0,!0)}function Yr(i,t,e){if(e.feint)return!0;const n=e.startup+(e.projectile?M0(e,t.distTo(i.player)):0);if(i.tick+n-1<i.ps.mercyUntil)return!1;const s=i.lastEnemyContact,a=!!e.projectile,r=i.blowCount>0&&i.blowCount%3===0?W.restBeat:0,o=!!i.get(s.id)?.arch?.ai.ranged;if(s.id!==t.id&&i.tick+n-1-s.tick<(a!==o?W.arrowSpacing:W.attackSpacing)+r)return!1;for(const l of i.fighters){if(l===t||l.team!=="enemy")continue;const c=qr(i,l)??(l.alive&&l.act.kind==="attack"&&l.act.move&&!l.act.move.feint&&!l.act.move.projectile?l.act.move.startup-l.act.t:null);if(c!==null&&Math.abs(n-c)<(a!==!!l.arch?.ai.ranged?W.arrowSpacing:W.attackSpacing))return!1}return!0}function fr(i,t,e){return Yr(i,t,e)?(Za(i,t,e),!0):!1}function by(i){const t=i.player,e=i.fighters.filter(n=>n.team==="enemy"&&n.targetable&&n.brain);if(e.length!==0&&i.mode!=="standoff"){if(i.mode!=="combat"){for(const n of e)n.vel={x:0,z:0},n.is("free")&&i.faceToward(n,t.pos,n.arch.turnRate);return}wy(i,e),Ey(i,e),e.forEach((n,s)=>{n.brain.slot=s,Sy(i,n)})}}function wy(i,t){const e=i.player,n=t.filter(l=>!l.arch.ai.ranged&&l.brain.aware),s=n.filter(l=>l.brain.token||l.is("attack")&&!l.act.move?.feint),a=n.find(l=>l.arch.isBoss),r=a?1:W.maxAttackers;if(a){!a.brain.token&&a.is("free")&&a.brain.cooldown<=0&&(a.brain.token=!0);return}if(s.length>=r||!e.alive)return;n.filter(l=>!l.brain.token&&l.brain.cooldown<=0&&l.is("free","guard")).sort((l,c)=>l.distTo(e)-l.brain.passed*.02-(c.distTo(e)-c.brain.passed*.02)).forEach((l,c)=>{c<r-s.length?(l.brain.token=!0,l.brain.held=0,l.brain.passed=0):l.brain.passed++})}function Sy(i,t){const e=t.brain,n=t.arch,s=i.player;if(e.cooldown>0&&e.cooldown--,e.rangedCooldown>0&&e.rangedCooldown--,t.vel={x:0,z:0},n.id==="dummy"){t.hp<t.maxHp*.5&&(t.hp=t.maxHp);return}const a=t.act,r=t.distTo(s),o=t.gapTo(s),l=n.speed*(n.isBoss&&t.phase===2?1.2:1);switch(a.kind){case"attack":{const p=a.move,v=p.startup+p.active+Math.floor(p.recovery*.35);if(a.t!==v)return;if(p.next?.slash)s.targetable&&o<Pn(p.next.slash).shape.range+.8&&i.rng.chance(n.ai.comboChance)&&!Xa(i)&&fr(i,t,Pn(p.next.slash))||(e.token=!1,e.cooldown=Math.round(i.rng.range(n.ai.cooldown[0],n.ai.cooldown[1])*(1.4-n.ai.aggression))+(n.isBoss&&i.settings.forgiving?26:0));else if(p.feint&&e.token&&o<3&&!Xa(i)){const E=Ao(i,t,o,!0);E&&fr(i,t,E)}return}case"guard":if(i.faceToward(t,s.pos,n.turnRate),t.vel=Gt(Qs(t.yaw),e.strafeDir*l*.25),--e.guardTimer<=0)t.set("free",1/0);else if(e.counter&&(s.is("recoil")||s.attackPhase==="recovery")&&o<2.8&&Ih(i,t)){e.counter=!1;const p=Ao(i,t,o,!1);p&&fr(i,t,p)}return;case"fear":{const p=hn(ge(t.pos,s.pos));t.vel=Gt(p,l*.55),i.faceToward(t,s.pos,n.turnRate);return}case"free":break;default:return}if(!s.targetable){i.faceToward(t,s.pos,n.turnRate*.5);return}if(i.faceToward(t,s.pos,n.turnRate),!e.aware){r>7.5&&(t.vel=Gt(hn(ge(s.pos,t.pos)),l*.35));return}if(e.breakout)return e.breakout=!1,Ty(i,t,o);if(e.pendingGuard){e.pendingGuard=!1,t.set("guard",1/0),e.guardTimer=Math.round(i.rng.range(50,100));return}if(n.ai.guardChance>0&&(!e.token||n.isBoss)&&s.attackPhase==="startup"&&o<2.6&&i.rng.chance(n.ai.guardChance*.25)){t.set("guard",1/0,{value:n.isBoss&&i.rng.chance(.5)?1:0}),e.guardTimer=Math.round(i.rng.range(40,80));return}if(n.ai.ranged)return Ay(i,t,o,l);const c=Xa(i);if(e.token&&!c){if(e.counter){e.counter=!1;const v=Ao(i,t,o,!1);if(v&&o<=v.shape.range+.2&&fr(i,t,v))return}if(!e.plan){const v=Ao(i,t,o,!1,!0);e.plan=v?.id??null}const p=e.plan?Pn(e.plan):null;if(p?.projectile){const v=n.moves.find(E=>E.move===p.id);if(e.plan=null,o>=v.minRange-.5&&o<=v.maxRange&&Yr(i,t,p))return Za(i,t,p)}else if(p){const v=(p.shape.kind==="line",p.shape.range),E=Math.max(.3,v*.8+(p.lunge>2?p.lunge*.6:0));if(o<=E+(e.held>0?.55:0)){if(o<=E+.1&&fr(i,t,p)){e.plan=null,e.held=0;return}if(++e.held>W.tokenPatience){e.held=0,e.plan=null,e.token=!1,e.cooldown=Math.round(i.rng.range(30,60));return}const M=Oa(Math.atan2(t.pos.x-s.pos.x,t.pos.z-s.pos.z)-e.post);M>.45?e.strafeDir=1:M<-.45&&(e.strafeDir=-1);const w=Math.max(-1,Math.min(1,(o-E*.8)*2));t.vel=rn(Gt(Qs(t.yaw),e.strafeDir*l*.26),Gt(hn(ge(s.pos,t.pos)),w*l*.25)),pc(i,t);return}e.held=0;const y=o>3.2&&s.speed>3?Math.max(1,Math.min(i.settings.forgiving?5:5.8,l*1.6)/l):1;t.vel=Gt(hn(ge(s.pos,t.pos)),l*e.gaitPace*y),pc(i,t);return}}--e.strafeTimer<=0&&(e.strafeTimer=Math.round(i.rng.range(70,190)),e.strafeDir=e.strafeDir===1?-1:1,e.drift=i.rng.range(-.3,.3),e.reach=i.rng.range(-.5,.7));const h=n.ai.preferredRange+1.7+e.reach,d=rn(s.pos,Gt(Rl(e.post+e.drift),h)),u=ge(d,t.pos),m=an(u),g=Math.atan2(t.pos.x-s.pos.x,t.pos.z-s.pos.z),_=Oa(e.post+e.drift-g),f=l*e.gaitPace*(r>h+3?.9:m>1.2?.55:m>.35?.35:0);if(f>0){const p=Gt(Qs(Math.atan2(-Math.sin(g),-Math.cos(g))),Math.sign(_)),v=Math.abs(_)>.35&&r<h+2?rn(Gt(p,1),Gt(hn(ge(s.pos,t.pos)),Math.max(-1,Math.min(1,r-h)))):u;t.vel=Gt(hn(v),f)}pc(i,t)}function pc(i,t){for(const s of i.fighters){if(s===t||s.team!=="enemy"||!s.targetable)continue;const a=ge(t.pos,s.pos),r=an(a);r<2.1&&r>.001&&(t.vel=rn(t.vel,Gt(a,(2.1-r)/r*1.5)))}const e=t.arch.speed*1.1,n=an(t.vel);n>e&&(t.vel=Gt(t.vel,e/n))}function Ey(i,t){const e=i.player,n=t.filter(m=>!m.arch.ai.ranged&&m.arch.id!=="dummy");if(n.length===0)return;let s=0,a=0;for(const m of n){const g=m.distTo(e)||1;s+=(m.pos.x-e.pos.x)/g,a+=(m.pos.z-e.pos.z)/g}const r=Math.hypot(s,a)/n.length,o=Math.atan2(s,a);Number.isNaN(i.fanMid)?i.fanMid=r>.2?o:e.yaw:i.fanMid=Oa(i.fanMid+Oa(o-i.fanMid)*.1*r);const l=i.fanMid,c=m=>Oa(Math.atan2(m.pos.x-e.pos.x,m.pos.z-e.pos.z)-l)+(m.brain.posted?Oa(m.brain.post-l)*.7:0),h=[...n].sort((m,g)=>c(m)-c(g)||m.id-g.id),d=h.length,u=d>1?Math.min(.95,i.settings.fan/(d-1)):0;h.forEach((m,g)=>{m.brain.post=l+(g-(d-1)/2)*u,m.brain.posted=!0})}const Oa=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ty(i,t,e){const n=t.brain,s=i.player;switch(t.arch.ai.breakout){case"parry":t.set("guard",1/0,{value:1}),n.guardTimer=50,n.counter=!0,i.emit({type:"text",text:"튕기기 자세",sub:"강공격·방패 치기로 깨라",style:"warn",id:t.id});return;case"backstep":{const a=hn(ge(t.pos,s.pos));t.set("evade",20,{from:{...t.pos},to:rn(t.pos,Gt(a,2.2)),travel:12,side:1}),n.counter=Ih(i,t);return}case"bash":e<4.5&&Yr(i,t,Pn("sh_charge"))&&Ih(i,t)&&Za(i,t,Pn("sh_charge"));return;default:return}}function Ay(i,t,e,n){const s=t.brain,a=i.player,r=t.arch,o=hn(ge(a.pos,t.pos));if(e<2&&s.cooldown<=0&&!Xa(i)&&Yr(i,t,Pn("ac_knife")))return s.cooldown=Math.round(i.rng.range(r.ai.cooldown[0],r.ai.cooldown[1])),Za(i,t,Pn("ac_knife"));if(e<6){t.vel=Gt(o,-n*.8);return}const l=i.fighters.filter(c=>c.team==="enemy"&&c.targetable&&c.is("attack")&&c.act.move?.projectile==="arrow").length;if(s.rangedCooldown<=0&&l<W.maxShooters&&!Xa(i)&&Yr(i,t,Pn("ac_shot")))return s.rangedCooldown=Math.round(i.rng.range(r.ai.cooldown[0],r.ai.cooldown[1])+i.rng.range(0,45)),Za(i,t,Pn("ac_shot"));e>r.ai.preferredRange+4?t.vel=Gt(o,n*.6):t.vel=Gt(Qs(t.yaw),s.strafeDir*n*.3),--s.strafeTimer<=0&&(s.strafeTimer=Math.round(i.rng.range(90,200)),s.strafeDir=s.strafeDir===1?-1:1)}function Ao(i,t,e,n,s=!1){const a=t.arch,r=a.moves.filter(l=>{const c=Pn(l.move);return c.projectile&&l.move==="ac_shot"||(n||i.settings.forgiving)&&c.feint||c.feint&&!i.rng.chance(a.ai.feintChance*4)||l.move==="ro_lunge"&&i.settings.forgiving&&i.waves?.index===0&&i.stats.deflects===0&&i.stats.time<25?!1:s?e>=l.minRange-.5:e>=l.minRange-.5&&e<=l.maxRange+.5});if(r.length===0)return null;const o=r.map(l=>l.weight*(e>=l.minRange&&e<=l.maxRange?2:1));return Pn(r[i.rng.weighted(o)].move)}function Za(i,t,e){const n=i.player,s=t.brain,a=t.arch;t.yaw=Kn(t.yaw,t.yawTo(n.pos),.6);const r=t.gapTo(n),o=Math.max(0,Math.min(e.lunge,r-v0(e)));t.set("attack",e.startup+e.active+e.recovery,{move:e,hit:new Set,targetId:n.id,lunge:o}),!e.next?.slash&&!e.feint&&(s.token=!1,s.cooldown=Math.round(i.rng.range(a.ai.cooldown[0],a.ai.cooldown[1])*(1.4-a.ai.aggression)))}const mc=18;class Ry{failed=!1;phase="done";leaderId=-1;t=0;strikeAt=0;feints=[];held=!1;everHeld=!1;kills=0;struck=new Set;impact=mc;get active(){return this.phase!=="done"}begin(t){const e=t.player,n=t.liveEnemies().filter(a=>!a.arch?.ai.ranged);if(n.length===0||!e.free)return!1;n.sort((a,r)=>a.distTo(e)-r.distTo(e));const s=n[0];this.leaderId=s.id,this.phase="approach",this.t=0,this.kills=0,this.struck.clear(),this.held=!1,this.everHeld=!1,t.mode="standoff",t.waves&&(t.waves.standoffAvailable=!1),e.set("standoff",1/0),e.yaw=e.yawTo(s.pos);for(const a of t.liveEnemies())a.set("free",1/0),a.vel={x:0,z:0};return t.emit({type:"standoff",phase:"begin",id:s.id}),t.emit({type:"text",text:"대치",sub:"베기를 누른 채 기다려라 — 달려드는 순간 떼라",style:"info",id:e.id}),!0}update(t,e){const n=t.player,s=t.get(this.leaderId);if(this.t++,n.vel={x:0,z:0},(!s||!s.alive)&&this.phase!=="between")return this.end(t);switch(e.held.slash&&(this.held=!0,this.everHeld=!0),this.phase){case"approach":{const a=s,r=ge(n.pos,a.pos),o=Math.hypot(r.x,r.z);if(n.yaw=n.yawTo(a.pos),a.yaw=a.yawTo(n.pos),o>6.5?a.vel=Gt(hn(r),4.2):a.vel={x:0,z:0},a.act={kind:"free",t:0,dur:1/0},o<=6.6||this.t>90){a.vel={x:0,z:0},this.phase="tension",this.t=0,this.strikeAt=Math.round(t.rng.range(110,260)),this.feints=[];const l=t.rng.chance(.4)?2:t.rng.chance(.7)?1:0;for(let c=0;c<l;c++)this.feints.push(Math.round(t.rng.range(45,this.strikeAt-30)))}return}case"tension":{const a=s;if(a.vel={x:0,z:0},this.feints.includes(this.t)&&(a.set("standoff",22,{value:2}),t.emit({type:"standoff",phase:"feint",id:a.id})),e.released.slash&&this.everHeld)return this.fail(t,a,"성급했다");if(this.t>=this.strikeAt){if(!this.held||!e.held.slash)return this.fail(t,a,"베기를 누르고 있어야 한다");this.charge(t,a)}return}case"strike":{const a=s;return(this.kills===0?e.released.slash:e.pressed.slash)?this.t>=this.impact-t.win(W.standoffStrikeWindow)&&this.t<=this.impact+2?this.win(t,a):this.fail(t,a,"너무 일렀다"):this.t>this.impact+2?this.fail(t,a,"늦었다"):void 0}case"punish":{this.t>=this.impact&&s&&(this.end(t),_l(t,s,n,W.standoffFailDamage*(t.settings.forgiving&&!t.stats.standoffKills&&!this.failed?.3:1),!0,"standoff"),this.failed=!0);return}case"between":{if(this.t<46)return;if(this.kills>=W.standoffChainMax)return this.end(t);const a=t.liveEnemies().filter(r=>!r.arch?.ai.ranged&&!r.arch?.isBoss&&!this.struck.has(r.id)&&r.distTo(n)<14).sort((r,o)=>r.distTo(n)-o.distTo(n))[0];if(!a)return this.end(t);this.leaderId=a.id,n.yaw=n.yawTo(a.pos),this.charge(t,a);return}default:return}}charge(t,e,n="strike"){const s=t.player,a=hn(ge(s.pos,e.pos)),r=ge(s.pos,Gt(a,1.5));e.yaw=e.yawTo(s.pos),e.set("standoff",mc+30,{value:1,from:{...e.pos},to:r,travel:mc}),e.glint={color:"blue",t:0},this.phase=n,this.t=0,n==="strike"&&t.emit({type:"standoff",phase:"strike",id:e.id})}win(t,e){const n=t.player;Pl(t,n,e,!1,!0),this.kills++,this.struck.add(e.id),e.arch?.isBoss&&(this.kills=W.standoffChainMax),this.phase="between",this.t=0,t.emit({type:"standoff",phase:"win",id:e.id})}fail(t,e,n){if(t.emit({type:"standoff",phase:"fail",id:e.id}),t.emit({type:"text",text:"대치 실패",sub:n,style:"bad",id:t.player.id}),this.phase==="strike"){this.phase="punish";return}this.charge(t,e,"punish")}end(t){this.phase="done",t.mode==="standoff"&&(t.mode="combat");const e=t.player;e.is("standoff")&&e.set("free",1/0);for(const n of t.liveEnemies())n.is("standoff")&&n.set("free",1/0),n.brain&&(n.brain.aware=!0,n.brain.cooldown=Math.min(n.brain.cooldown,40));t.waves?.engage(t)}}class zu{tick=0;fighters=[];projectiles=[];player;ps;buffer=new U_;rng;settings={windowScale:1,invincible:!1,enemyDamage:1,forgiving:!1,fan:2.4,fullWaves:!0};lastEnemyContact={tick:-9999,id:-1};blowCount=0;fanMid=NaN;lastBlow=null;stats={deflects:0,flows:0,issens:0,maxIssenChain:0,finishers:0,headshots:0,kills:0,perfectDodges:0,effectiveHits:0,badHits:0,standoffKills:0,damageTaken:0,time:0};mode="combat";waves=null;standoff;hitstop=0;alpha=0;timeScale=1;input=ud();events=[];eventTicks=[];freezeA0=0;freezeT=0;slowmos=[];acc=0;pending={pressed:{},released:{}};nextId=1;nextProjectileId=1;seen=new Set;constructor(t=20260929){this.rng=new D_(t),this.player=new Uu(this.nextId++,"player",null,{x:0,z:0},0,100,W.playerMaxPosture,.4),this.fighters.push(this.player),this.ps={resolve:1,arrows:{...W.maxArrows},arrowType:"standard",guardStartTick:-9999,prevGuardStartTick:-9999,attackPressTick:-9999,prevAttackPressTick:-9999,dodgePressTick:-9999,lastDodgeEnd:-9999,dodgeCounterUntil:-1,riposteTarget:-1,riposteUntil:-1,hajikiTarget:-1,hajikiUntil:-1,flowTarget:-1,flowUntil:-1,issenChain:0,issenChainUntil:-1,draw:0,focusing:!1,dodgeAimSlowmo:0,lockTarget:null,softTarget:null,finisherTarget:null,finisherKindHint:null,galeTargets:[],combo:0,comboTimer:0,perfectDodgeTick:-1,lastPerfectDodgeTick:-9999,lastDeflectTick:-9999,struckTick:-9999,mercyUntil:-1,guardHeat:0,guardHeatTick:0,guardMashed:!1,guardKeep:-1},this.standoff=new Ry}spawn(t,e,n){const s=Ah[t],a=new Uu(this.nextId++,"enemy",s,e,n??this.player.yawTo(e)+Math.PI,s.hp,s.posture,s.radius);return a.yaw=n??Math.atan2(this.player.pos.x-e.x,this.player.pos.z-e.z),a.prevYaw=a.yaw,a.size=t==="armored"?1.14:t==="boss"?1.25:t==="duelist"?.96:1,a.brain=My(this,a),this.fighters.push(a),a}get(t){if(!(t==null||t<0))return this.fighters.find(e=>e.id===t)}enemies(){return this.fighters.filter(t=>t.team==="enemy")}liveEnemies(){return this.fighters.filter(t=>t.team==="enemy"&&t.alive)}removeCorpses(){for(let t=this.fighters.length-1;t>=0;t--){const e=this.fighters[t];e.team==="enemy"&&!e.alive&&this.fighters.splice(t,1)}for(let t=this.projectiles.length-1;t>=0;t--)this.projectiles[t].stuckTo!==void 0&&this.projectiles.splice(t,1)}newProjectileId(){return this.nextProjectileId++}emit(t){this.events.push(t),this.eventTicks.push(this.tick)}drainEvents(){const t=this.events;return this.events=[],this.eventTicks=[],t}drainTimedEvents(){const t=this.events.map((e,n)=>({ev:e,tick:this.eventTicks[n]}));return this.events=[],this.eventTicks=[],t}get displayTick(){return this.tick-1+this.alpha}slowmo(t,e){this.slowmos.push({scale:t,left:e})}freeze(t){this.hitstop=Math.max(this.hitstop,t)}win(t){return Math.round(t*this.settings.windowScale)}update(t,e){t=Math.min(t,.1);for(const r in e.pressed)e.pressed[r]&&(this.pending.pressed[r]=!0);for(const r in e.released)e.released[r]&&(this.pending.released[r]=!0);const n=this.hitstop>0;let s=1;for(const r of this.slowmos)n||(r.left-=t),s=Math.min(s,r.scale);this.slowmos=this.slowmos.filter(r=>r.left>0),this.ps.focusing&&(s=Math.min(s,W.focusScale),this.ps.resolve=Math.max(0,this.ps.resolve-W.focusDrainPerSec*t),this.ps.resolve<=0&&(this.ps.focusing=!1)),this.ps.dodgeAimSlowmo>0&&this.player.act.kind==="aim"&&(s=Math.min(s,.4),n||(this.ps.dodgeAimSlowmo-=t)),this.timeScale=s,n&&(s=1),this.stats.time+=t,this.acc+=t*s,this.hitstop>0&&(this.freezeT+=t*s);let a=0;for(;this.acc>=qn&&a<8;){this.acc-=qn;const r=this.hitstop>0,o={...e,pressed:a===0?this.pending.pressed:{},released:a===0?this.pending.released:{}};this.step(o),a===0&&(this.pending={pressed:{},released:{}}),a++,!r&&this.hitstop>0?(this.freezeA0=Math.min(1,this.acc/qn),this.freezeT=0,this.acc-=qn):r&&this.hitstop===0&&(this.acc+=qn)}return a===8&&(this.acc=0),this.alpha=this.hitstop>0?Math.min(1,this.freezeA0+this.freezeT/qn):Math.min(1,Math.max(0,this.acc/qn)),a}get simClock(){return(this.tick+this.alpha)*qn}step(t){if(this.input=t,this.buffer.record(t,this.tick),ay(this,t),this.hitstop>0){this.hitstop--;return}this.tick++;for(const e of this.fighters)e.prevPos={...e.pos},e.prevYaw=e.yaw;this.mode==="standoff"?this.standoff.update(this,t):vy(this,t),by(this);for(const e of this.fighters)this.stepFighter(e);for(const e of this.fighters)e.alive&&(e.act.kind==="attack"?ey(this,e):e.act.kind==="gale"&&gy(this,e));q_(this),this.separate(),this.waves?.update(this),this.ps.comboTimer>0&&--this.ps.comboTimer===0&&(this.ps.combo=0)}stepFighter(t){if(t.age++,t.hitFlash>0&&t.hitFlash--,t.glint&&++t.glint.t>36&&(t.glint=null),t.shieldOpen>0&&t.shieldOpen--,!t.alive){t.deadTicks++,t.act.kind==="finished"&&(t.act.t++,t.act.t>=t.act.dur&&t.set("dead",1/0)),t.kb=Gt(t.kb,.85),t.pos=rn(t.pos,Gt(t.kb,qn));return}if(t.burning>0&&!t.is("finished")&&(t.burning--,t.burning%20===0&&(t.hp-=W.burnDps/3,t.hitFlash=4,t.hp<=0))){t.hp=0,t.set("dead",1/0),t.deathKind="burn",na(this,t,"burn");return}t.regenPosture();const e=t.act;e.t++;let n={x:0,z:0};switch(e.kind){case"free":case"guard":case"aim":case"heal":case"fear":{const r=ge(t.vel,t.gait),o=an(r),l=e.kind==="guard"||an(t.vel)>.2*an(t.gait)?W.accel:W.brake+W.brakeRun*an(t.gait);t.gait=o<=l?{...t.vel}:rn(t.gait,Gt(r,l/o)),n=Gt(t.gait,qn);break}default:{n=j_(this,t);const r=Gt(n,1/qn),o=an(r);t.gait=o>2.5?Gt(r,2.5/o):r}}const s=Gt(t.kb,qn);t.kb=Gt(t.kb,.84),an(t.kb)<.05&&(t.kb={x:0,z:0});const a=rn(n,s);t.pos=rn(t.pos,a),t.speed=an(a)/qn,e.t>=e.dur&&this.endAction(t)}endAction(t){const e=t.act.kind;if(e==="broken"&&(t.posture=t.maxPosture*.4),e==="dodge"&&(this.ps.lastDodgeEnd=this.tick),e==="finished"){if(t.hp<=0){t.set("dead",1/0);return}t.set("stagger",30);return}if(e==="heal"&&t.isPlayer){const n=t.maxHp*W.healFrac;t.hp=Math.min(t.maxHp,t.hp+n),this.ps.resolve=Math.max(0,this.ps.resolve-W.healCost),this.emit({type:"heal",id:t.id,amount:n})}if(t.set("free",1/0),t.isPlayer){if(this.input.held.aim)t.set("aim",1/0);else if(this.input.held.guard){const n=this.buffer.pressTick.get("guard")??-9999,s=this.buffer.consume("guard",this.tick,W.inputBuffer);t.set("guard",1/0),this.ps.prevGuardStartTick=this.ps.guardStartTick,this.ps.guardStartTick=s?n:-9999,s?(_d(this),yd(this,t)):this.ps.guardMashed=!1}}}separate(){const t=this.fighters.filter(e=>e.alive&&!e.is("finished","finisher","issen","flow","gale"));for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],a=t[n],r=Ns(s.pos,a.pos),o=s.radius+a.radius+(s.isPlayer||a.isPlayer?.08:.2)+Math.max(0,s.size-1,a.size-1)*.5;if(r<o&&r>1e-4){const l=Gt(hn(ge(a.pos,s.pos)),(o-r)*.5),c=s.isPlayer&&s.is("dodge")?.2:1,h=a.isPlayer&&a.is("dodge")?.2:1;s.pos=ge(s.pos,Gt(l,c)),a.pos=rn(a.pos,Gt(l,h))}}for(const e of this.fighters){const n=an(e.pos);n>W.arenaRadius&&(e.pos=Gt(e.pos,W.arenaRadius/n))}}faceToward(t,e,n){t.yaw=Kn(t.yaw,t.yawTo(e),n)}pushBack(t,e,n){const s=hn(e);t.kb=rn(t.kb,Gt(s,n*9))}ahead(t,e){return rn(t.pos,Gt(Rl(t.yaw),e))}gainResolve(t){const e=this.ps.resolve;this.ps.resolve=dd(this.ps.resolve+t,0,W.resolveMax),this.ps.resolve!==e&&this.emit({type:"resolve",amount:t,total:this.ps.resolve})}}const Cy=[{title:"一 · 첫 대면",subtitle:"낭인 검사 — 링이 닿을 때 방패",spawns:[["ronin",2]],standoff:!0},{title:"二 · 방패의 벽",subtitle:"방패 무사 — 베기는 튕겨난다. 찔러라",spawns:[["shield",1],["ronin",1]],extra:[["shield",1]],standoff:!0},{title:"三 · 창과 그림자",subtitle:"창병은 베고, 시노비는 넓게 베어라",spawns:[["spear",1],["duelist",1]],extra:[["spear",1]],standoff:!0},{title:"四 · 철갑과 활",subtitle:"갑주는 찌르고, 궁수는 활로",spawns:[["armored",1],["archer",1]],extra:[["archer",1],["ronin",1]],standoff:!0},{title:"五 · 결투",subtitle:"철갑 대장 카게토라",spawns:[["boss",1]],standoff:!0}];class Py{constructor(t=Cy){this.waves=t}waves;index=-1;state="intro";timer=0;standoffAvailable=!1;get current(){return this.waves[this.index]??null}start(t,e=0){this.index=e-1,this.next(t)}update(t){if(!(t.mode==="standoff"||t.mode==="defeat"||t.mode==="victory"))switch(this.timer++,this.state){case"intro":this.timer>=100&&this.spawnWave(t);break;case"approach":{const e=t.liveEnemies(),n=e.some(a=>a.distTo(t.player)<5.5),s=e.some(a=>a.hp<a.maxHp||!a.is("free"));(this.timer>=330||n||s||t.player.is("aim","attack","quickshot"))&&this.engage(t);break}case"fight":if(t.liveEnemies().length===0){this.state="clear",this.timer=0;const e=t.ps.arrows;e.standard=Math.min(W.maxArrows.standard,e.standard+8),e.heavy=Math.min(W.maxArrows.heavy,e.heavy+2),e.fire=Math.min(W.maxArrows.fire,e.fire+1),t.player.hp=Math.min(t.player.maxHp,t.player.hp+t.player.maxHp*(t.settings.forgiving?.5:.25)),t.emit({type:"waveClear",index:this.index})}break;case"clear":this.timer>=210&&this.next(t);break}}engage(t){this.standoffAvailable=!1,this.state="fight",this.timer=0;for(const e of t.liveEnemies())e.brain&&(e.brain.aware=!0)}next(t){if(this.index++,t.removeCorpses(),this.index>=this.waves.length){this.state="done",t.mode="victory",t.emit({type:"victory"});return}this.state="intro",this.timer=0;const e=this.waves[this.index];t.emit({type:"wave",index:this.index,title:e.title,subtitle:e.subtitle})}spawnWave(t){const e=this.waves[this.index],n=t.player,s=an(n.pos)>3?Math.atan2(-n.pos.x,-n.pos.z):n.yaw,a=[];for(const[r,o]of[...e.spawns,...t.settings.fullWaves?e.extra??[]:[]])for(let l=0;l<o;l++)a.push(r);a.forEach((r,o)=>{const l=(o-(a.length-1)/2)*.42,c=r==="archer"?17:12.5;let h=rn(n.pos,Gt(Rl(s+l),c));const d=an(h);d>W.arenaRadius-2&&(h=Gt(h,(W.arenaRadius-2)/d));const u=t.spawn(r,h);u.brain&&(u.brain.aware=!1,u.brain.cooldown=Math.round(dd(u.brain.cooldown,20,90))),t.seen.has(r)||(t.seen.add(r),t.emit({type:"text",text:Ah[r].name,sub:Ah[r].tip,style:"info",id:u.id}))}),this.state=e.standoff?"approach":"fight",this.standoffAvailable=e.standoff,this.timer=0,e.standoff||this.engage(t)}}const Ly={easy:{windowScale:2,enemyDamage:.35,forgiving:!0,fullWaves:!1},normal:{windowScale:1.5,enemyDamage:.6,forgiving:!0,fullWaves:!1},hard:{windowScale:1,enemyDamage:1,forgiving:!1,fullWaves:!0}};function ky(i,t){Object.assign(i.settings,Ly[t])}const Dy=1512221;let Es=null;function Iy(){if(Es)return Es;const i=[138,200,255],t=new Uint8Array(i.length*4);return i.forEach((e,n)=>t.set([e,e,e,255],n*4)),Es=new Qa(t,i.length,1,$n),Es.minFilter=Es.magFilter=on,Es.generateMipmaps=!1,Es.needsUpdate=!0,Es}function cn(i,t={}){const e=new Mm({color:t.map?16777215:i,map:t.map??null,gradientMap:Iy(),emissive:t.emissive??0,side:t.side??Yi});return e.userData.fade={value:1},e.onBeforeCompile=n=>Uy(n,e),e.customProgramCacheKey=()=>"wog-figure",e}function Uy(i,t){i.uniforms.uFade=t.userData.fade,i.fragmentShader=`uniform float uFade;
`+i.fragmentShader.replace("#include <gradientmap_pars_fragment>",`vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
        float d = dot( normal, lightDirection );
        return d < -0.6 ? vec3( 0.42, 0.38, 0.57 ) : d < -0.05 ? vec3( 0.5, 0.46, 0.61 ) : d < 0.42 ? vec3( 0.74, 0.71, 0.78 ) : vec3( 1.06 );
      }`).replace("#include <map_fragment>",`// Seen through (standing between the camera and the fight): every other dot.
      if ( uFade < 0.99 ) {
        vec2 fc = mod( floor( gl_FragCoord.xy ), 2.0 );
        if ( uFade < ( fc.x + 2.0 * abs( fc.x - fc.y ) + 0.5 ) / 4.0 ) discard;
      }
      #include <map_fragment>`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vec3( 0.75, 0.6, 0.9 ) * 0.12 * max( vNormal.y, 0.0 );
      #if NUM_DIR_LIGHTS > 0
        // Light from the open sky over the viewer's left shoulder: the low sun stands behind the
        // people one fights, and without it their near side would be one flat patch of shadow.
        vec3 nV = normalize( vNormal ) * ( gl_FrontFacing ? 1.0 : -1.0 );
        float away = 1.0 - smoothstep( -0.1, 0.45, dot( nV, directionalLights[ 0 ].direction ) );
        float fill = dot( nV, vec3( -0.46, 0.56, 0.69 ) );
        outgoingLight += diffuseColor.rgb * vec3( 0.92, 0.94, 1.0 ) * away * ( fill > 0.8 ? 0.42 : fill > 0.45 ? 0.2 : 0.0 );
        float rimEdge = 1.0 - clamp( dot( normalize( vNormal ), normalize( vViewPosition ) ) * ( gl_FrontFacing ? 1.0 : -1.0 ), 0.0, 1.0 );
        float rimSun = dot( normalize( vNormal ), directionalLights[ 0 ].direction );
        // (shoulders, hat brims and hoods that look up into the sun glow the most)
        float up = step( 0.35, vNormal.y );
        if ( gl_FrontFacing && rimEdge > 0.62 - 0.12 * up && rimSun > 0.05 ) outgoingLight += directionalLights[ 0 ].color * ( 0.06 + ( 0.12 + 0.1 * up ) * diffuseColor.rgb );
      #endif
      // Evening haze: figures further off sink a little into the dusk.
      outgoingLight = mix( outgoingLight, vec3( 0.62, 0.42, 0.42 ), clamp( ( length( vViewPosition ) - 18.0 ) / 80.0, 0.0, 0.12 ) );
      #include <opaque_fragment>`)}function Ny(i,t){const e=i.length,n=i[0].length,s=new Uint8Array(n*e*4);for(let r=0;r<e;r++){const o=i[e-1-r];for(let l=0;l<n;l++){const c=t[o[l]??o[o.length-1]]??16711935,h=(r*n+l)*4;s[h]=c>>16&255,s[h+1]=c>>8&255,s[h+2]=c&255,s[h+3]=255}}const a=new Qa(s,n,e,$n);return a.colorSpace=yn,a.minFilter=a.magFilter=on,a.generateMipmaps=!1,a.needsUpdate=!0,a}const L0={value:1.25*2/240},k0=new Ln({uniforms:a0.merge([St.fog,{color:{value:new Yt(Dy)}}]),vertexShader:`
    attribute vec3 inkDir;
    uniform float uInk;
    #include <fog_pars_vertex>
    void main(){
      vec3 sc = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
      float w = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).w;
      float t = clamp(uInk * w / projectionMatrix[1][1], 0.004, 0.07);
      vec4 mvPosition = modelViewMatrix * vec4(position + inkDir * t / max(sc, vec3(1e-4)), 1.0);
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,fragmentShader:`
    uniform vec3 color;
    #include <fog_pars_fragment>
    void main(){
      gl_FragColor = vec4(color, 1.0);
      #include <fog_fragment>
    }`,side:Hn,fog:!0});k0.uniforms.uInk=L0;const Ro=new C;function Fy(i){if(i.getAttribute("inkDir"))return;i.boundingBox||i.computeBoundingBox(),i.boundingBox.getCenter(Ro);const t=i.getAttribute("position"),e=new Float32Array(t.count*3),n=s=>s>1e-5?1:s<-1e-5?-1:0;for(let s=0;s<t.count;s++)e[s*3]=n(t.getX(s)-Ro.x),e[s*3+1]=n(t.getY(s)-Ro.y),e[s*3+2]=n(t.getZ(s)-Ro.z);i.setAttribute("inkDir",new ze(e,3))}function $r(i){Fy(i.geometry);const t=new je(i.geometry,k0);return t.castShadow=!1,t.receiveShadow=!1,t.name="ink",i.add(t),t}function An(i,t,e,n,s=!0){const a=new je(new si(i,t,e),n);return a.castShadow=!0,s&&$r(a),a}function D0(i,t=i){const e=new si(i,1,t);return e.translate(0,.5,0),e}const Ou=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function qt(i,t={}){const e=t.seg??12,n=2/(t.n??2),s=i.length,a=i[0][0],r=i[s-1][0]-a||1,o=[],l=(M,w,T)=>{const x=i[M],A=t.gap?.[M]??0,L=t.gap?A+(2*Math.PI-2*A)*w/e:-Math.PI+2*Math.PI*w/e;return T[0]=(x[3]??0)+x[1]*Ou(Math.sin(L),n),T[1]=x[0],T[2]=(x[4]??0)+x[2]*Ou(Math.cos(L),n),T},c=[],h=[],d=[],u=[],m=[0,0,0],g=[0,0,0];for(let M=0;M<s;M++)for(let w=0;w<=e;w++){l(M,w,o),c.push(o[0],o[1],o[2]),d.push(w/e,(i[M][0]-a)/r);const T=t.gap?Math.max(0,w-1):(w-1+e)%e,x=t.gap?Math.min(e,w+1):(w+1)%e;l(M,x,m),l(M,T,g);const A=m[0]-g[0],L=m[1]-g[1],U=m[2]-g[2];l(Math.min(s-1,M+1),w,m),l(Math.max(0,M-1),w,g);const z=m[0]-g[0],P=m[1]-g[1],R=m[2]-g[2];let I=L*R-U*P,N=U*z-A*R,F=A*P-L*z;const K=Math.hypot(I,N,F)||1;I/=K,N/=K,F/=K,h.push(I,N,F)}const _=e+1;for(let M=0;M+1<s;M++)for(let w=0;w<e;w++){const T=M*_+w;u.push(T,T+1,T+_+1,T,T+_+1,T+_)}const f=(M,w)=>{const T=i[M],x=c.length/3;c.push(T[3]??0,T[0],T[4]??0),h.push(0,w,0),d.push(.5,w>0?1:0);for(let A=0;A<=e;A++)l(M,A,o),c.push(o[0],o[1],o[2]),h.push(0,w,0),d.push(A/e,w>0?1:0);for(let A=0;A<e;A++)w>0?u.push(x,x+1+A,x+2+A):u.push(x,x+2+A,x+1+A)},p=c.length/3;t.openTop||f(s-1,1),t.openBottom||f(0,-1);const v=new Ce;v.setAttribute("position",new $t(c,3)),v.setAttribute("normal",new $t(h,3)),v.setAttribute("uv",new $t(d,2)),v.setIndex(u);const E=new Float32Array(h);let y=p;for(const M of[t.openTop?-1:s-1,t.openBottom?-1:0])if(!(M<0)){y++;for(let w=0;w<=e;w++,y++)for(let T=0;T<3;T++)E[y*3+T]=h[(M*_+w)*3+T]+(T===1?M===0?-.6:.6:0)}return v.setAttribute("inkDir",new ze(E,3)),v}function Bu(i,t){return i.applyMatrix4(t),i.getAttribute("inkDir").applyNormalMatrix(new ee().getNormalMatrix(t)),i}function Xt(i,t,e=!0){const n=new je(i,t);return n.castShadow=!0,e&&$r(n),n}function oe(i,t,e){const n=new Uint8Array(i*t*4);for(let a=0;a<t;a++)for(let r=0;r<i;r++){const o=e(r,a),l=((t-1-a)*i+r)*4;n[l]=o>>16&255,n[l+1]=o>>8&255,n[l+2]=o&255,n[l+3]=255}const s=new Qa(n,i,t,$n);return s.colorSpace=yn,s.minFilter=s.magFilter=on,s.generateMipmaps=!1,s.needsUpdate=!0,s}function ut(i,t){const e=n=>Math.max(0,Math.min(255,Math.round(n*t)));return e(i>>16&255)<<16|e(i>>8&255)<<8|e(i&255)}const zy=32,Oy=16;function Hu(i){const t=ut(i.skin,.78),e=ut(i.skin,.58),n=ut(i.skin,.9);return oe(zy,Oy,(s,a)=>{const r=Math.abs(s-15.5);if(i.band!==void 0&&(a===4||a===5))return a===5&&r>9?ut(i.band,.8):i.band;if(a<i.hairline)return(s+a)%5===0?ut(i.hair,1.35):i.hair;if(r>9.5&&a<12)return(s*3+a)%7===0?ut(i.hair,1.35):i.hair;if(r>6.5&&a<8&&i.hairline>0)return i.hair;if(i.beard!==void 0&&(a>=13&&r<7||a===11&&r<2.8||a===12&&r>2.4&&r<7))return i.beard;if(i.glow){if(a===8&&r>1&&r<5)return i.eye;if(a>=6&&a<=9&&r<6.5)return e}else{const o=i.browTilt??0,l=5+(o<0&&r<3?1:0)+(o>0&&r>4?1:0);if(i.scar&&s>10&&s<14&&a>2&&a<12&&Math.abs(s-13.4+(a-3)*.32)<.6)return 11033162;if(a===l&&r>1.1&&r<5)return i.brow;if(a===7&&r>1.1&&r<5)return ut(i.skin,i.closed?.8:.42);if(a===8&&r>1.1&&r<5)return i.closed?ut(i.skin,.5):r>2&&r<4?i.eye:16183010;if(a===9&&r>1.4&&r<4.8||i.old&&(a===11&&r>3.6&&r<5.4||a===4&&r<3&&s%2===0))return t}return a===10&&r<1.2||a===11&&r<1.6?t:a===12&&r<2.4?ut(i.skin,.62):a===13&&r<1.6?n:a>=14||r>5.6&&a>10?t:a===10&&r>3.4&&r<5.6?n:i.skin})}function li(i,t={}){const e=t.w??24,n=t.h??12,s=t.every??4,a=t.hemRows??1,r=(i>>16&255)+(i>>8&255)+(i&255)>600;return oe(e,n,(o,l)=>{if(t.trim!==void 0&&l>=n-a)return t.trim;if(t.hem!==void 0&&l>=n-a-1)return t.hem;if(t.deep){if(l>n*.3&&(o<1||o===e-1||Math.abs(o-e/2+.5)<1))return ut(i,.42);const h=(o+4)%s;return ut(i,h===0?.55:h===1?1.22:h<s/2?1.06:h===s-1?.8:.94)}const c=(o+(l>n/2?1:0))%s;return c===0?ut(i,r?.88:.76):c===1?ut(i,r?1.04:1.1):i})}function Vu(i,t=.72){return oe(8,8,(e,n)=>(n*2+e)%5===0?ut(i,t):i)}const Ts=new C,gc=9;class Co{constructor(t,e,n=20,s=0){this.rows=t,this.split=s,this.seg=n;const a=t.length*(n+1);this.r=new Float32Array(a),this.cx=new Float32Array(t.length),this.cz=new Float32Array(t.length);const r=new Float32Array(a*2),o=[],l=t[0].y,c=l-t[t.length-1].y;t.forEach((u,m)=>{for(let g=0;g<=n;g++)if(r[(m*(n+1)+g)*2]=g/n,r[(m*(n+1)+g)*2+1]=1-(l-u.y)/c,m+1<t.length&&g<n){const _=m*(n+1)+g,f=_+n+1;o.push(f,f+1,_+1,f,_+1,_)}});const h=new Ce;h.setAttribute("position",new ze(new Float32Array(a*3),3));const d=new ze(new Float32Array(a*3),3);h.setAttribute("normal",d),h.setAttribute("inkDir",d),h.setAttribute("uv",new ze(r,2)),h.setIndex(o),this.mesh=Xt(h,e),this.mesh.frustumCulled=!1;for(const u of this.mesh.children)u.frustumCulled=!1}rows;split;mesh;r;cx;cz;init=!1;short=1;beads=Array.from({length:gc*2},()=>[0,0,0,0]);seg;legs=[0,1].map(()=>[new C,new C,new C]);update(t,e,n,s){this.mesh.position.copy(t),this.mesh.quaternion.copy(e);const a=By.copy(e).invert();for(let f=0;f<2;f++)for(let p=0;p<3;p++)this.legs[f][p].copy(n[f][p]).sub(t).applyQuaternion(a);const{seg:r,rows:o}=this,l=this.mesh.geometry.getAttribute("position"),c=this.mesh.geometry.getAttribute("normal"),h=[0,0],d=[0,0];let u=0;for(let f=0;f<2;f++)for(let p=0;p<gc;p++){const v=p/(gc-1),E=v<.6,y=E?v/.6:(v-.6)/.4;Ts.lerpVectors(this.legs[f][E?0:1],this.legs[f][E?1:2],y);const M=this.beads[u++];M[0]=Ts.x,M[1]=Ts.y,M[2]=Ts.z,M[3]=E?.108-.03*y:.078-.016*y}const m=(this.legs[0][1].y+this.legs[1][1].y)/2,g=pr((m+.16)/.26),_=1-.6*g*g*(3-2*g);this.short+=(_-this.short)*(this.init?1-Math.exp(-s*30):1);for(let f=0;f<o.length;f++){const p=o[f],v=o[0].y+(p.y-o[0].y)*this.short;for(let M=0;M<2;M++){const[w,T,x]=this.legs[M];v>=T.y||x.y>=T.y?Ts.lerpVectors(w,T,pr((w.y-v)/Math.max(.05,w.y-T.y))):Ts.lerpVectors(T,x,pr((T.y-v)/Math.max(.05,T.y-x.y))),h[M]=Ts.x,d[M]=Ts.z}const E=this.init?1-Math.exp(-s*(38-22*(f/o.length))):1,y=pr((o[0].y-v)/.12);this.cx[f]+=((h[0]+h[1])/2*y-this.cx[f])*E,this.cz[f]+=((d[0]+d[1])/2*y-this.cz[f])*E;for(let M=0;M<=r;M++){const w=-Math.PI+2*Math.PI*M/r,T=Math.sin(w),x=Math.cos(w);let A=1/Math.sqrt((T/p.rx)**2+(x/p.rz)**2),L=0;for(let P=0;P<2;P++)L=Math.max(L,((h[P]-this.cx[f])*T+(d[P]-this.cz[f])*x+p.leg)*y);for(let P=0;P<u;P++){const R=this.beads[P],I=R[3]*R[3]-(R[1]-v)*(R[1]-v);I>0&&(L=Math.max(L,(R[0]-this.cx[f])*T+(R[2]-this.cz[f])*x+Math.sqrt(I)))}if(this.split>0){const P=1-this.split*Math.pow(Math.abs(x),7)*pr((f-1)/2);A*=P,L*=P;for(let R=0;R<u;R++){const I=this.beads[R],N=I[3]*I[3]-(I[1]-v)*(I[1]-v);if(N<=0)continue;const F=I[0]-this.cx[f],K=I[2]-this.cz[f],V=F*x-K*T;V*V<N&&(L=Math.max(L,F*T+K*x+Math.sqrt(N-V*V)+.012))}}A=Math.max(A,L);const U=f*(r+1)+M,z=this.init?this.r[U]+(A-this.r[U])*(1-Math.exp(-s*(A>this.r[U]?60:12))):A;this.r[U]=Math.max(z,L-.012),l.setXYZ(U,this.cx[f]+T*this.r[U],v,this.cz[f]+x*this.r[U])}}for(let f=0;f<o.length;f++){const p=Math.max(0,f-1),v=Math.min(o.length-1,f+1),E=(o[p].y-o[v].y)*this.short;for(let y=0;y<=r;y++){const M=-Math.PI+2*Math.PI*y/r,w=f*(r+1)+y,T=y===0?r-1:y-1,x=y===r?1:y+1,A=(this.r[f*(r+1)+x]-this.r[f*(r+1)+T])/(4*Math.PI/r)/Math.max(.05,this.r[w]),L=(this.r[v*(r+1)+y]-this.r[p*(r+1)+y])/E,U=Math.sin(M)-A*Math.cos(M),z=Math.cos(M)+A*Math.sin(M),P=Math.hypot(U,L,z)||1;c.setXYZ(w,U/P,L/P,z/P)}}this.init=!0,l.needsUpdate=!0,c.needsUpdate=!0}}const By=new gn,pr=i=>Math.max(0,Math.min(1,i));function I0(i,t){i.updateMatrixWorld(!0);const e=new pe().copy(i.matrixWorld).invert(),n=new Map,s=o=>{for(const l of o.children){if(l.name==="ink"||t(l))continue;const c=l,h=c.material;if(c.isMesh&&h&&!Array.isArray(h)&&h.isMeshToonMaterial&&c.geometry.getAttribute("uv")){const d=`${h.emissive.getHex()}|${c.name==="armor"?"armor":""}`;n.has(d)||n.set(d,[]),n.get(d).push({mesh:c,m:new pe().multiplyMatrices(e,c.matrixWorld),ink:c.children.some(u=>u.name==="ink")})}s(l)}};s(i);const a=[],r=[];for(const o of n.values()){if(o.length<2)continue;const l=o.map(({mesh:U})=>{const z=U.material,P=z.map?.image;if(P)return{w:P.width,h:P.height,data:P.data};const R=z.color.getHex();return{w:1,h:1,data:new Uint8Array([R>>16,R>>8&255,R&255,255])}}),c=l.reduce((U,z)=>U+z.w,0),h=Math.max(...l.map(U=>U.h)),d=new Uint8Array(c*h*4),u=[],m=[],g=[],_=[],f=[],p=[],v=new C,E=new ee;let y=0,M=Yi;o.forEach(({mesh:U,m:z,ink:P},R)=>{const I=l[R];for(let gt=0;gt<I.h;gt++)d.set(I.data.subarray(gt*I.w*4,(gt+1)*I.w*4),(gt*c+y)*4);const N=U.geometry,F=N.getAttribute("position"),K=N.getAttribute("normal"),V=N.getAttribute("uv"),Q=N.getAttribute("inkDir")??K;E.getNormalMatrix(z);const et=u.length/3;for(let gt=0;gt<F.count;gt++){v.fromBufferAttribute(F,gt).applyMatrix4(z),u.push(v.x,v.y,v.z),v.fromBufferAttribute(K,gt).applyMatrix3(E).normalize(),m.push(v.x,v.y,v.z);const Ut=v.fromBufferAttribute(Q,gt).length();v.applyMatrix3(E).setLength(Ut||1),g.push(v.x,v.y,v.z),_.push((y+Math.max(.02,Math.min(I.w-.02,V.getX(gt)*I.w)))/c,Math.max(.02,Math.min(I.h-.02,V.getY(gt)*I.h))/h)}const lt=N.getIndex(),ht=lt?lt.count:F.count;for(let gt=0;gt<ht;gt++){const Ut=et+(lt?lt.getX(gt):gt);f.push(Ut),P&&p.push(Ut)}U.material.side===re&&(M=re),y+=I.w});const w=new Qa(d,c,h,$n);w.colorSpace=yn,w.minFilter=w.magFilter=on,w.generateMipmaps=!1,w.needsUpdate=!0;const T=new Ce;T.setAttribute("position",new $t(u,3)),T.setAttribute("normal",new $t(m,3)),T.setAttribute("uv",new $t(_,2)),T.setAttribute("inkDir",new $t(g,3)),T.setIndex(f);const x=o[0].mesh,A=cn(16777215,{map:w,side:M,emissive:x.material.emissive.getHex()}),L=new je(T,A);if(L.name=x.name==="armor"?"armor":"fused",L.castShadow=!0,p.length){const U=$r(L);if(p.length<f.length){const z=new Ce;for(const P of["position","normal","uv","inkDir"])z.setAttribute(P,T.getAttribute(P));z.setIndex(p),U.geometry=z}}a.push(A);for(const{mesh:U}of o){r.push(U.material);for(const z of[...U.children])z.name!=="ink"&&!o.some(P=>P.mesh===z)&&U.parent.attach(z);U.removeFromParent(),U.geometry.dispose()}i.add(L)}return{made:a,gone:r}}function vc(i,t,e){const n=new Rn;n.add(i);const s=I0(n,()=>!1);for(const r of s.gone)t.add(r);e.push(...s.made);const a=n.children[0];return n.remove(a),a}const ne={zenith:2038600,skyUpper:6178181,horizon:15639164,sunGlow:16760426,sunDisk:16774098,cloudDark:7228536,cloudLit:16757374,sunLight:16763800,hemiSky:14468812,hemiGround:4608058,ambient:9407172,groundA:5010506,groundB:7772756,groundDark:3825222,dirt:11045226,field:12098642,litter:9053206,grassRoot:3496252,grassMid:5536842,grassTip:9676892,pampasRoot:5000220,pampasMid:10521150,pampasTip:14202476,plume:13940872,trunk:3877668,stone:9275260,toriiRed:11875358,toriiBlack:1840660,lanternGlow:16757854,mote:16754768,maple:[10886683,12726815,14242858,9050144,14711342,12068892]},xc=Qh.degToRad(30),_c=Qh.degToRad(-38),Gu=2.5,Fi=-.42,yc=Math.PI+.33,mr=18,He=Math.PI*2,Hy=new C(1e4,0,1e4);function Wu(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Jn=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Tr(i,t){let e=Math.imul(i|0,374761393)^Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Mc(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,a=t-n,r=s*s*(3-2*s),o=a*a*(3-2*a),l=Tr(e,n),c=Tr(e+1,n),h=Tr(e,n+1),d=Tr(e+1,n+1);return l+(c-l)*r+(h-l)*o+(l-c-h+d)*r*o}const Uh=`
float wog_hash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float wog_noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(wog_hash(i), wog_hash(i + vec2(1.0, 0.0)), u.x), mix(wog_hash(i + vec2(0.0, 1.0)), wog_hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float wog_fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * wog_noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return s; }
`;class Po{constructor(t){this.rng=t}rng;pos=[];nrm=[];col=[];p=new C;c=new Yt;add(t,e,n,s=.1,a){const r=t.index?t.toNonIndexed():t.clone();r.applyMatrix4(e);const o=r.getAttribute("position"),l=r.getAttribute("normal"),c=new Yt(n);for(let h=0;h<o.count;h++){h%3===0&&this.c.copy(c).multiplyScalar(1+(this.rng()-.5)*s),this.p.fromBufferAttribute(o,h);const d=a?a(this.p):1;this.pos.push(this.p.x,this.p.y,this.p.z),this.nrm.push(l.getX(h),l.getY(h),l.getZ(h)),this.col.push(this.c.r*d,this.c.g*d,this.c.b*d)}r.dispose(),t.dispose()}build(){const t=new Ce;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("normal",new $t(this.nrm,3)),t.setAttribute("color",new $t(this.col,3)),t.computeBoundingSphere(),t}}const Xr=new gn,Ba=new C,nl=new C,Dr=new C(0,1,0);function ji(i,t,e,n=0,s=1,a=1,r=1){return Xr.setFromAxisAngle(Dr,n),new pe().compose(new C(i,t,e),Xr,Ba.set(s,a,r))}function Ra(i,t,e,n,s,a,r=7){const o=nl.subVectors(e,t),l=o.length(),c=new Ri(s,n,l,r,1,!0);Xr.setFromUnitVectors(Dr,o.normalize()),i.add(c,new pe().compose(t.clone().lerp(e,.5),Xr,Ba.set(1,1,1)),a,.12)}function bc(i,t,e){const n=i.getAttribute("position");for(let s=0;s<n.count;s++){const a=n.getX(s),r=n.getY(s),o=n.getZ(s),c=1+(Tr(Math.round(a*97+r*13)+e,Math.round(o*97-r*31))-.5)*t;n.setXYZ(s,a*c,r*c,o*c)}return i.computeVertexNormals(),i}function Ar(i,t,e,n,s,a){const r=i.pos.length/3;for(let o=0;o<=t;o++){const l=o/t,c=e(l),h=e(Math.min(1,l+.01)).sub(e(Math.max(0,l-.01))).normalize(),d=s(h).normalize(),u=new C().crossVectors(d,h).normalize(),m=n(l)*.5;if(i.pos.push(c.x-d.x*m,c.y-d.y*m,c.z-d.z*m,c.x+d.x*m,c.y+d.y*m,c.z+d.z*m),i.nrm.push(u.x,u.y,u.z,u.x,u.y,u.z),i.uv.push(0,l,1,l),i.part.push(a(l),a(l)),o<t){const g=r+o*2;i.idx.push(g,g+1,g+3,g,g+3,g+2)}}}function U0(i){const t=new Ce;return t.setAttribute("position",new $t(i.pos,3)),t.setAttribute("normal",new $t(i.nrm,3)),t.setAttribute("uv",new $t(i.uv,2)),t.setAttribute("aPart",new $t(i.part,1)),t.setIndex(i.idx),t}const N0=()=>({pos:[],nrm:[],uv:[],part:[],idx:[]}),Qe=(i,t,e)=>new C(i,t,e);function Vy(i){const t=N0();return[1,.78,.62].forEach((n,s)=>{const a=s*(He/3)+.4*s,r=Math.cos(a),o=Math.sin(a),l=(c,h,d)=>Qe(c*r+(d+.05)*o,h,-c*o+(d+.05)*r);Ar(t,i,c=>l(0,c*n,(.12+.1*s)*c*c*n),c=>.13*(.8+.2*n)*Math.pow(1-c,.75),()=>Qe(r,0,-o),()=>0)}),U0(t)}function Gy(i){const t=N0(),e=3;Ar(t,e,o=>Qe(.015*o*o,.8*o,0),o=>.02*(1-.4*o),()=>Qe(1,0,0),()=>0);const n=o=>Qe(.015+.14*o*o,.73+.27*o-.06*o*o*o,0),s=o=>.085*Math.pow(Math.sin(Math.PI*Math.min(1,.1+o*.9)),.7)+.004,a=o=>.7+.3*Math.min(1,o*3);Ar(t,e+1,n,s,()=>Qe(0,0,1),a),i&&Ar(t,e+1,n,o=>s(o)*.8,o=>new C().crossVectors(o,Qe(0,0,1)),a);const r=i?3:1;for(let o=0;o<r;o++){const l=.9+o*2.1,c=Qe(Math.cos(l),0,Math.sin(l));Ar(t,e,h=>c.clone().multiplyScalar(.34*Math.pow(h,1.5)).add(Qe(0,.6*h-.2*h*h*h,0)),h=>.045*Math.pow(1-h,.7),()=>Qe(c.z,0,-c.x),()=>0)}return U0(t)}const Wy=`
uniform float uTime; uniform vec2 uWind; uniform float uWindAmp; uniform float uGust;
uniform vec3 uBenders[8]; uniform int uBenderCount;
uniform vec4 uWave; uniform float uWaveAmp;
uniform vec3 uSunDir; uniform vec3 uFocus; uniform float uStiff;
attribute float aPart;
varying float vH; varying float vPart; varying vec3 vGWorld; varying vec2 vGUv;
${Uh}
`,Yy=`
  vec3 gRoot = instanceMatrix[3].xyz;
  float h = clamp(position.y, 0.0, 1.0);
  vec3 gPos = (instanceMatrix * vec4(position, 1.0)).xyz;
  vec2 wp = gRoot.xz;
  float rnd = wog_hash(wp * 1.37 + 11.0);

  // Layered wind: rolling gust patches travel downwind, a long wave ripples the field, blades flutter.
  float patchN = wog_noise(wp * 0.05 - uWind * uTime * 0.45);
  float wave = sin(dot(wp, uWind) * 0.25 - uTime * 1.7 + patchN * 2.5);
  float sway = uWindAmp * (0.25 + 1.1 * patchN * patchN) * (0.8 + 0.35 * wave) * (1.0 + uGust * 2.4);
  float flutter = sin(uTime * (2.6 + rnd * 2.4) + rnd * 6.2831 + h * 1.7) * (0.12 + 0.3 * uGust);
  vec2 bend = uWind * (sway + flutter * 0.4) + vec2(-uWind.y, uWind.x) * flutter * 0.35;

  // Expanding shock ring from gust() (issen / finisher).
  vec2 fromO = wp - uWave.xz; float dO = length(fromO) + 1e-3;
  bend += fromO / dO * exp(-pow((dO - uWave.w * 14.0) * 0.4, 2.0)) * uWaveAmp * 1.6;

  // Fighters push the grass aside.
  float heightK = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= uBenderCount) break;
    vec2 d = wp - uBenders[i].xz; float dist = length(d) + 1e-3;
    bend += d / dist * (1.0 - smoothstep(0.2, 1.05, dist)) * 2.4;
  }
#ifdef TALL
  // Keep the camera -> player sight line clear of tall pampas (camera may sit inside the field).
  vec2 cam = cameraPosition.xz; vec2 seg = uFocus.xz - cam;
  float st = clamp(dot(wp - cam, seg) / max(dot(seg, seg), 1e-3), 0.0, 1.0);
  vec2 away = wp - (cam + seg * st); float ad = length(away) + 1e-3;
  float clearK = 1.0 - smoothstep(0.9, 2.6, ad);
  bend += away / ad * clearK * 2.5;
  heightK = (1.0 - 0.55 * clearK) * smoothstep(1.6, 4.2, length(wp - cam));
#endif

  // Bend = rotate each vertex about the root; angle grows toward the tip (stiff base, no stretching).
  float bendLen = length(bend);
  float ang = min(bendLen * uStiff, 1.35);
  vec2 bdir = bend / max(bendLen, 1e-4);
  float a = ang * (0.3 * h + 0.7 * h * h);
  vec3 rel = gPos - gRoot; rel.y *= heightK;
  rel.xz += bdir * rel.y * sin(a);
  rel.y *= cos(a);
  gPos = gRoot + rel;

  // Thin blades transmit light: face every blade toward the sun, bias up so the field shades evenly.
  vec3 bn = normalize(mat3(instanceMatrix) * normal);
  bn *= dot(bn, uSunDir) < 0.0 ? -1.0 : 1.0;
  vec3 objectNormal = normalize(mix(bn, vec3(0.0, 1.0, 0.0), 0.35 + 0.3 * aPart) + vec3(bdir.x, 0.0, bdir.y) * ang * 0.4);
  vH = h; vPart = aPart; vGWorld = gPos; vGUv = uv;
`,Xy=`
uniform vec3 uRoot; uniform vec3 uMid; uniform vec3 uTip; uniform vec3 uPlume;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSss;
varying float vH; varying float vPart; varying vec3 vGWorld; varying vec2 vGUv;
`;function Yu(i,t,e){const n=new rs({side:re});return i==="tall"&&(n.defines={TALL:""}),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,e),s.vertexShader=Wy+s.vertexShader.replace("#include <beginnormal_vertex>",Yy).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalMatrix * objectNormal;").replace("#include <begin_vertex>","vec3 transformed = gPos;").replace("#include <project_vertex>",`vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
gl_Position = projectionMatrix * mvPosition;`).replace("#include <worldpos_vertex>","vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);"),s.fragmentShader=Xy+s.fragmentShader.replace("#include <color_fragment>",`
        vec3 gCol = mix(uRoot, uMid, smoothstep(0.0, 0.5, vH));
        gCol = mix(gCol, uTip, smoothstep(0.45, 1.0, vH)) * vColor.rgb;
        float across = abs(vGUv.x - 0.5) * 2.0;
        diffuseColor.rgb = mix(gCol, uPlume * (0.8 + 0.25 * vColor.rgb) * mix(0.85, 1.1, across), vPart);
        if (vPart > 0.5) {
          // Feathery plume: slanted barbs cut into the ribbon edge up close (faded out at range to avoid sparkle).
          float fk = 1.0 - smoothstep(7.0, 16.0, length(vGWorld - cameraPosition));
          float barb = fract(vGUv.y * 22.0 - across * 1.7);
          if (across > 0.3 && barb > mix(1.01, 0.5, fk)) discard;
        }`).replace("#include <normal_fragment_begin>",`float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize(vNormal);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float back = pow(clamp(dot(normalize(vGWorld - cameraPosition), uSunDir), 0.0, 1.0), 5.0);
        reflectedLight.directDiffuse += uSunCol * diffuseColor.rgb * back * (0.55 * vH + 1.1 * vPart) * uSss;`)},n.customProgramCacheKey=()=>"wog-grass-"+i,n}function Xu(i,t,e){const n=e.arenaRadius,s=e.quality==="high",a=Wu(8016323),r=new Rn;r.name="Environment",i.add(r);const o=[],l=nt=>(o.push(nt),nt),c=nt=>new Yt(nt);t.shadowMap.enabled=!0,t.shadowMap.type=Cr,t.toneMapping=Hh,t.toneMappingExposure=1.12,t.outputColorSpace=yn;const h=new td(ne.horizon,18,330);i.fog=h;const d=c(ne.horizon);i.background=d;const u=new C(Math.sin(_c)*Math.cos(xc),Math.sin(xc),Math.cos(_c)*Math.cos(xc)),m=new Kt(Math.cos(yc),Math.sin(yc)),g={uTime:{value:0},uWind:{value:m.clone()},uWindAmp:{value:.6},uGust:{value:0},uBenders:{value:Array.from({length:8},()=>new C(1e4,0,1e4))},uBenderCount:{value:0},uWave:{value:new $e(0,0,0,100)},uWaveAmp:{value:0},uSunDir:{value:u.clone()},uSunCol:{value:c(ne.sunLight).multiplyScalar(Gu)},uFocus:{value:new C}},_=new Kt(Math.sin(Fi),Math.cos(Fi)),f=n+.8,p=nt=>Math.sin(nt*Math.PI/f)*1.2,v=(nt,mt)=>({u:nt*_.x+mt*_.y,v:-nt*_.y+mt*_.x}),E=(nt,mt)=>new C(nt*_.x-mt*_.y,0,nt*_.y+mt*_.x);function y(nt,mt){const{u:wt,v:Ct}=v(nt,mt),kt=wt>f,Ot=kt?1.05:.75,Ht=Jn(-2,2,wt)*(1-Jn(f+40,f+60,wt)),ie=(1-Jn(Ot*.6,Ot*1.4,Math.abs(Ct-p(wt))))*Ht;return Math.max(ie*(kt?1:.45),(1-Jn(1.6,3.2,Math.hypot(nt,mt)))*.26)}const M=[],w=(nt,mt,wt=0)=>M.some(Ct=>(nt-Ct.x)**2+(mt-Ct.z)**2<(Ct.r+wt)**2),T=(nt,mt)=>{const wt=Jn(n+12,n+60,Math.hypot(nt,mt));return wt<=0?0:wt*(1.4+Math.sin(nt*.045+1.3)*Math.cos(mt*.038-.7)*1.6+Math.sin(nt*.021-mt*.027+2.1)*2)},x=l(new Ln({side:Hn,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:c(ne.zenith)},uUpper:{value:c(ne.skyUpper)},uHorizon:{value:c(ne.horizon)},uGlow:{value:c(ne.sunGlow)},uSunCol:{value:c(ne.sunDisk)},uSunDir:{value:u},uCloudDark:{value:c(ne.cloudDark)},uCloudLit:{value:c(ne.cloudLit)},uTime:g.uTime},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;                      // pinned to the far plane, follows camera rotation only
      }`,fragmentShader:`
      uniform vec3 uZenith, uUpper, uHorizon, uGlow, uSunCol, uSunDir, uCloudDark, uCloudLit;
      uniform float uTime;
      varying vec3 vDir;
      ${Uh}
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(uHorizon, uUpper, smoothstep(0.0, 0.42, pow(h, 0.75)));
        col = mix(col, uZenith, smoothstep(0.3, 1.0, h));
        float mu = dot(d, uSunDir);
        float az = max(dot(normalize(d.xz + 1e-5), normalize(uSunDir.xz)), 0.0);
        col = mix(col, uGlow, pow(az, 4.0) * exp(-h * 5.0) * 0.8);            // golden band hugging the horizon
        // Wispy stratus streaks, lit gold toward the sun and dusky purple away from it.
        vec2 cuv = d.xz / (d.y + 0.12);
        float c = wog_fbm(cuv * vec2(0.7, 2.6) + vec2(uTime * 0.004, 0.0));
        float cm = smoothstep(0.52, 0.78, c) * smoothstep(0.03, 0.12, d.y) * (1.0 - smoothstep(0.28, 0.55, d.y));
        vec3 cloud = mix(uCloudDark, uCloudLit, pow(max(mu, 0.0), 3.0) * 0.9 + 0.1 * az);
        col = mix(col, cloud, cm * 0.65);
        float s = max(mu, 0.0);
        col += uSunCol * (pow(s, 10.0) * 0.35 + pow(s, 80.0) * 0.6 + smoothstep(0.9993, 0.99965, mu) * 3.0);
        col = mix(col, uHorizon, smoothstep(0.0, -0.03, d.y));                // below horizon = fog colour
        col = col / (1.0 + max(col - 1.0, 0.0));                             // soft clip only above 1
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (wog_hash(gl_FragCoord.xy) - 0.5) / 255.0;        // dither away banding
      }`})),A=new je(l(new gl(100,48,24)),x);A.frustumCulled=!1,A.renderOrder=1e6,r.add(A);const L=new Am(ne.sunLight,Gu);L.castShadow=!0;const U=s?2048:1024;L.shadow.mapSize.set(U,U);const z=L.shadow.camera;z.left=-mr,z.right=mr,z.top=mr,z.bottom=-mr,z.near=1,z.far=160,z.updateProjectionMatrix(),L.shadow.bias=-4e-4,L.shadow.normalBias=.035,L.shadow.radius=s?3:2,r.add(L,L.target);const P=new Sm(ne.hemiSky,ne.hemiGround,1.05),R=new Rm(ne.ambient,.35);r.add(P,R);const I=new Po(a),N=new Po(a),F=new Po(a),K=new Po(a);{const nt=E(f,0),mt=ji(nt.x,0,nt.z,Fi),wt=Ht=>.75+.25*Jn(0,1.6,Ht.y)-.1*Mc(Ht.x*3+Ht.y*4,Ht.z*3),Ct=(Ht,ie,ae,Zt,te,Jt=wt)=>I.add(Ht,mt.clone().multiply(ji(ie,ae,Zt)),te,.05,Jt);for(const Ht of[-1.9,1.9])Ct(new Ri(.21,.25,4.7,14),Ht,2.35,0,ne.toriiRed),Ct(new Ri(.29,.29,.42,14),Ht,.21,0,ne.toriiBlack,()=>1),M.push({x:nt.x+Math.cos(Fi)*Ht,z:nt.z-Math.sin(Fi)*Ht,r:.55});Ct(new si(5,.26,.2),0,3.65,0,ne.toriiRed),Ct(new si(.24,.62,.18),0,4.08,0,ne.toriiRed),Ct(new si(5.5,.3,.36),0,4.52,0,ne.toriiRed);const kt=new si(6.6,.3,.5,24,1,1),Ot=kt.getAttribute("position");for(let Ht=0;Ht<Ot.count;Ht++){const ie=Ot.getX(Ht)/3.3;Ot.setY(Ht,Ot.getY(Ht)+.32*ie*ie*ie*ie+(Ot.getY(Ht)>0?.04*ie*ie:0))}kt.computeVertexNormals(),Ct(kt,0,4.82,0,ne.toriiBlack,()=>1)}const V=(nt,mt,wt)=>{const Ct=ji(nt,0,mt,wt),kt=(Ot,Ht,ie=ne.stone)=>I.add(Ot,Ct.clone().multiply(ji(0,Ht,0)),ie,.12,ae=>.8+.2*Jn(0,1.8,ae.y));kt(new Ri(.42,.5,.2,6),.1),kt(new Ri(.13,.16,.8,8),.6),kt(new Ri(.36,.26,.16,6),1.08);for(let Ot=0;Ot<6;Ot++){const Ht=Ot/6*He;I.add(new si(.06,.34,.06),Ct.clone().multiply(ji(Math.cos(Ht)*.22,1.33,Math.sin(Ht)*.22)),ne.stone,.1)}kt(new Ri(.05,.52,.28,6),1.64),kt(new gl(.1,8,6),1.84),K.add(new Ri(.19,.19,.3,6),Ct.clone().multiply(ji(0,1.33,0)),ne.lanternGlow,0),M.push({x:nt,z:mt,r:.9})};for(const nt of[-2.5,2.5]){const mt=E(f+1.8,nt);V(mt.x,mt.z,Fi)}for(const nt of[Fi+2.1,Fi-2.3])V(Math.sin(nt)*(n+1.8),Math.cos(nt)*(n+1.8),nt);const Q=[],et=[[-.5,6,1.25],[.95,7,1.15],[2,5.5,1.3],[3.1,7.5,1.2],[-2.1,6.5,1.1],[.42,15,1.35],[1.5,17,1.2],[-1.35,14,1.3],[-2.75,16,1.4]];for(const[nt,mt,wt]of s?et:et.slice(0,6)){const Ct=Fi+nt,kt=n+mt,Ot=Math.sin(Ct)*kt,Ht=Math.cos(Ct)*kt,ie=new C(a()-.5,0,a()-.5).multiplyScalar(.9*wt),ae=Qe(Ot,-.2,Ht),Zt=ae.clone().add(Qe(ie.x*.4,1.6*wt,ie.z*.4)),te=Zt.clone().add(Qe(ie.x*.7+(a()-.5)*.4,1.4*wt,ie.z*.7+(a()-.5)*.4));Ra(I,ae,Zt,.36*wt,.26*wt,ne.trunk),Ra(I,Zt,te,.26*wt,.17*wt,ne.trunk);const Jt=te.clone().add(Qe(0,.9*wt,0)),Ae=Jt.y-.9*wt,de=Jt.y+2.3*wt,ue=en=>.5+.95*Jn(Ae,de,en.y),ce=s?[[0,2.7,10],[.95,2.1,8],[1.8,1.15,5]]:[[0,2.6,7],[.95,1.9,5],[1.8,1,3]];let qe=0;ce.forEach(([en,Sn,Si],kn)=>{for(let S=0;S<Si;S++){const O=S/Si*He+a()*.7+kn,$=Sn*wt*(.45+.55*Math.sqrt(a()))*(S===0?.2:1),q=Jt.clone().add(Qe(Math.cos(O)*$,(en+(a()-.5)*.35)*wt-$*$*.05,Math.sin(O)*$));qe++<6&&Ra(I,te,q.clone().lerp(te,.25),.11*wt,.05*wt,ne.trunk,5);const X=(.8+a()*.5)*wt*(1-kn*.12),Tt=bc(new ml(1,1),.5,S*7+kn*31+Math.round(Ot)),At=kn===2?[2,4,4][S%3]:kn===1?[1,2,0][S%3]:[0,3,5][S%3];N.add(Tt,new pe().compose(q,Xr.setFromAxisAngle(Dr,a()*He),Ba.set(X,X*.46,X)),ne.maple[At],.22,ue);for(let bt=0;bt<(s?3:1);bt++){const Pt=O+(a()-.5)*1.6,Dt=q.clone().add(Qe(Math.cos(Pt)*X*(.85+a()*.35),(a()-.65)*X*.5,Math.sin(Pt)*X*(.85+a()*.35))),se=.13+a()*.16;N.add(new cd(1),ji(Dt.x,Dt.y,Dt.z,a()*He,se*wt*1.6,se*wt,se*wt*1.3),ne.maple[Math.floor(a()*ne.maple.length)],.3,ue)}}}),Q.length<5&&Q.push(new $e(Ot,Ht,4.2*wt,0)),M.push({x:Ot,z:Ht,r:1.1})}for(let nt=0;nt<(s?14:5);nt++){const mt=a()*He,wt=n+20+a()*26,Ct=1.1+a()*.9,kt=Math.sin(mt)*wt,Ot=Math.cos(mt)*wt,Ht=T(kt,Ot);if(y(kt,Ot)>.05||w(kt,Ot,2))continue;const ie=Qe(kt+(a()-.5)*1.6*Ct,Ht+5.4*Ct,Ot+(a()-.5)*1.2*Ct);Ra(I,Qe(kt,Ht-.3,Ot),ie,.24*Ct,.09*Ct,3812392);for(let ae=0;ae<5;ae++){const Zt=.42+ae*.145,te=Qe(kt,Ht,Ot).lerp(ie,Zt).add(Qe((a()-.5)*1.5*Ct*(1-Zt),0,(a()-.5)*1.5*Ct*(1-Zt))),Jt=(2-ae*.3)*Ct;N.add(bc(new ml(1,1),.4,nt*11+ae),ji(te.x,te.y,te.z,a()*He,Jt,Jt*.26,Jt*.85),3495498,.2,Ae=>.7+.6*Jn(te.y-.3*Ct,te.y+.4*Ct,Ae.y))}}for(let nt=0;nt<9;nt++){const mt=a()*He,wt=n+2+a()*10,Ct=.35+a()*.9,kt=Math.sin(mt)*wt,Ot=Math.cos(mt)*wt;if(w(kt,Ot,Ct+1)||y(kt,Ot)>.1)continue;const Ht=bc(new pl(1,1),.35,nt*13);F.add(Ht,ji(kt,T(kt,Ot)+Ct*.15,Ot,a()*He,Ct*(1+a()*.6),Ct*.65,Ct),8222830,.15),M.push({x:kt,z:Ot,r:Ct*1.2})}let lt=null;{const nt=oe(10,40,(ae,Zt)=>Zt<3||Zt>36?12071466:Math.abs(Math.hypot(ae-4.5,Zt-10)-2.6)<.8||Zt>18&&Zt<33&&ae>3&&ae<6&&Zt%5!==0?2760740:ae===0?13616300:15788244);l(nt);const mt=l(new rs({map:nt,side:re,emissive:2759704}));mt.onBeforeCompile=ae=>{Object.assign(ae.uniforms,g),ae.vertexShader=`uniform float uTime; uniform vec2 uWind; uniform float uWindAmp; uniform float uGust;
`+ae.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float fly = uv.x; float w = sin(uTime * 4.2 - uv.x * 3.0 + uv.y * 5.0 + position.x) * 0.5 + sin(uTime * 2.3 + uv.y * 3.0 + position.z) * 0.5;
        transformed.xz += (vec2(-uWind.y, uWind.x) * w * 0.16 + uWind * (0.05 + 0.1 * uv.y)) * fly * (0.6 + uWindAmp + uGust * 1.5);`)},mt.customProgramCacheKey=()=>"wog-banner";const wt=[],Ct=[],kt=[],Ot=[],Ht=s?9:6;for(let ae=0;ae<Ht;ae++){const Zt=Fi+.32+(ae+.5)/Ht*(He-.64),te=n+1.3+ae%2*.9,Jt=Math.sin(Zt)*te,Ae=Math.cos(Zt)*te;if(w(Jt,Ae,.6))continue;Ra(I,Qe(Jt,-.2,Ae),Qe(Jt,3.55,Ae),.035,.028,2892576,6);const de=Math.cos(Zt),ue=-Math.sin(Zt);Ra(I,Qe(Jt-de*.05,3.42,Ae-ue*.05),Qe(Jt+de*.62,3.42,Ae+ue*.62),.018,.018,2892576,5);const ce=wt.length/3;for(let qe=0;qe<=8;qe++)for(let en=0;en<=3;en++)if(wt.push(Jt+de*(.03+.58*(en/3)),3.4-2.45*(qe/8),Ae+ue*(.03+.58*(en/3))),Ct.push(ue,0,-de),kt.push(en/3,1-qe/8),qe<8&&en<3){const Sn=ce+qe*4+en;Ot.push(Sn,Sn+4,Sn+1,Sn+1,Sn+4,Sn+5)}M.push({x:Jt,z:Ae,r:.3})}const ie=new Ce;ie.setAttribute("position",new $t(wt,3)),ie.setAttribute("normal",new $t(Ct,3)),ie.setAttribute("uv",new $t(kt,2)),ie.setIndex(Ot),lt=[ie,mt]}const ht=l(new rs({vertexColors:!0})),ft=l(new rs({vertexColors:!0,flatShading:!0})),gt=l(new rs({vertexColors:!0,flatShading:!0,emissive:1704962}));gt.onBeforeCompile=nt=>{Object.assign(nt.uniforms,g),nt.vertexShader=`uniform float uTime; uniform vec2 uWind; uniform float uWindAmp; uniform float uGust;
varying vec3 vFW;
`+nt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float fk = clamp((transformed.y - 2.5) / 4.0, 0.0, 1.0);
        float fs = sin(uTime * 1.3 + transformed.x * 0.35 + transformed.z * 0.27) + 0.5 * sin(uTime * 2.7 + transformed.y * 1.3);
        transformed.xz += uWind * (fs * 0.07 + 0.06) * fk * (uWindAmp + uGust * 2.0);
        vFW = transformed;`),nt.fragmentShader=`uniform vec3 uSunDir; uniform vec3 uSunCol;
varying vec3 vFW;
`+nt.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse += uSunCol * diffuseColor.rgb * pow(clamp(dot(normalize(vFW - cameraPosition), uSunDir), 0.0, 1.0), 4.0) * 0.45;`)},gt.customProgramCacheKey=()=>"wog-foliage";const Ut=(nt,mt,wt,Ct=!0)=>{const kt=new je(l(nt),mt);return kt.castShadow=wt,kt.receiveShadow=Ct,r.add(kt),kt};Ut(I.build(),ht,!0),lt&&Ut(lt[0],lt[1],!0),Ut(F.build(),ft,!0),Ut(N.build(),gt,!0),Ut(K.build(),l(new ea({vertexColors:!0})),!1,!1);const Z=new ms(640,640,160,160);Z.rotateX(-Math.PI/2);{const nt=Z.getAttribute("position");for(let mt=0;mt<nt.count;mt++)nt.setY(mt,T(nt.getX(mt),nt.getZ(mt)));Z.computeVertexNormals()}for(;Q.length<5;)Q.push(new $e(1e4,1e4,0,0));const D=l(new rs);D.onBeforeCompile=nt=>{Object.assign(nt.uniforms,{uGA:{value:c(ne.groundA)},uGB:{value:c(ne.groundB)},uGDark:{value:c(ne.groundDark)},uDirt:{value:c(ne.dirt)},uField:{value:c(ne.field)},uLitter:{value:c(ne.litter)},uPathAxis:{value:_},uPathLen:{value:f},uArenaR:{value:n},uTrees:{value:Q}}),nt.vertexShader=`varying vec3 vGWorld;
`+nt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),nt.fragmentShader=`
      uniform vec3 uGA, uGB, uGDark, uDirt, uField, uLitter;
      uniform vec2 uPathAxis; uniform float uPathLen; uniform float uArenaR; uniform vec4 uTrees[5];
      varying vec3 vGWorld;
      ${Uh}
      float pathMask(vec2 p, float n) {
        float u = dot(p, uPathAxis), v = dot(p, vec2(-uPathAxis.y, uPathAxis.x));
        float outer = step(uPathLen, u);
        float hw = mix(0.75, 1.05, outer) + (n - 0.5) * 0.6;
        float along = smoothstep(-2.0, 2.0, u) * (1.0 - smoothstep(uPathLen + 40.0, uPathLen + 60.0, u));
        float m = (1.0 - smoothstep(hw * 0.6, hw * 1.4, abs(v - sin(u * 3.14159265 / uPathLen) * 1.2))) * along;
        return max(m * mix(0.45, 1.0, outer), (1.0 - smoothstep(1.6 + n, 3.2 + n, length(p))) * 0.26);
      }
      `+nt.fragmentShader.replace("#include <color_fragment>",`
        // Pixel turf: the pattern is sampled on square tiles that double in size with distance (so
        // they never get smaller than a dot) and the tones are cut into a few flat steps.
        float gDist = length(vGWorld - cameraPosition);
        float cell = 0.11 * exp2(max(0.0, floor(log2(gDist / 6.0))));
        vec2 p = (floor(vGWorld.xz / cell) + 0.5) * cell;
        float n1 = wog_fbm(p * 0.06), n2 = wog_fbm(p * 0.33 + 7.0), n3 = wog_noise(p * 1.9);
        n1 = floor(n1 * 7.0 + 0.5) / 7.0; n2 = floor(n2 * 7.0 + 0.5) / 7.0; n3 = floor(n3 * 4.0 + 0.5) / 4.0;
        vec3 gc = mix(uGA, uGB, smoothstep(0.3, 0.7, n1));
        gc = mix(gc, uGDark, smoothstep(0.5, 0.78, n2) * 0.55) * (0.93 + 0.12 * n3);
        // Flecks: seed heads catching the sun, small bare spots.
        float fl = wog_hash(floor(vGWorld.xz / cell) + 3.7);
        gc *= fl > 0.972 ? 1.35 : fl < 0.03 ? 0.72 : 1.0;
        float r = length(p);
        gc = mix(gc, uField * (0.7 + 0.25 * wog_noise(p * vec2(0.9, 0.25)) + 0.35 * n1), smoothstep(uArenaR + 1.0, uArenaR + 12.0, r) * 0.8);
        gc = mix(gc, uDirt * (0.82 + 0.3 * n3), pathMask(p, n2) * 0.85);
        float litter = 0.0;
        for (int i = 0; i < 5; i++) litter = max(litter, 1.0 - smoothstep(uTrees[i].z * 0.35, uTrees[i].z, length(p - uTrees[i].xy)));
        litter *= smoothstep(0.35, 0.7, wog_noise(p * 2.4 + 3.0));
        gc = mix(gc, uLitter * (0.75 + 0.45 * n3), litter * 0.85);
        diffuseColor.rgb = gc;`)},D.customProgramCacheKey=()=>"wog-ground";const G=Ut(Z,D,!1);G.name="Ground";const rt=[],at=new pe,Lt=new gn,we=new Di,le=new Yt,ye=[[1,1,1],[.92,1.06,.84],[1.1,.96,.8],[1.05,1.02,.95],[.85,.95,.8]],Oe=nt=>{const mt=ye[Math.floor(a()*ye.length)],wt=1+(a()-.5)*.18;return le.setRGB(1+(mt[0]-1)*nt,1+(mt[1]-1)*nt,1+(mt[2]-1)*nt).multiplyScalar(wt)},he=s?14e3:3400,De=new Sr(l(Vy(3)),l(Yu("short",g,{uRoot:{value:c(ne.grassRoot)},uMid:{value:c(ne.grassMid)},uTip:{value:c(ne.grassTip)},uPlume:{value:c(ne.plume)},uStiff:{value:.5},uSss:{value:.55}})),he);let Pe=0;for(let nt=0;Pe<he&&nt<he*6;nt++){const mt=Math.sqrt(a())*(n+4),wt=a()*He,Ct=Math.sin(wt)*mt,kt=Math.cos(wt)*mt;if(Mc(Ct*.42+9,kt*.42-4)<.5&&a()<.62||a()<Jn(n+.5,n+4,mt)*.85)continue;const Ot=y(Ct,kt);if(a()<Ot*.6||w(Ct,kt))continue;let Ht=.25+.3*(.35*a()+.65*Mc(Ct*.18,kt*.18));Ht=Math.max(.2,Ht*(1-Ot*.35))*(1+Jn(n,n+4,mt)*.6),we.set((a()-.5)*.45,a()*He,(a()-.5)*.45,"YXZ"),at.compose(nl.set(Ct,0,kt),Lt.setFromEuler(we),Ba.set(Ht*(.8+a()*.5),Ht,Ht)),De.setMatrixAt(Pe,at),De.setColorAt(Pe,Oe(1)),Pe++}De.count=Pe;{const nt=new Ce,mt=new si(.014,.26,.014).toNonIndexed();mt.translate(0,.13,0);const wt=new od(.055);wt.scale(1,.7,1),wt.translate(0,.28,0);const Ct=[],kt=[],Ot=[];for(const[Zt,te]of[[mt,[.18,.42,.16]],[wt,[1,1,1]]]){const Jt=Zt.getAttribute("position"),Ae=Zt.getAttribute("normal");for(let de=0;de<Jt.count;de++)Ct.push(Jt.getX(de),Jt.getY(de),Jt.getZ(de)),kt.push(Ae.getX(de),Ae.getY(de),Ae.getZ(de)),Ot.push(...te);Zt.dispose()}nt.setAttribute("position",new $t(Ct,3)),nt.setAttribute("normal",new $t(kt,3)),nt.setAttribute("color",new $t(Ot,3));const Ht=(Zt,te,Jt,Ae)=>{const de=new Sr(l(Zt),te,Jt);let ue=0;for(let ce=0;ce<Jt*3&&ue<Jt;ce++){const[qe,en,Sn,Si,kn,S]=Ae(ce),O=Math.hypot(qe,en);O<2.5||O>n+3||w(qe,en)||y(qe,en)>.25||(at.compose(nl.set(qe,S,en),Lt.setFromEuler(we.set((a()-.5)*.4,a()*He,(a()-.5)*.4)),Ba.set(Sn,Si,Sn)),de.setMatrixAt(ue,at),de.setColorAt(ue,le.set(kn)),ue++)}de.count=ue,de.receiveShadow=!0,de.frustumCulled=!1,r.add(de),rt.push(de)},ie=Array.from({length:26},()=>{const Zt=a()*He,te=3.5+Math.sqrt(a())*(n-1.5);return[Math.sin(Zt)*te,Math.cos(Zt)*te,a()<.62?14694444:16051416]}),ae=l(new rs({vertexColors:!0}));Ht(nt,ae,s?420:150,()=>{const Zt=ie[Math.floor(a()*ie.length)],te=a()*He,Jt=Math.abs(a()+a()-1)*1.9,Ae=.8+a()*.5;return[Zt[0]+Math.cos(te)*Jt,Zt[1]+Math.sin(te)*Jt,Ae,Ae*(Zt[2]===14694444?1.25:.8),Zt[2],0]}),Ht(new pl(.07),l(new rs({flatShading:!0})),s?240:50,()=>{const Zt=a()*He,te=2.5+Math.sqrt(a())*n,Jt=.5+a()*1.1;return[Math.sin(Zt)*te,Math.cos(Zt)*te,Jt,Jt*.55,[10130052,8748144,11576976][Math.floor(a()*3)],.01]})}const xn=s?12e3:3e3,Be=new Sr(l(Gy(s)),l(Yu("tall",g,{uRoot:{value:c(ne.pampasRoot)},uMid:{value:c(ne.pampasMid)},uTip:{value:c(ne.pampasTip)},uPlume:{value:c(ne.plume)},uStiff:{value:.38},uSss:{value:.45}})),xn);Pe=0;const tn=new C,H=new C,_n=new gn;for(let nt=0;Pe<xn&&nt<xn*4;nt++){const mt=a()<.22,wt=mt?n+12+a()*38:n+2.2+-Math.log(1-a()*.96)*7,Ct=a()*He;if(wt>n+50)continue;const kt=Math.sin(Ct)*wt,Ot=Math.cos(Ct)*wt,{u:Ht,v:ie}=v(kt,Ot);if(Ht>f-1&&Math.abs(ie-p(Ht))<2||w(kt,Ot,.4))continue;const ae=mt?3+Math.floor(a()*5):6+Math.floor(a()*9),Zt=1.15+a()*.5+Jn(n+3,n+14,wt)*.2;for(let te=0;te<ae&&Pe<xn;te++){const Jt=a()*He,Ae=Math.sqrt(a())*.75,de=kt+Math.cos(Jt)*Ae,ue=Ot+Math.sin(Jt)*Ae,ce=Math.min(1.9,Zt*(.85+a()*.22))*(.72+.28*Jn(n+2,n+5,wt));tn.set(Math.cos(Jt),0,Math.sin(Jt)),H.set(tn.z,0,-tn.x),_n.setFromAxisAngle(Dr,a()*He),Lt.setFromAxisAngle(H,.05+Ae*.3+a()*.08).multiply(_n),at.compose(nl.set(de,T(de,ue)-.12,ue),Lt,Ba.set(ce,ce,ce)),Be.setMatrixAt(Pe,at),Be.setColorAt(Pe,Oe(.8)),Pe++}}Be.count=Pe;for(const nt of[De,Be])nt.frustumCulled=!1,nt.receiveShadow=!0,r.add(nt);{const nt=[],mt=[],wt=c(ne.horizon),Ct=c(14256762),kt=new Yt,Ot=new Yt,Ht=Wu(3805657),ie=[{r:128,depth:16,base:4,amp:15,color:4866674},{r:166,depth:22,base:9,amp:26,color:6643090},{r:212,depth:28,base:14,amp:38,color:8748203}],ae=200;for(const te of ie){const Jt=[Ht()*He,Ht()*He,Ht()*He,Ht()*He],Ae=de=>{const ue=(ce,qe)=>Math.pow(1-Math.abs(Math.sin(de*ce+qe)),2.2);return te.base+te.amp*(.5*ue(3,Jt[0])+.3*ue(7,Jt[1])+.14*ue(17,Jt[2])+.06*ue(41,Jt[3]))};for(let de=0;de<ae;de++){const ue=de/ae*He,ce=(de+1)/ae*He,qe=(O,$,q)=>[Math.sin(O)*$,q,Math.cos(O)*$],en=qe(ue,te.r,-14),Sn=qe(ce,te.r,-14),Si=qe(ue,te.r+te.depth,Ae(ue)),kn=qe(ce,te.r+te.depth,Ae(ce));nt.push(...en,...Sn,...kn,...en,...kn,...Si);const S=.5-.5*Math.cos(ue-_c);kt.set(te.color).lerp(wt,.55),Ot.set(te.color).lerp(Ct,S*.3);for(const O of[kt,kt,Ot,kt,Ot,Ot])mt.push(O.r,O.g,O.b)}}const Zt=new Ce;Zt.setAttribute("position",new $t(nt,3)),Zt.setAttribute("color",new $t(mt,3)),Ut(Zt,l(new ea({vertexColors:!0,side:re})),!1,!1)}const Le=l(qy()),k=s?400:120,b=l(new rs({map:Le,alphaTest:.5,side:re}));b.onBeforeCompile=nt=>{Object.assign(nt.uniforms,g),nt.vertexShader=`varying vec3 vLW;
`+nt.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),nt.fragmentShader=`uniform vec3 uSunDir; uniform vec3 uSunCol;
varying vec3 vLW;
`+nt.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      float lb = pow(clamp(dot(normalize(vLW - cameraPosition), uSunDir), 0.0, 1.0), 3.0);
      totalEmissiveRadiance += diffuseColor.rgb * (0.3 + uSunCol * lb * 0.35);`)},b.customProgramCacheKey=()=>"wog-leaves";const Y=new Sr(l(new ms(1,1)),b,k);Y.frustumCulled=!1;const J=22,j=new Float32Array(k*3),dt=new Float32Array(k*3),vt=new Float32Array(k*3),tt=new Float32Array(k*3),st=[12593180,14172959,15234090,15770929,10361627,13851170],xt=(nt,mt,wt)=>{const Ct=a()*He,kt=Math.sqrt(a())*J;j[nt*3]=mt.x+Math.cos(Ct)*kt-m.x*8,j[nt*3+1]=wt?a()*11:5+a()*7,j[nt*3+2]=mt.z+Math.sin(Ct)*kt-m.y*8;for(let Ot=0;Ot<3;Ot++)dt[nt*3+Ot]=a()*He,vt[nt*3+Ot]=(a()-.5)*6;tt[nt*3]=.14+a()*.08,tt[nt*3+1]=.45+a()*.45,tt[nt*3+2]=a()*He};for(let nt=0;nt<k;nt++)xt(nt,Qe(0,0,0),!0),Y.setColorAt(nt,le.set(st[nt%st.length]));r.add(Y);const Bt=s?240:70,Mt=l(new Ce);{const nt=new Float32Array(Bt*4);for(let mt=0;mt<nt.length;mt++)nt[mt]=a();Mt.setAttribute("position",new $t(new Float32Array(Bt*3),3)),Mt.setAttribute("aSeed",new $t(nt,4))}const _t=l(new Ln({transparent:!0,depthWrite:!1,blending:Us,fog:!1,uniforms:{uTime:g.uTime,uWind:g.uWind,uGust:g.uGust,uFocus:g.uFocus,uPx:{value:800},uColor:{value:c(ne.mote)}},vertexShader:`
      uniform float uTime, uGust, uPx; uniform vec2 uWind; uniform vec3 uFocus;
      attribute vec4 aSeed; varying float vA;
      void main() {
        vec3 box = vec3(34.0, 3.0, 34.0);
        vec3 p = aSeed.xyz * box;
        p.xz += uWind * uTime * (0.4 + aSeed.w * 0.5) * (1.0 + uGust);
        p += vec3(sin(uTime * 0.7 + aSeed.w * 40.0), 0.5 * sin(uTime * 0.9 + aSeed.w * 17.0), cos(uTime * 0.6 + aSeed.w * 23.0)) * 0.5;
        vec3 lo = uFocus - box * 0.5;
        vec2 rel = mod(p.xz - lo.xz, box.xz);
        vec3 wp = vec3(lo.x + rel.x, 0.25 + mod(p.y, box.y), lo.z + rel.y);
        vec2 e = abs(rel / box.xz * 2.0 - 1.0);
        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        vA = (1.0 - smoothstep(0.7, 1.0, max(e.x, e.y))) * (0.45 + 0.55 * sin(uTime * 1.7 + aSeed.w * 60.0)) * (1.0 - smoothstep(8.0, 20.0, -mv.z));
        gl_PointSize = min(16.0, (0.025 + 0.03 * aSeed.w) * uPx * projectionMatrix[1][1] * 0.5 / max(-mv.z, 0.1));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; varying float vA;
      void main() {
        float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * max(vA, 0.0);
        gl_FragColor = vec4(uColor * a * 0.42, 1.0);
        #include <colorspace_fragment>
      }`})),zt=new e0(Mt,_t);zt.frustumCulled=!1,zt.renderOrder=10,r.add(zt);let Wt=0,jt=0,B=100,yt=0;const it=new C,pt=new C,Et=new C,ot=new C;pt.crossVectors(Dr,u).normalize(),Et.crossVectors(u,pt).normalize();const Vt=new Kt,Nt=new C,We=new C;function Se(nt,mt,wt,Ct,kt=Hy){mt=Math.min(Math.max(mt,0),.1),it.copy(wt);const Ot=yc+Math.sin(nt*.05)*.22+Math.sin(nt*.17+1.3)*.07;m.set(Math.cos(Ot),Math.sin(Ot)),Wt*=Math.exp(-mt/.5),jt+=(Wt-jt)*Math.min(1,mt*12),B+=mt,g.uTime.value=nt,g.uWind.value.copy(m),g.uWindAmp.value=.62+.18*Math.sin(nt*.23),g.uGust.value=jt,g.uWave.value.w=B,g.uWaveAmp.value=yt*Math.exp(-B*1.4)*Jn(0,.06,B),g.uFocus.value.copy(wt);const Ht=g.uBenders.value,ie=Math.min(8,Ct.length);for(let ue=0;ue<ie;ue++)Ht[ue].copy(Ct[ue]);g.uBenderCount.value=ie;const ae=2*mr/L.shadow.mapSize.x,Zt=Math.round(wt.dot(pt)/ae)*ae,te=Math.round(wt.dot(Et)/ae)*ae;ot.copy(pt).multiplyScalar(Zt).addScaledVector(Et,te).addScaledVector(u,wt.dot(u)),L.target.position.copy(ot),L.position.copy(ot).addScaledVector(u,80),L.target.updateMatrixWorld();const Jt=1+jt*3.5,Ae=-m.y,de=m.x;for(let ue=0;ue<k;ue++){const ce=ue*3,qe=tt[ce+2],en=Math.sin(nt*1.7+qe)*.6,Sn=(1+qe%1*.8)*Jt;j[ce]+=(m.x*Sn+Ae*en)*mt,j[ce+2]+=(m.y*Sn+de*en)*mt,j[ce+1]-=tt[ce+1]*(1+.6*Math.sin(nt*2.3+qe*3))*mt;for(let $=0;$<3;$++)dt[ce+$]+=vt[ce+$]*mt*(1+jt*1.5);const Si=j[ce]-wt.x,kn=j[ce+2]-wt.z;(j[ce+1]<.02||Si*Si+kn*kn>(J+10)**2)&&xt(ue,wt,!1),Lt.setFromEuler(we.set(dt[ce],dt[ce+1],dt[ce+2]));const S=Math.hypot(j[ce]-kt.x,j[ce+1]-kt.y,j[ce+2]-kt.z),O=tt[ce]*Math.max(0,Math.min(1,(S-2.2)/1.4));at.compose(Nt.set(j[ce],j[ce+1],j[ce+2]),Lt,We.set(O,O,O)),Y.setMatrixAt(ue,at)}Y.instanceMatrix.needsUpdate=!0,t.getDrawingBufferSize(Vt),_t.uniforms.uPx.value=Vt.y}function ai(nt){const mt=Qh.clamp(nt,0,1);Wt=Math.max(Wt,mt),yt=mt,B=0,g.uWave.value.set(it.x,it.y,it.z,0)}function ui(){i.remove(r),i.fog===h&&(i.fog=null),i.background===d&&(i.background=null),L.shadow.dispose();for(const nt of o)nt.dispose();De.dispose(),Be.dispose(),Y.dispose();for(const nt of rt)nt.dispose();o.length=0}return Se(0,0,new C,[]),{update:Se,sun:L,wind:m,gust:ai,dispose:ui}}function qy(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");if(e){e.translate(64/2,64*.54);const s=[[0,1],[1.05,.9],[-1.05,.9],[2.1,.55],[-2.1,.55]];e.beginPath();for(let a=0;a<=160;a++){const r=a/160*He-Math.PI;let o=.22;for(const[h,d]of s)o+=d*Math.exp(-(((r-h)/.3)**2));o*=(1+.08*Math.sin(r*26))*64*.36;const l=Math.sin(r)*o,c=-Math.cos(r)*o;a===0?e.moveTo(l,c):e.lineTo(l,c)}e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="rgba(120,60,40,0.55)",e.lineWidth=1.2;for(const[a]of s)e.beginPath(),e.moveTo(0,0),e.lineTo(Math.sin(a)*64*.3,-Math.cos(a)*64*.3),e.stroke();e.beginPath(),e.moveTo(0,0),e.lineTo(0,64*.4),e.lineWidth=2,e.stroke()}const n=new ad(t);return n.colorSpace=yn,n}const Ha=.07,wc=.11,Sc=.085;function F0(i,t){const e=Math.cos(i),n=Math.sin(i);return i>=0?(t.f=wc+Ha*n-wc*e,t.y=Ha*e+wc*n):(t.f=-Sc+Ha*n+Sc*e,t.y=Ha*e-Sc*n),t}function z0(i){return .6-.28*Math.max(0,Math.min(1,(i+.4)/.8))}const ts=(i,t,e)=>new C(i,t,e);function zn(){return{pelvis:ts(0,.92,0),pelvisYaw:0,torsoYaw:0,lean:.05,roll:0,headYaw:0,headPitch:0,handR:ts(-.28,1,.3),bladeR:ts(0,.5,1).normalize(),edgeR:ts(0,1,0),handL:ts(.26,1.05,.22),bladeL:ts(.2,0,1).normalize(),edgeL:ts(0,1,0),footR:ts(-.13,0,-.12),footL:ts(.13,0,.14),bodyPitch:0,bodyRoll:0,bodyYaw:0,bowDraw:0,bowInHand:0,footYawL:0,footYawR:0,footPitchL:0,footPitchR:0,grip:1}}function ke(i,t=zn()){return t.pelvis.copy(i.pelvis),t.pelvisYaw=i.pelvisYaw,t.torsoYaw=i.torsoYaw,t.lean=i.lean,t.roll=i.roll,t.headYaw=i.headYaw,t.headPitch=i.headPitch,t.handR.copy(i.handR),t.bladeR.copy(i.bladeR),t.edgeR.copy(i.edgeR),t.handL.copy(i.handL),t.bladeL.copy(i.bladeL),t.edgeL.copy(i.edgeL),t.footR.copy(i.footR),t.footL.copy(i.footL),t.bodyPitch=i.bodyPitch,t.bodyRoll=i.bodyRoll,t.bodyYaw=i.bodyYaw,t.bowDraw=i.bowDraw,t.bowInHand=i.bowInHand,t.footYawL=i.footYawL,t.footYawR=i.footYawR,t.footPitchL=i.footPitchL,t.footPitchR=i.footPitchR,t.grip=i.grip,t}const Re=(i,t,e)=>i+(t-i)*e;function Ue(i,t,e,n){return n.pelvis.lerpVectors(i.pelvis,t.pelvis,e),n.pelvisYaw=Re(i.pelvisYaw,t.pelvisYaw,e),n.torsoYaw=Re(i.torsoYaw,t.torsoYaw,e),n.lean=Re(i.lean,t.lean,e),n.roll=Re(i.roll,t.roll,e),n.headYaw=Re(i.headYaw,t.headYaw,e),n.headPitch=Re(i.headPitch,t.headPitch,e),n.handR.lerpVectors(i.handR,t.handR,e),On(i.bladeR,t.bladeR,e,n.bladeR),On(i.edgeR,t.edgeR,e,n.edgeR),n.handL.lerpVectors(i.handL,t.handL,e),On(i.bladeL,t.bladeL,e,n.bladeL),On(i.edgeL,t.edgeL,e,n.edgeL),n.footR.lerpVectors(i.footR,t.footR,e),n.footL.lerpVectors(i.footL,t.footL,e),n.bodyPitch=Re(i.bodyPitch,t.bodyPitch,e),n.bodyRoll=Re(i.bodyRoll,t.bodyRoll,e),n.bodyYaw=Re(i.bodyYaw,t.bodyYaw,e),n.bowDraw=Re(i.bowDraw,t.bowDraw,e),n.bowInHand=Re(i.bowInHand,t.bowInHand,e),n.footYawL=Re(i.footYawL,t.footYawL,e),n.footYawR=Re(i.footYawR,t.footYawR,e),n.footPitchL=Re(i.footPitchL,t.footPitchL,e),n.footPitchR=Re(i.footPitchR,t.footPitchR,e),n.grip=Re(i.grip,t.grip,e),n}function zi(i,t,e,n,s,a,r){return a.pelvis.lerpVectors(i.pelvis,t.pelvis,e),a.pelvisYaw=Re(i.pelvisYaw,t.pelvisYaw,e),a.footR.lerpVectors(i.footR,t.footR,e),a.footL.lerpVectors(i.footL,t.footL,e),a.footYawL=Re(i.footYawL,t.footYawL,e),a.footYawR=Re(i.footYawR,t.footYawR,e),a.footPitchL=Re(i.footPitchL,t.footPitchL,e),a.footPitchR=Re(i.footPitchR,t.footPitchR,e),a.grip=Re(i.grip,t.grip,s),a.bodyPitch=Re(i.bodyPitch,t.bodyPitch,e),a.bodyRoll=Re(i.bodyRoll,t.bodyRoll,e),a.bodyYaw=Re(i.bodyYaw,t.bodyYaw,e),a.torsoYaw=Re(i.torsoYaw,t.torsoYaw,n),a.lean=Re(i.lean,t.lean,n),a.roll=Re(i.roll,t.roll,n),a.headYaw=Re(i.headYaw,t.headYaw,n),a.headPitch=Re(i.headPitch,t.headPitch,n),r?(qu(i.handR,t.handR,r,s,a.handR),qu(i.handL,t.handL,r,s,a.handL)):(a.handR.lerpVectors(i.handR,t.handR,s),a.handL.lerpVectors(i.handL,t.handL,s)),On(i.bladeR,t.bladeR,s,a.bladeR),On(i.edgeR,t.edgeR,s,a.edgeR),On(i.bladeL,t.bladeL,s,a.bladeL),On(i.edgeL,t.edgeL,s,a.edgeL),a.bowDraw=Re(i.bowDraw,t.bowDraw,s),a.bowInHand=Re(i.bowInHand,t.bowInHand,s),a}const Ca=new C,Lo=new C;function qu(i,t,e,n,s){Ca.subVectors(i,e),Lo.subVectors(t,e);const a=Ca.length(),r=Lo.length();return a<1e-4||r<1e-4?s.lerpVectors(i,t,n):(Ca.multiplyScalar(1/a),Lo.multiplyScalar(1/r),On(Ca,Lo,n,Ca),s.copy(e).addScaledVector(Ca,a+(r-a)*n))}const gr=new C,ko=new C;function On(i,t,e,n){const s=Math.max(-1,Math.min(1,i.dot(t)));if(s>.9999)return n.lerpVectors(i,t,e).normalize();s<-.9999?(ko.set(0,1,0).addScaledVector(i,-i.y),ko.lengthSq()<1e-6&&ko.set(1,0,0).addScaledVector(i,-i.x),gr.crossVectors(i,ko).normalize()):gr.crossVectors(i,t).normalize();const a=Math.acos(s)*e,r=Math.cos(a),o=Math.sin(a),l=i.x,c=i.y,h=i.z,d=gr.x,u=gr.y,m=gr.z,g=d*l+u*c+m*h;return n.set(l*r+(u*h-m*c)*o+d*g*(1-r),c*r+(m*l-d*h)*o+u*g*(1-r),h*r+(d*c-u*l)*o+m*g*(1-r)),n.normalize()}function Ku(i,t,e){return ke(i,e),t.hand&&e.handR.set(...t.hand),t.blade&&e.bladeR.set(...t.blade).normalize(),t.edge&&e.edgeR.set(...t.edge).normalize(),t.lhand&&e.handL.set(...t.lhand),t.lblade&&e.bladeL.set(...t.lblade).normalize(),t.ledge&&e.edgeL.set(...t.ledge).normalize(),t.torso!==void 0&&(e.torsoYaw=t.torso),t.pelvisYaw!==void 0&&(e.pelvisYaw=t.pelvisYaw),t.lean!==void 0&&(e.lean=t.lean),t.roll!==void 0&&(e.roll=t.roll),t.pelvisY!==void 0&&(e.pelvis.y=t.pelvisY),t.step!==void 0&&(e.footL.z=.14+t.step,e.footR.z=-.12-t.step*.6),t.head!==void 0&&(e.headYaw=t.head),t.headPitch!==void 0&&(e.headPitch=t.headPitch),t.bodyPitch!==void 0&&(e.bodyPitch=t.bodyPitch),t.bodyRoll!==void 0&&(e.bodyRoll=t.bodyRoll),t.draw!==void 0&&(e.bowDraw=t.draw),t.bow!==void 0&&(e.bowInHand=t.bow),e}const es=4,ci=10,sn=8,ln=new C,$u=new gn,ns=new C,vr=new C;class Ky{constructor(t,e,n){this.width=t,this.length=e;const s=(sn+1)*(ci+1),a=s*2,r=new Ce;r.setAttribute("position",new ze(new Float32Array(a*3),3));const o=new ze(new Float32Array(a*3),3);r.setAttribute("normal",o),r.setAttribute("inkDir",new ze(new Float32Array(a*3),3));const l=new Float32Array(a*2),c=[];for(let h=0;h<=ci;h++)for(let d=0;d<=sn;d++){const u=h*(sn+1)+d;for(const m of[0,s])l[(m+u)*2]=d/sn,l[(m+u)*2+1]=1-h/ci;if(h<ci&&d<sn){c.push(u,u+sn+2,u+1,u,u+sn+1,u+sn+2);const m=s+u;c.push(m,m+1,m+sn+2,m,m+sn+2,m+sn+1)}}r.setAttribute("uv",new ze(l,2)),r.setIndex(c),this.mesh=Xt(r,n),this.mesh.frustumCulled=!1;for(const h of this.mesh.children)h.frustumCulled=!1;this.group.add(this.mesh)}width;length;group=new Rn;mesh;ang=new Float64Array(es);vel=new Float64Array(es);side=new Float64Array(es);sideVel=new Float64Array(es);last=new C;drift=new C;lastYaw=0;spin=0;init=!1;clock=0;update(t,e,n,s,a,r){const o=s.rotation.y;if(this.init||(this.last.copy(s.position),this.lastYaw=o,this.init=!0),r>0){const l=Math.min(r,.05);this.clock+=l,ln.subVectors(s.position,this.last).multiplyScalar(1/r),ln.lengthSq()>900&&ln.set(0,0,0),this.drift.lerp(ln,1-Math.exp(-r*12));const c=Math.atan2(Math.sin(o-this.lastYaw),Math.cos(o-this.lastYaw))/r;this.spin+=(Math.max(-14,Math.min(14,c))-this.spin)*(1-Math.exp(-r*12)),this.last.copy(s.position),this.lastYaw=o;const h=o+n,d=this.drift.x*Math.sin(h)+this.drift.z*Math.cos(h),u=this.drift.x*Math.cos(h)-this.drift.z*Math.sin(h),m=Math.hypot(d,u),g=Math.max(-.1,Math.min(.62,d*.095)),_=Math.max(-.6,Math.min(.6,u*.07+this.spin*.06)),f=Math.ceil(l/.009),p=l/f;for(let v=0;v<f;v++)for(let E=0;E<es;E++){const y=Math.sin(this.clock*(5+m*1.6)-E*1.1)*(.016+.014*Math.min(6,m))*(.5+E*.35),M=E===0?1:.12,w=(.06+g)*M+y,T=170/(1+E*.55);this.vel[E]+=((w-this.ang[E])*T-this.vel[E]*13)*p,this.ang[E]=Math.max(-.12,Math.min(1.5,this.ang[E]+this.vel[E]*p)),this.sideVel[E]+=((_*M-this.side[E])*T*.7-this.sideVel[E]*10)*p,this.side[E]+=this.sideVel[E]*p}}this.group.position.copy(t),$u.setFromAxisAngle(vr.set(0,1,0),n),this.group.quaternion.copy($u).slerp(e,a),this.drawSheet(a)}drawSheet(t){const e=this.mesh.geometry,n=e.getAttribute("position"),s=e.getAttribute("normal"),a=e.getAttribute("inkDir"),r=(sn+1)*(ci+1),o=this.length/ci;let l=0,c=0,h=0,d=0,u=0;const m=1-t;for(let g=0;g<=ci;g++){const _=g/ci,f=Math.min(es-1,Math.floor(_*es));d+=(this.ang[f]*m+.04*t)*(es/ci),u+=this.side[f]*m*(es/ci),g===0&&(d=this.ang[0]*m*.6);const p=this.width*(.27+.26*Math.min(1,_*1.25));for(let v=0;v<=sn;v++){const E=v/sn*2-1,y=E*E*(.085-.05*_),M=Math.cos(E*Math.PI*2.5)*.02*_,w=y+M-.055*Math.sin(Math.PI*Math.min(1,_*1.15+.05))*m;n.setXYZ(g*(sn+1)+v,h-E*p,l+w*Math.sin(d),c+w*Math.cos(d))}l-=o*Math.cos(d)*Math.cos(u),c-=o*Math.sin(d),h-=o*Math.sin(u)}for(let g=0;g<=ci;g++)for(let _=0;_<=sn;_++){const f=g*(sn+1)+_;vr.fromBufferAttribute(n,g*(sn+1)+Math.min(sn,_+1)).sub(ln.fromBufferAttribute(n,g*(sn+1)+Math.max(0,_-1))),ns.fromBufferAttribute(n,Math.min(ci,g+1)*(sn+1)+_).sub(ln.fromBufferAttribute(n,Math.max(0,g-1)*(sn+1)+_)),vr.normalize(),ln.crossVectors(ns,vr).normalize(),s.setXYZ(f,ln.x,ln.y,ln.z);const p=r+f;s.setXYZ(p,-ln.x,-ln.y,-ln.z),n.setXYZ(p,n.getX(f)-ln.x*.016,n.getY(f)-ln.y*.016,n.getZ(f)-ln.z*.016);const v=_===0?-1:_===sn?1:0;ns.normalize().multiplyScalar(g===ci?1:g===0?-1:0).addScaledVector(vr,v),a.setXYZ(f,ln.x*.6+ns.x,ln.y*.6+ns.y,ln.z*.6+ns.z),a.setXYZ(p,-ln.x*.6+ns.x,-ln.y*.6+ns.y,-ln.z*.6+ns.z)}n.needsUpdate=!0,s.needsUpdate=!0,a.needsUpdate=!0}}const $y={player:{skin:14856328,cloth:9289064,cloth2:5129272,trim:13648943,metal:15660024,hat:"hood",skirt:"tunic",cape:2321528,armor:!1,weapon:"shortsword",offhand:"buckler",bulk:1},ronin:{skin:13342316,cloth:4881608,cloth2:5923972,trim:15919308,metal:15133938,hat:"jingasa",skirt:"hakama",cape:null,armor:!1,weapon:"katana",offhand:"none",bulk:1},shield:{skin:13209704,cloth:10119748,cloth2:6183524,trim:11680302,metal:14212837,hat:"bowl",skirt:"armor",cape:null,armor:!0,weapon:"shortyari",offhand:"tate",bulk:1.08},spear:{skin:14263422,cloth:13137976,cloth2:4608126,trim:15786684,metal:15133938,hat:"jingasaDark",skirt:"hakama",cape:null,armor:!1,weapon:"yari",offhand:"none",bulk:1},armored:{skin:13080178,cloth:6581402,cloth2:4211292,trim:14198336,metal:15659766,hat:"kabuto",skirt:"armor",cape:null,armor:!0,weapon:"nodachi",offhand:"none",bulk:1.18},duelist:{skin:14263422,cloth:6180008,cloth2:4208238,trim:14692426,metal:15133938,hat:"mask",skirt:"short",cape:null,armor:!1,weapon:"wakizashi",offhand:"wakizashi",bulk:.95},archer:{skin:15119500,cloth:15393480,cloth2:3819632,trim:15787724,metal:15133938,hat:"band",skirt:"hakama",cape:null,armor:!1,weapon:"knife",offhand:"yumi",bulk:.98},boss:{skin:13080178,cloth:12857390,cloth2:3943482,trim:15777872,metal:16054010,hat:"kabutoBoss",skirt:"armor",cape:2762564,armor:!0,weapon:"katana",offhand:"none",bulk:1.15},dummy:{skin:14203e3,cloth:13149288,cloth2:10123336,trim:8017458,metal:8947848,hat:"straw",skirt:"none",cape:null,armor:!1,weapon:"none",offhand:"none",bulk:1.05}},Zy=(i,t,e)=>{const n=Math.abs(i-10.5);if(e)return t>=8&&t<=12&&n+Math.abs(t-10)*.8<2.2&&!(n<1&&t===10);const s=n+Math.abs(t-8.5);return s<5&&!(s>2.4&&s<3.8)},Ec=5812348,Na=new C(0,1,0),ii=new C,Jy=new C,Xs=new C,Zu=new C,Ju=new pe;class gi{mesh;constructor(t,e,n=!0){this.mesh=new je(typeof t=="number"?D0(t):t,e),this.mesh.castShadow=!0,n&&$r(this.mesh)}place(t,e,n){ii.subVectors(e,t);const s=ii.length();this.mesh.position.copy(t),s>1e-5&&(n?Bi(this.mesh,Jy.copy(ii),n):this.mesh.quaternion.setFromUnitVectors(Na,ii.multiplyScalar(1/s))),this.mesh.scale.set(1,Math.max(s,.001),1)}}const O0=3752783,yl=i=>cn(i,{emissive:O0}),Qu=new rd(1,14),ju=new ea({color:1712176,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Pa=.58,tf=new C(.165,.06,.07),Qy=new C(.12,-.66,-.74).normalize(),Tc=new C(.24,-.86,-.36).normalize(),jy=new C,tM=40,ef=.875,Do={f:0,y:0};function nf(i,t,e,n){return F0(e,Do),n.set(i.x+Do.f*Math.sin(t),i.y+Do.y,i.z+Do.f*Math.cos(t))}function Io(i,t){return ct.q.setFromEuler(ct.e.set(t,i,0,"YXZ"))}const Ne=()=>new C,ct={hipQ:new gn,chestQ:new gn,bodyQ:new gn,headQ:new gn,q:new gn,q2:new gn,e:new Di,m:new pe,pivot:Ne(),chestTop:Ne(),shR:Ne(),shL:Ne(),headPos:Ne(),hipR:Ne(),hipL:Ne(),handR:Ne(),handL:Ne(),elbowR:Ne(),elbowL:Ne(),poleR:Ne(),poleL:Ne(),ankR:Ne(),ankL:Ne(),footR:Ne(),footL:Ne(),kneeR:Ne(),kneeL:Ne(),poleKR:Ne(),poleKL:Ne(),fwdR:Ne(),fwdL:Ne(),pel:Ne(),bladeR:Ne(),edgeR:Ne(),bladeL:Ne(),edgeL:Ne(),tmp:Ne(),tmp2:Ne()};function sf(i){return i.sub(ct.pivot).applyQuaternion(ct.bodyQ).add(ct.pivot)}const eM=[ct.chestTop,ct.shR,ct.shL,ct.headPos,ct.hipR,ct.hipL,ct.elbowR,ct.elbowL,ct.handR,ct.handL,ct.kneeR,ct.kneeL,ct.ankR,ct.ankL,ct.footR,ct.footL];class Is{dir=new C;init=!1;static t=new C;static u=new C;static w=new C;solve(t,e,n,s,a,r,o){const l=Is.t.subVectors(e,t);let c=l.length();c<1e-5?l.set(0,-1,0):l.multiplyScalar(1/c),c=Math.min(n+s-1e-4,Math.max(Math.abs(n-s)+1e-4,c));const h=Is.u.copy(a).addScaledVector(l,-a.dot(l)),d=h.length(),u=a.length()||1;if(!this.init)d<1e-4&&h.set(0,0,1).addScaledVector(l,-l.z),this.dir.copy(h).normalize(),this.init=!0;else if(d>.15*u&&r>0){h.multiplyScalar(1/d);const _=Math.acos(Math.max(-1,Math.min(1,this.dir.dot(h))));if(_>1e-5){const f=Math.min(_*(1-Math.exp(-r*30)),tM*r),p=Is.w.crossVectors(this.dir,h);p.lengthSq()<1e-10&&p.copy(l),this.dir.applyAxisAngle(p.normalize(),f)}}this.dir.addScaledVector(l,-this.dir.dot(l)),this.dir.lengthSq()<1e-8&&this.dir.copy(h.lengthSq()>1e-8?h:Xs.set(0,0,1).addScaledVector(l,-l.z)),this.dir.normalize();const m=(n*n+c*c-s*s)/(2*n*c),g=Math.sqrt(Math.max(0,1-m*m));return o.copy(t).addScaledVector(l,n*m).addScaledVector(this.dir,n*g)}}function Bi(i,t,e){ii.copy(t).normalize(),Xs.copy(e).addScaledVector(ii,-e.dot(ii)),Xs.lengthSq()<1e-6&&Xs.set(0,0,1).addScaledVector(ii,-ii.z),Xs.normalize(),Zu.crossVectors(ii,Xs).normalize(),Ju.makeBasis(Zu,ii,Xs),i.quaternion.setFromRotationMatrix(Ju)}function B0(i){const t=new Rn,e=i==="shortsword"||i==="yari"||i==="shortyari",n=cn(16777215,{emissive:O0,map:oe(8,6,(h,d)=>h===3||h===4?16777215:e?h===0||h===7?16777215:d>1&&i==="shortsword"&&(h===1||h===2||h===5||h===6)?10135222:12766424:h===0||h===7?7832207:h===1||h===6?11121858:13818596)}),s=cn(2893346),a=cn(14264639),r=cn(9067060),o=(h,d,u,m,g,_=0,f=0)=>{const p=An(h,d,u,m);return p.position.set(_,g,f),t.add(p),p},l=h=>t.add(Xt(qt(h.map(([d,u,m,g,_])=>[d,u*1.35,m*1.3,g,_]),{seg:8,n:1.25}),n)),c=(h,d=s)=>t.add(Xt(qt(h,{seg:8}),d));switch(i){case"shortsword":return l([[.08,.011,.036],[.2,.011,.031],[.48,.01,.035],[.6,.008,.027],[.7,.002,.004]]),o(.045,.034,.2,a,.07),o(.04,.05,.026,a,.076,0,.1),o(.04,.05,.026,a,.076,0,-.1),c([[-.075,.017,.019],[-.02,.021,.023],[.055,.017,.019]]),c([[-.12,.012,.012],[-.1,.028,.028],[-.075,.014,.014]],a),{group:t,tip:.7,base:.1};case"katana":case"nodachi":case"wakizashi":{const h=i==="nodachi"?1.1:i==="katana"?.78:.5,d=i==="wakizashi"?.16:i==="nodachi"?.36:.29,u=i==="nodachi"?.031:.027,m=[];for(let _=0;_<=6;_++){const f=_/6;m.push([.05+h*f,.0085*(1-.35*f),_===6?.003:u*(1-.22*f),0,-.075*h*f*f+(_===6?-.012:0)])}l(m),c([[.024,.046,.05],[.038,.046,.05]],a),c([[.04,.013,.024],[.075,.011,.023]],a);const g=cn(16777215,{map:oe(6,12,(_,f)=>(_+f)%3===0?14208440:2893346)});return c([[.025-d,.017,.021],[.02,.018,.022]],g),c([[.005-d,.012,.016],[.028-d,.019,.023]],a),{group:t,tip:.05+h,base:.1}}case"yari":case"shortyari":{const h=i==="yari"?1:.45,d=i==="yari"?1.6:.9;return c([[-h,.017,.017],[d,.016,.016]],r),c([[-h-.03,.012,.012],[-h+.05,.022,.022]],a),l([[d,.012,.02],[d+.05,.014,.036],[d+.17,.011,.027],[d+.26,.002,.004]]),c([[d-.13,.021,.021],[d+.01,.025,.025]],a),c([[d-.24,.04,.04],[d-.17,.036,.036],[d-.12,.018,.018]],cn(13123631)),{group:t,tip:d+.26,base:d-.1}}case"knife":return l([[.03,.009,.02],[.18,.008,.018],[.26,.002,.004]]),c([[-.07,.016,.018],[.03,.016,.018]]),{group:t,tip:.26,base:.05};default:return{group:t,tip:.1,base:0}}}function nM(i,t){const e=new Rn,n=(s,a,r,o)=>(s.position.set(a,r,o),e.add(s),s);switch(i){case"buckler":{const s=yl(13620958);n(((l,c,h)=>{const d=new je(new Ri(l,l,c,18),h);return d.castShadow=!0,$r(d),d})(.196,.022,s),0,-.004,0);const r=cn(16777215,{map:oe(20,4,l=>l%5===0?5125152:l%5===2?9068608:7621680)});n(Xt(qt([[-.022,.08,.08],[-.018,.176,.176],[-.012,.18,.18]],{seg:18}),r,!1),0,0,0),n(An(.05,.03,.3,cn(3811872),!1),0,-.03,0);const o=cn(16777215,{map:oe(20,6,(l,c)=>c===5?5913124:l%5===0?ut(10119740,.72):10119740)});n(Xt(qt([[0,.172,.172],[.014,.165,.165],[.034,.075,.075]],{seg:14}),o),0,0,0),n(Xt(qt([[.02,.066,.066],[.045,.052,.052],[.062,.022,.022]],{seg:10}),s),0,0,0);for(let l=0;l<6;l++)n(An(.02,.012,.02,s,!1),Math.sin(l*Math.PI/3)*.135,.024,Math.cos(l*Math.PI/3)*.135);return{group:e,tip:0,base:0}}case"tate":{const s=Ny(["bbbbbbbb","wwwwwwww","wwwwwwww","wwwttwww","wwtwwtww","wwtwwtww","wwwttwww","wwwwwwww","wwwwwwww","bbbbbbbb","wwwwwwww","wwwwwwww"],{w:11680302,b:3812386,t:t.trim===11680302?15787724:t.trim}),a=cn(8014384),r=yl(6975096),o=cn(16777215,{map:oe(6,12,(h,d)=>h%3===0?5124128:(d*5+h)%9===0?6964272:8738874)}),l=cn(16777215,{map:oe(5,16,(h,d)=>d===2||d===13?3812386:(h*7+d*3)%17===0?9067080:h===0?8792095:11680302)}),c=cn(16777215,{map:s});n(An(.2,.96,.036,[a,a,a,a,c,o]),0,0,.03);for(const h of[-1,1]){const d=n(An(.17,.92,.034,[a,a,a,a,l,o]),h*.178,-.01,.012);d.rotation.y=h*.24;for(const u of[-.36,.36])n(An(.18,.04,.046,r,!1),h*.178,u,.013).rotation.y=h*.24}for(const h of[-.36,.36])n(An(.205,.04,.05,r,!1),0,h,.031);for(const[h,d]of[[-.13,.2],[.06,-.14]])n(An(.014,.014,.13,cn(14206106),!1),h,d,.1).rotation.set(.25,h*1.4,0);return{group:e,tip:.48,base:-.46}}case"wakizashi":{const s=B0("wakizashi");return{group:s.group,tip:s.tip,base:s.base}}case"yumi":{const r=[];for(let l=0;l<=8;l++){const c=-.72+1.97*l/8,h=(c- -.72)/(1.25- -.72);r.push(new C(0,c,Math.sin(h*Math.PI)*.14-Math.sin(h*Math.PI*2)*.02))}e.add(H0(r,cn(4861984))),n(An(.05,.1,.05,cn(15787724)),0,0,.14);const o=V0();return e.add(o),{group:e,tip:1.25,base:-.72,bowString:o,bowTips:[new C(0,1.25,0),new C(0,-.72,0)]}}default:return null}}function H0(i,t){const e=new Rn;for(let n=0;n+1<i.length;n++){const s=new gi(.028,t);s.place(i[n],i[n+1]),e.add(s.mesh)}return e}function V0(){const i=new Ce;i.setAttribute("position",new ze(new Float32Array(9),3));const t=new t0(i,new sd({color:16051932}));return t.frustumCulled=!1,t}function iM(){const i=new Rn,t=[];for(let n=0;n<=8;n++){const s=n/8;t.push(new C(0,-.6+1.2*s,Math.sin(s*Math.PI)*.12-Math.pow(Math.abs(s-.5)*2,6)*.07))}i.add(H0(t,cn(6964262)));const e=V0();return i.add(e),{group:i,string:e,tips:[new C(0,.6,-.07),new C(0,-.6,-.07)]}}class sM{constructor(t,e){this.glintTex=e,this.kind=t;const n=this.look=$y[t],s=(D,G)=>{const rt=cn(D,G);return this.mats.push(rt),rt},a=(D,G=Yi)=>(this.textures.push(D),s(16777215,{map:D,side:G})),r=n.bulk,o=new Set;this.grip=n.weapon==="katana"?-.2:n.weapon==="nodachi"?-.25:n.weapon==="yari"?.55:null;const l=t==="player",c=n.skirt==="hakama",h=t==="duelist",d=t==="dummy",u=s(n.skin),m=ut(n.cloth2,.5),g=ut(n.cloth,t==="armored"?.8:.68),_=t==="boss"?1708566:ut(n.trim,.62),f=(D,G=r,rt=0)=>D.map(at=>[at[0],(at[1]+rt)*G,(at[2]+rt)*G,at[3]??0,(at[4]??0)*G]),p=[[-.29,.138,.102],[-.2,.128,.094],[-.1,.134,.1,0,.004],[.02,.158,.116,0,.008],[.12,.17,.118,0,.004],[.185,.155,.1,0,-.004],[.218,.112,.08,0,-.008],[.248,.074,.064,0,-.008],[.285,.05,.052,0,-.004]];this.torso=new Rn,this.root.add(this.torso);const v=D=>(this.torso.add(D),D);v(Xt(qt(f(c?p.map((D,G)=>G<3?[D[0],.144,.106,0,D[4]??0]:D):p),{seg:16,n:2.5}),a(this.torsoTex(l,c,h,d))));const E=c||h;if(v(Xt(qt(f(E?[[-.27,.152,.114],[-.18,.15,.113],[-.105,.15,.113]]:[[-.225,.143,.108],[-.17,.14,.106]]),{seg:16,n:2.5,openTop:!0,openBottom:!0}),E?a(li(h?n.trim:m,{w:8,h:4,every:8,hem:ut(h?n.trim:m,.75)}),re):s(l?5913126:m,{side:re}),!1)),c){const D=Xt(qt([[-.035,.05,.022],[0,.065,.034],[.035,.05,.022]],{seg:8,n:3}),s(ut(n.cloth2,.72)),!1);D.position.set(0,-.185,-.125*r),v(D)}if(l){const D=An(.05,.05,.02,s(15777872),!1);D.position.set(0,-.198,.112),v(D);const G=An(.05,.075,.07,s(7030313),!1);G.position.set(-.146,-.235,.03),v(G),v(Xt(qt([[.055,.21,.178,0,-.03],[.12,.208,.168,0,-.026],[.18,.182,.142,0,-.018],[.228,.135,.112,0,-.012],[.275,.088,.088,0,-.01]],{seg:14,n:2.3,openBottom:!0}),a(li(Ec,{w:20,h:9,every:5,trim:n.trim,hem:ut(Ec,.68)}),re)))}if((h||l)&&v(Xt(qt([[.215,.098,.092,0,.004],[.255,.1,.098,0,.006],[.29,.082,.082,0,.004]],{seg:12}),a(li(n.trim,{w:12,h:4,every:4})))),n.armor&&t!=="shield"&&v(Xt(qt([[.17,.125,.112,0,0],[.23,.1,.1,0,.004],[.285,.082,.088,0,.008]],{seg:12,openBottom:!0}),a(oe(16,6,(D,G)=>G===0?n.trim:G%2?ut(g,.6):D%4===0?ut(g,.8):g),re))),c&&v(Xt(qt([[.17,.115,.09,0,-.012],[.235,.086,.078,0,-.018],[.275,.07,.07,0,-.022]],{seg:12,openTop:!0,openBottom:!0,gap:[.75,.55,.7]}),s(n.trim,{side:re}),!1)),t==="ronin"&&v(Xt(qt([[-.4,.2,.158,0,-.012],[-.24,.174,.136,0,-.008],[-.05,.166,.128,0,-.004],[.1,.184,.132,0,-.002],[.18,.166,.112,0,-.008],[.232,.1,.088,0,-.014]],{seg:16,n:2.5,openTop:!0,openBottom:!0,gap:[.66,.6,.6,.62,.66,.8]}),a(oe(28,16,(G,rt)=>G===0||G===27?14208176:rt===15?ut(3358815,.6):Math.abs(G-13.5)<2.4&&rt>3&&rt<8&&Math.abs(Math.abs(G-13.5)+Math.abs(rt-5.5)-2)<.9?14208176:G%6===2?ut(3358815,.72):G%6===4?ut(3358815,1.18):3358815),re))),t==="archer"){const D=Xt(qt([[-.2,.034,.03],[.16,.05,.042]],{seg:8}),a(oe(6,8,(G,rt)=>rt===1?14264639:G%3===0?4860446:6962216)));D.position.set(-.12,-.2,-.14),D.rotation.set(-.35,0,-.5),v(D);for(const[G,rt]of[[-.016,0],[.016,.01],[0,-.016]]){const at=An(.022,.1,.022,s(15787724),!1);at.position.set(G,.2,rt),D.add(at)}}if(h){const D=Xt(qt([[-.26,.018,.026],[.26,.022,.03]],{seg:8}),a(oe(4,10,(G,rt)=>rt===0?14264639:rt===3?n.trim:1841708)));D.position.set(0,.02,-.14),D.rotation.z=.75,v(D),this.streamer(this.torso,.05,.25,-.09,.06,.15,s(n.trim),-.18),this.streamer(this.torso,-.02,.25,-.095,.055,.12,s(ut(n.trim,.85)),.1)}l&&this.streamer(this.torso,.1,-.2,.1,.04,.1,s(n.trim),.12),this.pelvisMesh=Xt(qt(f([[-.1,.1,.085],[-.05,.128,.1],[.04,.128,.098],[.08,.12,.09]]),{seg:12}),s(n.skirt==="none"?n.cloth2:l?ut(n.cloth,.8):n.cloth2),n.skirt==="none"),this.root.add(this.pelvisMesh),this.neck=new gi(qt([[0,.054,.054],[.5,.046,.049],[1,.047,.052]],{seg:10}),u),this.root.add(this.neck.mesh),this.head=this.buildHead(n,s,a),this.root.add(this.head);const y=n.armor?a(oe(12,12,(D,G)=>ut(n.cloth2,(D+G)%2?1.45:.75))):a(li(l?14470566:n.cloth,{w:12,h:8,every:4})),M=()=>qt(f([[-.1,.022,.026],[-.05,.043,.047],[.08,.057,.06],[.3,.056,.058],[.75,.047,.048],[1.03,.044,.044]]),{seg:10});this.uArmR=new gi(M(),y);const w=t==="archer";this.uArmL=new gi(M(),w?u:y);let T,x;if(c){const D=()=>qt(f([[-.04,.045,.045],[.2,.062,.062],[.62,.088,.084],[.8,.098,.09]]),{seg:12,openTop:!0});T=[D(),D()],x=a(li(n.cloth,{w:14,h:8,every:5,trim:void 0,hem:ut(n.cloth,.7),hemRows:0}),re)}else{const D=n.armor||l,G=()=>qt(f(D?[[-.03,.046,.046],[.1,.05,.05],[.2,.06,.06],[.5,.056,.056],[.88,.043,.043],[.95,.034,.034]]:[[-.03,.046,.046],[.25,.054,.053],[.7,.042,.042],[1,.034,.036]]),{seg:10});T=[G(),G()],x=l?a(oe(12,10,(rt,at)=>at>=8?12167552:at===7||at===0?4861726:rt%6===2&&at%2===0?14203e3:8739384)):n.armor?a(oe(12,9,(rt,at)=>at===7?n.trim:at%3===0?ut(g,.62):rt%4===0?ut(g,.8):ut(g,1.1))):a(h?oe(10,10,(rt,at)=>at===8||at===1?9080480:(at+(rt>>1))%3===0?4867176:2433340):Vu(d?n.cloth:ut(n.cloth,.85)))}this.lArmR=new gi(T[0],x),this.lArmL=w?new gi(qt([[-.03,.043,.043],[.25,.05,.049],[.45,.047,.047],[.5,.05,.05],[.92,.038,.039],[1,.034,.036]],{seg:10}),a(oe(8,10,(D,G)=>G<5?G===4?2760740:3816028:n.skin))):new gi(T[1],x);const A=l?9599578:n.cloth2,L=a(n.armor?oe(12,10,(D,G)=>G===6||G===9?ut(n.trim,.85):G>3&&G<9&&D%3!==0?ut(g,.9):D%5===0?ut(A,.75):A):li(A,{w:10,h:8,every:5})),U=()=>qt(f([[-.08,.05,.055],[.04,.096,.106],[.35,.093,.103,0,.005],[.75,.077,.083,0,.003],[1.02,.063,.066]]),{seg:10});this.thighR=new gi(U(),L),this.thighL=new gi(U(),L);const z=l||n.armor,P=()=>qt(f(z?[[-.02,.054,.056],[.13,.056,.062,0,-.008],[.15,.071,.077,0,-.008],[.24,.071,.079,0,-.012],[.27,.063,.074,0,-.012],[.55,.056,.063,0,-.008],[.86,.045,.049],[1.05,.05,.056,0,.008]]:[[-.02,.052,.054],[.22,.058,.07,0,-.012],[.5,.051,.058,0,-.008],[.84,.038,.042],[1.05,.042,.048,0,.004]]),{seg:10}),R=7226928,I=l?a(oe(10,14,(D,G)=>G>=12?A:G===11||G===10?9396800:G===6||G===3?ut(R,.62):D===5&&G<9?ut(R,1.25):R)):n.armor?a(oe(12,14,(D,G)=>G>=12?A:G===9?n.trim:D%3===0?ut(g,.6):ut(g,1.12))):a(h?oe(10,14,(D,G)=>G>10?n.cloth2:(G+(D>>1))%3===0?4867176:2433340):Vu(d?n.cloth:t==="spear"?4151906:14274748));this.shinR=new gi(P(),I),this.shinL=new gi(P(),I);for(const D of[this.uArmR,this.lArmR,this.uArmL,this.lArmL,this.thighR,this.shinR,this.thighL,this.shinL])this.root.add(D.mesh);for(let D=0;D<4;D++){const G=(D<2?.047:.064)*r,rt=Xt(qt([[-G,G*.3,G*.3],[-G*.7,G*.72,G*.72],[0,G,G],[G*.7,G*.72,G*.72],[G,G*.3,G*.3]],{seg:8}),D===1&&w?u:D<2?y:L,!1);this.joints.push(rt),this.root.add(rt)}const N=()=>qt([[-.055,.03,.032],[-.03,.036,.042],[.012,.04,.05],[.042,.034,.044],[.052,.018,.026]],{seg:8,n:3}),F=l?8739384:d?n.cloth:n.skin,K=a(oe(12,6,(D,G)=>G>=3&&D%3===0?ut(F,.62):G===2?ut(F,1.12):F));this.handRMesh=Xt(N().scale(.88,.95,.88),K),this.handLMesh=Xt(N().scale(.88,.95,.88),K);for(const[D,G]of[[this.handRMesh,1],[this.handLMesh,-1]]){const rt=Xt(qt([[-.03,.011,.012],[0,.013,.015],[.026,.008,.01]],{seg:6}),s(ut(F,1.08)),!1);rt.position.set(G*.024,.002,.034),rt.rotation.set(.5,0,G*.5),D.add(rt)}this.handRMesh=vc(this.handRMesh,o,this.mats),this.handLMesh=vc(this.handLMesh,o,this.mats);const V=z?5519402:d?n.cloth2:15130576,Q=d?s(n.cloth2):z?s(V):a(oe(8,10,(D,G)=>G===3||G===4?9071168:D===0||D===7?11045198:V)),et=()=>Xt(Bu(qt([[-.09,.024,.026,0,-.03],[-.065,.04,.044,0,-.044],[0,.043,.048,0,-.048],[.07,.05,.034,0,-.034],[.13,.047,.026,0,-.026],[.17,.028,.017,0,-.018]],{seg:10,n:2.6}),new pe().makeRotationX(Math.PI/2)),Q);this.footRMesh=et(),this.footLMesh=et();for(const D of[this.handRMesh,this.handLMesh,this.footRMesh,this.footLMesh])this.root.add(D);if(n.skirt!=="none"){const D=r,G=t==="spear"?.76:1;c?this.drape=new Co([{y:.1,rx:.142*D,rz:.108*D,leg:.03},{y:-.04,rx:.165*D,rz:.132*D,leg:.09*D},{y:-.2,rx:.185*D,rz:.15*D,leg:.108*D},{y:-.35*G,rx:.2*D,rz:.164*D,leg:.112*D},{y:-.48*G,rx:.2*D,rz:.162*D,leg:.11*D},{y:-.6*G,rx:.194*D,rz:.156*D,leg:.106*D}],a(li(n.cloth2,{w:40,h:16,every:8,deep:!0,hem:ut(n.cloth2,.6),hemRows:0}),re),24,.42):n.armor?this.drape=new Co([{y:.08,rx:.155*D,rz:.12*D,leg:.03},{y:-.02,rx:.178*D,rz:.142*D,leg:.09*D},{y:-.14,rx:.198*D,rz:.162*D,leg:.108*D},{y:-.28,rx:.214*D,rz:.18*D,leg:.116*D}],a(oe(35,12,(rt,at)=>rt%7===0?1841182:at===11?n.trim:at===5?ut(g,.45):at===4?rt%2?_:g:at===0||at===6?ut(g,1.35):g),re)):h?this.drape=new Co([{y:.09,rx:.138*D,rz:.104*D,leg:.03},{y:-.02,rx:.156*D,rz:.126*D,leg:.092*D},{y:-.17,rx:.176*D,rz:.146*D,leg:.1*D}],a(li(n.cloth,{w:28,h:8,every:7,trim:n.trim,hem:ut(n.cloth,.7)}),re)):this.drape=new Co([{y:.08,rx:.14*D,rz:.106*D,leg:.03},{y:-.03,rx:.17*D,rz:.142*D,leg:.1*D},{y:-.14,rx:.184*D,rz:.156*D,leg:.112*D},{y:-.27,rx:.2*D,rz:.166*D,leg:.11*D}],a(li(n.cloth,{w:32,h:9,every:5,trim:n.trim,hem:ut(n.cloth,.72)}),re)),this.skirt=this.drape.mesh,this.root.add(this.skirt)}if(n.cape!==null&&(this.cape=new Ky((l?.56:.68)*r,l?.78:1,a(oe(22,20,(D,G)=>G>=18?l?n.trim:14264639:D===0||D===21?l?15129784:14264639:Zy(D,G,l)?15787724:G===17?ut(n.cape,.7):G===1||G===2?ut(n.cape,1.3):[4,11,17].some(rt=>Math.abs(D-10.5-(rt-10.5)*(.55+G*.03))<.95)?ut(n.cape,.6):[6,13,19].some(rt=>Math.abs(D-10.5-(rt-10.5)*(.55+G*.03))<1.1)?ut(n.cape,1.42):l&&D>13&&D<17&&G>11&&G<15?D===14||G===12?5925448:7308376:n.cape),re)),this.root.add(this.cape.group)),t==="boss"&&v(Xt(qt([[.13,.215,.165,0,-.03],[.18,.2,.158,0,-.03],[.225,.15,.125,0,-.03]],{seg:14,openTop:!0,openBottom:!0,gap:[.95,.9,.85]}),a(li(n.cape,{w:20,h:5,every:3,hem:ut(n.cape,.6)}),re))),n.armor){for(let G=0;G<2;G++){const rt=Bu(qt(f([[-.17,.1,.1],[-.05,.096,.096],[.045,.078,.078],[.07,.05,.05]]),{seg:8,openTop:!0,openBottom:!0,gap:[2,2,1.9,1.7]}),new pe().makeRotationY((G===0?1:-1)*Math.PI/2)),at=Xt(rt,a(oe(12,12,(Lt,we)=>we===11?n.trim:we===5?ut(g,.45):we===4?Lt%2?_:g:we===0||we===6?ut(g,1.35):g),re));this.shoulderPads.push(at),this.root.add(at)}const D=g;this.chestPlate=Xt(qt(f(p.slice(1,7),r,.014),{seg:16,n:2.7,openTop:!0,openBottom:!0}),a(oe(28,14,(G,rt)=>{const at=Math.abs(G-13.5),Lt=t==="boss"?3809832:D;return rt===0||rt===13?n.trim:rt===1?G%2?n.trim:ut(Lt,.6):t==="boss"&&at+Math.abs(rt-5)*1.2<2.9?n.trim:rt===10?ut(Lt,.55):rt<4||at>10?ut(Lt,1.05):at<5?ut(Lt,1.32):ut(Lt,1.18)}),re)),this.root.add(this.chestPlate)}const lt=new je(Qu,ju);lt.rotation.x=-Math.PI/2,lt.position.y=.014,lt.scale.set(.3*r,.24*r,1),lt.renderOrder=1,lt.name="blob",this.root.add(lt);const ht=B0(n.weapon);if(this.weapon=ht.group,this.weaponTip=ht.tip,this.weaponBase=ht.base,this.root.add(this.weapon),n.weapon==="shortsword"||n.weapon==="katana"||n.weapon==="wakizashi"){const D=n.weapon==="katana"?.74:n.weapon==="wakizashi"?.52:.66,G=n.weapon==="shortsword"?0:.06,rt=[0,.33,.66,.95,1].map(Lt=>[.02+D*Lt,Lt===1?.008:.019,Lt===1?.018:l?.046-.008*Lt:.029,0,-G*Lt*Lt]),at=l?5913126:t==="boss"?5902872:2761776;this.scabbard=Xt(qt(rt,{seg:8}),a(oe(4,10,(Lt,we)=>we===0||we===9?14264639:we===7&&!l?n.trim:at))),this.root.add(this.scabbard)}this.offKind=n.offhand;const ft=nM(n.offhand,n);if(this.offhand=ft?.group??null,this.offTip=ft?.tip??0,this.offBase=ft?.base??0,ft?.bowString&&(this.bowString=ft.bowString,this.bowTips=ft.bowTips),this.offhand&&this.root.add(this.offhand),l){this.rangerBow=iM(),this.root.add(this.rangerBow.group);const D=Xt(qt([[-.25,.04,.036],[-.1,.05,.044],[.24,.058,.05],[.26,.05,.044]],{seg:10}),a(oe(8,12,(G,rt)=>rt===1||rt===9?14203e3:(G+rt)%7===0?5913126:8016434)));for(const[G,rt,at]of[[-.02,.012,16051932],[.018,.016,13123631],[.004,-.018,16051932]]){const Lt=An(.026,.11,.026,s(at),!1);Lt.position.set(G,.3,rt),D.add(Lt)}this.quiver=vc(D,o,this.mats),this.root.add(this.quiver)}if(t==="player"||t==="archer"){const D=new si(.02,.8,.02);D.translate(0,.4,0);const G=new je(D,s(15786684));this.nocked=G,this.root.add(G)}const gt=new ed({map:e,color:6728447,transparent:!0,depthWrite:!1,blending:Us,opacity:0});this.glintSprite=new jf(gt),this.glintSprite.scale.setScalar(.01),this.root.add(this.glintSprite);const Ut=new Set([this.torso.children[0],...this.streamers.map(D=>D.links[0])]);this.hatMesh&&Ut.add(this.hatMesh);for(const D of[this.torso,this.head,this.weapon,this.offhand,this.rangerBow?.group]){if(!D)continue;const G=I0(D,rt=>Ut.has(rt)||rt.name==="face");(D===this.torso||D===this.head)&&this.mats.push(...G.made.filter(rt=>rt.emissive.getHex()===0));for(const rt of G.gone)o.add(rt)}const Z=new Set;this.root.traverse(D=>{const G=D.material;G&&!Array.isArray(G)&&Z.add(G)});for(const D of o){if(Z.has(D))continue;D.map?.dispose(),D.dispose();const G=this.mats.indexOf(D);G>=0&&this.mats.splice(G,1)}this.root.traverse(D=>{D.isMesh&&(D.receiveShadow=!1)})}glintTex;root=new Rn;kind;look;mats=[];textures=[];torso;pelvisMesh;drape=null;legJoints=[[ct.hipL,ct.kneeL,ct.ankL],[ct.hipR,ct.kneeR,ct.ankR]];head;neck;uArmR;lArmR;uArmL;lArmL;thighR;shinR;thighL;shinL;joints=[];handRMesh;handLMesh;footRMesh;footLMesh;skirt=null;cape=null;scabbard=null;shoulderPads=[];chestPlate=null;weapon;weaponTip;weaponBase;offhand;offTip;offBase;offKind;bowString=null;bowTips=null;rangerBow=null;quiver=null;nocked=null;glintSprite;shieldOpen=0;armorBroken=!1;grip;bendR=new Is;bendL=new Is;bendKR=new Is;bendKL=new Is;jHandR=new C;jHandL=new C;jHead=new C;jChest=new C;streamers=[];streamer(t,e,n,s,a,r,o,l){const c=[];let h=t;for(let d=0;d<3;d++){const u=new Rn;d===0?u.position.set(e,n,s):u.position.y=-r;const m=An(a*(1-d*.12),r*1.08,.009,o,d>0||a>.04);m.position.y=-r/2,u.add(m),h.add(u),c.push(u),h=u}this.streamers.push({links:c,ang:.2,vel:0,out:l,ph:this.streamers.length*1.7})}lastAt=new C;lastFacing=0;lively=0;started=!1;live(t,e){const n=this.root;if(this.started||(this.lastAt.copy(n.position),this.lastFacing=n.rotation.y,this.started=!0),t<=0)return;const s=n.rotation.y,a=Math.max(-8,Math.min(8,((n.position.x-this.lastAt.x)*Math.sin(s)+(n.position.z-this.lastAt.z)*Math.cos(s))/t)),r=Math.max(-8,Math.min(8,Math.atan2(Math.sin(s-this.lastFacing),Math.cos(s-this.lastFacing))/t));this.lastAt.copy(n.position),this.lastFacing=s,this.lively+=t;for(const o of this.streamers){const l=e?.05:.16+Math.max(-.1,Math.min(1.1,a*.17))+Math.abs(r)*.05,c=Math.ceil(t/.012);for(let h=0;h<c;h++)o.vel+=((l-o.ang)*120-o.vel*11)*(t/c),o.ang=Math.max(-.2,Math.min(1.5,o.ang+o.vel*(t/c)));o.links.forEach((h,d)=>{const u=Math.sin(this.lively*(4+Math.abs(a))-d*1.2+o.ph)*(.05+.03*Math.min(6,Math.abs(a)));h.rotation.set((d===0?o.ang:o.ang*.18)+u,0,d===0?o.out-r*.04:u*.6)})}if(this.eyes){this.blink-=t,this.blink<-.11&&(this.blink=2.2+Math.random()*3);const o=this.blink<0||this.wince>0||this.wear>=3?this.eyes.shut:this.eyes.open;this.wince=Math.max(0,this.wince-t),this.eyes.mat.map!==o&&(this.eyes.mat.map=o)}}eyes=null;blink=Math.random()*3;wince=0;wear=0;stains=0;hatMesh=null;bloody(t,e){this.wince=.25;for(const n of[this.torso.children[0],this.chestPlate,this.skirt]){const s=n?.material?.map;if(!s||this.stains>34)continue;const{width:a,height:r}=s.image,o=s.image.data,l=Math.round(a*(.5+t*.14+(Math.random()-.5)*.2)),c=Math.round(r*(.35+Math.random()*.4));for(let h=0;h<e;h++){const d=Math.max(0,Math.min(a-1,l+Math.round((Math.random()-.5)*3))),m=(Math.max(0,Math.min(r-1,c-(h>>1)))*a+d)*4,g=h%3?11540510:7605268;o[m]=g>>16,o[m+1]=g>>8&255,o[m+2]=g&255,this.stains++}s.needsUpdate=!0}}setHealth(t){const e=t<=0?3:t<.35?2:0;e<=this.wear||(this.wear=e,this.hatMesh&&this.hatMesh.rotation.set(-.16,0,.2),this.shoulderPads[0]&&(this.shoulderPads[0].visible=!1))}torsoTex(t,e,n,s){const a=this.look,r=a.cloth,o=ut(r,.74),l=ut(r,1.12);return oe(32,24,(c,h)=>{const d=Math.abs(c-15.5);if(s)return(c+(h>>1))%4===0?ut(r,.74):h%8===7?a.trim:(c*7+h*3)%11===0?l:r;if(t){const m=15.5+(h-9)*.62;if(d<9&&Math.abs(c-m)<1.1)return Math.abs(c-m)<.5?9067576:5913126;if(d<1&&h>4&&h<15)return h%2?14206106:o;if(d<2&&h>3&&h<16)return o}if(e){const m=Math.min(c,31-c);if(m<3&&h>=5&&h<=9&&m+Math.abs(h-7)<3&&!(m===0&&h===7))return a.trim;if(this.kind==="spear"&&h<15&&m<8&&Math.abs(m-Math.abs(h-7)*.9)<.75)return 15260864;const g=6.5-h;if(h<7&&d<g*.42)return ut(a.skin,h<3?.72:.94);if(h<8&&d<g*.42+1.3)return a.trim;const _=15.5-(h-7)*.5;if(h>=7&&h<19&&Math.abs(c-_)<.8)return o}if(n&&h<12){const m=9-h;if(Math.abs(d-Math.max(0,m*.5))<.8)return a.trim}if(a.armor)return ut(a.cloth2,(c+h)%6===0?.7:1);if(t&&(d>11||h===17))return ut(r,.8);if(this.kind==="archer"&&d<7.5&&h>3&&h<14)return h===4||h===13||d>6.4?2106428:(h-4)%3===0?2896982:3818608;const u=(c+(h>14?1:0))%6;return h>10&&u===0?o:h>7&&u===2?l:d>14?ut(r,.9):r})}buildHead(t,e,n){const s=new Rn,a=this.kind,r=a==="player"?5913124:2761254,o=[[-.128,.034,.034,0,.046],[-.11,.049,.062,0,.03],[-.07,.068,.088,0,.012],[-.01,.084,.102,0,0],[.05,.091,.11,0,-.008],[.095,.08,.098,0,-.012],[.125,.046,.055,0,-.006],[.134,.012,.014,0,-.006]],l=(f,p,v,E={},y=4)=>{const M=[];for(let w=0;w<=y;w++){const T=f+(p-f)*w/y;let x=0;for(;x<o.length-2&&o[x+1][0]<T;)x++;const A=Math.max(0,Math.min(1,(T-o[x][0])/(o[x+1][0]-o[x][0]))),L=U=>(o[x][U]??0)+((o[x+1][U]??0)-(o[x][U]??0))*A;M.push([T,L(1)+v,L(2)+v,0,L(4)])}return qt(M,{seg:14,n:2.3,...E})},c=(f,p=0,v=0,E=0)=>(f.position.set(p,v,E),s.add(f),f),h=t.hat==="kabuto"||t.hat==="kabutoBoss",d=t.hat==="kabutoBoss";if(t.hat==="straw")return c(Xt(qt([[-.12,.05,.05],[-.08,.09,.09],[.03,.11,.11],[.1,.085,.085],[.13,.03,.03]],{seg:12}),n(oe(24,12,(f,p)=>p===9||p===10?t.trim:Math.abs(Math.abs(f-11.5)-2.5)<.8&&p===5?3811868:(f+p)%4===0?ut(t.skin,.8):t.skin)))),c(Xt(qt([[.05,.2,.2],[.06,.2,.2],[.13,.08,.08],[.17,.01,.01]],{seg:12}),n(li(14201960,{w:24,h:4,every:3})))),s;const u={skin:t.skin,hair:r,hairline:t.hat==="band"?4:3,eye:h?d?16734768:16756816:a==="player"?4155962:4860956,glow:h,brow:r,beard:a==="ronin"||a==="shield"?ut(t.skin,.66):void 0,band:t.hat==="band"?14696496:void 0,browTilt:a==="ronin"||a==="duelist"||a==="player"?-1:a==="archer"?1:0,scar:a==="ronin",old:a==="shield"},m=n(Hu(u)),g=Hu({...u,closed:!0});this.textures.push(g),this.eyes={mat:m,open:m.map,shut:h?m.map:g};const _=c(Xt(qt(o,{seg:16,n:2.3}),m));if(_.name="face",!h&&t.hat!=="hood"&&t.hat!=="mask"){const f=c(Xt(qt([[-.022,.014,.014,0,.004],[-.012,.015,.018,0,.006],[.03,.007,.008,0,-.004]],{seg:6}),e(ut(t.skin,1.06)),!1),0,-.026,.1);f.name="nose";for(const p of[-1,1])c(Xt(qt([[-.026,.006,.01],[0,.009,.017],[.022,.007,.013]],{seg:6}),e(ut(t.skin,.9)),!1),p*.086,-.008,-.004);c(Xt(qt([[-.092,.052,.062,0,-.022],[-.055,.076,.088,0,-.014],[-.015,.093,.108,0,-.008],[.022,.1,.116,0,-.01],[.06,.101,.119,0,-.012],[.1,.088,.105,0,-.016],[.137,.04,.05,0,-.018]],{seg:16,n:2.3,gap:[2.2,2,1.78,1.5,1.15,.85,.3]}),n(oe(20,8,(p,v)=>a==="shield"&&p%5===1?6972520:(p+(v>>1))%4===0?ut(r,1.55):(p+v)%5===2?ut(r,.75):r),re),!1))}switch(t.hat){case"hood":{const f=Ec;c(Xt(qt([[-.16,.096,.098,0,-.014],[-.08,.108,.118,0,-.016],[.01,.108,.122,0,-.014],[.08,.104,.12,0,-.014],[.122,.078,.096,0,-.02],[.144,.028,.044,0,-.026]],{seg:16,gap:[.72,.82,.84,.74,.42,.05]}),n(oe(20,12,(v,E)=>v===0||v===19?15129784:E>=10?ut(f,.7):v===9||v===10?ut(f,.74):(v+(E>>2))%5===0?ut(f,.86):f),re)));const p=c(Xt(qt([[-.05,.05,.018],[-.01,.075,.032],[.035,.05,.02]],{seg:10}),e(ut(f,.85)),!1),0,-.13,-.125);p.rotation.x=-.35,c(Xt(l(-.127,-.022,.011,{openTop:!0}),n(li(t.trim,{w:18,h:6,every:6}),re)));break}case"jingasa":case"jingasaDark":{const f=t.hat==="jingasa",p=f?14727264:3946040,v=f?12159548:13148232;this.hatMesh=c(Xt(qt([[.052,.285,.285],[.064,.29,.29],[.1,.215,.215],[.15,.115,.115],[.182,.04,.04],[.19,.008,.008]],{seg:16}),n(oe(32,8,(y,M)=>f&&(y===9&&M>3||y===24&&M>5)?9071156:M>=7||!f&&M===3&&Math.abs(y-15.5)<3?v:y%4===0?ut(p,.78):p))),0,.01,0);const E=e(f?15129796:12075055);for(const y of[-1,1]){const M=new gi(D0(.011),E,!1);M.place(ct.tmp.set(y*.093,.06,.022),ct.tmp2.set(y*.03,-.122,.062)),s.add(M.mesh)}break}case"bowl":{c(Xt(qt([[.028,.112,.128,0,-.006],[.07,.112,.128,0,-.008],[.115,.092,.106,0,-.012],[.15,.052,.06,0,-.014],[.164,.014,.016,0,-.014]],{seg:16,openBottom:!0}),n(oe(28,8,(p,v)=>v>=7?9076856:p%4===0?2762798:p%4===1?6973554:4999764),re))),c(Xt(qt([[-.085,.15,.155,0,-.03],[-.02,.124,.135,0,-.018],[.04,.114,.13,0,-.008]],{seg:14,openTop:!0,openBottom:!0,gap:[1.35,1.25,1.15]}),n(oe(24,6,(p,v)=>v===5?t.trim:p%6===0?3811874:7228468),re)));const f=c(An(.12,.034,.012,yl(12106950)),0,.045,.122);f.rotation.x=-.12;break}case"kabuto":case"kabutoBoss":{const f=d?3809830:3421246,p=e(15777872);c(Xt(qt([[.03,.122,.134],[.075,.124,.136],[.13,.1,.112],[.17,.055,.062],[.185,.02,.022]],{seg:16,openBottom:!0}),n(oe(32,8,(M,w)=>w>=7?14264639:M%4===0?ut(f,.6):ut(f,M%4===1?1.7:1.15)),re)));const v=c(Xt(qt([[-.01,.142,.075],[.004,.128,.06]],{seg:12,n:2.4}),e(ut(f,1.3))),0,.042,.092);v.rotation.x=.35,c(Xt(qt([[-.182,.232,.222,0,-.04],[-.13,.208,.203,0,-.03],[-.07,.175,.178,0,-.022],[-.01,.146,.156,0,-.012],[.045,.126,.138]],{seg:16,openTop:!0,openBottom:!0,gap:[1.25,1.15,1.1,1.05,1]}),n(oe(28,12,(M,w)=>w===11?t.trim:w%6===5?ut(t.cloth,.3):w%6===4&&M%2?d?1708566:ut(t.trim,.62):ut(t.cloth,w%6===0?.95:.7)),re)));for(const M of[-1,1])c(An(.05,.075,.014,e(t.cloth)),M*.142,.03,.062).rotation.set(0,M*.7,M*.12);c(Xt(l(-.128,-.026,.01,{openTop:!0}),n(oe(28,8,(M,w)=>{const T=Math.abs(M-13.5);return d&&w===4&&T<4?M%2?16183264:1708566:w===2&&T>1&&T<4.5?15261904:w===0?13212218:d?8004134:3816004}),re))),c(Xt(qt([[-.02,.018,.02],[.02,.01,.01]],{seg:6}),e(d?9054766:4868694),!1),0,-.026,.108);const E=d?5:3;for(const M of[-1,1])for(let w=0;w<E;w++){const T=(d?.55:.28)+w*(d?.3:.12),x=d?.16:0,A=d?.075:.085,L=c(Xt(qt([[-A/2,.022-w*(d?.0035:.004),.007],[A/2,.019-w*(d?.0035:.004),.007]],{seg:6,n:3}),p));d?(L.position.set(M*Math.sin(T+.35)*x*.95,.245-Math.cos(T+.35)*x*.9,.128),L.rotation.z=M*(-(Math.PI/2)+T+.35),L.name="armor"):(L.position.set(M*(.032+w*.026+w*w*.004),.13+w*.072,.122),L.rotation.z=-M*T*1.25)}const y=c(Xt(qt([[-.022,.012,.008],[0,.024,.012],[.022,.012,.008]],{seg:8}),p),0,.092,.135);d&&(y.name="armor");break}case"mask":{const f=t.cloth,p=n(li(f,{w:18,h:6,every:6}),re);c(Xt(l(-.127,-.03,.01,{openTop:!0}),p)),c(Xt(l(.026,.133,.012,{openBottom:!0}),p)),c(Xt(l(-.05,.05,.011,{openTop:!0,openBottom:!0,gap:[.95,.95,.95,.95,.95]}),p)),c(Xt(l(.034,.066,.017,{openTop:!0,openBottom:!0},2),e(t.trim,{side:re})));const v=c(An(.075,.03,.012,yl(13620958)),0,.05,.118);v.rotation.x=-.1;for(const E of[0,1])this.streamer(s,-.012+E*.03,.05,-.13,.03,.085-E*.015,e(ut(t.trim,1-E*.15)),E?.16:-.12);break}case"band":{const f=c(Xt(qt([[-.05,.018,.018],[-.01,.024,.022],[.05,.02,.018],[.07,.008,.008]],{seg:8}),e(r)),0,.14,-.045);f.rotation.x=-.9,c(Xt(l(.036,.07,.006,{openTop:!0,openBottom:!0},2),e(14696496,{side:re})));for(const p of[0,1])this.streamer(s,-.012+p*.028,.055,-.128,.028,.09-p*.015,e(p?12071978:14696496),p?.15:-.1);break}}return s.scale.setScalar(1.08),s}applyPose(t,e,n){const s=this.look.bulk,a=t.pelvis,r=ct.hipQ.setFromAxisAngle(Na,t.pelvisYaw),o=ct.chestQ.setFromEuler(ct.e.set(t.lean,t.pelvisYaw+t.torsoYaw,t.roll,"YXZ")),l=ct.bodyQ.setFromEuler(ct.e.set(t.bodyPitch,0,t.bodyRoll,"XYZ"));ct.pivot.copy(a);const c=ct.chestTop.set(0,.5,0).applyQuaternion(o).add(a),h=ct.shR.set(-.192*s,.435,0).applyQuaternion(o).add(a),d=ct.shL.set(.192*s,.435,0).applyQuaternion(o).add(a),u=ct.headQ.copy(o).multiply(ct.q.setFromEuler(ct.e.set(t.headPitch-t.lean*.6,t.headYaw,0,"YXZ"))),m=ct.headPos.set(0,.196,.012).applyQuaternion(u).add(c),g=ct.hipR.set(-.1*s,-.02,0).applyQuaternion(r).add(a),_=ct.hipL.set(.1*s,-.02,0).applyQuaternion(r).add(a),f=ct.handR.copy(t.handR),p=ct.handL.copy(t.handL);Vs(h,f,Pa);const v=this.grip===null?0:this.look.weapon==="yari"?z0(t.handR.z):this.grip;this.grip!==null&&t.grip<.99?(ct.tmp.copy(f).addScaledVector(t.bladeR,v),p.lerp(ct.tmp,t.grip),Vs(d,p,Pa)):this.grip!==null?(p.copy(f).addScaledVector(t.bladeR,v),p.distanceTo(d)>Pa&&(Vs(d,p,Pa),f.copy(p).addScaledVector(t.bladeR,-v),Vs(h,f,Pa),p.copy(f).addScaledVector(t.bladeR,v))):Vs(d,p,Pa);const E=ct.poleR.set(-.5,-.62,-.6).applyQuaternion(o),y=ct.poleL.set(.7,-.5,-.5).applyQuaternion(o),M=this.bendR.solve(h,f,.29,.29,E,n,ct.elbowR),w=this.bendL.solve(d,p,.29,.29,y,n,ct.elbowL),T=nf(t.footR,t.footYawR,t.footPitchR,ct.ankR),x=nf(t.footL,t.footYawL,t.footPitchL,ct.ankL);Vs(g,T,ef),Vs(_,x,ef);const A=ct.footR.copy(T).sub(ct.tmp.set(0,Ha,0).applyQuaternion(Io(t.footYawR,t.footPitchR))),L=ct.footL.copy(x).sub(ct.tmp.set(0,Ha,0).applyQuaternion(Io(t.footYawL,t.footPitchL))),U=ct.poleKR.set(Math.sin(t.pelvisYaw)+Math.sin(t.footYawR),.4,Math.cos(t.pelvisYaw)+Math.cos(t.footYawR)),z=ct.poleKL.set(Math.sin(t.pelvisYaw)+Math.sin(t.footYawL),.4,Math.cos(t.pelvisYaw)+Math.cos(t.footYawL)),P=this.bendKR.solve(g,T,.44,.44,U,n,ct.kneeR),R=this.bendKL.solve(_,x,.44,.44,z,n,ct.kneeL);for(const lt of eM)sf(lt);const I=sf(ct.pel.copy(a));o.premultiply(l),r.premultiply(l),u.premultiply(l),this.torso.position.set(0,.27,0).applyQuaternion(o).add(I),this.torso.quaternion.copy(o),this.pelvisMesh.position.copy(I),this.pelvisMesh.quaternion.copy(r),this.neck.place(ct.tmp.copy(c).lerp(I,.08),m),this.head.position.copy(m),this.head.quaternion.copy(u),this.jHead.copy(m),this.jChest.copy(this.torso.position),this.uArmR.place(h,M),this.lArmR.place(M,f),this.uArmL.place(d,w),this.lArmL.place(w,p);const N=ct.fwdR.copy(P).sub(ct.tmp.addVectors(g,T).multiplyScalar(.5)).add(ct.tmp2.set(0,0,.12).applyQuaternion(r)),F=ct.fwdL.copy(R).sub(ct.tmp.addVectors(_,x).multiplyScalar(.5)).add(ct.tmp2.set(0,0,.12).applyQuaternion(r));if(this.thighR.place(g,P,N),this.shinR.place(P,T,N),this.thighL.place(_,R,F),this.shinL.place(R,x,F),this.joints[0].position.copy(M),this.joints[1].position.copy(w),this.joints[2].position.copy(P),this.joints[3].position.copy(R),this.handRMesh.position.copy(f),this.handLMesh.position.copy(p),this.handRMesh.quaternion.copy(this.lArmR.mesh.quaternion),this.handLMesh.quaternion.copy(this.lArmL.mesh.quaternion),this.footRMesh.position.copy(A),this.footLMesh.position.copy(L),this.footRMesh.quaternion.copy(Io(t.footYawR,t.footPitchR)).premultiply(l),this.footLMesh.quaternion.copy(Io(t.footYawL,t.footPitchL)).premultiply(l),this.jHandR.copy(f),this.jHandL.copy(p),this.live(n,Math.abs(Math.sin(t.bodyPitch/2))+Math.abs(Math.sin(t.bodyRoll/2))>.4),this.drape?.update(I,r,this.legJoints,n),this.cape){const lt=Math.min(1,Math.max(Math.abs(Math.sin(t.bodyPitch/2)),Math.abs(Math.sin(t.bodyRoll/2)))*4);ct.tmp.set(0,this.kind==="boss"?.5:.47,-.13*s).applyQuaternion(o).add(I),this.cape.update(ct.tmp,o,t.pelvisYaw+t.torsoYaw,this.root,lt,n)}this.chestPlate&&(this.chestPlate.position.set(0,.27,0).applyQuaternion(o).add(I),this.chestPlate.quaternion.copy(o));for(let lt=0;lt<this.shoulderPads.length;lt++){const ht=this.shoulderPads[lt],ft=lt===0?-1:1,gt=ct.tmp2.subVectors(lt===0?M:w,lt===0?h:d).applyQuaternion(ct.q2.copy(o).invert()).normalize(),Ut=Math.max(0,Math.min(1.5,Math.atan2(gt.x*ft,-gt.y)))*.5+.1,Z=Math.max(-.7,Math.min(.9,Math.atan2(gt.z,-gt.y+.6)))*.5;ht.quaternion.copy(o).multiply(ct.q.setFromEuler(ct.e.set(-Z,0,ft*Ut))),ht.position.copy(lt===0?h:d).add(ct.tmp2.set(ft*.016*s,-.004,0).applyQuaternion(o))}const K=ct.bladeR.copy(t.bladeR).applyQuaternion(l),V=ct.edgeR.copy(t.edgeR).applyQuaternion(l);this.kind==="player"&&t.bowInHand>.5?(this.weapon.position.copy(tf).addScaledVector(Tc,-.075).applyQuaternion(r).add(I),Bi(this.weapon,ct.tmp.copy(Tc).applyQuaternion(r),ct.tmp2.copy(Na).applyQuaternion(r))):this.kind==="archer"&&t.bowInHand>.5?(this.weapon.position.set(.1,.09,.135).applyQuaternion(r).add(I),Bi(this.weapon,ct.tmp.set(-.55,-.8,.05).applyQuaternion(r),ct.tmp2.set(0,0,1).applyQuaternion(r))):(this.weapon.position.copy(f),Bi(this.weapon,K,V)),this.scabbard&&(this.scabbard.position.copy(tf).applyQuaternion(r).add(I),Bi(this.scabbard,ct.tmp.copy(this.cape?Tc:Qy).applyQuaternion(r),ct.tmp2.copy(Na).applyQuaternion(r)));const Q=ct.bladeL.copy(t.bladeL).applyQuaternion(l),et=ct.edgeL.copy(t.edgeL).applyQuaternion(l);if(this.offhand)if(this.offKind==="buckler"){const lt=ct.tmp.subVectors(p,w).normalize();if(this.offhand.position.copy(p).addScaledVector(lt,-.07).addScaledVector(Q,.03),t.bowInHand>.5){const ht=ct.tmp2.crossVectors(jy.copy(Na).applyQuaternion(l),lt).normalize();this.offhand.position.copy(p).addScaledVector(lt,-.17).addScaledVector(ht,.065),Bi(this.offhand,ht,lt)}else Bi(this.offhand,Q,lt)}else this.offKind==="tate"?(this.offhand.position.copy(p).addScaledVector(et,.06),Bi(this.offhand,Q,et)):(this.offhand.position.copy(p),Bi(this.offhand,Q,et));if(this.bowString&&this.bowTips&&this.offhand&&this.updateString(this.bowString,this.offhand,this.bowTips,f,t.bowDraw),this.rangerBow){const lt=this.rangerBow.group;t.bowInHand>.5?(lt.position.copy(p),Bi(lt,Q,et)):(lt.position.set(0,.17,-.2*s).applyQuaternion(o).add(I),lt.quaternion.copy(o).multiply(ct.q.setFromEuler(ct.e.set(0,Math.PI,.55)))),this.updateString(this.rangerBow.string,lt,this.rangerBow.tips,f,t.bowInHand>.5?t.bowDraw:0)}if(this.quiver&&(this.quiver.position.set(-.12,.3,-.16*s).applyQuaternion(o).add(I),this.quiver.quaternion.copy(o).multiply(ct.q.setFromEuler(ct.e.set(.15,0,-.35)))),this.nocked){const lt=(this.kind==="archer"?1:t.bowInHand)>.5&&t.bowDraw>.05;if(this.nocked.visible=lt,lt){const ht=this.rangerBow?this.rangerBow.group:this.offhand,ft=ct.tmp.subVectors(ht.position,f),gt=ft.length();this.nocked.position.copy(f),this.nocked.quaternion.setFromUnitVectors(Na,ft.normalize()),this.nocked.scale.set(1,Math.max(1,(gt+.12)/.8),1)}}}updateString(t,e,n,s,a){const r=t.geometry.getAttribute("position");e.updateMatrix();const o=ct.m.copy(e.matrix).invert(),l=ct.tmp.set(0,(n[0].y+n[1].y)/2,n[0].z),c=ct.tmp2.copy(s).applyMatrix4(o);l.lerp(c,Math.min(1,a*1.15)),r.setXYZ(0,n[0].x,n[0].y,n[0].z),r.setXYZ(1,l.x,l.y,l.z),r.setXYZ(2,n[1].x,n[1].y,n[1].z),r.needsUpdate=!0}bladeWorld(t,e,n=!1){const s=n&&this.offhand?this.offhand:this.weapon;s.updateWorldMatrix(!0,!1),t.set(0,n?this.offBase:this.weaponBase,0).applyMatrix4(s.matrixWorld),e.set(0,n?this.offTip:this.weaponTip,0).applyMatrix4(s.matrixWorld)}shatterArmor(){if(this.armorBroken)return;this.armorBroken=!0,this.chestPlate&&(this.chestPlate.visible=!1);for(const e of this.shoulderPads)e.visible=!1;if(this.head.traverse(e=>{e.name==="armor"&&(e.visible=!1)}),this.skirt){const e=this.skirt.material;e.map=null,e.color.setHex(4858920),e.needsUpdate=!0}const t=cn(this.look.cloth2);this.mats.push(t);for(const e of[this.uArmR.mesh,this.uArmL.mesh,this.joints[0],this.joints[1]])e.material=t}setFlash(t,e=16777215){for(const n of this.mats)n.emissive.setHex(e),n.emissiveIntensity=t}setFade(t){const e=t>.97;e&&this.solid||(this.solid=e,this.root.traverse(n=>{n.name==="ink"&&(n.visible=e);const s=n.material;for(const a of Array.isArray(s)?s:s?[s]:[]){const r=a.userData.fade;r&&(r.value=e?1:t)}}))}solid=!0;setGlint(t,e){const n=this.glintSprite;if(!t){n.material.opacity=0;return}const s=n.material;s.color.setHex(t==="blue"?8373503:16726826);const a=Math.min(1,e/6),r=e>20?Math.max(0,1-(e-20)/16):1;s.opacity=a*r,n.scale.setScalar((.25+.55*a)*(1+.15*Math.sin(e*.9))),n.material.rotation=e*.05,n.position.set(0,this.weaponTip*.8,0).applyQuaternion(this.weapon.quaternion).add(this.weapon.position)}dispose(){this.root.traverse(t=>{const e=t;if(e.geometry&&e.geometry!==Qu&&!t.isSprite&&e.geometry.dispose(),!(t.name==="ink"||!e.material))for(const n of Array.isArray(e.material)?e.material:[e.material]){if(n===ju)continue;const s=n.map;s&&s!==this.glintTex&&s.dispose(),n.dispose()}});for(const t of this.mats)t.dispose();for(const t of this.textures)t.dispose()}}function Vs(i,t,e){ii.subVectors(t,i);const n=ii.length();n>e&&t.copy(i).addScaledVector(ii,e/n)}const aM=.875,Uo={f:0,y:0};function af(){return{fresh:!1,ahead:-1,airOff:new C,planted:new C,plantedYaw:0,swinging:!1,from:new C,fromYaw:0,yawE0:0,to:new C,toYaw:0,u:0,dur:.15,lift:.05,stance:1,skew:1,stride:!1,offBeat:!1,due:-1,aim:null,late:!1,pitch:0,cur:new C,curYaw:0}}const xi=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},As=i=>i*i*(3-2*i);function xr(i,t,e,n,s,a){return t.set(e.x+(i.x*n+i.z*s)*a,i.y*a,e.z+(-i.x*s+i.z*n)*a)}function _r(i,t,e,n,s,a){const r=(i.x-e.x)/a,o=(i.z-e.z)/a;return t.set(r*n-o*s,i.y/a,r*s+o*n)}const Je=[new C,new C],rM=[0,0],oM=[0,0],Nn=[0,1],lM=[0,1],cM=[1,0],Gs=new C,Ir=new C,Ac=new gn,Rc=new gn,hM=new Di,Rs=new C,Qn=new C,La=new C,No=new C,Yn=new C,rf=new C;class dM{feet=[af(),af()];init=!1;planned=null;pivotFree=-1;drop=0;dropV=0;dropReady=!1;peel=[0,0];inAir=!1;airLift=0;lastRoot=new C;lastVel=new C;acc=new C;lastYaw=0;yawRate=0;handK=1;phase=0;walking=!1;sinceSync=1;landings=[];gait=0;split=0;bob=0;reset(){this.init=!1,this.planned=null,this.pivotFree=-1}planStep(t,e,n,s=null){this.planned={foot:t,dur:Math.max(.05,e),lift:n,aim:s}}isPlanted(t){return!this.inAir&&!this.feet[t].swinging&&this.pivotFree!==t}worldFoot(t){return this.feet[t].cur}update(t,e,n,s,a,r,o,l,c=1){this.landings.length=0,rf.subVectors(e,this.lastRoot).setY(0),this.lastRoot.copy(e),r>0&&(this.yawRate+=((this.init?xi(n-this.lastYaw)/r:0)-this.yawRate)*(1-Math.exp(-r*20))),this.lastYaw=n,r>0&&(No.subVectors(a,this.lastVel).multiplyScalar(1/r),No.length()>45&&No.setLength(45),this.acc.lerp(No,1-Math.exp(-r*45)),this.lastVel.copy(a));const h=t.bowInHand>.5?0:1;this.handK=this.init?this.handK+(h-this.handK)*(1-Math.exp(-r*15)):h;const d=Math.cos(n),u=Math.sin(n),m=Math.abs(xi(t.bodyPitch))>1e-4||Math.abs(xi(t.bodyRoll))>1e-4;m&&(Ac.setFromEuler(hM.set(t.bodyPitch,0,t.bodyRoll,"XYZ")),Rc.copy(Ac).invert(),Rs.copy(t.pelvis));for(const P of Nn)Qn.copy(P===0?t.footL:t.footR),m&&Qn.sub(Rs).applyQuaternion(Ac).add(Rs),xr(Qn,Je[P],e,d,u,s);for(const P of Nn){const R=this.feet[P];R.swinging&&R.aim&&xr(Qn.set(R.aim.x,0,R.aim.z),Je[P],e,d,u,s)}const g=rM;g[0]=n+t.footYawL,g[1]=n+t.footYawR;const _=this.init&&(Je[0].distanceTo(this.feet[0].cur)>2.2||Je[1].distanceTo(this.feet[1].cur)>2.2);if(!this.init||_){for(const P of Nn){const R=this.feet[P];R.swinging=!1,R.planted.copy(Je[P]).setY(0),R.plantedYaw=g[P],R.cur.copy(Je[P]),R.curYaw=g[P],R.stance=1}this.init=!0,this.inAir=!1,this.airLift=0,this.pivotFree=-1,this.planned=null,this.drop=0,this.dropV=0;return}const f=Math.hypot(a.x,a.z);if(o==="air"){if(!this.inAir){this.inAir=!0,this.airLift=0;for(const I of Nn)this.feet[I].airOff.subVectors(this.feet[I].cur,Je[I]).add(rf)}const P=Math.exp(-r*25),R=f>8?Math.min(.08,(f-8)*.004+.03)*s:0;this.airLift+=(R-this.airLift)*(1-Math.exp(-r*Math.max(40,f*3)));for(const I of Nn){const N=this.feet[I];N.swinging=!1,N.airOff.multiplyScalar(P),N.cur.copy(Je[I]).add(N.airOff),N.cur.y=Math.max(N.cur.y,this.airLift,0),N.curYaw+=xi(g[I]-N.curYaw)*(1-P),N.planted.copy(N.cur).setY(0),N.plantedYaw=N.curYaw,N.stance=1}this.pivotFree=-1,this.planned=null,this.gait*=Math.exp(-r*10),this.split*=Math.exp(-r*10),this.bob*=Math.exp(-r*10);for(const I of this.feet)I.pitch*=P;this.drop*=Math.exp(-r*10),this.dropV=0,this.writeBack(t,e,n,d,u,s,m),this.applyDrop(t);return}if(this.inAir){this.inAir=!1;for(const P of Nn){const R=this.feet[P];R.cur.y>.005*s&&(R.swinging=!0,R.fresh=!1,R.ahead=-1,R.to.copy(Je[P]).setY(0),R.toYaw=g[P],R.from.copy(R.cur).multiplyScalar(2).sub(R.to).setY(0),R.fromYaw=R.curYaw,R.lift=R.cur.y/s,R.skew=1,R.stride=!1,R.u=.5,R.yawE0=.5,R.dur=.14)}}for(const P of Nn)this.feet[P].stance+=r;if(o==="pivot"){const P=this.feet[l.lead];P.swinging=!1,P.plantedYaw=g[l.lead],P.cur.copy(P.planted),P.curYaw=P.plantedYaw;const R=l.lead===0?1:0,I=this.feet[R];I.swinging=!1,I.planted.copy(Je[R]).setY(0),I.plantedYaw=g[R],I.cur.copy(I.planted).setY(Math.max(Je[R].y,.04*s)),I.curYaw=I.plantedYaw,this.pivotFree=R}else{if(this.pivotFree>=0){const N=this.pivotFree,F=this.feet[N];this.pivotFree=-1,F.swinging=!0,F.from.copy(F.cur).setY(0),F.fromYaw=F.curYaw,this.predict(Je[N],a,.08,l,f,s,F.to),F.toYaw=g[N],F.lift=Math.max(.01,F.cur.y/s),F.skew=1,F.stride=!1,F.u=.5,F.yawE0=.5,F.dur=.16}if(this.planned){const N=this.planned;this.planned=null;const F=this.feet[N.foot];if(N.aim&&xr(Qn.set(N.aim.x,0,N.aim.z),Je[N.foot],e,d,u,s),F.swinging&&(1-F.u)*F.dur>N.dur*.5)F.ahead=-1,F.stride=!1,F.dur=Math.min(.5,N.dur/Math.max(.05,1-F.u));else{const K=F.swinging?Math.max(0,F.cur.y):0;Gs.copy(F.cur).setY(0),F.swinging&&(F.swinging=!1,F.planted.copy(Gs),F.plantedYaw=F.curYaw),this.beginStep(N.foot,Je[N.foot],g[N.foot],a,f,l,s),F.lift=Math.max(N.lift,K/s);const V=Math.asin(Math.min(1,K/(F.lift*s)))/Math.PI,Q=As(V);Q>1e-6&&F.from.copy(Gs).addScaledVector(F.to,-Q).multiplyScalar(1/(1-Q)).setY(0),F.u=V,F.yawE0=Q,F.dur=N.dur/(1-V)}F.fresh=!0,F.aim=N.aim}const P=l.stride>0&&f>.4?f/(l.stride*s):0;if(P>0){const N=l.swing/P,F=f*(1/P-N),K=F*l.landAhead;for(const ht of Nn){const ft=this.feet[ht];!ft.swinging||!ft.stride||(ft.offBeat?(ft.due<0?(ft.due=((ht===0?0:.5)+l.swing-this.phase+2)%1,ft.due<l.swing*.5&&(ft.due+=1)):ft.due=Math.max(0,ft.due-r*P),ft.dur=Math.max(N*.6,Math.min(N*1.5,ft.due/P/Math.max(.02,1-ft.u)))):ft.dur=N,ft.ahead=K,ft.lift+=(l.lift-ft.lift)*(1-Math.exp(-r*12)))}if(!this.walking){const ht=this.feet[0].swinging?0:this.feet[1].swinging?1:-1;if(ht!==-1){const ft=this.feet[ht],gt=ht===0?0:.5,Ut=(1-ft.u)*ft.dur*P;this.phase=((gt+Math.min(ft.u*l.swing,l.swing-Ut))%1+1)%1,ft.ahead=K;const Z=As(ft.u);Z<.9&&(this.predict(Je[ht],a,ft.dur*(1-ft.u),l,f,s,ft.to,K),ft.from.copy(ft.cur).setY(0).addScaledVector(ft.to,-Z).multiplyScalar(1/(1-Z)).setY(0))}else{const ft=Math.abs(a.x*u+a.z*d)/f,gt=((this.feet[0].planted.x-this.feet[1].planted.x)*a.x+(this.feet[0].planted.z-this.feet[1].planted.z)*a.z)/f,Ut=ft<.6||Math.abs(gt)<.05*s?l.lead:gt<0?0:1;this.phase=Ut===0?.999:.499}}this.walking=!0;for(const ht of Nn){const ft=this.feet[ht],gt=this.feet[ht===0?1:0];if(ft.swinging||this.sinceSync<.42||gt.swinging&&gt.u<.5&&l.swing<.5)continue;const Ut=((ft.planted.x-Je[ht].x)*a.x+(ft.planted.z-Je[ht].z)*a.z)/f,Z=Math.abs(a.x*Math.sin(ft.curYaw)+a.z*Math.cos(ft.curYaw))/f;if(Ut<-Math.min(F-K+.05*s,(.34+.24*Z)*s)){this.phase=((ht===0?0:.5)+.999)%1,this.sinceSync=0;break}}const V=this.phase;this.sinceSync=Math.min(1,this.sinceSync+r*P),this.phase=(this.phase+r*P)%1;for(const ht of Nn){const ft=ht===0?0:.5,gt=(this.phase-ft+1)%1,Ut=gt<(this.phase-V+1)%1||V===this.phase&&gt===0,Z=this.feet[ht];!Ut||Z.swinging||(this.beginStep(ht,Je[ht],g[ht],a,f,l,s,K),Z.dur=N,Z.skew=.65-.1*Math.max(0,Math.min(1,(l.swing-.4)/.28)),Z.stride=!0,Z.lift=l.lift,Z.u=Math.max(0,Math.min(.5,gt/P/N)),Z.yawE0=As(Z.u),Z.fresh=!0)}const Q=Math.min(1,Math.abs(l.swing-.5)/.1),et=Math.cos(4*Math.PI*(this.phase-(l.swing-.5)/2)),lt=(l.swing>.5?et:-et)*Q;this.bob+=(lt-this.bob)*(1-Math.exp(-r*30))}else{this.walking=!1;for(const N of this.feet)N.swinging&&N.stride&&(N.dur=Math.min(N.dur,.26),N.ahead=-1,N.stride=!1,N.late=!0);this.bob*=Math.exp(-r*12)}const R=oM;R[0]=0,R[1]=0;for(const N of Nn){const F=this.feet[N];if(F.swinging)continue;const K=Math.abs(xi(F.plantedYaw-g[N])),V=e.x+(N===0?.1:-.1)*c*d*s,Q=e.z+-(N===0?.1:-.1)*c*u*s,et=Math.hypot(F.planted.x-V,F.planted.z-Q)/s,lt=Je[N].x-V,ht=Je[N].z-Q,ft=Math.hypot(lt,ht)/s,gt=P>0||ft<.46?1:.46/ft,Ut=Math.hypot(F.planted.x-V-lt*gt,F.planted.z-Q-ht*gt),Z=et>(P>0?.555:.6)||K>1.35;P<=0&&Ut<.08*s&&K<.6||P>0&&!Z&&Ut<.62*s&&K<.95||(Ut>l.threshold*s||K>.95||Z)&&(R[N]=Ut/s+(Z?10:0)+(N===l.lead?.001:0))}const I=R[0]>=R[1]?lM:cM;for(const N of I){if(R[N]<=0)continue;const F=N===0?1:0,K=R[N]>=10;if(!(this.feet[F].swinging&&!l.allowBoth&&!K)&&!(this.feet[N].stance<Math.min(.06,l.swingDur*.4)&&!K)){if(this.beginStep(N,Je[N],g[N],a,f,l,s,P>0?f/P*(1-l.swing)*l.landAhead:-1),P>0){const V=this.feet[N];V.stride=!0,V.offBeat=!0,V.due=-1,V.skew=.6,V.lift=l.lift,V.dur=l.swing/P}if(!l.allowBoth&&!K)break}}}let p=0;for(const P of Nn){const R=this.feet[P];if(!R.swinging){if(P===this.pivotFree)continue;R.cur.copy(R.planted),R.curYaw=R.plantedYaw;continue}if(R.fresh?R.fresh=!1:R.u=Math.min(1,R.u+r/R.dur),this.predict(Je[P],a,R.dur*(1-R.u),l,f,s,Gs,R.ahead),l.stride>0&&o==="ground"){const Q=R.dur*(1-R.u);Qn.copy(e).add(this.drift(a,Q,La)),_r(Gs,Yn,Qn,d,u,s);const et=P===0?1:-1,lt=l.crossMin;Yn.x*et<lt&&(Yn.x=lt*et,xr(Yn,Gs,Qn,d,u,s))}const I=Math.min(1,Math.abs(this.yawRate)/5),N=R.late?.9:.55+.27*I,F=1-As(Math.min(1,Math.max(0,(R.u-N)/(.95-N)))),K=Math.min(1,1-Math.exp(-r*18))*F;if(R.to.lerp(Gs,K),o==="ground"){Qn.copy(e).add(this.drift(a,R.dur*(1-R.u),La)),_r(R.to,Yn,Qn,d,u,s);const Q=(P===0?.1:-.1)*c,et=Math.hypot(Yn.x-Q,Yn.z);if(et>.46){const lt=.46/et;Yn.x=Q+(Yn.x-Q)*lt,Yn.z*=lt,xr(Yn,Ir,Qn,d,u,s),R.to.lerp(Ir,1-Math.exp(-r*40))}}R.toYaw=R.toYaw+xi(g[P]-R.toYaw)*K;const V=As(R.u);R.cur.lerpVectors(R.from,R.to,V),R.cur.y=Math.sin(Math.PI*Math.pow(R.u,R.skew))*R.lift*s,R.curYaw=R.fromYaw+xi(R.toYaw-R.fromYaw)*(R.yawE0>0?Math.max(0,(V-R.yawE0)/(1-R.yawE0)):V),p+=(P===0?1:-1)*Math.sin(Math.PI*R.u),R.u>=1-1e-6&&(R.swinging=!1,R.planted.copy(R.to).setY(0),R.plantedYaw=R.toYaw,R.cur.copy(R.planted),R.curYaw=R.plantedYaw,R.stance=0,this.landings.push({foot:P,pos:R.planted,strength:Math.min(1,l.weight*(.6+Math.min(1,f/6)*.6))}))}this.gait=p,this.ankles(a,f,l,s,r);const v=((this.feet[0].cur.x-this.feet[1].cur.x)*u+(this.feet[0].cur.z-this.feet[1].cur.z)*d)/s,E=Math.max(.35,l.stride*(1-l.swing)),y=this.walking?Math.max(-1,Math.min(1,v/E)):0;this.split+=(y-this.split)*(1-Math.exp(-r*24)),this.writeBack(t,e,n,d,u,s,m);let M=1/0;for(const P of Nn){const R=this.feet[P];if(!R.swinging)continue;const I=As(Math.min(1,R.u));Yn.copy(R.stride?Je[P]:R.cur),R.stride&&(Yn.y=0),Qn.copy(R.to).setY(0),(R.stride||R.late)&&Qn.sub(this.drift(a,R.dur*(1-R.u),La)),Yn.lerp(Qn,I),_r(Yn,P===0?t.footL:t.footR,e,d,u,s),R.stride&&(P===0?t.footPitchL=0:t.footPitchR=0),M=Math.min(M,(1-R.u)*R.dur)}const w=t.pelvis.y-Fo(t,c,!0,!0);this.writeBack(t,e,n,d,u,s,m);const T=t.pelvis.y-Fo(t,c,!this.feet[0].swinging,!this.feet[1].swinging),x=Math.max(w,T),A=this.drop,L=x>this.drop?26:20,U=Math.max(1,Math.ceil(r/.006));for(let P=0;P<U;P++){const R=r/U;this.dropV+=(L*L*(x-this.drop)-2*L*this.dropV)*R,this.drop+=this.dropV*R}if(M<.07&&w>this.drop&&(this.drop+=(w-this.drop)*Math.min(1,r/(M+r))*.8),this.drop=Math.max(0,this.drop),r>0)for(const P of Nn)this.peel[P]*=Math.exp(-r*10);T>this.drop&&this.peelHeels(t,c);const z=t.pelvis.y-Fo(t,c,!this.feet[0].swinging,!this.feet[1].swinging);z>this.drop&&(this.drop=z,this.dropV=Math.max(this.dropV,0)),this.dropReady&&this.walking&&r>0&&(this.drop=Math.min(this.drop,A+.85*r)),this.dropReady=!0,this.applyDrop(t),m&&this.drop>0&&(Rs.y=t.pelvis.y,this.writeBack(t,e,n,d,u,s,m))}peelHeels(t,e){const n=t.pelvis.y-this.drop;for(const s of Nn){if(this.feet[s].swinging)continue;const a=s===0?"footPitchL":"footPitchR",r=t[a];if(r<0)continue;for(let l=0;l<6&&t[a]<.95&&!(Fo(t,e,s===0,s===1)>=n-1e-4);l++)t[a]+=.09;const o=t[a]-r;this.peel[s]=Math.min(o,this.peel[s]+.16),t[a]=r+this.peel[s]}}ankles(t,e,n,s,a){const r=this.walking&&e>.4;for(const o of Nn){const l=this.feet[o],c=e>.01?(t.x*Math.sin(l.curYaw)+t.z*Math.cos(l.curYaw))/e:0,h=n.roll*(r?1:0),d=Math.max(0,c)*h,u=Math.max(0,-c)*h,m=Math.max(0,Math.min(1,(n.swing-.42)/.18)),g=1+.12*m;let _=0,f=28;if(l.swinging){const p=l.u,v=1-As(Math.min(1,p/(.55+.1*m))),E=As(Math.max(0,Math.min(1,(p-.55)/.35)));_=d*(v*g-E*(.34-.14*m))+u*E*.4}else if(r){const p=((l.cur.x-Je[o].x)*t.x+(l.cur.z-Je[o].z)*t.z)/e/s,v=n.stride*(1-n.swing)*(1-n.landAhead),E=Math.max(0,Math.min(1,(-p-v*.12)/(v*.8)));_=d*Math.pow(E,1.7-.6*m)*g-u*E*.38,f=_>l.pitch?90:l.pitch<0?16:40}l.pitch+=(_-l.pitch)*(1-Math.exp(-a*f)),Math.abs(l.pitch)<1e-4&&(l.pitch=0)}}applyDrop(t){t.pelvis.y-=this.drop,t.handR.y-=this.drop*this.handK,t.handL.y-=this.drop*this.handK}writeBack(t,e,n,s,a,r,o){_r(this.feet[0].cur,t.footL,e,s,a,r),_r(this.feet[1].cur,t.footR,e,s,a,r),o&&(t.footL.sub(Rs).applyQuaternion(Rc).add(Rs),t.footR.sub(Rs).applyQuaternion(Rc).add(Rs)),t.footPitchL=this.feet[0].pitch,t.footPitchR=this.feet[1].pitch,t.footYawL=xi(this.feet[0].curYaw-n),t.footYawR=xi(this.feet[1].curYaw-n)}drift(t,e,n){const s=t.x*this.acc.x+t.z*this.acc.z,a=this.acc.x*this.acc.x+this.acc.z*this.acc.z,r=s<0&&a>1?-s/a:1/0,o=Math.min(e,r,s<0?.25:.05);n.set(t.x*o+.5*this.acc.x*o*o,0,t.z*o+.5*this.acc.z*o*o);const l=r<=e?0:e-o;return n.x+=(t.x+this.acc.x*o)*l,n.z+=(t.z+this.acc.z*o)*l,n}predict(t,e,n,s,a,r,o,l=-1){if(o.copy(t).setY(0),this.drift(e,n,La),o.x+=La.x,o.z+=La.z,a>.3){const c=e.x+this.acc.x*Math.min(n,.25),h=e.z+this.acc.z*Math.min(n,.25),d=Math.max(.2,Math.min(1,(c*e.x+h*e.z)/(a*a))),u=l>=0?Math.min(l,.4*r):Math.min(s.threshold*r*.6,.3*r);o.x+=e.x/a*u*d,o.z+=e.z/a*u*d}return o}beginStep(t,e,n,s,a,r,o,l=-1){const c=this.feet[t];c.swinging=!0,c.fresh=!1,c.u=0,c.yawE0=0,c.skew=1,c.stride=!1,c.offBeat=!1,c.aim=null,c.late=!1,c.ahead=l,c.from.copy(c.planted),c.fromYaw=c.plantedYaw,this.predict(e,s,r.swingDur,r,a,o,c.to,l),c.toYaw=n;const h=c.from.distanceTo(c.to)/o;c.dur=Math.max(.06,r.swingDur*Math.min(1,.45+h*1.4),Math.abs(xi(n-c.fromYaw))*.06),c.lift=Math.max(.03,r.lift*Math.min(1,.5+h*1.6))}}function Fo(i,t=1,e=!0,n=!0){if(Math.abs(xi(i.bodyPitch))>.25||Math.abs(xi(i.bodyRoll))>.25)return i.pelvis.y;const s=Math.cos(i.pelvisYaw),a=Math.sin(i.pelvisYaw);let r=i.pelvis.y;for(let o=0;o<2;o++){if(!(o===0?e:n))continue;const l=o===0?i.footL:i.footR,c=(o===0?1:-1)*.1*t;Ir.set(i.pelvis.x+c*s,0,i.pelvis.z-c*a);const h=o===0?i.footYawL:i.footYawR;F0(o===0?i.footPitchL:i.footPitchR,Uo);const d=Math.hypot(l.x+Uo.f*Math.sin(h)-Ir.x,l.z+Uo.f*Math.cos(h)-Ir.z),u=aM*.975;if(d>=u)continue;const m=l.y+Uo.y+Math.sqrt(u*u-d*d)+.02;r=Math.min(r,m)}return Math.max(i.pelvis.y-.22,r)}const uM={player:"ranger",ronin:"katana",boss:"katana",armored:"nodachi",spear:"yari",shield:"shield",duelist:"dual",archer:"archer",dummy:"dummy"},fM={ranger:{hand:[-.26,1.02,.32],blade:[.05,.55,1],edge:[1,0,0],lhand:[.24,1.1,.26],lblade:[.35,.1,1],ledge:[0,1,0],torso:-.12,lean:.08,pelvisY:.9,step:.02},katana:{hand:[-.05,1.08,.36],blade:[0,.62,.78],edge:[1,0,0],torso:-.05,lean:.06,pelvisY:.9,step:.05},nodachi:{hand:[-.2,1.45,.1],blade:[-.1,.9,-.3],edge:[1,0,0],torso:-.2,lean:.02,pelvisY:.88,step:.08},yari:{hand:[-.2,1,-.12],blade:[.04,.1,1],edge:[0,1,0],torso:-.35,lean:.06,pelvisY:.88,step:.12},shield:{hand:[-.26,1.32,.05],blade:[.02,-.03,1],edge:[0,1,0],lhand:[.12,1.02,.38],lblade:[0,1,0],ledge:[.1,0,1],torso:.05,lean:.1,pelvisY:.86,step:.1},dual:{hand:[-.26,1,.3],blade:[.1,.35,1],edge:[1,0,0],lhand:[.26,1,.26],lblade:[-.1,.35,1],ledge:[1,0,0],torso:0,lean:.15,pelvisY:.84,step:.1},archer:{bow:1,hand:[-.25,.95,.12],blade:[0,-.3,1],edge:[1,0,0],lhand:[.34,1,.3],lblade:[.05,1,.2],ledge:[0,0,1],torso:0,lean:.03,pelvisY:.92,step:.05},dummy:{hand:[-.45,1.3,.05],blade:[0,-1,0],lhand:[.45,1.3,.05],torso:0,lean:0,pelvisY:.95,step:0}},zo={ranger:{stride:1,wide:0,lift:1,bob:1,sway:1,lean:0,sink:0,swing:.4},katana:{stride:1,wide:.05,lift:.85,bob:.8,sway:.9,lean:0,sink:-.01,swing:.4},nodachi:{stride:.82,wide:.42,lift:1.05,bob:1.6,sway:2.2,lean:.03,sink:-.02,swing:.36},yari:{stride:.94,wide:.12,lift:.8,bob:.7,sway:.8,lean:.04,sink:-.02,swing:.4},shield:{stride:.78,wide:.3,lift:.75,bob:.9,sway:1.5,lean:.06,sink:-.03,swing:.36},dual:{stride:1.12,wide:0,lift:1.15,bob:.5,sway:.5,lean:.12,sink:-.05,swing:.45},archer:{stride:1.02,wide:0,lift:1,bob:1,sway:1,lean:-.02,sink:0,swing:.41},dummy:{stride:1,wide:0,lift:1,bob:1,sway:1,lean:0,sink:0,swing:.4}},Ja={r_s1:{windup:{hand:[-.38,.86,.02],blade:[-.35,-.55,-.75],edge:[0,1,0],torso:-.55,lhand:[.28,1.2,.3],pelvisY:.86,step:.1},strike:{hand:[-.08,1.2,.5],blade:[.55,.25,1],edge:[0,1,.3],torso:0,lean:.18,step:.3,pelvisY:.85},follow:{hand:[.2,1.55,.32],blade:[.55,.85,-.1],edge:[0,0,1],torso:.5,lean:.05,lhand:[.3,1.05,-.05],step:.3}},r_s2:{windup:{hand:[.12,1.62,.2],blade:[.45,.85,-.3],edge:[0,0,1],torso:.5,lean:-.05,lhand:[.32,1.05,0],step:.12},strike:{hand:[-.1,1.15,.52],blade:[-.5,-.1,1],edge:[0,1,.2],torso:0,lean:.2,step:.24,pelvisY:.86},follow:{hand:[-.38,.92,.18],blade:[-.7,-.65,.1],edge:[0,1,0],torso:-.55,lean:.25,pelvisY:.84,lhand:[.22,1.2,.35],step:.24}},r_s3:{windup:{hand:[-.5,1.18,-.05],blade:[-.85,.05,-.45],edge:[0,1,0],torso:-.8,lhand:[.25,1.2,.35],step:.2,pelvisY:.86},strike:{hand:[-.05,1.18,.55],blade:[.2,0,1],edge:[0,1,0],torso:0,lean:.15,step:.36,pelvisY:.86},follow:{hand:[.4,1.2,.25],blade:[.95,.05,-.2],edge:[0,1,0],torso:.85,lhand:[.35,1,-.15],step:.4,pelvisY:.84}},r_s4:{windup:{hand:[-.42,1.15,-.16],blade:[-.8,.05,-.6],edge:[0,1,0],torso:-.95,lhand:[.22,1.2,.38],pelvisY:.81,step:.12},strike:{hand:[-.52,1.13,.2],blade:[-1,0,.25],edge:[0,1,0],torso:-.1,lean:.14,pelvisY:.79,step:.34,lhand:[.36,1.2,.05]},follow:{hand:[.14,1.08,.48],blade:[.7,-.1,.9],edge:[0,1,0],torso:.6,lean:.24,pelvisY:.76,step:.42}},r_t1:{windup:{hand:[-.3,1,0],blade:[.04,.1,1],edge:[0,1,0],torso:-.6,lhand:[.2,1.22,.42],pelvisY:.86,step:.08},strike:{hand:[-.06,1.24,.56],blade:[.02,.02,1],edge:[0,1,0],torso:.15,lean:.25,step:.42,pelvisY:.84,lhand:[.28,1.08,.05]},follow:{hand:[-.06,1.24,.56],blade:[.02,.02,1],edge:[0,1,0],torso:.15,lean:.25,step:.42,pelvisY:.84,lhand:[.28,1.08,.05]}},r_t2:{windup:{hand:[-.3,1.05,.02],blade:[.05,.06,1],edge:[0,1,0],torso:-.5,lhand:[.2,1.22,.42],pelvisY:.86,step:.24},strike:{hand:[-.02,1.3,.56],blade:[.05,-.02,1],edge:[0,1,0],torso:.22,lean:.25,step:.4,pelvisY:.84,lhand:[.3,1.1,0]},follow:{hand:[-.02,1.3,.56],blade:[.05,-.02,1],edge:[0,1,0],torso:.22,lean:.25,step:.4,pelvisY:.84,lhand:[.3,1.1,0]}},r_t3:{windup:{hand:[-.34,.98,-.08],blade:[.04,.1,1],edge:[0,1,0],torso:-.85,lean:-.05,lhand:[.18,1.25,.46],pelvisY:.83,step:.05},strike:{hand:[-.05,1.21,.74],blade:[0,0,1],edge:[0,1,0],torso:.42,lean:.34,step:.44,pelvisY:.78,lhand:[.3,1.05,-.1]},follow:{hand:[-.04,1.2,.67],blade:[0,0,1],edge:[0,1,0],torso:.28,lean:.34,step:.44,pelvisY:.78,lhand:[.3,1.05,-.1]}},r_st:{windup:{hand:[.05,1.45,.2],blade:[-.1,-.35,1],edge:[0,1,0],torso:.3,lhand:[.3,1.05,.05],step:.25},strike:{hand:[-.05,1.22,.56],blade:[-.05,-.1,1],edge:[0,1,0],torso:.1,lean:.25,step:.45,pelvisY:.84},follow:{hand:[-.05,1.22,.56],blade:[-.05,-.1,1],edge:[0,1,0],torso:.1,lean:.25,step:.45,pelvisY:.84}},r_ts:{windup:{hand:[.18,1.2,.45],blade:[.9,.05,.35],edge:[0,1,0],torso:.5,lhand:[.3,1.1,0],step:.35},strike:{hand:[-.1,1.18,.5],blade:[-.3,0,1],edge:[0,1,0],torso:0,lean:.15,step:.35,pelvisY:.85},follow:{hand:[-.48,1.15,.1],blade:[-.95,0,-.2],edge:[0,1,0],torso:-.7,lean:.1,lhand:[.22,1.2,.35],step:.3}},r_hs:{windup:{hand:[-.1,1.85,-.05],blade:[0,.35,-1],edge:[1,0,0],torso:-.2,lean:-.12,lhand:[.25,1.35,.2],pelvisY:.86,step:.15},strike:{hand:[-.05,1.12,.56],blade:[0,-.3,1],edge:[1,0,0],torso:0,lean:.3,step:.4,pelvisY:.8,lhand:[.3,1,0]},follow:{hand:[-.05,.8,.45],blade:[0,-.9,.35],edge:[1,0,0],torso:0,lean:.42,step:.42,pelvisY:.77,lhand:[.32,.95,-.05]}},r_ht:{windup:{hand:[-.36,.98,-.12],blade:[.04,.1,1],edge:[0,1,0],torso:-1,lean:-.05,lhand:[.16,1.25,.48],pelvisY:.82,step:.15},strike:{hand:[0,1.2,.6],blade:[0,0,1],edge:[0,1,0],torso:.32,lean:.38,step:.48,pelvisY:.77,lhand:[.32,1.02,-.12]},follow:{hand:[0,1.2,.6],blade:[0,0,1],edge:[0,1,0],torso:.32,lean:.38,step:.48,pelvisY:.77,lhand:[.32,1.02,-.12]}},r_bash:{windup:{lhand:[.28,1.15,.05],lblade:[.3,0,1],torso:.45,hand:[-.3,1.05,.05],pelvisY:.87,step:.1},strike:{lhand:[.12,1.3,.62],lblade:[0,.15,1],torso:-.3,lean:.2,step:.4,pelvisY:.84,hand:[-.34,1.02,-.05]},follow:{lhand:[.12,1.3,.6],lblade:[0,.15,1],torso:-.3,lean:.2,step:.4,pelvisY:.84,hand:[-.34,1.02,-.05]}},r_gale:{windup:{hand:[-.45,1,-.2],blade:[-.6,-.2,-.8],edge:[0,1,0],torso:-.7,lean:.35,pelvisY:.78,step:.4},strike:{hand:[0,1.15,.55],blade:[.2,0,1],edge:[0,1,0],torso:0,lean:.25,pelvisY:.8,step:.5},follow:{hand:[.42,1.15,.2],blade:[.95,0,-.25],edge:[0,1,0],torso:.85,lean:.25,pelvisY:.8,step:.5}}},ls={overhead:{windup:{hand:[-.05,1.75,0],blade:[0,.6,-.8],edge:[1,0,0],torso:-.05,lean:-.1,step:.05,pelvisY:.9},strike:{hand:[0,1.25,.5],blade:[0,.1,1],edge:[1,0,0],lean:.25,step:.35,pelvisY:.84},follow:{hand:[.05,.85,.42],blade:[.05,-.75,.6],edge:[1,0,0],lean:.4,step:.4,pelvisY:.8}},rising:{windup:{hand:[-.35,.9,.1],blade:[-.3,-.6,-.6],edge:[0,1,0],torso:-.5,pelvisY:.86,step:.1},strike:{hand:[-.05,1.2,.5],blade:[.4,.3,1],edge:[0,1,.3],torso:0,lean:.2,step:.3,pelvisY:.85},follow:{hand:[.2,1.55,.25],blade:[.4,.9,-.2],edge:[0,0,1],torso:.5,lean:.05,step:.3}},thrust:{windup:{hand:[-.2,1.1,-.15],blade:[0,.05,1],edge:[0,1,0],torso:-.3,pelvisY:.86,step:.1},strike:{hand:[0,1.2,.6],blade:[0,0,1],edge:[0,1,0],lean:.3,step:.5,pelvisY:.8,torso:.1},follow:{hand:[0,1.2,.6],blade:[0,0,1],edge:[0,1,0],lean:.3,step:.5,pelvisY:.8,torso:.1}},horizontal:{windup:{hand:[-.5,1.2,-.1],blade:[-.9,.1,-.3],edge:[0,1,0],torso:-.9,pelvisY:.86,step:.15},strike:{hand:[0,1.15,.55],blade:[.1,0,1],edge:[0,1,0],torso:0,lean:.15,step:.35,pelvisY:.82},follow:{hand:[.45,1.15,.15],blade:[.9,0,-.3],edge:[0,1,0],torso:.9,lean:.1,step:.35,pelvisY:.82}},crush:{windup:{hand:[.02,1.86,-.16],blade:[0,-.62,-.8],edge:[1,0,0],torso:0,lean:-.24,pelvisY:.94,step:.06},strike:{hand:[0,1.05,.58],blade:[0,-.3,1],edge:[1,0,0],lean:.35,step:.55,pelvisY:.76},follow:{hand:[0,.72,.52],blade:[0,-.62,.78],edge:[1,0,0],lean:.5,step:.55,pelvisY:.7}},feint:{windup:{hand:[-.05,1.55,.1],blade:[0,.8,-.4],edge:[1,0,0],lean:.12,step:.2,pelvisY:.86},strike:{hand:[-.05,1.5,.15],blade:[0,.8,-.3],edge:[1,0,0],lean:.1,step:.15,pelvisY:.87},follow:{hand:[-.05,1.2,.3],blade:[0,.7,.6],edge:[1,0,0],step:.05}}},G0={overhead:{windup:{hand:[-.05,1.9,-.16],blade:[0,.35,-1],edge:[1,0,0],torso:-.15,lean:-.2,step:.02,pelvisY:.85},strike:{hand:[0,1.2,.52],blade:[0,-.05,1],edge:[1,0,0],lean:.3,step:.42,pelvisY:.8},follow:{hand:[.05,.7,.45],blade:[.05,-.85,.5],edge:[1,0,0],lean:.48,step:.45,pelvisY:.73}}},Ml={thrust:{windup:{hand:[-.27,1.02,-.46],blade:[.05,.1,1],edge:[0,1,0],torso:-.95,lean:-.08,pelvisY:.82,step:.02},strike:{hand:[-.12,1.12,.34],blade:[.02,.02,1],edge:[0,1,0],torso:.1,lean:.26,step:.44,pelvisY:.81},follow:{hand:[-.12,1.12,.34],blade:[.02,.02,1],edge:[0,1,0],torso:.1,lean:.26,step:.44,pelvisY:.81}},sweep:{windup:{hand:[-.3,1.14,.06],blade:[-1,.16,-.12],edge:[0,1,0],torso:-1.1,pelvisY:.8,step:.16},strike:{hand:[-.1,.95,.35],blade:[0,-.15,1],edge:[0,1,0],torso:0,lean:.25,pelvisY:.76,step:.35},follow:{hand:[.15,.95,.2],blade:[1,-.1,.25],edge:[0,1,0],torso:.95,lean:.2,pelvisY:.76,step:.35}}},bl={stab:{windup:{hand:[-.3,1.42,-.34],blade:[.02,-.08,1],torso:-.65,lean:-.06,pelvisY:.82,lhand:[.1,1.05,.46],step:.05},strike:{hand:[-.16,1.3,.55],blade:[.03,-.05,1],torso:.35,lean:.26,step:.42,pelvisY:.82},follow:{hand:[-.16,1.3,.55],blade:[.03,-.05,1],torso:.35,lean:.26,step:.42,pelvisY:.82}},charge:{windup:{lhand:[.08,1.15,.3],hand:[-.3,1.25,-.1],lean:.18,pelvisY:.76,step:-.03,torso:.3},strike:{lhand:[.05,1.1,.55],hand:[-.3,1.25,.1],lean:.4,pelvisY:.78,step:.5},follow:{lhand:[.05,1.1,.55],hand:[-.3,1.25,.1],lean:.4,pelvisY:.78,step:.5}}},Fa={right:{windup:{hand:[-.45,1.3,0],blade:[-.7,.5,-.4],edge:[0,1,0],torso:-.6,lhand:[.25,1.05,.3],pelvisY:.82,step:.15},strike:{hand:[0,1.1,.5],blade:[.3,-.1,1],edge:[0,1,0],torso:0,lean:.25,pelvisY:.8,step:.35},follow:{hand:[.3,.95,.25],blade:[.8,-.4,.1],edge:[0,1,0],torso:.5,lean:.25,pelvisY:.8,step:.35}},left:{windup:{lhand:[.45,1.3,0],lblade:[.7,.5,-.4],ledge:[0,1,0],torso:.6,hand:[-.28,1.05,.3],pelvisY:.82,step:.2},strike:{lhand:[0,1.1,.5],lblade:[-.3,-.1,1],ledge:[0,1,0],torso:0,lean:.25,pelvisY:.8,step:.35},follow:{lhand:[-.3,.95,.25],lblade:[-.8,-.4,.1],ledge:[0,1,0],torso:-.5,lean:.25,pelvisY:.8,step:.35}},cross:{windup:{hand:[-.3,1.55,.05],blade:[-.4,.8,-.3],lhand:[.3,1.55,.05],lblade:[.4,.8,-.3],lean:-.1,pelvisY:.86,step:.1},strike:{hand:[.1,1.1,.5],blade:[.6,-.4,.7],lhand:[-.1,1.1,.5],lblade:[-.6,-.4,.7],lean:.3,pelvisY:.8,step:.4},follow:{hand:[.25,.9,.35],blade:[.7,-.7,.2],lhand:[-.25,.9,.35],lblade:[-.7,-.7,.2],lean:.35,pelvisY:.78,step:.4}},leap:{windup:{hand:[-.42,.95,-.22],blade:[-.3,-.3,-1],lhand:[.42,.95,-.22],lblade:[.3,-.3,-1],lean:.34,pelvisY:.64,step:.12},strike:{hand:[-.1,1.05,.5],blade:[.1,-.5,.9],lhand:[.1,1.05,.5],lblade:[-.1,-.5,.9],lean:.4,pelvisY:.78,step:.45},follow:{hand:[-.1,.85,.45],blade:[.1,-.85,.4],lhand:[.1,.85,.45],lblade:[-.1,-.85,.4],lean:.45,pelvisY:.72,step:.45}},throw:{windup:{hand:[-.32,1.55,-.2],blade:[0,1,-.2],torso:-.6,lean:-.05,step:.15},strike:{hand:[-.08,1.4,.52],blade:[0,.3,1],torso:.25,lean:.2,step:.3},follow:{hand:[.05,1.2,.45],blade:[0,-.2,1],torso:.3,lean:.2,step:.3}}},W0={windup:{bow:0,hand:[-.4,1.25,0],blade:[-.6,.6,-.3],torso:-.5,step:.1},strike:{bow:0,hand:[0,1.1,.5],blade:[.4,-.1,1],torso:.1,lean:.2,step:.3},follow:{bow:0,hand:[.25,1,.3],blade:[.8,-.3,.2],torso:.4,lean:.2,step:.3}};for(const i of[...Object.values(Ja),ls.thrust,Ml.thrust,bl.stab]){const t=i.strike.hand,e=i.follow.hand;!t||!e||t[2]!==e[2]||i===Ja.r_bash||(i.follow={...i.follow,hand:[t[0]-.06,t[1]-.06,t[2]-.2],lean:(i.follow.lean??0)-.1})}for(const i of[Ja,ls,G0,Ml,bl,Fa,{knife:W0}])for(const t of Object.values(i))for(const e of[t.windup,t.strike,t.follow])e.torso!==void 0&&e.pelvisYaw===void 0&&(e.pelvisYaw=e.torso*.34,e.torso*=.66);function yr(i,t){if(i==="ranger")return Ja[t.id]??null;const e=t.id;return i==="katana"||i==="nodachi"?t.feint?ls.feint:e==="ar_cleave"?G0.overhead:e==="ro_cut1"||e==="ar_cleave"||e==="bo_c1"?ls.overhead:e==="ro_cut2"||e==="bo_c2"?ls.rising:e==="ar_sweep"?ls.horizontal:e==="ar_crush"||e==="bo_red"?ls.crush:ls.thrust:i==="yari"?e==="sp_sweep"?Ml.sweep:Ml.thrust:i==="shield"?e==="sh_charge"?bl.charge:bl.stab:i==="dual"?e==="du_f1"?Fa.right:e==="du_f2"?Fa.left:e==="du_f3"?Fa.cross:e==="du_leap"?Fa.leap:Fa.throw:i==="archer"?W0:null}const Fe=i=>i<0?0:i>1?1:i,It=i=>(i=Fe(i),i*i*(3-2*i)),un=i=>(i=Fe(i),1-(1-i)*(1-i)*(1-i)),pM=i=>(i=Fe(i),i*i),Oo=(i,t)=>Math.pow(Fe(i),t),is=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Bo=new C(-.02,1.3,.04);function mM(i){return i.type==="thrust"?{arc:!1,pow:1.5}:i.id.startsWith("ar_")?{arc:!0,pow:1.5}:i.type==="blunt"?{arc:!1,pow:1.8}:{arc:!0,pow:i.heavy||i.finale?2.1:1.7}}const xe={guardRanger:{hand:[-.3,1.02,.08],blade:[.1,.7,.7],lhand:[.03,1.34,.5],lblade:[.02,.1,1],torso:-.3,lean:.14,pelvisY:.82,step:.2,headPitch:.12,head:.2},parryKatana:{hand:[-.16,1.5,.3],blade:[.3,.12,1],edge:[0,1,0],torso:-.25,lean:.08,pelvisY:.84,step:.25,head:.2},guardKatana:{hand:[-.12,1.32,.38],blade:[.95,.35,.15],edge:[0,1,0],lean:-.05,pelvisY:.86,step:.1},deflectUp:{hand:[-.36,1,-.06],blade:[-.1,.4,.9],lhand:[.34,1.5,.52],lblade:[.8,.45,.6],torso:.36,pelvisYaw:.14,lean:.12,pelvisY:.84,step:.28,headPitch:.05},flowR:{hand:[-.36,1.08,-.1],blade:[-.2,-.2,-1],lhand:[.3,1.32,.38],lblade:[.8,.25,.7],torso:.5,lean:.2,pelvisY:.8,step:.2,roll:-.12},flowL:{hand:[-.36,1.08,-.1],blade:[-.2,-.2,-1],lhand:[.3,1.32,.38],lblade:[-.4,.25,.7],torso:-.5,lean:.2,pelvisY:.8,step:.2,roll:.12},recoil:{hand:[-.32,1.72,-.12],blade:[-.2,.8,-.6],lhand:[.35,1.2,.05],lean:-.32,pelvisY:.84,headPitch:-.2,torso:-.3,step:-.05},guardbreak:{hand:[-.5,1.25,-.05],blade:[-.8,.3,-.3],lhand:[.5,1.3,-.05],lblade:[.8,.5,.3],lean:-.35,pelvisY:.8,headPitch:-.3,step:-.05},broken:{hand:[-.3,.55,.32],blade:[-.15,-.95,.3],lhand:[.3,.7,.25],lblade:[.2,-.5,1],lean:.55,pelvisY:.62,headPitch:.45,step:.25,torso:.1},overextended:{hand:[-.1,.85,.55],blade:[.2,-.7,.7],lhand:[.25,.9,.45],lean:.62,pelvisY:.74,step:.5,headPitch:.25},fear:{hand:[-.2,1.42,.28],blade:[.2,.9,.3],lhand:[.22,1.35,.3],lean:-.22,pelvisY:.82,headPitch:-.1,step:-.1},heal:{hand:[-.25,.9,.1],blade:[-.1,-.9,.3],lhand:[.05,1.3,.2],pelvisY:.66,lean:.25,headPitch:.4,step:.2},standoffPlayer:{hand:[-.32,.95,-.12],blade:[-.3,-.35,-.9],lhand:[.2,1.15,.36],lblade:[.2,.1,1],torso:-.35,head:.3,pelvisY:.82,lean:.12,step:.35},standoffFeint:{hand:[-.05,1.5,.2],blade:[0,.8,-.3],lean:.2,step:.25,pelvisY:.84},standoffCharge:{hand:[-.1,1.7,0],blade:[0,.6,-.8],lean:.35,pelvisY:.84,step:.35},issenStrike:{hand:[-.1,1.1,.5],blade:[.2,-.1,1],edge:[0,1,0],torso:.1,lean:.35,pelvisY:.8,step:.45},issenZanshin:{hand:[-.5,1.12,-.02],blade:[-.82,-.15,-.55],edge:[0,1,0],torso:-.7,lean:.22,pelvisY:.76,step:.6,lhand:[.3,1.1,.3],head:.4},walkRanger:{hand:[-.27,.85,.05],blade:[-.08,-.5,1],lhand:[.28,.86,.05],lblade:[.95,.1,.2]},runRanger:{hand:[-.27,.99,.03],blade:[-.15,-.25,-1],lhand:[.25,1.03,.05]},archerDraw:{lhand:[.08,1.48,.55],lblade:[.1,1,.1],ledge:[0,0,1],torso:.5,pelvisY:.9,head:-.4,step:.12},stunned:{hand:[-.3,.7,.3],blade:[-.1,-.9,.3],lhand:[.3,.8,.25],lean:.35,pelvisY:.74,headPitch:.3,step:.2},slashHit:{hand:[-.42,.95,.12],blade:[-.3,-.9,.2],lhand:[.4,1.25,.02],torso:.55,roll:.3,lean:.12,pelvisY:.72,head:.4,headPitch:-.25,step:.1},slashKneel:{hand:[-.45,.5,.15],blade:[-.2,-1,.1],lhand:[.2,.75,.3],torso:.45,roll:.35,lean:.35,pelvisY:.46,headPitch:.4,head:.3,step:.12},impaled:{hand:[-.12,1.02,.3],blade:[.1,-.8,.5],lhand:[.1,1.05,.32],lblade:[0,-.5,1],lean:.5,pelvisY:.8,headPitch:.5,step:.05,torso:.05},pulledOff:{hand:[-.2,.95,.2],blade:[0,-1,.2],lhand:[.12,1,.22],lean:-.18,pelvisY:.78,headPitch:-.3,step:-.15},thrustKneel:{hand:[-.3,.6,.2],blade:[0,-1,.2],lhand:[.15,.85,.25],lean:.15,pelvisY:.5,headPitch:.3,step:0},arched:{hand:[-.5,1.2,.1],blade:[-.6,.4,.4],lhand:[.5,1.25,.1],lean:-.35,pelvisY:.8,headPitch:-.45,step:.35},kneel:{hand:[-.3,.6,.35],blade:[0,-1,.2],lhand:[.3,.6,.35],lean:.45,pelvisY:.5,headPitch:.3,step:.2},issenKneel:{hand:[-.2,.5,.3],blade:[0,-1,.2],lhand:[.2,.55,.3],pelvisY:.45,lean:.7,headPitch:.5,step:.2},down:{hand:[-.45,.4,.2],blade:[-.5,-.2,.8],lhand:[.45,.45,.1],lean:.1,pelvisY:.2,headPitch:.1,step:.1}};function gM(i){const t=fs[i],e={hand:[-.42,1.05,.28],blade:[-.9,-.35,.3],edge:[0,1,0],torso:-.4,lean:.1,pelvisY:.84,step:.3};if(i==="slash"){const s={hand:[-.3,.95,-.1],blade:[-.2,-.3,-1],lean:.35,pelvisY:.82,step:.4},a={hand:[.25,.78,.4],blade:[.5,-.85,.2],edge:[1,0,0],torso:.35,lean:.45,pelvisY:.72,step:.6,lhand:[.35,1,-.1]};return[{t:t.dash,key:s},{t:t.windupEnd,key:{hand:[-.1,1.9,-.05],blade:[0,.3,-1],edge:[1,0,0],torso:-.25,lean:-.15,lhand:[.3,1.4,.2],pelvisY:.9,step:.25}},{t:t.release,key:{hand:[-.1,1.92,-.04],blade:[0,.4,-1],edge:[1,0,0],torso:-.32,lean:-.2,lhand:[.3,1.42,.2],pelvisY:.9,step:.25}},{t:t.contact,ease:"in",key:{hand:[-.05,1.15,.55],blade:[.2,-.3,1],edge:[1,0,0],torso:0,lean:.3,pelvisY:.8,step:.5}},{t:t.followEnd,ease:"out",key:a},{t:t.holdEnd,key:{...a,lean:.42,pelvisY:.73}},{t:t.pull,key:e},{t:t.dur,key:{}}]}if(i==="thrust"){const s={hand:[-.3,.95,-.1],blade:[-.2,-.3,-1],lean:.35,pelvisY:.82,step:.4};return[{t:t.dash,key:s},{t:t.windupEnd,key:{hand:[-.3,1.12,-.3],blade:[0,.05,1],edge:[0,1,0],torso:-.6,lhand:[.25,1.28,.45],lblade:[.1,.2,1],pelvisY:.84,step:.3}},{t:t.release,key:{hand:[-.3,1.12,-.35],blade:[0,.05,1],edge:[0,1,0],torso:-.66,lhand:[.25,1.28,.46],lblade:[.1,.2,1],pelvisY:.83,step:.3}},{t:t.contact,ease:"in",key:{hand:[0,1.25,.55],blade:[0,.02,1],edge:[0,1,0],torso:.2,lean:.3,pelvisY:.8,step:.6,lhand:[.3,1.1,0]}},{t:t.followEnd,ease:"out",key:{hand:[.01,1.25,.6],blade:[.02,.02,1],edge:[0,1,0],torso:.24,lean:.34,pelvisY:.79,step:.62,lhand:[.3,1.1,0]}},{t:t.holdEnd,key:{hand:[.02,1.27,.57],blade:[.05,.1,1],edge:[.3,1,0],torso:.25,lean:.3,pelvisY:.8,step:.6,lhand:[.3,1.1,0]}},{t:t.pull,ease:"out",key:{hand:[-.25,1.15,.12],blade:[0,.1,1],edge:[0,1,0],torso:-.2,lean:.05,pelvisY:.84,step:.35,lhand:[.15,1.3,.62],lblade:[0,.2,1]}},{t:t.pull+7,key:e},{t:t.dur,key:{}}]}const n={hand:[.15,.95,.45],blade:[.6,-.6,.4],edge:[1,0,0],torso:.4,lean:.4,pelvisY:.76,step:.55};return[{t:t.dash,key:{hand:[-.3,1.2,0],blade:[-.3,.5,-.8],lean:.2,pelvisY:.84,step:.3}},{t:t.windupEnd,key:{hand:[-.3,1.62,.05],blade:[-.3,.8,-.5],edge:[1,0,0],torso:-.45,lean:-.05,pelvisY:.86,step:.3}},{t:t.release,key:{hand:[-.3,1.66,.03],blade:[-.3,.85,-.5],edge:[1,0,0],torso:-.5,lean:-.07,pelvisY:.86,step:.3}},{t:t.contact,ease:"in",key:{hand:[-.02,1.22,.52],blade:[.35,-.25,1],edge:[1,0,0],torso:.05,lean:.28,pelvisY:.8,step:.45}},{t:t.followEnd,ease:"out",key:n},{t:t.holdEnd,key:{...n,lean:.38,pelvisY:.77}},{t:t.pull,key:{...e,lean:.12,step:.35}},{t:t.dur,key:{}}]}const Cn=zn(),vM=zn(),of=zn(),Cc=zn(),Pc=9,xM=38,mn=new C,ss=new C,lf=new C,ka=new C,_M=new C(.05,1.48,.46),yM=new C(-.08,1.55,.02),cf=new C(-.22,-.95,.12).normalize(),MM={ranger:.7,katana:.83,nodachi:1.12,yari:1.8,shield:1.12,dual:.55,archer:.26,dummy:0},Lc=new C(-.45,1.3,0),kc=new C(.45,1.25,0),bM=new C(-.1,1.02,.26),wM=new C(.1,1.05,.26),SM={px:0,pz:-1,lat:0,vert:0,type:"slash",heavy:!1,amp:1},hf={id:"r_gale_seg",name:"",type:"slash",startup:di.contact,active:2,recovery:di.seg-di.contact-2,damage:0,posture:0,shape:{kind:"arc",range:0,halfAngle:0},lunge:0,chainFrom:0,cancelFrom:0},df=new Map;function qs(i){let t=df.get(i.id);return t||(t=Z_(i),(i.projectile||i.feint)&&(t={...t,release:Math.max(1,t.contact-3),windupEnd:Math.max(1,Math.min(t.windupEnd,t.contact-5))}),df.set(i.id,t)),t}function il(i,t){return Math.max(0,i.act.t-1+t.alpha)}const Dc=i=>i.startup-3,uf=i=>i.active+12;class EM{constructor(t){this.kind0=t,this.family=uM[t],Ku(zn(),fM[this.family],this.stance),this.fixHands(this.stance),ke(this.stance,this.pose),ke(this.stance,this.animPose),this.prevHand.copy(this.stance.handR)}kind0;pose=zn();animPose=zn();target=zn();from=zn();entry=zn();stance=zn();frozen=zn();corpse=zn();blend=1;blendDur=.1;serial=-1;kind="";prevKind="";galeSeg=-1;stepPlanned=!1;victimKind="slash";victimPerf=-1;victimT=0;deadClock=0;dtSim=0;atkMove=null;atkT=0;atkTick=0;atkSerial=-1;replMove=null;replT=0;replEndTick=0;replSerial=-1;replEntry=zn();replEntryVel=new C;appr={move:null,t:0,serial:-1};approachOn=!1;aimSink=0;lagX=0;lagZ=0;lifeT=0;lifeK=1;bobK=1;perfX=0;perfZ=1;perfLatched=!1;fallX=0;fallZ=1;prevHand=new C;handVel=new C;entryVel=new C;hit=null;hitAge=99;hitSerial=-1;cache=new Map;finKeys=new Map;planter=new dM;family;fixHands(t){if(t.grip<.99)return;const e=this.family;e==="katana"?t.handL.copy(t.handR).addScaledVector(t.bladeR,-.2):e==="nodachi"?t.handL.copy(t.handR).addScaledVector(t.bladeR,-.25):e==="yari"&&(t.handL.copy(t.handR).addScaledVector(t.bladeR,z0(t.handR.z)),t.bladeL.copy(t.bladeR))}kp(t){let e=this.cache.get(t);return e||(e=Ku(this.stance,t,zn()),this.fixHands(e),this.cache.set(t,e)),e}sweepSign(t){if(t.type!=="slash")return 0;const e=yr(this.family,t);if(!e||!e.follow.hand||!e.strike.hand)return 0;const n=e.follow.hand[0]-e.strike.hand[0];return Math.abs(n)<.05?0:Math.sign(n)}liftSign(t){if(t.type!=="slash")return 0;const e=yr(this.family,t);if(!e||!e.follow.hand||!e.strike.hand)return 0;const n=e.follow.hand[1]-e.strike.hand[1];return Math.abs(n)<.12?0:Math.sign(n)}onHit(t,e,n,s,a,r,o=0){const l=Math.hypot(e,n)||1,c=Math.sin(t.serial*12.9898+t.id*78.233)*43758.5453,h=.85+(c-Math.floor(c))*.3;this.hit={px:e/l,pz:n/l,lat:s,vert:o,type:a,heavy:r,amp:h},this.hitAge=0,this.hitSerial=t.serial}get rawPose(){return this.animPose}get landings(){return this.planter.landings}update(t,e,n,s,a,r){const o=t.act,l=Math.max(0,o.t-1+n);(t.serial!==this.serial||o.kind!==this.kind)&&this.onActionStart(t,e),o.kind==="attack"&&(this.atkMove=o.move??null,this.atkT=o.t,this.atkTick=e.tick,this.atkSerial=t.serial);const c=e.displayTick;if(this.approachOn=this.replMove!==null&&o.kind!=="attack"&&c<=this.replEndTick+1e-9,this.approachOn&&(this.appr.move=this.replMove,this.appr.t=this.replT+(c-this.replEndTick),this.appr.serial=this.replSerial),o.kind==="gale"){const T=Math.floor(Math.max(0,l-1)/di.seg);T!==this.galeSeg&&(this.galeSeg=T,this.snapshot(this.entry),this.entryVel.copy(this.handVel))}if(this.hitAge+=s,this.dtSim=s,this.approachOn){const T=this.replMove;this.attackPose(yr(this.family,T),T,qs(T),this.appr.t,this.replEntry,this.target,this.replEntryVel),this.applyAim(this.replAim,qs(T),this.appr.t,this.target)}else this.actionPose(t,e,l,this.target);const h=(t.pos.x-t.prevPos.x)*60,d=(t.pos.z-t.prevPos.z)*60,u=Math.hypot(h,d),m=Math.cos(t.yaw),g=Math.sin(t.yaw),_=u>.001?(h*m-d*g)/u:0,f=u>.001?(h*g+d*m)/u:0;this.locomotion(t,e,this.target,u,_,f),this.flinch(t,this.target),this.approachOn||(this.blend+=s);const p=this.blendDur<=0||this.approachOn?1:It(this.blend/this.blendDur);p>=1?ke(this.target,this.animPose):Ue(this.from,this.target,p,this.animPose),this.fixHands(this.animPose),s>0&&(mn.subVectors(this.animPose.handR,this.prevHand).multiplyScalar(1/s),this.handVel.lerp(mn,1-Math.exp(-s*40)),this.prevHand.copy(this.animPose.handR)),ke(this.animPose,this.pose);const v=(this.pose.pelvisYaw-this.gaitYaw)*.8;this.pose.footYawL+=v,this.pose.footYawR+=v;const E=o.kind==="free"||o.kind==="fear"||o.kind==="heal"?1:o.kind==="guard"||o.kind==="standoff"?.75:o.kind==="aim"?.6:0;this.travelK+=(E*It((u-.15)/.7)-this.travelK)*(1-Math.exp(-s*12));const y=1-this.travelK*Math.min(1,Math.abs(f)*1.3);this.pose.footL.z*=y,this.pose.footR.z*=y;const M=1-(.38-zo[this.family].wide)*this.travelK*Math.abs(f);this.pose.footL.x*=M,this.pose.footR.x*=M,lf.set(h,0,d);const w=this.feetMode(t,this.pose,l);return this.planter.update(this.pose,a,r+this.pose.bodyYaw,t.size,lf,s,w,this.stepParams(t,l,u,_,f),1),this.pose}prevKindIs(t){return this.prevKind===t}settle(t,e,n,s){return Ue(this.entry,t,It(e/Math.max(1,n)),s)}snapshot(t){return ke(this.animPose,t),t.bodyYaw=is(t.bodyYaw),t.bodyPitch=is(t.bodyPitch),t.bodyRoll=is(t.bodyRoll),t}onActionStart(t,e){const n=t.act;this.prevKind=this.kind,this.kind=n.kind,this.serial=t.serial,this.galeSeg=-1,this.loose=-1,this.lastDraw=0,this.stepPlanned=!1,this.snapshot(this.from);const s=this.prevKindIs("attack")?this.atkMove:null,a=s&&!s.projectile?yr(this.family,s):null;if(this.replMove=null,s&&a){const o=qs(s),l=t.replaced&&t.replaced.serial===this.atkSerial?t.replaced:null,c=Math.min(o.end,l?l.t:this.atkT+Math.max(0,e.tick-this.atkTick));ke(this.entry,this.replEntry),this.replEntryVel.copy(this.entryVel),this.attackPose(a,s,o,c,this.replEntry,this.from,this.replEntryVel),Object.assign(this.replAim,this.aim),this.applyAim(this.replAim,o,c,this.from),this.fixHands(this.from),this.from.bodyYaw=s.id==="r_s4"?is(this.from.bodyYaw):0,l&&(this.replMove=s,this.replT=c,this.replEndTick=this.atkTick+(l.t-this.atkT),this.replSerial=this.atkSerial)}ke(this.from,this.entry),this.entryVel.copy(this.handVel);const r=3.5;if(this.entryVel.length()>r&&this.entryVel.setLength(r),n.kind==="finished"&&(n.finisher==="issen"||n.finisher==="hajiki"||n.finisher==="standoff")&&ke(this.from,this.frozen),n.kind==="finished"&&(this.victimKind=n.finisher??"slash",this.victimPerf=n.targetId??-1,this.victimT=0,this.perfLatched=!1),n.kind==="dead"){ke(this.from,this.corpse),this.deadClock=0;const o=Math.hypot(t.kb.x,t.kb.z),l=this.hit&&this.hitAge<.5?this.hit:null;if(o>1){const c=Math.cos(t.yaw),h=Math.sin(t.yaw);this.fallX=(t.kb.x*c-t.kb.z*h)/o,this.fallZ=(t.kb.x*h+t.kb.z*c)/o}else this.fallX=l?l.px:0,this.fallZ=l?l.pz:1}this.animPose.bodyYaw=this.from.bodyYaw,this.blend=0,this.blendDur=TM(n.kind)}swingPose(t,e,n,s,a,r,o=!1,l=this.entryVel){const c=this.kp(t.windup),h=this.kp(t.strike),d=this.kp(t.follow),u=mM(e),m=u.arc?Bo:void 0;if(o)return ke(c,r);const g=of;if(n.release-n.windupEnd>=1){const p=Fe((n.release-n.windupEnd-2)/5);Ue(h,c,1.06+.1*p,g),g.torsoYaw=c.torsoYaw+(c.torsoYaw-h.torsoYaw)*(.08+.12*p),g.pelvis.z-=.09*p,g.pelvis.y=c.pelvis.y-.07*p,g.lean=c.lean-.1*p,g.headPitch+=.08*p}else ke(c,g);if(s<n.windupEnd){const p=s/n.windupEnd;zi(a,c,It(p*1.35),It(p*1.12),It(p),r,m);const v=p*(1-p)*(1-p)*(n.windupEnd/60);return r.handR.addScaledVector(l,v),r}if(s<n.release){const p=(s-n.windupEnd)/Math.max(.001,n.release-n.windupEnd);return Ue(c,g,It(p),r)}if(s<n.contact){const p=(s-n.release)/Math.max(.001,n.contact-n.release);return zi(g,h,It(p*1.5),Oo(p,u.pow*.6),Oo(p,u.pow),r,m)}if(s<n.followEnd){const p=(s-n.contact)/Math.max(.001,n.followEnd-n.contact);return this.blockedSerial===this.atkSerial&&!this.approachOn?this.rebound(h,d,s-n.contact,r):zi(h,d,It(p*1.2),un(p),un(p),r,m)}const _=(s-n.followEnd)/Math.max(.001,n.end-n.followEnd);if(this.blockedSerial===this.atkSerial&&!this.approachOn)return Ue(this.rebound(h,d,n.followEnd-n.contact,Cc),this.stance,It(_),r);const f=e.type==="thrust"?Fe(_):Fe((_-.2)/.8);return e.id.startsWith("ar_")?zi(d,this.stance,It(_*1.6),It(_*1.2),It(Fe((_-.15)/.85)),r,m):zi(d,this.stance,It(f*1.15),It(f),It(f),r,m)}blockedSerial=-1;onBlocked(t){t.act.kind==="attack"&&(this.blockedSerial=t.serial)}rebound(t,e,n,s){Ue(t,e,.12*un(n/4),s);const a=un(n/3);return s.handR.z-=.13*a,s.handR.y+=.1*a,s.bladeR.y+=.4*a,s.bladeR.normalize(),s.lean-=.1*a,s.pelvis.z-=.04*a,this.fixHands(s),s}attackPose(t,e,n,s,a,r,o=this.entryVel){if(this.swingPose(t,e,n,s,a,r,!1,o),e.id==="r_s4"&&(r.bodyYaw=It((s-Dc(e))/uf(e))*Math.PI*2),e.id==="du_leap"){const c=Fe((s-(e.startup-20))/21),h=4*c*(1-c);if(h>0){const d=It(c*5);r.pelvis.y+=(.9-r.pelvis.y)*d*(1-It((c-.8)/.2))+.62*h,r.handR.y+=.62*h+.35*d*(1-c),r.handL.y+=.62*h+.35*d*(1-c),r.footL.y=.62*h+.3*h,r.footR.y=.62*h+.36*h,r.footL.z+=.08*h,r.footR.z-=.22*h}}return r}get approach(){return this.approachOn?this.appr:null}actionPose(t,e,n,s){const a=t.act,r=this.family;ke(this.stance,s);const o=(l,c)=>Math.sin((t.age+n)*c+t.id)*l;switch(a.kind){case"attack":{const l=a.move,c=yr(r,l);if(!c)return s;if(r==="archer"&&l.projectile)return this.archerShot(n,l,s);const h=qs(l);if(this.attackPose(c,l,h,n,this.entry,s),this.contactAim(t,e,l,c,h,n,s),!this.stepPlanned&&!l.projectile&&!l.feint&&l.id!=="du_leap"&&l.id!=="r_s4"&&((a.lunge??0)>.3||t.isPlayer)){const d=Math.min(h.contact-1,l.heavy||l.finale?12:9);n>=h.contact-d&&(this.stepPlanned=!0,this.planter.planStep(0,(h.contact-n)/60,t.isPlayer?.08:.13,this.kp(c.strike).footL))}return s}case"charge":{const l=Ja[t.act.button==="thrust"?"r_ht":"r_hs"];ke(this.kp(l.windup),s);const c=Math.min(1,n/W.chargeMax);return s.pelvis.y-=c*.05,s.handR.x+=o(.008*c,2.1),s.handR.y+=o(.008*c,2.7),s}case"guard":case"blockstun":{if(r==="ranger"?ke(this.kp(xe.guardRanger),s):(r==="katana"||r==="nodachi")&&a.value===1?ke(this.kp(xe.parryKatana),s):(r==="katana"||r==="nodachi")&&ke(this.kp(xe.guardKatana),s),a.kind==="blockstun"){const l=Math.sin(Fe(n/3.5)*Math.PI*.5)*(1-It((n-3)/8));s.handL.z-=.2*l,s.handL.y-=.05*l,s.handR.z-=.08*l,s.pelvis.z-=.15*l,s.pelvis.y-=.07*l,s.lean-=.22*l,s.torsoYaw-=.15*l,s.headPitch+=.12*l,this.fixHands(s)}return s}case"deflect":{const l=un(n/2.5),c=It((n-8)/8);return this.settle(this.kp(xe.guardRanger),n,6,Cn),this.stepPlanned||(this.stepPlanned=!0,this.planter.planStep(0,.07,.05,this.kp(xe.deflectUp).footL)),Ue(Cn,this.kp(xe.deflectUp),l*(1-c),s)}case"flow":case"flowStep":{const l=a.kind==="flow"?un(n/6):It(n/6);return this.settle(this.stance,n,6,Cn),Ue(Cn,this.kp((a.side??1)>0?xe.flowR:xe.flowL),l,s)}case"dodge":{const l=a.value===1,c=a.dir??{x:0,z:-1},h=Math.cos(t.yaw),d=Math.sin(t.yaw),u=c.x*h-c.z*d,m=c.x*d+c.z*h,g=Fe(n/a.dur);if(this.settle(this.stance,n,4,s),l){const E=It(g/.16)*(1-It((g-.6)/.2)),y=It((g-.5)/.15)*(1-It((g-.76)/.24));s.pelvis.y+=(.62-s.pelvis.y)*y,s.lean+=.35*y;const M=s.pelvis.y+(.4-s.pelvis.y)*E;s.pelvis.y=M,s.lean+=(1.4-s.lean)*E,s.torsoYaw*=1-E,s.headPitch+=.7*E,s.handR.lerp(mn.set(-.2,M+.2,.3),E),s.handL.lerp(mn.set(.16,M+.26,.36),E),On(s.bladeR,mn.set(-.25,-.35,-1).normalize(),E,s.bladeR),s.footR.lerp(mn.set(-.11,M-.26,.2),E),s.footL.lerp(mn.set(.11,M-.2,.26),E);const w=It((g-.04)/.68)*Math.PI*2;Math.abs(m)>=Math.abs(u)?s.bodyPitch=w*Math.sign(m||1):s.bodyRoll=-w*Math.sign(u);const x=Math.abs(m)<Math.abs(u)?Math.cos(s.lean)*Math.cos(w):Math.cos(s.lean+w*Math.sign(m||1)),A=.2-(s.pelvis.y+.66*x);if(A>0){const L=A*E;s.pelvis.y+=L,s.handR.y+=L,s.handL.y+=L,s.footR.y+=L,s.footL.y+=L}return s}const _=Math.sin(Fe(g/.62)*Math.PI),f=Math.sin(Fe((g-.55)/.45)*Math.PI);s.pelvis.y+=.045*Math.sin(Fe((g-.06)/.44)*Math.PI)-.075*f,s.lean+=m*.36*_-m*.16*f+.08*f,s.roll+=-u*.34*_+u*.14*f,s.headPitch-=m*.16*_,s.torsoYaw+=u*.2*_;const p=.14*_-.08*f;s.handR.x-=u*p,s.handR.z-=m*p,s.handL.x-=u*p,s.handL.z-=m*p;const v=.24*_+.08*f;return s.footL.z+=m*v*(m>0?1:.8),s.footR.z-=m*v,u>0?s.footL.x+=u*v*.7:s.footR.x+=u*v*.7,this.fixHands(s),s}case"hitstun":case"stagger":return this.hitPose(t,n,s);case"recoil":case"guardbreak":{const l=Math.sin(Math.min(1,n/7)*Math.PI*.5)*(1-It((n-a.dur*.55)/(a.dur*.45)));return this.settle(this.stance,n,a.dur*.6,Cn),Ue(Cn,this.kp(a.kind==="recoil"?xe.recoil:xe.guardbreak),l,s)}case"broken":{const l=It(n/12)*(1-It((n-a.dur+14)/14));return this.settle(this.stance,n,12,Cn),Ue(Cn,this.kp(xe.broken),l,s),s.pelvis.x+=o(.02,.09)*l,s.lean+=o(.04,.07)*l,s}case"overextended":{const l=un(n/10)*(1-It((n-a.dur+16)/16));return this.settle(this.stance,n,10,Cn),Ue(Cn,this.kp(xe.overextended),l,s)}case"fear":return ke(this.kp(xe.fear),s),s.handR.x+=o(.02,1.3),s.pelvis.x+=o(.01,1.7),s;case"evade":{const l=a.side??1,c=Math.sin(Math.min(1,n/a.dur)*Math.PI);return this.settle(this.stance,n,a.dur*.5,s),s.roll=-l*.35*c,s.pelvis.y-=.12*c,s.lean-=.1*c,s}case"aim":case"quickshot":return this.aimPose(t,e,n,s);case"heal":{const l=It(n/10)*(1-It((n-a.dur+8)/8));return Ue(this.stance,this.kp(xe.heal),l,s)}case"standoff":return this.standoffPose(t,n,s);case"issen":return this.issenPose(n,a.dur,s);case"finisher":return this.finisherPose(t,e,n,s);case"gale":{const l=Ph(n);return this.swingPose(Ja.r_gale,hf,qs(hf),l,this.entry,s)}case"finished":return this.victimT=n,this.victimPose(t,e,n,this.victimKind,this.victimPerf,s);case"dead":return this.deadPose(t,e,s);default:return s}}hitPose(t,e,n){const s=t.act,a=s.kind==="stagger",r=Math.sin(t.id*91.7+t.serial*3.1);Ue(this.entry,this.stance,It(e/(s.dur*(.7+r*.12))),n);const o=this.hit&&this.hitSerial===t.serial?this.hit:SM,c=Math.sin(Math.min(1,e/(a?6:4))*Math.PI*.5)*(1-It((e-s.dur*.45)/(s.dur*.55))),h=(a?1.35:1)*o.amp*(o.heavy&&!a?1.15:1),d=Math.sin(Fe((e-s.dur*.6)/(s.dur*.4))*Math.PI);n.lean+=o.pz*(.46*c-.1*d)*h,n.roll+=-o.px*(.36*c-.08*d)*h,n.roll+=r*.13*c,n.torsoYaw+=r*.2*c,n.headYaw-=r*.16*c,n.pelvis.x+=o.px*.12*h*c,n.pelvis.z+=o.pz*.12*h*c,n.pelvis.y-=(a?.15:.08)*c;const u=o.px>.5?n.footL:n.footR;u.x+=o.px*(a?.3:.18)*c,u.z+=o.pz*(a?.46:.22)*c,o.type==="thrust"?(n.lean+=.42*h*c,n.headPitch+=.35*c,n.handR.lerp(bM,.55*c),n.handL.lerp(wM,.5*c)):o.type==="blunt"?(n.headPitch-=.45*c,n.lean+=o.pz*.15*c,n.handR.lerp(Lc,.4*c),n.handL.lerp(kc,.4*c)):(n.torsoYaw+=o.lat*.75*h*c,n.headYaw+=o.lat*.55*c,n.headPitch-=.38*c*(1+o.vert*.4),o.vert<0&&(n.lean+=.62*c*h*Math.max(.3,-o.pz),n.pelvis.y-=.07*c,n.headPitch+=.6*c,n.roll+=(o.lat||1)*.12*c),n.handR.lerp(Lc,(o.lat>0?.35:.65)*c),n.handL.lerp(kc,(o.lat>0?.65:.35)*c)),On(n.bladeR,mn.set((o.lat||-.6)*.7,.3,.6).normalize(),.6*c,n.bladeR),n.handR.y-=.12*c,a&&(n.grip=1-It(c*1.6));const m=o.pz<0?-1:1;return n.lean*m>.42&&m<0&&(n.lean=-.42),n.pelvis.y=Math.max(n.pelvis.y,.72),this.fixHands(n),n}flinch(t,e){const n=this.hit;if(!n||this.hitAge>.4)return;const s=t.act.kind;if(s==="hitstun"||s==="stagger"||s==="dead"||s==="finished")return;const a=Math.sin(Math.min(1,this.hitAge/.05)*Math.PI*.5)*Math.exp(-this.hitAge/.12)*(n.heavy?1:.72)*n.amp;e.lean+=n.pz*.25*a,e.roll-=n.px*.2*a,e.torsoYaw+=n.lat*.4*a,e.headPitch-=.3*a,e.pelvis.x+=n.px*.03*a,e.pelvis.z+=n.pz*.03*a}downPose(t,e,n){const s=Math.hypot(t,e)||1;ke(this.kp(xe.down),n),n.bodyPitch=1.45*(e/s),n.bodyRoll=-1.45*(t/s);const a=n.pelvis.y;return n.footR.set(-.19,a-.92,-.02),n.footL.set(.15,a-.83,.06),n.grip=0,n.handR.set(-.6,a+.42,e/s*.16),n.handL.set(.52,a+.62,e/s*.2),n.bladeR.set(-.75,.6,e/s*.12).normalize(),n}collapse(t,e,n,s,a,r,o){if(a<r){const h=a/r;return zi(t,e,un(h*1.2),un(h),It(h),o)}const l=this.downPose(n,s,vM),c=pM((a-r)/(1-r));return Ue(e,l,c,o)}victimPose(t,e,n,s,a,r){const o=t.hp>0,l=s==="issen"||s==="hajiki"||s==="standoff"?Li.victimFreeze:fs[s==="thrust"||s==="flow"?s:"slash"].contact;if(!this.perfLatched){const p=e.get(a);if(p){const v=p.pos.x-t.pos.x,E=p.pos.z-t.pos.z,y=Math.hypot(v,E)||1,M=Math.cos(t.yaw),w=Math.sin(t.yaw);this.perfX=(v*M-E*w)/y,this.perfZ=(v*w+E*M)/y}n>=l&&(this.perfLatched=!0)}const c=this.perfX,h=this.perfZ;if(s==="issen"||s==="hajiki"||s==="standoff"){const p=Li;if(n<p.victimFreeze)return ke(this.frozen,r);const v=(n-p.victimFreeze)/(p.victimDown-p.victimFreeze);if(o){const E=Math.sin(Fe(v*1.5)*Math.PI);return Ue(this.frozen,this.stance,It(v),r),r.lean-=.3*E,r.headPitch-=.3*E,r}return this.collapse(this.frozen,this.kp(xe.issenKneel),0,1,Fe(v),.45,r)}const d=fs[s==="thrust"||s==="flow"?s:"slash"];if(n<d.contact)return Ue(this.entry,this.kp(s==="flow"?xe.overextended:xe.stunned),It(n/8),r);const u=this.kp(s==="flow"?xe.overextended:xe.stunned);if(s==="thrust"){const p=this.kp(xe.impaled);if(n<d.pull){Ue(u,p,un((n-d.contact)/4),r),r.handR.y+=Math.sin(n*1.7)*.01,r.headPitch+=Math.sin(n*1.3)*.03;const y=n-d.contact,M=Math.sin(Fe(y/9)*Math.PI),w=It((y-5)/14);return r.lean-=.42*M,r.headPitch-=.65*M,r.pelvis.z-=.05*M,r.pelvis.y-=.07*w,r.handR.lerp(mn.set(-.12,1.12,.27),w),r.handL.lerp(mn.set(.12,1.14,.27),w),r}const v=this.kp(xe.pulledOff),E=(n-d.pull)/(d.victimDown-d.pull);return E<.25?(Ue(p,v,It(E/.25),r),r.pelvis.z-=.2*It(E/.25),r):o?Ue(v,this.stance,It((E-.25)/.75),r):(ke(v,Cn),Cn.pelvis.z-=.2,this.collapse(Cn,this.kp(xe.thrustKneel),-c,-h,Fe((E-.25)/.75),.35,r))}if(s==="flow"){const p=this.kp(xe.arched);if(n<d.victimFall)return Ue(u,p,un((n-d.contact)/Math.max(1,d.victimFall-d.contact)),r);const v=(n-d.victimFall)/(d.victimDown-d.victimFall);return o?Ue(p,this.stance,It(v),r):this.collapse(p,this.kp(xe.kneel),-c,-h,Fe(v),.4,r)}const m=this.kp(xe.slashHit);if(n<d.victimFall)return Ue(u,m,un((n-d.contact)/5),r);const g=(n-d.victimFall)/(d.victimDown-d.victimFall);if(o)return Ue(m,this.stance,It(g),r);const _=-.85-c*.5,f=-h*.5;return this.collapse(m,this.kp(xe.slashKneel),_,f,Fe(g),.4,r)}deadPose(t,e,n){if(this.deadClock+=this.dtSim,this.prevKind==="finished")return this.victimPose(t,e,this.victimT+this.deadClock*60,this.victimKind,this.victimPerf,n);const s=this.deadClock*60,a=this.fallX,r=this.fallZ,o=ke(this.corpse,of);if(o.lean=Math.max(-.34,Math.min(.5,o.lean+.5*r)),o.roll-=.4*a,o.torsoYaw+=.45*(this.fallX>=0?1:-1),o.headPitch+=-.4,o.pelvis.y=Math.min(o.pelvis.y,.84),o.pelvis.x+=.14*a,o.pelvis.z+=.14*r,(a>.5?o.footL:o.footR).x+=.32*a,(a>.5?o.footL:o.footR).z+=.36*r,o.handR.lerp(Lc,.8),o.handL.lerp(kc,.8),o.grip=0,o.handL.set(.42,1.04,.12),o.handR.y-=.22,o.bladeR.lerp(mn.set(-.35,-.75,.4),.85).normalize(),s<Pc){const h=un(s/Pc);return zi(this.corpse,o,h,h,un(s/4),n),this.fixHands(n),n}const l=Fe((s-Pc)/xM),c=ke(this.kp(xe.kneel),Cn);return c.grip=0,c.handR.set(-.34,.5,.16),c.handL.set(.36,.52,.12),c.bladeR.set(-.3,-.8,.5).normalize(),c.lean=.45*r,c.roll=-.3*a,ke(o,Cc),this.collapse(Cc,c,a,r,l,.42,n)}archerShot(t,e,n){const s=It((t-6)/(e.startup-10)),a=t>=e.startup-1;if(Ue(this.entry,this.kp(xe.archerDraw),It(t/12),n),mn.copy(_M).lerp(yM,a?1:s),n.handR.lerpVectors(this.entry.handR,mn,It(t/12)),n.bladeR.set(0,1,0),n.bowDraw=a?0:s,a){const r=t-(e.startup-1),o=un(r/5),l=It((r-13)/16);n.handR.lerp(mn.set(-.42,1.5,-.28),.25+.75*o),n.handL.z+=.05*o*(1-It((r-4)/8)),n.handL.y+=.025*Math.sin(Fe(r/9)*Math.PI),n.torsoYaw+=.14*o,n.headYaw-=.1*o,n.lean-=.05*o,l>0&&(ke(n,Cn),Ue(Cn,this.stance,l,n),n.bowDraw=0)}return n}aimPose(t,e,n,s){const a=e.ps,r=t.act.kind==="quickshot",o=Math.asin(Math.max(-.8,Math.min(.8,e.input.aimDir.y)));let l;r?l=n<5?un(n/5):0:l=Gr(a.draw,a.arrowType,e.settings.windowScale).amount;const c=r?It(n/3)*(1-It((n-14)/6)):1,h=1.45+o*.35,d=Cn;if(ke(this.stance,d),d.handR.set(.05,h,.45),d.bladeR.set(0,1,0),d.handL.set(.1,h,.54-Math.abs(o)*.1),d.bladeL.set(.22,1,-o*.8).normalize(),d.edgeL.set(0,o*.9,1).normalize(),d.torsoYaw=.55,d.pelvisYaw=.35,d.headYaw=-.85,d.headPitch=-o*.8,d.pelvis.y=.9,d.footL.z=.14+.18,d.footR.z=-.12-.18*.6,d.bowInHand=1,ka.set(-.1,1.56+o*.2,.02),d.handR.lerp(ka,l),l>.3?(this.loose=-1,this.lastDraw=l):this.lastDraw>.3&&l<.05&&(this.loose=0,this.lastDraw=0),this.loose>=0){this.loose+=this.dtSim*60;const m=un(this.loose/4),g=It((this.loose-12)/11);mn.set(ka.x-.12,ka.y+.01,ka.z-.15),ss.copy(ka).lerp(mn,m),d.handR.lerp(ss,1-g),d.handL.z+=.03*m*(1-g),this.loose>24&&(this.loose=-1)}const u=Math.sin(this.lifeT*2.1)*.006;if(d.handR.y+=u,d.handL.y+=u,d.bowDraw=l,!r){const m=Gr(a.draw,a.arrowType,e.settings.windowScale),g=Math.min(1,m.fatigue)*.012;d.handL.x+=Math.sin(t.age*1.9)*g,d.handL.y+=Math.sin(t.age*2.3+1)*g}return Ue(this.stance,d,c,s),s.bowInHand=c>.3?1:0,s}standoffPose(t,e,n){if(t.isPlayer)return ke(this.kp(xe.standoffPlayer),n);const s=t.act.value??0;if(s===2){const a=Math.sin(Math.min(1,e/22)*Math.PI);return Ue(this.stance,this.kp(xe.standoffFeint),a,n)}if(s===1){const a=t.act.travel??18,r=this.kp(xe.standoffCharge);return e<a-4?ke(r,n):Ue(r,this.kp(ls.overhead.strike),un((e-a+4)/5),n)}return n}issenPose(t,e,n){const s=Li,a=this.kp(xe.issenStrike),r=this.kp(xe.issenZanshin);return t<=s.contact?ke(a,n):t<s.trail[1]?zi(a,r,It((t-s.contact)/3),un((t-s.contact)/4),un((t-s.contact)/(s.trail[1]-s.contact)),n,Bo):t<e-10?ke(r,n):Ue(r,this.stance,It((t-e+10)/10),n)}finTrack(t){let e=this.finKeys.get(t);return e||(e=gM(t).map(n=>[n.t,this.kp(n.key),n.ease??"smooth"]),this.finKeys.set(t,e)),e}finisherPose(t,e,n,s){const a=t.act.finisher??"slash",r=fs[a],o=this.finTrack(a);let l=this.entry,c=0,h=!1;for(let d=0;d<o.length;d++){const[u,m,g]=o[d];if(n<=u){const _=(n-c)/Math.max(.001,u-c),f=g==="in"?Oo(_,2.2):g==="out"?un(_):It(_);g==="in"?zi(l,m,It(_*1.5),Oo(_,1.3),f,s,a==="thrust"?void 0:Bo):g==="out"?zi(l,m,It(_*1.2),f,f,s,a==="thrust"?void 0:Bo):Ue(l,m,f,s),h=!0;break}l=m,c=u}return h||ke(o[o.length-1][1],s),this.finisherContact(t,e,a,r,n,s),!this.stepPlanned&&n>=r.release-2&&(this.stepPlanned=!0,this.planter.planStep(0,Math.max(.05,(r.contact-n)/60),.06)),s}contactAim(t,e,n,s,a,r,o){const l=this.aim;if(r>=a.contact-.001&&this.aimSerial===t.serial)return this.applyAim(l,a,r,o);if(l.on=!1,r>=a.contact-.001&&(this.aimSerial=t.serial),n.type==="blunt"||n.feint||n.id==="r_s4"||n.id==="du_leap")return;const c=e.get(t.act.targetId);if(!c||!c.alive&&!c.is("finished"))return;const h=Math.cos(t.yaw),d=Math.sin(t.yaw),u=1-e.alpha,m=c.pos.x-(c.pos.x-c.prevPos.x)*u-t.pos.x+(t.pos.x-t.prevPos.x)*u,g=c.pos.z-(c.pos.z-c.prevPos.z)*u-t.pos.z+(t.pos.z-t.prevPos.z)*u,_=(m*d+g*h)/t.size;if(_<.5)return;const f=(m*h-g*d)/t.size,p=this.kp(s.strike),v=MM[this.family],E=n.type==="thrust"?_+.02-v:_-.13-v*.68;l.dz=Math.max(-.16,Math.min(.24,E-p.handR.z)),ss.copy(p.handR),ss.z+=l.dz,l.shift=Math.min(.16,ff(p,ss)),l.x=n.type==="thrust"?Math.max(-.12,Math.min(.12,f*.6)):0,l.on=!0,this.applyAim(l,a,r,o)}aimSerial=-1;aim={on:!1,dz:0,shift:0,x:0};replAim={on:!1,dz:0,shift:0,x:0};applyAim(t,e,n,s){if(!t.on)return;const a=n<e.release?0:n<e.contact?It((n-e.release)/(e.contact-e.release)):1-It((n-e.contact-1)/Math.max(3,e.followEnd-e.contact));a<=0||(s.handR.z+=t.dz*a,s.handL.z+=(this.family==="dual"?t.dz:t.shift)*a,s.handR.x+=t.x*a,s.pelvis.z+=t.shift*a,s.lean+=t.shift*.4*a,this.fixHands(s))}finisherContact(t,e,n,s,a,r){const o=e.get(t.act.targetId);if(!o)return;const l=s.release-3,c=a<l?0:a<s.contact?It((a-l)/(s.contact-l)):a<s.holdEnd?1:1-It((a-s.holdEnd)/Math.max(1,s.pull-s.holdEnd));if(c<=0)return;const h=Math.cos(t.yaw),d=Math.sin(t.yaw),u=o.pos.x-t.pos.x,m=o.pos.z-t.pos.z,g=(u*d+m*h)/t.size,_=(u*h-m*d)/t.size,f=o.size/t.size,p=this.finTrack(n);let v=p[0][1];for(const[T,x]of p)T===s.contact&&(v=x);const E=Math.max(1,Math.min(1.45,1.2*f));let y,M;n==="thrust"?(y=_*.9-.02,M=g+.05-.68):(y=v.handR.x+_*.5,M=g-.14*f-.33),mn.set(y-v.handR.x,E-v.handR.y,M-v.handR.z),ss.copy(v.handR).add(mn);const w=ff(v,ss);r.handR.addScaledVector(mn,c),r.pelvis.z+=w*c,r.footL.z+=w*1.1*c,r.lean+=w*.3*c,n==="thrust"&&(ss.set(_-r.handR.x,E+.02-r.handR.y,g-r.handR.z).normalize(),On(r.bladeR,ss,c,r.bladeR))}locomotion(t,e,n,s,a,r){const o=t.act.kind,l=o==="free"||o==="guard"||o==="aim"||o==="fear"||o==="standoff"&&!t.isPlayer&&(t.act.value??0)!==2||o==="heal",c=l&&s>=.15,h=1-Math.exp(-this.dtSim*10);this.aimSink+=((c&&o==="aim"?.06*Math.min(1,s/2):0)-this.aimSink)*h,this.bobK+=((o==="aim"?0:1)-this.bobK)*h,n.pelvis.y-=this.aimSink;const d=Math.cos(t.yaw),u=Math.sin(t.yaw),m=(t.pos.x-t.prevPos.x)*60,g=(t.pos.z-t.prevPos.z)*60,_=1-Math.exp(-this.dtSim*7);this.lagX+=(m-this.lagX)*_,this.lagZ+=(g-this.lagZ)*_,this.lifeK+=((l?1:0)-this.lifeK)*(1-Math.exp(-this.dtSim*8));let f=0;if(l&&o!=="aim"){const I=Math.max(-5,Math.min(5,m-this.lagX)),N=Math.max(-5,Math.min(5,g-this.lagZ)),F=I*d-N*u,K=I*u+N*d;n.lean+=K*.055*this.lifeK,n.roll-=F*.045*this.lifeK,f-=Math.min(.05,Math.hypot(I,N)*.012)}let p=0;if(l&&o!=="aim"){let I=9;for(const N of e.fighters){if(N.team===t.team||!N.alive)continue;const F=N.pos.x-t.pos.x,K=N.pos.z-t.pos.z,V=Math.hypot(F,K);if(V>=I||V<.3)continue;const Q=is(Math.atan2(F,K)-t.yaw);Math.abs(Q)>1.9||(I=V,p=Q)}p=Math.max(-.75,Math.min(.75,p-(n.pelvisYaw+n.torsoYaw)*.6))}this.lookYaw+=(p-this.lookYaw)*(1-Math.exp(-this.dtSim*7)),n.headYaw+=this.lookYaw*(o==="aim"?0:.8),this.lifeT+=this.dtSim;const v=(l?1-Fe(s/2):0)*this.lifeK*(o==="aim"?.25:1);if(v>.01){const I=t.hp<t.maxHp*.35?1.7:1,N=this.lifeT*(2.3*(I>1?1.5:1))+t.id*1.7,F=Math.sin(N)*I*v,K=(Math.sin(this.lifeT*.95+t.id*2.3)*.35+Math.tanh(3*Math.sin(this.lifeT*.8+t.id*1.3))*.65)*v;if(n.torsoYaw+=Math.sin(this.lifeT*.62+t.id)*.035*v,n.pelvis.y+=F*.011,n.pelvis.x+=K*.034,n.roll+=K*.026,n.lean+=F*-.018,n.headPitch+=F*.02,o!=="aim"){const V=Math.sin(N-.7)*I*v;n.handR.y+=V*.016,n.handL.y+=V*.014,n.handR.x+=K*.012,n.bladeR.x+=K*.05,n.bladeR.y+=V*.045,n.bladeR.normalize(),this.fixHands(n)}}const E=zo[this.family];c&&(f+=(.055-.025*Fe((s-2.5)/2.6)*Fe(r*1.3)+E.sink)*Math.min(1,s/1.6)*this.bobK),this.riseY+=(f-this.riseY)*(1-Math.exp(-this.dtSim*9)),l&&(n.pelvis.y+=this.riseY),this.gaitYaw=0;const y=zo[this.family],M=c?Fe((s-2.5)/2.6)*Fe(r*1.3):0,w=c?Math.min(1,s/1.6):0,T=1-Math.exp(-this.dtSim*7);if(this.strollK+=((o==="free"?w*(1-M):0)-this.strollK)*T,this.runArmK+=((o==="free"?M:0)-this.runArmK)*T,this.family==="ranger"&&o==="free"&&this.carrySword(n),o==="free"){const I=1-Math.min(1,this.strollK+this.runArmK)*(this.family==="ranger"||this.family==="archer"||this.family==="dual"?.95:.6),N=n.pelvisYaw+n.torsoYaw;n.torsoYaw*=I,n.pelvisYaw*=I,n.headYaw+=N-(n.pelvisYaw+n.torsoYaw)}if(!c)return;const x=this.planter.gait,A=this.planter.split;if(n.pelvis.y+=this.planter.bob*(.016+.017*M)*y.bob*w*this.bobK,n.pelvis.x-=x*.022*y.sway*w*this.bobK,n.lean+=(r>0?M*.12:-.04)*Math.abs(r)+y.lean*w,n.roll+=-a*M*.1,o!=="free"){n.torsoYaw+=x*.06*w;return}const L=this.family==="katana"||this.family==="nodachi"||this.family==="yari",U=A*(.12*w+.1*M);this.gaitYaw=-U,n.pelvisYaw-=U,n.torsoYaw+=U*(1.75+.35*M),n.headYaw-=U*(.75+.35*M),n.roll+=Math.sin(n.lean)*U*(.75+.35*M)-x*.014*y.sway*w;const z=(.17*w+.08*M)*(L?.34:1),P=A*A;n.handR.z+=A*z,n.handL.z-=A*z*1.2;const R=L?0:.035*w*P;n.handR.y+=R+A*.1*M*(L?.3:1)+this.planter.bob*(L?.028:.012),n.handL.y+=R-A*.1*M*(L?.3:1)+this.planter.bob*.012,n.bladeR.y+=A*(L?.07*w:.14*M),n.bladeR.normalize(),this.fixHands(n)}carrySword(t){const e=this.strollK*.9;if(e>.001){const s=this.kp(xe.walkRanger);t.handR.lerp(s.handR,e),t.handL.lerp(s.handL,e),On(t.bladeR,s.bladeR,e,t.bladeR)}const n=this.runArmK;if(n>.001){const s=this.kp(xe.runRanger);t.handR.lerp(s.handR,n),t.handL.lerp(s.handL,n*.9),n<.5?On(t.bladeR,cf,n*2,t.bladeR):On(mn.copy(cf),s.bladeR,n*2-1,t.bladeR)}}drawYaw(t,e,n=!1){Number.isNaN(this.drawnYaw)&&(this.drawnYaw=t);const s=is(t-this.drawnYaw),a=(n?60:25)*e;return this.drawnYaw=Math.abs(s)<=a?t:is(this.drawnYaw+Math.sign(s)*a),this.drawnYaw}drawnYaw=NaN;feetMode(t,e,n){if(Math.abs(is(e.bodyPitch))>.3||Math.abs(is(e.bodyRoll))>.3||e.pelvis.y>this.stance.pelvis.y+.08)return"air";const s=t.act;return s.kind==="attack"&&s.move?.id==="r_s4"&&n>=Dc(s.move)-1&&n<=Dc(s.move)+uf(s.move)?"pivot":s.kind==="issen"&&n>0&&n<=Li.travel+2||s.kind==="gale"&&Ph(n)<di.contact+2?"air":"ground"}stepParams(t,e,n,s,a){const r=t.act,o=this.params;switch(o.stride=0,o.roll=0,r.kind){case"attack":{const l=r.move?qs(r.move):null,c=l?e<l.release:!1;return o.threshold=c?.24:.15,o.swingDur=.12,o.lift=.05,o.allowBoth=!1,o.lead=0,o.weight=.75,o}case"finisher":case"issen":case"gale":return o.threshold=.18,o.swingDur=.11,o.lift=.06,o.allowBoth=!1,o.lead=0,o.weight=.8,o;case"dodge":case"flowStep":case"flow":case"evade":return o.threshold=r.kind==="dodge"?.26:.1,o.swingDur=r.kind==="dodge"?.15:.1,o.lift=r.kind==="dodge"?.05:.07,o.allowBoth=r.kind!=="dodge"||r.value===1,o.lead=s>.35?0:s<-.35?1:a>=0?0:1,o.weight=.65,o;case"hitstun":case"stagger":case"recoil":case"guardbreak":case"blockstun":case"overextended":{const l=this.hit;return o.threshold=.14,o.swingDur=.13,o.lift=.05,o.allowBoth=!0,o.lead=l&&l.px>.3?0:(l&&l.px<-.3,1),o.weight=.4,o}case"finished":case"dead":return o.threshold=.22,o.swingDur=.16,o.lift=.04,o.allowBoth=!0,o.lead=1,o.weight=.3,o;default:{o.threshold=Math.min(.42,.14+n*.05),o.swingDur=n<.2?.2:Math.max(.14,Math.min(.3,.3-n*.03));const l=zo[this.family],c=It((n-1.6)/2.8)*Fe(a*1.4);o.lift=(.07+.22*c)*l.lift,o.crossMin=Math.abs(a)>.8?.02:.07,o.allowBoth=!1,o.lead=s>.5?0:s<-.5||a<-.2?1:0,o.weight=Math.min(1,.3+n*.08);const h=r.kind==="guard"||r.kind==="aim"?.8:1,d=1.12*Math.pow(Math.max(.3,n),.42),u=d+(Math.max(d,.5*n+.4)-d)*c;o.stride=u*l.stride*(1-.34*Math.min(1,Math.abs(s)))*(a<-.3?.8:1)*h;const m=Fe(a*1.4),g=.6+(.27-.03*c)*m;return m<.5&&(o.stride=Math.min(o.stride,1.2)),o.swing=Math.min(.74,Math.max(l.swing+(.66-l.swing)*c,1-g/o.stride)),o.landAhead=.5-.1*m,o.roll=r.kind==="guard"||r.kind==="aim"?.45:1,o}}}params={threshold:.2,swingDur:.2,lift:.05,allowBoth:!1,lead:0,weight:.4,stride:0,swing:.4,roll:0,crossMin:.02,landAhead:.4};travelK=0;strollK=0;runArmK=0;loose=-1;lastDraw=0;riseY=0;lookYaw=0;gaitYaw=0}function ff(i,t){const e=i.pelvisYaw+i.torsoYaw,n=Math.cos(e),s=Math.sin(e),a=-.19,r=.435*Math.sin(i.lean),o=i.pelvis.x+a*n+r*s,l=i.pelvis.z-a*s+r*n,c=i.pelvis.y+.435*Math.cos(i.lean),h=.56,d=t.y-c;if(Math.abs(d)>=h)return 0;const u=Math.sqrt(h*h-d*d),m=t.x-o,g=t.z-l,_=Math.sqrt(Math.max(0,u*u-m*m));return Math.max(0,Math.min(.2,g-_))}function TM(i){switch(i){case"attack":case"finisher":case"issen":case"gale":case"hitstun":case"stagger":case"dead":return 0;case"deflect":case"flow":case"flowStep":case"recoil":case"guardbreak":case"broken":case"overextended":case"evade":return 0;case"blockstun":return .05;case"finished":return 0;case"free":return .14;default:return .1}}function AM(i,t,e,n){const s=i.act;let a=il(i,t),r=null,o=i.serial,l=i.isPlayer?16773328:13619151,c=i.isPlayer?1:.6;const h=e.approach,d=s.kind==="attack"?s.move:h?h.move:null;if(h&&(a=h.t,o=h.serial),d&&!d.feint&&!d.projectile&&d.type!=="blunt"){const u=d;r=qs(u).trail,i.isPlayer&&(l=u.type==="thrust"?12578559:u.heavy?16765562:16773328),u.unblockable==="red"?(l=16730672,c=1.2):u.unblockable==="blue"&&(l=9227007,c=1.1)}else if(!h){if(s.kind==="finisher"){const u=s.finisher;(u==="slash"||u==="thrust"||u==="flow")&&(r=fs[u].trail),l=16770752,c=1.4}else if(s.kind==="issen")r=Li.trail,l=16777215,c=2;else if(s.kind==="gale")o=i.serial*64+Math.floor((s.t-1)/di.seg),a=Ph(a),r=di.trail,l=11071743,c=1.6;else if(s.kind==="standoff"&&!i.isPlayer&&s.value===1){const u=s.travel??18;r=[u-3,u+6]}}return n.active=!!r&&a>=r[0]&&a<r[1],n.key=o,n.color=l,n.intensity=c,n.maxSpeed=!h&&(s.kind==="issen"||s.kind==="gale")?1/0:45,n}const RM=(i,t,e=new C)=>e.set(Math.sin(i)*Math.cos(t),-Math.sin(t),Math.cos(i)*Math.cos(t)),CM=(i,t=new C)=>t.set(-Math.cos(i),0,Math.sin(i)),pf=new C,mf=new C,PM=new C,LM=new C,kM=new C,DM=new C,Tn=new C,IM=new C(0,1,0),UM=new C,NM=new C,FM=new C,Ho=.29,zM=.55,gf=.8,Ic=2.2,OM=1.45,BM=1.15,jn=(i,t)=>1-Math.exp(-i*t);class HM{camera;yaw=0;pitch=Ho;dist=4.7;wasAiming=!1;aimLevel=0;viewYaw=0;lastYaw=0;following=!1;aimGrace=0;target=new C(0,1.4,0);pos=new C(0,3,-5);look=new C;aimBlend=0;cine=null;cineBlend=0;cinePos=new C;cineLook=new C;focus=new C;focusW=0;cineFov=44;trauma=0;time=0;sinceManual=99;fovKick=0;sensitivity=.0024;constructor(t){this.camera=new yi(58,t,.05,900)}get aiming(){return this.aimBlend>.5}get inCinematic(){return this.cine!==null}get style(){return this.cine?this.cine.style:null}look2(t,e){t===0&&e===0||(this.yaw-=t*this.sensitivity,this.pitch=Math.max(-.55,Math.min(1.1,this.pitch+e*this.sensitivity)),this.sinceManual=0,e!==0&&(this.aimLevel=0))}shake(t){this.trauma=Math.min(1,this.trauma+t)}cinematic(t,e,n,s,a=s){if(t=t.clone().setY(0),e=e.clone().setY(0),this.cine&&this.cine.style===n&&n==="standoff"){const d=this.cine;if(d.a.copy(t),d.b.copy(e),d.t=Math.min(d.t,.5),d.dur=Math.max(d.dur,1),d.maxDur=Math.max(d.maxDur,1),Tn.subVectors(e,t).setY(0),Tn.lengthSq()>1e-4&&(Tn.normalize(),Math.abs(Tn.dot(d.axis))<Math.cos(.35))){d.axis.copy(Tn);const u=pf.copy(t).add(e).multiplyScalar(.5);d.perp.set(-Tn.z,0,Tn.x),mf.copy(this.cinePos).sub(u).setY(0).dot(d.perp)<0&&d.perp.multiplyScalar(-1)}return}const r=t.clone().add(e).multiplyScalar(.5),o=e.clone().sub(t).setY(0);o.lengthSq()<1e-6&&o.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),o.normalize();const l=new C(-o.z,0,o.x),h=this.camera.position.clone().sub(r).setY(0).dot(l)>=0?1:-1;this.cine={a:t.clone(),b:e.clone(),axis:o,perp:l.multiplyScalar(h),style:n,t:0,dur:s,maxDur:Math.max(s,a),progress:null,side:h},this.focusW=0}track(t,e,n,s,a=null){this.cine&&(this.cine.a.copy(t).setY(0),this.cine.b.copy(e).setY(0),this.cine.progress=a,n&&this.focus.copy(n),this.focusW=n?s:0)}releaseCinematic(){this.cine&&(this.cine=null,Tn.subVectors(this.cineLook,this.cinePos),Tn.x*Tn.x+Tn.z*Tn.z>1e-6&&(this.yaw=this.viewYaw=this.lastYaw=Math.atan2(Tn.x,Tn.z),this.following=!1,this.sinceManual=0))}reset(t,e){this.yaw=this.viewYaw=this.lastYaw=t,e&&this.target.copy(e).setY(e.y+1.45),this.dist=4.7,this.aimBlend=0,this.aimGrace=0,this.trauma=0,this.fovKick=0,this.sinceManual=99,this.pitch=Ho,this.following=!1,this.aimLevel=0,this.wasAiming=!1,this.endCinematic()}tallness(){return Math.max(0,Math.min(1,(1.15-this.camera.aspect)/.6))}endCinematic(){this.cine=null,this.cineBlend=0}update(t,e,n){this.time+=t,this.sinceManual+=t;const s=as(this.yaw-this.lastYaw),a=n.aiming&&!this.wasAiming&&this.aimGrace<=0;this.aimGrace=n.aiming?.7:Math.max(0,this.aimGrace-t);const r=n.aiming||this.aimGrace>0;let o=null;if(!n.aiming){if(n.lockTarget)o=n.lockTarget;else if(n.threat&&this.sinceManual>1.2&&!r){const P=Tn.subVectors(n.threat,e);Math.abs(as(Math.atan2(P.x,P.z)-this.yaw))<(this.following?1.4:1)&&(o=n.threat)}}let l=!1,c=!1,h=0,d=9;if(o){const P=Tn.subVectors(o,e);d=Math.hypot(P.x,P.z),P.x*P.x+P.z*P.z>.36&&(h=Math.atan2(P.x,P.z),this.yaw+=as(h-this.yaw)*jn(n.lockTarget?12:8,t),l=!0),n.lockTarget&&(this.pitch+=(Ho-this.pitch)*jn(2,t))}if(this.following=l,l){const P=1+.55*Math.max(0,Math.min(1,(3.4-d)/1.6));this.viewYaw+=as(h+P*zM*(1-.74*this.tallness())-this.viewYaw)*jn(n.lockTarget?4:1.6,t)}else{if(this.viewYaw+=s,n.aiming&&n.lockTarget&&this.sinceManual>.25){const P=Tn.subVectors(n.lockTarget,e),R=Math.max(1.2,Math.hypot(P.x,P.z)),I=Math.asin(Math.min(.9,gf/R)),N=jn(16,t);this.viewYaw+=as(Math.atan2(P.x,P.z)+I-this.viewYaw)*N;const F=R*Math.cos(I)+Ic;let K=this.pitch;for(let V=0;V<3;V++)K=Math.atan((OM+.1+Ic*Math.sin(K)-BM)/F)-.016;this.pitch+=(K-this.pitch)*N,c=!0}if(n.moveDir&&this.sinceManual>1.5&&!r){const P=as(Math.atan2(n.moveDir.x,n.moveDir.z)-this.viewYaw);Math.abs(P)<1.1&&(this.viewYaw+=P*jn(.8,t))}this.yaw+=as(this.viewYaw-this.yaw)*jn(n.aiming?24:8,t)}this.yaw=as(this.yaw),this.viewYaw=as(this.viewYaw),this.lastYaw=this.yaw,a&&(this.aimLevel=.35),this.wasAiming=n.aiming,(!n.aiming||c)&&(this.aimLevel=0),this.aimLevel>0?(this.aimLevel-=t,this.pitch+=(.1-this.pitch)*jn(14,t)):!r&&this.sinceManual>2&&(this.pitch+=(Ho-this.pitch)*jn(1.5,t)),this.aimBlend+=((n.aiming?1:0)-this.aimBlend)*jn(12,t);const u=4.25+Math.min(1.1,Math.max(0,n.crowd-1)*.4)-(n.slowmo?.4:0)+1.5*this.tallness();this.dist+=(u-this.dist)*jn(2.5,t);const m=this.tallness(),g=this.aimBlend,_=this.viewYaw,f=RM(_,this.pitch,UM),p=CM(_,NM);this.target.lerp(Tn.copy(e).setY(e.y+1.45),jn(14,t));const v=.45*(1-.8*m),E=v+g*(gf-v),y=this.dist*(1-g)+Ic*g,M=FM.copy(this.target).addScaledVector(p,E).addScaledVector(f,-y);if(M.y+=g*.1,M.y=Math.max(.35,M.y),this.pos.copy(M),this.look.copy(this.target).addScaledVector(p,E).addScaledVector(f,4),this.look.y-=(1-g)*(.3+.55*m),this.cine){const P=this.cine;P.t+=t;const R=pf.copy(P.a).add(P.b).multiplyScalar(.5),I=P.axis,N=P.perp,F=Math.min(1,P.progress??P.t/P.dur),K=PM,V=LM;switch(P.style){case"standoff":K.copy(R).addScaledVector(N,7.5-F*1.5).setY(R.y+1.1),V.copy(R).setY(R.y+1.1);break;case"issen":K.copy(R).addScaledVector(N,3.6+F*.8).addScaledVector(I,-.8-F*.8).setY(R.y+.9),V.copy(R).setY(R.y+1.1);break;case"killcam":K.copy(P.b).addScaledVector(N,3).addScaledVector(I,-1.5).setY(P.b.y+1+F*.4),V.copy(P.b).setY(P.b.y+.9);break;default:{const Q=(F-.5)*.7*P.side,et=mf.copy(N).applyAxisAngle(IM,Q);K.copy(R).addScaledVector(et,3.5).addScaledVector(I,-.9).setY(R.y+1.2-F*.2),V.copy(R).setY(R.y+1.1)}}this.focusW>0&&V.lerp(this.focus,Math.min(1,this.focusW)*.6),this.cineBlend===0&&(this.cinePos.copy(K),this.cineLook.copy(V)),this.cinePos.lerp(K,jn(8,t)),this.cineLook.lerp(V,jn(8,t)),P.t>=(P.progress===null?P.dur:P.maxDur)&&this.releaseCinematic()}this.cineBlend+=((this.cine?1:0)-this.cineBlend)*jn(this.cine?14:2.6,t),this.cineBlend<.001&&(this.cineBlend=0);const w=VM(this.cineBlend),T=kM.copy(this.pos).lerp(this.cinePos,w),x=DM.copy(this.look).lerp(this.cineLook,w);this.trauma=Math.max(0,this.trauma-t*1.6);const A=this.trauma*this.trauma,L=P=>Math.sin(this.time*37+P)*.5+Math.sin(this.time*61+P*2.3)*.5;T.x+=L(1)*.22*A,T.y+=L(2)*.18*A,T.z+=L(3)*.22*A,this.camera.position.copy(T),this.camera.lookAt(x),this.camera.rotateZ(L(4)*.03*A),this.cine&&(this.cineFov=this.cine.style==="standoff"?38:44);const U=this.cineFov,z=50*(1-g)+46*g+17*this.tallness();this.fovKick*=Math.pow(.02,t),this.camera.fov=z*(1-w)+U*w-this.fovKick,this.camera.updateProjectionMatrix()}aimRay(t,e){t.copy(this.camera.position),this.camera.getWorldDirection(e)}}function as(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function VM(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}class GM{constructor(t){this.renderer=t,this.rt=new bi(this.width,this.height,{minFilter:on,magFilter:on,type:ki,depthBuffer:!0}),this.mat=new Ln({uniforms:{tScene:{value:this.rt.texture},levels:{value:26},dither:{value:.6}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tScene; uniform float levels; uniform float dither; varying vec2 vUv;
        float bayer4(vec2 p){
          vec2 a = floor(mod(p, 4.0));
          float i = a.x + a.y * 4.0;
          // 4×4 ordered-dither matrix, row-major.
          if (i < 0.5) return 0.0;   if (i < 1.5) return 8.0;   if (i < 2.5) return 2.0;   if (i < 3.5) return 10.0;
          if (i < 4.5) return 12.0;  if (i < 5.5) return 4.0;   if (i < 6.5) return 14.0;  if (i < 7.5) return 6.0;
          if (i < 8.5) return 3.0;   if (i < 9.5) return 11.0;  if (i < 10.5) return 1.0;  if (i < 11.5) return 9.0;
          if (i < 12.5) return 15.0; if (i < 13.5) return 7.0;  if (i < 14.5) return 13.0; return 5.0;
        }
        void main(){
          gl_FragColor = texture2D(tScene, vUv);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          // Limited palette: a fixed number of steps per channel, broken up with an ordered dither.
          float t = (bayer4(gl_FragCoord.xy) + 0.5) / 16.0 - 0.5;
          vec3 c = gl_FragColor.rgb * levels + t * dither;
          gl_FragColor = vec4(floor(c + 0.5) / levels, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new je(new ms(2,2),this.mat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad);const e=t.domElement;e.style.imageRendering="pixelated"}renderer;scale=3;width=320;height=180;rt;quad;quadScene=new $f;quadCam=new El(-1,1,1,-1,0,1);mat;resize(t,e,n,s=window.devicePixelRatio||1){const a=Math.max(2,Math.round(e*s/n));this.scale=a/s,this.width=Math.ceil(t/this.scale-1e-6),this.height=Math.ceil(e/this.scale-1e-6),this.renderer.setPixelRatio(1),this.renderer.setSize(this.width,this.height,!1),this.rt.setSize(this.width,this.height),L0.value=1.25*2/this.height;const r=this.renderer.domElement;r.style.width=`${this.width*this.scale}px`,r.style.height=`${this.height*this.scale}px`}render(t,e){const n=this.renderer;n.setRenderTarget(this.rt),n.render(t,e),n.setRenderTarget(null),n.render(this.quadScene,this.quadCam)}dispose(){this.rt.dispose(),this.mat.dispose(),this.quad.geometry.dispose()}}const Uc=2,WM=1.2,Nh=.5,vf=.86,xf=.8,Vo=5,YM={white:new Yt(16774880),blue:new Yt(5880063),red:new Yt(16726826)},XM="varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",qM=`
  varying vec2 vUv;
  uniform float uOpen, uBand, uIssen, uLine, uAlpha;
  uniform vec3 uColor;
  void main(){
    float r = length(vUv);
    float R0 = ${Nh.toFixed(3)};
    float span = 0.96 - R0;
    float rc = R0 + span * uOpen;          // the closing ring
    float rb = R0 + span * uBand;          // outer edge of the answer window
    float target = step(abs(r - R0), uLine * 0.6);
    // The window is a light checker of dots (never hides the fighter inside the ring).
    vec2 cell = floor(gl_FragCoord.xy);
    float checker = mod(cell.x + cell.y, 2.0);
    float band = step(R0 + 2.0 * uLine, r) * step(r, rb) * 0.1 * checker;
    bool inWindow = uOpen <= uBand;
    float ring = step(abs(r - rc), uLine * (inWindow ? 1.7 : 1.2));
    // Inside the window the hue stays (it says HOW to answer); the ring gets thicker instead.
    vec3 col = uColor;
    if (ring > 0.5) col = uOpen <= uIssen ? vec3(1.0, 0.82, 0.25) : inWindow ? mix(uColor, vec3(1.0), 0.2) : uColor;
    float a = max(max(target * (inWindow ? 0.9 : 0.6), band), ring);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(col, a * uAlpha);
  }`;class KM{group=new Rn;geo=new ms(2,2);items=new Map;tg={};firstId=-1;pos=new C;inv=new pe;item(t){let e=this.items.get(t);if(!e){const n=new Ln({uniforms:{uOpen:{value:1},uBand:{value:0},uIssen:{value:0},uLine:{value:.02},uAlpha:{value:1},uColor:{value:new Yt}},vertexShader:XM,fragmentShader:qM,transparent:!0,depthTest:!1,depthWrite:!1}),s=new je(this.geo,n);s.renderOrder=50,s.frustumCulled=!1,this.group.add(s),e={mesh:s,mat:n,used:!1,k:-1},this.items.set(t,e)}return e}update(t,e,n,s,a=1/60){for(const l of this.items.values())l.used=!1;const r=e.projectionMatrix.elements[5];this.firstId=-1;let o=1/0;for(const l of t.fighters){const c=Nu(t,l,t.alpha-1,this.tg);c&&c.left<o&&!(t.hitstop>0&&c.left<=.01)&&(o=c.left,this.firstId=l.id)}for(const l of t.fighters){const c=Nu(t,l,t.alpha-1,this.tg);if(!c)continue;const h=s(l.id);if(!h)continue;const d=this.item(l.id);d.used=!0;const m=l.id===this.firstId?1:0;d.k<0?d.k=m:d.k+=Math.max(-a*8,Math.min(a*8,m-d.k));let g=WM*l.size*(.6+.4*d.k);d.mesh.visible=!0,d.mesh.position.set(h.x,h.y+1.05*l.size,h.z);const _=this.pos.copy(d.mesh.position).applyMatrix4(this.inv.copy(e.matrixWorld).invert()),f=1/r,p=f*e.aspect,v=_.z<-.05?_.x/(-_.z*p):NaN,E=_.z<-.05?_.y/(-_.z*f):NaN,y=Math.max(.05,-_.z),M=.4*y*Math.min(p,f);g=Math.min(g,M);const w=g*Nh/(y*p),T=g*Nh/(y*f);if(Math.abs(v)+w<vf&&Math.abs(E)+T<xf)g=Math.max(g,.1*-_.z*f);else{let z=_.x,P=_.z<-.05?_.y:Math.min(_.y,-.2*Math.abs(_.x)-.01);const R=Math.hypot(z/p,P/f)||1;z/=p*R,P/=f*R;const I=Math.min(vf/Math.max(1e-6,Math.abs(z)),xf/Math.max(1e-6,Math.abs(P)));d.mesh.position.set(z*I*p*Vo,P*I*f*Vo,-Vo).applyMatrix4(e.matrixWorld),g=Math.min(.42,.2*Vo*Math.min(p,f)*1.2)}d.mesh.quaternion.copy(e.quaternion),d.mesh.scale.setScalar(g);const x=d.mat.uniforms,A=W.telegraphLead;x.uOpen.value=Math.max(0,c.left-Uc)/A,x.uBand.value=Math.max(0,c.band-Uc/A),x.uIssen.value=Math.max(0,c.issenBand-Uc/A),x.uColor.value.copy(YM[c.grade]),x.uAlpha.value=Math.min(1,(A-c.left)/4+.35)*(.6+.4*d.k);const U=2*this.pos.copy(d.mesh.position).sub(e.position).length()/(r*n);x.uLine.value=Math.min(.08,1.5*U/2/g)}for(const[l,c]of this.items)c.used||(c.k=-1,t.get(l)?c.mesh.visible=!1:(this.group.remove(c.mesh),c.mat.dispose(),this.items.delete(l)))}active(t){return t===void 0?this.firstId>=0:!!this.items.get(t)?.used}clear(){this.firstId=-1;for(const t of this.items.values())this.group.remove(t.mesh),t.mat.dispose();this.items.clear()}}const Cs=48,Go=.12,Wo=32,$M=1/240,Yo=new C,Xo=new C,Mr=new C,Nc=new C,qo=new C;class _f{mesh;sb=new Float32Array(Cs*3);st=new Float32Array(Cs*3);stime=new Float64Array(Cs);sseg=new Int32Array(Cs);head=0;count=0;now=0;segId=0;wasActive=!1;dashing=!1;lastKey=Number.NaN;pos;alpha;index;geo;mat;constructor(t){const e=Wo*2;this.pos=new Float32Array(e*3),this.alpha=new Float32Array(e),this.index=new Uint16Array((Wo-1)*6),this.geo=new Ce,this.geo.setAttribute("position",new ze(this.pos,3)),this.geo.setAttribute("alpha",new ze(this.alpha,1)),this.geo.setIndex(new ze(this.index,1)),this.geo.setDrawRange(0,0),this.mat=new Ln({uniforms:{color:{value:new Yt(t)},intensity:{value:1}},vertexShader:`attribute float alpha; varying float vA; varying float vEdge;
        void main(){ vA = alpha; vEdge = mod(float(gl_VertexID), 2.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 color; uniform float intensity; varying float vA; varying float vEdge;
        void main(){
          // A hard bright line at the point of the blade, and behind it a fan of dots that thins out.
          vec2 c = mod(floor(gl_FragCoord.xy), 2.0);
          float th = (c.x + 2.0 * abs(c.x - c.y) + 0.5) / 4.0;
          bool line = vEdge > 0.86 && vA > 0.12;
          if (!line && vA * (0.12 + 0.62 * vEdge * vEdge) < th) discard;
          gl_FragColor = vec4(color * min(intensity, 1.15) * (line ? 1.1 : 0.94), 1.0);
        }`,transparent:!0,depthWrite:!1,side:re}),this.mesh=new je(this.geo,this.mat),this.mesh.frustumCulled=!1}setColor(t,e=1){this.mat.uniforms.color.value.setHex(t),this.mat.uniforms.intensity.value=e}get sampleCount(){return this.count}get drawnIndices(){return this.geo.drawRange.count}update(t,e,n,s,a=0,r=45){if(this.now+=s,n){(!this.wasActive||a!==this.lastKey)&&(this.segId++,this.dashing=!1);const o=this.count>0?this.head:-1,l=o>=0&&this.sseg[o]===this.segId;if(!l||s>0){let c=!1;if(l){const d=o*3,u=Math.hypot(t.x-this.sb[d],t.y-this.sb[d+1],t.z-this.sb[d+2]),m=this.now-this.stime[o],g=this.count>1?this.idx(1):-1,_=u/Math.max(m,1/240);this.dashing=_>(this.dashing?r*.5:r),this.dashing?this.segId++:g>=0&&this.sseg[g]===this.segId&&this.now-this.stime[g]<$M&&(c=!0)}c||(this.head=this.count===0?0:(this.head+1)%Cs,this.count=Math.min(Cs,this.count+1));const h=this.head;this.sb[h*3]=t.x,this.sb[h*3+1]=t.y,this.sb[h*3+2]=t.z,this.st[h*3]=e.x,this.st[h*3+1]=e.y,this.st[h*3+2]=e.z,this.stime[h]=this.now,this.sseg[h]=this.segId}}for(this.wasActive=n,this.lastKey=a;this.count>1&&this.now-this.stime[this.idx(this.count-2)]>=Go;)this.count--;this.count===1&&this.now-this.stime[this.head]>Go&&(this.count=0),this.build()}idx(t){return(this.head-t+Cs*2)%Cs}sampleAt(t,e,n,s){if(this.count===0)return-1;const a=this.stime[this.head];if(t>a+1e-7)return-1;for(;e.m<this.count&&this.stime[this.idx(e.m)]>t;)e.m++;if(e.m>=this.count)return-1;const r=this.idx(e.m);if(e.m===0)return n.fromArray(this.sb,r*3),s.fromArray(this.st,r*3),this.sseg[r];const o=this.idx(e.m-1);if(this.sseg[r]!==this.sseg[o])return-1;const l=this.stime[r],c=this.stime[o],h=c>l?(t-l)/(c-l):0;n.fromArray(this.sb,r*3),Nc.fromArray(this.sb,o*3),Mr.fromArray(this.st,r*3).sub(n);const d=Mr.length();qo.fromArray(this.st,o*3).sub(Nc);const u=qo.length();return n.lerp(Nc,h),d>1e-5&&u>1e-5?(On(Mr.multiplyScalar(1/d),qo.multiplyScalar(1/u),h,Mr),s.copy(n).addScaledVector(Mr,d+(u-d)*h)):s.fromArray(this.st,r*3).lerp(qo.fromArray(this.st,o*3),h),this.sseg[r]}cursor={m:0};build(){let t=0,e=-1;this.cursor.m=0;for(let n=0;n<Wo;n++){const s=Go*n/(Wo-1),a=this.sampleAt(this.now-s,this.cursor,Yo,Xo),r=n*2;if(a>=0){this.pos[r*3]=Yo.x,this.pos[r*3+1]=Yo.y,this.pos[r*3+2]=Yo.z,this.pos[r*3+3]=Xo.x,this.pos[r*3+4]=Xo.y,this.pos[r*3+5]=Xo.z;const o=1-s/Go,l=o*o*.6;if(this.alpha[r]=l,this.alpha[r+1]=l,n>0&&a===e){const c=r-2;this.index[t++]=c,this.index[t++]=c+1,this.index[t++]=c+2,this.index[t++]=c+1,this.index[t++]=c+3,this.index[t++]=c+2}}else this.alpha[r]=0,this.alpha[r+1]=0;e=a}this.geo.setDrawRange(0,t),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("alpha").needsUpdate=!0,this.geo.getIndex().needsUpdate=!0}dispose(){this.geo.dispose(),this.mat.dispose()}}class ZM{mesh;list=[];pos;col;cap;constructor(t=600){this.cap=t,this.pos=new Float32Array(t*6),this.col=new Float32Array(t*6);const e=new Ce;e.setAttribute("position",new ze(this.pos,3)),e.setAttribute("color",new ze(this.col,3)),this.mesh=new pm(e,new sd({vertexColors:!0,transparent:!0,blending:Us,depthWrite:!1})),this.mesh.frustumCulled=!1}burst(t,e,n,s,a={}){const r=new Yt(n);for(let o=0;o<e;o++){this.list.length>=this.cap&&this.list.shift();const l=new C(Math.random()-.5,Math.random()-.5+(a.up??.3),Math.random()-.5).normalize();a.dir&&l.lerp(a.dir,1-(a.spread??.6)).normalize(),l.multiplyScalar(s*(.4+Math.random()*.8));const c=(a.life??.35)*(.5+Math.random()*.8);this.list.push({p:t.clone(),v:l,life:c,max:c,color:r.clone().offsetHSL(0,0,(Math.random()-.5)*.15),g:a.gravity??9})}}update(t){let e=0;for(let s=this.list.length-1;s>=0;s--){const a=this.list[s];if(a.life-=t,a.life<=0){this.list.splice(s,1);continue}a.v.y-=a.g*t,a.v.multiplyScalar(1-2.5*t),a.p.addScaledVector(a.v,t)}for(const s of this.list){const a=s.life/s.max,r=s.p.clone().addScaledVector(s.v,-.035);this.pos.set([s.p.x,s.p.y,s.p.z,r.x,r.y,r.z],e*6),this.col.set([s.color.r*a,s.color.g*a,s.color.b*a,0,0,0],e*6),e++}this.pos.fill(0,e*6),this.col.fill(0,e*6);const n=this.mesh.geometry;n.getAttribute("position").needsUpdate=!0,n.getAttribute("color").needsUpdate=!0,n.setDrawRange(0,e*2)}}class yf{points;list=[];pos;col;size;alpha;cap;constructor(t,e){this.cap=t,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t);const n=new Ce;n.setAttribute("position",new ze(this.pos,3)),n.setAttribute("color",new ze(this.col,3)),n.setAttribute("size",new ze(this.size,1)),n.setAttribute("alpha",new ze(this.alpha,1));const s=new Ln({uniforms:{scale:{value:600}},vertexShader:`attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ vec2 d = gl_PointCoord - 0.5; vec2 q = abs(d);
          // A chunky dot with clipped corners; it thins out by dither instead of blurring.
          if (max(q.x, q.y) > 0.5 || q.x + q.y > 0.78) discard;
          vec2 c = mod(floor(gl_FragCoord.xy), 2.0);
          float th = (c.x + 2.0 * abs(c.x - c.y) + 0.5) / 4.0;
          if (vA < th) discard;
          gl_FragColor = vec4(vC * (d.y < 0.0 ? 1.12 : 0.86), 1.0); }`,transparent:!0,depthWrite:!1,blending:e?Us:Va});this.points=new e0(n,s),this.points.frustumCulled=!1}setViewportHeight(t){this.points.material.uniforms.scale.value=t*.9}emit(t,e,n){for(let s=0;s<e;s++){this.list.length>=this.cap&&this.list.shift();const a=new C(Math.random()-.5,Math.random()-.5+(n.up??0),Math.random()-.5).normalize();n.dir&&a.lerp(n.dir,1-(n.spread??.6)).normalize(),a.multiplyScalar(n.speed*(.3+Math.random()));const r=n.life*(.6+Math.random()*.7),o=t.clone();n.jitter&&o.add(new C((Math.random()-.5)*n.jitter,(Math.random()-.5)*n.jitter,(Math.random()-.5)*n.jitter)),this.list.push({p:o,v:a,life:r,max:r,size:n.size*(.6+Math.random()*.8),grow:n.grow??0,color:new Yt(n.color),g:n.gravity??0,drag:n.drag??1.5,alpha:n.alpha??1})}}update(t){let e=0;for(let s=this.list.length-1;s>=0;s--){const a=this.list[s];if(a.life-=t,a.life<=0||a.p.y<-.2){this.list.splice(s,1);continue}a.v.y-=a.g*t,a.v.multiplyScalar(Math.max(0,1-a.drag*t)),a.p.addScaledVector(a.v,t),a.p.y<.02&&a.g>0&&(a.p.y=.02,a.v.set(0,0,0)),a.size+=a.grow*t}for(const s of this.list){const a=s.life/s.max;this.pos.set([s.p.x,s.p.y,s.p.z],e*3),this.col.set([s.color.r,s.color.g,s.color.b],e*3),this.size[e]=s.size,this.alpha[e]=s.alpha*Math.min(1,a*2.5),e++}for(let s=e;s<this.cap;s++)this.alpha[s]=0;const n=this.points.geometry;for(const s of["position","color","size","alpha"])n.getAttribute(s).needsUpdate=!0;n.setDrawRange(0,e)}}class JM{group=new Rn;list=[];geo=new ld(.85,1,48);spawn(t,e,n=.5,s=6,a=!0){const r=new ea({color:e,transparent:!0,opacity:.8,blending:Us,depthWrite:!1,side:re}),o=new je(this.geo,r);o.position.copy(t),a&&(o.rotation.x=-Math.PI/2),o.scale.setScalar(.2),this.group.add(o),this.list.push({mesh:o,life:n,max:n,grow:s})}update(t,e){for(let n=this.list.length-1;n>=0;n--){const s=this.list[n];s.life-=t;const a=1-s.life/s.max;s.mesh.scale.setScalar(.2+s.grow*(1-(1-a)*(1-a))),s.mesh.material.opacity=.8*(1-a),s.mesh.rotation.x===0&&s.mesh.quaternion.copy(e.quaternion),s.life<=0&&(this.group.remove(s.mesh),s.mesh.material.dispose(),this.list.splice(n,1))}}}class QM{mesh;i=0;born;cap;time=0;constructor(t=64){this.cap=t;const e=jM(),n=new ea({map:e,transparent:!0,depthWrite:!1,color:5900810,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2}),s=new ms(1,1);s.rotateX(-Math.PI/2),this.mesh=new Sr(s,n,t),this.mesh.count=0,this.born=new Array(t).fill(-1),this.mesh.frustumCulled=!1}add(t,e,n){const s=new pe().compose(new C(t,.015+this.i*1e-4,e),new gn().setFromAxisAngle(new C(0,1,0),Math.random()*6.28),new C(n,1,n));this.mesh.setMatrixAt(this.i,s),this.born[this.i]=this.time,this.i=(this.i+1)%this.cap,this.mesh.count=Math.min(this.cap,Math.max(this.mesh.count,this.i===0?this.cap:this.i)),this.mesh.instanceMatrix.needsUpdate=!0}update(t){this.time+=t}clear(){this.mesh.count=0,this.i=0}}function jM(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#fff";for(let n=0;n<14;n++){const s=10+Math.random()*26,a=Math.random()*Math.PI*2,r=Math.random()*30;t.beginPath(),t.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,s,0,Math.PI*2),t.fill()}const e=new ad(i);return e.colorSpace=yn,e}function tb(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,255,255,0.8)"),e.addColorStop(.4,"rgba(255,255,255,0.15)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";for(const[s,a]of[[128,6],[6,128]]){const r=t.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(64-s/2,64-a/2,s,a)}const n=new ad(i);return n.colorSpace=yn,n}const Mf={slash:["KeyJ"],thrust:["KeyK"],guard:["ShiftLeft","ShiftRight","KeyL"],dodge:["Space"],aim:["KeyQ"],quickshot:["KeyE"],focus:["KeyV"],heal:["KeyR"],gale:["KeyF"],standoff:["KeyT"],lock:["Tab","KeyC"],arrow1:["Digit1"],arrow2:["Digit2"],arrow3:["Digit3"]},bf={slash:[0],thrust:[2],lock:[1]},wf={slash:[2],thrust:[3],dodge:[1,0],standoff:[14],guard:[4],quickshot:[5],aim:[6],fire:[7],focus:[10],lock:[11],heal:[13],gale:[12],arrowNext:[15]};class eb{constructor(t){this.el=t,window.addEventListener("keydown",e=>{(e.code==="Tab"||e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),this.lastDevice="kbm",(e.code==="Escape"||e.code==="KeyP")&&(this.pausePressed.v=!0),this.noteTap(e.code,null))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouse.clear()}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",e=>{if(!this.locked&&!this.lockAttempted&&document.pointerLockElement!==t){this.lockAttempted=!0;try{const n=t.requestPointerLock?.();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}e.button!==0&&this.addMouse(e.button);return}this.addMouse(e.button)}),window.addEventListener("mouseup",e=>this.mouse.delete(e.button)),window.addEventListener("mousemove",e=>{document.pointerLockElement===t?(this.lookDX+=e.movementX,this.lookDY+=e.movementY):(this.mouse.size>0||e.buttons&4)&&(this.lookDX+=e.movementX*.6,this.lookDY+=e.movementY*.6)}),window.addEventListener("wheel",e=>{this.wheelSteps+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{const e=this.locked;this.locked=document.pointerLockElement===t,e&&!this.locked&&(this.lockAttempted=!1)})}el;keys=new Set;mouse=new Set;prevHeld={};wheelSteps=0;lookDX=0;lookDY=0;tapped=new Set;prevPad=new Set;prevStickY=0;menu=null;pausePressed={v:!1};locked=!1;lockAttempted=!1;lastDevice="kbm";touch=null;addMouse(t){this.mouse.add(t),this.lastDevice="kbm",this.noteTap(null,t)}noteTap(t,e){for(const n of Ta)t&&Mf[n]?.includes(t)&&this.tapped.add(n),e!==null&&bf[n]?.includes(e)&&this.tapped.add(n)}capture(){if(!(this.lastDevice==="touch"||this.locked))try{const t=this.el.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{}),this.lockAttempted=!0}catch{}}releasePointer(){document.pointerLockElement===this.el&&document.exitPointerLock()}sample(t,e=1/60){const n=ud();n.camYaw=t;const s=e*60,a={};for(const v of Ta)a[v]=!!(Mf[v]?.some(E=>this.keys.has(E))||bf[v]?.some(E=>this.mouse.has(E)));let r=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),o=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),l=this.lookDX+((this.keys.has("ArrowRight")?1:0)-(this.keys.has("ArrowLeft")?1:0))*14*s,c=this.lookDY+((this.keys.has("ArrowDown")?1:0)-(this.keys.has("ArrowUp")?1:0))*8*s;this.lookDX=0,this.lookDY=0;const h=navigator.getGamepads?.()??[],d=Array.from(h).find(v=>v&&v.connected)??null,u=new Set;if(d){d.buttons.forEach((T,x)=>{(T.pressed||T.value>.5)&&u.add(x)});for(const T of Ta)wf[T]?.some(x=>u.has(x))&&(a[T]=!0);const v=T=>Math.abs(T)<.18?0:T,E=v(d.axes[0]??0),y=-v(d.axes[1]??0);(E||y)&&(r=E,o=y,this.lastDevice="pad"),l+=v(d.axes[2]??0)*18*s,c+=v(d.axes[3]??0)*10*s,u.has(9)&&!this.prevPad.has(9)&&(this.pausePressed.v=!0),u.size&&(this.lastDevice="pad");for(const T of Ta)wf[T]?.some(x=>u.has(x)&&!this.prevPad.has(x))&&this.tapped.add(T);const M=T=>u.has(T)&&!this.prevPad.has(T),w=(d.axes[1]??0)>.6?1:(d.axes[1]??0)<-.6?-1:0;M(12)||w<0&&this.prevStickY>=0?this.menu="up":M(13)||w>0&&this.prevStickY<=0?this.menu="down":M(0)?this.menu="ok":M(1)&&(this.menu="back"),this.prevStickY=w}if(this.prevPad=u,this.touch?.active){const v=this.touch.sample();for(const E of Ta)this.touch.held[E]&&(a[E]=!0);for(const E of v.taps)this.tapped.add(E);(v.mx||v.my)&&(r=v.mx,o=v.my),l+=v.lookDX,c+=v.lookDY,(v.mx||v.my||v.taps.size||v.lookDX)&&(this.lastDevice="touch")}const m=Math.hypot(r,o);m>1&&(r/=m,o/=m);const g=Math.sin(t),_=Math.cos(t),f=-Math.cos(t),p=Math.sin(t);n.move={x:g*o+f*r,z:_*o+p*r},this.wheelSteps!==0&&(this.tapped.add(this.wheelSteps>0?"arrowNext":"arrowPrev"),this.wheelSteps=0);for(const v of Ta){const E=!!a[v],y=!!this.prevHeld[v],M=this.tapped.has(v);(E&&!y||M)&&(n.pressed[v]=!0),(!E&&y||M&&!E)&&(n.released[v]=!0),n.held[v]=E||M&&!y}return this.prevHeld=a,this.tapped.clear(),{frame:n,lookDX:l,lookDY:c}}}class nb{constructor(t,e){this.onActivate=e,this.root=document.createElement("div"),this.root.className="touch",this.root.innerHTML=`
      <div class="t-zone left"></div><div class="t-zone right"></div>
      <div class="t-stick"><div class="t-knob"></div></div>
      <div class="t-btns">
        <button class="t-b big" data-b="slash">斬<small>베기</small></button>
        <button class="t-b big" data-b="thrust">突<small>찌르기</small></button>
        <button class="t-b" data-b="guard">盾<small>방패</small></button>
        <button class="t-b" data-b="dodge">避<small>회피</small></button>
        <button class="t-b" data-b="aim" data-latch="1">弓<small>조준</small></button>
        <button class="t-b mid" data-b="heal">癒<small>회복</small></button>
        <button class="t-b mid" data-b="lock">定<small>락온</small></button>
      </div>
      <div class="t-row">
        <button class="t-s" data-pause="1" aria-label="일시정지">Ⅱ</button>
        <button class="t-s" data-b="quickshot">속사</button>
        <button class="t-s" data-b="gale">질풍</button>
        <button class="t-s" data-b="standoff">대치</button>
        <button class="t-s" data-b="arrowNext">화살</button>
      </div>`,t.appendChild(this.root),this.base=this.root.querySelector(".t-stick"),this.knob=this.root.querySelector(".t-knob");const n=this.root.querySelector(".t-zone.left"),s=this.root.querySelector(".t-zone.right");n.addEventListener("touchstart",r=>{r.preventDefault();const o=r.changedTouches[0];this.stick={id:o.identifier,x0:o.clientX,y0:o.clientY,x:o.clientX,y:o.clientY},this.base.style.left=`${o.clientX}px`,this.base.style.top=`${o.clientY}px`,this.base.classList.add("on")},{passive:!1}),s.addEventListener("touchstart",r=>{r.preventDefault();const o=r.changedTouches[0];this.look={id:o.identifier,x0:o.clientX,y0:o.clientY,x:o.clientX,y:o.clientY}},{passive:!1}),window.addEventListener("touchmove",r=>{for(const o of Array.from(r.changedTouches))this.stick&&o.identifier===this.stick.id?(this.stick.x=o.clientX,this.stick.y=o.clientY):this.look&&o.identifier===this.look.id&&(this.lookDX+=(o.clientX-this.look.x)*1.6,this.lookDY+=(o.clientY-this.look.y)*1.2,this.look.x=o.clientX,this.look.y=o.clientY)},{passive:!0});const a=r=>{for(const o of Array.from(r.changedTouches))this.stick&&o.identifier===this.stick.id&&(this.stick=null,this.base.classList.remove("on"),this.knob.style.transform=""),this.look&&o.identifier===this.look.id&&(this.look=null)};window.addEventListener("touchend",a),window.addEventListener("touchcancel",a),this.root.querySelectorAll("[data-b]").forEach(r=>{const o=r.dataset.b;r.addEventListener("touchstart",c=>{if(c.preventDefault(),r.dataset.latch){this.aimLatched=!this.aimLatched,r.classList.toggle("on",this.aimLatched),this.held.aim=this.aimLatched,this.aimLatched&&this.taps.add("aim");return}this.held[o]=!0,this.taps.add(o),r.classList.add("on")},{passive:!1});const l=c=>{c.preventDefault(),!r.dataset.latch&&(this.held[o]=!1,r.classList.remove("on"))};r.addEventListener("touchend",l),r.addEventListener("touchcancel",l)}),this.root.querySelector("[data-pause]").addEventListener("touchstart",r=>{r.preventDefault(),this.onPause?.()},{passive:!1}),window.addEventListener("touchstart",()=>this.activate(),{passive:!0,capture:!0})}onActivate;root;held={};taps=new Set;stick=null;look=null;knob;base;aimLatched=!1;lookDX=0;lookDY=0;active=!1;onPause=null;activate(){this.active||(this.active=!0,document.body.classList.add("touch-ui"),this.onActivate())}setVisible(t){!t&&this.aimLatched&&(this.aimLatched=!1,this.held.aim=!1,this.root.querySelector("[data-latch]")?.classList.remove("on")),this.root.style.display=t&&this.active?"":"none"}sample(){let t=0,e=0;if(this.stick){const s=this.stick.x-this.stick.x0,a=this.stick.y-this.stick.y0,r=Math.hypot(s,a),o=56,l=Math.min(1,r/o);r>6&&(t=s/r*l,e=-a/r*l);const c=r>o?s/r*o:s,h=r>o?a/r*o:a;this.knob.style.transform=`translate(${c}px, ${h}px)`}const n={mx:t,my:e,lookDX:this.lookDX,lookDY:this.lookDY,taps:new Set(this.taps)};return this.lookDX=0,this.lookDY=0,this.taps.clear(),n}}const Y0=2,ib=25,sb=64,Fc=1e-4,ks=(i,t,e)=>Number.isFinite(i)?Math.min(e,Math.max(t,i)):t,ni=(i,t)=>i+Math.random()*(t-i),ab=()=>typeof performance<"u"?performance.now():Date.now();function Ur(i){try{i.disconnect()}catch{}}function _i(...i){for(let t=0;t<i.length-1;t++)i[t].connect(i[t+1])}function Fn(i,t){const e=i.createGain();return e.gain.value=t,e}function Ks(i,t,e,n=.7){const s=i.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=n,s}function $s(i,t,e="sine"){const n=i.createOscillator();return n.type=e,n.frequency.value=t,n}function Fh(i,t){const e=i.createBufferSource();return e.buffer=t,e.loop=!0,e}function Sf(i,t){if(typeof i.createStereoPanner!="function")return null;const e=i.createStereoPanner();return e.pan.value=ks(t,-1,1),e}class rb{constructor(t,e,n,s,a,r,o){this.ctx=t,this.noiseBuf=e,this.out=n,this.busNodes=s,this.t=a,this.p=r,this.onDone=o}ctx;noiseBuf;out;busNodes;t;p;onDone;pending=0;done=!1;hz(t){return ks(t*this.p,20,this.ctx.sampleRate/2-100)}env(t){const e=this.t+(t.at??0),n=Math.max(.001,t.a??.002),s=t.h??0,a=e+n+s+Math.max(.005,t.d),r=Math.max(Fc*2,t.g),o=this.ctx.createGain();return o.gain.setValueAtTime(Fc,e),o.gain.linearRampToValueAtTime(r,e+n),s>0&&o.gain.setValueAtTime(r,e+n+s),o.gain.exponentialRampToValueAtTime(Fc,a),{g:o,t0:e,end:a}}track(t,e,n){t.stop(n+.02),this.pending++,t.onended=()=>{Ur(t),e.forEach(Ur),--this.pending<=0&&this.settle()}}settle(){this.pending>0||this.done||(this.done=!0,this.busNodes.forEach(Ur),this.onDone())}tone(t){const e=this.ctx,{g:n,t0:s,end:a}=this.env(t),r=$s(e,this.hz(t.f),t.type);r.frequency.setValueAtTime(this.hz(t.f),s),t.f2!==void 0&&r.frequency.exponentialRampToValueAtTime(this.hz(t.f2),s+(t.st??a-s));const o=t.filt?Ks(e,t.filt[0],this.hz(t.filt[1]),t.filt[2]):null;if(o?_i(r,o,n,this.out):_i(r,n,this.out),t.vib){const l=$s(e,t.vib[0]),c=Fn(e,t.vib[1]);l.connect(c),c.connect(r.detune),l.start(s),this.track(l,[c],a)}r.start(s),this.track(r,o?[o,n]:[n],a)}noise(t){const e=this.ctx,{g:n,t0:s,end:a}=this.env(t),r=t.type??"bandpass",o=t.q??(r==="bandpass"?1:.7),l=Ks(e,r,this.hz(t.f),o);if(l.frequency.setValueAtTime(this.hz(t.f),s),t.f2!==void 0){const g=t.st??(t.f3!==void 0?(a-s)/2:a-s);l.frequency.exponentialRampToValueAtTime(this.hz(t.f2),s+g),t.f3!==void 0&&l.frequency.exponentialRampToValueAtTime(this.hz(t.f3),a)}const c=e.sampleRate/2,h=this.hz(t.f2!==void 0?Math.sqrt(t.f*t.f2):t.f),d=r==="bandpass"?h/o:r==="highpass"?c-h:h,u=Fn(e,ks(.5*Math.sqrt(c/Math.max(d,1)),.5,6)),m=Fh(e,this.noiseBuf);_i(m,l,u,n,this.out),m.start(s,Math.random()*(Y0-.2)),this.track(m,[l,u,n],a)}}function Oi(i,t,e,n,s,a=0){e.forEach((r,o)=>{i.tone({f:t*r*ni(.998,1.002),at:a,a:.001,d:n/(1+o*.5),g:s/(1+o*.6)})})}const Rr={swingLight:i=>i.noise({f:600,f2:2600,f3:1400,st:.06,q:1.4,a:.025,d:.13,g:.6}),swingHeavy:i=>{i.noise({f:280,f2:1500,f3:600,st:.12,q:1.1,a:.07,d:.26,g:.6}),i.noise({type:"lowpass",f:450,a:.08,d:.22,g:.25})},swingThrust:i=>{i.noise({f:1800,f2:3800,q:2.2,a:.008,d:.075,g:.75}),i.noise({type:"highpass",f:5e3,a:.004,d:.03,g:.35})},swingEnemy:i=>i.noise({f:420,f2:1900,f3:900,st:.08,q:1.2,a:.04,d:.18,g:.5}),hitFlesh:i=>{i.tone({f:120,f2:45,st:.12,d:.16,g:.85}),i.noise({type:"lowpass",f:2200,f2:400,d:.08,g:.5}),i.noise({f:1e3,q:1.2,d:.045,g:.3})},hitHeavy:i=>{i.tone({f:95,f2:34,st:.22,d:.3,g:1}),i.tone({type:"triangle",f:62,f2:30,d:.24,g:.35}),i.noise({type:"lowpass",f:1500,f2:220,d:.18,g:.6}),i.noise({f:2600,q:1.5,d:.04,g:.3})},hitEffective:i=>{Rr.hitFlesh(i),i.noise({type:"highpass",f:3200,d:.03,g:.55}),i.noise({f:5200,f2:1800,q:3,d:.09,g:.3}),i.tone({type:"square",f:1600,f2:500,d:.045,g:.07})},block:i=>{Oi(i,520,[1,2.41,3.93],.13,.3),i.noise({f:1800,q:1.4,d:.05,g:.5}),i.tone({f:190,f2:120,d:.08,g:.35})},deflect:i=>{const t=ni(1e3,1300);i.noise({type:"highpass",f:2800,d:.035,g:1}),i.noise({f:6500,q:2,d:.07,g:.35}),Oi(i,t,[1,2.76,5.4,8.93],1.1,.42),i.tone({f:t*1.006,d:.9,g:.15})},bounce:i=>{i.tone({f:230,f2:140,d:.1,g:.6}),i.noise({f:750,q:2,d:.06,g:.45}),Oi(i,720,[1,2.32,4.1],.28,.13,.004)},glance:i=>{i.noise({f:3e3,f2:4400,q:9,a:.01,d:.15,g:.5}),i.noise({f:5600,f2:4800,q:12,a:.015,d:.13,g:.3}),i.noise({type:"highpass",f:6e3,d:.02,g:.2})},haft:i=>{i.tone({f:400,f2:260,d:.06,g:.5}),i.tone({type:"triangle",f:950,d:.03,g:.18}),i.noise({f:1300,q:3,d:.04,g:.4})},bash:i=>{i.tone({f:140,f2:52,st:.14,d:.2,g:.95}),i.noise({type:"lowpass",f:1e3,f2:200,d:.13,g:.55}),i.noise({f:520,q:1.6,d:.08,g:.4}),Oi(i,410,[1,2.7],.16,.08)},flow:i=>{i.noise({f:1100,f2:5200,q:4,a:.06,d:.26,g:.45}),Oi(i,1760,[1,2.76,5.4],.55,.12,.08)},issen:i=>{i.noise({type:"highpass",f:5e3,d:.05,g:.5}),i.noise({f:1800,f2:9500,q:12,a:.005,d:.38,g:.7}),Oi(i,2350,[1,2.76,5.4],1.4,.13,.01),i.tone({f:72,f2:28,st:.5,a:.004,d:.95,g:1}),i.tone({f:44,a:.02,d:1.3,g:.4}),i.noise({f:3e3,f2:1400,q:.7,at:.05,a:.3,d:1.8,g:.12})},finisher:i=>{i.tone({type:"sawtooth",f:55,filt:["lowpass",320],a:.75,d:.45,g:.22}),i.tone({type:"sawtooth",f:55.6,filt:["lowpass",320],a:.75,d:.45,g:.22}),i.tone({f:110,f2:138,a:.7,d:.4,g:.1}),i.noise({type:"lowpass",f:250,f2:700,a:.75,d:.4,g:.2})},finisherImpact:i=>{i.noise({f:1500,f2:6e3,q:3,d:.12,g:.55}),Rr.hitHeavy(i),i.tone({f:60,f2:24,st:.6,d:1,g:.9}),i.noise({type:"lowpass",f:320,d:.55,g:.3})},guardBreak:i=>{Oi(i,380,[1,2.2,3.71,5.93],.38,.36),i.noise({f:1500,q:1,d:.1,g:.7}),i.noise({type:"lowpass",f:700,f2:150,d:.22,g:.5}),i.tone({f:110,f2:48,d:.26,g:.9})},postureBreak:i=>{i.tone({f:92,f2:34,st:.4,d:.75,g:1}),i.noise({type:"lowpass",f:260,d:.4,g:.3}),Oi(i,660,[1,2.76,5.4],1,.16,.02)},perfectDodge:i=>{i.noise({f:500,f2:3200,f3:1500,st:.12,q:1.5,a:.05,d:.3,g:.4}),i.tone({f:2093,at:.05,d:.6,g:.13}),i.tone({f:3136,at:.1,d:.45,g:.08})},dodge:i=>{i.noise({f:900,f2:2200,f3:1200,st:.07,q:.9,a:.03,d:.15,g:.3}),i.noise({type:"lowpass",f:700,d:.1,g:.12})},bowDraw:i=>{i.tone({type:"sawtooth",f:34,f2:56,filt:["bandpass",900,4],a:.05,d:.3,g:.7}),i.noise({f:600,f2:900,q:6,a:.05,d:.3,g:.12})},bowRelease:i=>{i.tone({type:"triangle",f:165,f2:112,st:.08,d:.35,g:.6}),i.tone({f:330,f2:225,st:.06,d:.2,g:.2}),i.noise({f:2e3,q:1,d:.05,g:.35}),i.noise({type:"highpass",f:1500,at:.01,d:.1,g:.2})},bowPerfect:i=>{Rr.bowRelease(i),i.tone({f:2637,at:.02,d:.7,g:.14}),i.tone({f:3951,at:.04,d:.45,g:.07})},arrowWhiz:i=>{i.tone({f:2700,f2:1300,a:.06,d:.34,g:.08}),i.noise({f:3200,f2:1500,q:6,a:.06,d:.34,g:.3})},arrowHit:i=>{i.tone({f:210,f2:90,d:.09,g:.7}),i.noise({f:850,q:2,d:.05,g:.45}),i.tone({type:"triangle",f:430,f2:300,d:.14,g:.08,vib:[38,30]})},arrowHeadshot:i=>{i.noise({type:"highpass",f:2600,d:.025,g:.75}),i.noise({f:1500,q:1,d:.05,g:.35}),Rr.arrowHit(i)},arrowBlock:i=>{Oi(i,2200,[1,2.76,5.4],.18,.16),i.noise({type:"highpass",f:4e3,d:.02,g:.4})},glintBlue:i=>{i.tone({f:2500,d:.35,g:.42}),i.tone({f:5e3,d:.15,g:.1})},glintRed:i=>{i.tone({type:"sawtooth",f:220,filt:["lowpass",1400],a:.01,h:.12,d:.17,g:.2}),i.tone({type:"sawtooth",f:227,filt:["lowpass",1400],a:.01,h:.12,d:.17,g:.2}),i.tone({type:"square",f:110,filt:["lowpass",600],d:.3,g:.1})},cue:i=>{i.tone({type:"square",f:1320,filt:["lowpass",3200],d:.07,g:.16}),i.tone({f:2640,d:.04,g:.07})},kill:i=>{i.tone({f:90,f2:45,d:.25,g:.5}),i.noise({type:"lowpass",f:300,d:.15,g:.2})},resolve:i=>{[880,1320,1760,2640].forEach((t,e)=>i.tone({f:t,f2:t*1.05,at:e*.06,a:.02,d:.6,g:.08})),i.noise({f:3e3,f2:6500,q:2,a:.2,d:.4,g:.05})},heal:i=>{i.tone({f:330,a:.25,d:.6,g:.15,vib:[4,6]}),i.tone({f:495,a:.3,d:.6,g:.1}),i.tone({type:"triangle",f:660,a:.35,d:.5,g:.05})},fear:i=>{i.noise({type:"lowpass",f:150,a:.3,h:.4,d:.8,g:.14}),i.tone({f:45,a:.3,h:.3,d:.9,g:.16,vib:[6,40]}),i.tone({type:"sawtooth",f:58,f2:50,filt:["lowpass",200],a:.4,d:.8,g:.1})},shieldOpen:i=>{i.noise({f:1800,q:1,d:.03,g:.7}),i.noise({f:700,q:3,d:.1,g:.35}),i.tone({f:260,f2:140,d:.1,g:.4}),i.noise({f:2400,q:1.2,at:.04,d:.025,g:.45})},armorShatter:i=>{for(let t=0;t<6;t++)Oi(i,ni(700,3500),[1,2.76],ni(.2,.6),.1,ni(0,.08));i.noise({type:"highpass",f:2e3,d:.4,g:.55}),i.noise({f:800,d:.2,g:.55}),i.tone({f:120,f2:50,d:.2,g:.5})},standoffTension:i=>{i.tone({type:"sawtooth",f:55,filt:["lowpass",260],a:1.4,h:.3,d:.6,g:.18}),i.tone({type:"sawtooth",f:55.4,filt:["lowpass",260],a:1.4,h:.3,d:.6,g:.18}),i.tone({f:110,a:1.4,h:.2,d:.6,g:.08,vib:[.8,10]}),i.noise({f:200,q:2,a:1.5,h:.2,d:.6,g:.12}),i.tone({f:1760,a:1.6,d:.5,g:.02,vib:[5,8]})},standoffStrike:i=>{i.noise({f:2500,f2:8500,q:6,d:.15,g:.7}),i.noise({type:"highpass",f:4e3,d:.04,g:.5}),i.tone({f:66,f2:25,st:.5,d:1,g:1}),i.noise({type:"lowpass",f:400,d:.6,g:.3})},waveStart:i=>{i.tone({f:120,f2:50,st:.25,d:.6,g:1}),i.tone({f:185,f2:75,st:.12,d:.25,g:.3}),i.noise({type:"lowpass",f:1300,f2:300,d:.08,g:.55}),i.noise({f:250,q:1,d:.3,g:.2})},waveClear:i=>{i.tone({f:565,f2:587.33,st:.18,a:.15,h:.45,d:.6,g:.15,vib:[5,12]}),i.tone({f:1130,f2:1174.66,st:.18,a:.15,h:.45,d:.5,g:.025}),i.noise({f:1200,q:3,a:.1,h:.4,d:.5,g:.08})},victory:i=>{[440,523.25,587.33].forEach((t,e)=>{const n=e===2;i.tone({type:"triangle",f:t,at:e*.2,d:n?1.3:.55,g:.3,vib:n?[5.5,10]:void 0}),i.tone({f:t*2,at:e*.2,d:n?.8:.3,g:.08}),i.noise({f:t*4,q:4,at:e*.2,d:.02,g:.12})}),i.tone({type:"triangle",f:146.83,at:.4,d:1.2,g:.15})},defeat:i=>{i.tone({type:"triangle",f:220,f2:110,a:.05,d:1.4,g:.25}),i.tone({f:110,f2:55,a:.05,d:1.5,g:.3}),i.tone({type:"sawtooth",f:222,f2:111,filt:["lowpass",500],a:.05,d:1.3,g:.06})},footstep:i=>{i.noise({f:1400,q:.8,a:.01,d:.06,g:.14}),i.noise({type:"lowpass",f:500,d:.05,g:.08})},uiSelect:i=>{i.tone({f:1800,d:.03,g:.15}),i.noise({type:"highpass",f:5e3,d:.01,g:.1})},fireIgnite:i=>{i.noise({type:"lowpass",f:300,f2:2200,a:.15,d:.5,g:.35});for(let t=0;t<8;t++)i.noise({type:"highpass",f:ni(2500,5e3),at:ni(0,.6),d:ni(.01,.022),g:ni(.2,.4)})}},ob={deflect:.35,issen:.6,finisher:.35,finisherImpact:.45,postureBreak:.35,guardBreak:.2,standoffTension:.45,standoffStrike:.55,waveStart:.45,waveClear:.4,victory:.35,defeat:.4,perfectDodge:.25,flow:.2,glintBlue:.2,glintRed:.15,bowPerfect:.2,resolve:.3,heal:.25,fear:.25,armorShatter:.3,kill:.1},lb=new Set(["victory","defeat","waveClear","uiSelect","glintBlue","glintRed","cue","heal","resolve"]);function cb(i){const t=i.createBuffer(1,Math.floor(i.sampleRate*Y0),i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}function hb(i,t,e){const n=Math.floor(i.sampleRate*t),s=Math.floor(i.sampleRate*.012),a=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){const o=a.getChannelData(r);let l=0;for(let c=s;c<n;c++){const h=c/n;l+=(Math.random()*2-1-l)*(.85-.7*h),o[c]=l*Math.pow(1-h,e)}}return a}function Ef(i,t,e,n,s){const a=i.currentTime;t.gain.cancelScheduledValues(a),t.gain.setValueAtTime(t.gain.value,a),t.gain.linearRampToValueAtTime(0,a+s),e[0].onended=()=>[...e,...n,t].forEach(Ur),e.forEach(r=>r.stop(a+s+.05))}class db{ctx=null;master=null;slowLp=null;hallIn=null;noiseBuf=null;volume=.8;muted=!1;timeScale=1;active=0;disabled=!1;last=new Map;amb=null;ambWanted=!1;draw=null;constructor(){}unlock(){if(!this.disabled)try{if(this.ctx&&this.ctx.state==="closed"&&this.teardown(),!this.ctx){const t=typeof window<"u"?window:void 0,e=t?.AudioContext??t?.webkitAudioContext;if(!e){this.disabled=!0;return}this.ctx=new e,this.build(this.ctx)}this.ctx.state!=="running"&&this.ctx.resume().then(()=>{this.ambWanted&&this.buildAmbience()},()=>{}),this.ambWanted&&this.buildAmbience()}catch{this.teardown(),this.disabled=!0}}get ready(){return!!this.ctx&&!!this.master&&this.ctx.state==="running"}setMasterVolume(t){this.volume=ks(t,0,1),this.applyMaster()}setMuted(t){this.muted=!!t,this.applyMaster()}play(t,e={}){const{ctx:n,master:s,noiseBuf:a}=this;if(!n||!s||!a||n.state!=="running")return null;const r=Rr[t];if(!r)return null;let o=null;try{const l=ab();if(l-(this.last.get(t)??-1/0)<ib||this.active>=sb)return null;const c=ks(e.volume??1,0,4);if(c<=0)return null;this.last.set(t,l);let h=ks(e.pitch??1,.25,4);lb.has(t)||(h*=ni(.97,1.03));const d=Fn(n,c),u=e.pan?Sf(n,e.pan):null,m=u?[d,u]:[d],g=m[m.length-1];g.connect(s),u&&d.connect(u);const _=ob[t];if(_&&this.hallIn){const f=Fn(n,_);_i(g,f,this.hallIn),m.push(f)}return this.active++,o=new rb(n,a,d,m,n.currentTime+.005,h,()=>{this.active--}),r(o),o.settle(),{stop:()=>{try{d.gain.cancelScheduledValues(n.currentTime),d.gain.setTargetAtTime(0,n.currentTime,.02)}catch{}}}}catch{return o?.settle(),null}}startAmbience(){this.ambWanted=!0,this.buildAmbience()}stopAmbience(){this.ambWanted=!1;const t=this.amb;if(this.amb=null,!(!t||!this.ctx))try{window.clearTimeout(t.timer),Ef(this.ctx,t.out,t.srcs,t.nodes,.4)}catch{}}setDrawTension(t){const e=this.ctx;if(e)try{if(t===null||!Number.isFinite(t)){const o=this.draw;this.draw=null,o&&Ef(e,o.out,o.srcs,o.nodes,.08);return}if(e.state!=="running")return;const n=this.draw??(this.draw=this.buildDraw(e));if(!n)return;const s=ks(t,0,1),a=e.currentTime,r=(o,l)=>{o.setTargetAtTime(l,a,.05)};r(n.out.gain,.1+.55*s),r(n.noiseF.frequency,380+s*900),r(n.saw.frequency,20+s*38),r(n.sawF.frequency,700+s*1500),r(n.lfo.frequency,4+s*10)}catch{}}setTimeScale(t){this.timeScale=ks(t,.05,1);const e=this.ctx;if(!(!e||!this.slowLp))try{const n=e.currentTime,s=this.timeScale,a=s>=.999?2e4:Math.max(900,18e3*s*s);this.slowLp.frequency.setTargetAtTime(Math.min(a,e.sampleRate/2-100),n,.08),this.amb?.wind.playbackRate.setTargetAtTime(this.ambRate(),n,.15)}catch{}}build(t){this.noiseBuf=cb(t);const e=Fn(t,this.muted?0:this.volume),n=Ks(t,"lowpass",Math.min(2e4,t.sampleRate/2-100),.5),s=t.createDynamicsCompressor();s.threshold.value=-14,s.knee.value=12,s.ratio.value=5,s.attack.value=.003,s.release.value=.2,_i(e,n,s,t.destination);const a=t.createConvolver();a.buffer=hb(t,2.4,2.8),_i(a,Fn(t,.7),e),this.master=e,this.slowLp=n,this.hallIn=a,this.setTimeScale(this.timeScale)}teardown(){try{window.clearTimeout(this.amb?.timer)}catch{}try{this.ctx?.close().catch(()=>{})}catch{}this.ctx=this.master=this.slowLp=this.hallIn=this.noiseBuf=this.amb=this.draw=null,this.active=0}applyMaster(){if(!(!this.ctx||!this.master))try{this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.02)}catch{}}ambRate(){return .72+.28*this.timeScale}buildAmbience(){const{ctx:t,master:e,noiseBuf:n}=this;if(!(!t||!e||!n||this.amb||t.state==="closed"))try{const s=t.currentTime,a=Fn(t,0);a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(1,s+2),a.connect(e);const r=Fh(t,n);r.playbackRate.value=this.ambRate();const o=Ks(t,"lowpass",520,.6),l=Fn(t,.055),c=Ks(t,"bandpass",850,4),h=Fn(t,.025);_i(r,o,l,a),_i(r,c,h,a);const d=$s(t,.07),u=$s(t,.113),g=[[d,.038,l.gain],[d,.018,h.gain],[u,220,o.frequency],[u,300,c.frequency]].map(([_,f,p])=>{const v=Fn(t,f);return _.connect(v),v.connect(p),v});r.start(s,Math.random()),d.start(s),u.start(s),this.amb={out:a,wind:r,srcs:[r,d,u],nodes:[o,l,c,h,...g],timer:0},this.scheduleCricket()}catch{}}scheduleCricket(){const t=this.amb;t&&(t.timer=window.setTimeout(()=>{this.amb===t&&(this.chirp(t),this.scheduleCricket())},ni(400,2200)))}chirp(t){const e=this.ctx;if(!(!e||e.state!=="running"))try{const n=e.currentTime+.02,s=2+Math.floor(Math.random()*3),a=ni(.006,.014),r=$s(e,ni(4300,5e3)*this.ambRate()),o=Fn(e,0);for(let h=0;h<s;h++){const d=n+h*.045;o.gain.setValueAtTime(0,d),o.gain.linearRampToValueAtTime(a,d+.008),o.gain.linearRampToValueAtTime(0,d+.03)}const l=Sf(e,ni(-.8,.8)),c=l?[o,l]:[o];_i(r,...c,t.out),r.onended=()=>[r,...c].forEach(Ur),r.start(n),r.stop(n+s*.045+.02)}catch{}}buildDraw(t){if(!this.master||!this.noiseBuf)return null;const e=Fn(t,0),n=Fn(t,1),s=$s(t,20,"sawtooth"),a=Ks(t,"bandpass",700,5),r=Fn(t,.4),o=Fh(t,this.noiseBuf),l=Ks(t,"bandpass",380,7),c=Fn(t,.3),h=$s(t,4),d=Fn(t,.6);_i(s,a,r,n),_i(o,l,c,n),_i(n,e,this.master),h.connect(d),d.connect(n.gain);const u=t.currentTime;return s.start(u),o.start(u,Math.random()),h.start(u),{out:e,noiseF:l,saw:s,sawF:a,lfo:h,srcs:[s,o,h],nodes:[n,a,r,l,c,d]}}}const ub={kbm:{slash:"좌클릭/J",thrust:"우클릭/K",guard:"Shift",dodge:"Space",aim:"Q",quick:"E",heal:"R",gale:"F",standoff:"T",lock:"Tab"},pad:{slash:"□",thrust:"△",guard:"L1",dodge:"○",aim:"L2",quick:"R1",heal:"↓",gale:"↑",standoff:"←",lock:"R3"},touch:{slash:"斬",thrust:"突",guard:"盾",dodge:"避",aim:"弓",quick:"속사",heal:"회복",gale:"질풍",standoff:"대치",lock:"락온"}},Tf=[{type:"standard",kan:"矢",name:"일반"},{type:"heavy",kan:"貫",name:"관통"},{type:"fire",kan:"火",name:"화전"}];function Me(i,t="",e=""){const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n}function fb(i){return i.arch?i.arch.isBoss?b0(i,"slash").result==="effective"?"slash":"thrust":i.arch.weakness:null}class pb{root=Me("div");hpFill;hpLag;poFill;pips=[];arrowSlots=[];reticle;ring;reticleLabel;tags=new Map;layer=Me("div");waveEl;promptEl;tipEl;comboEl;helpEl;flashEl;vignetteEl;fpsEl;flash=0;hurt=0;coach=!1;waveTimer=0;tipQueue=[];tipShown=0;bigPopup=null;small=[];tipTimer=0;recent=new Map;time=0;fpsAcc=0;fpsN=0;device="kbm";constructor(t){this.root.id="hud",t.appendChild(this.root),this.root.appendChild(Me("div","letterbox top")),this.root.appendChild(Me("div","letterbox bottom")),this.flashEl=Me("div"),this.flashEl.id="flash",this.vignetteEl=Me("div"),this.vignetteEl.id="vignette",this.root.append(this.flashEl,this.vignetteEl,this.layer);const e=Me("div","player-panel");e.appendChild(Me("div","name-row","레인저 <small>숏소드 · 버클러 · 활</small>"));const n=Me("div","bar");this.hpLag=Me("b"),this.hpFill=Me("i"),n.append(this.hpLag,this.hpFill);const s=Me("div","bar posture");this.poFill=Me("i"),s.appendChild(this.poFill);const a=Me("div","resolve");for(let o=0;o<W.resolveMax;o++){const l=Me("div","pip");this.pips.push(l),a.appendChild(l)}a.appendChild(Me("small","","결의")),e.append(n,s,a),this.root.appendChild(e);const r=Me("div","arrow-panel");Tf.forEach((o,l)=>{const c=Me("div","arrow-slot",`<b>${o.kan}</b>${l+1} ${o.name} <span class="n">0</span>`);this.arrowSlots.push(c),r.appendChild(c)}),this.root.appendChild(r),this.reticle=Me("div"),this.reticle.id="reticle",this.reticle.innerHTML='<svg viewBox="0 0 70 70"><circle class="ring" cx="35" cy="35" r="30"/><circle class="dot" cx="35" cy="35" r="2"/><path d="M35 8v8M35 54v8M8 35h8M54 35h8" stroke="rgba(239,230,210,.6)" stroke-width="1.5"/></svg><div class="label"></div>',this.ring=this.reticle.querySelector(".ring"),this.reticleLabel=this.reticle.querySelector(".label"),this.root.appendChild(this.reticle),this.waveEl=Me("div","",'<div class="t"></div><div class="s"></div>'),this.waveEl.id="wave",this.promptEl=Me("div"),this.promptEl.id="prompt",this.tipEl=Me("div"),this.tipEl.id="tip",this.comboEl=Me("div"),this.comboEl.id="combo",this.helpEl=Me("div"),this.helpEl.id="help",this.fpsEl=Me("div"),this.fpsEl.id="fps",this.root.append(this.waveEl,this.promptEl,this.tipEl,this.comboEl,this.helpEl,this.fpsEl),this.renderHelp()}k(t){return`<span class="k">${ub[this.device][t]}</span>`}renderHelp(t=this.helpFull){this.helpFull=t;const e=n=>this.k(n);if(!t){this.helpEl.innerHTML=`<table>
      <tr><td>${this.device==="touch"?"왼쪽 화면":this.device==="pad"?"L스틱":"WASD"}</td><td>이동</td></tr>
      <tr><td>${e("slash")} · ${e("thrust")}</td><td>베기 · 찌르기</td></tr>
      <tr><td>${e("guard")}</td><td><b>링이 닿을 때 — 튕기기</b></td></tr>
      <tr><td>${e("dodge")}</td><td>회피</td></tr>
      </table>${this.device==="kbm"?'<div style="opacity:.6;text-align:right">H: 모든 조작</div>':""}`;return}this.helpEl.innerHTML=`<h4>조작 <small style="font-size:12px;opacity:.6">H: 숨기기</small></h4>
      <table>
      <tr><td>${e("slash")}</td><td>베기 (누르고 있으면 강베기)</td></tr>
      <tr><td>${e("thrust")}</td><td>찌르기 (누르고 있으면 강찌르기)</td></tr>
      <tr><td>${e("guard")}</td><td>방패 막기 · <b>링이 닿을 때 누르면 튕기기</b></td></tr>
      <tr><td colspan="2" class="ring-legend"><span class="rl w">○</span> 흰 링 막기·튕기기 <span class="rl b">○</span> 파랑 튕기기만 <span class="rl r">○</span> 빨강 흘리기·회피</td></tr>
      <tr><td>${e("guard")}+${e("dodge")}</td><td><b>흘리기</b> (빨간 공격도)</td></tr>
      <tr><td>${e("guard")}+${e("slash")}</td><td>방패 치기</td></tr>
      <tr><td>적 타격 직전 공격</td><td><b>일섬</b></td></tr>
      <tr><td>${e("dodge")}</td><td>회피 (두 번: 구르기)</td></tr>
      <tr><td>${e("aim")} 누른 채 ${e("slash")}</td><td>활 당기기 → 만작에 놓기</td></tr>
      <tr><td>${e("quick")} · 1/2/3</td><td>속사 · 화살 종류</td></tr>
      <tr><td>${e("gale")} · ${e("heal")}</td><td>질풍참(결의2) · 회복(결의1)</td></tr>
      <tr><td>${e("standoff")} · ${e("lock")}</td><td>대치 · 락온</td></tr>
      </table>`}helpFull=!1;toggleHelp(){!this.helpFull||this.helpEl.classList.contains("off")?(this.renderHelp(!0),this.helpEl.classList.remove("off")):this.helpEl.classList.add("off")}setHelpVisible(t){this.helpEl.classList.toggle("off",!t)}pulse(t,e=1){t==="flash"?this.flash=Math.max(this.flash,e):this.hurt=Math.max(this.hurt,e)}showWave(t,e,n=3.2){this.waveEl.querySelector(".t").textContent=t,this.waveEl.querySelector(".s").textContent=e,this.waveEl.classList.add("on"),this.waveTimer=n}showTip(t,e,n=7){if(this.tipTimer>0){this.tipQueue.length<3&&!this.tipQueue.some(s=>s[0]===t)&&this.tipQueue.push([t,e,n]),this.tipTimer=Math.min(this.tipTimer,Math.max(.05,4.5-this.tipShown));return}this.tipShown=0,this.tipEl.innerHTML=`<b>${t}</b>${e}`,this.tipEl.classList.add("on"),this.tipTimer=n}clear(){this.layer.innerHTML="",this.tags.clear(),this.waveEl.classList.remove("on"),this.tipEl.classList.remove("on"),this.tipQueue=[],this.tipTimer=0,this.bigPopup=null,this.small.length=0}project(t,e,n,s){const a=t.clone().project(e);return{x:(a.x+1)/2*n,y:(1-a.y)/2*s,ok:a.z<1&&a.z>-1}}popup(t,e,n,s,a){const r=t.text+(t.id??""),o=this.recent.get(r)??-9;if(this.time-o<.5)return;if(this.recent.set(r,this.time),t.style==="info"&&t.sub&&t.sub.length>25){this.showTip(t.text,t.sub,9);return}const l=t.style==="deflect"||t.style==="flow"||t.style==="issen"||t.style==="finisher"||t.style==="warn",c=Me("div",`popup ${t.style}${l?"":" small"}`);c.innerHTML=`<div class="big">${t.text}</div>${t.sub?`<div class="kan">${t.sub}</div>`:""}`;let h=s/2,d=a*.36;if(l)(t.style==="deflect"||t.style==="flow")&&(d=a*.3);else{const u=e.get(t.id);if(u){const m=new C(u.pos.x,2.25*u.size,u.pos.z),g=this.project(m,n,s,a);g.ok&&(h=g.x,d=g.y-30)}else d=a*.3}if(l)this.bigPopup?.remove(),this.bigPopup=c;else{for(let u=this.small.length-1;u>=0;u--)this.small[u].until<this.time&&this.small.splice(u,1);h=Math.max(s*.14,Math.min(s*.86,h)),d=Math.max(a*.2,Math.min(a*.72,d));for(let u=0;u<5&&this.small.some(m=>Math.abs(m.x-h)<150&&Math.abs(m.y-d)<34);u++)d-=36;this.small.push({el:c,x:h,y:d,until:this.time+1})}c.style.left=`${h}px`,c.style.top=`${d}px`,this.layer.appendChild(c),setTimeout(()=>c.remove(),1300)}update(t,e,n,s,a,r=()=>!1){this.time+=a,this.fpsAcc+=a,this.fpsN++,this.fpsAcc>.5&&(this.fpsEl.textContent=`${Math.round(this.fpsN/this.fpsAcc)} fps`,this.fpsAcc=0,this.fpsN=0);const o=t.player,l=t.ps,c=`${Math.max(0,o.hp)/o.maxHp*100}%`;this.hpFill.style.width=c,this.hpLag.style.width=c,this.poFill.style.width=`${o.posture/o.maxPosture*100}%`,this.pips.forEach((f,p)=>f.style.setProperty("--f",`${Math.max(0,Math.min(1,l.resolve-p))}`)),Tf.forEach((f,p)=>{const v=this.arrowSlots[p];v.classList.toggle("on",l.arrowType===f.type),v.querySelector(".n").textContent=`${l.arrows[f.type]}`});const h=o.is("aim");if(this.reticle.classList.toggle("on",h),h){const f=Gr(l.draw,l.arrowType,t.settings.windowScale);this.ring.style.strokeDashoffset=`${188.5*(1-f.amount)}`,this.reticle.classList.toggle("perfect",f.perfect),this.reticle.classList.toggle("tired",f.fatigue>.05);const p=Math.min(1,f.fatigue)*5;this.reticle.style.transform=p>0?`translate(${Math.sin(this.time*40)*p}px, ${Math.cos(this.time*33)*p}px)`:"",this.reticleLabel.textContent=f.perfect?"만작 — 놓아라":f.fatigue>.05?"팔이 떨린다":l.focusing?"집중":""}let d=!1;const u=new Set;for(const f of t.fighters){if(f.team!=="enemy"||!f.alive)continue;const p=new C(f.pos.x,2.05*f.size+(f.arch?.id==="ronin"||f.arch?.id==="spear"||f.arch?.id==="shield"?.12:0),f.pos.z),v=this.project(p,e,n,s),E=Math.hypot(f.pos.x-o.pos.x,f.pos.z-o.pos.z);let y=this.tags.get(f.id);y||(y=this.makeTag(f)),u.add(f.id),n>s&&r(f.id)&&v.ok&&v.x>n-290&&v.y>s*.3&&(d=!0);const M=v.ok&&E<26&&!f.is("finished");if(y.root.style.opacity=M?"1":"0",!M)continue;y.root.style.left=`${v.x}px`,y.root.style.top=`${v.y}px`,y.hp.style.width=`${f.hp/f.maxHp*100}%`,y.po.style.width=`${f.posture/f.maxPosture*100}%`,y.root.classList.toggle("broken",f.is("broken")),y.root.classList.toggle("ringing",r(f.id)),y.root.classList.toggle("target",l.softTarget===f.id||l.lockTarget===f.id),y.glint.className=`glint-mark ${f.glint?f.glint.color:""}`;const w=fb(f),T=w??"";T!==y.lastWeak&&(y.lastWeak=T,y.weak.style.display=w?"":"none",y.weak.className=`weak ${T}`,y.weak.innerHTML=w==="slash"?"약점 <b>斬</b> 베기":w==="thrust"?"약점 <b>突</b> 찌르기":""),y.root.classList.toggle("parry",f.is("guard")&&f.act.value===1);const x=l.finisherTarget===f.id;if(y.fin.style.display=x?"block":"none",x){const A=l.finisherKindHint;y.fin.innerHTML=A==="hajiki"?`튕기기 일섬 ${this.k("slash")}`:A==="flow"?`흘려베기 ${this.k("slash")}`:`피니쉬 ${this.k("slash")}<span style="font-size:14px">일도양단</span> ${this.k("thrust")}<span style="font-size:14px">관통</span>`}}document.body.classList.toggle("ring-under",d);for(const[f,p]of this.tags)u.has(f)||(p.root.remove(),this.tags.delete(f));let m="";if(document.body.classList.toggle("can-standoff",!!t.waves?.standoffAvailable),t.mode==="standoff"){const f=t.standoff;m=f.phase==="tension"||f.phase==="approach"?`${this.k("slash")}를 누른 채 — 적이 <b>진짜로</b> 달려드는 순간 떼라`:f.phase==="between"||f.phase==="strike"&&f.kills>0?`다음 적이 달려든다 — ${this.k("slash")}`:""}else t.waves?.standoffAvailable?m=`${this.k("standoff")} <span class="hot">대치</span> — 적이 다가온다`:l.finisherKindHint==="hajiki"?m='<span class="hot">튕기기 일섬</span> — 지금 공격':l.finisherKindHint==="flow"?m='<span class="hot">흘려베기</span> — 등이 열렸다':o.hp<o.maxHp*.35&&l.resolve>=W.healCost&&o.alive&&(m=`${this.k("heal")} 결의로 회복`);this.coach&&(m=`<span class="hot">지금!</span> ${this.k("guard")} 방패를 올려라`),this.promptEl.innerHTML!==m&&(this.promptEl.innerHTML=m),this.comboEl.classList.toggle("on",l.combo>=3),l.combo>=3&&(this.comboEl.innerHTML=`${l.combo}<small>연격</small>`),this.flash*=Math.pow(.02,a),this.flashEl.style.opacity=`${Math.min(.85,this.flash)}`,this.hurt=Math.max(0,this.hurt-a*1.6);const g=o.alive&&o.hp<o.maxHp*.3?.62+Math.sin(this.time*5)*.14:0;this.vignetteEl.style.opacity=`${Math.max(g,this.hurt)}`,!r()&&this.waveTimer>0&&(this.waveTimer-=a)<=0&&this.waveEl.classList.remove("on");const _=r();if(this.tipEl.classList.toggle("wait",_),this.waveEl.classList.toggle("wait",_),!_&&this.tipTimer>0&&(this.tipShown+=a,(this.tipTimer-=a)<=0)){this.tipEl.classList.remove("on");const f=this.tipQueue.shift();f&&this.showTip(...f)}}makeTag(t){const e=Me("div","enemy-tag"),n=Me("div","glint-mark"),s=Me("div","nm",t.arch?`${t.arch.name}`:""),a=Me("div","hp"),r=Me("i");a.appendChild(r);const o=Me("div","po"),l=Me("i");o.appendChild(l);const c=Me("div","weak"),h=Me("div","fin-prompt");e.append(n,s,a,o,c,h),this.layer.appendChild(e);const d={root:e,hp:r,po:l,nm:s,weak:c,glint:n,fin:h,lastWeak:"-"};return this.tags.set(t.id,d),d}}const zh={difficulty:"normal",kurosawa:!1,blood:!0,sensitivity:1,volume:.8,quality:"high"};function Ws(i){const t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild}const mb=`
<table class="controls-table">
<tr><th>동작</th><th>키보드 · 마우스</th><th>게임패드</th></tr>
<tr><td>이동 / 카메라</td><td>WASD / 마우스·방향키</td><td>L스틱 / R스틱</td></tr>
<tr><td>베기 (길게: 강베기)</td><td>좌클릭 · J</td><td>□ / X</td></tr>
<tr><td>찌르기 (길게: 강찌르기)</td><td>우클릭 · K</td><td>△ / Y</td></tr>
<tr><td>방패 막기 · 튕기기</td><td>Shift · L</td><td>L1 / LB</td></tr>
<tr><td>흘리기</td><td>방패 + Space (타이밍)</td><td>L1 + ○</td></tr>
<tr><td>방패 치기</td><td>방패 + 베기</td><td>L1 + □</td></tr>
<tr><td>회피 / 구르기</td><td>Space / 두 번</td><td>○ · × / B · A</td></tr>
<tr><td>활 조준 · 당기기</td><td>Q 누른 채 · 좌클릭 누르고 떼기</td><td>L2 · R2</td></tr>
<tr><td>집중 조준 (슬로우)</td><td>조준 중 Shift</td><td>조준 중 L1</td></tr>
<tr><td>속사 · 화살 종류</td><td>E · 1/2/3·휠</td><td>R1 · 십자키 →</td></tr>
<tr><td>질풍참 · 회복</td><td>F (또는 베기+찌르기) · R</td><td>십자키 ↑ · ↓</td></tr>
<tr><td>대치 · 락온 · 일시정지</td><td>T · Tab · Esc</td><td>십자키 ← · R3 · Start</td></tr>
</table>`,gb=`
<div class="sub" style="text-align:left;max-width:620px;margin:0 auto 18px">
<b>타이밍 링</b> — 적이 공격하면 링이 일정한 속도로 조여든다. <b>링이 안쪽 원에 닿는 순간</b>이 타격이다. 점무늬 띠 안에 들어왔을 때 누르면 된다.<br>
<b>링 색</b> — 흰색: 막기·튕기기 · <span style="color:#59b8ff">파랑</span>: 튕기기만 · <span style="color:#ff5a48">빨강</span>: 흘리기·회피만 · 링이 없는 동작은 허초(속임수).<br>
<b>튕기기(弾き)</b> — 링이 닿을 때 방패를 올려라. 적의 칼이 튕겨나고, 곧바로 공격하면 <b>튕기기 일섬</b>.<br>
<b>흘리기(流し)</b> — 방패를 든 채 링이 닿을 때 회피. 빨간 링 공격까지 흘려내고 등을 벤다.<br>
<b>일섬(一閃)</b> — 적의 타격 직전, 단 한 번의 공격. 연타하면 나가지 않는다. 이어가면 <b>연쇄 일섬</b>.<br>
<b>상성</b> — 방패·갑주엔 찌르기, 창·시노비엔 베기. 체간을 무너뜨리면 <b>피니쉬</b>.
</div>`;class vb{constructor(t,e,n){this.h=e,this.settings={...n},this.title=Ws(`<div class="menu on"><div class="box">
      <div class="kanji-bg">剣 ・ 盾 ・ 弓</div>
      <h1>W<span class="red">O</span>G</h1>
      <div class="sub">레인저 찬바라 — 숏소드와 버클러, 그리고 활<br><small style="opacity:.7">튕기기 · 흘리기 · 일섬 · 피니쉬</small></div>
      <div class="btns">
        <button class="btn primary" data-a="campaign">전투 시작</button>
        <div class="diff" role="radiogroup" aria-label="난이도"><button class="btn" data-a="d-easy">쉬움</button><button class="btn" data-a="d-normal">보통</button><button class="btn" data-a="d-hard">어려움</button></div>
        <button class="btn" data-a="practice">수련장</button>
        <button class="btn" data-a="controls">조작법 · 시스템</button>
        <button class="btn" data-a="settings">설정</button>
      </div></div></div>`),this.pause=Ws(`<div class="menu"><div class="box"><h2>일시정지</h2><div class="btns">
      <button class="btn primary" data-a="resume">계속</button>
      <button class="btn" data-a="restart">다시 시작</button>
      <button class="btn" data-a="controls">조작법 · 시스템</button>
      <button class="btn" data-a="settings">설정</button>
      <button class="btn" data-a="title">타이틀로</button></div></div></div>`),this.settingsEl=Ws(`<div class="menu"><div class="box"><h2>설정</h2>
      <div class="settings">
        <label>난이도</label><select data-s="difficulty"><option value="easy">쉬움 — 아주 넓은 판정, 약한 적</option><option value="normal">보통 — 넉넉한 판정</option><option value="hard">어려움 — 칼날 위의 판정, 허초와 많은 적</option></select>
        <label>흑백 영화 모드</label><input type="checkbox" data-s="kurosawa">
        <label>피 효과</label><input type="checkbox" data-s="blood">
        <label>도트 크기</label><select data-s="quality"><option value="high">고운 도트 (세로 약 360줄)</option><option value="low">굵은 도트 (세로 약 240줄 · 가벼움)</option></select>
        <label>카메라 감도</label><input type="range" min="0.3" max="2.5" step="0.1" data-s="sensitivity">
        <label>음량</label><input type="range" min="0" max="1" step="0.05" data-s="volume">
      </div>
      <div class="btns"><button class="btn primary" data-a="back">확인</button></div></div></div>`),this.controls=Ws(`<div class="menu"><div class="box"><h2>조작법 · 시스템</h2>${mb}${gb}<div class="btns"><button class="btn primary" data-a="back">확인</button></div></div></div>`),this.over=Ws(`<div class="menu"><div class="box"><h2 style="color:var(--red)">패배</h2><div class="sub cause"></div><div class="stats"></div><div class="btns">
      <button class="btn primary" data-a="retry">이 막부터 다시</button><button class="btn easier" data-a="easier">쉬움으로 낮추고 다시</button><button class="btn" data-a="restart">처음부터</button><button class="btn" data-a="title">타이틀로</button></div></div></div>`),this.victory=Ws(`<div class="menu"><div class="box"><h2 style="color:var(--gold)">승리</h2><div class="sub">철갑 대장 카게토라가 쓰러졌다.</div><div class="stats"></div><div class="btns">
      <button class="btn primary" data-a="restart">다시 싸우기</button><button class="btn" data-a="title">타이틀로</button></div></div></div>`),this.practice=Ws(`<div class="practice">
      <button class="btn" data-p="ronin">+ 낭인 검사</button>
      <button class="btn" data-p="shield">+ 방패 무사</button>
      <button class="btn" data-p="spear">+ 창병</button>
      <button class="btn" data-p="armored">+ 갑주 무사</button>
      <button class="btn" data-p="duelist">+ 쌍검 시노비</button>
      <button class="btn" data-p="archer">+ 궁수</button>
      <button class="btn" data-p="boss">+ 대장</button>
      <button class="btn" data-p="dummy">+ 허수아비</button>
      <button class="btn" data-p="clear">모두 제거</button>
      <button class="btn" data-p="inv">무적: 끔</button>
    </div>`);for(const a of[this.title,this.pause,this.settingsEl,this.controls,this.over,this.victory,this.practice])t.appendChild(a);const s=(a,r)=>a.addEventListener("click",o=>{const l=o.target.closest("[data-a],[data-p]");l&&(o.stopPropagation(),this.h.click(),r(l.dataset.a??l.dataset.p??"",l))});s(this.title,a=>{a.startsWith("d-")?this.setDifficulty(a.slice(2)):a==="campaign"||a==="practice"?this.h.start(a):a==="settings"?this.openSettings(this.title):a==="controls"&&this.openControls(this.title)}),s(this.pause,a=>{a==="resume"?this.h.resume():a==="restart"?this.h.restart():a==="title"?this.h.title():a==="settings"?this.openSettings(this.pause):a==="controls"&&this.openControls(this.pause)}),s(this.settingsEl,a=>a==="back"&&this.settingsBack()),s(this.controls,a=>a==="back"&&this.settingsBack());for(const a of[this.over,this.victory])s(a,r=>{r==="easier"?(this.setDifficulty("easy"),this.h.retry()):r==="retry"?this.h.retry():r==="restart"?this.h.restart():r==="title"&&this.h.title()});s(this.practice,(a,r)=>{if(a==="clear")this.h.clearEnemies();else if(a==="inv"){const o=this.h.toggleInvincible();r.textContent=`무적: ${o?"켬":"끔"}`,r.classList.toggle("on",o)}else this.h.spawn(a)}),this.showDifficulty(),this.settingsEl.querySelectorAll("[data-s]").forEach(a=>{const r=a.dataset.s,o=this.settings[r];a instanceof HTMLInputElement&&a.type==="checkbox"?a.checked=!!o:a.value=String(o),a.addEventListener("input",()=>{const l=this.settings;a instanceof HTMLInputElement&&a.type==="checkbox"?l[r]=a.checked:a instanceof HTMLInputElement&&a.type==="range"?l[r]=parseFloat(a.value):l[r]=a.value,this.showDifficulty(),this.h.settingsChanged(this.settings)})})}h;title;pause;settingsEl;over;victory;controls;practice;settingsBack=()=>{};settings;setDifficulty(t){this.settings.difficulty=t,this.settingsEl.querySelector('[data-s="difficulty"]').value=t,this.showDifficulty(),this.h.settingsChanged(this.settings)}showDifficulty(){this.title.querySelectorAll(".diff [data-a]").forEach(t=>t.classList.toggle("on",t.dataset.a===`d-${this.settings.difficulty}`))}focusMain(t){t.querySelector(".btn.primary")?.focus({preventScroll:!0})}nav(t){const e=[this.title,this.pause,this.settingsEl,this.controls,this.over,this.victory].find(a=>a.classList.contains("on"));if(!e)return;const n=[...e.querySelectorAll("button, select, input")].filter(a=>a.offsetParent!==null),s=n.indexOf(document.activeElement);if(t==="ok"){const a=s>=0?n[s]:e.querySelector(".btn.primary");a instanceof HTMLSelectElement?(a.selectedIndex=(a.selectedIndex+1)%a.options.length,a.dispatchEvent(new Event("input"))):a?.click()}else t==="back"?e===this.settingsEl||e===this.controls?this.settingsBack():e===this.pause&&this.h.resume():n[(s+(t==="down"?1:-1)+n.length)%n.length]?.focus()}hideAll(){for(const t of[this.title,this.pause,this.settingsEl,this.controls,this.over,this.victory])t.classList.remove("on")}openSettings(t){this.hideAll(),this.settingsEl.classList.add("on"),this.settingsBack=()=>{this.hideAll(),t.classList.add("on")}}openControls(t){this.hideAll(),this.controls.classList.add("on"),this.settingsBack=()=>{this.hideAll(),t.classList.add("on")}}get anyOpen(){return[this.title,this.pause,this.settingsEl,this.controls,this.over,this.victory].some(t=>t.classList.contains("on"))}showTitle(){this.hideAll(),this.title.classList.add("on"),this.practice.classList.remove("on")}showPause(){this.hideAll(),this.pause.classList.add("on"),this.focusMain(this.pause)}hide(){this.hideAll()}showPractice(t){this.practice.classList.toggle("on",t)}showResult(t,e,n=null,s=0){this.hideAll();const a=t?this.victory:this.over,r=[["시간",`${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,"0")}`],["처치",e.kills],["튕기기",e.deflects],["흘리기",e.flows],["일섬 (최대 연쇄)",`${e.issens} (${e.maxIssenChain})`],["피니쉬",e.finishers],["대치 참",e.standoffKills],["헤드샷",e.headshots],["완벽 회피",e.perfectDodges],["유효타 / 상성 실수",`${e.effectiveHits} / ${e.badHits}`],["받은 피해",Math.round(e.damageTaken)]];if(a.querySelector(".stats").innerHTML=r.map(([o,l])=>`<span>${o}</span><span>${l}</span>`).join(""),!t){const o=n?n.standoff?"일대일 대치 — 누르고 있다가 적이 움직이는 순간 뗀다":n.arrow?"화살 — 링이 닿을 때 방패, 또는 옆으로 회피":n.grade==="red"?"빨간 링 — 링이 닿을 때 방패 + 회피(흘리기), 또는 회피":n.grade==="blue"?"파란 링 — 막지 말고 링이 닿는 순간 방패로 튕기기":"흰 링 — 방패를 들고 있기만 해도 막힌다":"";a.querySelector(".cause").innerHTML=n?`<b>${n.by}</b>에게 쓰러졌다<br><small>${o}</small>`:"칼끝은 한 치 차이로 갈린다.",a.querySelector(".easier").style.display=s>=2&&this.settings.difficulty!=="easy"?"":"none"}a.classList.add("on"),this.focusMain(a)}}const xb=new C,_b=new C,Ko=new C,$o=new C,yb={active:!1,key:0,color:0,intensity:1,maxSpeed:45},br=new C,ti=(i=0,t=0,e=0)=>new C(i,t,e);class Mb{renderer;pixel;scene=new $f;env;cam;devices;sfx=new db;hud;menus;world;views=new Map;arrowMeshes=new Map;sparks=new ZM;embers=new yf(700,!0);mist=new yf(900,!1);rings=new JM;timing=new KM;starMeshes=[];starNext=0;decals=new QM;glintTex=tb();state="title";mode="campaign";settings;last=performance.now();time=0;resultTimer=-1;resultWin=!1;falls=0;coached=!1;helpTimer=30;cues=[];cineSubjects=null;whooshes=[];eventQueue=[];clockWorld=null;lastClock=0;lessons=new Set;debugHold=!1;debugCam=null;clickHint;touch;constructor(t){this.settings=wb(),this.renderer=new R_({antialias:!1,powerPreference:"high-performance"}),this.pixel=new GM(this.renderer),t.appendChild(this.renderer.domElement),this.env=Xu(this.scene,this.renderer,{arenaRadius:W.arenaRadius,quality:this.settings.quality}),this.envQuality=this.settings.quality,this.cam=new HM(1),this.scene.add(this.sparks.mesh,this.embers.points,this.mist.points,this.rings.group,this.decals.mesh,this.timing.group);const e=oe(9,9,(n,s)=>Math.abs(n-4)+Math.abs(s-4)<2||n===4||s===4?16777215:0);for(let n=0;n<6;n++){const s=new jf(new ed({map:e,color:16773324,blending:Us,depthTest:!1,transparent:!0}));s.visible=!1,s.renderOrder=40,this.starMeshes.push(s),this.scene.add(s)}this.devices=new eb(this.renderer.domElement),this.touch=new nb(document.body,()=>{this.devices.lastDevice="touch",this.hud.setHelpVisible(!1)}),this.devices.touch=this.touch,this.touch.onPause=()=>this.devices.pausePressed.v=!0,document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause()}),this.hud=new pb(document.body),this.clickHint=document.createElement("div"),this.clickHint.className="click-hint",this.clickHint.textContent="화면을 클릭하면 마우스로 카메라를 돌릴 수 있습니다 · H: 조작 도움말 · Esc: 일시정지",document.body.appendChild(this.clickHint),this.menus=new vb(document.body,{start:n=>this.start(n),resume:()=>this.resume(),restart:()=>{this.falls=0,this.start(this.mode)},retry:()=>this.start(this.mode,Math.max(0,this.world.waves?.index??0)),title:()=>this.toTitle(),settingsChanged:n=>this.applySettings(n),spawn:n=>this.practiceSpawn(n),clearEnemies:()=>this.practiceClear(),toggleInvincible:()=>(this.world.settings.invincible=!this.world.settings.invincible,this.world.settings.invincible),click:()=>{this.sfx.unlock(),this.sfx.play("uiSelect")}},this.settings),window.addEventListener("keydown",n=>{this.sfx.unlock(),(n.code==="KeyH"||n.code==="F1")&&(n.preventDefault(),this.hud.toggleHelp())}),window.addEventListener("pointerdown",()=>this.sfx.unlock()),window.addEventListener("resize",()=>this.resize()),this.resize(),this.world=this.makeTitleWorld(),this.applySettings(this.settings),this.hud.setHelpVisible(!1),requestAnimationFrame(this.loop),window.__game=this,window.__wog={MOVES:Vr,T:W,emptyInput:ud,startEnemyAttack:Za}}makeTitleWorld(){const t=new zu(99);t.mode="intermission",t.player.pos={x:-2.6,z:0},t.player.yaw=Math.PI/2,t.player.set("standoff",1/0);const e=t.spawn("ronin",{x:2.6,z:0},-Math.PI/2);return e.brain.aware=!1,this.resetViews(),t}resetViews(){for(const t of this.views.values())this.removeView(t);this.views.clear();for(const t of this.arrowMeshes.values())this.scene.remove(t);this.arrowMeshes.clear(),this.hud.clear(),this.cues.length=0,this.whooshes.length=0,this.eventQueue.length=0,this.cineSubjects=null,this.focusId=null,this.timing.clear()}start(t,e=0){this.sfx.unlock(),this.mode=t,this.resetViews(),this.decals.clear();const n=new zu(Math.floor(Math.random()*1e9));if(n.player.pos={x:0,z:-7},n.player.yaw=0,this.world=n,this.applySettings(this.settings),t==="campaign")n.waves=new Py,n.waves.start(n,e);else{const s=n.spawn("dummy",{x:0,z:-3.5},Math.PI);s.brain.aware=!1,this.hud.showWave("수련장","왼쪽 버튼으로 적을 불러내 연습하라",3)}this.cam.reset(0,ti(n.player.pos.x,0,n.player.pos.z)),this.state="play",this.resultTimer=-1,this.menus.hide(),this.menus.showPractice(t==="practice"),t==="practice"&&(this.falls=0),this.devices.capture(),this.hud.renderHelp(!1),this.hud.setHelpVisible(!0),this.helpTimer=t==="practice"?30:9,this.sfx.startAmbience(),this.hud.showTip("타이밍 링","적이 공격하면 링이 조여든다. <b>안쪽 원에 닿는 순간</b> 방패를 올리면 튕겨낸다. 계속 들고 있어도 막는다.",8)}resume(){this.state="play",this.menus.hide()}toTitle(){this.state="title",this.falls=0,this.cam.endCinematic(),this.world=this.makeTitleWorld(),this.menus.showTitle(),this.menus.showPractice(!1),this.hud.setHelpVisible(!1),this.devices.releasePointer()}pause(){this.state==="play"&&(this.state="pause",this.menus.showPause(),this.devices.releasePointer())}applySettings(t){this.settings={...t},Sb(t);const e=this.world;ky(e,t.difficulty),document.body.classList.toggle("kurosawa",t.kurosawa),this.cam.sensitivity=.0024*t.sensitivity,this.sfx.setMasterVolume(t.volume),this.decals.mesh.visible=t.blood,this.envQuality!==t.quality&&(this.env.dispose(),this.env=Xu(this.scene,this.renderer,{arenaRadius:W.arenaRadius,quality:t.quality}),this.envQuality=t.quality,this.resize()),this.envQuality=t.quality}envQuality=zh.quality;practiceSpawn(t){if(this.mode!=="practice")return;const e=this.world.player,n=e.yaw+(Math.random()-.5)*1.2,s={x:e.pos.x+Math.sin(n)*7,z:e.pos.z+Math.cos(n)*7},a=Math.hypot(s.x,s.z);a>W.arenaRadius-2&&(s.x*=(W.arenaRadius-2)/a,s.z*=(W.arenaRadius-2)/a);const r=this.world.spawn(t,s);t==="dummy"&&(r.brain.aware=!1),this.world.emit({type:"text",text:r.arch.name,sub:r.arch.tip,style:"info",id:r.id})}practiceClear(){for(const t of this.world.enemies())t.hp=0;this.world.removeCorpses()}resize(){const t=window.innerWidth,e=window.innerHeight,n=Math.max(1,Math.min(1.7,e/t*.8));this.pixel.resize(t,e,(this.envQuality==="high"?360:240)*n),this.cam.camera.aspect=this.pixel.width/this.pixel.height,this.cam.camera.updateProjectionMatrix(),this.embers.setViewportHeight(this.pixel.height),this.mist.setViewportHeight(this.pixel.height)}loop=t=>{requestAnimationFrame(this.loop);const e=Math.min(.05,(t-this.last)/1e3);this.last=t,this.time+=e,this.frame(e)};frame(t){let e=this.world;this.devices.pausePressed.v&&(this.devices.pausePressed.v=!1,this.state==="play"?this.pause():this.state==="pause"&&this.resume());const{frame:n,lookDX:s,lookDY:a}=this.devices.sample(this.cam.yaw,t);if(this.devices.menu){const _=this.menus.anyOpen;this.menus.anyOpen&&this.menus.nav(this.devices.menu),this.devices.menu=null,(this.world!==e||_)&&(n.pressed={},n.held={},n.released={},e=this.world)}this.hud.device!==this.devices.lastDevice&&(this.hud.device=this.devices.lastDevice,this.hud.renderHelp());const r=ti(),o=ti();if(this.cam.aimRay(r,o),n.aimOrigin={x:r.x,y:r.y,z:r.z},n.aimDir={x:o.x,y:o.y,z:o.z},this.state==="play"&&!this.debugHold){if(this.cam.look2(s,a),this.coachFirstBlow(e,n.pressed.guard===!0||n.held.guard===!0),e.update(t,n),this.helpTimer>0){const _=e.mode!=="standoff"&&e.enemies().some(f=>f.alive&&f.arch?.id!=="dummy"&&f.distTo(e.player)<6);this.helpTimer=_?0:this.helpTimer-t,this.helpTimer<=0&&this.hud.setHelpVisible(!1)}}else this.state==="title"&&e.update(t,{...n,pressed:{},released:{},held:{}});for(const _ of e.drainTimedEvents())this.eventQueue.push(_);const l=e.displayTick+1e-6;for(;this.eventQueue.length&&this.eventQueue[0].tick<=l;){const _=this.eventQueue.shift();this.onEvent(_.ev,_.tick)}this.resultTimer>0&&(this.resultTimer-=t)<=0&&(this.state="result",this.falls=this.resultWin?0:this.falls+1,this.menus.showResult(this.resultWin,e.stats,e.lastBlow,this.falls),this.devices.releasePointer());const c=e.simClock,h=this.debugHold?t:this.clockWorld===e?Math.max(0,Math.min(.1,c-this.lastClock)):0;this.clockWorld=e,this.lastClock=c,this.syncViews(h,t),this.runCues(),this.syncProjectiles(),this.sparks.update(h),this.embers.update(h),this.mist.update(h),this.rings.update(h,this.cam.camera);for(const _ of this.starMeshes)_.visible&&(_.userData.life-=t,_.visible=_.userData.life>0,_.scale.setScalar(_.userData.size*(.45+_.userData.life/.07*.75)));this.decals.update(h);const d=this.views.get(e.player.id),u=d?d.char.root.position.clone():ti(),m=[...this.views.values()].slice(0,8).map(_=>_.char.root.position);if(this.env.update(this.time,t*Math.max(.25,e.timeScale),u,m,this.cam.camera.position),this.state==="title")this.titleCamera(t);else{const _=e.get(e.ps.lockTarget),f=_&&_.targetable?this.views.get(_.id)?.char.root.position??null:null,p=e.liveEnemies().filter(y=>y.distTo(e.player)<9).length,v=n.move.x||n.move.z?ti(n.move.x,0,n.move.z):null,E=this.duelFocus();if(e.settings.fan=.95+1.45*Math.max(0,Math.min(1,(this.cam.camera.aspect-.5)/.9)),e.mode==="standoff"){const y=e.get(e.standoff.leaderId);y&&d&&this.cam.cinematic(u,this.views.get(y.id)?.char.root.position??u,"standoff",.2)}this.trackCinematic(),this.cam.update(this.state==="pause"?0:t,u,{aiming:e.player.is("aim"),lockTarget:f,crowd:p,moveDir:v,slowmo:e.timeScale<.9,threat:E})}if(this.debugCam){const _=this.cam.camera;_.position.copy(this.debugCam.pos),_.lookAt(this.debugCam.look),_.fov=this.debugCam.fov??45,_.updateProjectionMatrix()}document.body.classList.toggle("cine",this.cam.inCinematic||e.mode==="standoff"),document.body.classList.toggle("title",this.state==="title"),this.touch.setVisible(this.state==="play"),this.clickHint.style.display=this.state==="play"&&!this.devices.locked&&this.devices.lastDevice==="kbm"&&!this.touch.active?"":"none",this.sfx.setTimeScale(e.timeScale);const g=e.ps;this.sfx.setDrawTension(e.player.is("aim")&&g.draw>0?Gr(g.draw,g.arrowType).amount:null),this.cam.camera.updateMatrixWorld(),this.timing.update(e,this.cam.camera,this.pixel.height,_=>{const f=this.views.get(_);return f?_b.copy(f.char.root.position).setY(Math.max(0,f.anim.pose.pelvis.y-1)*f.char.root.scale.y):null},t),this.state!=="title"&&this.hud.update(e,this.cam.camera,window.innerWidth,window.innerHeight,t,_=>this.timing.active(_)),this.pixel.render(this.scene,this.cam.camera)}duelFocus(){const t=this.world,e=t.player;let n=null,s=9;for(const l of t.liveEnemies()){if(!l.targetable||l.arch?.id==="dummy")continue;const c=l.distTo(e);c<s&&(s=c,n=l)}const a=this.focusId!==null?t.get(this.focusId):null,o=!!a&&a.alive&&a.targetable&&a.distTo(e)<10&&(!n||a.distTo(e)<s+2.5)?a:n;return this.focusId=o?o.id:null,o?this.views.get(o.id)?.char.root.position??null:null}focusId=null;titleCamera(t){const e=this.time*.05,n=this.cam.camera;n.position.set(Math.sin(e)*1.5+.5,1.25,-7.5+Math.cos(e)*.5),n.lookAt(0,1.2,0),n.fov=40,n.updateProjectionMatrix()}viewFor(t){let e=this.views.get(t.id);if(e)return e;const n=t.isPlayer?"player":t.arch.id,s=new sM(n,this.glintTex),a=new _f(t.isPlayer?16773328:14211288),r=n==="duelist"?new _f(14211288):null;return this.scene.add(s.root,a.mesh),r&&this.scene.add(r.mesh),e={f:t,char:s,anim:new EM(n),trail:a,trailL:r,flash:0,lastFlash:0,flashColor:16777215,fade:1},this.views.set(t.id,e),e}removeView(t){this.scene.remove(t.char.root,t.trail.mesh),t.char.dispose(),t.trail.dispose(),t.trailL&&(this.scene.remove(t.trailL.mesh),t.trailL.dispose())}syncViews(t,e){const n=this.world,s=n.alpha,a=new Set;for(const r of n.fighters){a.add(r.id);const o=this.viewFor(r),l=r.prevPos.x+(r.pos.x-r.prevPos.x)*s,c=r.prevPos.z+(r.pos.z-r.prevPos.z)*s;let h=r.yaw-r.prevYaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;const d=o.anim.drawYaw(r.prevYaw+h*s,Math.max(t,e*.5),!r.is("free","guard","aim","dodge")),u=o.anim.update(r,n,s,t,xb.set(l,0,c),d);o.char.root.position.set(l,0,c),o.char.root.rotation.y=d+u.bodyYaw,o.char.root.scale.setScalar(r.size),o.char.applyPose(u,r.speed,t),r.phase===2&&o.char.shatterArmor(),o.char.setHealth(r.isPlayer&&r.alive?1:r.hp/r.maxHp),r.hitFlash>o.lastFlash&&(o.flash=1),o.lastFlash=r.hitFlash,o.flash=Math.max(0,o.flash-e*20);const m=r.is("broken"),g=!r.isPlayer&&r.is("guard")&&r.act.value===1;m?o.char.setFlash(.25+Math.sin(this.time*14)*.15,16720384):g&&o.flash<.2?o.char.setFlash(.14+Math.sin(this.time*9)*.08,8373503):o.char.setFlash(o.flash*.2,o.flashColor);const _=r.is("attack")&&r.act.move?.id==="du_kunai";o.char.weapon.scale.setScalar(_?r.act.t<r.act.move.startup?.42:.001:1),o.char.setFade(this.seeThrough(r,o,e)),o.char.setGlint(r.glint?.color??null,r.glint?r.glint.t+s:0),r.burning>0&&t>0&&Math.random()<.7&&this.embers.emit(ti(l,.4+Math.random()*1.2,c),2,{color:Math.random()<.5?16742938:16760906,speed:.6,size:.09,life:.6,gravity:-2,up:1,jitter:.5}),this.updateTrail(o,r,t);for(const f of o.anim.landings)this.onLanding(r,f)}for(const[r,o]of this.views)a.has(r)||(this.removeView(o),this.views.delete(r))}updateTrail(t,e,n){const s=AM(e,this.world,t.anim,yb);t.trail.setColor(s.color,s.intensity),t.char.bladeWorld(Ko,$o),t.trail.update(Ko,$o,s.active,n,s.key,s.maxSpeed),t.trailL&&(t.char.bladeWorld(Ko,$o,!0),t.trailL.setColor(s.color,s.intensity),t.trailL.update(Ko,$o,s.active,n,s.key,s.maxSpeed))}seeThrough(t,e,n){let s=1;const a=this.views.get(this.world.player.id),r=this.world.player.act,o=this.cam.inCinematic;if(!t.isPlayer&&a&&this.state==="play"&&!(o&&t.id===r.targetId)){const l=this.cam.camera.position,c=br.copy(a.char.root.position),h=o&&r.targetId!==void 0?this.views.get(r.targetId):void 0;h&&c.lerp(h.char.root.position,.5);const d=e.char.root.position,u=c.x-l.x,m=c.z-l.z,g=Math.hypot(u,m)||1,_=((d.x-l.x)*u+(d.z-l.z)*m)/g,f=Math.abs((d.x-l.x)*m-(d.z-l.z)*u)/g;_>-.3&&_<g-.55&&f<(o?1.3:.75)+.5*(1-_/g)&&(s=o?.15:t.is("attack")?.6:.3)}return e.fade+=Math.max(-n*(o?14:6),Math.min(n*6,s-e.fade)),e.fade}onLanding(t,e){t.isPlayer?this.play("footstep",void 0,.25+.5*e.strength,.9+Math.random()*.2):e.strength>.6&&this.play("footstep",e.pos,.3*e.strength,.8+Math.random()*.2),e.strength>.45&&this.mist.emit(br.copy(e.pos).setY(.05),2,{color:Math.random()<.5?9676892:6061890,speed:1.3,size:.045,life:.45,gravity:6,up:1.2}),e.strength>.7&&this.embers.emit(br.copy(e.pos).setY(.04),5,{color:12101752,speed:.7,size:.06,life:.3,up:.5,grow:.12,alpha:.8})}runCues(){for(let t=this.whooshes.length-1;t>=0;t--){const e=this.whooshes[t],n=this.world.get(e.id);(!n||n.serial!==e.serial&&this.world.tick-n.act.t<e.contactTick)&&e.h.stop(),(!n||n.serial!==e.serial||this.world.tick>=e.contactTick)&&this.whooshes.splice(t,1)}for(let t=this.cues.length-1;t>=0;t--){const e=this.cues[t],n=this.world.get(e.id);if(!n||n.serial!==e.serial){this.cues.splice(t,1);continue}il(n,this.world)>=e.t&&(this.cues.splice(t,1),e.fire())}}trackCinematic(){const t=this.cineSubjects;if(!t)return;const e=this.world,n=e.get(t.a),s=e.get(t.b),a=n?this.views.get(n.id):void 0,r=s?this.views.get(s.id):void 0;if(!(this.cam.style===(t.kind==="issen"?"issen":t.fk==="flow"?"flow":"finisher"))){this.cineSubjects=null;return}if(!n||!s||!a||!r||!this.cam.inCinematic){this.cam.inCinematic&&this.cam.releaseCinematic(),this.cineSubjects=null;return}let l=0,c=!1,h=null;if(t.kind==="finisher"){c=n.serial!==t.serial;const d=t.fk==="slash"||t.fk==="thrust"||t.fk==="flow"?fs[t.fk]:null;if(d&&!c){const u=il(n,e);l=zc((u-(d.release-8))/8)*(1-zc((u-d.holdEnd)/10)),h=u/d.dur}}else{const d=s.act.kind==="finished"?il(s,e):1/0,u=Li.victimFreeze+12;c=n.serial!==t.serial&&d>=u,l=Number.isFinite(d)?zc((d-Li.victimFreeze+6)/6)*.7:0,h=Number.isFinite(d)?Math.min(1,d/u):1}if(c){this.cam.releaseCinematic(),this.cineSubjects=null;return}br.copy(r.char.root.position).setY(1.15*s.size),this.cam.track(a.char.root.position,r.char.root.position,br,l,h)}syncProjectiles(){const t=this.world,e=new Set;for(const n of t.projectiles){e.add(n.id);let s=this.arrowMeshes.get(n.id);if(s||(s=bb(n),this.scene.add(s),this.arrowMeshes.set(n.id,s)),n.stuck&&n.stuckTo!==void 0&&n.stuckOffset){const a=t.get(n.stuckTo),r=a?this.views.get(a.id):void 0;if(!a||!r){s.visible=!1;continue}const o=n.stuckOffset,l=r.char.root,c=l.rotation.y,h=Math.cos(c),d=Math.sin(c),u=a.alive?o.y:Math.min(o.y,.35);s.position.set(l.position.x+o.x*h+o.z*d,u,l.position.z-o.x*d+o.z*h),s.rotation.set(0,c+o.yaw,0),s.rotateX(.25)}else if(n.stuck)s.position.set(n.pos.x,n.pos.y,n.pos.z);else{const a=t.alpha;s.position.set(n.prevPos.x+(n.pos.x-n.prevPos.x)*a,n.prevPos.y+(n.pos.y-n.prevPos.y)*a,n.prevPos.z+(n.pos.z-n.prevPos.z)*a);const r=ti(n.vel.x,n.vel.y,n.vel.z).normalize();s.quaternion.setFromUnitVectors(ti(0,0,1),r),n.arrowType==="fire"&&Math.random()<.8&&this.embers.emit(s.position,1,{color:16747050,speed:.3,size:.08,life:.35,gravity:-1})}s.visible=!0}for(const[n,s]of this.arrowMeshes)e.has(n)||(this.scene.remove(s),this.arrowMeshes.delete(n))}at(t,e=1.2){const n=t!==void 0?this.views.get(t):void 0;return n?n.char.root.position.clone().setY(e):ti(0,e,0)}play(t,e,n=1,s=1){if(!e)return this.sfx.play(t,{volume:n,pitch:s});const a=this.cam.camera,r=e.clone().sub(a.position),o=r.length(),l=ti(1,0,0).applyQuaternion(a.quaternion),c=Math.max(-1,Math.min(1,r.dot(l)/Math.max(1,o)))*.8;return this.sfx.play(t,{volume:n/(1+Math.max(0,o-4)/9),pan:c,pitch:s})}reactHit(t,e,n,s,a=!1){const r=this.world,o=r.get(e),l=r.get(t),c=o?this.views.get(o.id):void 0;if(!o||!l||!c)return;const h=o.pos.x-l.pos.x,d=o.pos.z-l.pos.z,u=Math.hypot(h,d)||1,m=Math.cos(o.yaw),g=Math.sin(o.yaw);let _=0,f=0;const p=l.act.kind==="gale"?Vr.r_gale:l.act.kind==="attack"?l.act.move:void 0,v=this.views.get(l.id);if(p&&v){const E=v.anim.sweepSign(p);f=v.anim.liftSign(p);const y=Math.cos(l.yaw)*E,M=-Math.sin(l.yaw)*E;_=y*m-M*g}this.settings.blood&&!a&&c.char.bloody(Math.sign(h*m-d*g)||(Math.random()<.5?-1:1),s?7:4),c.anim.onHit(o,(h*m-d*g)/u,(h*g+d*m)/u,_,n,s,f)}star(t,e){const n=this.starMeshes[this.starNext=(this.starNext+1)%this.starMeshes.length];n.userData.life=.07,n.userData.size=e,n.position.copy(t),n.material.rotation=Math.random()*Math.PI,n.visible=!0}blood(t,e,n,s=!1){if(!this.settings.blood){this.embers.emit(t,Math.ceil(e/2),{color:16773328,speed:2.5,size:.05,life:.4});return}n&&(t=t.clone().addScaledVector(n,.16)),this.mist.emit(t,e,{color:7997960,speed:s?5.5:3.2,size:s?.1:.075,life:.7,gravity:9,drag:.8,up:.4,dir:n,spread:n?.35:1,alpha:.95}),this.mist.emit(t,Math.ceil(e/2),{color:12590618,speed:s?5.2:3.4,size:s?.075:.06,life:.26,gravity:7,drag:1.2,up:.3,dir:n,spread:.4,grow:-.08}),(s||Math.random()<.35)&&this.decals.add(t.x+(n?.x??0)*.8,t.z+(n?.z??0)*.8,s?1.5:.7+Math.random()*.5)}lesson(t,e,n){this.lessons.has(t)||this.state!=="play"||(this.lessons.add(t),this.hud.showTip(e,n,8))}coachFirstBlow(t,e){if(this.hud.coach=!1,!(this.coached||!t.waves||!t.settings.forgiving||t.waves.index>0)){if(t.stats.deflects>0||t.lastBlow){this.coached=!0;return}for(const n of t.enemies()){const s=qr(t,n);if(!(s===null||s>15||n.distTo(t.player)>4)){e?this.coached=!0:(t.slowmo(.22,.04),this.hud.coach=!0);return}}}}teach(t){const e=this.world.player.id;switch(t.type){case"glint":t.color==="blue"?this.lesson("blue","파란 링","막을 수 없는 공격. 링이 안쪽 원에 닿을 때 방패를 눌러 튕겨내라."):this.lesson("red","빨간 링","막을 수도 튕길 수도 없다. 링이 닿을 때 방패를 든 채 회피 = 흘리기, 또는 옆으로 회피.");break;case"deflect":t.defender===e&&!t.arrow?this.lesson("hajiki","튕기기 일섬","튕겨낸 직후 곧바로 공격하면 반동에 빠진 적을 일격에 벤다."):t.defender!==e&&this.lesson("parry","적의 튕기기","튕기기 자세의 적에게 가벼운 공격은 튕겨난다. 길게 눌러 강공격하거나 방패 치기로 깨라.");break;case"postureBreak":this.lesson("finisher","피니쉬","무너진 적 앞에서 베기 = 일도양단, 찌르기 = 심장 관통. 약점 버튼으로 마무리하면 결의를 더 얻는다.");break;case"flow":this.lesson("flow","흘려베기","흘려낸 적은 등을 드러낸다. 바로 공격하라.");break;case"bounce":case"haft":case"evade":this.lesson("matchup","상성","적 머리 위의 약점 표시를 보라. 방패·갑주엔 찌르기, 창·쌍검엔 베기.");break;case"resolve":t.total>=2&&this.lesson("gale","결의","결의 2칸: 베기+찌르기 동시(질풍참)로 여럿을 한 번에 무너뜨린다. 1칸: 회복.");break}}onEvent(t,e=this.world.tick){this.teach(t);const n=this.world,s=n.player.id,a=(r,o=1.25)=>ti(r.x,o,r.z);switch(t.type){case"swing":{const r=n.get(t.id),o=t.id===s,l=t.move,c=o?l.type==="thrust"?"swingThrust":l.heavy||l.finale?"swingHeavy":l.type==="blunt"?"dodge":"swingLight":"swingEnemy",h=r?.act.kind==="gale",d=e+(l.projectile||h?0:xd(l)),u=!!r&&r.act.kind==="attack"&&r.act.move===l;if(r&&!u&&!h&&n.tick-r.act.t<d)break;const m=this.play(c,r?this.at(r.id):void 0,o?.9:.8,.9+Math.random()*.2);m&&r&&u&&n.tick<d&&this.whooshes.push({id:r.id,serial:r.serial,contactTick:d,h:m});break}case"hit":{this.reactHit(t.attacker,t.target,t.atkType,t.heavy);const r=a(t.pos,1.25),o=n.get(t.target),l=o?this.at(o.id).sub(this.at(t.attacker)).setY(.2).normalize():void 0;if(t.target===s)this.play(t.heavy?"hitHeavy":"hitFlesh",r,1),this.hud.pulse("hurt",t.heavy?.9:.6),this.cam.shake(t.heavy?.55:.35),this.blood(r,10,l);else{const c=t.result==="effective";this.play(t.lethal?"kill":c?"hitEffective":t.heavy?"hitHeavy":"hitFlesh",r,1),t.lethal&&this.play("hitHeavy",r,.9),this.star(o&&l?this.at(o.id).setY(1.25*o.size).addScaledVector(l,-.2):r,t.lethal?.95:c||t.heavy?.7:.5),t.result!=="glance"&&this.blood(r,t.lethal?26:c?16:10,l,t.lethal),this.cam.shake(t.lethal?.35:c||t.heavy?.25:.14),c&&this.sparks.burst(r,6,16773824,5,{life:.2}),t.lethal&&(this.cam.fovKick=2)}break}case"bounce":this.sparks.burst(a(t.pos,1.2),26,16760928,7),this.play("bounce",a(t.pos)),this.cam.shake(.35);break;case"glance":this.sparks.burst(a(t.pos,1.2),16,16777215,5),this.play("glance",a(t.pos));break;case"haft":this.mist.emit(a(t.pos,1.2),10,{color:6965802,speed:3,size:.05,life:.5,gravity:8}),this.play("haft",a(t.pos)),this.cam.shake(.2);break;case"evade":this.embers.emit(this.at(t.id,.2),8,{color:13219988,speed:1.2,size:.25,life:.5,grow:.6,alpha:.35}),this.play("dodge",this.at(t.id));break;case"graze":{this.reactHit(t.attacker,t.target,"slash",!1,!0),this.sparks.burst(a(t.pos,1.3),5,16769184,3,{life:.18}),this.play("block",a(t.pos),.35);break}case"block":{const r=this.views.get(t.attacker),o=n.get(t.attacker);r&&o&&r.anim.onBlocked(o)}this.sparks.burst(a(t.pos,1.3),t.enemy?10:14,16769184,4),this.play("block",a(t.pos)),this.cam.shake(.12);break;case"guardBreak":this.sparks.burst(a(t.pos,1.3),30,16765056,7),this.play("guardBreak",a(t.pos)),this.cam.shake(.45);break;case"deflect":{const r=a(t.pos,1.35);if(t.arrow){this.sparks.burst(r,18,16774352,6),this.play("arrowBlock",r),this.play("deflect",r,.6,1.3);break}this.sparks.burst(r,46,16774352,9,{life:.45}),this.sparks.burst(r,20,16756800,5,{life:.3}),this.rings.spawn(r,16773312,.3,.7,!1),this.play("deflect",r,1),this.cam.shake(.3),this.cam.fovKick=3,this.hud.pulse("flash",.18);break}case"flow":{const r=a(t.pos,1.3);this.embers.emit(r,24,{color:10479871,speed:3,size:.07,life:.5,drag:3}),this.sparks.burst(r,12,12579071,5),this.play("flow",r),this.cam.fovKick=3;break}case"issen":{const r=a(t.pos,1.2);this.hud.pulse("flash",.85),this.rings.spawn(r.clone().setY(.05),16777215,.6,4.5),this.rings.spawn(r,16774880,.35,1.2,!1),this.play("issen",r),this.cam.shake(.35);const o=this.at(t.performer),l=this.at(t.victim);this.cam.cinematic(o,l,"issen",1,3);const c=n.get(t.performer);c&&n.mode!=="standoff"&&(this.cineSubjects={a:t.performer,b:t.victim,kind:"issen",serial:c.serial}),this.env.gust(1);const h=n.get(t.victim);h&&this.cues.push({id:h.id,serial:h.serial,t:Li.victimFreeze,fire:()=>this.blood(this.at(t.victim,1.2),30,void 0,!0)});break}case"perfectDodge":this.embers.emit(this.at(t.id,1),20,{color:12577023,speed:1.2,size:.08,life:.6,jitter:.8}),this.play("perfectDodge",this.at(t.id));break;case"postureBreak":{const r=a(t.pos,1.3);this.rings.spawn(r,16738874,.45,1,!1),this.sparks.burst(r,24,16752720,6),this.play("postureBreak",r),this.cam.shake(.3);break}case"finisherStart":{const r=this.at(t.performer),o=this.at(t.victim),l=fs[t.kind].dur;this.cam.cinematic(r,o,t.kind==="flow"?"flow":"finisher",l/60*1.15,l/60*4);const c=n.get(t.performer);c&&(this.cineSubjects={a:t.performer,b:t.victim,kind:"finisher",serial:c.serial,fk:t.kind}),this.play("finisher",o,.9);break}case"finisherImpact":{const r=a(t.pos,1.25),o=this.at(t.victim).sub(this.at(t.performer)).setY(.3).normalize();this.blood(r,44,t.kind==="thrust"?o:o.clone().applyAxisAngle(ti(0,1,0),1.2),!0),this.play("finisherImpact",r),this.cam.shake(.4),this.env.gust(.8),this.hud.pulse("flash",.12);break}case"kill":n.liveEnemies().length===0&&n.mode==="combat"&&this.mode==="campaign"&&!this.cam.inCinematic&&this.cam.cinematic(this.at(t.killer),this.at(t.victim),"killcam",1.3);break;case"cue":this.play("cue",this.at(t.id),1,t.grade==="red"?.6:t.grade==="blue"?1.25:1);break;case"glint":this.play(t.color==="blue"?"glintBlue":"glintRed",this.at(t.id),1);break;case"arrowFire":t.owner===s?this.play(t.perfect?"bowPerfect":"bowRelease",void 0,1):this.play("arrowWhiz",this.at(t.owner),.8);break;case"arrowHit":{const r=ti(t.pos.x,t.pos.y,t.pos.z);this.play(t.blocked?"arrowBlock":t.headshot?"arrowHeadshot":"arrowHit",r),!t.blocked&&t.dmg>0?this.blood(r,t.headshot?18:8):this.mist.emit(r,6,{color:6965802,speed:2,size:.04,life:.4,gravity:8}),t.headshot&&(this.cam.fovKick=2);break}case"arrowMiss":this.mist.emit(ti(t.pos.x,.05,t.pos.z),5,{color:9075290,speed:1,size:.12,life:.5,grow:.3,alpha:.4});break;case"fear":this.play("fear",this.at(t.id),.7);break;case"resolve":t.amount>=.5&&this.play("resolve",void 0,.6);break;case"heal":this.embers.emit(this.at(t.id,1),30,{color:16769162,speed:.8,size:.07,life:1,gravity:-1.5,jitter:.8}),this.play("heal");break;case"shieldOpen":this.mist.emit(this.at(t.id,1.2),14,{color:6961698,speed:3.5,size:.05,life:.6,gravity:8}),this.play("shieldOpen",this.at(t.id)),this.cam.shake(.25);break;case"armorShatter":{const r=a(t.pos,1.3);this.sparks.burst(r,70,16765040,9,{life:.6}),this.mist.emit(r,30,{color:3805200,speed:5,size:.06,life:1,gravity:9}),this.rings.spawn(r.clone().setY(.05),16752720,.7,4),this.play("armorShatter",r),this.cam.shake(.6),this.hud.showWave("二幕","갑옷이 부서졌다 — 이제 베기가 통한다",2.5);break}case"standoff":t.phase==="begin"?this.play("standoffTension"):t.phase==="feint"?(this.play("swingEnemy",this.at(t.id),.5,.8),this.cam.shake(.12)):t.phase==="strike"?this.play("glintBlue",this.at(t.id)):t.phase==="win"&&this.play("standoffStrike");break;case"text":this.hud.popup(t,n,this.cam.camera,window.innerWidth,window.innerHeight);break;case"wave":this.hud.showWave(t.title,t.subtitle),this.play("waveStart");break;case"waveClear":this.play("waveClear"),this.hud.showWave("승","막을 넘었다 · 화살과 체력을 추슬렀다",2.4);break;case"victory":this.play("victory"),this.resultWin=!0,this.resultTimer=3.2;break;case"defeat":this.play("defeat"),this.resultWin=!1,this.resultTimer=2.6;break;case"gale":this.play("issen",void 0,.6,1.3),this.env.gust(1),this.embers.emit(this.at(t.id,1),40,{color:11071743,speed:4,size:.06,life:.6,jitter:1});break;case"burn":this.play("fireIgnite",this.at(t.id));break}}}function bb(i){const t=new Rn,e=(a,r,o,l,c,h=0)=>{const d=An(a,r,o,cn(l,{emissive:h}));return d.position.z=c,t.add(d),d};if(i.kind==="kunai")return e(.06,.03,.2,13620958,0,4871524),e(.035,.035,.08,2893346,-.13),t;e(.025,.025,.8,15786684,-.4,5589552);const n=i.arrowType==="heavy"?13620958:i.arrowType==="fire"?16742954:11186876,s=i.arrowType==="heavy"?.07:.05;return e(s,s*.6,.1,n,.03,i.arrowType==="fire"?16729088:3159614),e(.09,.02,.14,i.team==="player"?16051932:4867144,-.74),t}function wb(){try{const t=localStorage.getItem("wog.settings");if(t)return{...zh,...JSON.parse(t)}}catch{}const i=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;return{...zh,quality:i||Math.min(window.innerWidth,window.innerHeight)<600?"low":"high"}}function Sb(i){try{localStorage.setItem("wog.settings",JSON.stringify(i))}catch{}}function zc(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}function Eb(i){i.width=256,i.height=256,i.style.width="200vw",i.style.height="200vh",i.style.imageRendering="pixelated";const e=i.getContext("2d");if(!e)return;const n=e.createImageData(256,256),s=()=>{if(document.body.classList.contains("kurosawa")){for(let a=0;a<n.data.length;a+=4){const r=Math.random()*255;n.data[a]=n.data[a+1]=n.data[a+2]=r,n.data[a+3]=255}e.putImageData(n,0,0)}setTimeout(s,70)};s()}function Af(){const i=document.getElementById("app");Eb(document.getElementById("grain")),new Mb(i)}const Rf=window.claude?.hot;Rf?.ready?Rf.ready(Af):Af();

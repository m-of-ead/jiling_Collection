var ol=0,Po=1,cl=2;var ki=1,ll=2,hn=3,yn=0,Ct=1,Gt=2,wn=0,ea=1,Uo=2,Do=3,Fo=4,hl=5,Ln=100,dl=101,fl=102,ul=103,pl=104,bl=200,ml=201,gl=202,vl=203,xr=204,yr=205,xl=206,yl=207,_l=208,Ml=209,wl=210,Sl=211,El=212,Al=213,Tl=214,Wr=0,qr=1,Xr=2,ta=3,Kr=4,Jr=5,Yr=6,Zr=7,No=0,Il=1,Rl=2,Sn=0,Cl=1,kl=2,Pl=3,Qr=4,Ul=5,Dl=6,Fl=7;var Lo=300,la=301,ha=302,$r=303,es=304,Pi=306,na=1e3,Nn=1001,_r=1002,Vt=1003,Nl=1004;var Ui=1005;var $t=1006,ts=1007;var Vn=1008;var tn=1009,Oo=1010,Bo=1011,Wa=1012,ns=1013,Gn=1014,dn=1015,qa=1016,as=1017,is=1018,Xa=1020,zo=35902,jo=35899,Ho=1021,Vo=1022,Wt=1023,Da=1026,Ka=1027,Go=1028,rs=1029,Wo=1030,ss=1031;var os=1033,Di=33776,Fi=33777,Ni=33778,Li=33779,cs=35840,ls=35841,hs=35842,ds=35843,fs=36196,us=37492,ps=37496,bs=37808,ms=37809,gs=37810,vs=37811,xs=37812,ys=37813,_s=37814,Ms=37815,ws=37816,Ss=37817,Es=37818,As=37819,Ts=37820,Is=37821,Rs=36492,Cs=36494,ks=36495,Ps=36283,Us=36284,Ds=36285,Fs=36286;var ui=2300,Mr=2301,gr=2302,Mo=2400,wo=2401,So=2402;var Ll=3200,Ol=3201;var qo=0,Bl=1,En="",Et="srgb",aa="srgb-linear",pi="linear",$e="srgb";var $n=7680;var Eo=519,zl=512,jl=513,Hl=514,Xo=515,Vl=516,Gl=517,Wl=518,ql=519,Ao=35044;var Ko="300 es",Qt=2e3,bi=2001;var _n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,di=Math.PI/180,Fa=180/Math.PI;function Ja(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[a&255]+wt[a>>8&255]+wt[a>>16&255]+wt[a>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function We(a,e,t){return Math.max(e,Math.min(t,a))}function Jo(a,e){return(a%e+e)%e}function ad(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function id(a,e,t){return a!==e?(t-a)/(e-a):0}function fi(a,e,t){return(1-t)*a+t*e}function rd(a,e,t,n){return fi(a,e,1-Math.exp(-t*n))}function sd(a,e=1){return e-Math.abs(Jo(a,e*2)-e)}function od(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function cd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function ld(a,e){return a+Math.floor(Math.random()*(e-a+1))}function hd(a,e){return a+Math.random()*(e-a)}function dd(a){return a*(.5-Math.random())}function fd(a){a!==void 0&&(Uc=a);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ud(a){return a*di}function pd(a){return a*Fa}function bd(a){return(a&a-1)===0&&a!==0}function md(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function gd(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function vd(a,e,t,n,i){let r=Math.cos,s=Math.sin,o=r(t/2),h=s(t/2),l=r((e+n)/2),u=s((e+n)/2),f=r((e-n)/2),b=s((e-n)/2),p=r((n-e)/2),v=s((n-e)/2);switch(i){case"XYX":a.set(o*u,h*f,h*b,o*l);break;case"YZY":a.set(h*b,o*u,h*f,o*l);break;case"ZXZ":a.set(h*f,h*b,o*u,o*l);break;case"XZX":a.set(o*u,h*v,h*p,o*l);break;case"YXY":a.set(h*p,o*u,h*v,o*l);break;case"ZYZ":a.set(h*v,h*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pa(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function It(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:di,RAD2DEG:Fa,generateUUID:Ja,clamp:We,euclideanModulo:Jo,mapLinear:ad,inverseLerp:id,lerp:fi,damp:rd,pingpong:sd,smoothstep:od,smootherstep:cd,randInt:ld,randFloat:hd,randFloatSpread:dd,seededRandom:fd,degToRad:ud,radToDeg:pd,isPowerOfTwo:bd,ceilPowerOfTwo:md,floorPowerOfTwo:gd,setQuaternionFromProperEuler:vd,normalize:It,denormalize:Pa},Ve=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let h=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],b=r[s+0],p=r[s+1],v=r[s+2],m=r[s+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=b,e[t+1]=p,e[t+2]=v,e[t+3]=m;return}if(f!==m||h!==b||l!==p||u!==v){let d=1-o,c=h*b+l*p+u*v+f*m,g=c>=0?1:-1,y=1-c*c;if(y>Number.EPSILON){let M=Math.sqrt(y),E=Math.atan2(M,c*g);d=Math.sin(d*E)/M,o=Math.sin(o*E)/M}let x=o*g;if(h=h*d+b*x,l=l*d+p*x,u=u*d+v*x,f=f*d+m*x,d===1-o){let M=1/Math.sqrt(h*h+l*l+u*u+f*f);h*=M,l*=M,u*=M,f*=M}}e[t]=h,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,s){let o=n[i],h=n[i+1],l=n[i+2],u=n[i+3],f=r[s],b=r[s+1],p=r[s+2],v=r[s+3];return e[t]=o*v+u*f+h*p-l*b,e[t+1]=h*v+u*b+l*f-o*p,e[t+2]=l*v+u*p+o*b-h*f,e[t+3]=u*v-o*f-h*b-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,h=Math.sin,l=o(n/2),u=o(i/2),f=o(r/2),b=h(n/2),p=h(i/2),v=h(r/2);switch(s){case"XYZ":this._x=b*u*f+l*p*v,this._y=l*p*f-b*u*v,this._z=l*u*v+b*p*f,this._w=l*u*f-b*p*v;break;case"YXZ":this._x=b*u*f+l*p*v,this._y=l*p*f-b*u*v,this._z=l*u*v-b*p*f,this._w=l*u*f+b*p*v;break;case"ZXY":this._x=b*u*f-l*p*v,this._y=l*p*f+b*u*v,this._z=l*u*v+b*p*f,this._w=l*u*f-b*p*v;break;case"ZYX":this._x=b*u*f-l*p*v,this._y=l*p*f+b*u*v,this._z=l*u*v-b*p*f,this._w=l*u*f+b*p*v;break;case"YZX":this._x=b*u*f+l*p*v,this._y=l*p*f+b*u*v,this._z=l*u*v-b*p*f,this._w=l*u*f-b*p*v;break;case"XZY":this._x=b*u*f-l*p*v,this._y=l*p*f-b*u*v,this._z=l*u*v+b*p*f,this._w=l*u*f+b*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],h=t[9],l=t[2],u=t[6],f=t[10],b=n+o+f;if(b>0){let p=.5/Math.sqrt(b+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-l)*p,this._z=(s-i)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-h)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(s-i)/p,this._x=(r+l)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,h=t._y,l=t._z,u=t._w;return this._x=n*u+s*o+i*l-r*h,this._y=i*u+s*h+r*o-n*l,this._z=r*u+s*l+n*h-i*o,this._w=s*u-n*o-i*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,b=Math.sin(t*u)/l;return this._w=s*f+this._w*b,this._x=n*f+this._x*b,this._y=i*f+this._y*b,this._z=r*f+this._z*b,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,h=e.w,l=2*(s*i-o*n),u=2*(o*t-r*i),f=2*(r*n-s*t);return this.x=t+h*l+s*f-o*u,this.y=n+h*u+o*l-r*f,this.z=i+h*f+r*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,s=t.x,o=t.y,h=t.z;return this.x=i*h-r*o,this.y=r*s-n*h,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qs.copy(this).projectOnVector(e),this.sub(Qs)}reflect(e){return this.sub(Qs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qs=new V,Dc=new Mn,Oe=class a{constructor(e,t,n,i,r,s,o,h,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,h,l)}set(e,t,n,i,r,s,o,h,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[3],h=n[6],l=n[1],u=n[4],f=n[7],b=n[2],p=n[5],v=n[8],m=i[0],d=i[3],c=i[6],g=i[1],y=i[4],x=i[7],M=i[2],E=i[5],T=i[8];return r[0]=s*m+o*g+h*M,r[3]=s*d+o*y+h*E,r[6]=s*c+o*x+h*T,r[1]=l*m+u*g+f*M,r[4]=l*d+u*y+f*E,r[7]=l*c+u*x+f*T,r[2]=b*m+p*g+v*M,r[5]=b*d+p*y+v*E,r[8]=b*c+p*x+v*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],h=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-n*r*u+n*o*h+i*r*l-i*s*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],h=e[6],l=e[7],u=e[8],f=u*s-o*l,b=o*h-u*r,p=l*r-s*h,v=t*f+n*b+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return e[0]=f*m,e[1]=(i*l-u*n)*m,e[2]=(o*n-i*s)*m,e[3]=b*m,e[4]=(u*t-i*h)*m,e[5]=(i*r-o*t)*m,e[6]=p*m,e[7]=(n*h-l*t)*m,e[8]=(s*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*s+l*o)+s+e,-i*l,i*h,-i*(-l*s+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($s.makeScale(e,t)),this}rotate(e){return this.premultiply($s.makeRotation(-e)),this}translate(e,t){return this.premultiply($s.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$s=new Oe;function Yo(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Na(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Xl(){let a=Na("canvas");return a.style.display="block",a}var Fc={};function La(a){a in Fc||(Fc[a]=!0,console.warn(a))}function Kl(a,e,t){return new Promise(function(n,i){function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let a={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===$e&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$e&&(i.r=Ua(i.r),i.g=Ua(i.g),i.b=Ua(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?pi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return La("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return La("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[aa]:{primaries:e,whitePoint:n,transfer:pi,toXYZ:Nc,fromXYZ:Lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:Nc,fromXYZ:Lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),a}var Xe=xd();function xn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ua(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var xa,wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=Na("canvas")),xa.width=e.width,xa.height=e.height;let i=xa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=xn(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xn(t[n]/255)*255):t[n]=xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,Oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(eo(i[s].image)):r.push(eo(i[s]))}else r=eo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function eo(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?wr.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _d=0,to=new V,Pt=class a extends _n{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=Nn,i=Nn,r=$t,s=Vn,o=Wt,h=tn,l=a.DEFAULT_ANISOTROPY,u=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ja(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case na:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case na:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Lo;Pt.DEFAULT_ANISOTROPY=1;var lt=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,l=h[0],u=h[4],f=h[8],b=h[1],p=h[5],v=h[9],m=h[2],d=h[6],c=h[10];if(Math.abs(u-b)<.01&&Math.abs(f-m)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+b)<.1&&Math.abs(f+m)<.1&&Math.abs(v+d)<.1&&Math.abs(l+p+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,M=(c+1)/2,E=(u+b)/4,T=(f+m)/4,C=(v+d)/4;return y>x&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=T/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=C/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=C/r),this.set(n,i,r,t),this}let g=Math.sqrt((d-v)*(d-v)+(f-m)*(f-m)+(b-u)*(b-u));return Math.abs(g)<.001&&(g=1),this.x=(d-v)/g,this.y=(f-m)/g,this.z=(b-u)/g,this.w=Math.acos((l+p+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Pt(i);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Er=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Jt):Jt.fromBufferAttribute(r,s),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ji.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ji.copy(n.boundingBox)),Ji.applyMatrix4(e.matrixWorld),this.union(Ji)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(si),Yi.subVectors(this.max,si),ya.subVectors(e.a,si),_a.subVectors(e.b,si),Ma.subVectors(e.c,si),Rn.subVectors(_a,ya),Cn.subVectors(Ma,_a),Jn.subVectors(ya,Ma);let t=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Jn.z,Jn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Jn.z,0,-Jn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Jn.y,Jn.x,0];return!no(t,ya,_a,Ma,Yi)||(t=[1,0,0,0,1,0,0,0,1],!no(t,ya,_a,Ma,Yi))?!1:(Zi.crossVectors(Rn,Cn),t=[Zi.x,Zi.y,Zi.z],no(t,ya,_a,Ma,Yi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new V,new V,new V,new V,new V,new V,new V,new V],Jt=new V,Ji=new On,ya=new V,_a=new V,Ma=new V,Rn=new V,Cn=new V,Jn=new V,si=new V,Yi=new V,Zi=new V,Yn=new V;function no(a,e,t,n,i){for(let r=0,s=a.length-3;r<=s;r+=3){Yn.fromArray(a,r);let o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),h=e.dot(Yn),l=t.dot(Yn),u=n.dot(Yn);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>o)return!1}return!0}var Md=new On,oi=new V,ao=new V,Bn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Md.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oi.subVectors(e,this.center);let t=oi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(oi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oi.copy(e.center).add(ao)),this.expandByPoint(oi.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bn=new V,io=new V,Qi=new V,kn=new V,ro=new V,$i=new V,so=new V,ia=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){io.copy(e).add(t).multiplyScalar(.5),Qi.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(io);let r=e.distanceTo(t)*.5,s=-this.direction.dot(Qi),o=kn.dot(this.direction),h=-kn.dot(Qi),l=kn.lengthSq(),u=Math.abs(1-s*s),f,b,p,v;if(u>0)if(f=s*h-o,b=s*o-h,v=r*u,f>=0)if(b>=-v)if(b<=v){let m=1/u;f*=m,b*=m,p=f*(f+s*b+2*o)+b*(s*f+b+2*h)+l}else b=r,f=Math.max(0,-(s*b+o)),p=-f*f+b*(b+2*h)+l;else b=-r,f=Math.max(0,-(s*b+o)),p=-f*f+b*(b+2*h)+l;else b<=-v?(f=Math.max(0,-(-s*r+o)),b=f>0?-r:Math.min(Math.max(-r,-h),r),p=-f*f+b*(b+2*h)+l):b<=v?(f=0,b=Math.min(Math.max(-r,-h),r),p=b*(b+2*h)+l):(f=Math.max(0,-(s*r+o)),b=f>0?r:Math.min(Math.max(-r,-h),r),p=-f*f+b*(b+2*h)+l);else b=s>0?-r:r,f=Math.max(0,-(s*b+o)),p=-f*f+b*(b+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(io).addScaledVector(Qi,b),p}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),i=bn.dot(bn)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=n-s,h=n+s;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,h,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,b=this.origin;return l>=0?(n=(e.min.x-b.x)*l,i=(e.max.x-b.x)*l):(n=(e.max.x-b.x)*l,i=(e.min.x-b.x)*l),u>=0?(r=(e.min.y-b.y)*u,s=(e.max.y-b.y)*u):(r=(e.max.y-b.y)*u,s=(e.min.y-b.y)*u),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),f>=0?(o=(e.min.z-b.z)*f,h=(e.max.z-b.z)*f):(o=(e.max.z-b.z)*f,h=(e.min.z-b.z)*f),n>h||o>i)||((o>n||n!==n)&&(n=o),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,r){ro.subVectors(t,e),$i.subVectors(n,e),so.crossVectors(ro,$i);let s=this.direction.dot(so),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;kn.subVectors(this.origin,e);let h=o*this.direction.dot($i.crossVectors(kn,$i));if(h<0)return null;let l=o*this.direction.dot(ro.cross(kn));if(l<0||h+l>s)return null;let u=-o*kn.dot(so);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class a{constructor(e,t,n,i,r,s,o,h,l,u,f,b,p,v,m,d){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,h,l,u,f,b,p,v,m,d)}set(e,t,n,i,r,s,o,h,l,u,f,b,p,v,m,d){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=i,c[1]=r,c[5]=s,c[9]=o,c[13]=h,c[2]=l,c[6]=u,c[10]=f,c[14]=b,c[3]=p,c[7]=v,c[11]=m,c[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/wa.setFromMatrixColumn(e,0).length(),r=1/wa.setFromMatrixColumn(e,1).length(),s=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),h=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let b=s*u,p=s*f,v=o*u,m=o*f;t[0]=h*u,t[4]=-h*f,t[8]=l,t[1]=p+v*l,t[5]=b-m*l,t[9]=-o*h,t[2]=m-b*l,t[6]=v+p*l,t[10]=s*h}else if(e.order==="YXZ"){let b=h*u,p=h*f,v=l*u,m=l*f;t[0]=b+m*o,t[4]=v*o-p,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-v,t[6]=m+b*o,t[10]=s*h}else if(e.order==="ZXY"){let b=h*u,p=h*f,v=l*u,m=l*f;t[0]=b-m*o,t[4]=-s*f,t[8]=v+p*o,t[1]=p+v*o,t[5]=s*u,t[9]=m-b*o,t[2]=-s*l,t[6]=o,t[10]=s*h}else if(e.order==="ZYX"){let b=s*u,p=s*f,v=o*u,m=o*f;t[0]=h*u,t[4]=v*l-p,t[8]=b*l+m,t[1]=h*f,t[5]=m*l+b,t[9]=p*l-v,t[2]=-l,t[6]=o*h,t[10]=s*h}else if(e.order==="YZX"){let b=s*h,p=s*l,v=o*h,m=o*l;t[0]=h*u,t[4]=m-b*f,t[8]=v*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*f+v,t[10]=b-m*f}else if(e.order==="XZY"){let b=s*h,p=s*l,v=o*h,m=o*l;t[0]=h*u,t[4]=-f,t[8]=l*u,t[1]=b*f+m,t[5]=s*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=o*u,t[10]=m*f+b}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Sd)}lookAt(e,t,n){let i=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Pn.crossVectors(n,Ft),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Pn.crossVectors(n,Ft)),Pn.normalize(),er.crossVectors(Ft,Pn),i[0]=Pn.x,i[4]=er.x,i[8]=Ft.x,i[1]=Pn.y,i[5]=er.y,i[9]=Ft.y,i[2]=Pn.z,i[6]=er.z,i[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[4],h=n[8],l=n[12],u=n[1],f=n[5],b=n[9],p=n[13],v=n[2],m=n[6],d=n[10],c=n[14],g=n[3],y=n[7],x=n[11],M=n[15],E=i[0],T=i[4],C=i[8],S=i[12],_=i[1],I=i[5],U=i[9],D=i[13],L=i[2],W=i[6],j=i[10],J=i[14],B=i[3],te=i[7],ie=i[11],fe=i[15];return r[0]=s*E+o*_+h*L+l*B,r[4]=s*T+o*I+h*W+l*te,r[8]=s*C+o*U+h*j+l*ie,r[12]=s*S+o*D+h*J+l*fe,r[1]=u*E+f*_+b*L+p*B,r[5]=u*T+f*I+b*W+p*te,r[9]=u*C+f*U+b*j+p*ie,r[13]=u*S+f*D+b*J+p*fe,r[2]=v*E+m*_+d*L+c*B,r[6]=v*T+m*I+d*W+c*te,r[10]=v*C+m*U+d*j+c*ie,r[14]=v*S+m*D+d*J+c*fe,r[3]=g*E+y*_+x*L+M*B,r[7]=g*T+y*I+x*W+M*te,r[11]=g*C+y*U+x*j+M*ie,r[15]=g*S+y*D+x*J+M*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],h=e[9],l=e[13],u=e[2],f=e[6],b=e[10],p=e[14],v=e[3],m=e[7],d=e[11],c=e[15];return v*(+r*h*f-i*l*f-r*o*b+n*l*b+i*o*p-n*h*p)+m*(+t*h*p-t*l*b+r*s*b-i*s*p+i*l*u-r*h*u)+d*(+t*l*f-t*o*p-r*s*f+n*s*p+r*o*u-n*l*u)+c*(-i*o*u-t*h*f+t*o*b+i*s*f-n*s*b+n*h*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],h=e[6],l=e[7],u=e[8],f=e[9],b=e[10],p=e[11],v=e[12],m=e[13],d=e[14],c=e[15],g=f*d*l-m*b*l+m*h*p-o*d*p-f*h*c+o*b*c,y=v*b*l-u*d*l-v*h*p+s*d*p+u*h*c-s*b*c,x=u*m*l-v*f*l+v*o*p-s*m*p-u*o*c+s*f*c,M=v*f*h-u*m*h-v*o*b+s*m*b+u*o*d-s*f*d,E=t*g+n*y+i*x+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=g*T,e[1]=(m*b*r-f*d*r-m*i*p+n*d*p+f*i*c-n*b*c)*T,e[2]=(o*d*r-m*h*r+m*i*l-n*d*l-o*i*c+n*h*c)*T,e[3]=(f*h*r-o*b*r-f*i*l+n*b*l+o*i*p-n*h*p)*T,e[4]=y*T,e[5]=(u*d*r-v*b*r+v*i*p-t*d*p-u*i*c+t*b*c)*T,e[6]=(v*h*r-s*d*r-v*i*l+t*d*l+s*i*c-t*h*c)*T,e[7]=(s*b*r-u*h*r+u*i*l-t*b*l-s*i*p+t*h*p)*T,e[8]=x*T,e[9]=(v*f*r-u*m*r-v*n*p+t*m*p+u*n*c-t*f*c)*T,e[10]=(s*m*r-v*o*r+v*n*l-t*m*l-s*n*c+t*o*c)*T,e[11]=(u*o*r-s*f*r-u*n*l+t*f*l+s*n*p-t*o*p)*T,e[12]=M*T,e[13]=(u*m*i-v*f*i+v*n*b-t*m*b-u*n*d+t*f*d)*T,e[14]=(v*o*i-s*m*i-v*n*h+t*m*h+s*n*d-t*o*d)*T,e[15]=(s*f*i-u*o*i+u*n*h-t*f*h-s*n*b+t*o*b)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,o=e.y,h=e.z,l=r*s,u=r*o;return this.set(l*s+n,l*o-i*h,l*h+i*o,0,l*o+i*h,u*o+n,u*h-i*s,0,l*h-i*o,u*h+i*s,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,s=t._y,o=t._z,h=t._w,l=r+r,u=s+s,f=o+o,b=r*l,p=r*u,v=r*f,m=s*u,d=s*f,c=o*f,g=h*l,y=h*u,x=h*f,M=n.x,E=n.y,T=n.z;return i[0]=(1-(m+c))*M,i[1]=(p+x)*M,i[2]=(v-y)*M,i[3]=0,i[4]=(p-x)*E,i[5]=(1-(b+c))*E,i[6]=(d+g)*E,i[7]=0,i[8]=(v+y)*T,i[9]=(d-g)*T,i[10]=(1-(b+m))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=wa.set(i[0],i[1],i[2]).length(),s=wa.set(i[4],i[5],i[6]).length(),o=wa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yt.copy(this);let l=1/r,u=1/s,f=1/o;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=u,Yt.elements[5]*=u,Yt.elements[6]*=u,Yt.elements[8]*=f,Yt.elements[9]*=f,Yt.elements[10]*=f,t.setFromRotationMatrix(Yt),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,i,r,s,o=Qt,h=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-i),b=(t+e)/(t-e),p=(n+i)/(n-i),v,m;if(h)v=r/(s-r),m=s*r/(s-r);else if(o===Qt)v=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(o===bi)v=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=b,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,s,o=Qt,h=!1){let l=this.elements,u=2/(t-e),f=2/(n-i),b=-(t+e)/(t-e),p=-(n+i)/(n-i),v,m;if(h)v=1/(s-r),m=s/(s-r);else if(o===Qt)v=-2/(s-r),m=-(s+r)/(s-r);else if(o===bi)v=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=b,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wa=new V,Yt=new st,wd=new V(0,0,0),Sd=new V(1,1,1),Pn=new V,er=new V,Ft=new V,Oc=new st,Bc=new Mn,en=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],o=i[8],h=i[1],l=i[5],u=i[9],f=i[2],b=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(b,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(b,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(b,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,zc=new V,Sa=new Mn,mn=new st,tr=new V,ci=new V,Ad=new V,Td=new Mn,jc=new V(1,0,0),Hc=new V(0,1,0),Vc=new V(0,0,1),Gc={type:"added"},Id={type:"removed"},Ea={type:"childadded",child:null},oo={type:"childremoved",child:null},yt=class a extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new V,t=new en,n=new Mn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new Oe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tr.copy(e):tr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(ci,tr,this.up):mn.lookAt(tr,ci,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),Sa.setFromRotationMatrix(mn),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Id),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let f=h[l];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(r(e.animations,h))}}if(t){let o=s(e.geometries),h=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),b=s(e.skeletons),p=s(e.animations),v=s(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),b.length>0&&(n.skeletons=b),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function s(o){let h=[];for(let l in o){let u=o[l];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new V(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new V,gn=new V,co=new V,vn=new V,Aa=new V,Ta=new V,Wc=new V,lo=new V,ho=new V,fo=new V,uo=new lt,po=new lt,bo=new lt,Fn=class a{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zt.subVectors(e,t),i.cross(Zt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zt.subVectors(i,t),gn.subVectors(n,t),co.subVectors(e,t);let s=Zt.dot(Zt),o=Zt.dot(gn),h=Zt.dot(co),l=gn.dot(gn),u=gn.dot(co),f=s*l-o*o;if(f===0)return r.set(0,0,0),null;let b=1/f,p=(l*h-o*u)*b,v=(s*u-o*h)*b;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,i,r,s,o,h){return this.getBarycoord(e,t,n,i,vn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,vn.x),h.addScaledVector(s,vn.y),h.addScaledVector(o,vn.z),h)}static getInterpolatedAttribute(e,t,n,i,r,s){return uo.setScalar(0),po.setScalar(0),bo.setScalar(0),uo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(uo,r.x),s.addScaledVector(po,r.y),s.addScaledVector(bo,r.z),s}static isFrontFacing(e,t,n,i){return Zt.subVectors(n,t),gn.subVectors(e,t),Zt.cross(gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Zt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,o;Aa.subVectors(i,n),Ta.subVectors(r,n),lo.subVectors(e,n);let h=Aa.dot(lo),l=Ta.dot(lo);if(h<=0&&l<=0)return t.copy(n);ho.subVectors(e,i);let u=Aa.dot(ho),f=Ta.dot(ho);if(u>=0&&f<=u)return t.copy(i);let b=h*f-u*l;if(b<=0&&h>=0&&u<=0)return s=h/(h-u),t.copy(n).addScaledVector(Aa,s);fo.subVectors(e,r);let p=Aa.dot(fo),v=Ta.dot(fo);if(v>=0&&p<=v)return t.copy(r);let m=p*l-h*v;if(m<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ta,o);let d=u*v-p*f;if(d<=0&&f-u>=0&&p-v>=0)return Wc.subVectors(r,i),o=(f-u)/(f-u+(p-v)),t.copy(i).addScaledVector(Wc,o);let c=1/(d+m+b);return s=m*c,o=b*c,t.copy(n).addScaledVector(Aa,s).addScaledVector(Ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},nr={h:0,s:0,l:0};function mo(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Jo(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=mo(s,r,e+1/3),this.g=mo(s,r,e),this.b=mo(s,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Jl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Xe.workingToColorSpace(St.copy(this),e),Math.round(We(St.r*255,0,255))*65536+Math.round(We(St.g*255,0,255))*256+Math.round(We(St.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(St.copy(this),t);let n=St.r,i=St.g,r=St.b,s=Math.max(n,i,r),o=Math.min(n,i,r),h,l,u=(o+s)/2;if(o===s)h=0,l=0;else{let f=s-o;switch(l=u<=.5?f/(s+o):f/(2-s-o),s){case n:h=(i-r)/f+(i<r?6:0);break;case i:h=(r-n)/f+2;break;case r:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Et){Xe.workingToColorSpace(St.copy(this),e);let t=St.r,n=St.g,i=St.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(nr);let n=fi(Un.h,nr.h,t),i=fi(Un.s,nr.s,t),r=fi(Un.l,nr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new je;je.NAMES=Jl;var Rd=0,cn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=ea,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xr,this.blendDst=yr,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ea&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xr&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==Ln&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let o in r){let h=r[o];delete h.metadata,s.push(h)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ra=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new V,ar=new Ve,Cd=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pa(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pa(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pa(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ao&&(e.usage=this.usage),e}};var gi=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vi=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=0,Ht=new st,go=new yt,Ia=new V,Nt=new On,li=new On,vt=new V,_t=class a extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yo(e)?vi:gi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];li.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Nt.min,li.min),Nt.expandByPoint(vt),vt.addVectors(Nt.max,li.max),Nt.expandByPoint(vt)):(Nt.expandByPoint(li.min),Nt.expandByPoint(li.max))}Nt.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],h=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vt.fromBufferAttribute(o,l),h&&(Ia.fromBufferAttribute(e,l),vt.add(Ia)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<n.count;C++)o[C]=new V,h[C]=new V;let l=new V,u=new V,f=new V,b=new Ve,p=new Ve,v=new Ve,m=new V,d=new V;function c(C,S,_){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),b.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),v.fromBufferAttribute(r,_),u.sub(l),f.sub(l),p.sub(b),v.sub(b);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(I),d.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[C].add(m),o[S].add(m),o[_].add(m),h[C].add(d),h[S].add(d),h[_].add(d))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let C=0,S=g.length;C<S;++C){let _=g[C],I=_.start,U=_.count;for(let D=I,L=I+U;D<L;D+=3)c(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new V,x=new V,M=new V,E=new V;function T(C){M.fromBufferAttribute(i,C),E.copy(M);let S=o[C];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),x.crossVectors(E,S);let I=x.dot(h[C])<0?-1:1;s.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,S=g.length;C<S;++C){let _=g[C],I=_.start,U=_.count;for(let D=I,L=I+U;D<L;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let b=0,p=n.count;b<p;b++)n.setXYZ(b,0,0,0);let i=new V,r=new V,s=new V,o=new V,h=new V,l=new V,u=new V,f=new V;if(e)for(let b=0,p=e.count;b<p;b+=3){let v=e.getX(b+0),m=e.getX(b+1),d=e.getX(b+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,d),u.subVectors(s,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),l.fromBufferAttribute(n,d),o.add(u),h.add(u),l.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let b=0,p=t.count;b<p;b+=3)i.fromBufferAttribute(t,b+0),r.fromBufferAttribute(t,b+1),s.fromBufferAttribute(t,b+2),u.subVectors(s,r),f.subVectors(i,r),u.cross(f),n.setXYZ(b+0,u.x,u.y,u.z),n.setXYZ(b+1,u.x,u.y,u.z),n.setXYZ(b+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,h){let l=o.array,u=o.itemSize,f=o.normalized,b=new l.constructor(h.length*u),p=0,v=0;for(let m=0,d=h.length;m<d;m++){o.isInterleavedBufferAttribute?p=h[m]*o.data.stride+o.offset:p=h[m]*u;for(let c=0;c<u;c++)b[v++]=l[p++]}return new pt(b,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],l=e(h,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let b=l[u],p=e(b,n);h.push(p)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,h=s.length;o<h;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let f=0,b=l.length;f<b;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[h]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let b=0,p=f.length;b<p;b++)u.push(f[b].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new st,Zn=new ia,ir=new Bn,Xc=new V,rr=new V,sr=new V,or=new V,vo=new V,cr=new V,Kc=new V,lr=new V,ut=class extends yt{constructor(e=new _t,t=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let u=o[h],f=r[h];u!==0&&(vo.fromBufferAttribute(f,e),s?cr.addScaledVector(vo,u):cr.addScaledVector(vo.sub(t),u))}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(ir.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(ir,Xc)===null||Zn.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,b=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,m=b.length;v<m;v++){let d=b[v],c=s[d.materialIndex],g=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let x=g,M=y;x<M;x+=3){let E=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);i=hr(this,c,e,n,l,u,f,E,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let d=v,c=m;d<c;d+=3){let g=o.getX(d),y=o.getX(d+1),x=o.getX(d+2);i=hr(this,s,e,n,l,u,f,g,y,x),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(s))for(let v=0,m=b.length;v<m;v++){let d=b[v],c=s[d.materialIndex],g=Math.max(d.start,p.start),y=Math.min(h.count,Math.min(d.start+d.count,p.start+p.count));for(let x=g,M=y;x<M;x+=3){let E=x,T=x+1,C=x+2;i=hr(this,c,e,n,l,u,f,E,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),m=Math.min(h.count,p.start+p.count);for(let d=v,c=m;d<c;d+=3){let g=d,y=d+1,x=d+2;i=hr(this,s,e,n,l,u,f,g,y,x),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}};function Pd(a,e,t,n,i,r,s,o){let h;if(e.side===Ct?h=n.intersectTriangle(s,r,i,!0,o):h=n.intersectTriangle(i,r,s,e.side===yn,o),h===null)return null;lr.copy(o),lr.applyMatrix4(a.matrixWorld);let l=t.ray.origin.distanceTo(lr);return l<t.near||l>t.far?null:{distance:l,point:lr.clone(),object:a}}function hr(a,e,t,n,i,r,s,o,h,l){a.getVertexPosition(o,rr),a.getVertexPosition(h,sr),a.getVertexPosition(l,or);let u=Pd(a,e,t,n,rr,sr,or,Kc);if(u){let f=new V;Fn.getBarycoord(Kc,rr,sr,or,f),i&&(u.uv=Fn.getInterpolatedAttribute(i,o,h,l,f,new Ve)),r&&(u.uv1=Fn.getInterpolatedAttribute(r,o,h,l,f,new Ve)),s&&(u.normal=Fn.getInterpolatedAttribute(s,o,h,l,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let b={a:o,b:h,c:l,normal:new V,materialIndex:0};Fn.getNormal(rr,sr,or,b.normal),u.face=b,u.barycoord=f}return u}var za=class a extends _t{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let h=[],l=[],u=[],f=[],b=0,p=0;v("z","y","x",-1,-1,n,t,e,s,r,0),v("z","y","x",1,-1,n,t,-e,s,r,1),v("x","z","y",1,1,e,n,t,i,s,2),v("x","z","y",1,-1,e,n,-t,i,s,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function v(m,d,c,g,y,x,M,E,T,C,S){let _=x/T,I=M/C,U=x/2,D=M/2,L=E/2,W=T+1,j=C+1,J=0,B=0,te=new V;for(let ie=0;ie<j;ie++){let fe=ie*I-D;for(let Z=0;Z<W;Z++){let z=Z*_-U;te[m]=z*g,te[d]=fe*y,te[c]=L,l.push(te.x,te.y,te.z),te[m]=0,te[d]=0,te[c]=E>0?1:-1,u.push(te.x,te.y,te.z),f.push(Z/T),f.push(1-ie/C),J+=1}}for(let ie=0;ie<C;ie++)for(let fe=0;fe<T;fe++){let Z=b+fe+W*ie,z=b+fe+W*(ie+1),q=b+(fe+1)+W*(ie+1),Y=b+(fe+1)+W*ie;h.push(Z,z,Y),h.push(z,q,Y),B+=6}o.addGroup(p,B,S),p+=B,b+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function da(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function At(a){let e={};for(let t=0;t<a.length;t++){let n=da(a[t]);for(let i in n)e[i]=n[i]}return e}function Ud(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Zo(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Yl={clone:da,merge:At},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=Ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xi=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new V,Jc=new Ve,Yc=new Ve,xt=class extends xi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(di*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(di*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Yc),t.subVectors(Yc,Jc)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(di*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let h=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/h,t-=s.offsetY*n/l,i*=s.width/h,n*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ra=-90,Ca=1,Ar=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xt(Ra,Ca,e,t);i.layers=this.layers,this.add(i);let r=new xt(Ra,Ca,e,t);r.layers=this.layers,this.add(r);let s=new xt(Ra,Ca,e,t);s.layers=this.layers,this.add(s);let o=new xt(Ra,Ca,e,t);o.layers=this.layers,this.add(o);let h=new xt(Ra,Ca,e,t);h.layers=this.layers,this.add(h);let l=new xt(Ra,Ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,h]=t;for(let l of t)this.remove(l);if(e===Qt)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===bi)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,h,l,u]=this.children,f=e.getRenderTarget(),b=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,b,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},yi=class extends Pt{constructor(e=[],t=la,n,i,r,s,o,h,l,u){super(e,t,n,i,r,s,o,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new yi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new za(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:wn});r.uniforms.tEquirect.value=t;let s=new ut(i,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=$t),new Ar(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}},Rt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let m of e.hand.values()){let d=t.getJointPose(m,n),c=this._getHandJoint(l,m);d!==null&&(c.matrix.fromArray(d.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=d.radius),c.visible=d!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],b=u.position.distanceTo(f.position),p=.02,v=.005;l.inputState.pinching&&b>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&b<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=i!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ln=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var xo=new V,Ld=new V,Od=new Oe,sn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xo.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Od.getNormalMatrix(e),i=this.coplanarPoint(xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Bn,Bd=new Ve(.5,.5),dr=new V,Ha=class{constructor(e=new sn,t=new sn,n=new sn,i=new sn,r=new sn,s=new sn){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qt,n=!1){let i=this.planes,r=e.elements,s=r[0],o=r[1],h=r[2],l=r[3],u=r[4],f=r[5],b=r[6],p=r[7],v=r[8],m=r[9],d=r[10],c=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,p-u,c-v,M-g).normalize(),i[1].setComponents(l+s,p+u,c+v,M+g).normalize(),i[2].setComponents(l+o,p+f,c+m,M+y).normalize(),i[3].setComponents(l-o,p-f,c-m,M-y).normalize(),n)i[4].setComponents(h,b,d,x).normalize(),i[5].setComponents(l-h,p-b,c-d,M-x).normalize();else if(i[4].setComponents(l-h,p-b,c-d,M-x).normalize(),t===Qt)i[5].setComponents(l+h,p+b,c+d,M+x).normalize();else if(t===bi)i[5].setComponents(h,b,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=Bd.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(dr.x=i.normal.x>0?e.max.x:e.min.x,dr.y=i.normal.y>0?e.max.y:e.min.y,dr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ir=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rr=new V,Cr=new V,Zc=new st,hi=new ia,fr=new Bn,yo=new V,Qc=new V,kr=class extends yt{constructor(e=new _t,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rr.fromBufferAttribute(t,i-1),Cr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rr.distanceTo(Cr);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;Zc.copy(i).invert(),hi.copy(e.ray).applyMatrix4(Zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,u=n.index,b=n.attributes.position;if(u!==null){let p=Math.max(0,s.start),v=Math.min(u.count,s.start+s.count);for(let m=p,d=v-1;m<d;m+=l){let c=u.getX(m),g=u.getX(m+1),y=ur(this,e,hi,h,c,g,m);y&&t.push(y)}if(this.isLineLoop){let m=u.getX(v-1),d=u.getX(p),c=ur(this,e,hi,h,m,d,v-1);c&&t.push(c)}}else{let p=Math.max(0,s.start),v=Math.min(b.count,s.start+s.count);for(let m=p,d=v-1;m<d;m+=l){let c=ur(this,e,hi,h,m,m+1,m);c&&t.push(c)}if(this.isLineLoop){let m=ur(this,e,hi,h,v-1,p,v-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ur(a,e,t,n,i,r,s){let o=a.geometry.attributes.position;if(Rr.fromBufferAttribute(o,i),Cr.fromBufferAttribute(o,r),t.distanceSqToSegment(Rr,Cr,yo,Qc)>n)return;yo.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(yo);if(!(l<e.near||l>e.far))return{distance:l,point:Qc.clone().applyMatrix4(a.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:a}}var $c=new V,el=new V,_i=class extends kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)$c.fromBufferAttribute(t,i),el.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$c.distanceTo(el);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pr=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tl=new st,To=new ia,pr=new Bn,br=new V,Mi=class extends yt{constructor(e=new _t,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;tl.copy(i).invert(),To.copy(e.ray).applyMatrix4(tl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,f=n.attributes.position;if(l!==null){let b=Math.max(0,s.start),p=Math.min(l.count,s.start+s.count);for(let v=b,m=p;v<m;v++){let d=l.getX(v);br.fromBufferAttribute(f,d),nl(br,d,h,i,e,t,this)}}else{let b=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let v=b,m=p;v<m;v++)br.fromBufferAttribute(f,v),nl(br,v,h,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(a,e,t,n,i,r,s){let o=To.distanceSqToPoint(a);if(o<t){let h=new V;To.closestPointToPoint(a,h),h.applyMatrix4(n);let l=i.ray.origin.distanceTo(h);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var wi=class extends Pt{constructor(e,t,n=Gn,i,r,s,o=Vt,h=Vt,l,u=Da,f=1){if(u!==Da&&u!==Ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let b={width:e,height:t,depth:f};super(b,i,r,s,o,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Si=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zn=class a extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,o=Math.floor(n),h=Math.floor(i),l=o+1,u=h+1,f=e/o,b=t/h,p=[],v=[],m=[],d=[];for(let c=0;c<u;c++){let g=c*b-s;for(let y=0;y<l;y++){let x=y*f-r;v.push(x,-g,0),m.push(0,0,1),d.push(y/o),d.push(1-c/h)}}for(let c=0;c<h;c++)for(let g=0;g<o;g++){let y=g+l*c,x=g+l*(c+1),M=g+1+l*(c+1),E=g+1+l*c;p.push(y,x,E),p.push(x,M,E)}this.setIndex(p),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ei=class a extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(s+o,Math.PI),l=0,u=[],f=new V,b=new V,p=[],v=[],m=[],d=[];for(let c=0;c<=n;c++){let g=[],y=c/n,x=0;c===0&&s===0?x=.5/t:c===n&&h===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let E=M/t;f.x=-e*Math.cos(i+E*r)*Math.sin(s+y*o),f.y=e*Math.cos(s+y*o),f.z=e*Math.sin(i+E*r)*Math.sin(s+y*o),v.push(f.x,f.y,f.z),b.copy(f).normalize(),m.push(b.x,b.y,b.z),d.push(E+x,1-y),g.push(l++)}u.push(g)}for(let c=0;c<n;c++)for(let g=0;g<t;g++){let y=u[c][g+1],x=u[c][g],M=u[c+1][g],E=u[c+1][g+1];(c!==0||s>0)&&p.push(y,x,E),(c!==n-1||h<Math.PI)&&p.push(x,M,E)}this.setIndex(p),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Va=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ur=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ll,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dr=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function zd(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var sa=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let s;t:{a:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break a;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fr=class extends sa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mo,endingEnd:Mo}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,o=i[r],h=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case wo:r=e,o=2*t-n;break;case So:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case wo:s=e,h=2*n-t;break;case So:s=1,h=n+i[1]-i[0];break;default:s=e-1,h=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,u=this._offsetPrev,f=this._offsetNext,b=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),m=v*v,d=m*v,c=-b*d+2*b*m-b*v,g=(1+b)*d+(-1.5-2*b)*m+(-.5+b)*v+1,y=(-1-p)*d+(1.5+p)*m+.5*v,x=p*d-p*m;for(let M=0;M!==o;++M)r[M]=c*s[u+M]+g*s[l+M]+y*s[h+M]+x*s[f+M];return r}},Nr=class extends sa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,u=(n-t)/(i-t),f=1-u;for(let b=0;b!==o;++b)r[b]=s[l+b]*f+s[h+b]*u;return r}},Lr=class extends sa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Lt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ui:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case gr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ui;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(s!==null&&s>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,s),e=!1;break}s=h}if(i!==void 0&&zd(i))for(let o=0,h=i.length;o!==h;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gr,r=e.length-1,s=1;for(let o=1;o<r;++o){let h=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)h=!0;else{let f=o*n,b=f-n,p=f+n;for(let v=0;v!==n;++v){let m=t[f+v];if(m!==t[b+v]||m!==t[p+v]){h=!0;break}}}if(h){if(o!==s){e[s]=e[o];let f=o*n,b=s*n;for(let p=0;p!==n;++p)t[b+p]=t[f+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,h=s*n,l=0;l!==n;++l)t[h+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Lt.prototype.ValueTypeName="";Lt.prototype.TimeBufferType=Float32Array;Lt.prototype.ValueBufferType=Float32Array;Lt.prototype.DefaultInterpolation=Mr;var jn=class extends Lt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ui;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}};Or.prototype.ValueTypeName="color";var Br=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}};Br.prototype.ValueTypeName="number";var zr=class extends sa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,h=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Mn.slerpFlat(r,0,s,l-o,s,l,h);return r}},Ai=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Lt{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=ui;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}};jr.prototype.ValueTypeName="vector";var vr={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},Hr=class{constructor(e,t,n){let i=this,r=!1,s=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,i.onProgress!==void 0&&i.onProgress(u,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,b=l.length;f<b;f+=2){let p=l[f],v=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zl=new Hr,Ga=class{constructor(e){this.manager=e!==void 0?e:Zl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=new WeakMap,Vr=class extends Ga{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=vr.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let f=ka.get(s);f===void 0&&(f=[],ka.set(s,f)),f.push({onLoad:t,onError:i})}return s}let o=Na("img");function h(){u(),t&&t(this);let f=ka.get(this)||[];for(let b=0;b<f.length;b++){let p=f[b];p.onLoad&&p.onLoad(this)}ka.delete(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),vr.remove(`image:${e}`);let b=ka.get(this)||[];for(let p=0;p<b.length;p++){let v=b[p];v.onError&&v.onError(f)}ka.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vr.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ti=class extends Ga{constructor(e){super(e)}load(e,t,n,i){let r=new Pt,s=new Vr(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ii=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ri=class extends Ii{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_o=new st,al=new V,il=new V,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;al.setFromMatrixPosition(e.matrixWorld),t.position.copy(al),il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(il),t.updateMatrixWorld(),_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var oa=class extends xi{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,o=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=u*this.view.offsetY,h=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ro=class extends Io{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends Ii{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Ro}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gr=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qo="\\[\\]\\.:\\/",jd=new RegExp("["+Qo+"]","g"),$o="[^"+Qo+"]",Hd="[^"+Qo.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",$o),Gd=/(WCOD+)?/.source.replace("WCOD",Hd),Wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o),Xd=new RegExp("^"+Vd+Gd+Wd+qd+"$"),Kd=["material","materials","bones","map"],Co=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=Xd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(h=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Co;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var rl=new st,Ci=class{constructor(e,t,n=0,i=1/0){this.ray=new ia(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rl),this}intersectObject(e,t=!0,n=[]){return ko(e,this,n,t),n.sort(sl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ko(e[i],this,n,t);return n.sort(sl),n}};function sl(a,e){return a.distance-e.distance}function ko(a,e,t,n){let i=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=a.children;for(let s=0,o=r.length;s<o;s++)ko(r[s],e,t,!0)}}function ec(a,e,t,n){let i=Jd(n);switch(t){case Ho:return a*e;case Go:return a*e/i.components*i.byteLength;case rs:return a*e/i.components*i.byteLength;case Wo:return a*e*2/i.components*i.byteLength;case ss:return a*e*2/i.components*i.byteLength;case Vo:return a*e*3/i.components*i.byteLength;case Wt:return a*e*4/i.components*i.byteLength;case os:return a*e*4/i.components*i.byteLength;case Di:case Fi:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ni:case Li:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case ls:case ds:return Math.max(a,16)*Math.max(e,8)/4;case cs:case hs:return Math.max(a,8)*Math.max(e,8)/2;case fs:case us:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ps:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case bs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case ms:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case gs:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case vs:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case xs:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ys:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case _s:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Ms:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case ws:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ss:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Es:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case As:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Ts:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Is:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Rs:case Cs:case ks:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Ps:case Us:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Ds:case Fs:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(a){switch(a){case tn:case Oo:return{byteLength:1,components:1};case Wa:case Bo:case qa:return{byteLength:2,components:1};case as:case is:return{byteLength:2,components:4};case Gn:case ns:case dn:return{byteLength:4,components:1};case zo:case jo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _h(){let a=null,e=!1,t=null,n=null;function i(r,s){t(r,s),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function Zd(a){let e=new WeakMap;function t(o,h){let l=o.array,u=o.usage,f=l.byteLength,b=a.createBuffer();a.bindBuffer(h,b),a.bufferData(h,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=a.SHORT;else if(l instanceof Uint32Array)p=a.UNSIGNED_INT;else if(l instanceof Int32Array)p=a.INT;else if(l instanceof Int8Array)p=a.BYTE;else if(l instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:b,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,h,l){let u=h.array,f=h.updateRanges;if(a.bindBuffer(l,o),f.length===0)a.bufferSubData(l,0,u);else{f.sort((p,v)=>p.start-v.start);let b=0;for(let p=1;p<f.length;p++){let v=f[b],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++b,f[b]=m)}f.length=b+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];a.bufferSubData(l,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(a.deleteBuffer(h.buffer),e.delete(o))}function s(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:i,remove:r,update:s}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,Zf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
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
#endif`,eu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,au=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cu=`#if defined( USE_POINTS_UV )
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
#endif`,lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`#ifdef USE_MORPHTARGETS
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
#endif`,bu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yu=`#ifndef FLAT_SHADED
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
#endif`,Mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Au=`#ifdef OPAQUE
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
}`,Iu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ru=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ku=`#ifdef DITHERING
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
#endif`,Uu=`#ifdef USE_ROUGHNESSMAP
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
#endif`,Fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lu=`float getShadowMask() {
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
}`,Ou=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Hu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qu=`#ifdef USE_TRANSMISSION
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,sp=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,vp=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Sp=`#define TOON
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
}`,Ep=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Rp=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,He={alphahash_fragment:Qd,alphahash_pars_fragment:$d,alphamap_fragment:ef,alphamap_pars_fragment:tf,alphatest_fragment:nf,alphatest_pars_fragment:af,aomap_fragment:rf,aomap_pars_fragment:sf,batching_pars_vertex:of,batching_vertex:cf,begin_vertex:lf,beginnormal_vertex:hf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:uf,clipping_planes_fragment:pf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:vf,color_pars_fragment:xf,color_pars_vertex:yf,color_vertex:_f,common:Mf,cube_uv_reflection_fragment:wf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Tf,emissivemap_pars_fragment:If,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:kf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:Uf,envmap_pars_vertex:Df,envmap_physical_pars_fragment:Wf,envmap_vertex:Ff,fog_vertex:Nf,fog_pars_vertex:Lf,fog_fragment:Of,fog_pars_fragment:Bf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:jf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Gf,lights_toon_fragment:qf,lights_toon_pars_fragment:Xf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Qf,lights_fragment_maps:$f,lights_fragment_end:eu,logdepthbuf_fragment:tu,logdepthbuf_pars_fragment:nu,logdepthbuf_pars_vertex:au,logdepthbuf_vertex:iu,map_fragment:ru,map_pars_fragment:su,map_particle_fragment:ou,map_particle_pars_fragment:cu,metalnessmap_fragment:lu,metalnessmap_pars_fragment:hu,morphinstance_vertex:du,morphcolor_vertex:fu,morphnormal_vertex:uu,morphtarget_pars_vertex:pu,morphtarget_vertex:bu,normal_fragment_begin:mu,normal_fragment_maps:gu,normal_pars_fragment:vu,normal_pars_vertex:xu,normal_vertex:yu,normalmap_pars_fragment:_u,clearcoat_normal_fragment_begin:Mu,clearcoat_normal_fragment_maps:wu,clearcoat_pars_fragment:Su,iridescence_pars_fragment:Eu,opaque_fragment:Au,packing:Tu,premultiplied_alpha_fragment:Iu,project_vertex:Ru,dithering_fragment:Cu,dithering_pars_fragment:ku,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Uu,shadowmap_pars_fragment:Du,shadowmap_pars_vertex:Fu,shadowmap_vertex:Nu,shadowmask_pars_fragment:Lu,skinbase_vertex:Ou,skinning_pars_vertex:Bu,skinning_vertex:zu,skinnormal_vertex:ju,specularmap_fragment:Hu,specularmap_pars_fragment:Vu,tonemapping_fragment:Gu,tonemapping_pars_fragment:Wu,transmission_fragment:qu,transmission_pars_fragment:Xu,uv_pars_fragment:Ku,uv_pars_vertex:Ju,uv_vertex:Yu,worldpos_vertex:Zu,background_vert:Qu,background_frag:$u,backgroundCube_vert:ep,backgroundCube_frag:tp,cube_vert:np,cube_frag:ap,depth_vert:ip,depth_frag:rp,distanceRGBA_vert:sp,distanceRGBA_frag:op,equirect_vert:cp,equirect_frag:lp,linedashed_vert:hp,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:up,meshlambert_vert:pp,meshlambert_frag:bp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:vp,meshnormal_frag:xp,meshphong_vert:yp,meshphong_frag:_p,meshphysical_vert:Mp,meshphysical_frag:wp,meshtoon_vert:Sp,meshtoon_frag:Ep,points_vert:Ap,points_frag:Tp,shadow_vert:Ip,shadow_frag:Rp,sprite_vert:Cp,sprite_frag:kp},be={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},fn={basic:{uniforms:At([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:At([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:At([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:At([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:At([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:At([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:At([be.points,be.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:At([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:At([be.common,be.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:At([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:At([be.sprite,be.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:At([be.common,be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:At([be.lights,be.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};fn.physical={uniforms:At([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ns={r:0,b:0,g:0},fa=new en,Pp=new st;function Up(a,e,t,n,i,r,s){let o=new je(0),h=r===!0?0:1,l,u,f=null,b=0,p=null;function v(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function m(y){let x=!1,M=v(y);M===null?c(o,h):M&&M.isColor&&(c(M,1),x=!0);let E=a.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(a.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function d(y,x){let M=v(x);M&&(M.isCubeTexture||M.mapping===Pi)?(u===void 0&&(u=new ut(new za(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:da(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),fa.copy(x.backgroundRotation),fa.x*=-1,fa.y*=-1,fa.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(fa)),u.material.toneMapped=Xe.getTransfer(M.colorSpace)!==$e,(f!==M||b!==M.version||p!==a.toneMapping)&&(u.material.needsUpdate=!0,f=M,b=M.version,p=a.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new zn(2,2),new Mt({name:"BackgroundMaterial",uniforms:da(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==$e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||b!==M.version||p!==a.toneMapping)&&(l.material.needsUpdate=!0,f=M,b=M.version,p=a.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function c(y,x){y.getRGB(Ns,Zo(a)),n.buffers.color.setClear(Ns.r,Ns.g,Ns.b,x,s)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),h=x,c(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,c(o,h)},render:m,addToRenderList:d,dispose:g}}function Dp(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=b(null),r=i,s=!1;function o(_,I,U,D,L){let W=!1,j=f(D,U,I);r!==j&&(r=j,l(r.object)),W=p(_,D,U,L),W&&v(_,D,U,L),L!==null&&e.update(L,a.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,x(_,I,U,D),L!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function h(){return a.createVertexArray()}function l(_){return a.bindVertexArray(_)}function u(_){return a.deleteVertexArray(_)}function f(_,I,U){let D=U.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let W=L[I.id];W===void 0&&(W={},L[I.id]=W);let j=W[D];return j===void 0&&(j=b(h()),W[D]=j),j}function b(_){let I=[],U=[],D=[];for(let L=0;L<t;L++)I[L]=0,U[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,I,U,D){let L=r.attributes,W=I.attributes,j=0,J=U.getAttributes();for(let B in J)if(J[B].location>=0){let ie=L[B],fe=W[B];if(fe===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor)),ie===void 0||ie.attribute!==fe||fe&&ie.data!==fe.data)return!0;j++}return r.attributesNum!==j||r.index!==D}function v(_,I,U,D){let L={},W=I.attributes,j=0,J=U.getAttributes();for(let B in J)if(J[B].location>=0){let ie=W[B];ie===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let fe={};fe.attribute=ie,ie&&ie.data&&(fe.data=ie.data),L[B]=fe,j++}r.attributes=L,r.attributesNum=j,r.index=D}function m(){let _=r.newAttributes;for(let I=0,U=_.length;I<U;I++)_[I]=0}function d(_){c(_,0)}function c(_,I){let U=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;U[_]=1,D[_]===0&&(a.enableVertexAttribArray(_),D[_]=1),L[_]!==I&&(a.vertexAttribDivisor(_,I),L[_]=I)}function g(){let _=r.newAttributes,I=r.enabledAttributes;for(let U=0,D=I.length;U<D;U++)I[U]!==_[U]&&(a.disableVertexAttribArray(U),I[U]=0)}function y(_,I,U,D,L,W,j){j===!0?a.vertexAttribIPointer(_,I,U,L,W):a.vertexAttribPointer(_,I,U,D,L,W)}function x(_,I,U,D){m();let L=D.attributes,W=U.getAttributes(),j=I.defaultAttributeValues;for(let J in W){let B=W[J];if(B.location>=0){let te=L[J];if(te===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),te!==void 0){let ie=te.normalized,fe=te.itemSize,Z=e.get(te);if(Z===void 0)continue;let z=Z.buffer,q=Z.type,Y=Z.bytesPerElement,O=q===a.INT||q===a.UNSIGNED_INT||te.gpuType===ns;if(te.isInterleavedBufferAttribute){let G=te.data,ne=G.stride,ue=te.offset;if(G.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)c(B.location+he,G.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<B.locationSize;he++)d(B.location+he);a.bindBuffer(a.ARRAY_BUFFER,z);for(let he=0;he<B.locationSize;he++)y(B.location+he,fe/B.locationSize,q,ie,ne*Y,(ue+fe/B.locationSize*he)*Y,O)}else{if(te.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)c(B.location+G,te.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let G=0;G<B.locationSize;G++)d(B.location+G);a.bindBuffer(a.ARRAY_BUFFER,z);for(let G=0;G<B.locationSize;G++)y(B.location+G,fe/B.locationSize,q,ie,fe*Y,fe/B.locationSize*G*Y,O)}}else if(j!==void 0){let ie=j[J];if(ie!==void 0)switch(ie.length){case 2:a.vertexAttrib2fv(B.location,ie);break;case 3:a.vertexAttrib3fv(B.location,ie);break;case 4:a.vertexAttrib4fv(B.location,ie);break;default:a.vertexAttrib1fv(B.location,ie)}}}}g()}function M(){C();for(let _ in n){let I=n[_];for(let U in I){let D=I[U];for(let L in D)u(D[L].object),delete D[L];delete I[U]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let U in I){let D=I[U];for(let L in D)u(D[L].object),delete D[L];delete I[U]}delete n[_.id]}function T(_){for(let I in n){let U=n[I];if(U[_.id]===void 0)continue;let D=U[_.id];for(let L in D)u(D[L].object),delete D[L];delete U[_.id]}}function C(){S(),s=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:d,disableUnusedAttributes:g}}function Fp(a,e,t){let n;function i(l){n=l}function r(l,u){a.drawArrays(n,l,u),t.update(u,n,1)}function s(l,u,f){f!==0&&(a.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];t.update(p,n,1)}function h(l,u,f,b){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)s(l[v],u[v],b[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,b,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m]*b[m];t.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Np(a,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(T){return!(T!==Wt&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==tn&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==dn&&!C)}function h(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=h(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,b=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_TEXTURE_SIZE),d=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),c=a.getParameter(a.MAX_VERTEX_ATTRIBS),g=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:b,maxTextures:p,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:M,maxSamples:E}}function Lp(a){let e=this,t=null,n=0,i=!1,r=!1,s=new sn,o=new Oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,b){let p=f.length!==0||b||n!==0||i;return i=b,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,b){t=u(f,b,0)},this.setState=function(f,b,p){let v=f.clippingPlanes,m=f.clipIntersection,d=f.clipShadows,c=a.get(f);if(!i||v===null||v.length===0||r&&!d)r?u(null):l();else{let g=r?0:n,y=g*4,x=c.clippingState||null;h.value=x,x=u(v,b,y,p);for(let M=0;M!==y;++M)x[M]=t[M];c.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,b,p,v){let m=f!==null?f.length:0,d=null;if(m!==0){if(d=h.value,v!==!0||d===null){let c=p+m*4,g=b.matrixWorldInverse;o.getNormalMatrix(g),(d===null||d.length<c)&&(d=new Float32Array(c));for(let y=0,x=p;y!==m;++y,x+=4)s.copy(f[y]).applyMatrix4(g,o),s.normal.toArray(d,x),d[x+3]=s.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}function Op(a){let e=new WeakMap;function t(s,o){return o===$r?s.mapping=la:o===es&&(s.mapping=ha),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===$r||o===es)if(e.has(s)){let h=e.get(s).texture;return t(h,s.mapping)}else{let h=s.image;if(h&&h.height>0){let l=new Tr(h.height);return l.fromEquirectangularTexture(a,s),e.set(s,l),s.addEventListener("dispose",i),t(l.texture,s.mapping)}else return null}}return s}function i(s){let o=s.target;o.removeEventListener("dispose",i);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Za=4,Ql=[.125,.215,.35,.446,.526,.582],ba=20,tc=new oa,$l=new je,nc=null,ac=0,ic=0,rc=!1,pa=(1+Math.sqrt(5))/2,Ya=1/pa,eh=[new V(-pa,Ya,0),new V(pa,Ya,0),new V(-Ya,0,pa),new V(Ya,0,pa),new V(0,pa,-Ya),new V(0,pa,Ya),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Bp=new V,$a=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:s=256,position:o=Bp}=r;nc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,i,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ac,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===la||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:qa,format:Wt,colorSpace:aa,depthBuffer:!1},i=th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zp(r)),this._blurMaterial=jp(r,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,n,i,r){let h=new xt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,b=f.autoClear,p=f.toneMapping;f.getClearColor($l),f.toneMapping=Sn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let m=new ra({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),d=new ut(new za,m),c=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,c=!0):(m.color.copy($l),c=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(h.up.set(0,l[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[y],r.y,r.z)):x===1?(h.up.set(0,0,l[y]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[y],r.z)):(h.up.set(0,l[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Ls(i,x*M,y>2?M:0,M,M),f.setRenderTarget(i),c&&f.render(d,h),f.render(e,h)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=p,f.autoClear=b,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===la||e.mapping===ha;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let h=this._cubeSize;Ls(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(s,tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=eh[(i-r-1)%eh.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){let h=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ut(this._lodPlanes[i],l),b=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ba-1),m=r/v,d=isFinite(r)?1+Math.floor(u*m):ba;d>ba&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ba}`);let c=[],g=0;for(let T=0;T<ba;++T){let C=T/m,S=Math.exp(-C*C/2);c.push(S),T===0?g+=S:T<d&&(g+=2*S)}for(let T=0;T<c.length;T++)c[T]=c[T]/g;b.envMap.value=e.texture,b.samples.value=d,b.weights.value=c,b.latitudinal.value=s==="latitudinal",o&&(b.poleAxis.value=o);let{_lodMax:y}=this;b.dTheta.value=v,b.mipInt.value=y-n;let x=this._sizeLods[i],M=3*x*(i>y-Za?i-y+Za:0),E=4*(this._cubeSize-x);Ls(t,M,E,3*x,2*x),h.setRenderTarget(t),h.render(f,tc)}};function zp(a){let e=[],t=[],n=[],i=a,r=a-Za+1+Ql.length;for(let s=0;s<r;s++){let o=Math.pow(2,i);t.push(o);let h=1/o;s>a-Za?h=Ql[s-a+Za-1]:s===0&&(h=0),n.push(h);let l=1/(o-2),u=-l,f=1+l,b=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,m=3,d=2,c=1,g=new Float32Array(m*v*p),y=new Float32Array(d*v*p),x=new Float32Array(c*v*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];g.set(S,m*v*E),y.set(b,d*v*E);let _=[E,E,E,E,E,E];x.set(_,c*v*E)}let M=new _t;M.setAttribute("position",new pt(g,m)),M.setAttribute("uv",new pt(y,d)),M.setAttribute("faceIndex",new pt(x,c)),e.push(M),i>Za&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function th(a,e,t){let n=new on(a,e,t);return n.texture.mapping=Pi,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function jp(a,e,t){let n=new Float32Array(ba),i=new V(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bc(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function nh(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function ah(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function Hp(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===$r||h===es,u=h===la||h===ha;if(l||u){let f=e.get(o),b=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==b)return t===null&&(t=new $a(a)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new $a(a)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let h=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function Vp(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&La("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gp(a,e,t,n){let i={},r=new WeakMap;function s(f){let b=f.target;b.index!==null&&e.remove(b.index);for(let v in b.attributes)e.remove(b.attributes[v]);b.removeEventListener("dispose",s),delete i[b.id];let p=r.get(b);p&&(e.remove(p),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function o(f,b){return i[b.id]===!0||(b.addEventListener("dispose",s),i[b.id]=!0,t.memory.geometries++),b}function h(f){let b=f.attributes;for(let p in b)e.update(b[p],a.ARRAY_BUFFER)}function l(f){let b=[],p=f.index,v=f.attributes.position,m=0;if(p!==null){let g=p.array;m=p.version;for(let y=0,x=g.length;y<x;y+=3){let M=g[y+0],E=g[y+1],T=g[y+2];b.push(M,E,E,T,T,M)}}else if(v!==void 0){let g=v.array;m=v.version;for(let y=0,x=g.length/3-1;y<x;y+=3){let M=y+0,E=y+1,T=y+2;b.push(M,E,E,T,T,M)}}else return;let d=new(Yo(b)?vi:gi)(b,1);d.version=m;let c=r.get(f);c&&e.remove(c),r.set(f,d)}function u(f){let b=r.get(f);if(b){let p=f.index;p!==null&&b.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:h,getWireframeAttribute:u}}function Wp(a,e,t){let n;function i(b){n=b}let r,s;function o(b){r=b.type,s=b.bytesPerElement}function h(b,p){a.drawElements(n,p,r,b*s),t.update(p,n,1)}function l(b,p,v){v!==0&&(a.drawElementsInstanced(n,p,r,b*s,v),t.update(p,n,v))}function u(b,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,b,0,v);let d=0;for(let c=0;c<v;c++)d+=p[c];t.update(d,n,1)}function f(b,p,v,m){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let c=0;c<b.length;c++)l(b[c]/s,p[c],m[c]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,r,b,0,m,0,v);let c=0;for(let g=0;g<v;g++)c+=p[g]*m[g];t.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function qp(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case a.TRIANGLES:t.triangles+=o*(r/3);break;case a.LINES:t.lines+=o*(r/2);break;case a.LINE_STRIP:t.lines+=o*(r-1);break;case a.LINE_LOOP:t.lines+=o*r;break;case a.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Xp(a,e,t){let n=new WeakMap,i=new lt;function r(s,o,h){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,b=n.get(o);if(b===void 0||b.count!==f){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};b!==void 0&&b.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let x=o.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*M*4*f),T=new mi(E,x,M,f);T.type=dn,T.needsUpdate=!0;let C=y*4;for(let _=0;_<f;_++){let I=d[_],U=c[_],D=g[_],L=x*M*4*_;for(let W=0;W<I.count;W++){let j=W*C;p===!0&&(i.fromBufferAttribute(I,W),E[L+j+0]=i.x,E[L+j+1]=i.y,E[L+j+2]=i.z,E[L+j+3]=0),v===!0&&(i.fromBufferAttribute(U,W),E[L+j+4]=i.x,E[L+j+5]=i.y,E[L+j+6]=i.z,E[L+j+7]=0),m===!0&&(i.fromBufferAttribute(D,W),E[L+j+8]=i.x,E[L+j+9]=i.y,E[L+j+10]=i.z,E[L+j+11]=D.itemSize===4?i.w:1)}}b={count:f,texture:T,size:new Ve(x,M)},n.set(o,b),o.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",s.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let v=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(a,"morphTargetBaseInfluence",v),h.getUniforms().setValue(a,"morphTargetInfluences",l)}h.getUniforms().setValue(a,"morphTargetsTexture",b.texture,t),h.getUniforms().setValue(a,"morphTargetsTextureSize",b.size)}return{update:r}}function Kp(a,e,t,n){let i=new WeakMap;function r(h){let l=n.render.frame,u=h.geometry,f=e.get(h,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),i.get(h)!==l&&(t.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,a.ARRAY_BUFFER),i.set(h,l))),h.isSkinnedMesh){let b=h.skeleton;i.get(b)!==l&&(b.update(),i.set(b,l))}return f}function s(){i=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var Mh=new Pt,ih=new wi(1,1),wh=new mi,Sh=new Er,Eh=new yi,rh=[],sh=[],oh=new Float32Array(16),ch=new Float32Array(9),lh=new Float32Array(4);function ti(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,r=rh[i];if(r===void 0&&(r=new Float32Array(i),rh[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,a[s].toArray(r,o)}return r}function mt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function gt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Bs(a,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function Jp(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Yp(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;a.uniform2fv(this.addr,e),gt(t,e)}}function Zp(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;a.uniform3fv(this.addr,e),gt(t,e)}}function Qp(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;a.uniform4fv(this.addr,e),gt(t,e)}}function $p(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;lh.set(n),a.uniformMatrix2fv(this.addr,!1,lh),gt(t,n)}}function eb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;ch.set(n),a.uniformMatrix3fv(this.addr,!1,ch),gt(t,n)}}function tb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;oh.set(n),a.uniformMatrix4fv(this.addr,!1,oh),gt(t,n)}}function nb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function ab(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;a.uniform2iv(this.addr,e),gt(t,e)}}function ib(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;a.uniform3iv(this.addr,e),gt(t,e)}}function rb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;a.uniform4iv(this.addr,e),gt(t,e)}}function sb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function ob(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;a.uniform2uiv(this.addr,e),gt(t,e)}}function cb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;a.uniform3uiv(this.addr,e),gt(t,e)}}function lb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;a.uniform4uiv(this.addr,e),gt(t,e)}}function hb(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let r;this.type===a.SAMPLER_2D_SHADOW?(ih.compareFunction=Xo,r=ih):r=Mh,t.setTexture2D(e||r,i)}function db(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Sh,i)}function fb(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Eh,i)}function ub(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wh,i)}function pb(a){switch(a){case 5126:return Jp;case 35664:return Yp;case 35665:return Zp;case 35666:return Qp;case 35674:return $p;case 35675:return eb;case 35676:return tb;case 5124:case 35670:return nb;case 35667:case 35671:return ab;case 35668:case 35672:return ib;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ob;case 36295:return cb;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return ub}}function bb(a,e){a.uniform1fv(this.addr,e)}function mb(a,e){let t=ti(e,this.size,2);a.uniform2fv(this.addr,t)}function gb(a,e){let t=ti(e,this.size,3);a.uniform3fv(this.addr,t)}function vb(a,e){let t=ti(e,this.size,4);a.uniform4fv(this.addr,t)}function xb(a,e){let t=ti(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function yb(a,e){let t=ti(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function _b(a,e){let t=ti(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Mb(a,e){a.uniform1iv(this.addr,e)}function wb(a,e){a.uniform2iv(this.addr,e)}function Sb(a,e){a.uniform3iv(this.addr,e)}function Eb(a,e){a.uniform4iv(this.addr,e)}function Ab(a,e){a.uniform1uiv(this.addr,e)}function Tb(a,e){a.uniform2uiv(this.addr,e)}function Ib(a,e){a.uniform3uiv(this.addr,e)}function Rb(a,e){a.uniform4uiv(this.addr,e)}function Cb(a,e,t){let n=this.cache,i=e.length,r=Bs(t,i);mt(n,r)||(a.uniform1iv(this.addr,r),gt(n,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||Mh,r[s])}function kb(a,e,t){let n=this.cache,i=e.length,r=Bs(t,i);mt(n,r)||(a.uniform1iv(this.addr,r),gt(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Sh,r[s])}function Pb(a,e,t){let n=this.cache,i=e.length,r=Bs(t,i);mt(n,r)||(a.uniform1iv(this.addr,r),gt(n,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||Eh,r[s])}function Ub(a,e,t){let n=this.cache,i=e.length,r=Bs(t,i);mt(n,r)||(a.uniform1iv(this.addr,r),gt(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||wh,r[s])}function Db(a){switch(a){case 5126:return bb;case 35664:return mb;case 35665:return gb;case 35666:return vb;case 35674:return xb;case 35675:return yb;case 35676:return _b;case 5124:case 35670:return Mb;case 35667:case 35671:return wb;case 35668:case 35672:return Sb;case 35669:case 35673:return Eb;case 5125:return Ab;case 36294:return Tb;case 36295:return Ib;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return Ub}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pb(t.type)}},cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Db(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function hh(a,e){a.seq.push(e),a.map[e.id]=e}function Fb(a,e,t){let n=a.name,i=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),s=sc.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&s+2===i){hh(t,l===void 0?new oc(o,a,e):new cc(o,a,e));break}else{let f=t.map[o];f===void 0&&(f=new lc(o),hh(t,f)),t=f}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);Fb(r,s,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function dh(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var Nb=37297,Lb=0;function Ob(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var fh=new Oe;function Bb(a){Xe._getMatrix(fh,Xe.workingColorSpace,a);let e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(a)){case pi:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function uh(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),r=(a.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ob(a.getShaderSource(e),o)}else return r}function zb(a,e){let t=Bb(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jb(a,e){let t;switch(e){case Cl:t="Linear";break;case kl:t="Reinhard";break;case Pl:t="Cineon";break;case Qr:t="ACESFilmic";break;case Dl:t="AgX";break;case Fl:t="Neutral";break;case Ul:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Os=new V;function Hb(){Xe.getLuminanceCoefficients(Os);let a=Os.x.toFixed(4),e=Os.y.toFixed(4),t=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oi).join(`
`)}function Gb(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wb(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=a.getActiveAttrib(e,i),s=r.name,o=1;r.type===a.FLOAT_MAT2&&(o=2),r.type===a.FLOAT_MAT3&&(o=3),r.type===a.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:a.getAttribLocation(e,s),locationSize:o}}return t}function Oi(a){return a!==""}function ph(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(a){return a.replace(qb,Kb)}var Xb=new Map;function Kb(a,e){let t=He[e];if(t===void 0){let n=Xb.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(a){return a.replace(Jb,Yb)}function Yb(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gh(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zb(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===ki?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Qb(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case la:case ha:e="ENVMAP_TYPE_CUBE";break;case Pi:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $b(a){let e="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===ha&&(e="ENVMAP_MODE_REFRACTION"),e}function em(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case Il:e="ENVMAP_BLENDING_MIX";break;case Rl:e="ENVMAP_BLENDING_ADD";break}return e}function tm(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nm(a,e,t,n){let i=a.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,h=Zb(t),l=Qb(t),u=$b(t),f=em(t),b=tm(t),p=Vb(t),v=Gb(r),m=i.createProgram(),d,c,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Oi).join(`
`),d.length>0&&(d+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Oi).join(`
`),c.length>0&&(c+=`
`)):(d=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),c=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",b?"#define CUBEUV_TEXEL_WIDTH "+b.texelWidth:"",b?"#define CUBEUV_TEXEL_HEIGHT "+b.texelHeight:"",b?"#define CUBEUV_MAX_MIP "+b.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?He.tonemapping_pars_fragment:"",t.toneMapping!==Sn?jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,zb("linearToOutputTexel",t.outputColorSpace),Hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),s=hc(s),s=ph(s,t),s=bh(s,t),o=hc(o),o=ph(o,t),o=bh(o,t),s=mh(s),o=mh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,c=["#define varying in",t.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let y=g+d+s,x=g+c+o,M=dh(i,i.VERTEX_SHADER,y),E=dh(i,i.FRAGMENT_SHADER,x);i.attachShader(m,M),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(I){if(a.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(E)||"",W=U.trim(),j=D.trim(),J=L.trim(),B=!0,te=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,m,M,E);else{let ie=uh(i,M,"vertex"),fe=uh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ie+`
`+fe)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(j===""||J==="")&&(te=!1);te&&(I.diagnostics={runnable:B,programLog:W,vertexShader:{log:j,prefix:d},fragmentShader:{log:J,prefix:c}})}i.deleteShader(M),i.deleteShader(E),C=new Qa(i,m),S=Wb(i,m)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(m,Nb)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var am=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=am++,this.code=e,this.usedTimes=0}};function im(a,e,t,n,i,r,s){let o=new Ba,h=new dc,l=new Set,u=[],f=i.logarithmicDepthBuffer,b=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function d(S,_,I,U,D){let L=U.fog,W=D.geometry,j=S.isMeshStandardMaterial?U.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||j),B=J&&J.mapping===Pi?J.image.height:null,te=v[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=ie!==void 0?ie.length:0,Z=0;W.morphAttributes.position!==void 0&&(Z=1),W.morphAttributes.normal!==void 0&&(Z=2),W.morphAttributes.color!==void 0&&(Z=3);let z,q,Y,O;if(te){let Qe=fn[te];z=Qe.vertexShader,q=Qe.fragmentShader}else z=S.vertexShader,q=S.fragmentShader,h.update(S),Y=h.getVertexShaderID(S),O=h.getFragmentShaderID(S);let G=a.getRenderTarget(),ne=a.state.buffers.depth.getReversed(),ue=D.isInstancedMesh===!0,he=D.isBatchedMesh===!0,ge=!!S.map,qe=!!S.matcap,k=!!J,Ye=!!S.aoMap,Ce=!!S.lightMap,Re=!!S.bumpMap,ye=!!S.normalMap,Ke=!!S.displacementMap,pe=!!S.emissiveMap,Ue=!!S.metalnessMap,ht=!!S.roughnessMap,nt=S.anisotropy>0,R=S.clearcoat>0,w=S.dispersion>0,H=S.iridescence>0,$=S.sheen>0,ae=S.transmission>0,Q=nt&&!!S.anisotropyMap,Te=R&&!!S.clearcoatMap,le=R&&!!S.clearcoatNormalMap,Se=R&&!!S.clearcoatRoughnessMap,we=H&&!!S.iridescenceMap,se=H&&!!S.iridescenceThicknessMap,xe=$&&!!S.sheenColorMap,Fe=$&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,me=!!S.specularColorMap,Be=!!S.specularIntensityMap,P=ae&&!!S.transmissionMap,ce=ae&&!!S.thicknessMap,de=!!S.gradientMap,Me=!!S.alphaMap,re=S.alphaTest>0,ee=!!S.alphaHash,Ae=!!S.extensions,Le=Sn;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Le=a.toneMapping);let at={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:z,fragmentShader:q,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:he,batchingColor:he&&D._colorsTexture!==null,instancing:ue,instancingColor:ue&&D.instanceColor!==null,instancingMorph:ue&&D.morphTexture!==null,supportsVertexTextures:b,outputColorSpace:G===null?a.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:aa,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:qe,envMap:k,envMapMode:k&&J.mapping,envMapCubeUVHeight:B,aoMap:Ye,lightMap:Ce,bumpMap:Re,normalMap:ye,displacementMap:b&&Ke,emissiveMap:pe,normalMapObjectSpace:ye&&S.normalMapType===Bl,normalMapTangentSpace:ye&&S.normalMapType===qo,metalnessMap:Ue,roughnessMap:ht,anisotropy:nt,anisotropyMap:Q,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:le,clearcoatRoughnessMap:Se,dispersion:w,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:se,sheen:$,sheenColorMap:xe,sheenRoughnessMap:Fe,specularMap:Ie,specularColorMap:me,specularIntensityMap:Be,transmission:ae,transmissionMap:P,thicknessMap:ce,gradientMap:de,opaque:S.transparent===!1&&S.blending===ea&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:ee,combine:S.combine,mapUv:ge&&m(S.map.channel),aoMapUv:Ye&&m(S.aoMap.channel),lightMapUv:Ce&&m(S.lightMap.channel),bumpMapUv:Re&&m(S.bumpMap.channel),normalMapUv:ye&&m(S.normalMap.channel),displacementMapUv:Ke&&m(S.displacementMap.channel),emissiveMapUv:pe&&m(S.emissiveMap.channel),metalnessMapUv:Ue&&m(S.metalnessMap.channel),roughnessMapUv:ht&&m(S.roughnessMap.channel),anisotropyMapUv:Q&&m(S.anisotropyMap.channel),clearcoatMapUv:Te&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&m(S.sheenRoughnessMap.channel),specularMapUv:Ie&&m(S.specularMap.channel),specularColorMapUv:me&&m(S.specularColorMap.channel),specularIntensityMapUv:Be&&m(S.specularIntensityMap.channel),transmissionMapUv:P&&m(S.transmissionMap.channel),thicknessMapUv:ce&&m(S.thicknessMap.channel),alphaMapUv:Me&&m(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ye||nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(ge||Me),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Z,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&I.length>0,shadowMapType:a.shadowMap.type,toneMapping:Le,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===$e,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===$e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gt,flipSided:S.side===Ct,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ae&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&S.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function c(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)_.push(I),_.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(g(_,S),y(_,S),_.push(a.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function g(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let _=v[S.type],I;if(_){let U=fn[_];I=Yl.clone(U.uniforms)}else I=S.uniforms;return I}function M(S,_){let I;for(let U=0,D=u.length;U<D;U++){let L=u[U];if(L.cacheKey===_){I=L,++I.usedTimes;break}}return I===void 0&&(I=new nm(a,_,S,r),u.push(I)),I}function E(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function T(S){h.remove(S)}function C(){h.dispose()}return{getParameters:d,getProgramCacheKey:c,getUniforms:x,acquireProgram:M,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:C}}function rm(){let a=new WeakMap;function e(s){return a.has(s)}function t(s){let o=a.get(s);return o===void 0&&(o={},a.set(s,o)),o}function n(s){a.delete(s)}function i(s,o,h){a.get(s)[o]=h}function r(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function sm(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function vh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function xh(){let a=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function s(f,b,p,v,m,d){let c=a[e];return c===void 0?(c={id:f.id,object:f,geometry:b,material:p,groupOrder:v,renderOrder:f.renderOrder,z:m,group:d},a[e]=c):(c.id=f.id,c.object=f,c.geometry=b,c.material=p,c.groupOrder=v,c.renderOrder=f.renderOrder,c.z=m,c.group=d),e++,c}function o(f,b,p,v,m,d){let c=s(f,b,p,v,m,d);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):t.push(c)}function h(f,b,p,v,m,d){let c=s(f,b,p,v,m,d);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):t.unshift(c)}function l(f,b){t.length>1&&t.sort(f||sm),n.length>1&&n.sort(b||vh),i.length>1&&i.sort(b||vh)}function u(){for(let f=e,b=a.length;f<b;f++){let p=a[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:h,finish:u,sort:l}}function om(){let a=new WeakMap;function e(n,i){let r=a.get(n),s;return r===void 0?(s=new xh,a.set(n,[s])):i>=r.length?(s=new xh,r.push(s)):s=r[i],s}function t(){a=new WeakMap}return{get:e,dispose:t}}function cm(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return a[e.id]=t,t}}}function lm(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var hm=0;function dm(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function fm(a){let e=new cm,t=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,r=new st,s=new st;function o(l){let u=0,f=0,b=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,v=0,m=0,d=0,c=0,g=0,y=0,x=0,M=0,E=0,T=0;l.sort(dm);for(let S=0,_=l.length;S<_;S++){let I=l[S],U=I.color,D=I.intensity,L=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*D,f+=U.g*D,b+=U.b*D;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],D);T++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,g++}n.directional[p]=j,p++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(U).multiplyScalar(D),j.distance=L,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[m]=j;let J=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,J.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[m]=J.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,n.spotShadow[m]=B,n.spotShadowMap[m]=W,x++}m++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(U).multiplyScalar(D),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[d]=j,d++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let J=I.shadow,B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,B.shadowCameraNear=J.camera.near,B.shadowCameraFar=J.camera.far,n.pointShadow[v]=B,n.pointShadowMap[v]=W,n.pointShadowMatrix[v]=I.shadow.matrix,y++}n.point[v]=j,v++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(D),j.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[c]=j,c++}}d>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=b;let C=n.hash;(C.directionalLength!==p||C.pointLength!==v||C.spotLength!==m||C.rectAreaLength!==d||C.hemiLength!==c||C.numDirectionalShadows!==g||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=d,n.point.length=v,n.hemi.length=c,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=p,C.pointLength=v,C.spotLength=m,C.rectAreaLength=d,C.hemiLength=c,C.numDirectionalShadows=g,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=T,n.version=hm++)}function h(l,u){let f=0,b=0,p=0,v=0,m=0,d=u.matrixWorldInverse;for(let c=0,g=l.length;c<g;c++){let y=l[c];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(d),f++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),s.identity(),r.copy(y.matrixWorld),r.premultiply(d),s.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){let x=n.point[b];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),b++}else if(y.isHemisphereLight){let x=n.hemi[m];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(d),m++}}}return{setup:o,setupView:h,state:n}}function yh(a){let e=new fm(a),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function s(u){n.push(u)}function o(){e.setup(t)}function h(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:s}}function um(a){let e=new WeakMap;function t(i,r=0){let s=e.get(i),o;return s===void 0?(o=new yh(a),e.set(i,[o])):r>=s.length?(o=new yh(a),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bm=`uniform sampler2D shadow_pass;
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
}`;function mm(a,e,t){let n=new Ha,i=new Ve,r=new Ve,s=new lt,o=new Ur({depthPacking:Ol}),h=new Dr,l={},u=t.maxTextureSize,f={[yn]:Ct,[Ct]:yn,[Gt]:Gt},b=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:pm,fragmentShader:bm}),p=b.clone();p.defines.HORIZONTAL_PASS=1;let v=new _t;v.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ut(v,b),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let c=this.type;this.render=function(E,T,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let S=a.getRenderTarget(),_=a.getActiveCubeFace(),I=a.getActiveMipmapLevel(),U=a.state;U.setBlending(wn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=c!==hn&&this.type===hn,L=c===hn&&this.type!==hn;for(let W=0,j=E.length;W<j;W++){let J=E[W],B=J.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let te=B.getFrameExtents();if(i.multiply(te),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/te.x),i.x=r.x*te.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/te.y),i.y=r.y*te.y,B.mapSize.y=r.y)),B.map===null||D===!0||L===!0){let fe=this.type!==hn?{minFilter:Vt,magFilter:Vt}:{};B.map!==null&&B.map.dispose(),B.map=new on(i.x,i.y,fe),B.map.texture.name=J.name+".shadowMap",B.camera.updateProjectionMatrix()}a.setRenderTarget(B.map),a.clear();let ie=B.getViewportCount();for(let fe=0;fe<ie;fe++){let Z=B.getViewport(fe);s.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(s),B.updateMatrices(J,fe),n=B.getFrustum(),x(T,C,B.camera,J,this.type)}B.isPointLightShadow!==!0&&this.type===hn&&g(B,C),B.needsUpdate=!1}c=this.type,d.needsUpdate=!1,a.setRenderTarget(S,_,I)};function g(E,T){let C=e.update(m);b.defines.VSM_SAMPLES!==E.blurSamples&&(b.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,b.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(i.x,i.y)),b.uniforms.shadow_pass.value=E.map.texture,b.uniforms.resolution.value=E.mapSize,b.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(T,null,C,b,m,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(T,null,C,p,m,null)}function y(E,T,C,S){let _=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)_=I;else if(_=C.isPointLight===!0?h:o,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=_.uuid,D=T.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let W=L[D];W===void 0&&(W=_.clone(),L[D]=W,T.addEventListener("dispose",M)),_=W}if(_.visible=T.visible,_.wireframe=T.wireframe,S===hn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:f[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=a.properties.get(_);U.light=C}return _}function x(E,T,C,S,_){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let D=e.update(E),L=E.material;if(Array.isArray(L)){let W=D.groups;for(let j=0,J=W.length;j<J;j++){let B=W[j],te=L[B.materialIndex];if(te&&te.visible){let ie=y(E,te,S,_);E.onBeforeShadow(a,E,T,C,D,ie,B),a.renderBufferDirect(C,null,D,ie,E,B),E.onAfterShadow(a,E,T,C,D,ie,B)}}}else if(L.visible){let W=y(E,L,S,_);E.onBeforeShadow(a,E,T,C,D,W,null),a.renderBufferDirect(C,null,D,W,E,null),E.onAfterShadow(a,E,T,C,D,W,null)}}let U=E.children;for(let D=0,L=U.length;D<L;D++)x(U[D],T,C,S,_)}function M(E){E.target.removeEventListener("dispose",M);for(let C in l){let S=l[C],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var gm={[Wr]:qr,[Xr]:Yr,[Kr]:Zr,[ta]:Jr,[qr]:Wr,[Yr]:Xr,[Zr]:Kr,[Jr]:ta};function vm(a,e){function t(){let P=!1,ce=new lt,de=null,Me=new lt(0,0,0,0);return{setMask:function(re){de!==re&&!P&&(a.colorMask(re,re,re,re),de=re)},setLocked:function(re){P=re},setClear:function(re,ee,Ae,Le,at){at===!0&&(re*=Le,ee*=Le,Ae*=Le),ce.set(re,ee,Ae,Le),Me.equals(ce)===!1&&(a.clearColor(re,ee,Ae,Le),Me.copy(ce))},reset:function(){P=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let P=!1,ce=!1,de=null,Me=null,re=null;return{setReversed:function(ee){if(ce!==ee){let Ae=e.get("EXT_clip_control");ee?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ce=ee;let Le=re;re=null,this.setClear(Le)}},getReversed:function(){return ce},setTest:function(ee){ee?G(a.DEPTH_TEST):ne(a.DEPTH_TEST)},setMask:function(ee){de!==ee&&!P&&(a.depthMask(ee),de=ee)},setFunc:function(ee){if(ce&&(ee=gm[ee]),Me!==ee){switch(ee){case Wr:a.depthFunc(a.NEVER);break;case qr:a.depthFunc(a.ALWAYS);break;case Xr:a.depthFunc(a.LESS);break;case ta:a.depthFunc(a.LEQUAL);break;case Kr:a.depthFunc(a.EQUAL);break;case Jr:a.depthFunc(a.GEQUAL);break;case Yr:a.depthFunc(a.GREATER);break;case Zr:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Me=ee}},setLocked:function(ee){P=ee},setClear:function(ee){re!==ee&&(ce&&(ee=1-ee),a.clearDepth(ee),re=ee)},reset:function(){P=!1,de=null,Me=null,re=null,ce=!1}}}function i(){let P=!1,ce=null,de=null,Me=null,re=null,ee=null,Ae=null,Le=null,at=null;return{setTest:function(Qe){P||(Qe?G(a.STENCIL_TEST):ne(a.STENCIL_TEST))},setMask:function(Qe){ce!==Qe&&!P&&(a.stencilMask(Qe),ce=Qe)},setFunc:function(Qe,un,rn){(de!==Qe||Me!==un||re!==rn)&&(a.stencilFunc(Qe,un,rn),de=Qe,Me=un,re=rn)},setOp:function(Qe,un,rn){(ee!==Qe||Ae!==un||Le!==rn)&&(a.stencilOp(Qe,un,rn),ee=Qe,Ae=un,Le=rn)},setLocked:function(Qe){P=Qe},setClear:function(Qe){at!==Qe&&(a.clearStencil(Qe),at=Qe)},reset:function(){P=!1,ce=null,de=null,Me=null,re=null,ee=null,Ae=null,Le=null,at=null}}}let r=new t,s=new n,o=new i,h=new WeakMap,l=new WeakMap,u={},f={},b=new WeakMap,p=[],v=null,m=!1,d=null,c=null,g=null,y=null,x=null,M=null,E=null,T=new je(0,0,0),C=0,S=!1,_=null,I=null,U=null,D=null,L=null,W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,J=0,B=a.getParameter(a.VERSION);B.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(B)[1]),j=J>=1):B.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),j=J>=2);let te=null,ie={},fe=a.getParameter(a.SCISSOR_BOX),Z=a.getParameter(a.VIEWPORT),z=new lt().fromArray(fe),q=new lt().fromArray(Z);function Y(P,ce,de,Me){let re=new Uint8Array(4),ee=a.createTexture();a.bindTexture(P,ee),a.texParameteri(P,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(P,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ae=0;Ae<de;Ae++)P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY?a.texImage3D(ce,0,a.RGBA,1,1,Me,0,a.RGBA,a.UNSIGNED_BYTE,re):a.texImage2D(ce+Ae,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,re);return ee}let O={};O[a.TEXTURE_2D]=Y(a.TEXTURE_2D,a.TEXTURE_2D,1),O[a.TEXTURE_CUBE_MAP]=Y(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[a.TEXTURE_2D_ARRAY]=Y(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),O[a.TEXTURE_3D]=Y(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),G(a.DEPTH_TEST),s.setFunc(ta),Re(!1),ye(Po),G(a.CULL_FACE),Ye(wn);function G(P){u[P]!==!0&&(a.enable(P),u[P]=!0)}function ne(P){u[P]!==!1&&(a.disable(P),u[P]=!1)}function ue(P,ce){return f[P]!==ce?(a.bindFramebuffer(P,ce),f[P]=ce,P===a.DRAW_FRAMEBUFFER&&(f[a.FRAMEBUFFER]=ce),P===a.FRAMEBUFFER&&(f[a.DRAW_FRAMEBUFFER]=ce),!0):!1}function he(P,ce){let de=p,Me=!1;if(P){de=b.get(ce),de===void 0&&(de=[],b.set(ce,de));let re=P.textures;if(de.length!==re.length||de[0]!==a.COLOR_ATTACHMENT0){for(let ee=0,Ae=re.length;ee<Ae;ee++)de[ee]=a.COLOR_ATTACHMENT0+ee;de.length=re.length,Me=!0}}else de[0]!==a.BACK&&(de[0]=a.BACK,Me=!0);Me&&a.drawBuffers(de)}function ge(P){return v!==P?(a.useProgram(P),v=P,!0):!1}let qe={[Ln]:a.FUNC_ADD,[dl]:a.FUNC_SUBTRACT,[fl]:a.FUNC_REVERSE_SUBTRACT};qe[ul]=a.MIN,qe[pl]=a.MAX;let k={[bl]:a.ZERO,[ml]:a.ONE,[gl]:a.SRC_COLOR,[xr]:a.SRC_ALPHA,[wl]:a.SRC_ALPHA_SATURATE,[_l]:a.DST_COLOR,[xl]:a.DST_ALPHA,[vl]:a.ONE_MINUS_SRC_COLOR,[yr]:a.ONE_MINUS_SRC_ALPHA,[Ml]:a.ONE_MINUS_DST_COLOR,[yl]:a.ONE_MINUS_DST_ALPHA,[Sl]:a.CONSTANT_COLOR,[El]:a.ONE_MINUS_CONSTANT_COLOR,[Al]:a.CONSTANT_ALPHA,[Tl]:a.ONE_MINUS_CONSTANT_ALPHA};function Ye(P,ce,de,Me,re,ee,Ae,Le,at,Qe){if(P===wn){m===!0&&(ne(a.BLEND),m=!1);return}if(m===!1&&(G(a.BLEND),m=!0),P!==hl){if(P!==d||Qe!==S){if((c!==Ln||x!==Ln)&&(a.blendEquation(a.FUNC_ADD),c=Ln,x=Ln),Qe)switch(P){case ea:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Uo:a.blendFunc(a.ONE,a.ONE);break;case Do:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Fo:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ea:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Uo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Do:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}g=null,y=null,M=null,E=null,T.set(0,0,0),C=0,d=P,S=Qe}return}re=re||ce,ee=ee||de,Ae=Ae||Me,(ce!==c||re!==x)&&(a.blendEquationSeparate(qe[ce],qe[re]),c=ce,x=re),(de!==g||Me!==y||ee!==M||Ae!==E)&&(a.blendFuncSeparate(k[de],k[Me],k[ee],k[Ae]),g=de,y=Me,M=ee,E=Ae),(Le.equals(T)===!1||at!==C)&&(a.blendColor(Le.r,Le.g,Le.b,at),T.copy(Le),C=at),d=P,S=!1}function Ce(P,ce){P.side===Gt?ne(a.CULL_FACE):G(a.CULL_FACE);let de=P.side===Ct;ce&&(de=!de),Re(de),P.blending===ea&&P.transparent===!1?Ye(wn):Ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),r.setMask(P.colorWrite);let Me=P.stencilWrite;o.setTest(Me),Me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?G(a.SAMPLE_ALPHA_TO_COVERAGE):ne(a.SAMPLE_ALPHA_TO_COVERAGE)}function Re(P){_!==P&&(P?a.frontFace(a.CW):a.frontFace(a.CCW),_=P)}function ye(P){P!==ol?(G(a.CULL_FACE),P!==I&&(P===Po?a.cullFace(a.BACK):P===cl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ne(a.CULL_FACE),I=P}function Ke(P){P!==U&&(j&&a.lineWidth(P),U=P)}function pe(P,ce,de){P?(G(a.POLYGON_OFFSET_FILL),(D!==ce||L!==de)&&(a.polygonOffset(ce,de),D=ce,L=de)):ne(a.POLYGON_OFFSET_FILL)}function Ue(P){P?G(a.SCISSOR_TEST):ne(a.SCISSOR_TEST)}function ht(P){P===void 0&&(P=a.TEXTURE0+W-1),te!==P&&(a.activeTexture(P),te=P)}function nt(P,ce,de){de===void 0&&(te===null?de=a.TEXTURE0+W-1:de=te);let Me=ie[de];Me===void 0&&(Me={type:void 0,texture:void 0},ie[de]=Me),(Me.type!==P||Me.texture!==ce)&&(te!==de&&(a.activeTexture(de),te=de),a.bindTexture(P,ce||O[P]),Me.type=P,Me.texture=ce)}function R(){let P=ie[te];P!==void 0&&P.type!==void 0&&(a.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function w(){try{a.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{a.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{a.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{a.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{a.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{a.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{a.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{a.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{a.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{a.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xe(P){z.equals(P)===!1&&(a.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function Fe(P){q.equals(P)===!1&&(a.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function Ie(P,ce){let de=l.get(ce);de===void 0&&(de=new WeakMap,l.set(ce,de));let Me=de.get(P);Me===void 0&&(Me=a.getUniformBlockIndex(ce,P.name),de.set(P,Me))}function me(P,ce){let Me=l.get(ce).get(P);h.get(ce)!==Me&&(a.uniformBlockBinding(ce,Me,P.__bindingPointIndex),h.set(ce,Me))}function Be(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),s.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},te=null,ie={},f={},b=new WeakMap,p=[],v=null,m=!1,d=null,c=null,g=null,y=null,x=null,M=null,E=null,T=new je(0,0,0),C=0,S=!1,_=null,I=null,U=null,D=null,L=null,z.set(0,0,a.canvas.width,a.canvas.height),q.set(0,0,a.canvas.width,a.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:G,disable:ne,bindFramebuffer:ue,drawBuffers:he,useProgram:ge,setBlending:Ye,setMaterial:Ce,setFlipSided:Re,setCullFace:ye,setLineWidth:Ke,setPolygonOffset:pe,setScissorTest:Ue,activeTexture:ht,bindTexture:nt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:we,texImage3D:se,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:le,texStorage3D:Se,texSubImage2D:$,texSubImage3D:ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:Te,scissor:xe,viewport:Fe,reset:Be}}function xm(a,e,t,n,i,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,u=new WeakMap,f,b=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,w){return p?new OffscreenCanvas(R,w):Na("canvas")}function m(R,w,H){let $=1,ae=nt(R);if((ae.width>H||ae.height>H)&&($=H/Math.max(ae.width,ae.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor($*ae.width),Te=Math.floor($*ae.height);f===void 0&&(f=v(Q,Te));let le=w?v(Q,Te):f;return le.width=Q,le.height=Te,le.getContext("2d").drawImage(R,0,0,Q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+Te+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function d(R){return R.generateMipmaps}function c(R){a.generateMipmap(R)}function g(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(R,w,H,$,ae=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===a.RED&&(H===a.FLOAT&&(Q=a.R32F),H===a.HALF_FLOAT&&(Q=a.R16F),H===a.UNSIGNED_BYTE&&(Q=a.R8)),w===a.RED_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.R8UI),H===a.UNSIGNED_SHORT&&(Q=a.R16UI),H===a.UNSIGNED_INT&&(Q=a.R32UI),H===a.BYTE&&(Q=a.R8I),H===a.SHORT&&(Q=a.R16I),H===a.INT&&(Q=a.R32I)),w===a.RG&&(H===a.FLOAT&&(Q=a.RG32F),H===a.HALF_FLOAT&&(Q=a.RG16F),H===a.UNSIGNED_BYTE&&(Q=a.RG8)),w===a.RG_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RG8UI),H===a.UNSIGNED_SHORT&&(Q=a.RG16UI),H===a.UNSIGNED_INT&&(Q=a.RG32UI),H===a.BYTE&&(Q=a.RG8I),H===a.SHORT&&(Q=a.RG16I),H===a.INT&&(Q=a.RG32I)),w===a.RGB_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RGB8UI),H===a.UNSIGNED_SHORT&&(Q=a.RGB16UI),H===a.UNSIGNED_INT&&(Q=a.RGB32UI),H===a.BYTE&&(Q=a.RGB8I),H===a.SHORT&&(Q=a.RGB16I),H===a.INT&&(Q=a.RGB32I)),w===a.RGBA_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RGBA8UI),H===a.UNSIGNED_SHORT&&(Q=a.RGBA16UI),H===a.UNSIGNED_INT&&(Q=a.RGBA32UI),H===a.BYTE&&(Q=a.RGBA8I),H===a.SHORT&&(Q=a.RGBA16I),H===a.INT&&(Q=a.RGBA32I)),w===a.RGB&&(H===a.UNSIGNED_INT_5_9_9_9_REV&&(Q=a.RGB9_E5),H===a.UNSIGNED_INT_10F_11F_11F_REV&&(Q=a.R11F_G11F_B10F)),w===a.RGBA){let Te=ae?pi:Xe.getTransfer($);H===a.FLOAT&&(Q=a.RGBA32F),H===a.HALF_FLOAT&&(Q=a.RGBA16F),H===a.UNSIGNED_BYTE&&(Q=Te===$e?a.SRGB8_ALPHA8:a.RGBA8),H===a.UNSIGNED_SHORT_4_4_4_4&&(Q=a.RGBA4),H===a.UNSIGNED_SHORT_5_5_5_1&&(Q=a.RGB5_A1)}return(Q===a.R16F||Q===a.R32F||Q===a.RG16F||Q===a.RG32F||Q===a.RGBA16F||Q===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,w){let H;return R?w===null||w===Gn||w===Xa?H=a.DEPTH24_STENCIL8:w===dn?H=a.DEPTH32F_STENCIL8:w===Wa&&(H=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Xa?H=a.DEPTH_COMPONENT24:w===dn?H=a.DEPTH_COMPONENT32F:w===Wa&&(H=a.DEPTH_COMPONENT16),H}function M(R,w){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==$t?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){let w=R.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&u.delete(w)}function T(R){let w=R.target;w.removeEventListener("dispose",T),_(w)}function C(R){let w=n.get(R);if(w.__webglInit===void 0)return;let H=R.source,$=b.get(H);if($){let ae=$[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(R),Object.keys($).length===0&&b.delete(H)}n.remove(R)}function S(R){let w=n.get(R);a.deleteTexture(w.__webglTexture);let H=R.source,$=b.get(H);delete $[w.__cacheKey],s.memory.textures--}function _(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ae=0;ae<w.__webglFramebuffer[$].length;ae++)a.deleteFramebuffer(w.__webglFramebuffer[$][ae]);else a.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)a.deleteFramebuffer(w.__webglFramebuffer[$]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=R.textures;for(let $=0,ae=H.length;$<ae;$++){let Q=n.get(H[$]);Q.__webglTexture&&(a.deleteTexture(Q.__webglTexture),s.memory.textures--),n.remove(H[$])}n.remove(R)}let I=0;function U(){I=0}function D(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function L(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function W(R,w){let H=n.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,H.__webglTexture,a.TEXTURE0+w)}function j(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){O(H,R,w);return}t.bindTexture(a.TEXTURE_2D_ARRAY,H.__webglTexture,a.TEXTURE0+w)}function J(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){O(H,R,w);return}t.bindTexture(a.TEXTURE_3D,H.__webglTexture,a.TEXTURE0+w)}function B(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){G(H,R,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+w)}let te={[na]:a.REPEAT,[Nn]:a.CLAMP_TO_EDGE,[_r]:a.MIRRORED_REPEAT},ie={[Vt]:a.NEAREST,[Nl]:a.NEAREST_MIPMAP_NEAREST,[Ui]:a.NEAREST_MIPMAP_LINEAR,[$t]:a.LINEAR,[ts]:a.LINEAR_MIPMAP_NEAREST,[Vn]:a.LINEAR_MIPMAP_LINEAR},fe={[zl]:a.NEVER,[ql]:a.ALWAYS,[jl]:a.LESS,[Xo]:a.LEQUAL,[Hl]:a.EQUAL,[Wl]:a.GEQUAL,[Vl]:a.GREATER,[Gl]:a.NOTEQUAL};function Z(R,w){if(w.type===dn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===$t||w.magFilter===ts||w.magFilter===Ui||w.magFilter===Vn||w.minFilter===$t||w.minFilter===ts||w.minFilter===Ui||w.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,te[w.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,te[w.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,te[w.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,ie[w.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,ie[w.minFilter]),w.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vt||w.minFilter!==Ui&&w.minFilter!==Vn||w.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function z(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));let $=w.source,ae=b.get($);ae===void 0&&(ae={},b.set($,ae));let Q=L(w);if(Q!==R.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:a.createTexture(),usedTimes:0},s.memory.textures++,H=!0),ae[Q].usedTimes++;let Te=ae[R.__cacheKey];Te!==void 0&&(ae[R.__cacheKey].usedTimes--,Te.usedTimes===0&&S(w)),R.__cacheKey=Q,R.__webglTexture=ae[Q].texture}return H}function q(R,w,H){return Math.floor(Math.floor(R/H)/w)}function Y(R,w,H,$){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,H,$,w.data);else{Q.sort((se,xe)=>se.start-xe.start);let Te=0;for(let se=1;se<Q.length;se++){let xe=Q[Te],Fe=Q[se],Ie=xe.start+xe.count,me=q(Fe.start,w.width,4),Be=q(xe.start,w.width,4);Fe.start<=Ie+1&&me===Be&&q(Fe.start+Fe.count-1,w.width,4)===me?xe.count=Math.max(xe.count,Fe.start+Fe.count-xe.start):(++Te,Q[Te]=Fe)}Q.length=Te+1;let le=a.getParameter(a.UNPACK_ROW_LENGTH),Se=a.getParameter(a.UNPACK_SKIP_PIXELS),we=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let se=0,xe=Q.length;se<xe;se++){let Fe=Q[se],Ie=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),Be=Ie%w.width,P=Math.floor(Ie/w.width),ce=me,de=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Be),a.pixelStorei(a.UNPACK_SKIP_ROWS,P),t.texSubImage2D(a.TEXTURE_2D,0,Be,P,ce,de,H,$,w.data)}R.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,le),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Se),a.pixelStorei(a.UNPACK_SKIP_ROWS,we)}}function O(R,w,H){let $=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=a.TEXTURE_3D);let ae=z(R,w),Q=w.source;t.bindTexture($,R.__webglTexture,a.TEXTURE0+H);let Te=n.get(Q);if(Q.version!==Te.__version||ae===!0){t.activeTexture(a.TEXTURE0+H);let le=Xe.getPrimaries(Xe.workingColorSpace),Se=w.colorSpace===En?null:Xe.getPrimaries(w.colorSpace),we=w.colorSpace===En||le===Se?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=m(w.image,!1,i.maxTextureSize);se=ht(w,se);let xe=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),Ie=y(w.internalFormat,xe,Fe,w.colorSpace,w.isVideoTexture);Z($,w);let me,Be=w.mipmaps,P=w.isVideoTexture!==!0,ce=Te.__version===void 0||ae===!0,de=Q.dataReady,Me=M(w,se);if(w.isDepthTexture)Ie=x(w.format===Ka,w.type),ce&&(P?t.texStorage2D(a.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(a.TEXTURE_2D,0,Ie,se.width,se.height,0,xe,Fe,null));else if(w.isDataTexture)if(Be.length>0){P&&ce&&t.texStorage2D(a.TEXTURE_2D,Me,Ie,Be[0].width,Be[0].height);for(let re=0,ee=Be.length;re<ee;re++)me=Be[re],P?de&&t.texSubImage2D(a.TEXTURE_2D,re,0,0,me.width,me.height,xe,Fe,me.data):t.texImage2D(a.TEXTURE_2D,re,Ie,me.width,me.height,0,xe,Fe,me.data);w.generateMipmaps=!1}else P?(ce&&t.texStorage2D(a.TEXTURE_2D,Me,Ie,se.width,se.height),de&&Y(w,se,xe,Fe)):t.texImage2D(a.TEXTURE_2D,0,Ie,se.width,se.height,0,xe,Fe,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){P&&ce&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Me,Ie,Be[0].width,Be[0].height,se.depth);for(let re=0,ee=Be.length;re<ee;re++)if(me=Be[re],w.format!==Wt)if(xe!==null)if(P){if(de)if(w.layerUpdates.size>0){let Ae=ec(me.width,me.height,w.format,w.type);for(let Le of w.layerUpdates){let at=me.data.subarray(Le*Ae/me.data.BYTES_PER_ELEMENT,(Le+1)*Ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,re,0,0,Le,me.width,me.height,1,xe,at)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,se.depth,xe,me.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,re,Ie,me.width,me.height,se.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?de&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,se.depth,xe,Fe,me.data):t.texImage3D(a.TEXTURE_2D_ARRAY,re,Ie,me.width,me.height,se.depth,0,xe,Fe,me.data)}else{P&&ce&&t.texStorage2D(a.TEXTURE_2D,Me,Ie,Be[0].width,Be[0].height);for(let re=0,ee=Be.length;re<ee;re++)me=Be[re],w.format!==Wt?xe!==null?P?de&&t.compressedTexSubImage2D(a.TEXTURE_2D,re,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(a.TEXTURE_2D,re,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?de&&t.texSubImage2D(a.TEXTURE_2D,re,0,0,me.width,me.height,xe,Fe,me.data):t.texImage2D(a.TEXTURE_2D,re,Ie,me.width,me.height,0,xe,Fe,me.data)}else if(w.isDataArrayTexture)if(P){if(ce&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Me,Ie,se.width,se.height,se.depth),de)if(w.layerUpdates.size>0){let re=ec(se.width,se.height,w.format,w.type);for(let ee of w.layerUpdates){let Ae=se.data.subarray(ee*re/se.data.BYTES_PER_ELEMENT,(ee+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,xe,Fe,Ae)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,Fe,se.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,xe,Fe,se.data);else if(w.isData3DTexture)P?(ce&&t.texStorage3D(a.TEXTURE_3D,Me,Ie,se.width,se.height,se.depth),de&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,Fe,se.data)):t.texImage3D(a.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,xe,Fe,se.data);else if(w.isFramebufferTexture){if(ce)if(P)t.texStorage2D(a.TEXTURE_2D,Me,Ie,se.width,se.height);else{let re=se.width,ee=se.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(a.TEXTURE_2D,Ae,Ie,re,ee,0,xe,Fe,null),re>>=1,ee>>=1}}else if(Be.length>0){if(P&&ce){let re=nt(Be[0]);t.texStorage2D(a.TEXTURE_2D,Me,Ie,re.width,re.height)}for(let re=0,ee=Be.length;re<ee;re++)me=Be[re],P?de&&t.texSubImage2D(a.TEXTURE_2D,re,0,0,xe,Fe,me):t.texImage2D(a.TEXTURE_2D,re,Ie,xe,Fe,me);w.generateMipmaps=!1}else if(P){if(ce){let re=nt(se);t.texStorage2D(a.TEXTURE_2D,Me,Ie,re.width,re.height)}de&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,xe,Fe,se)}else t.texImage2D(a.TEXTURE_2D,0,Ie,xe,Fe,se);d(w)&&c($),Te.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function G(R,w,H){if(w.image.length!==6)return;let $=z(R,w),ae=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+H);let Q=n.get(ae);if(ae.version!==Q.__version||$===!0){t.activeTexture(a.TEXTURE0+H);let Te=Xe.getPrimaries(Xe.workingColorSpace),le=w.colorSpace===En?null:Xe.getPrimaries(w.colorSpace),Se=w.colorSpace===En||Te===le?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!we&&!se?xe[ee]=m(w.image[ee],!0,i.maxCubemapSize):xe[ee]=se?w.image[ee].image:w.image[ee],xe[ee]=ht(w,xe[ee]);let Fe=xe[0],Ie=r.convert(w.format,w.colorSpace),me=r.convert(w.type),Be=y(w.internalFormat,Ie,me,w.colorSpace),P=w.isVideoTexture!==!0,ce=Q.__version===void 0||$===!0,de=ae.dataReady,Me=M(w,Fe);Z(a.TEXTURE_CUBE_MAP,w);let re;if(we){P&&ce&&t.texStorage2D(a.TEXTURE_CUBE_MAP,Me,Be,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){re=xe[ee].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let Le=re[Ae];w.format!==Wt?Ie!==null?P?de&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae,0,0,Le.width,Le.height,Ie,Le.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae,Be,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae,0,0,Le.width,Le.height,Ie,me,Le.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae,Be,Le.width,Le.height,0,Ie,me,Le.data)}}}else{if(re=w.mipmaps,P&&ce){re.length>0&&Me++;let ee=nt(xe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,Me,Be,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){P?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,Ie,me,xe[ee].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Be,xe[ee].width,xe[ee].height,0,Ie,me,xe[ee].data);for(let Ae=0;Ae<re.length;Ae++){let at=re[Ae].image[ee].image;P?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae+1,0,0,at.width,at.height,Ie,me,at.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae+1,Be,at.width,at.height,0,Ie,me,at.data)}}else{P?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,me,xe[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Be,Ie,me,xe[ee]);for(let Ae=0;Ae<re.length;Ae++){let Le=re[Ae];P?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae+1,0,0,Ie,me,Le.image[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae+1,Be,Ie,me,Le.image[ee])}}}d(w)&&c(a.TEXTURE_CUBE_MAP),Q.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ne(R,w,H,$,ae,Q){let Te=r.convert(H.format,H.colorSpace),le=r.convert(H.type),Se=y(H.internalFormat,Te,le,H.colorSpace),we=n.get(w),se=n.get(H);if(se.__renderTarget=w,!we.__hasExternalTextures){let xe=Math.max(1,w.width>>Q),Fe=Math.max(1,w.height>>Q);ae===a.TEXTURE_3D||ae===a.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Se,xe,Fe,w.depth,0,Te,le,null):t.texImage2D(ae,Q,Se,xe,Fe,0,Te,le,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),pe(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,ae,se.__webglTexture,0,Ke(w)):(ae===a.TEXTURE_2D||ae>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,ae,se.__webglTexture,Q),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ue(R,w,H){if(a.bindRenderbuffer(a.RENDERBUFFER,R),w.depthBuffer){let $=w.depthTexture,ae=$&&$.isDepthTexture?$.type:null,Q=x(w.stencilBuffer,ae),Te=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=Ke(w);pe(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,le,Q,w.width,w.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,le,Q,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Q,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Te,a.RENDERBUFFER,R)}else{let $=w.textures;for(let ae=0;ae<$.length;ae++){let Q=$[ae],Te=r.convert(Q.format,Q.colorSpace),le=r.convert(Q.type),Se=y(Q.internalFormat,Te,le,Q.colorSpace),we=Ke(w);H&&pe(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,we,Se,w.width,w.height):pe(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,we,Se,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Se,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function he(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let ae=$.__webglTexture,Q=Ke(w);if(w.depthTexture.format===Da)pe(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0,Q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0);else if(w.depthTexture.format===Ka)pe(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0,Q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ge(R){let w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",ae)};$.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?he(w.__webglFramebuffer[0],R):he(w.__webglFramebuffer,R)}else if(H){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=a.createRenderbuffer(),ue(w.__webglDepthbuffer[$],R,!1);else{let ae=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,ae,a.RENDERBUFFER,Q)}}else{let $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),ue(w.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,ae,a.RENDERBUFFER,Q)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function qe(R,w,H){let $=n.get(R);w!==void 0&&ne($.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),H!==void 0&&ge(R)}function k(R){let w=R.texture,H=n.get(R),$=n.get(w);R.addEventListener("dispose",T);let ae=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=w.version,s.memory.textures++),Q){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let Se=0;Se<w.mipmaps.length;Se++)H.__webglFramebuffer[le][Se]=a.createFramebuffer()}else H.__webglFramebuffer[le]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)H.__webglFramebuffer[le]=a.createFramebuffer()}else H.__webglFramebuffer=a.createFramebuffer();if(Te)for(let le=0,Se=ae.length;le<Se;le++){let we=n.get(ae[le]);we.__webglTexture===void 0&&(we.__webglTexture=a.createTexture(),s.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=a.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<ae.length;le++){let Se=ae[le];H.__webglColorRenderbuffer[le]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,H.__webglColorRenderbuffer[le]);let we=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),xe=y(Se.internalFormat,we,se,Se.colorSpace,R.isXRRenderTarget===!0),Fe=Ke(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Fe,xe,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+le,a.RENDERBUFFER,H.__webglColorRenderbuffer[le])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=a.createRenderbuffer(),ue(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Q){t.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),Z(a.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ne(H.__webglFramebuffer[le][Se],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se);else ne(H.__webglFramebuffer[le],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);d(w)&&c(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let le=0,Se=ae.length;le<Se;le++){let we=ae[le],se=n.get(we),xe=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(xe,se.__webglTexture),Z(xe,we),ne(H.__webglFramebuffer,R,we,a.COLOR_ATTACHMENT0+le,xe,0),d(we)&&c(xe)}t.unbindTexture()}else{let le=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(le,$.__webglTexture),Z(le,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ne(H.__webglFramebuffer[Se],R,w,a.COLOR_ATTACHMENT0,le,Se);else ne(H.__webglFramebuffer,R,w,a.COLOR_ATTACHMENT0,le,0);d(w)&&c(le),t.unbindTexture()}R.depthBuffer&&ge(R)}function Ye(R){let w=R.textures;for(let H=0,$=w.length;H<$;H++){let ae=w[H];if(d(ae)){let Q=g(R),Te=n.get(ae).__webglTexture;t.bindTexture(Q,Te),c(Q),t.unbindTexture()}}}let Ce=[],Re=[];function ye(R){if(R.samples>0){if(pe(R)===!1){let w=R.textures,H=R.width,$=R.height,ae=a.COLOR_BUFFER_BIT,Q=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Te=n.get(R),le=w.length>1;if(le)for(let we=0;we<w.length;we++)t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Se=R.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<w.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=a.STENCIL_BUFFER_BIT)),le){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let se=n.get(w[we]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,se,0)}a.blitFramebuffer(0,0,H,$,0,0,H,$,ae,a.NEAREST),h===!0&&(Ce.length=0,Re.length=0,Ce.push(a.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ce.push(Q),Re.push(Q),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Re)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),le)for(let we=0;we<w.length;we++){t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let se=n.get(w[we]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,se,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&h){let w=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function Ke(R){return Math.min(i.maxSamples,R.samples)}function pe(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(R){let w=s.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function ht(R,w){let H=R.colorSpace,$=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==aa&&H!==En&&(Xe.getTransfer(H)===$e?($!==Wt||ae!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=J,this.setTextureCube=B,this.rebindTextures=qe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=pe}function ym(a,e){function t(n,i=En){let r,s=Xe.getTransfer(i);if(n===tn)return a.UNSIGNED_BYTE;if(n===as)return a.UNSIGNED_SHORT_4_4_4_4;if(n===is)return a.UNSIGNED_SHORT_5_5_5_1;if(n===zo)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oo)return a.BYTE;if(n===Bo)return a.SHORT;if(n===Wa)return a.UNSIGNED_SHORT;if(n===ns)return a.INT;if(n===Gn)return a.UNSIGNED_INT;if(n===dn)return a.FLOAT;if(n===qa)return a.HALF_FLOAT;if(n===Ho)return a.ALPHA;if(n===Vo)return a.RGB;if(n===Wt)return a.RGBA;if(n===Da)return a.DEPTH_COMPONENT;if(n===Ka)return a.DEPTH_STENCIL;if(n===Go)return a.RED;if(n===rs)return a.RED_INTEGER;if(n===Wo)return a.RG;if(n===ss)return a.RG_INTEGER;if(n===os)return a.RGBA_INTEGER;if(n===Di||n===Fi||n===Ni||n===Li)if(s===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Di)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ni)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Li)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Di)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ni)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Li)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cs||n===ls||n===hs||n===ds)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ls)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ds)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fs||n===us||n===ps)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fs||n===us)return s===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ps)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bs||n===ms||n===gs||n===vs||n===xs||n===ys||n===_s||n===Ms||n===ws||n===Ss||n===Es||n===As||n===Ts||n===Is)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bs)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ms)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gs)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vs)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xs)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ys)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_s)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ms)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ws)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ss)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Es)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===As)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ts)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Is)return s===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rs||n===Cs||n===ks)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rs)return s===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cs)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ks)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ps||n===Us||n===Ds||n===Fs)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Us)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ds)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fs)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xa?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Si(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:_m,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends _n{constructor(e,t){super();let n=this,i=null,r=1,s=null,o="local-floor",h=1,l=null,u=null,f=null,b=null,p=null,v=null,m=typeof XRWebGLBinding<"u",d=new uc,c={},g=t.getContextAttributes(),y=null,x=null,M=[],E=[],T=new Ve,C=null,S=new xt;S.viewport=new lt;let _=new xt;_.viewport=new lt;let I=[S,_],U=new Gr,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=M[O];return G===void 0&&(G=new ja,M[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=M[O];return G===void 0&&(G=new ja,M[O]=G),G.getGripSpace()},this.getHand=function(O){let G=M[O];return G===void 0&&(G=new ja,M[O]=G),G.getHandSpace()};function W(O){let G=E.indexOf(O.inputSource);if(G===-1)return;let ne=M[G];ne!==void 0&&(ne.update(O.inputSource,O.frame,l||s),ne.dispatchEvent({type:O.type,data:O.inputSource}))}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",J);for(let O=0;O<M.length;O++){let G=E[O];G!==null&&(E[O]=null,M[O].disconnect(G))}D=null,L=null,d.reset();for(let O in c)delete c[O];e.setRenderTarget(y),p=null,b=null,f=null,i=null,x=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return b!==null?b:p},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ue=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Ka:Da,ue=g.stencil?Xa:Gn);let ge={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),b=f.createProjectionLayer(ge),i.updateRenderState({layers:[b]}),e.setPixelRatio(1),e.setSize(b.textureWidth,b.textureHeight,!1),x=new on(b.textureWidth,b.textureHeight,{format:Wt,type:tn,depthTexture:new wi(b.textureWidth,b.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}else{let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new on(p.framebufferWidth,p.framebufferHeight,{format:Wt,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),l=null,s=await i.requestReferenceSpace(o),Y.setContext(i),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(O){for(let G=0;G<O.removed.length;G++){let ne=O.removed[G],ue=E.indexOf(ne);ue>=0&&(E[ue]=null,M[ue].disconnect(ne))}for(let G=0;G<O.added.length;G++){let ne=O.added[G],ue=E.indexOf(ne);if(ue===-1){for(let ge=0;ge<M.length;ge++)if(ge>=E.length){E.push(ne),ue=ge;break}else if(E[ge]===null){E[ge]=ne,ue=ge;break}if(ue===-1)break}let he=M[ue];he&&he.connect(ne)}}let B=new V,te=new V;function ie(O,G,ne){B.setFromMatrixPosition(G.matrixWorld),te.setFromMatrixPosition(ne.matrixWorld);let ue=B.distanceTo(te),he=G.projectionMatrix.elements,ge=ne.projectionMatrix.elements,qe=he[14]/(he[10]-1),k=he[14]/(he[10]+1),Ye=(he[9]+1)/he[5],Ce=(he[9]-1)/he[5],Re=(he[8]-1)/he[0],ye=(ge[8]+1)/ge[0],Ke=qe*Re,pe=qe*ye,Ue=ue/(-Re+ye),ht=Ue*-Re;if(G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ht),O.translateZ(Ue),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),he[10]===-1)O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let nt=qe+Ue,R=k+Ue,w=Ke-ht,H=pe+(ue-ht),$=Ye*k/R*nt,ae=Ce*k/R*nt;O.projectionMatrix.makePerspective(w,H,$,ae,nt,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function fe(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let G=O.near,ne=O.far;d.texture!==null&&(d.depthNear>0&&(G=d.depthNear),d.depthFar>0&&(ne=d.depthFar)),U.near=_.near=S.near=G,U.far=_.far=S.far=ne,(D!==U.near||L!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,L=U.far),U.layers.mask=O.layers.mask|6,S.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;let ue=O.parent,he=U.cameras;fe(U,ue);for(let ge=0;ge<he.length;ge++)fe(he[ge],ue);he.length===2?ie(U,S,_):U.projectionMatrix.copy(S.projectionMatrix),Z(O,U,ue)};function Z(O,G,ne){ne===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(ne.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Fa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(b===null&&p===null))return h},this.setFoveation=function(O){h=O,b!==null&&(b.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(O){return c[O]};let z=null;function q(O,G){if(u=G.getViewerPose(l||s),v=G,u!==null){let ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let k=0;k<ne.length;k++){let Ye=ne[k],Ce=null;if(p!==null)Ce=p.getViewport(Ye);else{let ye=f.getViewSubImage(b,Ye);Ce=ye.viewport,k===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Re=I[k];Re===void 0&&(Re=new xt,Re.layers.enable(k),Re.viewport=new lt,I[k]=Re),Re.matrix.fromArray(Ye.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ye.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),k===0&&(U.matrix.copy(Re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(Re)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let k=f.getDepthInformation(ne[0]);k&&k.isValid&&k.texture&&d.init(k,i.renderState)}if(he&&he.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let k=0;k<ne.length;k++){let Ye=ne[k].camera;if(Ye){let Ce=c[Ye];Ce||(Ce=new Si,c[Ye]=Ce);let Re=f.getCameraImage(Ye);Ce.sourceTexture=Re}}}}for(let ne=0;ne<M.length;ne++){let ue=E[ne],he=M[ne];ue!==null&&he!==void 0&&he.update(ue,G,l||s)}z&&z(O,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let Y=new _h;Y.setAnimationLoop(q),this.setAnimationLoop=function(O){z=O},this.dispose=function(){}}},ua=new en,wm=new st;function Sm(a,e){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function n(d,c){c.color.getRGB(d.fogColor.value,Zo(a)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function i(d,c,g,y,x){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(d,c):c.isMeshToonMaterial?(r(d,c),f(d,c)):c.isMeshPhongMaterial?(r(d,c),u(d,c)):c.isMeshStandardMaterial?(r(d,c),b(d,c),c.isMeshPhysicalMaterial&&p(d,c,x)):c.isMeshMatcapMaterial?(r(d,c),v(d,c)):c.isMeshDepthMaterial?r(d,c):c.isMeshDistanceMaterial?(r(d,c),m(d,c)):c.isMeshNormalMaterial?r(d,c):c.isLineBasicMaterial?(s(d,c),c.isLineDashedMaterial&&o(d,c)):c.isPointsMaterial?h(d,c,g,y):c.isSpriteMaterial?l(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===Ct&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===Ct&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);let g=e.get(c),y=g.envMap,x=g.envMapRotation;y&&(d.envMap.value=y,ua.copy(x),ua.x*=-1,ua.y*=-1,ua.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),d.envMapRotation.value.setFromMatrix4(wm.makeRotationFromEuler(ua)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function s(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function o(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function h(d,c,g,y){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*g,d.scale.value=y*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function l(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function u(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function f(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function b(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function p(d,c,g){d.ior.value=c.ior,c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ct&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,c){c.matcap&&(d.matcap.value=c.matcap)}function m(d,c){let g=e.get(c).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Em(a,e,t,n){let i={},r={},s=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(g,y){let x=y.program;n.uniformBlockBinding(g,x)}function l(g,y){let x=i[g.id];x===void 0&&(v(g),x=u(g),i[g.id]=x,g.addEventListener("dispose",d));let M=y.program;n.updateUBOMapping(g,M);let E=e.render.frame;r[g.id]!==E&&(b(g),r[g.id]=E)}function u(g){let y=f();g.__bindingPointIndex=y;let x=a.createBuffer(),M=g.__size,E=g.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,M,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,x),x}function f(){for(let g=0;g<o;g++)if(s.indexOf(g)===-1)return s.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function b(g){let y=i[g.id],x=g.uniforms,M=g.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let E=0,T=x.length;E<T;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,_=C.length;S<_;S++){let I=C[S];if(p(I,E,S,M)===!0){let U=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],L=0;for(let W=0;W<D.length;W++){let j=D[W],J=m(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,a.bufferSubData(a.UNIFORM_BUFFER,U+L,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,U,I.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(g,y,x,M){let E=g.value,T=y+"_"+x;if(M[T]===void 0)return typeof E=="number"||typeof E=="boolean"?M[T]=E:M[T]=E.clone(),!0;{let C=M[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function v(g){let y=g.uniforms,x=0,M=16;for(let T=0,C=y.length;T<C;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,I=S.length;_<I;_++){let U=S[_],D=Array.isArray(U.value)?U.value:[U.value];for(let L=0,W=D.length;L<W;L++){let j=D[L],J=m(j),B=x%M,te=B%J.boundary,ie=B+te;x+=te,ie!==0&&M-ie<J.storage&&(x+=M-ie),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=J.storage}}}let E=x%M;return E>0&&(x+=M-E),g.__size=x,g.__cache={},this}function m(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function d(g){let y=g.target;y.removeEventListener("dispose",d);let x=s.indexOf(y.__bindingPointIndex);s.splice(x,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function c(){for(let g in i)a.deleteBuffer(i[g]);s=[],i={},r={}}return{bind:h,update:l,dispose:c}}var ei=class{constructor(e={}){let{canvas:t=Xl(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:b=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let v=new Uint32Array(4),m=new Int32Array(4),d=null,c=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Et;let E=0,T=0,C=null,S=-1,_=null,I=new lt,U=new lt,D=null,L=new je(0),W=0,j=t.width,J=t.height,B=1,te=null,ie=null,fe=new lt(0,0,j,J),Z=new lt(0,0,j,J),z=!1,q=new Ha,Y=!1,O=!1,G=new st,ne=new V,ue=new lt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function qe(){return C===null?B:1}let k=n;function Ye(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),k===null){let F="webgl2";if(k=Ye(F,A),k===null)throw Ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ce,Re,ye,Ke,pe,Ue,ht,nt,R,w,H,$,ae,Q,Te,le,Se,we,se,xe,Fe,Ie,me,Be;function P(){Ce=new Vp(k),Ce.init(),Ie=new ym(k,Ce),Re=new Np(k,Ce,e,Ie),ye=new vm(k,Ce),Re.reversedDepthBuffer&&b&&ye.buffers.depth.setReversed(!0),Ke=new qp(k),pe=new rm,Ue=new xm(k,Ce,ye,pe,Re,Ie,Ke),ht=new Op(x),nt=new Hp(x),R=new Zd(k),me=new Dp(k,R),w=new Gp(k,R,Ke,me),H=new Kp(k,w,R,Ke),se=new Xp(k,Re,Ue),le=new Lp(pe),$=new im(x,ht,nt,Ce,Re,me,le),ae=new Sm(x,pe),Q=new om,Te=new um(Ce),we=new Up(x,ht,nt,ye,H,p,h),Se=new mm(x,H,Re),Be=new Em(k,Ke,Re,ye),xe=new Fp(k,Ce,Ke),Fe=new Wp(k,Ce,Ke),Ke.programs=$.programs,x.capabilities=Re,x.extensions=Ce,x.properties=pe,x.renderLists=Q,x.shadowMap=Se,x.state=ye,x.info=Ke}P();let ce=new pc(x,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(j,J,!1))},this.getSize=function(A){return A.set(j,J)},this.setSize=function(A,F,X=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,J=F,t.width=Math.floor(A*B),t.height=Math.floor(F*B),X===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(j*B,J*B).floor()},this.setDrawingBufferSize=function(A,F,X){j=A,J=F,B=X,t.width=Math.floor(A*X),t.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,F,X,K){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,F,X,K),ye.viewport(I.copy(fe).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,F,X,K){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,F,X,K),ye.scissor(U.copy(Z).multiplyScalar(B).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(A){ye.setScissorTest(z=A)},this.setOpaqueSort=function(A){te=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let K=0;if(A){let N=!1;if(C!==null){let oe=C.texture.format;N=oe===os||oe===ss||oe===rs}if(N){let oe=C.texture.type,ve=oe===tn||oe===Gn||oe===Wa||oe===Xa||oe===as||oe===is,Ee=we.getClearColor(),_e=we.getClearAlpha(),De=Ee.r,Ne=Ee.g,ke=Ee.b;ve?(v[0]=De,v[1]=Ne,v[2]=ke,v[3]=_e,k.clearBufferuiv(k.COLOR,0,v)):(m[0]=De,m[1]=Ne,m[2]=ke,m[3]=_e,k.clearBufferiv(k.COLOR,0,m))}else K|=k.COLOR_BUFFER_BIT}F&&(K|=k.DEPTH_BUFFER_BIT),X&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),we.dispose(),Q.dispose(),Te.dispose(),pe.dispose(),ht.dispose(),nt.dispose(),H.dispose(),me.dispose(),Be.dispose(),$.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",rn),ce.removeEventListener("sessionend",Tc),Xn.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=Ke.autoReset,F=Se.enabled,X=Se.autoUpdate,K=Se.needsUpdate,N=Se.type;P(),Ke.autoReset=A,Se.enabled=F,Se.autoUpdate=X,Se.needsUpdate=K,Se.type=N}function re(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let F=A.target;F.removeEventListener("dispose",ee),Ae(F)}function Ae(A){Le(A),pe.remove(A)}function Le(A){let F=pe.get(A).programs;F!==void 0&&(F.forEach(function(X){$.releaseProgram(X)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,K,N,oe){F===null&&(F=he);let ve=N.isMesh&&N.matrixWorld.determinant()<0,Ee=Zh(A,F,X,K,N);ye.setMaterial(K,ve);let _e=X.index,De=1;if(K.wireframe===!0){if(_e=w.getWireframeAttribute(X),_e===void 0)return;De=2}let Ne=X.drawRange,ke=X.attributes.position,Ge=Ne.start*De,et=(Ne.start+Ne.count)*De;oe!==null&&(Ge=Math.max(Ge,oe.start*De),et=Math.min(et,(oe.start+oe.count)*De)),_e!==null?(Ge=Math.max(Ge,0),et=Math.min(et,_e.count)):ke!=null&&(Ge=Math.max(Ge,0),et=Math.min(et,ke.count));let dt=et-Ge;if(dt<0||dt===1/0)return;me.setup(N,K,Ee,X,_e);let it,tt=xe;if(_e!==null&&(it=R.get(_e),tt=Fe,tt.setIndex(it)),N.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*qe()),tt.setMode(k.LINES)):tt.setMode(k.TRIANGLES);else if(N.isLine){let Pe=K.linewidth;Pe===void 0&&(Pe=1),ye.setLineWidth(Pe*qe()),N.isLineSegments?tt.setMode(k.LINES):N.isLineLoop?tt.setMode(k.LINE_LOOP):tt.setMode(k.LINE_STRIP)}else N.isPoints?tt.setMode(k.POINTS):N.isSprite&&tt.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)La("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pe=N._multiDrawStarts,ot=N._multiDrawCounts,Je=N._multiDrawCount,Ut=_e?R.get(_e).bytesPerElement:1,va=pe.get(K).currentProgram.getUniforms();for(let Dt=0;Dt<Je;Dt++)va.setValue(k,"_gl_DrawID",Dt),tt.render(Pe[Dt]/Ut,ot[Dt])}else if(N.isInstancedMesh)tt.renderInstances(Ge,dt,N.count);else if(X.isInstancedBufferGeometry){let Pe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ot=Math.min(X.instanceCount,Pe);tt.renderInstances(Ge,dt,ot)}else tt.render(Ge,dt)};function at(A,F,X){A.transparent===!0&&A.side===Gt&&A.forceSinglePass===!1?(A.side=Ct,A.needsUpdate=!0,Ki(A,F,X),A.side=yn,A.needsUpdate=!0,Ki(A,F,X),A.side=Gt):Ki(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),c=Te.get(X),c.init(F),y.push(c),X.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),A!==X&&A.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),c.setupLights();let K=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Ee=oe[ve];at(Ee,X,N),K.add(Ee)}else at(oe,X,N),K.add(oe)}),c=y.pop(),K},this.compileAsync=function(A,F,X=null){let K=this.compile(A,F,X);return new Promise(N=>{function oe(){if(K.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&K.delete(ve)}),K.size===0){N(A);return}setTimeout(oe,10)}Ce.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Qe=null;function un(A){Qe&&Qe(A)}function rn(){Xn.stop()}function Tc(){Xn.start()}let Xn=new _h;Xn.setAnimationLoop(un),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(A){Qe=A,ce.setAnimationLoop(A),A===null?Xn.stop():Xn.start()},ce.addEventListener("sessionstart",rn),ce.addEventListener("sessionend",Tc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,F,C),c=Te.get(A,y.length),c.init(F),y.push(c),G.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(G,Qt,F.reversedDepth),O=this.localClippingEnabled,Y=le.init(this.clippingPlanes,O),d=Q.get(A,g.length),d.init(),g.push(d),ce.enabled===!0&&ce.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&Ys(oe,F,-1/0,x.sortObjects)}Ys(A,F,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(te,ie),ge=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ge&&we.addToRenderList(d,A),this.info.render.frame++,Y===!0&&le.beginShadows();let X=c.state.shadowsArray;Se.render(X,A,F),Y===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=d.opaque,N=d.transmissive;if(c.setupLights(),F.isArrayCamera){let oe=F.cameras;if(N.length>0)for(let ve=0,Ee=oe.length;ve<Ee;ve++){let _e=oe[ve];Rc(K,N,A,_e)}ge&&we.render(A);for(let ve=0,Ee=oe.length;ve<Ee;ve++){let _e=oe[ve];Ic(d,A,_e,_e.viewport)}}else N.length>0&&Rc(K,N,A,F),ge&&we.render(A),Ic(d,A,F);C!==null&&T===0&&(Ue.updateMultisampleRenderTarget(C),Ue.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,F),me.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(c=y[y.length-1],Y===!0&&le.setGlobalState(x.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?d=g[g.length-1]:d=null};function Ys(A,F,X,K){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)c.pushLight(A),A.castShadow&&c.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){K&&ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(G);let ve=H.update(A),Ee=A.material;Ee.visible&&d.push(A,ve,Ee,X,ue.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let ve=H.update(A),Ee=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ue.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ue.copy(ve.boundingSphere.center)),ue.applyMatrix4(A.matrixWorld).applyMatrix4(G)),Array.isArray(Ee)){let _e=ve.groups;for(let De=0,Ne=_e.length;De<Ne;De++){let ke=_e[De],Ge=Ee[ke.materialIndex];Ge&&Ge.visible&&d.push(A,ve,Ge,X,ue.z,ke)}}else Ee.visible&&d.push(A,ve,Ee,X,ue.z,null)}}let oe=A.children;for(let ve=0,Ee=oe.length;ve<Ee;ve++)Ys(oe[ve],F,X,K)}function Ic(A,F,X,K){let N=A.opaque,oe=A.transmissive,ve=A.transparent;c.setupLightsView(X),Y===!0&&le.setGlobalState(x.clippingPlanes,X),K&&ye.viewport(I.copy(K)),N.length>0&&Xi(N,F,X),oe.length>0&&Xi(oe,F,X),ve.length>0&&Xi(ve,F,X),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Rc(A,F,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[K.id]===void 0&&(c.state.transmissionRenderTarget[K.id]=new on(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?qa:tn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let oe=c.state.transmissionRenderTarget[K.id],ve=K.viewport||I;oe.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let Ee=x.getRenderTarget(),_e=x.getActiveCubeFace(),De=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(L),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),ge&&we.render(X);let Ne=x.toneMapping;x.toneMapping=Sn;let ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),c.setupLightsView(K),Y===!0&&le.setGlobalState(x.clippingPlanes,K),Xi(A,X,K),Ue.updateMultisampleRenderTarget(oe),Ue.updateRenderTargetMipmap(oe),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let et=0,dt=F.length;et<dt;et++){let it=F[et],tt=it.object,Pe=it.geometry,ot=it.material,Je=it.group;if(ot.side===Gt&&tt.layers.test(K.layers)){let Ut=ot.side;ot.side=Ct,ot.needsUpdate=!0,Cc(tt,X,K,Pe,ot,Je),ot.side=Ut,ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ue.updateMultisampleRenderTarget(oe),Ue.updateRenderTargetMipmap(oe))}x.setRenderTarget(Ee,_e,De),x.setClearColor(L,W),ke!==void 0&&(K.viewport=ke),x.toneMapping=Ne}function Xi(A,F,X){let K=F.isScene===!0?F.overrideMaterial:null;for(let N=0,oe=A.length;N<oe;N++){let ve=A[N],Ee=ve.object,_e=ve.geometry,De=ve.group,Ne=ve.material;Ne.allowOverride===!0&&K!==null&&(Ne=K),Ee.layers.test(X.layers)&&Cc(Ee,F,X,_e,Ne,De)}}function Cc(A,F,X,K,N,oe){A.onBeforeRender(x,F,X,K,N,oe),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(x,F,X,K,A,oe),N.transparent===!0&&N.side===Gt&&N.forceSinglePass===!1?(N.side=Ct,N.needsUpdate=!0,x.renderBufferDirect(X,F,K,N,A,oe),N.side=yn,N.needsUpdate=!0,x.renderBufferDirect(X,F,K,N,A,oe),N.side=Gt):x.renderBufferDirect(X,F,K,N,A,oe),A.onAfterRender(x,F,X,K,N,oe)}function Ki(A,F,X){F.isScene!==!0&&(F=he);let K=pe.get(A),N=c.state.lights,oe=c.state.shadowsArray,ve=N.state.version,Ee=$.getParameters(A,N.state,oe,F,X),_e=$.getProgramCacheKey(Ee),De=K.programs;K.environment=A.isMeshStandardMaterial?F.environment:null,K.fog=F.fog,K.envMap=(A.isMeshStandardMaterial?nt:ht).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",ee),De=new Map,K.programs=De);let Ne=De.get(_e);if(Ne!==void 0){if(K.currentProgram===Ne&&K.lightsStateVersion===ve)return Pc(A,Ee),Ne}else Ee.uniforms=$.getUniforms(A),A.onBeforeCompile(Ee,x),Ne=$.acquireProgram(Ee,_e),De.set(_e,Ne),K.uniforms=Ee.uniforms;let ke=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=le.uniform),Pc(A,Ee),K.needsLights=$h(A),K.lightsStateVersion=ve,K.needsLights&&(ke.ambientLightColor.value=N.state.ambient,ke.lightProbe.value=N.state.probe,ke.directionalLights.value=N.state.directional,ke.directionalLightShadows.value=N.state.directionalShadow,ke.spotLights.value=N.state.spot,ke.spotLightShadows.value=N.state.spotShadow,ke.rectAreaLights.value=N.state.rectArea,ke.ltc_1.value=N.state.rectAreaLTC1,ke.ltc_2.value=N.state.rectAreaLTC2,ke.pointLights.value=N.state.point,ke.pointLightShadows.value=N.state.pointShadow,ke.hemisphereLights.value=N.state.hemi,ke.directionalShadowMap.value=N.state.directionalShadowMap,ke.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ke.spotShadowMap.value=N.state.spotShadowMap,ke.spotLightMatrix.value=N.state.spotLightMatrix,ke.spotLightMap.value=N.state.spotLightMap,ke.pointShadowMap.value=N.state.pointShadowMap,ke.pointShadowMatrix.value=N.state.pointShadowMatrix),K.currentProgram=Ne,K.uniformsList=null,Ne}function kc(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Qa.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Pc(A,F){let X=pe.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Zh(A,F,X,K,N){F.isScene!==!0&&(F=he),Ue.resetTextureUnits();let oe=F.fog,ve=K.isMeshStandardMaterial?F.environment:null,Ee=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:aa,_e=(K.isMeshStandardMaterial?nt:ht).get(K.envMap||ve),De=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ne=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!X.morphAttributes.position,Ge=!!X.morphAttributes.normal,et=!!X.morphAttributes.color,dt=Sn;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(dt=x.toneMapping);let it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tt=it!==void 0?it.length:0,Pe=pe.get(K),ot=c.state.lights;if(Y===!0&&(O===!0||A!==_)){let Tt=A===_&&K.id===S;le.setState(K,A,Tt)}let Je=!1;K.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==ot.state.version||Pe.outputColorSpace!==Ee||N.isBatchedMesh&&Pe.batching===!1||!N.isBatchedMesh&&Pe.batching===!0||N.isBatchedMesh&&Pe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pe.instancing===!1||!N.isInstancedMesh&&Pe.instancing===!0||N.isSkinnedMesh&&Pe.skinning===!1||!N.isSkinnedMesh&&Pe.skinning===!0||N.isInstancedMesh&&Pe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pe.instancingMorph===!1&&N.morphTexture!==null||Pe.envMap!==_e||K.fog===!0&&Pe.fog!==oe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==le.numPlanes||Pe.numIntersection!==le.numIntersection)||Pe.vertexAlphas!==De||Pe.vertexTangents!==Ne||Pe.morphTargets!==ke||Pe.morphNormals!==Ge||Pe.morphColors!==et||Pe.toneMapping!==dt||Pe.morphTargetsCount!==tt)&&(Je=!0):(Je=!0,Pe.__version=K.version);let Ut=Pe.currentProgram;Je===!0&&(Ut=Ki(K,F,N));let va=!1,Dt=!1,ri=!1,ct=Ut.getUniforms(),zt=Pe.uniforms;if(ye.useProgram(Ut.program)&&(va=!0,Dt=!0,ri=!0),K.id!==S&&(S=K.id,Dt=!0),va||_!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ct.setValue(k,"projectionMatrix",A.projectionMatrix),ct.setValue(k,"viewMatrix",A.matrixWorldInverse);let kt=ct.map.cameraPosition;kt!==void 0&&kt.setValue(k,ne.setFromMatrixPosition(A.matrixWorld)),Re.logarithmicDepthBuffer&&ct.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ct.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Dt=!0,ri=!0)}if(N.isSkinnedMesh){ct.setOptional(k,N,"bindMatrix"),ct.setOptional(k,N,"bindMatrixInverse");let Tt=N.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ct.setValue(k,"boneTexture",Tt.boneTexture,Ue))}N.isBatchedMesh&&(ct.setOptional(k,N,"batchingTexture"),ct.setValue(k,"batchingTexture",N._matricesTexture,Ue),ct.setOptional(k,N,"batchingIdTexture"),ct.setValue(k,"batchingIdTexture",N._indirectTexture,Ue),ct.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&ct.setValue(k,"batchingColorTexture",N._colorsTexture,Ue));let jt=X.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&se.update(N,X,Ut),(Dt||Pe.receiveShadow!==N.receiveShadow)&&(Pe.receiveShadow=N.receiveShadow,ct.setValue(k,"receiveShadow",N.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(zt.envMap.value=_e,zt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&F.environment!==null&&(zt.envMapIntensity.value=F.environmentIntensity),Dt&&(ct.setValue(k,"toneMappingExposure",x.toneMappingExposure),Pe.needsLights&&Qh(zt,ri),oe&&K.fog===!0&&ae.refreshFogUniforms(zt,oe),ae.refreshMaterialUniforms(zt,K,B,J,c.state.transmissionRenderTarget[A.id]),Qa.upload(k,kc(Pe),zt,Ue)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Qa.upload(k,kc(Pe),zt,Ue),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ct.setValue(k,"center",N.center),ct.setValue(k,"modelViewMatrix",N.modelViewMatrix),ct.setValue(k,"normalMatrix",N.normalMatrix),ct.setValue(k,"modelMatrix",N.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Tt=K.uniformsGroups;for(let kt=0,Zs=Tt.length;kt<Zs;kt++){let Kn=Tt[kt];Be.update(Kn,Ut),Be.bind(Kn,Ut)}}return Ut}function Qh(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function $h(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,X){let K=pe.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),pe.get(A.texture).__webglTexture=F,pe.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:X,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=pe.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let ed=k.createFramebuffer();this.setRenderTarget=function(A,F=0,X=0){C=A,E=F,T=X;let K=!0,N=null,oe=!1,ve=!1;if(A){let _e=pe.get(A);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(_e.__webglFramebuffer===void 0)Ue.setupRenderTarget(A);else if(_e.__hasExternalTextures)Ue.rebindTextures(A,pe.get(A.texture).__webglTexture,pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(_e.__boundDepthTexture!==ke){if(ke!==null&&pe.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ve=!0);let Ne=pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?N=Ne[F][X]:N=Ne[F],oe=!0):A.samples>0&&Ue.useMultisampledRTT(A)===!1?N=pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[X]:N=Ne,I.copy(A.viewport),U.copy(A.scissor),D=A.scissorTest}else I.copy(fe).multiplyScalar(B).floor(),U.copy(Z).multiplyScalar(B).floor(),D=z;if(X!==0&&(N=ed),ye.bindFramebuffer(k.FRAMEBUFFER,N)&&K&&ye.drawBuffers(A,N),ye.viewport(I),ye.scissor(U),ye.setScissorTest(D),oe){let _e=pe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(ve){let _e=F;for(let De=0;De<A.textures.length;De++){let Ne=pe.get(A.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,Ne.__webglTexture,X,_e)}}else if(A!==null&&X!==0){let _e=pe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(A,F,X,K,N,oe,ve,Ee=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){ye.bindFramebuffer(k.FRAMEBUFFER,_e);try{let De=A.textures[Ee],Ne=De.format,ke=De.type;if(!Re.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-K&&X>=0&&X<=A.height-N&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee),k.readPixels(F,X,K,N,Ie.convert(Ne),Ie.convert(ke),oe))}finally{let De=C!==null?pe.get(C).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,K,N,oe,ve,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e)if(F>=0&&F<=A.width-K&&X>=0&&X<=A.height-N){ye.bindFramebuffer(k.FRAMEBUFFER,_e);let De=A.textures[Ee],Ne=De.format,ke=De.type;if(!Re.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.bufferData(k.PIXEL_PACK_BUFFER,oe.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee),k.readPixels(F,X,K,N,Ie.convert(Ne),Ie.convert(ke),0);let et=C!==null?pe.get(C).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,et);let dt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kl(k,dt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,oe),k.deleteBuffer(Ge),k.deleteSync(dt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let K=Math.pow(2,-X),N=Math.floor(A.image.width*K),oe=Math.floor(A.image.height*K),ve=F!==null?F.x:0,Ee=F!==null?F.y:0;Ue.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,ve,Ee,N,oe),ye.unbindTexture()};let td=k.createFramebuffer(),nd=k.createFramebuffer();this.copyTextureToTexture=function(A,F,X=null,K=null,N=0,oe=null){oe===null&&(N!==0?(La("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let ve,Ee,_e,De,Ne,ke,Ge,et,dt,it=A.isCompressedTexture?A.mipmaps[oe]:A.image;if(X!==null)ve=X.max.x-X.min.x,Ee=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Ne=X.min.y,ke=X.isBox3?X.min.z:0;else{let jt=Math.pow(2,-N);ve=Math.floor(it.width*jt),Ee=Math.floor(it.height*jt),A.isDataArrayTexture?_e=it.depth:A.isData3DTexture?_e=Math.floor(it.depth*jt):_e=1,De=0,Ne=0,ke=0}K!==null?(Ge=K.x,et=K.y,dt=K.z):(Ge=0,et=0,dt=0);let tt=Ie.convert(F.format),Pe=Ie.convert(F.type),ot;F.isData3DTexture?(Ue.setTexture3D(F,0),ot=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),ot=k.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),ot=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Je=k.getParameter(k.UNPACK_ROW_LENGTH),Ut=k.getParameter(k.UNPACK_IMAGE_HEIGHT),va=k.getParameter(k.UNPACK_SKIP_PIXELS),Dt=k.getParameter(k.UNPACK_SKIP_ROWS),ri=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,it.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,it.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,De),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ne),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ke);let ct=A.isDataArrayTexture||A.isData3DTexture,zt=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let jt=pe.get(A),Tt=pe.get(F),kt=pe.get(jt.__renderTarget),Zs=pe.get(Tt.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,kt.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Zs.__webglFramebuffer);for(let Kn=0;Kn<_e;Kn++)ct&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.get(A).__webglTexture,N,ke+Kn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,oe,dt+Kn)),k.blitFramebuffer(De,Ne,ve,Ee,Ge,et,ve,Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||pe.has(A)){let jt=pe.get(A),Tt=pe.get(F);ye.bindFramebuffer(k.READ_FRAMEBUFFER,td),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,nd);for(let kt=0;kt<_e;kt++)ct?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.__webglTexture,N,ke+kt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,jt.__webglTexture,N),zt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,oe,dt+kt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,oe),N!==0?k.blitFramebuffer(De,Ne,ve,Ee,Ge,et,ve,Ee,k.COLOR_BUFFER_BIT,k.NEAREST):zt?k.copyTexSubImage3D(ot,oe,Ge,et,dt+kt,De,Ne,ve,Ee):k.copyTexSubImage2D(ot,oe,Ge,et,De,Ne,ve,Ee);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(ot,oe,Ge,et,dt,ve,Ee,_e,tt,Pe,it.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(ot,oe,Ge,et,dt,ve,Ee,_e,tt,it.data):k.texSubImage3D(ot,oe,Ge,et,dt,ve,Ee,_e,tt,Pe,it):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,oe,Ge,et,ve,Ee,tt,Pe,it.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,oe,Ge,et,it.width,it.height,tt,it.data):k.texSubImage2D(k.TEXTURE_2D,oe,Ge,et,ve,Ee,tt,Pe,it);k.pixelStorei(k.UNPACK_ROW_LENGTH,Je),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut),k.pixelStorei(k.UNPACK_SKIP_PIXELS,va),k.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ri),oe===0&&F.generateMipmaps&&k.generateMipmap(ot),ye.unbindTexture()},this.initRenderTarget=function(A){pe.get(A).__webglFramebuffer===void 0&&Ue.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ue.setTextureCube(A,0):A.isData3DTexture?Ue.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ue.setTexture2DArray(A,0):Ue.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,ye.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var _8=(function(){var a="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuec;G:Qdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq;i28Adbk:Bhdhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;C:kjjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8AarcUf9cb83ibarc8Wf9cb83ibarcyf9cb83ibarcaf9cb83ibarcKf9cb83ibarczf9cb83ibar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzarc;qofcKfhHarc;qofczfhOcbhAincdhCcbhodnavci6mbaH9cb83ibaO9cb83ibar9cb83i;yoar9cb83i;qoadaAfgoybbhXcbhQincbhwcbhLdninaoalfhKaoybbgYaX7aLVhLawcP0meaKhoaYhXawcefgwaQfai6mbkkcbhXarc;qofhwincwh8AcwhEdnaLaX93gocFeGg3cs0mbclhEa3ci0mba3cb9hcethEkdnaocw4cFeGg3cs0mbclh8Aa3ci0mba3cb9hceth8Aka8AaEfh3awydbh5cwh8AcwhEdnaocz4cFeGg8Ecs0mbclhEa8Eci0mba8Ecb9hcethEka3a5fh3dnaocFFFFb0mbclh8AaocFFF8F0mbaocFFFr0ceth8Akawa3aEfa8AfBdbawclfhwaXcefgXcw9hmbkaKhoaYhXaQczfgQai6mbkcbhocehwazhLinawaoaLydbarc;qofaocdtfydb6EhoaLclfhLawcefgwcw9hmbkcihCkcbh3arc;qlfcbcjdz:xjjjb8Aarc;alfcwfcbBdbar9cb83i;alaoclth8Fadhaaqhhakh5inarc;qlfadcba3cufgoaoa30Eal2falz:wjjjb8Aaiahaiah6Ehgdnaqaia39Ra3aqfai6EgYcsfc9WGgoaY9nmbarc;qofaYfcbaoaY9Rz:xjjjb8Akada3al2fh8Jcbh8Kina8Ka8FVcl4hQarc;alfa8Kcdtfh8LaAh8Mcbh8Nina8NaAfhwdndndndndndna8KPldebidkasa8Mc98GgLfhoa5aLfh8Aarc;qlfawc98GgLfRbbhXcwhwinaoRbbawtaXVhXaocefhoawcwfgwca9hmbkaYTmla8Ncith8Ea8JaLfhEcbhKinaERbbhLcwhoa8AhwinawRbbaotaLVhLawcefhwaocwfgoca9hmbkarc;qofaKfaLaX7aQ93a8E486bba8Aalfh8AaEalfhEaLhXaKcefgKaY9hmbxlkkaYTmia8Mc9:Ghoa8NcitcwGhEarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhLarc;qofhwaghXinawa5aofRbbcwtaaaofRbbVg8AaL9RgLcetaLcztcz91cs47cFFiGaE486bbaoalfhoawcefhwa8AhLa3aXcufgX9hmbxikkaYTmda8Jawfhoarc;qlfawfRbbhLarc;qofhwaghXinawaoRbbg8AaL9RgLcetaLcKtcK91cr4786bbawcefhwaoalfhoa8AhLa3aXcufgX9hmbxdkkaYTmeka8LydbhEcbhKarc;qofhoincdhLcbhwinaLaoawfRbbcb9hfhLawcefgwcz9hmbkclhXcbhwinaXaoawfRbbcd0fhXawcefgwcz9hmbkcwh8Acbhwina8AaoawfRbbcP0fh8Aawcefgwcz9hmbkaLaXaLaX6Egwa8Aawa8A6Egwczawcz6EaEfhEaoczfhoaKczfgKaY6mbka8LaEBdbka8Mcefh8Ma8Ncefg8Ncl9hmbka8Kcefg8KaC9hmbkaaamfhaahaxfhha5amfh5a3axfg3ai6mbkcbhocehwaPhLinawaoaLydbarc;alfaocdtfydb6EhoaLclfhLawcefgXhwaCaX9hmbkaraAcd4fa8FcdVaoaocdSE86bbaAclfgAal6mbkkabaefh8Kabcefhoalcd4gecbaDEhkadcefhOarc;abfceVhHcbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aa8Kao9Rak6mdadamal2gwfhxcbh8JaOawfhzaocbakz:xjjjbghakfh5aqaiam9Ramaqfai6Egscsfgocl4cifcd4hCaoc9WGg8LThPindndndndndndndndndndnaDTmbara8Jcd4fRbbgLciGPlbedlbkasTmdaxa8Jfhoarc;abfa8JfRbbhLarc;qofhwashXinawaoRbbg8AaL9RgLcetaLcKtcK91cr4786bbawcefhwaoalfhoa8AhLaXcufgXmbxikkasTmia8JcitcwGhEarc;abfa8JceVfRbbcwtarc;abfa8Jc9:GgofRbbVhLaxaofhoarc;qofhwashXinawao8Vbbg8AaL9RgLcetaLcztcz91cs47cFFiGaE486bbawcefhwaoalfhoa8AhLaXcufgXmbxdkkaHa8Jc98GgEfhoazaEfh8Aarc;abfaEfRbbhXcwhwinaoRbbawtaXVhXaocefhoawcwfgwca9hmbkasTmbaLcl4hYa8JcitcKGh3axaEfhEcbhKinaERbbhLcwhoa8AhwinawRbbaotaLVhLawcefhwaocwfgoca9hmbkarc;qofaKfaLaX7aY93a3486bba8Aalfh8AaEalfhEaLhXaKcefgKas9hmbkkaDmbcbhoxlka8LTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8L9pmdxbkkdnavmbcehoxikcbhEaChKaChYinarc;qofaEfgocwf8Pibhyao8Pibh8PcdhLcbhwinaLaoawfRbbcb9hfhLawcefgwcz9hmbkclhXcbhwinaXaoawfRbbcd0fhXawcefgwcz9hmbkcwh8Acbhwina8AaoawfRbbcP0fh8Aawcefgwcz9hmbkaLaXaLaX6Egoa8Aaoa8A6Egoczaocz6EaYfhYaocucbaya8P:e9cb9sEgwaoaw6EaKfhKaEczfgEa8L9pmdxbkkaha8Jcd4fgoaoRbbcda8JcetcoGtV86bbxikdnaKas6mbaYas6mbaha8Jcd4fgoaoRbbcia8JcetcoGtV86bba8Ka59Ras6mra5arc;qofasz:wjjjbasfh5xikaKaY9phokaha8Jcd4fgwawRbbaoa8JcetcoGtV86bbka8Ka59RaC6mla5cbaCz:xjjjbgAaCfhYdndna8LmbaPhoxekdna8KaY9RcK9pmbaPhoxekaocdtc:q1jjbfcj1jjbaDEg5ydxggcetc;:FFFeGh8Fcuh3cuagtcu7cFeGhacbh8Marc;qofhLinarc;qofa8MfhQczhEdndndnagPDbeeeeeeedekcucbaQcwf8PibaQ8Pib:e9cb9sEhExekcbhoa8FhEinaEaaaLaofRbb9nfhEaocefgocz9hmbkkcih8Ecbh8Ainczhwdndndna5a8AcdtfydbgKPDbeeeeeeedekcucbaQcwf8PibaQ8Pib:e9cb9sEhwxekaKcetc;:FFFeGhwcuaKtcu7cFeGhXcbhoinawaXaLaofRbb9nfhwaocefgocz9hmbkkdndnawaE6mbaKa39hmeawaE9hmea5a8EcdtfydbcwSmeka8Ah8EawhEka8Acefg8Aci9hmbkaAa8Mco4fgoaoRbba8Ea8Mci4coGtV86bbdndndna5a8Ecdtfydbg3PDdbbbbbbbebkdncwa39Tg8ETmbcua3tcu7hwdndna3ceSmbcbh8NaLhQinaQhoa8Eh8AcbhXinaoRbbgEawcFeGgKaEaK6EaXa3tVhXaocefhoa8Acufg8AmbkaYaX86bbaQa8EfhQaYcefhYa8Na8Efg8Ncz6mbxdkkcbh8NaLhQinaQhoa8Eh8AcbhXinaoRbbgEawcFeGgKaEaK6EaXcetVhXaocefhoa8Acufg8AmbkaYaX:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaQa8EfhQaYcefhYa8Na8Efg8Ncz6mbkkcbhoinaYaLaofRbbgX86bbaYaXawcFeG9pfhYaocefgocz9hmbxikkdna3ceSmbinaYcb86bbaYcefhYxbkkinaYcb86bbaYcefhYxbkkaYaQ8Pbb83bbaYcwfaQcwf8Pbb83bbaYczfhYka8Mczfg8Ma8L9pgomeaLczfhLa8KaY9RcK9pmbkkaoTmlaYh5aYTmlka8Jcefg8Jal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma5hoa5mbkcbhwxdkdna8Kao9RakalfgwcKcaaDEgLawaL0EgX9pmbcbhwxdkdnawaL9pmbaocbaXaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoaraez:wjjjbaefhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;C:kjjbz:bjjjbk9reduaecd4gdaefgicaaica0Eabcj;abae9Uc;WFbGcjdaeca0Egifcufai9Uae2aiadfaicl4cifcd4f2fcefkmbcbabBd;C:kjjbk:Ese5u8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaici9UgocHfae0mbabcbyd;m:kjjbgrc;GeV86bbalc;abfcFecjez:xjjjb8AalcUfgw9cu83ibalc8WfgD9cu83ibalcyfgq9cu83ibalcafgk9cu83ibalcKfgx9cu83ibalczfgm9cu83ibal9cu83iwal9cu83ibabaefc9WfhPabcefgsaofhednaiTmbcmcsarcb9kgzEhHcbhOcbhAcbhCcbhXcbhQindnaeaP9nmbcbhvxikaQcufhvadaCcdtfgLydbhKaLcwfydbhYaLclfydbh8AcbhEdndndninalc;abfavcsGcitfgoydlh3dndndnaoydbgoaK9hmba3a8ASmekdnaoa8A9hmba3aY9hmbaEcefhExekaoaY9hmea3aK9hmeaEcdfhEkaEc870mdaXcufhvaLaEciGcx2goc;i1jjbfydbcdtfydbh3aLaoc;e1jjbfydbcdtfydbh8AaLaoc;a1jjbfydbcdtfydbhKcbhodnindnalavcsGcdtfydba39hmbaohYxdkcuhYavcufhvaocefgocz9hmbkkaOa3aOSgvaYce9iaYaH9oVgoGfhOdndndncbcsavEaYaoEgvcs9hmbarce9imba3a3aAa3cefaASgvEgAcefSmecmcsavEhvkasavaEcdtc;WeGV86bbavcs9hmea3aA9Rgvcetavc8F917hvinaeavcFb0crtavcFbGV86bbaecefheavcje6hoavcr4hvaoTmbka3hAxvkcPhvasaEcdtcPV86bba3hAkavTmiavaH9omicdhocehEaQhYxlkavcufhvaEclfgEc;ab9hmbkkdnaLceaYaOSceta8AaOSEcx2gvc;a1jjbfydbcdtfydbgKTaLavc;e1jjbfydbcdtfydbg8AceSGaLavc;i1jjbfydbcdtfydbg3cdSGaOcb9hGazGg5ce9hmbaw9cu83ibaD9cu83ibaq9cu83ibak9cu83ibax9cu83ibam9cu83ibal9cu83iwal9cu83ibcbhOkcbhEaXcufgvhodnindnalaocsGcdtfydba8A9hmbaEhYxdkcuhYaocufhoaEcefgEcz9hmbkkcbhodnindnalavcsGcdtfydba39hmbaohExdkcuhEavcufhvaocefgocz9hmbkkaOaKaOSg8EfhLdndnaYcm0mbaYcefhYxekcbcsa8AaLSgvEhYaLavfhLkdndnaEcm0mbaEcefhExekcbcsa3aLSgvEhEaLavfhLkc9:cua8EEh8FcbhvaEaYcltVgacFeGhodndndninavc:W1jjbfRbbaoSmeavcefgvcz9hmbxdkka5aKaO9havcm0VVmbasavc;WeV86bbxekasa8F86bbaeaa86bbaecefhekdna8EmbaKaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombkaKhAkdnaYcs9hmba8AaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka8AhAkdnaEcs9hmba3aA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka3hAkalaXcdtfaKBdbaXcefcsGhvdndnaYPzbeeeeeeeeeeeeeebekalavcdtfa8ABdbaXcdfcsGhvkdndnaEPzbeeeeeeeeeeeeeebekalavcdtfa3BdbavcefcsGhvkcihoalc;abfaQcitfgEaKBdlaEa8ABdbaQcefcsGhYcdhEavhXaLhOxekcdhoalaXcdtfa3BdbcehEaXcefcsGhXaQhYkalc;abfaYcitfgva8ABdlava3Bdbalc;abfaQaEfcsGcitfgva3BdlavaKBdbascefhsaQaofcsGhQaCcifgCai6mbkkdnaeaP9nmbcbhvxekcbhvinaeavfavc:W1jjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meceadtae6mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:kjjbk:Adewu8Jjjjjbcz9Rhlcbhvdnaicvfae0mbcbhvabcbRb;m:kjjbc;qeV86bbal9cb83iwabcefhoabaefc98fhrdnaiTmbcbhwcbhDindnaoar6mbcbskadaDcdtfydbgqalcwfawaqav9Rgvavc8F91gv7av9Rc507gwcdtfgkydb9Rgvc8E91c9:Gavcdt7awVhvinaoavcFb0gecrtavcFbGV86bbavcr4hvaocefhoaembkakaqBdbaqhvaDcefgDai9hmbkkdnaoar9nmbcbskaocbBbbaoab9RclfhvkavkBeeucbhddninadcefgdc8F0meceadtae6mbkkadcwfcFeGcr9Uab2cvfk:bvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhrdndnakJbbbb9GTmbaxhqxekJbbjZar:l:tgqaq:maxJbbbb9GEhqJbbjZax:l:tgxax:marJbbbb9GEhrkdndnalcxfIdbgxJbbj:;axJbbj:;9GEgkJbbjZakJbbjZ9FEavNJbbbZJbbb:;axJbbbb9GEMgx:lJbbb9p9DTmbax:Ohmxekcjjjj94hmkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEaoNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaifgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaDfgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkalczfhlaiclfhiaDcwfhDaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;3viDue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndndnavcd9hmbadcl6meaohwarhDinawc:CuBdbawclfhwaDcufgDmbkaeTmiadcl6mdarcdthqalhkcbhxinaohwakhDarhminawawydbgPcbaDIdbgs:8cL4cFeGc:cufasJbbbb9BEgzaPaz9kEBdbaDclfhDawclfhwamcufgmmbkakaqfhkaxcefgxaeSmixbkkaeTmdxekaeTmekarcdthkavce9hhqadcl6hdcbhxindndndnaqmbadmdc:CuhDalhwarhminaDcbawIdbgs:8cL4cFeGc:cufasJbbbb9BEgPaDaP9kEhDawclfhwamcufgmmbxdkkc:CuhDdndnavPleddbdkadmdaohwalhmarhPinawcbamIdbgs:8cL4cFeGgzc;:bazc;:b0Ec:cufasJbbbb9BEBdbamclfhmawclfhwaPcufgPmbxdkkadmecbhwarhminaoawfcbalawfIdbgs:8cL4cFeGgPc8AaPc8A0Ec:cufasJbbbb9BEBdbawclfhwamcufgmmbkkadmbcbhwarhPinaDhmdnavceSmbaoawfydbhmkdndnalawfIdbgscjjj;8iamai9RcefgmcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:Ohzxekcjjjj94hzkabawfazcFFFrGamcKtVBdbawclfhwaPcufgPmbkkabakfhbalakfhlaxcefgxae9hmbkkaocjdf8Kjjjjbk:Ylvdud99due99iudnaeTmbceaicufgvthocuaitcu7:Zhrcuavtcu7:Zhwcbhvadcl9hhDcbhqindndnalcwfIdbgkJbbbbakJbbbb9GEgkJbbjZakJbbjZ9FEarNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikdndnalIdbgkJbbbbakJbbbb9GEgkJbbjZakJbbjZ9FEarNJbbbZMgk:lJbbb9p9DTmbak:Ohdxekcjjjj94hdkadai9Rcd9TgxaifhidndnalclfIdbgkJbbbbakJbbbb9GEgkJbbjZakJbbjZ9FEarNJbbbZMgk:lJbbb9p9DTmbak:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgkJbbbbakJbbbb9GEgkJbbjZakJbbjZ9FEawNJbbbZMgk:lJbbb9p9DTmbak:Ohmxekcjjjj94hmkadaifhiaoamVhmdndnaDmbabavfgPai86bbaPcifam86bbaPcdfad86bbaPcefax86bbxekabaqfgPai87ebaPcofam87ebaPclfad87ebaPcdfax87ebkalczfhlavclfhvaqcwfhqaecufgembkkk;YqdXui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AcbhodnadTmbcbhoaiTmbdndnabaeSmbaehrxekavcuadcdtgwadcFFFFi0Ecbyd;q:kjjbHjjjjbbgrBd:SeavceBd:mdaraeawz:wjjjb8Akavc:GefcwfcbBdbav9cb83i:Geavc:Gefaradaiavc:Sefz:pjjjbavyd:GehDadci9Ugqcbyd;q:kjjbHjjjjbbheavc:Sefavyd:mdgkcdtfaeBdbavakcefgwBd:mdaecbaqz:xjjjbhxavc:SefawcdtfcuaicdtaicFFFFi0Ecbyd;q:kjjbHjjjjbbgmBdbavakcdfgPBd:mdalc;ebfhsaDheamhwinawalIdbasaeydbgzcwazcw6EcdtfIdbMUdbaeclfheawclfhwaicufgimbkavc:SefaPcdtfcuaqcdtadcFFFF970Ecbyd;q:kjjbHjjjjbbgPBdbdnadci6mbarheaPhwaqhiinawamaeydbcdtfIdbamaeclfydbcdtfIdbMamaecwfydbcdtfIdbMUdbaecxfheawclfhwaicufgimbkkakcifhoalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhzcbhwcbhXcehQinaehLcihkarawci2gKcdtfgeydbhsaeclfydbhdabaXcx2fgicwfaecwfydbgYBdbaiclfadBdbaiasBdbaxawfce86bbaOaYBdwaOadBdlaOasBdbaPawcdtfcbBdbdnazTmbcihkaLhiinaOakcdtfaiydbgeBdbakaeaY9haeas9haead9hGGfhkaiclfhiazcufgzmbkkaXcefhXcbhzinaCaAarazaKfcdtfydbcdtgifydbcdtfgYheaDaifgdydbgshidnasTmbdninaeydbawSmeaeclfheaicufgiTmdxbkkaeaYascdtfc98fydbBdbadadydbcufBdbkazcefgzci9hmbkdndnakTmbcuhwJbbbbh8Acbhdavyd:KehYavyd:OehKindndnaDaOadcdtfydbcdtgzfydbgembadcefhdxekadcs0hiamazfgsIdbhEasalcbadcefgdaiEcdtfIdbaHaecwaecw6EcdtfIdbMg3Udba3aE:th3aecdthiaKaYazfydbcdtfheinaPaeydbgzcdtfgsa3asIdbMgEUdbaEa8Aa8AaE9DgsEh8AazawasEhwaeclfheaic98fgimbkkadak9hmbkawcu9hmekaQaq9pmdindnaxaQfRbbmbaQhwxdkaqaQcefgQ9hmbxikkakczakcz6EhzaOheaLhOawcu9hmbkkaocdtavc:Seffc98fhedninaoTmeaeydbcbyd;u:kjjbH:bjjjbbaec98fheaocufhoxbkkavc:qdf8Kjjjjbk;IlevucuaicdtgvaicFFFFi0Egocbyd;q:kjjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8Aadci9UhDdnadTmbabydbhoaehladhrinaoalydbcdtfgvavydbcefBdbalclfhlarcufgrmbkkdnaiTmbabydbhlabydlhrcbhvaihoinaravBdbarclfhralydbavfhvalclfhlaocufgombkkdnadci6mbabydlhrabydwhvcbhlinaecwfydbhoaeclfydbhdaraeydbcdtfgwawydbgwcefBdbavawcdtfalBdbaradcdtfgdadydbgdcefBdbavadcdtfalBdbaraocdtfgoaoydbgocefBdbavaocdtfalBdbaecxfheaDalcefgl9hmbkkdnaiTmbabydlheabydbhlinaeaeydbalydb9RBdbalclfhlaeclfheaicufgimbkkkQbabaeadaic;K1jjbz:ojjjbkQbabaeadaic;m:jjjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:Vvioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:kjjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:kjjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkclhvdninavc98Smealcxfavfydbcbyd;u:kjjbH:bjjjbbavc98fhvxbkkalc;Waf8Kjjjjbk:Jwliuo99iud9:cbhv8Jjjjjbca9Rgoczfcwfcbyd:8:kjjbBdbaocb8Pd:0:kjjb83izaocwfcbyd;i:kjjbBdbaocb8Pd;a:kjjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:kjjbgeabcifc98GfgbBd;y:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:kjjbgeabcrfc94GfgbBd;y:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;y:kjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;y:kjjbfgdBd;y:kjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk;Qddbcjwk;mdbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbbebbbdbbbebbbdbbbbbbbdbbbbbbbebbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;mqkzebbbebbbdbbb9G:vbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(p){t=p.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(0),t.exports.meshopt_encodeIndexVersion(1)});function i(p){for(var v=new Uint8Array(p.length),m=0;m<p.length;++m){var d=p.charCodeAt(m);v[m]=d>96?d-97:d>64?d-39:d+4}for(var c=0,m=0;m<p.length;++m)v[c++]=v[m]<60?e[v[m]]:(v[m]-60)*64+v[++m];return v.buffer.slice(0,c)}function r(p){if(!p)throw new Error("Assertion failed")}function s(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function o(p,v,m,d){var c=t.exports.sbrk,g=c(v.length*4),y=c(m*4),x=new Uint8Array(t.exports.memory.buffer),M=s(v);x.set(M,g),d&&d(g,g,v.length,m);var E=p(y,g,v.length,m);x=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(m);new Uint8Array(T.buffer).set(x.subarray(y,y+m*4)),M.set(x.subarray(g,g+v.length*4)),c(g-c(0));for(var C=0;C<v.length;++C)v[C]=T[v[C]];return[T,E]}function h(p,v,m,d){var c=t.exports.sbrk,g=c(m*4),y=c(m*d),x=new Uint8Array(t.exports.memory.buffer);x.set(s(v),y),p(g,y,m,d),x=new Uint8Array(t.exports.memory.buffer);var M=new Uint32Array(m);return new Uint8Array(M.buffer).set(x.subarray(g,g+m*4)),c(g-c(0)),M}function l(p,v,m,d,c,g,y){var x=t.exports.sbrk,M=x(v),E=x(d*c),T=new Uint8Array(t.exports.memory.buffer);T.set(s(m),E);var C=p(M,v,E,d,c,g,y),S=new Uint8Array(C);return S.set(T.subarray(M,M+C)),x(M-x(0)),S}function u(p){for(var v=0,m=0;m<p.length;++m){var d=p[m];v=v<d?d:v}return v}function f(p,v){if(r(v==2||v==4),v==4)return new Uint32Array(p.buffer,p.byteOffset,p.byteLength/4);var m=new Uint16Array(p.buffer,p.byteOffset,p.byteLength/2);return new Uint32Array(m)}function b(p,v,m,d,c,g,y){var x=t.exports.sbrk,M=x(m*d),E=x(m*g),T=new Uint8Array(t.exports.memory.buffer);T.set(s(v),E),p(M,m,d,c,E,y);var C=new Uint8Array(m*d);return C.set(T.subarray(M,M+m*d)),x(M-x(0)),C}return{ready:n,supported:!0,reorderMesh:function(p,v,m){var d=v?m?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return o(t.exports.meshopt_optimizeVertexFetchRemap,p,u(p)+1,d)},reorderPoints:function(p,v){return r(p instanceof Float32Array),r(p.length%v==0),r(v>=3),h(t.exports.meshopt_spatialSortRemap,p,p.length/v,v*4)},encodeVertexBuffer:function(p,v,m){r(m>0&&m<=256),r(m%4==0);var d=t.exports.meshopt_encodeVertexBufferBound(v,m);return l(t.exports.meshopt_encodeVertexBuffer,d,p,v,m)},encodeVertexBufferLevel:function(p,v,m,d,c){r(m>0&&m<=256),r(m%4==0),r(d>=0&&d<=3),r(c===void 0||c==0||c==1);var g=t.exports.meshopt_encodeVertexBufferBound(v,m);return l(t.exports.meshopt_encodeVertexBufferLevel,g,p,v,m,d,c||0)},encodeIndexBuffer:function(p,v,m){r(m==2||m==4),r(v%3==0);var d=f(p,m),c=t.exports.meshopt_encodeIndexBufferBound(v,u(d)+1);return l(t.exports.meshopt_encodeIndexBuffer,c,d,v,4)},encodeIndexSequence:function(p,v,m){r(m==2||m==4);var d=f(p,m),c=t.exports.meshopt_encodeIndexSequenceBound(v,u(d)+1);return l(t.exports.meshopt_encodeIndexSequence,c,d,v,4)},encodeGltfBuffer:function(p,v,m,d){var c={ATTRIBUTES:this.encodeVertexBuffer,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return r(c[d]),c[d](p,v,m)},encodeFilterOct:function(p,v,m,d){return r(m==4||m==8),r(d>=1&&d<=16),b(t.exports.meshopt_encodeFilterOct,p,v,m,d,16)},encodeFilterQuat:function(p,v,m,d){return r(m==8),r(d>=4&&d<=16),b(t.exports.meshopt_encodeFilterQuat,p,v,m,d,16)},encodeFilterExp:function(p,v,m,d,c){r(m>0&&m%4==0),r(d>=1&&d<=24);var g={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return b(t.exports.meshopt_encodeFilterExp,p,v,m,d,m,c?g[c]:1)},encodeFilterColor:function(p,v,m,d){return r(m==4||m==8),r(d>=2&&d<=16),b(t.exports.meshopt_encodeFilterColor,p,v,m,d,16)}}})();var js=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),r,s=WebAssembly.instantiate(i,{}).then(function(c){r=c.instance,r.exports.__wasm_call_ctors()});function o(c){for(var g=new Uint8Array(c.length),y=0;y<c.length;++y){var x=c.charCodeAt(y);g[y]=x>96?x-97:x>64?x-39:x+4}for(var M=0,y=0;y<c.length;++y)g[M++]=g[y]<60?n[g[y]]:(g[y]-60)*64+g[++y];return g.buffer.slice(0,M)}function h(c,g,y,x,M,E,T){var C=c.exports.sbrk,S=x+3&-4,_=C(S*M),I=C(E.length),U=new Uint8Array(c.exports.memory.buffer);U.set(E,I);var D=g(_,x,M,I,E.length);if(D==0&&T&&T(_,S,M),y.set(U.subarray(_,_+x*M)),C(_-C(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],b=0;function p(c){var g={object:new Worker(c),pending:0,requests:{}};return g.object.onmessage=function(y){var x=y.data;g.pending-=x.count,g.requests[x.id][x.action](x.value),delete g.requests[x.id]},g}function v(c){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+d.name+";"+h.toString()+d.toString(),y=new Blob([g],{type:"text/javascript"}),x=URL.createObjectURL(y),M=f.length;M<c;++M)f[M]=p(x);for(var M=c;M<f.length;++M)f[M].object.postMessage({});f.length=c,URL.revokeObjectURL(x)}function m(c,g,y,x,M){for(var E=f[0],T=1;T<f.length;++T)f[T].pending<E.pending&&(E=f[T]);return new Promise(function(C,S){var _=new Uint8Array(y),I=++b;E.pending+=c,E.requests[I]={resolve:C,reject:S},E.object.postMessage({id:I,count:c,size:g,source:_,mode:x,filter:M},[_.buffer])})}function d(c){var g=c.data;if(!g.id)return self.close();self.ready.then(function(y){try{var x=new Uint8Array(g.count*g.size);h(y,y.exports[g.mode],x,g.count,g.size,g.source,y.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:g.id,count:g.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(c){v(c)},decodeVertexBuffer:function(c,g,y,x,M){h(r,r.exports.meshopt_decodeVertexBuffer,c,g,y,x,r.exports[l[M]])},decodeIndexBuffer:function(c,g,y,x){h(r,r.exports.meshopt_decodeIndexBuffer,c,g,y,x)},decodeIndexSequence:function(c,g,y,x){h(r,r.exports.meshopt_decodeIndexSequence,c,g,y,x)},decodeGltfBuffer:function(c,g,y,x,M,E){h(r,r.exports[u[M]],c,g,y,x,r.exports[l[E]])},decodeGltfBufferAsync:function(c,g,y,x,M){return f.length>0?m(c,g,y,u[x],l[M]):s.then(function(){var E=new Uint8Array(c*g);return h(r,r.exports[u[x]],E,c,g,y,r.exports[l[M]]),E})}}})();var S8=(function(){var a="b9H79Tebbbe:Gez9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuiXCdilvorlwiDqkxmPbssbelve9Weiiviebeoweuec:G:Pdkr;7eko9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95br8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bw8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbDQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bqX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbkQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bxX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbma9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbPl79IV9RbsDwebcekdOAq:d;OeCdbk:J1eo3ue99euE99Cue9:8Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:rjjjb8AdnabaeSmbabaeadcdtz:qjjjb8AkdnamcdGTmbalcrfci4gHcbyd1:jjjbHjjjjbbheasc:Cefasyd;8egOcdtfaeBdbasaOcefBd;8eaecbaHz:rjjjbhAcbhlcbhednadTmbcbhlabheadhHinaAaeydbgOci4fgCaCRbbgCceaOcrGgOtV86bbaCcu7aO4ceGalfhlaeclfheaHcufgHmbkcualcdtalcFFFFi0Ehekaecbyd1:jjjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egCcdtfaHBdbasaCcefBd;8eaHcFeaOz:rjjjbhQdnadTmbaecufhLcbhKindndnaQabaXcdtfgYydbgCc:v;t;h;Ev2aLGgOcdtfgAydbgHcuSmbceheinazaHcdtfydbaCSmdaOaefhHaecefheaQaHaLGgOcdtfgAydbgHcu9hmbkkazaKcdtfaCBdbaAaKBdbaKhHaKcefhKkaYaHBdbaXcefgXad9hmbkkaQcbyd:m:jjjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:jjjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:jjjbHjjjjbbhCasc:Cefasyd;8egHcdtfaCBdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8eaCaYaialavazasc:Cefz:djjjbalcbyd1:jjjbHjjjjbbh5asc:Cefasyd;8egHcdtfa5BdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd1:jjjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8eaHcFeaez:rjjjbh8EaOcFeaez:rjjjbh8FdnalTmbaEcwfhaindnaKa8AgOcefg8AcdtfydbgAaKaOcdtgefydbgHSmbaAaH9RhhaEaHcitfhga8Faefh8Ja8Eaefh8KcbhQindndnagaQcitfydbgLaO9hmba8KaOBdba8JaOBdbxekdnaKaLcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgAfydbaOSmeaHae9Rh8Maecu7aHfhXaaaAfhHcbheinaXaeSmeaecefheaHydbhAaHcwfhHaAaO9hmbkaea8M6meka8Fa8LfgeaOaLaeydbcuSEBdba8KaLaOa8KydbcuSEBdbkaQcefgQah9hmbkka8Aal9hmbkaChHaYhOa8FhAa8EhQcbheindndnaeaHydbgL9hmbdnaeaOydbgL9hmbaQydbhLdnaAydbgXcu9hmbaLcu9hmba5aefcb86bbxikdnaXcuSmbaLcuSmbaeaXSmbaCaXcdtfydbaCaLcdtfydb9hmba5aefcd86bbxika5aefh8KdnaeaXSmbaeaLSmba8Kce86bbxika8Kcl86bbxdkdnaeaYaLcdtgXfydb9hmbdnaAydbg8KcuSmbaea8KSmbaQydbghcuSmbaeahSmba8FaXfydbggcuSmbagaLSmba8EaXfydbgXcuSmbaXaLSmbdnaCa8KcdtfydbgLaCaXcdtfydb9hmbaLaCahcdtfydbgXSmbaXaCagcdtfydb9hmba5aefcd86bbxlka5aefcl86bbxika5aefcl86bbxdka5aefcl86bbxeka5aefa5aLfRbb86bbkaHclfhHaOclfhOaAclfhAaQclfhQalaecefge9hmbkdnamcaGTmbaEcwfh8Jcbh8Nindndna5a8NfgyRbbg8Pc9:fPibebekdndndnaCa8Ncdtfydbgea8N9hmbdnaqmbcbhgxdkdnazTmbcbhga8NheinagaqazaecdtgefydbfRbbcdGce4VhgaYaefydbgea8N9hmbxikkcbhga8NheinagaqaefRbbcdGce4VhgaYaecdtfydbgea8N9hmbxdkka5aefRbbhexeka8NheindnaKaecdtgafgeclfydbgHaeydbgeSmbaHae9Rh8AaEaecitfh8MaCaafh8Lcbh8Kina8Ma8KcitfydbgXhednindnaKaecdtgLfgeclfydbgHaeydbgeSmbdnaCaEaecitgOfydbcdtfydba8LydbgQ9hmbcehexikaHae9Rhhaecu7aHfhAa8JaOfhHcbheinaAaeSmeaecefheaHydbhOaHcwfhHaCaOcdtfydbaQ9hmbkaeah6hexdkaYaLfydbgeaX9hmbkcbhekagaece7Vhga8Kcefg8Ka8A9hmbkkaYaafydbgea8N9hmbka8PciagceGEhekayae86bbka8Ncefg8Nal9hmbkkdnaqTmbdndnazTmbazheaChHalhOindnaqaeydbfRbbceGTmba5aHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaChealhHindnaqRbbceGTmba5aeydbfcl86bbkaqcefhqaeclfheaHcufgHmbkkaChealhOa5hHindna5aeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmba5healhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbhIcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhaasc:Cefasyd;8egecdtfaaBdbasaecefBd;8easc:qefcbBdbas9cb83i1eaaaialavazasc1efz:ejjjbh8RdndnaDmbcbh8Scbh8Lxekcbh8LawhecbhHindnaeIdbJbbbb9ETmbasa8LcdtfaHBdba8Lcefh8LkaeclfheaDaHcefgH9hmbkcua8Lal2gecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbh8Sasc:Cefasyd;8egecdtfa8SBdbasaecefBd;8ealTmbdna8Lmbcbh8Lxekarcd4hXdnazTmba8Lcdth8KcbhLa8ShKinaoazaLcdtfydbaX2cdtfhQasheaKhHa8LhOinaHaQaeydbcdtgAfIdbawaAfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKa8KfhKaLcefgLal9hmbxdkka8Lcdth8KcbhLa8ShKinaoaLaX2cdtfhQasheaKhHa8LhOinaHaQaeydbcdtgAfIdbawaAfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKa8KfhKaLcefgLal9hmbkkcualc8S2gHalc;D;O;f8U0EgAcbyd1:jjjbHjjjjbbheasc:Cefasyd;8egOcdtfaeBdbasaOcefBd;8eaecbaHz:rjjjbhycbhqcbh8Ndna8LTmbcbhIaAcbyd1:jjjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8ea8NcbaHz:rjjjb8Acua8Lal2gecltgHaecFFFFb0Ecbyd1:jjjbHjjjjbbhqasc:Cefasyd;8egecdtfaqBdbasaecefBd;8eaqcbaHz:rjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:jjjbHjjjjbbhIasc:Cefasyd;8egHcdtfaIBdbasaHcefBd;8eaIcbaez:rjjjb8AkdnadTmbcbhQabhHinaaaHclfydbgLcx2fgeIdbaaaHydbgKcx2fgOIdbgR:tg8UaaaHcwfydbgXcx2fgAIdlaOIdlg8V:tg8WNaAIdbaR:tg8XaeIdla8V:tg8YN:tg8Zh80aeIdwaOIdwg81:tgBa8XNaAIdwa81:tg83a8UN:tgUh8Xa8Ya83Na8WaBN:tg8Yh8Udna8Za8ZNa8Ya8YNaUaUNMM:rgBJbbbb9EgOTmba8ZaB:vh80aUaB:vh8Xa8YaB:vh8UkayaCaKcdtfydbgAc8S2fgea8UaB:rg8Wa8UNNg85aeIdbMUdbaea8Xa8Wa8XNg86Ng87aeIdlMUdlaea80a8Wa80Ng83Ng88aeIdwMUdwaea86a8UNg86aeIdxMUdxaea83a8UNg89aeIdzMUdzaea83a8XNg8:aeIdCMUdCaea8Ua8Wa80a81Na8UaRNa8Va8XNMM:mgZNg83Ng8UaeIdKMUdKaea8Xa83Ng8XaeId3MUd3aea80a83Ng80aeIdaMUdaaea83aZNg83aeId8KMUd8Kaea8WaeIdyMUdyayaCaLcdtfydbgLc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdyayaCaXcdtfydbgKc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdydnaITmbdnaOTmba8ZaB:vh8ZaUaB:vhUa8YaB:vh8YkaIaAcltfgeaBJbbbZNg8UaUNg8WaeIdlMUdlaea8Ua8ZNg8XaeIdwMUdwaea8Ua8YNg80aeIdbMUdbaea8UaR:ma8YNaUa8VN:ta81a8ZN:tNg8UaeIdxMUdxaIaLcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxaIaKcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxkaHcxfhHaQcifgQad6mbkkdnalTmbJ;n;m;m89J:v:;;w8ZamczGEh8YcbhOaChAaahHayheindnaOaAydb9hmbaecxfgQaQIdbJbbbbMUdbaeczfgQaQIdbJbbbbMUdbaecCfgQaQIdbJbbbbMUdbaea8YaecyfgQIdbg8ZNg8UaeIdbMUdbaeclfgLa8UaLIdbMUdbaecwfgLa8UaLIdbMUdbaecKfgLaLIdbaHIdbg8Xa8UN:tUdbaHcwfIdbh8Waec3fgLaLIdba8UaHclfIdbg80N:tUdbaecafgLaLIdba8Ua8WN:tUdbaec8KfgLIdbhUaQa8Za8UMUdbaLaUa8Ua8Wa8WNa8Xa8XNa80a80NMMNMUdbkaAclfhAaHcxfhHaec8SfhealaOcefgO9hmbkkdnadTmbcbhXabhKinabaXcdtfhLcbhHina5aLaHc:G1jjbfydbcdtfydbgOfRbbhedndna5aKaHfydbgAfRbbgQc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaQcufcFeGce0mba8EaAcdtfydbaO9hmekdnaecufcFeGce0mba8FaOcdtfydbaA9hmekJbbacJbbacJbbbZaecFeGceSEaQcFeGceSEh88aaaOcx2fgeIdwaaaAcx2fgQIdwgB:tg80:mh86aeIdlaQIdlg83:tg8Z:mh89aeIdbaQIdbgR:tgU:mh8:dnaaaLaHc:K1jjbfydbcdtfydbcx2fgeIdwaB:tg8Va80a80NaUaUNa8Za8ZNMMg8YNa8Va80NaeIdbaR:tg81aUNa8ZaeIdla83:tg85NMMg8Wa80N:tg8Xa8XNa81a8YNa8WaUN:tg8Ua8UNa85a8YNa8Wa8ZN:tg8Wa8WNMM:rg87Jbbbb9ETmba8Xa87:vh8Xa8Wa87:vh8Wa8Ua87:vh8Uka88a8Y:rNg8Ya8XaBNa8UaRNa83a8WNMM:mgZNg87aZNhZa8Xa87Nhna8Wa87Nhca8Ua87Nh9ca8Ya8XNg87a8WNhJa87a8UNh9ea8Ya8WNgTa8UNhSa8Xa87Nh87a8WaTNhTa8Ua8Ya8UNNh9hdnaUa85Na81a89NMg8Xa8XNa8Za8VNa85a86NMg8Ua8UNa80a81Na8Va8:NMg8Wa8WNMM:rg80Jbbbb9ETmba8Xa80:vh8Xa8Wa80:vh8Wa8Ua80:vh8UkayaCaAcdtfydbc8S2fgeaeIdba9ha8Ua88a80:rNg80a8UNNMgUMUdbaeaTa8Wa80a8WNg8VNMg81aeIdlMUdlaea87a8Xa80a8XNg8ZNMg85aeIdwMUdwaeaSa8Va8UNMg8VaeIdxMUdxaea9ea8Za8UNMg87aeIdzMUdzaeaJa8Za8WNMg8ZaeIdCMUdCaea9ca8Ua80a8XaBNa8UaRNa83a8WNMMgB:mNg80NMg8UaeIdKMUdKaeaca8Wa80NMg8WaeId3MUd3aeana8Xa80NMg8XaeIdaMUdaaeaZaBa80N:tg80aeId8KMUd8Kaea8YJbbbbMg8YaeIdyMUdyayaCaOcdtfydbc8S2fgeaUaeIdbMUdbaea81aeIdlMUdlaea85aeIdwMUdwaea8VaeIdxMUdxaea87aeIdzMUdzaea8ZaeIdCMUdCaea8UaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea80aeId8KMUd8Kaea8YaeIdyMUdykaHclfgHcx9hmbkaKcxfhKaXcifgXad6mbka8LTmbcbhKinJbbbbh8YaaabaKcdtfgeclfydbgXcx2fgHIdwaaaeydbg8Kcx2fgOIdwg81:tg8Wa8WNaHIdbaOIdbg85:tg8Xa8XNaHIdlaOIdlg87:tg80a80NMMgRaaaecwfydbghcx2fgeIdwa81:tg8ZNa8Wa8Wa8ZNa8XaeIdba85:tgUNa80aeIdla87:tgBNMMg8UN:tJbbbbJbbjZaRa8Za8ZNaUaUNaBaBNMMg8VNa8Ua8UN:tg83:va83Jbbbb9BEg83Nh89a8Va8WNa8Za8UN:ta83Nh8:aRaBNa80a8UN:ta83NhZa8Va80NaBa8UN:ta83NhnaRaUNa8Xa8UN:ta83Nhca8Va8XNaUa8UN:ta83Nh9ca8XaBNaUa80N:tg8Ua8UNa80a8ZNaBa8WN:tg8Ua8UNa8WaUNa8Za8XN:tg8Ua8UNMM:rJbbbZNh8Ua8Sa8Ka8L2ggcdtfhHa8Saha8L2gEcdtfhOa8SaXa8L2g8JcdtfhAa81:mhJa87:mh9ea85:mhTcbhQa8LhLJbbbbhBJbbbbh83JbbbbhRJbbbbh8VJbbbbh81Jbbbbh85Jbbbbh87Jbbbbh88Jbbbbh86inascjdfaQfgecwfa8Ua8:aAIdbaHIdbg8Z:tg80Na89aOIdba8Z:tgUNMg8WNUdbaeclfa8Uana80NaZaUNMg8XNUdbaea8Ua9ca80NacaUNMg80NUdbaecxfa8UaJa8WNa9ea8XNa8ZaTa80NMMMg8ZNUdba8Ua8Wa8XNNa8VMh8Va8Ua8Wa80NNa81Mh81a8Ua8Xa80NNa85Mh85a8Ua8Za8ZNNa8YMh8Ya8Ua8Wa8ZNNaBMhBa8Ua8Xa8ZNNa83Mh83a8Ua80a8ZNNaRMhRa8Ua8Wa8WNNa87Mh87a8Ua8Xa8XNNa88Mh88a8Ua80a80NNa86Mh86aHclfhHaAclfhAaOclfhOaQczfhQaLcufgLmbka8Na8Kc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8NaXc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8Nahc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdyaqagcltfhLcbhHa8LhAinaLaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgQaOclfIdbaQIdbMUdbaecwfgQaOcwfIdbaQIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbkaqa8JcltfhLcbhHa8LhAinaLaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgQaOclfIdbaQIdbMUdbaecwfgQaOcwfIdbaQIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbkaqaEcltfhLcbhHa8LhAinaLaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgQaOclfIdbaQIdbMUdbaecwfgQaOcwfIdbaQIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbkaKcifgKad6mbkkcbhOdndnamcwGg9imbJbbbbh85cbh6cbh9kcbh0xekcbh6a3cbyd1:jjjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua0alabadaCz:fjjjbgAcltaAcjjjjiGEcbyd1:jjjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ea9kaAa0aaalz:gjjjbJFFuuh85aATmba9kheaAhHinaeIdbg8Ua85a85a8U9EEh85aeclfheaHcufgHmbkaAh6kasydNeh9mdnalTmba9mclfhea9mydbhAa5hHalhQcbhOincbaeydbgLaA9RaHRbbcpeGEaOfhOaHcefhHaeclfheaLhAaQcufgQmbkaOce4hOkcuadaO9Rcifg9ncx2a9nc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ecua9ncdta9ncFFFFi0Ecbyd1:jjjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8ea3cbyd1:jjjbHjjjjbbhDasc:Cefasyd;8egecdtfaDBdbasaecefBd;8ealcbyd1:jjjbHjjjjbbh9pasc:Cefasyd;8egecdtfa9pBdbasaecefBd;8eaxaxNa8RJbbjZamclGEgnanN:vh88Jbbbbh86dnadak9nmbdna9nci6mbasyd:yeh9qa8Lclth9ra8Pcwfh9sJbbbbh87Jbbbbh86inascNefabadalaCz:cjjjbabh8Kcbh8Mcbh3inaba3cdtfhgcbheindnaCa8KaefydbgOcdtgXfydbgAaCagaec:W1jjbfydbcdtfydbgHcdtghfydbgQSmba5aHfRbbgKcv2a5aOfRbbgLfc;a1jjbfRbbg8JaLcv2aKfgEc;a1jjbfRbbg8AVcFeGTmbdnaQaA9nmbaEc;G1jjbfRbbcFeGmekdnaLcufcFeGce0mbaKTmba8EaXfydbaH9hmekdnaLTmbaKcufcFeGce0mba8FahfydbaO9hmeka8Pa8Mcx2fgAaHaOa8AcFeGgQEBdlaAaOaHaQEBdbaAaQa8JGcb9hBdwa8Mcefh8Mkaeclfgecx9hmbkdna3cifg3ad9pmba8Kcxfh8Ka8Mcifa9n9nmekka8MTmdcbhhinayaCa8Pahcx2fgKydbgQcdtgAfydbc8S2fgeIdwaaaKydlgLcx2fgHIdwg8XNaeIdzaHIdbg80NaeIdaMg8Ua8UMMa8XNaeIdlaHIdlg8ZNaeIdCa8XNaeId3Mg8Ua8UMMa8ZNaeIdba80NaeIdxa8ZNaeIdKMg8Ua8UMMa80NaeId8KMMM:lh8UJbbbbJbbjZaeIdyg8W:va8WJbbbb9BEh8WdndnaKydwg8KmbJFFuuh81xekJbbbbJbbjZayaCaLcdtfydbc8S2fgeIdygU:vaUJbbbb9BEaeIdwaaaQcx2fgHIdwgUNaeIdzaHIdbg8YNaeIdaMgBaBMMaUNaeIdlaHIdlgBNaeIdCaUNaeId3MgUaUMMaBNaeIdba8YNaeIdxaBNaeIdKMgUaUMMa8YNaeId8KMMM:lNh81ka8Wa8UNh8Vdna8LTmba8NaQc8S2fgHIdwa8XNaHIdza80NaHIdaMg8Ua8UMMa8XNaHIdla8ZNaHIdCa8XNaHId3Mg8Ua8UMMa8ZNaHIdba80NaHIdxa8ZNaHIdKMg8Ua8UMMa80NaHId8KMMMh8UaqaQa8L2ggcltfheaHIdyhUa8SaLa8L2gEcdtfgXhHa8LhOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8KmbJbbbbh8Wxeka8NaLc8S2fgOIdwaaaQcx2fgeIdwg8YNaOIdzaeIdbgBNaOIdaMg8Wa8WMMa8YNaOIdlaeIdlg83NaOIdCa8YNaOId3Mg8Wa8WMMa83NaOIdbaBNaOIdxa83NaOIdKMg8Wa8WMMaBNaOId8KMMMh8Wa8SagcdtfhHaqaEcltfheaOIdyhRa8LhOinaHIdbgUaUaRNaecxfIdba8YaecwfIdbNaBaeIdbNa83aeclfIdbNMMMgUaUM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8Wka8Va8U:lMh8Va81a8WMh81dndndna5aQfRbbc9:fPdbedkdna8Fa8Ea8EaAfydbaLSEaYaAfydbgXcdtfydbgAcu9hmbaYaLcdtfydbhAka8NaXc8S2fgOIdwaaaAcx2fgeIdwg8XNaOIdzaeIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaeIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8Ua8SaAa8L2ggcdtfhHaqaXa8L2gEcltfheaOIdyhUa8LhOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8KmbJbbbbh8Wxeka8NaAc8S2fgOIdwaaaXcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8Wa8SaEcdtfhHaqagcltfheaOIdyh8Ya8LhOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8Wka8Va8U:lMh8Va81a8WMh81xdkaYaAfydbgAaQSmbina8NaAc8S2fgHIdwa8XNaHIdza80NaHIdaMg8Ua8UMMa8XNaHIdla8ZNaHIdCa8XNaHId3Mg8Ua8UMMa8ZNaHIdba80NaHIdxa8ZNaHIdKMg8Ua8UMMa80NaHId8KMMMh8UaqaAa8L2cltfheaHIdyhUaXhHa8LhOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbka8Va8U:lMh8VaYaAcdtfydbgAaQ9hmbkka5aLfRbbci9hmba8KTmbaYaLcdtfydbgAaLSmba8SagcdtfhXaaaQcx2fgeIdbh8XaeIdwh80aeIdlh8Zina8NaAc8S2fgHIdwa80NaHIdza8XNaHIdaMg8Ua8UMMa80NaHIdla8ZNaHIdCa80NaHId3Mg8Ua8UMMa8ZNaHIdba8XNaHIdxa8ZNaHIdKMg8Ua8UMMa8XNaHId8KMMMh8UaqaAa8L2cltfheaHIdyhUaXhHa8LhOinaHIdbg8Wa8WaUNaecxfIdba80aecwfIdbNa8XaeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbka81a8U:lMh81aYaAcdtfydbgAaL9hmbkkaKa81a8Va81a8V9DgeEUdwaKaQaLaea8Kcb9hGgeEBdlaKaLaQaeEBdbahcefgha8M9hmbkascjdfcbcj;qbz:rjjjb8Aa9shea8MhHinascjdfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgOydbhAaOaHBdbaAaHfhHaeclfgecj;qb9hmbkcbhea9shHinascjdfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdba9oaOcdtfaeBdbaHcxfhHa8Maecefge9hmbkadak9RgOci9Uh9tdnalTmbcbheaDhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ua9pcbalz:rjjjbh3aOcO9Uh9va9tce4h9wcbh8Acbh8Jdnina8Pa9oa8Jcdtfydbcx2fgEIdwg8Ua889Emea8Aa9t9pmeJFFuuh8Wdna9wa8M9pmba8Pa9oa9wcdtfydbcx2fIdwJbb;aZNh8Wkdna8Ua8W9ETmba8Ua869ETmba8Aa9v0mdkdna3aCaEydlghcdtg9xfydbgAfg9yRbba3aCaEydbg8Kcdtg9zfydbgefg9ARbbVmba5a8KfRbbh9Bdna9maecdtfgHclfydbgOaHydbgHSmbaOaH9RhQaaaAcx2fhKaaaecx2fhXa9qaHcitfhecbhHcehgdnindnaDaeydbcdtfydbgOaASmbaDaeclfydbcdtfydbgLaASmbaOaLSmbaaaLcx2fgLIdbaaaOcx2fgOIdbg8X:tg8UaXIdlaOIdlg80:tg8YNaXIdba8X:tgBaLIdla80:tg8WN:tg8Za8UaKIdla80:tg83NaKIdba8X:tgRa8WN:tg80Na8WaXIdwaOIdwgU:tg8VNa8YaLIdwaU:tg8XN:tg8Ya8WaKIdwaU:tg81Na83a8XN:tg8WNa8XaBNa8Va8UN:tgUa8XaRNa81a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaQ6hgaQaH9hmbkkagceGTmba9wcefh9wxekdndndndna9Bc9:fPdebdka8KheinaDaecdtgefahBdbaYaefydbgea8K9hmbxikkdna8Fa8Ea8Ea9zfydbahSEaYa9zfydbg8Kcdtfydbgecu9hmbaYa9xfydbhekaDa9zfahBdbaehhkaDa8KcdtfahBdbka9Ace86bba9yce86bbaEIdwg8Ua86a86a8U9DEh86a9ucefh9ucecda9BceSEa8Afh8Aka8Jcefg8Ja8M9hmbkka9uTmddnalTmbcbhLcbhXindnaDaXcdtgefydbgOaXSmbaCaOcdtfydbh8KdnaXaCaefydb9hghmbaya8Kc8S2fgeayaXc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyaITmbaIa8KcltfgeaIaXcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxka8LTmba8NaOc8S2fgea8NaXc8S2ggfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9raO2hKaqhHa8LhAinaHaKfgeaHaLfgOIdbaeIdbMUdbaeclfgQaOclfIdbaQIdbMUdbaecwfgQaOcwfIdbaQIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbkahmbJbbbbJbbjZayagfgeIdyg8U:va8UJbbbb9BEaeIdwaaa8Kcx2fgHIdwg8UNaeIdzaHIdbg8WNaeIdaMg8Xa8XMMa8UNaeIdlaHIdlg8XNaeIdCa8UNaeId3Mg8Ua8UMMa8XNaeIdba8WNaeIdxa8XNaeIdKMg8Ua8UMMa8WNaeId8KMMM:lNg8Ua87a87a8U9DEh87kaLa9rfhLaXcefgXal9hmbkcbhHa8EheindnaeydbgOcuSmbdnaHaDaOcdtgAfydbgO9hmbcuhOa8EaAfydbgAcuSmbaDaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHa8FheindnaeydbgOcuSmbdnaHaDaOcdtgAfydbgO9hmbcuhOa8FaAfydbgAcuSmbaDaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkka87a86a8LEh87cbhHabhecbhOindnaCaDaeydbcdtfydbgLcdtfydbgAaCaDaeclfydbcdtfydbgKcdtfydbgQSmbaAaCaDaecwfydbcdtfydbg8KcdtfydbgXSmbaQaXSmbabaHcdtfgAaLBdbaAcwfa8KBdbaAclfaKBdbaHcifhHkaecxfheaOcifgOad6mbkdndna9imbaHhdxekdnaHak0mbaHhdxekdna85a879FmbaHhdxekJFFuuh85cbhdabhecbhOindna9ka0aeydbgAcdtfydbcdtfIdbg8Ua879ETmbaeclf8Pdbh9CabadcdtfgQaABdbaQclfa9C83dba8Ua85a85a8U9EEh85adcifhdkaecxfheaOcifgOaH6mbkkadak0mbxdkkascNefabadalaCz:cjjjbkdndnadak0mbadhOxekdna9imbadhOxekdna85a889FmbadhOxekcehLina85Jbb;aZNg8Ua88a8Ua889DEh8XJbbbbh8Udna6Tmba9khea6hHinaeIdbg8Wa8Ua8Wa8X9FEa8Ua8Wa8U9EEh8UaeclfheaHcufgHmbkkJFFuuh85cbhOabhecbhHindna9ka0aeydbgAcdtfydbcdtfIdbg8Wa8X9ETmbaeclf8Pdbh9CabaOcdtfgQaABdbaQclfa9C83dba8Wa85a85a8W9EEh85aOcifhOkaecxfheaHcifgHad6mbkdnaLaOad9hVceGmbadhOxdka8Ua86a86a8U9DEh86aOak9nmecbhLaOhda85a889FmbkkdnamcjjjjdGTmba9pcbalz:rjjjbhLdnaOTmbabheaOhHinaLaeydbgAfa5aAfRbbcl9h86bbaeclfheaHcufgHmbkkascNefabaOalaCz:cjjjbalTmbcbhQasyd:yehgindnaLaQfRbbTmbdna5aQfRbbgecl0mbceaetcQGmekdnaCaQcdtgKfydbgeaQSmbaaaQcx2fgHaaaecx2fge8Pdb83dbaHcwfaecwfydbBdbxekayaQc8S2fgeIdyg8Ua8UJL:3;rUNg8UMh88aeIdwa8UMhRaeIdla8UMh8VaeIdba8UMhUaeIdaa8UaaaQcx2fg8KIdwg89N:th81aeId3a8Ua8KIdlg8:N:th85aeIdKa8KIdbgZa8UN:th8YJbbbbhcaeIdCJbbbbMh87aeIdzJbbbbMhBaeIdxJbbbbMh83dndna8LTmbaQhAinJbbbba88a8NaAc8S2fgHIdyg8U:va8UJbbbb9BEh8UaqaAa8L2cltfheaHIdaa88Na81Mh81aHId3a88Na85Mh85aHIdKa88Na8YMh8YaHIdCa88Na87Mh87aHIdza88NaBMhBaHIdxa88Na83Mh83aHIdwa88NaRMhRaHIdla88Na8VMh8VaHIdba88NaUMhUa8LhHina81aecxfIdbg8ZaecwfIdbg8WNa8UN:th81a85a8ZaeclfIdbg8XNa8UN:th85a87a8Wa8XNa8UN:th87aUaeIdbg80a80Na8UN:thUa8Ya8Za80Na8UN:th8YaBa8Wa80Na8UN:thBa83a8Xa80Na8UN:th83aRa8Wa8WNa8UN:thRa8Va8Xa8XNa8UN:th8VaeczfheaHcufgHmbkaYaAcdtfydbgAaQ9hmbkaITmbaIaQcltfgeIdxhTaeIdwh9caeIdlhJaeIdbh8UxekJbbbbhTJbbbbh9cJbbbbhJJbbbbh8UkaBaU:vg8Xa8YNa81:ta87aBa83aU:vg8WN:tg81a8Va83a8WN:tg8Z:vg80a8Wa8YNa85:tg8VN:th85a9ca8Ua8XN:taJa8Ua8WN:tg83a80N:tg87aRaBa8XN:ta81a80N:tgB:vgR:mh81a83a8Z:vg9c:mhJdnJbbbba8Ua8UaU:vg9eN:ta83a9cN:ta87aRN:tg83:la88J:983:g81Ng8U9ETmba81a85NaJa8VNa9ea8YNaT:tMMa83:vhckaU:la8U9ETmba8Z:la8U9ETmbaB:la8U9ETmba9e:macNa8X:ma81acNa85aB:vMg85Na8W:maJacNa80:ma85Na8Va8Z:vMMg87Na8Y:maU:vMMMh88a9maKfgeclfydbgHaeydbge9RhXagaecitfhKJbbbbh8UdnaHaeSghmbJbbbbh8UaKheaXhAinaaaeclfydbcx2fgHIdwa89:tg8Wa8WNaHIdbaZ:tg8Wa8WNaHIdla8::tg8Wa8WNMMg8Waaaeydbcx2fgHIdwa89:tg8Xa8XNaHIdbaZ:tg8Xa8XNaHIdla8::tg8Xa8XNMMg8Xa8Ua8Ua8X9DEg8Ua8Ua8W9DEh8UaecwfheaAcufgAmbkka85a89:tg8Wa8WNa88aZ:tg8Wa8WNa87a8::tg8Wa8WNMMa8U:rg8Ua8UN9EmbdnahmbcbhAcehhdninaaaKclfydbcx2fgeIdbaaaKydbcx2fgHIdbg8X:tg8Ua8:aHIdlg80:tg8YNaZa8X:tgBaeIdla80:tg8WN:tg8Za8Ua87a80:tg83Na88a8X:tgRa8WN:tg80Na8Wa89aHIdwgU:tg8VNa8YaeIdwaU:tg8XN:tg8Ya8Wa85aU:tg81Na83a8XN:tg8WNa8XaBNa8Va8UN:tgUa8XaRNa81a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmeaKcwfhKaAcefgAaX6hhaXaA9hmbkkahceGmeka8Ka85Udwa8Ka87Udla8Ka88UdbkaQcefgQal9hmbkdndna8LTmba8LclthYa8Lcdth8KcbhKa8ShXindnaLaKfRbbTmba5aKfRbbclSmbJbbbbJbbjZa8NaKc8S2fIdyg8U:va8UJbbbb9BEh8UaaaCaKcdtfydbcx2fhHaqheaXhAa8LhQinaAa8UaecwfIdbaHIdwNaeIdbaHIdbNaeclfIdbaHIdlNMMaecxfIdbMNUdbaeczfheaAclfhAaQcufgQmbkkaqaYfhqaXa8KfhXaKcefgKal9hmbkarcd4hXavcd4hYasId:qeh8UasId:meh8WasId1eh8XazTmea8Lcdth8KcbhKindnaLaKfRbbTmbaiazaKcdtfydbgCaY2cdtfgeaaaKcx2fgHIdba8RNa8XMUdbaeaHIdla8RNa8WMUdlaeaHIdwa8RNa8UMUdwaoaCaX2cdtfhQashea8ShHa8LhCinaQaeydbcdtgAfaHIdbawaAfIdb:vUdbaeclfheaHclfhHaCcufgCmbkka8Sa8Kfh8SaKcefgKal9hmbxikkavcd4hCasId:qeh8UasId:meh8WasId1eh8XdnazTmbazheindna9pRbbTmbaiaeydbaC2cdtfgHaaIdba8RNa8XMUdbaHaaclfIdba8RNa8WMUdlaHaacwfIdba8RNa8UMUdwka9pcefh9paeclfheaacxfhaalcufglmbxikkaCcdtheindna9pRbbTmbaiaaIdba8RNa8XMUdbaiclfaaclfIdba8RNa8WMUdbaicwfaacwfIdba8RNa8UMUdbka9pcefh9paacxfhaaiaefhialcufglmbxdkka8Lcdth8KcbhKindnaLaKfRbbTmbaiaKaY2cdtfgeaaaKcx2fgHIdba8RNa8XMUdbaeaHIdla8RNa8WMUdlaeaHIdwa8RNa8UMUdwaoaKaX2cdtfhQashea8ShHa8LhCinaQaeydbcdtgAfaHIdbawaAfIdb:vUdbaeclfheaHclfhHaCcufgCmbkka8Sa8Kfh8SaKcefgKal9hmbkkdnamcjjjjlGTmbazmbaOTmbcbhLabheina5aeydbgAfRbbc3thKaecwfgXydbhHdndna8EaAcdtg8KfydbaeclfgYydbgCSmbcbhQa8FaCcdtfydbaA9hmekcjjjj94hQkaeaKaQVaAVBdba5aCfRbbc3thKdndna8EaCcdtfydbaHSmbcbhQa8FaHcdtfydbaC9hmekcjjjj94hQkaYaKaQVaCVBdba5aHfRbbc3thQdndna8EaHcdtfydbaASmbcbhCa8Fa8KfydbaH9hmekcjjjj94hCkaXaQaCVaHVBdbaecxfheaLcifgLaO6mbkkdnazTmbaOTmbaOheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPana86:rNUdbkasyd;8egecdtasc:Ceffc98fhHdninaeTmeaHydbcbyd:m:jjjbH:bjjjbbaHc98fhHaecufhexbkkascj;sbf8KjjjjbaOk;Yieouabydlhvabydbclfcbaicdtz:rjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:jjjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:rjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:jjjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkawclfhwabclfhbaiaDcefgD9hmbkkk:hrdvuv998Jjjjjbca9Rgoczfcwfcbyd11jjbBdbaocb8Pdj1jjb83izaocwfcbydN1jjbBdbaocb8Pd:m1jjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:ZlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvc:G1jjbfydbcdtfydbcdtfydbhodnabalawavfydbcdtfydbgqcdtfgkydbgvaqSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnabaocdtfgkydbgvaoSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnabavfgDydbgvaxSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhvabhocbhkindndnavalydbgq9hmbdnavaoydbgq9hmbaoakBdbakcefhkxdkaoabaqcdtfydbBdbxekaoabaqcdtfydbBdbkaoclfhoalclfhlaeavcefgv9hmbkakk;Jiilud99duabcbaecltz:rjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakclfgxaqaxIdbMUdbakcwfgxaDaxIdbMUdbakcxfgkakIdbJbbjZMUdbaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhraehkinarcxfgoIdbhDaocbBdbararIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbarclfgoaDaoIdbNUdbarcwfgoaDaoIdbNUdbarczfhrakcufgkmbkkdnalTmbinavadydbcltfgrcxfgkaicwfIdbarcwfIdb:tgDaDNaiIdbarIdb:tgDaDNaiclfIdbarclfIdb:tgDaDNMMgDakIdbgqaqaD9DEUdbadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhrinabarIdbUdbarczfhrabclfhbaecufgembkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:p8Koque99due99iuq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:rjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:jjjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhHdndninashYaHhXaPhrakg8AaQ9pmeaXar9Rcd9imeavaXcufavaX9iEarcefavar9kEhzdnalTmbazcuf:YhwdnaoTmbcbhOaihPaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhHxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhHxekcjjjj94hHkaHcqthHdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskaHasVhHdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskaHascCtVhHkaPaHBdbaPclfhPavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhPindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhHxekcjjjj94hHkaHcCthHdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskascqtaHVhHdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskaOaHasVBdbavcxfhvaOclfhOaPcufgPmbkkcbhOdnadTmbaehvcbhPinaOaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgs9haiavydbcdtfydbgAaH9haAas9hGGfhOavcxfhvaPcifgPad6mbkkaYhsaOhkaXhHazhPdnaOaQ9nmbaOhsa8AhkazhHarhPkdndnaKcl0mbdnaY:Zgwa8A:ZgC:taz:YgEar:Y:tg3aEaX:Y:tg5aO:Zg8EaL:tNNNawaL:ta5NaCa8E:tNaCaL:ta3Na8Eaw:tNM:vaEMJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPaHfcd9ThvkaKcefgKcs9hmbxdkka8AhkarhPkdndndnakmbJbbjZhwcbhicdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgravcFFFFi0Ecbyd1:jjjbHjjjjbbgzBdCaqciBd2aqamcbyd1:jjjbHjjjjbbgXBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihHaxhPindndnaoaOfRbbceGTmbaOcjjjjlVhsxekdndnaPclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskascqthsdndnaPcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkasaAVhsdndnaPIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkasaAcCtVhskaHasBdbaHclfhHaPcxfhPalaOcefgO9hmbxikkazcFearz:rjjjb8AcbhrcbhvxdkaxhOaihPalhHindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohsxekcjjjj94hskascCthsdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqtasVhsdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaPasaAVBdbaOcxfhOaPclfhPaHcufgHmbkkazcFearz:rjjjbhAavcufhocbhrcbhzindndndnaAaiazcdtgKfydbgHcm4aH7c:v;t;h;Ev2gvcs4av7aoGgPcdtfgsydbgOcuSmbcehvinaiaOcdtgOfydbaHSmdaPavfhOavcefhvaAaOaoGgPcdtfgsydbgOcu9hmbkkasazBdbarhvarcefhrxekaXaOfydbhvkaXaKfavBdbazcefgzal9hmbkcuarc8S2gOarc;D;O;f8U0EhvkcbhAaqavcbyd1:jjjbHjjjjbbgvBd3aqcvBd2avcbaOz:rjjjbhOdnadTmbaehiinJbbnnJbbjZaXaiydbgHcdtfydbgvaXaiclfydbgPcdtfydbgzSavaXaicwfydbgscdtfydbgKSGgoEh8FdnaxaPcx2fgPIdbaxaHcx2fgHIdbg8E:tgCaxascx2fgsIdlaHIdlg3:tgwNasIdba8E:tgEaPIdla3:tgaN:tgLaLNaaasIdwaHIdwg5:tghNawaPIdwa5:tgaN:tgwawNaaaENahaCN:tgCaCNMM:rgEJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNgaMUdbavaCaEaCNghNggavIdlMUdlavaLaEaLNg8FNg8JavIdwMUdwavahawNghavIdxMUdxava8FawNg8KavIdzMUdzava8FaCNg8FavIdCMUdCavawaEaLa5Nawa8ENa3aCNMM:mg3Ng8ENgwavIdKMUdKavaCa8ENgCavId3MUd3avaLa8ENgLavIdaMUdaava8Ea3Ng8EavId8KMUd8KavaEavIdyMUdydnaombaOazc8S2fgvaaavIdbMUdbavagavIdlMUdlava8JavIdwMUdwavahavIdxMUdxava8KavIdzMUdzava8FavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava8EavId8KMUd8KavaEavIdyMUdyaOaKc8S2fgvaaavIdbMUdbavagavIdlMUdlava8JavIdwMUdwavahavIdxMUdxava8KavIdzMUdzava8FavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava8EavId8KMUd8KavaEavIdyMUdykaicxfhiaAcifgAad6mbkkcbhHaqcuarcdtgvarcFFFFi0Egicbyd1:jjjbHjjjjbbgPBdaaqcoBd2aqaicbyd1:jjjbHjjjjbbgiBd8KaqcrBd2aPcFeavz:rjjjbhzdnalTmbaXhPinJbbbbJbbjZaOaPydbgsc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnazascdtgvfgsydbcuSmbaiavfIdbaw9ETmekasaHBdbaiavfawUdbkaPclfhPaxcxfhxalaHcefgH9hmbkkJbbbbhwdnarTmbinaiIdbgCawawaC9DEhwaiclfhiarcufgrmbkkakcd4akfhOcehiinaigvcethiavaO6mbkcbhiaqcuavcdtgOavcFFFFi0Ecbyd1:jjjbHjjjjbbgPBdyaPcFeaOz:rjjjbhsdnadTmbavcufhAcbhrcbhxindnaXaeaxcdtfgvydbcdtfydbgiaXavclfydbcdtfydbgOSmbaiaXavcwfydbcdtfydbgvSmbaOavSmbazavcdtfydbhHdndnazaOcdtfydbgvazaicdtfydbgi9pmbavaH9pmbaHhlaihoavhHxekdnaHai9pmbaHav9pmbaihlavhoxekavhlaHhoaihHkabarcx2fgvaHBdbavcwfaoBdbavclfalBdbdnasaoc:3F;N8N2alc:F:b:DD27aHc;D;O:B8J27aAGgOcdtfgvydbgicuSmbcehPinaPhvdnabaicx2fgiydbaH9hmbaiydlal9hmbaiydwaoSmikavcefhPasaOavfaAGgOcdtfgvydbgicu9hmbkkavarBdbarcefhrkaxcifgxad6mbkarci2hikdnaDmbcwhvxdkaw:rhwcwhvkaDawUdbkavcdthvdninavTmeavc98fgvaqcxffydbcbyd:m:jjjbH:bjjjbbxbkkaqc;Wbf8Kjjjjbaik:2ldwue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:rjjjb8AdnabaeSmbabaeadcdtz:qjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:jjjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhkarcxfaryd2gxcdtgmfakBdbaraxcefgPBd2akaialavcbcbz:ejjjb8AarcxfaPcdtfaDcbyd1:jjjbHjjjjbbgvBdbaraxcdfgiBd2arcxfaicdtfcuavalaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:jjjbHjjjjbbgiBdbaiaeavakalz:gjjjbdnadTmbaoaoNhocbhwabhlcbhkindnaiavalydbgecdtfydbcdtfIdbao9ETmbalclf8PdbhsabawcdtfgqaeBdbaqclfas83dbawcifhwkalcxfhlakcifgkad6mbkkaxcifhlamarcxffcwfhkdninalTmeakydbcbyd:m:jjjbH:bjjjbbakc98fhkalcufhlxbkkarc;Wbf8Kjjjjbawk:FCoDud99rue99iul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:rjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:rjjjbh3cbh5cbhPindna3axaPcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5aPcefgPad9hmbxdkkazcFeasz:rjjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8EaD:Y:tg8Fa8EaK:Y:tgaa5:ZghaH:tNNNaOaH:taaNa8Aah:tNa8AaH:ta8FNahaO:tNM:va8EMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd1:jjjbHjjjjbbg5BdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:rjjjbh3cbhDcbhYindndndna3axaYcdtgKfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbcehiinaxaecdtgefydbaCSmdamaifheaicefhia3aeaAGgmcdtfgEydbgecu9hmbkkaEaYBdbaDhiaDcefhDxeka5aefydbhika5aKfaiBdbaYcefgYad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:rjjjb8AcbhDcbhekawaecbyd1:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:rjjjbhEavcd4hKdnadTmbdnalTmbaKcdth3a5hCaqhealhmadhAinaEaCydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaecxfheama3fhmaAcufgAmbxdkka5hmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd1:jjjbHjjjjbbgeBdaawcoBd2awaicbyd1:jjjbHjjjjbbg3Bd8KaecFeaYz:rjjjbhxdnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8AaKcdthPalheina8Aaec;81jjbalEgmIdwaEa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndnaxaAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka5clfh5aqcxfhqaeaPfheadaCcefgC9hmbkkabaxaYz:qjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd:m:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:rjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd:q:jjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd:q:jjjbfgdBd:q:jjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(c){t=c.instance,t.exports.__wasm_call_ctors()});function i(c){for(var g=new Uint8Array(c.length),y=0;y<c.length;++y){var x=c.charCodeAt(y);g[y]=x>96?x-97:x>64?x-39:x+4}for(var M=0,y=0;y<c.length;++y)g[M++]=g[y]<60?e[g[y]]:(g[y]-60)*64+g[++y];return g.buffer.slice(0,M)}function r(c){if(!c)throw new Error("Assertion failed")}function s(c){return new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}function o(c,g,y){var x=t.exports.sbrk,M=x(g.length*4),E=x(y*4),T=new Uint8Array(t.exports.memory.buffer),C=s(g);T.set(C,M);var S=c(E,M,g.length,y);T=new Uint8Array(t.exports.memory.buffer);var _=new Uint32Array(y);new Uint8Array(_.buffer).set(T.subarray(E,E+y*4)),C.set(T.subarray(M,M+g.length*4)),x(M-x(0));for(var I=0;I<g.length;++I)g[I]=_[g[I]];return[_,S]}function h(c){for(var g=0,y=0;y<c.length;++y){var x=c[y];g=g<x?x:g}return g}function l(c,g,y,x,M,E,T,C,S){var _=t.exports.sbrk,I=_(4),U=_(y*4),D=_(M*E),L=_(y*4),W=new Uint8Array(t.exports.memory.buffer);W.set(s(x),D),W.set(s(g),L);var j=c(U,L,y,D,M,E,T,C,S,I);W=new Uint8Array(t.exports.memory.buffer);var J=new Uint32Array(j);s(J).set(W.subarray(U,U+j*4));var B=new Float32Array(1);return s(B).set(W.subarray(I,I+4)),_(I-_(0)),[J,B[0]]}function u(c,g,y,x,M,E,T,C,S,_,I,U,D){var L=t.exports.sbrk,W=L(4),j=L(y*4),J=L(M*E),B=L(M*C),te=L(S.length*4),ie=L(y*4),fe=_?L(M):0,Z=new Uint8Array(t.exports.memory.buffer);Z.set(s(x),J),Z.set(s(T),B),Z.set(s(S),te),Z.set(s(g),ie),_&&Z.set(s(_),fe);var z=c(j,ie,y,J,M,E,B,C,te,S.length,fe,I,U,D,W);Z=new Uint8Array(t.exports.memory.buffer);var q=new Uint32Array(z);s(q).set(Z.subarray(j,j+z*4));var Y=new Float32Array(1);return s(Y).set(Z.subarray(W,W+4)),L(W-L(0)),[q,Y[0]]}function f(c,g,y,x,M,E,T,C,S,_,I,U,D){var L=t.exports.sbrk,W=L(4),j=L(M*E),J=L(M*C),B=L(S.length*4),te=L(y*4),ie=_?L(M):0,fe=new Uint8Array(t.exports.memory.buffer);fe.set(s(x),j),fe.set(s(T),J),fe.set(s(S),B),fe.set(s(g),te),_&&fe.set(s(_),ie);var Z=c(te,y,j,M,E,J,C,B,S.length,ie,I,U,D,W);fe=new Uint8Array(t.exports.memory.buffer),s(g).set(fe.subarray(te,te+Z*4)),s(x).set(fe.subarray(j,j+M*E)),s(T).set(fe.subarray(J,J+M*C));var z=new Float32Array(1);return s(z).set(fe.subarray(W,W+4)),L(W-L(0)),[Z,z[0]]}function b(c,g,y,x){var M=t.exports.sbrk,E=M(y*x),T=new Uint8Array(t.exports.memory.buffer);T.set(s(g),E);var C=c(E,y,x);return M(E-M(0)),C}function p(c,g,y,x,M,E,T,C){var S=t.exports.sbrk,_=S(C*4),I=S(y*x),U=S(y*E),D=new Uint8Array(t.exports.memory.buffer);D.set(s(g),I),M&&D.set(s(M),U);var L=c(_,I,y,x,U,E,T,C);D=new Uint8Array(t.exports.memory.buffer);var W=new Uint32Array(L);return s(W).set(D.subarray(_,_+L*4)),S(_-S(0)),W}function v(c,g,y,x,M,E,T,C,S){var _=t.exports.sbrk,I=_(4),U=_(y*4),D=_(M*E),L=_(y*4),W=T?_(M):0,j=new Uint8Array(t.exports.memory.buffer);j.set(s(x),D),j.set(s(g),L),T&&j.set(s(T),W);var J=c(U,L,y,D,M,E,W,C,S,I);j=new Uint8Array(t.exports.memory.buffer);var B=new Uint32Array(J);s(B).set(j.subarray(U,U+J*4));var te=new Float32Array(1);return s(te).set(j.subarray(I,I+4)),_(I-_(0)),[B,te[0]]}function m(c,g,y,x,M,E,T){var C=t.exports.sbrk,S=C(y*4),_=C(M*E),I=C(y*4),U=new Uint8Array(t.exports.memory.buffer);U.set(s(x),_),U.set(s(g),I);var D=c(S,I,y,_,M,E,T);U=new Uint8Array(t.exports.memory.buffer);var L=new Uint32Array(D);return s(L).set(U.subarray(S,S+D*4)),C(S-C(0)),L}var d={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(c){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0);var g=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c);return o(t.exports.meshopt_optimizeVertexFetchRemap,g,h(c)+1)},simplify:function(c,g,y,x,M,E){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0),r(g instanceof Float32Array),r(g.length%y==0),r(y>=3),r(x>=0&&x<=c.length),r(x%3==0),r(M>=0);for(var T=0,C=0;C<(E?E.length:0);++C)r(E[C]in d),T|=d[E[C]];var S=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c),_=l(t.exports.meshopt_simplify,S,c.length,g,g.length/y,y*4,x,M,T);return _[0]=c instanceof Uint32Array?_[0]:new c.constructor(_[0]),_},simplifyWithAttributes:function(c,g,y,x,M,E,T,C,S,_){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0),r(g instanceof Float32Array),r(g.length%y==0),r(y>=3),r(x instanceof Float32Array),r(x.length==M*(g.length/y)),r(M>=0),r(T==null||T instanceof Uint8Array),r(T==null||T.length==g.length/y),r(C>=0&&C<=c.length),r(C%3==0),r(S>=0),r(Array.isArray(E)),r(M>=E.length),r(E.length<=32);for(var I=0;I<E.length;++I)r(E[I]>=0);for(var U=0,I=0;I<(_?_.length:0);++I)r(_[I]in d),U|=d[_[I]];var D=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c),L=u(t.exports.meshopt_simplifyWithAttributes,D,c.length,g,g.length/y,y*4,x,M*4,new Float32Array(E),T,C,S,U);return L[0]=c instanceof Uint32Array?L[0]:new c.constructor(L[0]),L},simplifyWithUpdate:function(c,g,y,x,M,E,T,C,S,_){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0),r(g instanceof Float32Array),r(g.length%y==0),r(y>=3),r(x instanceof Float32Array),r(x.length==M*(g.length/y)),r(M>=0),r(T==null||T instanceof Uint8Array),r(T==null||T.length==g.length/y),r(C>=0&&C<=c.length),r(C%3==0),r(S>=0),r(Array.isArray(E)),r(M>=E.length),r(E.length<=32);for(var I=0;I<E.length;++I)r(E[I]>=0);for(var U=0,I=0;I<(_?_.length:0);++I)r(_[I]in d),U|=d[_[I]];var D=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c),L=f(t.exports.meshopt_simplifyWithUpdate,D,c.length,g,g.length/y,y*4,x,M*4,new Float32Array(E),T,C,S,U);if(c!==D)for(var I=0;I<L[0];++I)c[I]=D[I];return L},getScale:function(c,g){return r(c instanceof Float32Array),r(c.length%g==0),r(g>=3),b(t.exports.meshopt_simplifyScale,c,c.length/g,g*4)},simplifyPoints:function(c,g,y,x,M,E){return r(c instanceof Float32Array),r(c.length%g==0),r(g>=3),r(y>=0&&y<=c.length/g),x?(r(x instanceof Float32Array),r(x.length%M==0),r(M>=3),r(c.length/g==x.length/M),p(t.exports.meshopt_simplifyPoints,c,c.length/g,g*4,x,M*4,E,y)):p(t.exports.meshopt_simplifyPoints,c,c.length/g,g*4,void 0,0,0,y)},simplifySloppy:function(c,g,y,x,M,E){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0),r(g instanceof Float32Array),r(g.length%y==0),r(y>=3),r(x==null||x instanceof Uint8Array),r(x==null||x.length==g.length/y),r(M>=0&&M<=c.length),r(M%3==0),r(E>=0);var T=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c),C=v(t.exports.meshopt_simplifySloppy,T,c.length,g,g.length/y,y*4,x,M,E);return C[0]=c instanceof Uint32Array?C[0]:new c.constructor(C[0]),C},simplifyPrune:function(c,g,y,x){r(c instanceof Uint32Array||c instanceof Int32Array||c instanceof Uint16Array||c instanceof Int16Array),r(c.length%3==0),r(g instanceof Float32Array),r(g.length%y==0),r(y>=3),r(x>=0);var M=c.BYTES_PER_ELEMENT==4?c:new Uint32Array(c),E=m(t.exports.meshopt_simplifyPrune,M,c.length,g,g.length/y,y*4,x);return E=c instanceof Uint32Array?E:new c.constructor(E),E}}})();var A8=(function(){var a="b9H79TebbbeVx9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gvuuuuueu9Gwuuuuuuuub9Gxuuuuuuuuuuuueu9Gkuuuuuuuuuu99eu9Gouuuuuub9Gruuuuuuub9GluuuubiAOdilvorwDqqDkbiibeilve9Weiiviebeoweuec;G:Odkr;qeDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeX9TW79O9V9Wt9F9I919P29K9nW79O2Wt7bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7br39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bDE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bqL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2Wtbkl79IV9RbxDwebcekdszq:x9DOdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:w8KDPue99eux99dui99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:ojjjb8Adndnalcb9imbaoal9nmbamcuaocdtaocFFFFi0Egscbyd;u1jjbHjjjjbbgzBd:CwamceBd;8wamascbyd;u1jjbHjjjjbbgHBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;u1jjbHjjjjbbgOBd:KwamciBd;8waihsalhAinazasydbcdtfcbBdbasclfhsaAcufgAmbkaihsalhAinazasydbcdtfgCaCydbcefBdbasclfhsaAcufgAmbkaihsalhCcbhXindnazasydbcdtgQfgAydbcb9imbaHaQfaXBdbaAaAydbgQcjjjj94VBdbaQaXfhXkasclfhsaCcufgCmbkalci9UhLdnalci6mbcbhsaihAinaAcwfydbhCaAclfydbhXaHaAydbcdtfgQaQydbgQcefBdbaOaQcdtfasBdbaHaXcdtfgXaXydbgXcefBdbaOaXcdtfasBdbaHaCcdtfgCaCydbgCcefBdbaOaCcdtfasBdbaAcxfhAaLascefgs9hmbkkaihsalhAindnazasydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaHaCfgCaCydbaQ9RBdbkasclfhsaAcufgAmbxdkkamcuaocdtgsaocFFFFi0EgAcbyd;u1jjbHjjjjbbgzBd:CwamceBd;8wamaAcbyd;u1jjbHjjjjbbgHBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;u1jjbHjjjjbbgOBd:KwamciBd;8wazcbasz:ojjjbhXalci9UhLaihsalhAinaXasydbcdtfgCaCydbcefBdbasclfhsaAcufgAmbkdnaoTmbcbhsaHhAaXhCaohQinaAasBdbaAclfhAaCydbasfhsaCclfhCaQcufgQmbkkdnalci6mbcbhsaihAinaAcwfydbhCaAclfydbhQaHaAydbcdtfgKaKydbgKcefBdbaOaKcdtfasBdbaHaQcdtfgQaQydbgQcefBdbaOaQcdtfasBdbaHaCcdtfgCaCydbgCcefBdbaOaCcdtfasBdbaAcxfhAaLascefgs9hmbkkaoTmbcbhsaohAinaHasfgCaCydbaXasfydb9RBdbasclfhsaAcufgAmbkkamaLcbyd;u1jjbHjjjjbbgsBd:OwamclBd;8wascbaLz:ojjjbhYamcuaLcK2alcjjjjd0Ecbyd;u1jjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihAa8AhsaLhrJbbbbh5inavaAclfydbaK2cdtfgCIdlh8EavaAydbaK2cdtfgXIdlhEavaAcwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgasaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbasclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyascxfa8EaE:tg8Eagah:tggNa8FaE:tg8Faaah:tgaN:tgEJbbbbJbbjZa8Ja8K:tg8Ja8FNa8La8K:tg8Ka8EN:tghahNaEaENaaa8KNaga8JN:tgEaENMM:rg8K:va8KJbbbb9BEg8ENUdbasczfaEa8ENUdbascCfaha8ENUdbascwfa8Maya8NMMJbbnn:vUdba5a8KMh5aAcxfhAascKfhsarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;u1jjbHjjjjbbgCBd:WwamcoBd;8waEaq:ZNhEdna3mbcbhsaChAinaAasBdbaAclfhAaLascefgs9hmbkkaE:rhhcuh8PamcuaLcltalcFFFFd0Ecbyd;u1jjbHjjjjbbgIBd:0wamcrBd;8wcbaIa8AaCaLz:djjjb8AJFFuuhyJFFuuh8RJFFuuh8Sdnalci6gXmbJFFuuh8Sa8AhsaLhAJFFuuh8RJFFuuhyinascwfIdbgEayayaE9EEhyasclfIdbgEa8Ra8RaE9EEh8RasIdbgEa8Sa8SaE9EEh8SascKfhsaAcufgAmbkkahJbbbZNhgamaocetgscuaocu9kEcbyd;u1jjbHjjjjbbgABd:4waAcFeasz:ojjjbhCdnaXmbcbhAJFFuuhEa8Ahscuh8PinascwfIdbay:tghahNasIdba8S:tghahNasclfIdba8R:tghahNMM:rghaEa8PcuSahaE9DVgXEhEaAa8PaXEh8PascKfhsaLaAcefgA9hmbkkamczfcbcjwz:ojjjb8Aamcwf9cb83ibam9cb83ibagaxNhRJbbjZak:th8Ncbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YJbbbbh8ZJbbbbh80cbh81cbhPinJbbbbhEdna8UTmbJbbjZa8U:Z:vhEkJbbbbhhdna80a80Na8Ya8YNa8Za8ZNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8XaENh5a8WaENh8Fa8VaENhaa8PhQdndndndndna8UaPVTmbamydwgBTmea80ahNh8Ja8ZahNh8La8YahNh8Maeamydbcdtfh83cbh3JFFuuhEcvhXcuhQindnaza83a3cdtfydbcdtgsfydbgvTmbaOaHasfydbcdtfhAindndnaCaiaAydbgKcx2fgsclfydbgrcetf8Vebcs4aCasydbgLcetf8Vebcs4faCascwfydbglcetf8Vebcs4fgombcbhsxekcehsazaLcdtfydbgLceSmbcehsazarcdtfydbgrceSmbcehsazalcdtfydbglceSmbdnarcdSaLcdSfalcdSfcd6mbaocefhsxekaocdfhskdnasaX9kmba8AaKcK2fgLIdwa5:thhaLIdla8F:th8KaLIdbaa:th8EdndnakJbbbb9DTmba8E:lg8Ea8K:lg8Ka8Ea8K9EEg8Kah:lgha8Kah9EEag:vJbbjZMhhxekahahNa8Ea8ENa8Ka8KNMM:rag:va8NNJbbjZMJ9VO:d86JbbjZaLIdCa8JNaLIdxa8MNa8LaLIdzNMMakN:tghahJ9VO:d869DENhhkaKaQasaX6ahaE9DVgLEhQasaXaLEhXahaEaLEhEkaAclfhAavcufgvmbkka3cefg3aB9hmbkkaQcu9hmekama5Ud:ODama8FUd:KDamaaUd:GDamcuBd:qDamcFFF;7rBdjDaIcba8AaYamc:GDfakJbbbb9Damc:qDfamcjDfz:ejjjbamyd:qDhQdndnaxJbbbb9ETmba8UaD6mbaQcuSmeceh3amIdjDaR9EmixdkaQcu9hmekdna8UTmbdnamydlgza8Uci2fgsciGTmbadasfcba8Uazcu7fciGcefz:ojjjb8AkabaPcltfgzam8Pib83dbazcwfamcwf8Pib83dbaPcefhPkc3hzinazc98Smvamc:Cwfazfydbcbyd;y1jjbH:bjjjbbazc98fhzxbkkcbh3a8Uaq9pmbamydwaCaiaQcx2fgsydbcetf8Vebcs4aCascwfydbcetf8Vebcs4faCasclfydbcetf8Vebcs4ffaw9nmekcbhscbhAdna81TmbcbhAamczfhXinamczfaAcdtfaXydbgLBdbaXclfhXaAaYaLfRbbTfhAa81cufg81mbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDaAc;8eaAclfc:bd6Eh81inamcjDfasfcFFF;7rBdbasclfgscz9hmbka81cdthBdnalTmbaeaXcdtfhocbhrindnazaoarcdtfydbcdtgsfydbgvTmbaOaHasfydbcdtfhAcuhLcuhsinazaiaAydbgKcx2fgXclfydbcdtfydbazaXydbcdtfydbfazaXcwfydbcdtfydbfgXasaXas6gXEhsaKaLaXEhLaAclfhAavcufgvmbkaLcuSmba8AaLcK2fgAIdway:tgEaENaAIdba8S:tgEaENaAIdla8R:tgEaENMM:rhEcbhAindndnasamc:qDfaAfgvydbgX6mbasaX9hmeaEamcjDfaAfIdb9FTmekavasBdbamc:GDfaAfaLBdbamcjDfaAfaEUdbxdkaAclfgAcz9hmbkkarcefgral9hmbkkamczfaBfhLcbhscbhAindnamc:GDfasfydbgXcuSmbaLaAcdtfaXBdbaAcefhAkasclfgscz9hmbkaAa81fg81TmbJFFuuhhcuhKamczfhsa81hvcuhLina8AasydbgXcK2fgAIdway:tgEaENaAIdba8S:tgEaENaAIdla8R:tgEaENMM:rhEdndnazaiaXcx2fgAclfydbcdtfydbazaAydbcdtfydbfazaAcwfydbcdtfydbfgAaL6mbaAaL9hmeaEah9DTmekaEhhaAhLaXhKkasclfhsavcufgvmbkaKcuSmbaKhQkdnamaiaQcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YJbbbbh8ZJbbbbh80kcbhXinaOaHaraXcdtfydbcdtgAfydbcdtfgKhsazaAfgvydbgLhAdnaLTmbdninasydbaQSmeasclfhsaAcufgATmdxbkkasaKaLcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaQcK2fgsIdbhEasIdlhhasIdwh8KasIdxh8EasIdzh5asIdCh8FaYaQfce86bba80a8FMh80a8Za5Mh8Za8Ya8EMh8Ya8Xa8KMh8Xa8WahMh8Wa8VaEMh8Vamydxh8Uxbkkamc:WDf8KjjjjbaPk;Vvivuv99lu8Jjjjjbca9Rgv8Kjjjjbdndnalcw0mbaiydbhoaeabcitfgralcdtcufBdlaraoBdbdnalcd6mbaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkkalabfhrxekcbhDavczfcwfcbBdbav9cb83izavcwfcbBdbav9cb83ibJbbjZhqJbbjZhkinadaiaDcdtfydbcK2fhwcbhrinavczfarfgoawarfIdbgxaoIdbgm:tgPakNamMgmUdbavarfgoaPaxam:tNaoIdbMUdbarclfgrcx9hmbkJbbjZaqJbbjZMgq:vhkaDcefgDal9hmbkcbhoadcbcecdavIdlgxavIdwgm9GEgravIdbgPam9GEaraPax9GEgscdtgrfhzavczfarfIdbhxaihralhwinaiaocdtfgDydbhHaDarydbgOBdbaraHBdbarclfhraoazaOcK2fIdbax9Dfhoawcufgwmbkaeabcitfhrdndnaocv6mbaoalc98f6mekaraiydbBdbaralcdtcufBdlaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkalabfhrxekaraxUdbararydlc98GasVBdlabcefaeadaiaoz:djjjbhwararydlciGawabcu7fcdtVBdlawaeadaiaocdtfalao9Rz:djjjbhrkavcaf8Kjjjjbark:;idiud99dndnabaecitfgwydlgDciGgqciSmbinabcbaDcd4gDalaqcdtfIdbawIdb:tgkJbbbb9FEgwaecefgefadaialavaoarz:ejjjbak:larIdb9FTmdabawaD7aefgecitfgwydlgDciGgqci9hmbkkabaecitfgeclfhbdnavmbcuhwindnaiaeydbgDfRbbmbadaDcK2fgqIdwalIdw:tgkakNaqIdbalIdb:tgkakNaqIdlalIdl:tgkakNMM:rgkarIdb9DTmbarakUdbaoaDBdbkaecwfheawcefgwabydbcd46mbxdkkcuhwindnaiaeydbgDfRbbmbadaDcK2fgqIdbalIdb:t:lgkaqIdlalIdl:t:lgxakax9EEgkaqIdwalIdw:t:lgxakax9EEgkarIdb9DTmbarakUdbaoaDBdbkaecwfheawcefgwabydbcd46mbkkk;llevudnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0abydxaq9pVakVgDce9hmbavawcltfgxab8Pdb83dbaxcwfabcwfgx8Pdb83dbdnaxydbgqTmbaoabydbcdtfhxaqhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkdnabydxglci2gsabydlgxfgkciGTmbarakfcbalaxcu7fciGcefz:ojjjb8Aabydxci2hsabydlhxabydwhqkab9cb83dwababydbaqfBdbabascifc98GaxfBdlaP8Vebhscbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk8LbabaeadaialavaoarawaDaDaqJbbbbz:cjjjbk;Nkovud99euv99eul998Jjjjjbc:W;ae9Rgo8KjjjjbdndnadTmbavcd4hrcbhwcbhDindnaiaeclfydbar2cdtfgvIdbaiaeydbar2cdtfgqIdbgk:tgxaiaecwfydbar2cdtfgmIdlaqIdlgP:tgsNamIdbak:tgzavIdlaP:tgPN:tgkakNaPamIdwaqIdwgH:tgONasavIdwaH:tgHN:tgPaPNaHazNaOaxN:tgxaxNMM:rgsJbbbb9Bmbaoc:W:qefawcx2fgAakas:vUdwaAaxas:vUdlaAaPas:vUdbaoc8Wfawc8K2fgAaq8Pdb83dbaAav8Pdb83dxaAam8Pdb83dKaAcwfaqcwfydbBdbaAcCfavcwfydbBdbaAcafamcwfydbBdbawcefhwkaecxfheaDcifgDad6mbkab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbawTmeaocbBd8Sao9cb83iKao9cb83izaoczfaoc8Wfawci2cxaoc8Sfcbcrz1jjjbaoIdKhCaoIdChXaoIdzhQao9cb83iwao9cb83ibaoaoc:W:qefawcxaoc8Sfcbciz1jjjbJbbjZhkaoIdwgPJbbbbJbbjZaPaPNaoIdbgPaPNaoIdlgsasNMM:rgx:vaxJbbbb9BEgzNhxasazNhsaPazNhzaoc:W:qefheawhvinaecwfIdbaxNaeIdbazNasaeclfIdbNMMgPakaPak9DEhkaecxfheavcufgvmbkabaCUdwabaXUdlabaQUdbabaoId3UdxdndnakJ;n;m;m899FmbJbbbbhPaoc:W:qefheaoc8WfhvinaCavcwfIdb:taecwfIdbgHNaQavIdb:taeIdbgONaXavclfIdb:taeclfIdbgLNMMaxaHNazaONasaLNMM:vgHaPaHaP9EEhPavc8KfhvaecxfheawcufgwmbkabaxUd8KabasUdaabazUd3abaCaxaPN:tUdKabaXasaPN:tUdCabaQazaPN:tUdzabJbbjZakakN:t:rgkUdydndnaxJbbj:;axJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;axJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohexekcjjjj94hekabae86b8UdndnasJbbj:;asJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;asJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabav86bRdndnazJbbj:;azJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;azJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohqxekcjjjj94hqkabaq86b8SdndnaecKtcK91:YJbb;:9c:vax:t:lavcKtcK91:YJbb;:9c:vas:t:laqcKtcK91:YJbb;:9c:vaz:t:lakMMMJbb;:9cNJbbjZMgk:lJbbb9p9DTmbak:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbkaoc:W;aef8Kjjjjbk;Iwwvul99iud99eue99eul998Jjjjjbcje9Rgr8Kjjjjbavcd4hwaicd4hDdndnaoTmbarc;abfcbaocdtgvz:ojjjb8Aarc;Gbfcbavz:ojjjb8AarhvarcafhiaohqinavcFFF97BdbaicFFF;7rBdbaiclfhiavclfhvaqcufgqmbkdnadTmbcbhkinaeakaD2cdtfgvIdwhxavIdlhmavIdbhPalakaw2cdtfIdbhsarc;abfhzarhiarc;GbfhHarcafhqcj1jjbhvaohOinasavcwfIdbaxNavIdbaPNavclfIdbamNMMgAMhCakhXdnaAas:tgAaqIdbgQ9DgLmbaHydbhXkaHaXBdbakhXdnaCaiIdbgK9EmbazydbhXaKhCkazaXBdbaiaCUdbaqaAaQaLEUdbavcxfhvaqclfhqaHclfhHaiclfhiazclfhzaOcufgOmbkakcefgkad9hmbkkadThkJbbbbhCcbhXarc;abfhvarc;Gbfhicbhqinalavydbgzaw2cdtfIdbalaiydbgHaw2cdtfIdbaeazaD2cdtfgzIdwaeaHaD2cdtfgHIdw:tgsasNazIdbaHIdb:tgsasNazIdlaHIdl:tgsasNMM:rMMgsaCasaC9EgzEhCaqaXazEhXaiclfhiavclfhvaoaqcefgq9hmbkaCJbbbZNhKxekadThkcbhXJbbbbhKkJbbbbhCdnaearc;abfaXcdtgifydbgqaD2cdtfgvIdwaearc;GbfaifydbgzaD2cdtfgiIdwgm:tgsasNavIdbaiIdbgY:tgAaANavIdlaiIdlgP:tgQaQNMM:rgxJbbbb9ETmbaxalaqaw2cdtfIdbMalazaw2cdtfIdb:taxaxM:vhCkasaCNamMhmaQaCNaPMhPaAaCNaYMhYdnakmbaDcdthvawcdthiindnalIdbg8AaecwfIdbam:tgCaCNaeIdbaY:tgsasNaeclfIdbaP:tgAaANMM:rgQMgEaK9ETmbJbbbbhxdnaQJbbbb9ETmbaEaK:taQaQM:vhxkaxaCNamMhmaxaANaPMhPaxasNaYMhYa8AaKaQMMJbbbZNhKkaeavfhealaifhladcufgdmbkkabaKUdxabamUdwabaPUdlabaYUdbarcjef8Kjjjjbkjeeiu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwdnaiTmbawceawce0EhDarhiinaiaeadRbbcdtfydbBdbadcefhdaiclfhiaDcufgDmbkkabarawaladaoz:hjjjbarcj8Wf8Kjjjjbk:Reeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrz1jjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk:3lequ8JjjjjbcjP9Rgl8Kjjjjbcbhvalcjxfcbaiz:ojjjb8AdndnadTmbcjehoaehrincuhwarhDcuhqavhkdninawakaoalcjxfaDcefRbbfRbb9RcFeGci6aoalcjxfaDRbbfRbb9RcFeGci6faoalcjxfaDcdfRbbfRbb9RcFeGci6fgxaq9mgmEhwdnammbaxce0mdkaxaqaxaq9kEhqaDcifhDadakcefgk9hmbkkaeawci2fgDcdfRbbhqaDcefRbbhxaDRbbhkaeavci2fgDcifaDawav9Rci2z:rjjjb8Aakalcjxffaocefgo86bbaxalcjxffao86bbaDcdfaq86bbaDcefax86bbaDak86bbaqalcjxffao86bbarcifhravcefgvad9hmbkalcFeaicetz:ojjjbhoadci2gDceaDce0EhqcbhxindnaoaeRbbgkcetfgw8UebgDcu9kmbawax87ebaocjlfaxcdtfabakcdtfydbBdbaxhDaxcefhxkaeaD86bbaecefheaqcufgqmbkaxcdthDxekcbhDkabalcjlfaDz:njjjb8AalcjPf8Kjjjjbk9teiucbcbyd;C1jjbgeabcifc98GfgbBd;C1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;C1jjbgeabcrfc94GfgbBd;C1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;C1jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;C1jjbfgdBd;C1jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk:;Deludndndnadch9pmbabaeSmdaeabadfgi9Rcbadcet9R0mekabaead;8qbbxekaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocd4cefciGgiTmbaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglcd4cefcrGgdTmbavadcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaiaeydzBdzaiaeydCBdCaiaeydKBdKaiaeyd3Bd3aecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaiaeRbe86beaiaeRbd86bdaiaeRbi86biaiaeRbl86blaiaeRbv86bvaiaeRbo86boaiaeRbr86braicwfhiaecwfhealc94fglmbkkabkk9Tdbcjwk9ubbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;uwkxebbbdbbb9GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function i(m){for(var d=new Uint8Array(m.length),c=0;c<m.length;++c){var g=m.charCodeAt(c);d[c]=g>96?g-97:g>64?g-39:g+4}for(var y=0,c=0;c<m.length;++c)d[y++]=d[c]<60?e[d[c]]:(d[c]-60)*64+d[++c];return d.buffer.slice(0,y)}function r(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var o=48,h=16;function l(m,d){var c=m.meshlets[d*4+0],g=m.meshlets[d*4+1],y=m.meshlets[d*4+2],x=m.meshlets[d*4+3];return{vertices:m.vertices.subarray(c,c+y),triangles:m.triangles.subarray(g,g+x*3)}}function u(m,d,c,g,y,x,M){var E=t.exports.sbrk,T=t.exports.meshopt_buildMeshletsBound(m.length,y,x),C=E(T*h),S=E(T*y*4),_=E(T*x*3),I=E(m.byteLength),U=E(d.byteLength),D=new Uint8Array(t.exports.memory.buffer);D.set(s(m),I),D.set(s(d),U);var L=t.exports.meshopt_buildMeshlets(C,S,_,I,m.length,U,c,g,y,x,M);D=new Uint8Array(t.exports.memory.buffer);for(var W=D.subarray(C,C+L*h),j=new Uint32Array(W.buffer,W.byteOffset,W.byteLength/4).slice(),J=0;J<L;++J){var B=j[J*4+0],te=j[J*4+1],c=j[J*4+2],ie=j[J*4+3];t.exports.meshopt_optimizeMeshlet(S+B*4,_+te,ie,c)}var fe=j[(L-1)*4+0],Z=j[(L-1)*4+1],z=j[(L-1)*4+2],q=j[(L-1)*4+3],Y=fe+z,O=Z+(q*3+3&-4),G={meshlets:j,vertices:new Uint32Array(D.buffer,S,Y).slice(),triangles:new Uint8Array(D.buffer,_,O*3).slice(),meshletCount:L};return E(C-E(0)),G}function f(m){var d=new Float32Array(t.exports.memory.buffer,m,o/4);return{centerX:d[0],centerY:d[1],centerZ:d[2],radius:d[3],coneApexX:d[4],coneApexY:d[5],coneApexZ:d[6],coneAxisX:d[7],coneAxisY:d[8],coneAxisZ:d[9],coneCutoff:d[10]}}function b(m,d,c,g){var y=t.exports.sbrk,x=[],M=y(d.byteLength),E=y(m.vertices.byteLength),T=y(m.triangles.byteLength),C=y(o),S=new Uint8Array(t.exports.memory.buffer);S.set(s(d),M),S.set(s(m.vertices),E),S.set(s(m.triangles),T);for(var _=0;_<m.meshletCount;++_){var I=m.meshlets[_*4+0],U=m.meshlets[_*4+0+1],D=m.meshlets[_*4+0+3];t.exports.meshopt_computeMeshletBounds(C,E+I*4,T+U,D,M,c,g),x.push(f(C))}return y(M-y(0)),x}function p(m,d,c,g){var y=t.exports.sbrk,x=y(o),M=y(m.byteLength),E=y(d.byteLength),T=new Uint8Array(t.exports.memory.buffer);T.set(s(m),M),T.set(s(d),E),t.exports.meshopt_computeClusterBounds(x,M,m.length,E,c,g);var C=f(x);return y(x-y(0)),C}function v(m,d,c,g,y){var x=t.exports.sbrk,M=x(o),E=x(m.byteLength),T=g?x(g.byteLength):0,C=new Uint8Array(t.exports.memory.buffer);C.set(s(m),E),g&&C.set(s(g),T),t.exports.meshopt_computeSphereBounds(M,E,d,c,T,g?y:0);var S=f(M);return x(M-x(0)),S}return{ready:n,supported:!0,buildMeshlets:function(m,d,c,g,y,x){r(m.length%3==0),r(d instanceof Float32Array),r(d.length%c==0),r(c>=3),r(g<=256||g>0),r(y<=512),r(y%4==0),x=x||0;var M=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return u(M,d,d.length/c,c*4,g,y,x)},extractMeshlet:function(m,d){return r(d>=0&&d<m.meshletCount),l(m,d)},computeClusterBounds:function(m,d,c){r(m.length%3==0),r(m.length/3<=512),r(d instanceof Float32Array),r(d.length%c==0),r(c>=3);var g=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(g,d,d.length/c,c*4)},computeMeshletBounds:function(m,d,c){return r(m.meshletCount!=0),r(d instanceof Float32Array),r(d.length%c==0),r(c>=3),b(m,d,d.length/c,c*4)},computeSphereBounds:function(m,d,c,g){return r(m instanceof Float32Array),r(m.length%d==0),r(d>=3),r(!c||c instanceof Float32Array),r(!c||c.length%g==0),r(!c||g>=1),r(!c||m.length/d==c.length/g),g=g||0,v(m,m.length/d,d*4,c,g*4)}}})();function Ah(a){if(a instanceof Uint8Array)return a;let e=atob(a),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Th({count:a,v:e,t,indices:n,name:i,light:r=!1}){let s=typeof e=="string"?20:16,o=new Uint8Array(a*s),h=new Uint32Array(n);js.decodeVertexBuffer(o,a,s,Ah(e)),js.decodeIndexBuffer(new Uint8Array(h.buffer),n,4,Ah(t));let l=new DataView(o.buffer),u=new Float32Array(3*a),f=new Float32Array(3*a),b=new Float32Array(2*a),p=new Float32Array(3*a),v=new Float32Array(3*a);for(let g=0;g<a;g++){let y=g*s;for(let C=0;C<3;C++)u[3*g+C]=l.getInt16(y+C*2,!0)*(r?8:1)/1500+(C===2?21:0),f[3*g+C]=l.getInt8(y+6+C)*(r?2:1)/127;let x=r?4:1,M=o[y+9]*x/255,E=o[y+10]*x/160,T=o[y+11]*x/255;p[3*g]=M*E*(.99+T*.39),p[3*g+1]=M*E*(1-T*.69),p[3*g+2]=M*E*(.99-T*.82),v.fill(Math.pow(M,1.42)*(.953+.047*E),3*g,3*g+3),b[g*2]=l.getUint16(y+12,!0)*(r?8:1)/65535,b[g*2+1]=l.getInt16(y+14,!0)*(r?4:1)/36e3}let m=new _t;m.setIndex(new pt(h,1)),m.setAttribute("position",new pt(u,3)),m.setAttribute("normal",new pt(f,3)),m.setAttribute("uv",new pt(b,2));let d=new ut(m);d.castShadow=d.receiveShadow=!0,d.name=i;let c=[p,v].map(g=>new pt(g,3));return{mesh:d,colors:c}}function Am(a,e){let t=new ln;t.background=new je(.12,.124,.13);function n(l,u,f,b,p,v,m){let d=new ut(new zn(b,p),new ra({color:new je(m).multiplyScalar(v),side:Gt}));d.position.set(l,u,f),d.lookAt(0,0,0),t.add(d)}n(-4,3.6,2,2.9,6,5,16773855),n(4,1.1,2.2,1.6,6,4,15660799),n(1,3,-3,6,3,6.7,16773852),n(-2,-3,-4,3,3,2.2,16308396),n(.6,-.9,5,4,3,.78,15657181);let i=new $a(a);e.environment=i.fromScene(t,.035,.1,24).texture,i.dispose(),t.children.forEach(l=>{l.geometry.dispose(),l.material.dispose()}),e.environmentIntensity=.66;let r=new Rt,s=(l,u,f,b,p)=>{let v=new ca(l,u);return v.position.set(f,b,p),r.add(v,v.target),v},o=s(16773596,2.68,-31,62,39);o.castShadow=!0,Object.assign(o.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:12,far:139}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(2048),o.shadow.normalBias=.038,o.shadow.bias=-12e-5,o.shadow.radius=3.2,s(14806783,.57,45,21,30),s(16772045,2.6,29,44,-42),s(12966894,.87,-44,2,-34),r.position.y=20.8,e.add(r,new Ri(16775149,12564133,.39));let h=new ut(new zn(70,54),new Mt({vertexShader:"varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float strength;void main(){ vec2 a=v*vec2(.060,.076); float w= .62*exp(-dot(a,a))+.59*exp(-dot(v,v)*.05);gl_FragColor=vec4(0.,0.,0.,min(.97,w)*strength); }",transparent:!0,uniforms:{strength:{value:1}},depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=-.075,e.add(h),(l,u)=>{r.rotation.y=l,r.rotation.order="YXZ",r.rotation.x=-u*.68,e.environmentRotation.y=l,h.material.uniforms.strength.value=qt.smoothstep(u,.008,.124)*(1-qt.smoothstep(u,.45,.92)),h.visible=h.material.uniforms.strength.value>.005}}async function Ih(a,e){let t=new ei({canvas:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Qr,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=ki;let n=new ln,i=Am(t,n),r=new Ti,[s,o,h]=await Promise.all([r.loadAsync(e.rgb),r.loadAsync(e.normal),r.loadAsync(e.rough),js.ready]);s.colorSpace=Et;for(let d of[s,o,h])d.wrapS=d.wrapT=na,d.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let l=new Va({vertexColors:!0,map:s,roughness:1,roughnessMap:h,normalMap:o,normalScale:new Ve(.97,.97),metalness:.28}),u=new Va({vertexColors:!0,color:13145432,roughness:.575,roughnessMap:h,normalMap:o,normalScale:new Ve(.124,.124),metalness:.87}),f=e.surfaces.map(Th),b=0,p=new Rt;p.rotation.x=-Math.PI/2;for(let{mesh:d}of f)p.add(d);n.add(p);function v(d){b=d;let c=+(d===2);for(let{mesh:g,colors:y}of f)g.visible=c?g.name.startsWith("fresh"):g.name.startsWith("fresh")?!1:g.name.startsWith("lost")?d===0:!g.name.startsWith("whole")||d!==0,g.geometry.setAttribute("color",y[c]),g.material=c?u:l}async function m(d,c){let g=d==="cast",y=c.surfaces.map(Th),x=await Promise.all(Object.entries({map:c.rgb,normalMap:c.normal,roughnessMap:c.rough}).filter(([,M])=>M).map(async([M,E])=>{let T=await r.loadAsync(E);return M==="map"&&(T.colorSpace=Et),T.wrapS=T.wrapT=na,T.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),[M,T]}));for(let[M,E]of x){let T=l[M];l[M]=E,M!=="map"&&(u[M]=E),T.dispose()}f=f.filter(({mesh:M})=>M.name.startsWith("fresh")!==g?!0:(p.remove(M),M.geometry.dispose(),!1)),f.push(...y);for(let{mesh:M}of y)p.add(M);v(b),a.dataset[d]="high"}return v(0),{renderer:t,scene:n,bell:p,lights:i,mode:v,upgrade:m}}var Xt=a=>document.querySelector(a),mc=a=>Array.from(document.querySelectorAll(a));function Tm(){let a=Xt("#fullscreen"),e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen,i=()=>document.fullscreenElement||document.webkitFullscreenElement;if(!t||!n||(document.fullscreenEnabled??document.webkitFullscreenEnabled)===!1){a.hidden=!0;return}function r(){let s=!!i();a.title=s?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F",a.setAttribute("aria-label",a.title),a.querySelector("use").setAttribute("href",s?"#shrink":"#expand")}a.addEventListener("click",async()=>{try{i()?await n.call(document):await t.call(e)}catch{a.hidden=!i()}r()}),document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),r()}function Im(a){let e=Xt("#archive"),t=Xt("#photo"),n=Xt(".photo-frame"),i=n.querySelector("img"),r=mc(".references button"),s=Xt(".photo-nav span"),o=0;Xt("#details").addEventListener("click",()=>{a();for(let l of r){let u=l.querySelector("img");u.hasAttribute("src")||(u.src=u.dataset.src)}e.showModal(),e.scrollTop=0});for(let l of[e,t])l.querySelector(".dismiss").addEventListener("click",()=>l.close()),l.addEventListener("click",u=>{if(u.target!==l)return;let f=l.getBoundingClientRect();(u.clientX<f.left||u.clientX>f.right)&&l.close()});function h(l){o=(l+r.length)%r.length;let u=r[o],f=u.querySelector("img");n.classList.remove("enlarged"),i.src=f.src,i.alt=f.alt,i.title="\u70B9\u51FB\u67E5\u770B\u539F\u56FE\u7EC6\u8282",s.textContent=u.querySelector("span").textContent.trim()+"\u3000"+(o+1)+" / "+r.length,t.open||t.showModal(),n.scrollTo(0,0)}r.forEach((l,u)=>l.addEventListener("click",()=>h(u))),mc(".photo-nav button").forEach((l,u)=>{l.addEventListener("click",()=>h(o+(u?1:-1)))}),t.addEventListener("keydown",l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),h(o+(l.key==="ArrowLeft"?-1:1)))}),i.addEventListener("click",l=>{if(!i.naturalWidth)return;if(n.classList.contains("enlarged")){n.classList.remove("enlarged"),i.title="\u70B9\u51FB\u67E5\u770B\u539F\u56FE\u7EC6\u8282",n.scrollTo(0,0);return}let u=i.getBoundingClientRect(),f=Math.min(u.width/i.naturalWidth,u.height/i.naturalHeight),b=(l.clientX-u.left-u.width/2)/f+i.naturalWidth/2,p=(l.clientY-u.top-u.height/2)/f+i.naturalHeight/2;n.classList.add("enlarged"),i.title="\u70B9\u51FB\u67E5\u770B\u5168\u56FE",n.scrollTo(b-n.clientWidth/2,p-n.clientHeight/2)})}function Rh(a){let e=mc(".modes button"),t=Xt("#spin"),n=()=>t.getAttribute("aria-pressed")==="true";function i(l){t.setAttribute("aria-pressed",String(l)),t.setAttribute("aria-label",l?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C"),t.querySelector(".spin-state").setAttribute("href",l?"#pause":"#play")}function r(l){l!==n()&&(a.spin(l),i(l))}function s(l){e[l].getAttribute("aria-pressed")!=="true"&&(a.mode(l),e.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===l))))}function o(){r(!1),a.reset()}e.forEach((l,u)=>l.addEventListener("click",()=>s(u))),Xt("#zoom-in").addEventListener("click",()=>a.zoom(1.25)),Xt("#zoom-out").addEventListener("click",()=>a.zoom(1/1.25)),Xt("#home").addEventListener("click",o),t.addEventListener("click",()=>r(!n())),Im(()=>r(!1)),Tm(),document.addEventListener("keydown",l=>{if(document.body.dataset.page&&document.body.dataset.page!=="detail"||l.defaultPrevented||l.ctrlKey||l.metaKey||l.altKey||Xt("dialog[open]")||l.target.closest?.("input, select, textarea, [contenteditable]"))return;let u=l.key;if(u==="+"||u==="=")a.zoom(1.25);else if(u==="-")a.zoom(1/1.25);else if(u==="0")o();else if(/^[123]$/.test(u))s(Number(u)-1);else if(u===" "&&!l.target.closest?.("button,a"))l.repeat||r(!n());else return;l.preventDefault()});function h(){let l=.46+Math.min(.57,1.25*innerWidth/innerHeight)/2;document.documentElement.style.setProperty("--floor-y",100*l-2+"%")}return h(),window.addEventListener("resize",h),{select:s,stopSpin(){i(!1)},ready(){Xt("#loading").hidden=!0,document.body.classList.remove("waiting")}}}var Kt=Uint8Array,ni=Uint16Array,Rm=Int32Array,Ch=new Kt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kh=new Kt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cm=new Kt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ph=function(a,e){for(var t=new ni(31),n=0;n<31;++n)t[n]=e+=1<<a[n-1];for(var i=new Rm(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Uh=Ph(Ch,2),Dh=Uh.b,km=Uh.r;Dh[28]=258,km[258]=28;var Fh=Ph(kh,0),Pm=Fh.b,N8=Fh.r,xc=new ni(32768);for(Ze=0;Ze<32768;++Ze)An=(Ze&43690)>>1|(Ze&21845)<<1,An=(An&52428)>>2|(An&13107)<<2,An=(An&61680)>>4|(An&3855)<<4,xc[Ze]=((An&65280)>>8|(An&255)<<8)>>1;var An,Ze,Bi=(function(a,e,t){for(var n=a.length,i=0,r=new ni(e);i<n;++i)a[i]&&++r[a[i]-1];var s=new ni(e);for(i=1;i<e;++i)s[i]=s[i-1]+r[i-1]<<1;var o;if(t){o=new ni(1<<e);var h=15-e;for(i=0;i<n;++i)if(a[i])for(var l=i<<4|a[i],u=e-a[i],f=s[a[i]-1]++<<u,b=f|(1<<u)-1;f<=b;++f)o[xc[f]>>h]=l}else for(o=new ni(n),i=0;i<n;++i)a[i]&&(o[i]=xc[s[a[i]-1]++]>>15-a[i]);return o}),zi=new Kt(288);for(Ze=0;Ze<144;++Ze)zi[Ze]=8;var Ze;for(Ze=144;Ze<256;++Ze)zi[Ze]=9;var Ze;for(Ze=256;Ze<280;++Ze)zi[Ze]=7;var Ze;for(Ze=280;Ze<288;++Ze)zi[Ze]=8;var Ze,Nh=new Kt(32);for(Ze=0;Ze<32;++Ze)Nh[Ze]=5;var Ze;var Um=Bi(zi,9,1);var Dm=Bi(Nh,5,1),gc=function(a){for(var e=a[0],t=1;t<a.length;++t)a[t]>e&&(e=a[t]);return e},nn=function(a,e,t){var n=e/8|0;return(a[n]|a[n+1]<<8)>>(e&7)&t},vc=function(a,e){var t=e/8|0;return(a[t]|a[t+1]<<8|a[t+2]<<16)>>(e&7)},Fm=function(a){return(a+7)/8|0},Nm=function(a,e,t){return(e==null||e<0)&&(e=0),(t==null||t>a.length)&&(t=a.length),new Kt(a.subarray(e,t))};var Lm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Tn=function(a,e,t){var n=new Error(e||Lm[a]);if(n.code=a,Error.captureStackTrace&&Error.captureStackTrace(n,Tn),!t)throw n;return n},Om=function(a,e,t,n){var i=a.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new Kt(0);var s=!t,o=s||e.i!=2,h=e.i;s&&(t=new Kt(i*3));var l=function(ge){var qe=t.length;if(ge>qe){var k=new Kt(Math.max(qe*2,ge));k.set(t),t=k}},u=e.f||0,f=e.p||0,b=e.b||0,p=e.l,v=e.d,m=e.m,d=e.n,c=i*8;do{if(!p){u=nn(a,f,1);var g=nn(a,f+1,3);if(f+=3,g)if(g==1)p=Um,v=Dm,m=9,d=5;else if(g==2){var E=nn(a,f,31)+257,T=nn(a,f+10,15)+4,C=E+nn(a,f+5,31)+1;f+=14;for(var S=new Kt(C),_=new Kt(19),I=0;I<T;++I)_[Cm[I]]=nn(a,f+I*3,7);f+=T*3;for(var U=gc(_),D=(1<<U)-1,L=Bi(_,U,1),I=0;I<C;){var W=L[nn(a,f,D)];f+=W&15;var y=W>>4;if(y<16)S[I++]=y;else{var j=0,J=0;for(y==16?(J=3+nn(a,f,3),f+=2,j=S[I-1]):y==17?(J=3+nn(a,f,7),f+=3):y==18&&(J=11+nn(a,f,127),f+=7);J--;)S[I++]=j}}var B=S.subarray(0,E),te=S.subarray(E);m=gc(B),d=gc(te),p=Bi(B,m,1),v=Bi(te,d,1)}else Tn(1);else{var y=Fm(f)+4,x=a[y-4]|a[y-3]<<8,M=y+x;if(M>i){h&&Tn(0);break}o&&l(b+x),t.set(a.subarray(y,M),b),e.b=b+=x,e.p=f=M*8,e.f=u;continue}if(f>c){h&&Tn(0);break}}o&&l(b+131072);for(var ie=(1<<m)-1,fe=(1<<d)-1,Z=f;;Z=f){var j=p[vc(a,f)&ie],z=j>>4;if(f+=j&15,f>c){h&&Tn(0);break}if(j||Tn(2),z<256)t[b++]=z;else if(z==256){Z=f,p=null;break}else{var q=z-254;if(z>264){var I=z-257,Y=Ch[I];q=nn(a,f,(1<<Y)-1)+Dh[I],f+=Y}var O=v[vc(a,f)&fe],G=O>>4;O||Tn(3),f+=O&15;var te=Pm[G];if(G>3){var Y=kh[G];te+=vc(a,f)&(1<<Y)-1,f+=Y}if(f>c){h&&Tn(0);break}o&&l(b+131072);var ne=b+q;if(b<te){var ue=r-te,he=Math.min(te,ne);for(ue+b<0&&Tn(3);b<he;++b)t[b]=n[ue+b]}for(;b<ne;++b)t[b]=t[b-te]}}e.l=p,e.p=Z,e.b=b,e.f=u,p&&(u=1,e.m=m,e.d=v,e.n=d)}while(!u);return b!=t.length&&s?Nm(t,0,b):t.subarray(0,b)};var Bm=new Kt(0);function Lh(a,e){return Om(a,{i:2},e&&e.out,e&&e.dictionary)}var zm=typeof TextDecoder<"u"&&new TextDecoder,jm=0;try{zm.decode(Bm,{stream:!0}),jm=1}catch{}var Oh=a=>{let e=document.getElementById(a),t=e.querySelector("progress"),n=e.querySelector("[role=status]"),i=e.querySelector(".percent"),r=e.querySelector("button");return{panel:e,show(s){e.hidden=!1,n.textContent=s,i.textContent="",t.removeAttribute("value"),r.hidden=!0},bytes(s,o){t.value=Math.floor(100*s/o),i.textContent=t.value+"%"},fail(s,o){e.hidden=!1,n.textContent=s,i.textContent="",r.hidden=!1,r.onclick=o}}},Hs=Oh("loading"),ji=Oh("detail-loading");async function Hm(a,e,t){let n,i=()=>{clearTimeout(n),n=setTimeout(()=>e.abort(),3e4)};i();try{let r=await fetch(a.url,{signal:e.signal});if(!r.ok)throw Error("HTTP "+r.status+" "+a.url);if(!r.body?.getReader){let l=new Uint8Array(await r.arrayBuffer());if(l.length!==a.size)throw Error("Unexpected asset size");return t(l.length),l}let s=new Uint8Array(a.size),o=r.body.getReader(),h=0;for(;;){let{value:l,done:u}=await o.read();if(u)break;i(),s.set(l,h),h+=l.length,t(l.length)}if(h!==a.size)throw Error("Incomplete "+a.url);return s}finally{clearTimeout(n)}}function Vm(a,e){let t=Lh(e),n=0;function i(s){let o=n;return n+=s,t.subarray(o,n)}let r=a.parts.map(s=>({...s,light:a.light,v:i(s.vertices),t:i(s.faces)}));if(n!==t.length)throw Error("Mesh data does not match manifest");return r}var Gm=()=>new Promise(a=>requestAnimationFrame(()=>requestAnimationFrame(a)));async function Bh(a,e,t,n){let i=Object.entries(a),r=new AbortController,s=[],o=i.reduce((l,[,u])=>l+u.size,0),h=0;e.show(t),e.bytes(0,o);try{let l=await Promise.all(i.map(([,f])=>Hm(f,r,b=>e.bytes(h+=b,o))));await Gm(),e.show("\u6B63\u5728\u6E32\u67D3");let u={};return i.forEach(([f,b],p)=>{if(f==="mesh")u.surfaces=Vm(b,l[p]);else{let v=b.url.includes(".avif")?"image/avif":"image/jpeg",m=URL.createObjectURL(new Blob([l[p]],{type:v}));u[f]=m,s.push(m)}}),await n(u)}finally{r.abort(),s.forEach(l=>URL.revokeObjectURL(l))}}async function zh(a,e){if(!a.online)return Hs.show("\u6B63\u5728\u6E32\u67D3"),e(a);let t=a.online,n=new Image;n.src=t.avif;try{await n.decode()}catch{t.first.rgb=t.legacy.small,t.rgb=t.legacy.rgb,t.rough=t.legacy.rough}return Bh(t.first,Hs,"\u6B63\u5728\u8F7D\u5165\u9752\u94DC\u94D9",e)}function jh(a,e,t){if(!a)return()=>{};let n=new Set,i=new Set,r=null,s=!1,o;async function h(){if(s)return;if(!r||n.has(r)){ji.panel.hidden=!0;return}let l=r;if(i.has(l)){ji.fail("\u9AD8\u6E05\u8D44\u6E90\u8F7D\u5165\u5931\u8D25",()=>{i.delete(l),h()});return}s=!0;let u={mesh:a[l]};l==="aged"&&(u.rgb=a.rgb),n.size||Object.assign(u,{normal:a.normal,rough:a.rough});try{await Bh(u,ji,"\u52A0\u8F7D\u9AD8\u6E05\u7EC6\u8282",f=>e.upgrade(l,f)),n.add(l),t()}catch(f){i.add(l),console.warn("Preview retained",f.message)}finally{s=!1,ji.panel.hidden=!0,h()}}return(l,u)=>{let f=u>=1.15?l===2?"cast":"aged":null;r!==f&&(r=f,clearTimeout(o),s||(ji.panel.hidden=!0),o=setTimeout(h,220))}}var Ot=document.querySelector("#view"),{clamp:ai,lerp:yc}=qt;function Hh(a,e){let{renderer:t,scene:n,bell:i,mode:r,lights:s}=a,o=jh(e.online,a,W),h=0,l=!1,u=!1;for(let q of Object.keys(e))delete e[q];let f=new xt(16.7,1,36,375),b=new V(0,20.85,0),p=new Ci,v=new Ve,m=198,d={yaw:-.057,pitch:.207,magnification:1,x:0,y:20.85,z:0},c={...d},g={...d},y=matchMedia("(prefers-reduced-motion: reduce)").matches,x,M,E,T,C=!1,S=0,_=0,I=Rh({mode(q){h=q,r(q),W()},zoom:ie,reset:D,spin(q){C=q,W()}});function U(){C&&(C=!1,I.stopSpin())}function D(){U(),g.yaw=d.yaw+Math.round((c.yaw-d.yaw)/(2*Math.PI))*2*Math.PI,Object.assign(g,{...d,yaw:g.yaw}),W()}function L(){if(!u)return;x=Ot.clientWidth,M=Ot.clientHeight;let q=x/M<=1.1;T=q?.46:.44,E=(q?Math.min(.57,1.25*x/M):.72)*(2*m*Math.tan(f.fov*Math.PI/360))/41.72,f.aspect=x/M,t.setPixelRatio(Math.min(2.5,devicePixelRatio,Math.sqrt(65e5/(x*M)))),t.setSize(x,M,!1),W()}function W(){_||(_=requestAnimationFrame(j))}function j(q){if(_=0,!u)return;let Y=ai((q-S)*.001,1/240,.052);S=q,C&&(g.yaw+=Y*.31,c.yaw=g.yaw);let O=C,G=y?1:1-Math.exp(-Y*(J.size?42:16));for(let ne in c)c[ne]=yc(c[ne],g[ne],G),Math.abs(c[ne]-g[ne])>7e-5?O=!0:c[ne]=g[ne];b.set(c.x,c.y,c.z),f.zoom=E*c.magnification,f.position.setFromSphericalCoords(m,Math.PI/2-c.pitch,c.yaw).add(b),f.lookAt(b),f.updateProjectionMatrix(),f.projectionMatrix.elements[9]=2*T-1,f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),s(c.yaw,c.pitch),document.body.classList.toggle("inspecting",c.magnification>1.14||Math.abs(c.x)>4||Math.abs(c.y-20.85)>4),t.render(n,f),l||(l=!0,I.ready()),o(h,g.magnification),O&&W()}let J=new Map,B=null;function te(q,Y){return v.set(2*q/x-1,1-2*Y/M),p.setFromCamera(v,f),p.intersectObjects(i.children.filter(O=>O.visible),!1)[0]?.point}function ie(q,Y,O){let G=ai(g.magnification*q,.52,10);if(G>g.magnification&&Y!==void 0&&G>1){let ne=te(Y,O),ue=1-g.magnification/G;if(ne)for(let he of["x","y","z"])g[he]=yc(g[he],ne[he],ue)}else if(G<g.magnification){let ne=1-ai((G-1)/Math.max(.01,g.magnification-1),0,1);for(let ue of["x","y","z"])g[ue]=yc(g[ue],d[ue],ne)}g.magnification=G,W()}function fe(q,Y){U();let O=te(q,Y);if(!O||c.magnification>=5.5)return D();Object.assign(g,{x:O.x,y:O.y,z:O.z,magnification:Math.max(3.25,g.magnification*2.2)}),W()}function Z(q,Y){let O=new V(-q,Y,0).applyQuaternion(f.quaternion);O.multiplyScalar(2*m*Math.tan(f.fov*Math.PI/360)/(f.zoom*M));for(let G of["x","y","z"])g[G]=ai(g[G]+O[G],d[G]-22,d[G]+22)}function z(q,Y){g.yaw-=q,g.pitch=ai(g.pitch+Y,-1.568,1.568),W()}Ot.addEventListener("contextmenu",q=>q.preventDefault()),Ot.addEventListener("wheel",q=>{q.preventDefault(),U(),ie(Math.exp(-ai(q.deltaY*(q.deltaMode===1?.035:q.ctrlKey?.009:.00185),-.65,.65)),q.clientX,q.clientY)},{passive:!1}),Ot.addEventListener("pointerdown",q=>{if(U(),Ot.classList.add("using-pointer"),Ot.focus({preventScroll:!0}),Ot.setPointerCapture(q.pointerId),J.set(q.pointerId,{x:q.clientX,y:q.clientY,pan:q.button!==0||q.shiftKey,move:0}),J.size>1)for(let Y of J.values())Y.move=20}),Ot.addEventListener("pointermove",q=>{let Y=J.get(q.pointerId);if(!Y)return;let O=q.clientX,G=q.clientY,ne=O-Y.x,ue=G-Y.y;if(J.size===2){let he=Array.from(J.values()).find(k=>k!==Y),ge=Math.hypot(Y.x-he.x,Y.y-he.y),qe=Math.hypot(O-he.x,G-he.y);Math.min(ge,qe)>8&&ie(qe/ge),Z(ne*.5,ue*.5)}else if(Y.pan)Z(ne,ue);else{let he=5.3/Math.min(M,x*1.65)/Math.sqrt(c.magnification);z(ne*he,ue*he)}Y.x=O,Y.y=G,Y.move+=Math.abs(ne)+Math.abs(ue),W()}),Ot.addEventListener("pointerup",q=>{let Y=J.get(q.pointerId);J.delete(q.pointerId),Y&&Y.move<7&&!Y.pan?B&&q.timeStamp-B.time<340&&Math.hypot(B.x-Y.x,B.y-Y.y)<20?(fe(Y.x,Y.y),B=null):B={...Y,time:q.timeStamp}:B=null});for(let q of["lostpointercapture","pointercancel"])Ot.addEventListener(q,Y=>J.delete(Y.pointerId));return window.addEventListener("keydown",q=>{if(!u||(q.key==="Tab"&&Ot.classList.remove("using-pointer"),q.defaultPrevented||document.querySelector("dialog[open]")||q.target.closest?.("button, a")))return;let Y={ArrowLeft:[.17,0],ArrowRight:[-.17,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]};Y[q.key]&&(q.preventDefault(),U(),z(...Y[q.key]))}),window.addEventListener("resize",L),Ot.addEventListener("webglcontextrestored",()=>location.reload()),{enter(q=d.yaw,Y=0){u=!0,U(),Object.assign(g,d,{yaw:q}),Object.assign(c,g),I.select(Y),r(Y),h=Y,t.shadowMap.enabled=!0,L()},leave(){U(),u=!1,J.clear(),document.body.classList.remove("inspecting"),o(0,1),_&&cancelAnimationFrame(_),_=0}}}var Hi={aic:{city:"\u829D\u52A0\u54E5",name:"\u829D\u52A0\u54E5\u827A\u672F\u535A\u7269\u9986",lon:-87.62389,lat:41.87944}},Vi=[{id:"nao",name:"\u9752\u94DC\u94D9",era:"\u897F\u5468",museum:"aic",accession:"1924.243",keywords:"\u9752\u94DC\u5668 \u91D1\u5C5E \u4E2D\u56FD \u53EF\u80FD\u6E56\u5357 Bell Nao Art Institute of Chicago \u4E50\u5668 \u9752\u94DC\u949F",states:["\u9986\u85CF\u73B0\u72B6","\u8865\u5168\u7F3A\u89D2","\u521D\u94F8\u590D\u539F"].map((a,e)=>({name:a,img:"media/state-"+(e+1)+".webp"}))}],Wm=[{name:"\u6B63\u9762",yaw:-.057},{name:"\u53F3\u524D\u65B9",yaw:.81},{name:"\u53F3\u4FA7",yaw:1.54},{name:"\u5DE6\u4FA7",yaw:-1.54},{name:"\u5DE6\u524D\u65B9",yaw:-.81}],In=Vi.flatMap(a=>Wm.map(e=>({...e,work:a})));var ii=qt.clamp,Vs=qt.lerp,Gi=In.length,Vh=a=>(a%Gi+Gi)%Gi,_c=a=>Vh(a+Gi/2)-Gi/2,Gs=matchMedia("(prefers-reduced-motion: reduce)"),Wn=a=>document.getElementById(a);function Gh({renderer:a,scene:e,bell:t},n){let i=new ln;i.environment=e.environment,i.environmentIntensity=.63;let r=(z,q,Y,O,G)=>{let ne=new ca(z,q);ne.position.set(Y,O,G),i.add(ne)};r(16772301,3.24,-4,7,5),r(12971516,.68,5,2,3),r(16768424,4.55,2,4,-4),r(11591131,.82,-3,0,-2);let s=new xt(16,1,5,2800),o=Wn("rail"),h=Wn("scale"),l=t.children.filter(z=>z.visible),u=l[0].material,f=l.map(z=>{let q=new _t;q.setIndex(z.geometry.index);for(let[Y,O]of Object.entries(z.geometry.attributes))q.setAttribute(Y,O);return q}),b=!1,p,v,m,d,c=-1,g=0,y=0,x=0,M=0,E=0,T=-1,C=0,S,_=0,I=0,U=0,D=0,L=In.map(({name:z,work:q},Y)=>{let O=u.clone(),G=new Rt,ne=new Rt;ne.rotation.x=-Math.PI/2,ne.position.y=-20.85,G.add(ne),i.add(G);for(let ge of f)ne.add(new ut(ge,O));let ue=document.createElement("button"),he=document.createElement("button");return ue.type="button",ue.setAttribute("aria-label","\u67E5\u770B"+q.name+" \xB7 "+z),ue.title=q.name+" \xB7 "+z,ue.dataset.index=Y,he.setAttribute("aria-label","\u8F6C\u5230"+z),he.innerHTML="<i></i><i></i><i></i>",he.title=z,o.append(ue),h.append(he),he.style.order=String(_c(Y)),ue.addEventListener("pointerenter",ge=>{ge.pointerType==="mouse"&&(c=Y,B())}),ue.addEventListener("pointerleave",()=>{c=-1,_=0,B()}),ue.onclick=ge=>{ge.detail===0&&n(Y)},he.onclick=()=>W(Y),{mat:O,root:G,hit:ue,mark:he}});function W(z){if(!(T>=0)){g=Vh(z),y=x+_c(g-x),Gs.matches&&(x=y);for(let[q,Y]of L.entries())Y.mark.setAttribute("aria-pressed",q===g),Y.hit.tabIndex=q===g?0:-1;Wn("enter").href="#nao?view="+g,Wn("enter").setAttribute("aria-label","\u67E5\u770B\u9752\u94DC\u94D9\u8BE6\u60C5\uFF0C"+In[g].name),B()}}function j(z){W(g+z)}let J=(z,q,Y)=>Math.abs(z-q)<6e-4?q:Vs(z,q,Y);function B(){b&&!E&&(E=requestAnimationFrame(ie))}function te(){b&&(p=innerWidth,v=innerHeight,m=p/v,s.aspect=m,s.updateProjectionMatrix(),a.setPixelRatio(Math.min(2.35,Math.max(1.2,devicePixelRatio),Math.sqrt(49e5/(p*v)))),a.setSize(p,v,!1),B())}function ie(z){if(E=0,!b)return;let q=ii((z-M)*.001,.008,.06);M=z;let Y=Gs.matches?1:1-Math.exp(-q*11.6);x=J(x,y,d?1:Y),I=J(I,_,Y*.75),D=J(D,c===g?1:0,Y),U=J(U,d?0:ii((y-x)*.16,-.16,.16),Y);let O=T<0?0:Gs.matches?1:ii((z-C)/460,0,1),G=O*O*(3-2*O),ne=m<.86,ue=ne?Math.min(.437,m*.87):Math.min(.529,m*.445),he=ne?.471:ii(.38/m,.248,.346),ge=ne?.435:.419,qe=o.offsetTop;for(let[k,Ye]of L.entries()){let{mat:Ce,root:Re,hit:ye}=Ye,Ke=_c(k-x),pe=Math.abs(Ke),Ue=k===T,ht=pe<=1?pe:1+(pe-1)*.67,nt=.5+Math.sign(Ke)*ht*he,R=Ue?Vs(nt,.5,G):nt,w=ge+.014*Math.min(1,pe),H=Ue?Vs(w,m<=1.1?.46:.44,G):w,$=ue*Math.pow(.465,pe)*(1+.022*D*Math.max(0,1-pe)),ae=Ue?Vs($,m<=1.1?Math.min(.57,1.25*m):.72,G):$*(1-.13*G),Q=41.7/(ae*2*Math.tan(s.fov*Math.PI/360)),Te=41.7/ae,le=ii((2.48-pe)*3.5,0,1);Re.visible=le>.003&&R>-.24&&R<1.24,Re.position.set((R-.5)*Te*m,(.5-H)*Te,-Q);let Se=In[k].yaw+(I*.13+U)*(1-G)*Math.max(0,1-pe);Re.rotation.set(.207,-Se,0,"XYZ");let we=Math.pow(.5,pe)*le*(Ue?1:1-G);Ce.color.setRGB(we*1.08,we*1.02,we*1.09),Ce.envMapIntensity=.2+.8*we,O>0&&!Ue||le<.999?(Ce.transparent=!0,Ce.opacity=(Ue?1:1-G)*le):(Ce.transparent=!1,Ce.opacity=1);let se=(.47+.26*Math.abs(Math.cos(Se)))*ae*v;ye.style.cssText="left:"+R*p+"px;top:"+(H*v-qe)+"px;width:"+Math.max(38,se)+"px;height:"+ae*v+"px;z-index:"+Math.round(30-10*pe),ye.hidden=!Re.visible}if(a.render(i,s),O===1){let k=S;S=null,k?.();return}(T>=0||x!==y||I!==_||U!==0||D!==(c===g?1:0))&&B()}o.addEventListener("pointerdown",z=>{z.button!==0||T>=0||d||(o.setPointerCapture(z.pointerId),d={id:z.pointerId,x:z.clientX,y:z.clientY,at:x,hit:z.target.closest("button")?.dataset.index},_=0)}),o.addEventListener("pointermove",z=>{if(d&&z.pointerId===d.id){let q=z.clientX-d.x;(Math.abs(q)>5||d.moved)&&(d.moved=!0,o.classList.add("dragging"),y=d.at-q/Math.min(p*.41,v*.45),B())}else!d&&c===g&&!Gs.matches&&(_=ii((z.clientX-p*.5)/(v*.2),-1,1),B())});function fe(z){if(!d||d.id!==z.pointerId)return;let{hit:q,moved:Y,x:O,at:G}=d;d=null,o.classList.remove("dragging"),!Y&&q!==void 0&&z.type==="pointerup"?n(Number(q)):W(Y&&Math.abs(z.clientX-O)>32&&Math.abs(y-G)<.5?Math.round(G)+Math.sign(O-z.clientX):Math.round(y))}for(let z of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(z,fe);let Z=-1e3;return o.addEventListener("wheel",z=>{let q=Math.abs(z.deltaX)>Math.abs(z.deltaY)?z.deltaX:z.deltaY;Math.abs(q)>5&&z.timeStamp-Z>540&&(j(Math.sign(q)),Z=z.timeStamp)},{passive:!0}),Wn("prev").onclick=()=>j(-1),Wn("next").onclick=()=>j(1),Wn("enter").onclick=z=>{z.preventDefault(),n(g)},window.addEventListener("keydown",z=>{!b||z.defaultPrevented||z.metaKey||z.altKey||z.ctrlKey||(["ArrowLeft","ArrowRight"].includes(z.key)?(z.preventDefault(),j(z.key==="ArrowLeft"?-1:1)):z.key==="Enter"&&z.target===document.body&&n(g))}),window.addEventListener("resize",te),{enter(){a.shadowMap.enabled=!1,b=!0,T=-1,d=null,_=0,c=-1,D=0,x=y=g,W(g),te(),Wn("loading").hidden=!0,document.body.classList.remove("waiting","departing")},fly(z,q){T>=0||(g=z,T=z,C=performance.now(),S=q,document.body.classList.add("departing"),B())},leave(){b=!1,S=null,T=-1,d=null,document.body.classList.remove("departing"),E&&cancelAnimationFrame(E),E=0}}}var Wh=[[[[-59.57,-80.04],[-60.61,-79.63],[-61.14,-79.98],[-61.88,-80.39],[-64.04,-80.29],[-66.29,-80.26],[-65.74,-80.55],[-65.74,-80.59],[-64.49,-80.92],[-62.26,-80.86],[-60.16,-81],[-59.87,-80.55],[-59.57,-80.04]]],[[[-159.21,-79.5],[-159.48,-79.05],[-160.25,-78.69],[-161.25,-78.38],[-163.11,-78.22],[-163.71,-78.6],[-163.07,-78.87],[-163.03,-78.93],[-162.44,-79.28],[-161.13,-79.63],[-159.21,-79.5]]],[[[-45.15,-78.05],[-46.66,-77.83],[-48.15,-78.05],[-48.66,-78.05],[-49.31,-78.46],[-49.91,-78.81],[-50.36,-79.18],[-50.99,-79.61],[-51.85,-79.95],[-53.99,-80.22],[-54.16,-80.63],[-52.85,-80.97],[-50.48,-81.03],[-48.39,-80.83],[-46.51,-80.59],[-44.88,-80.34],[-43.33,-80.03],[-43.37,-79.52],[-43.49,-79.09],[-43.92,-78.48],[-45.15,-78.05]]],[[[-121.21,-73.5],[-122.41,-73.32],[-122.62,-73.66],[-121.62,-74.01],[-120.23,-74.09],[-119.29,-73.83],[-118.72,-73.48],[-119.92,-73.66],[-121.21,-73.5]]],[[[-125.56,-73.48],[-126.56,-73.25],[-127.28,-73.46],[-125.91,-73.74],[-124.62,-73.83],[-124.03,-73.87],[-125.56,-73.48]]],[[[-98.98,-71.93],[-100.43,-71.85],[-101.7,-71.72],[-102.33,-71.89],[-101.8,-72.31],[-100.78,-72.5],[-99.43,-72.44],[-98.2,-72.48],[-96.98,-72.44],[-96.2,-72.52],[-96.79,-71.95],[-97.88,-72.07],[-98.98,-71.93]]],[[[-68.45,-70.96],[-68.73,-70.51],[-69.06,-70.07],[-69.49,-69.62],[-69.72,-69.25],[-70.25,-68.88],[-71.17,-69.04],[-71.74,-69.51],[-71.72,-70.31],[-71.78,-70.68],[-72.07,-71.19],[-73.23,-71.15],[-73.92,-71.27],[-75.01,-71.66],[-74.95,-72.07],[-74.19,-72.37],[-73.07,-72.23],[-71.9,-72.09],[-72.39,-72.48],[-71.08,-72.5],[-69.96,-72.31],[-68.78,-72.17],[-68.51,-71.8],[-68.33,-71.41],[-68.45,-70.96]]],[[[-58.61,-64.15],[-57.6,-63.86],[-57.22,-63.53],[-57.81,-63.27],[-58.59,-63.39],[-59.16,-63.7],[-59.89,-63.96],[-60.71,-64.07],[-61.41,-64.27],[-62.04,-64.58],[-63,-64.64],[-63.63,-64.9],[-64.18,-65.17],[-64.57,-65.6],[-65.37,-65.9],[-66.06,-66.21],[-66.7,-66.58],[-67.25,-66.88],[-67.74,-67.33],[-67.62,-67.72],[-67.43,-68.15],[-67.58,-68.54],[-67.98,-68.95],[-68.45,-69.33],[-68.54,-69.72],[-68.49,-70.11],[-68.23,-70.46],[-67.92,-70.85],[-67.56,-71.25],[-67.25,-71.64],[-67.13,-72.05],[-67.37,-72.48],[-67.96,-72.79],[-68.94,-73.01],[-70.21,-73.15],[-71.62,-73.26],[-72.83,-73.4],[-73.85,-73.66],[-74.89,-73.87],[-76.22,-73.97],[-76.91,-73.64],[-77.93,-73.42],[-79.3,-73.52],[-80.3,-73.13],[-80.69,-73.48],[-81.47,-73.85],[-82.67,-73.64],[-83.88,-73.52],[-85.19,-73.48],[-86.01,-73.09],[-87.27,-73.19],[-88.42,-73.01],[-89.23,-72.56],[-90.09,-73.32],[-91.42,-73.4],[-92.44,-73.17],[-93.67,-73.28],[-95.04,-73.48],[-96.34,-73.62],[-97.69,-73.56],[-98.12,-73.21],[-99.14,-72.91],[-100.31,-72.75],[-101.61,-72.81],[-102.92,-72.75],[-103.68,-72.62],[-103.33,-73.36],[-103.11,-73.73],[-102.55,-74.11],[-101.25,-74.19],[-100.76,-74.54],[-100.12,-74.87],[-100.65,-75.3],[-102.02,-75.13],[-103.37,-74.99],[-104.88,-74.95],[-106.15,-75.13],[-107.56,-75.18],[-108.71,-74.91],[-110.07,-74.79],[-111.26,-74.42],[-112.3,-74.71],[-112.95,-74.38],[-113.3,-74.03],[-113.94,-73.71],[-115.02,-74.07],[-116.22,-74.24],[-117.47,-74.03],[-118.68,-74.19],[-119.7,-74.48],[-121.07,-74.52],[-122.56,-74.5],[-124.01,-74.48],[-125.4,-74.52],[-126.89,-74.42],[-128.24,-74.32],[-129.55,-74.46],[-130.93,-74.48],[-132.26,-74.3],[-133.75,-74.44],[-134.43,-74.36],[-135.21,-74.3],[-136.43,-74.52],[-137.51,-74.73],[-138.86,-74.97],[-140.21,-75.07],[-141.64,-75.09],[-142.79,-75.34],[-144.32,-75.54],[-144.91,-75.2],[-146.2,-75.38],[-146.5,-75.73],[-146.14,-76.11],[-146.1,-76.48],[-147.61,-76.58],[-148.75,-76.91],[-150,-77.18],[-151.33,-77.4],[-152.92,-77.5],[-153.74,-77.07],[-155.33,-77.2],[-156.97,-77.3],[-157.88,-76.99],[-158.37,-76.89],[-158.05,-78.03],[-157.27,-78.38],[-155.98,-78.69],[-155.33,-79.06],[-153.39,-79.16],[-151.59,-79.3],[-149.53,-79.36],[-148.06,-79.65],[-146.77,-79.93],[-146.42,-80.34],[-147.22,-80.67],[-148.87,-81.04],[-150.65,-81.34],[-152.1,-81],[-154.41,-81.16],[-156.84,-81.1],[-155.29,-81.42],[-154.53,-81.77],[-152.86,-82.04],[-152.67,-82.45],[-153.04,-82.83],[-153.41,-83.24],[-153.59,-83.69],[-150.9,-83.9],[-150.06,-84.3],[-146.83,-84.53],[-142.89,-84.57],[-143.11,-85.04],[-145.89,-85.32],[-148.53,-85.61],[-150.94,-85.3],[-155.19,-85.1],[-158.07,-85.37],[-161.93,-85.14],[-164.18,-84.83],[-167.02,-84.57],[-168.53,-84.24],[-169,-84.12],[-169.95,-83.88],[-172.89,-84.06],[-173.12,-84.12],[-174.38,-84.53],[-175.83,-84.12],[-175.93,-84.1],[-176.08,-84.1],[-176.23,-84.14],[-176.52,-84.23],[-176.86,-84.33],[-177.14,-84.42],[-177.26,-84.45],[-179.06,-84.14],[-179.94,-84.72],[-180,-84.71],[-180,-90],[180,-90],[180,-84.71],[178.28,-84.47],[175.99,-84.16],[173.22,-84.41],[172.48,-84.12],[172.28,-84.04],[169.4,-83.83],[168.9,-83.34],[166.6,-83.02],[165.1,-82.71],[163.71,-82.4],[162.49,-82.06],[161.63,-81.69],[161.12,-81.28],[159.79,-80.95],[160.32,-80.57],[160.75,-80.2],[160.92,-79.73],[161.77,-79.16],[163.67,-79.12],[165.19,-78.91],[167,-78.75],[166.6,-78.32],[164.74,-78.18],[164.27,-77.83],[164.06,-77.46],[163.49,-77.07],[163.47,-76.69],[163.57,-76.24],[163.82,-75.87],[164.23,-75.46],[164.96,-75.15],[165.64,-74.77],[166.09,-74.38],[167.39,-74.17],[167.98,-73.81],[169.29,-73.66],[169.76,-73.24],[170.11,-72.89],[170.56,-72.44],[171.09,-72.09],[171.21,-71.7],[170.5,-71.4],[169.46,-71.21],[168.43,-70.97],[167.31,-70.83],[166.11,-70.76],[164.92,-70.78],[163.84,-70.72],[162.69,-70.74],[161.57,-70.58],[160.81,-70.23],[159.67,-69.99],[159.18,-69.6],[158.03,-69.48],[156.81,-69.38],[155.93,-69.15],[155.17,-68.84],[154.28,-68.56],[153.64,-68.89],[152.5,-68.87],[151.48,-68.72],[150.13,-68.56],[148.84,-68.39],[147.72,-68.13],[146.65,-67.9],[146,-67.6],[146.2,-67.23],[145.49,-66.92],[144.37,-66.84],[143.06,-66.8],[142.12,-66.82],[140.81,-66.82],[139.91,-66.88],[138.6,-66.9],[137.46,-66.95],[136.62,-66.78],[136.21,-66.45],[135.87,-66.03],[135.7,-65.58],[135.07,-65.31],[135.03,-65.72],[134.76,-66.21],[133.86,-66.29],[132.94,-66.39],[131.8,-66.39],[130.78,-66.43],[129.7,-66.58],[128.8,-66.76],[127.88,-66.66],[127,-66.56],[126.1,-66.56],[125.16,-66.72],[124.12,-66.62],[123.22,-66.48],[122.32,-66.56],[121.65,-66.88],[120.87,-67.19],[119.83,-67.27],[118.58,-67.17],[117.38,-66.92],[116.7,-66.66],[115.6,-66.7],[114.9,-66.39],[114.39,-66.07],[113.6,-65.88],[112.86,-66.09],[111.74,-66.13],[111.06,-66.43],[110.24,-66.7],[109.16,-66.84],[108.08,-66.95],[107.16,-66.95],[106.18,-66.93],[104.91,-66.33],[104.24,-65.97],[103.48,-65.7],[102.83,-65.56],[101.58,-66.31],[100.89,-66.58],[100.38,-66.92],[99.72,-67.25],[98.68,-67.11],[97.76,-67.25],[96.68,-67.25],[95.78,-67.39],[95.02,-67.17],[94.18,-67.11],[93.55,-67.21],[92.61,-67.19],[91.59,-67.11],[90.63,-67.23],[89.67,-67.15],[88.83,-66.95],[88.36,-66.48],[87.99,-66.21],[87.48,-66.88],[86.75,-67.15],[85.66,-67.09],[84.68,-67.21],[83.78,-67.31],[82.78,-67.21],[82.05,-67.37],[81.48,-67.54],[80.94,-67.88],[80.09,-68.07],[79.11,-68.33],[78.43,-68.7],[78.13,-69.07],[77.64,-69.46],[76.63,-69.62],[75.63,-69.74],[74.49,-69.78],[73.86,-69.87],[73.34,-70.36],[73.08,-70.72],[72.45,-71.01],[71.91,-71.32],[71.57,-71.7],[71.02,-72.09],[69.87,-72.26],[68.71,-72.17],[67.95,-71.85],[68.42,-71.44],[68.93,-71.07],[69.07,-70.68],[67.95,-70.7],[67.81,-70.31],[68.6,-69.93],[69.56,-69.68],[69.67,-69.23],[69.71,-68.97],[68.89,-67.93],[67.89,-67.93],[66.91,-67.86],[65.97,-67.74],[64.99,-67.62],[64.05,-67.41],[63.19,-67.82],[62.39,-68.01],[61.43,-67.95],[60.61,-67.68],[59.94,-67.41],[58.74,-67.29],[58.14,-67.01],[57.26,-66.68],[57.16,-66.25],[56.36,-65.97],[55.41,-65.88],[54.53,-65.82],[53.61,-65.9],[52.61,-66.05],[51.79,-66.25],[50.95,-66.52],[50.75,-66.88],[49.93,-67.11],[48.99,-67.09],[48.34,-67.37],[47.44,-67.72],[46.5,-67.6],[45.72,-67.82],[44.9,-68.05],[44.11,-68.27],[42.94,-68.46],[41.96,-68.6],[40.92,-68.93],[40.02,-69.11],[39.67,-69.54],[38.65,-69.78],[37.91,-69.52],[37.2,-69.17],[36.16,-69.25],[35.3,-69.01],[34.91,-68.66],[33.87,-68.5],[33.3,-68.84],[32.75,-69.38],[31.99,-69.66],[30.97,-69.76],[30.03,-69.93],[29.15,-70.21],[28.09,-70.32],[27.09,-70.46],[25.98,-70.48],[24.84,-70.48],[23.67,-70.52],[22.57,-70.7],[21.92,-70.4],[21.45,-70.07],[20.38,-70.01],[19.26,-69.89],[18.2,-69.87],[17.03,-69.91],[15.95,-70.03],[15.13,-70.4],[14.73,-70.03],[13.42,-69.97],[12.4,-70.25],[11.95,-70.64],[10.82,-70.83],[10.25,-70.48],[9.53,-70.01],[8.49,-70.15],[7.74,-69.89],[7.14,-70.25],[6.27,-70.46],[5.16,-70.62],[4.14,-70.85],[3.02,-70.99],[1.89,-71.13],[.87,-71.3],[-.23,-71.64],[-.66,-71.23],[-1.8,-71.17],[-3.05,-71.29],[-4.34,-71.46],[-5.54,-71.4],[-5.79,-71.03],[-6.87,-70.93],[-7.38,-71.32],[-7.42,-71.7],[-8.61,-71.66],[-9.1,-71.32],[-10.3,-71.27],[-11.02,-71.54],[-11.51,-72.01],[-12.29,-72.4],[-13.31,-72.72],[-14.41,-72.95],[-15.45,-73.15],[-16.11,-73.46],[-16.47,-73.87],[-15.41,-74.11],[-15.7,-74.5],[-16.64,-74.79],[-17.52,-75.13],[-18.91,-75.44],[-20.01,-75.67],[-21.22,-75.91],[-22.46,-76.11],[-23.93,-76.24],[-25.47,-76.28],[-26.16,-76.36],[-27.51,-76.5],[-28.88,-76.67],[-29.78,-77.07],[-31,-77.36],[-32.21,-77.65],[-33.9,-77.89],[-35.33,-78.12],[-35.78,-78.34],[-35.91,-79.08],[-35.64,-79.46],[-33.68,-79.46],[-31.62,-79.3],[-29.69,-79.26],[-29.69,-79.63],[-29.25,-79.99],[-28.55,-80.34],[-30.1,-80.59],[-32.31,-80.77],[-34.39,-80.91],[-36.27,-81.12],[-38.24,-81.34],[-40.77,-81.36],[-42.16,-81.65],[-42.81,-82.08],[-44.83,-81.85],[-47.27,-81.71],[-49.76,-81.73],[-51.54,-82],[-53.62,-82.26],[-55.36,-82.57],[-57.01,-82.87],[-58.22,-83.22],[-58.71,-82.85],[-59.69,-82.38],[-61.55,-82.04],[-63.26,-81.75],[-65.7,-81.47],[-68.19,-81.32],[-70.01,-81],[-71.44,-80.69],[-73.24,-80.42],[-75.36,-80.26],[-76.63,-79.89],[-76.85,-79.51],[-78.02,-79.18],[-77.98,-78.79],[-77.93,-78.38],[-76.5,-78.12],[-74.77,-78.22],[-73.66,-77.91],[-74.28,-77.56],[-75.4,-77.28],[-76.93,-77.1],[-77.24,-76.71],[-75.56,-76.71],[-73.97,-76.63],[-72.21,-76.67],[-70.6,-76.63],[-69.8,-76.22],[-68.45,-76.01],[-67.19,-75.79],[-65.86,-75.64],[-64.35,-75.26],[-63.75,-74.93],[-63.3,-74.58],[-61.96,-74.44],[-61.38,-74.11],[-60.83,-73.7],[-60.69,-73.17],[-61,-72.77],[-61.08,-72.38],[-61.38,-72.01],[-61.51,-71.09],[-61.81,-70.72],[-62.28,-70.38],[-62.57,-69.99],[-62.79,-69.62],[-63.2,-69.23],[-63.96,-68.91],[-64.78,-68.68],[-65.31,-68.37],[-65.67,-67.95],[-65.51,-67.58],[-64.88,-67.15],[-64.29,-66.84],[-63.75,-66.5],[-62.81,-66.43],[-62.12,-66.19],[-62.59,-65.86],[-62.65,-65.48],[-62.51,-65.09],[-62.02,-64.8],[-61.3,-64.54],[-60.61,-64.31],[-59.79,-64.21],[-59.05,-64.37],[-58.61,-64.15]]],[[[-67.75,-53.85],[-68.25,-53.1],[-68.63,-52.64],[-69.35,-52.52],[-70.27,-52.93],[-70.59,-53.62],[-71.11,-54.07],[-72.43,-53.72],[-73.84,-53.05],[-74.66,-52.84],[-73.29,-53.96],[-72.26,-54.5],[-71.01,-55.05],[-69.96,-55.2],[-69.23,-55.5],[-68.15,-55.61],[-67.29,-55.3],[-66.96,-54.9],[-66.45,-55.25],[-65.5,-55.2],[-65.05,-54.7],[-66.45,-54.45],[-67.75,-53.85]]],[[[-58.55,-51.1],[-59.15,-51.5],[-60,-51.25],[-61.2,-51.85],[-60.7,-52.3],[-59.85,-51.85],[-59.4,-52.2],[-58.05,-51.9],[-57.75,-51.55],[-58.55,-51.1]]],[[[70.28,-49.71],[70.56,-49.26],[70.53,-49.07],[69.58,-48.94],[68.94,-48.63],[68.87,-48.83],[68.72,-49.24],[68.75,-49.77],[70.28,-49.71]]],[[[145.4,-40.79],[144.74,-40.7],[144.72,-41.16],[145.3,-42.03],[145.43,-42.69],[146.05,-43.55],[146.66,-43.58],[146.87,-43.63],[147.56,-42.94],[147.91,-43.21],[148.02,-42.41],[148.36,-42.06],[148.29,-40.88],[147.69,-40.81],[146.91,-41],[146.36,-41.14],[145.4,-40.79]]],[[[173.02,-40.92],[172.8,-40.49],[172.1,-40.96],[171.95,-41.51],[171.57,-41.77],[171.13,-42.51],[170.52,-43.03],[169.67,-43.56],[168.95,-43.94],[168.3,-44.12],[167.05,-45.11],[166.51,-45.85],[166.68,-46.22],[167.76,-46.29],[168.41,-46.62],[169.33,-46.64],[169.83,-46.36],[170.62,-45.91],[171.19,-44.9],[171.45,-44.24],[172.31,-43.87],[173.08,-43.85],[172.71,-43.37],[173.22,-42.97],[173.88,-42.23],[174.25,-41.77],[174.25,-41.35],[173.96,-40.93],[173.25,-41.33],[173.02,-40.92]]],[[[174.61,-36.16],[174.33,-35.27],[173.55,-35.01],[173.01,-34.45],[172.64,-34.53],[173.05,-35.24],[173.84,-36.12],[174.32,-36.53],[174.29,-36.71],[174.7,-37.38],[174.74,-38.03],[174.57,-38.8],[173.85,-39.15],[173.82,-39.51],[174.9,-39.91],[175.23,-40.46],[174.65,-41.28],[175.07,-41.43],[175.24,-41.69],[176.01,-41.29],[176.51,-40.6],[176.89,-40.07],[177.03,-39.88],[176.94,-39.45],[177.21,-39.15],[177.97,-39.17],[178.27,-38.58],[178.52,-37.7],[178.01,-37.58],[177.44,-37.96],[176.76,-37.88],[175.96,-37.56],[175.81,-36.8],[175.36,-36.53],[175.34,-37.21],[174.61,-36.16]]],[[[167.12,-22.16],[166.6,-21.7],[165.78,-21.08],[165.46,-20.8],[165.02,-20.46],[164.46,-20.12],[164.03,-20.11],[164.17,-20.44],[164.83,-21.15],[165.47,-21.68],[166.19,-22.13],[166.74,-22.4],[167.12,-22.16]]],[[[178.37,-17.34],[178.13,-17.5],[177.67,-17.38],[177.29,-17.72],[177.38,-18.16],[177.93,-18.29],[178.55,-18.15],[178.72,-17.63],[178.37,-17.34]]],[[[179.36,-16.8],[180,-16.56],[180,-16.07],[179.41,-16.38],[179.1,-16.43],[178.6,-16.64],[178.73,-17.01],[179.36,-16.8]]],[[[-179.92,-16.5],[-179.79,-16.02],[-180,-16.07],[-180,-16.56],[-179.92,-16.5]]],[[[167.84,-16.47],[167.22,-15.89],[167.18,-16.16],[167.52,-16.6],[167.84,-16.47]]],[[[167.11,-14.93],[166.63,-14.63],[166.65,-15.39],[166.79,-15.67],[167,-15.61],[167.27,-15.74],[167.11,-14.93]]],[[[50.06,-13.56],[49.81,-12.9],[49.54,-12.47],[49.19,-12.04],[48.86,-12.49],[48.85,-13.09],[48.29,-13.78],[47.87,-13.66],[48.01,-14.09],[47.71,-14.59],[46.88,-15.21],[46.31,-15.78],[45.87,-15.79],[45.5,-15.97],[44.94,-16.18],[44.45,-16.22],[44.31,-16.85],[43.96,-17.41],[44.04,-18.33],[44.23,-18.96],[44.46,-19.44],[44.37,-20.07],[43.9,-20.83],[43.89,-21.16],[43.43,-21.34],[43.25,-22.06],[43.35,-22.78],[43.7,-23.57],[43.76,-24.46],[44.04,-24.99],[44.83,-25.35],[45.41,-25.6],[46.28,-25.18],[47.1,-24.94],[47.55,-23.78],[47.93,-22.39],[48.55,-20.5],[49.04,-19.12],[49.44,-17.95],[49.5,-17.11],[49.77,-16.88],[49.86,-16.45],[49.67,-15.71],[49.86,-15.41],[50.2,-16],[50.38,-15.71],[50.48,-15.23],[50.22,-14.76],[50.06,-13.56]]],[[[143.56,-13.76],[143.6,-13.4],[143.52,-12.83],[143.16,-12.33],[143.12,-11.91],[142.87,-11.78],[142.8,-11.16],[142.52,-10.67],[142.14,-11.04],[142.12,-11.33],[141.93,-11.88],[141.69,-12.41],[141.84,-12.74],[141.65,-12.94],[141.52,-13.7],[141.64,-14.27],[141.56,-14.56],[141.7,-15.04],[141.4,-15.84],[141.27,-16.39],[141.07,-16.83],[140.88,-17.37],[140.22,-17.71],[139.26,-17.37],[139.11,-17.06],[138.59,-16.81],[138.3,-16.81],[137.58,-16.22],[137.07,-15.87],[136.3,-15.55],[135.5,-15],[135.43,-14.72],[135.78,-14.22],[136.08,-13.72],[135.96,-13.32],[136.31,-13.29],[136.69,-12.89],[136.95,-12.35],[136.49,-11.86],[136.26,-12.05],[135.88,-11.96],[135.3,-12.25],[134.68,-11.94],[134.39,-12.04],[133.55,-11.79],[133.02,-11.38],[132.36,-11.13],[131.82,-11.27],[132.56,-11.6],[132.58,-12.11],[131.74,-12.3],[131.22,-12.18],[130.62,-12.54],[130.18,-13.11],[130.34,-13.36],[129.89,-13.62],[129.41,-14.42],[129.62,-14.97],[128.99,-14.88],[128.36,-14.87],[127.8,-14.28],[127.07,-13.82],[126.58,-13.95],[126.14,-14.1],[126.13,-14.35],[125.69,-14.23],[125.67,-14.51],[125.17,-14.68],[124.93,-15.08],[124.38,-15.57],[124.26,-16.33],[123.82,-16.11],[123.5,-16.6],[123.86,-17.07],[123.43,-17.27],[123.01,-16.41],[122.31,-17.25],[122.29,-17.8],[122.24,-18.2],[121.66,-18.71],[121.4,-19.24],[120.86,-19.68],[119.81,-19.98],[119.25,-19.95],[118.99,-20.04],[118.84,-20.26],[118.23,-20.37],[117.44,-20.75],[117.17,-20.62],[116.71,-20.7],[115.95,-21.07],[115.46,-21.5],[114.65,-21.83],[114.23,-22.52],[114.15,-21.76],[113.74,-22.48],[113.84,-23.06],[113.71,-23.56],[113.5,-23.81],[113.39,-24.38],[113.63,-24.68],[113.72,-25],[114.22,-25.79],[114.23,-26.3],[113.94,-25.91],[113.44,-25.62],[113.78,-26.55],[113.34,-26.12],[113.48,-26.54],[114.05,-27.33],[114.17,-28.12],[114.62,-28.52],[114.64,-28.81],[115.04,-29.46],[115,-30.03],[115.16,-30.6],[115.69,-31.61],[115.8,-32.21],[115.68,-32.9],[115.71,-33.26],[115.55,-33.49],[115.05,-33.62],[115.03,-34.2],[115.56,-34.39],[116.63,-35.03],[117.3,-35.03],[118.02,-35.06],[118.51,-34.75],[119.01,-34.46],[119.3,-34.51],[119.89,-33.98],[120.58,-33.93],[121.3,-33.82],[122.18,-34],[122.81,-33.91],[123.66,-33.89],[124.03,-33.48],[124.22,-32.96],[125.09,-32.73],[126.15,-32.22],[127.1,-32.28],[128.24,-31.95],[129.54,-31.59],[131.33,-31.5],[132.29,-31.98],[132.99,-32.01],[134.27,-32.62],[134.09,-32.85],[134.61,-33.22],[135.24,-33.95],[135.21,-34.48],[135.99,-34.89],[136.37,-34.09],[137,-33.75],[137.81,-32.9],[137.89,-33.64],[137.5,-34.13],[137.35,-34.71],[136.83,-35.26],[137.72,-35.08],[138.21,-34.38],[138.45,-35.13],[138.12,-35.61],[139.08,-35.73],[139.57,-36.14],[139.81,-36.64],[139.99,-37.4],[140.64,-38.02],[141.61,-38.31],[142.18,-38.38],[142.75,-38.54],[143.61,-38.81],[144.49,-38.09],[145.03,-37.9],[144.88,-38.42],[145.49,-38.59],[146.32,-39.04],[146.92,-38.61],[147.38,-38.22],[148.3,-37.81],[149.42,-37.77],[150,-37.43],[149.95,-37.11],[150.08,-36.42],[150.33,-35.67],[150.71,-35.17],[151.01,-34.31],[151.34,-33.82],[151.71,-33.04],[152.45,-32.55],[152.89,-31.64],[153.09,-30.92],[153.07,-30.35],[153.34,-29.46],[153.51,-29],[153.57,-28.11],[153.09,-27.26],[153.16,-26.64],[153.14,-26.07],[152.86,-25.27],[152.07,-24.46],[151.61,-24.08],[150.9,-23.46],[150.73,-22.4],[150.48,-22.56],[150.08,-22.12],[149.68,-22.34],[149.29,-21.26],[148.72,-20.63],[148.85,-20.39],[148.18,-19.96],[147.47,-19.48],[146.39,-18.96],[146.06,-18.28],[146.16,-17.76],[145.89,-16.91],[145.64,-16.78],[145.49,-16.29],[145.27,-15.43],[145.37,-14.98],[144.89,-14.59],[144.56,-14.17],[143.92,-14.55],[143.56,-13.76]]],[[[162.12,-10.48],[161.92,-10.45],[161.32,-10.2],[161.7,-10.82],[162.4,-10.83],[162.12,-10.48]]],[[[120.72,-10.24],[120.78,-9.97],[120.43,-9.67],[119.9,-9.36],[118.97,-9.56],[120.3,-10.26],[120.72,-10.24]]],[[[160.85,-9.87],[160.69,-9.61],[160.36,-9.4],[159.7,-9.24],[159.64,-9.64],[159.85,-9.79],[160.46,-9.9],[160.85,-9.87]]],[[[161.68,-9.6],[161.28,-9.12],[160.92,-8.32],[160.58,-8.32],[160.79,-8.92],[161.53,-9.78],[161.68,-9.6]]],[[[124.44,-10.14],[125.09,-9.39],[125.93,-9.11],[126.97,-8.67],[127.34,-8.4],[126.96,-8.27],[126.64,-8.4],[125.95,-8.43],[125.09,-8.66],[124.97,-8.89],[123.98,-9.29],[123.55,-9.9],[123.46,-10.24],[123.58,-10.36],[124.44,-10.14]]],[[[117.9,-8.1],[117.63,-8.45],[117.08,-8.46],[116.74,-9.03],[117.28,-9.04],[117.97,-8.91],[119.13,-8.71],[118.88,-8.28],[118.26,-8.36],[117.9,-8.1]]],[[[122.9,-8.09],[122.01,-8.46],[121.34,-8.54],[120.72,-8.24],[119.92,-8.44],[119.92,-8.81],[121.25,-8.93],[122.76,-8.65],[122.9,-8.09]]],[[[159.88,-8.34],[159.64,-8.02],[158.82,-7.56],[158.36,-7.32],[158.21,-7.42],[158.59,-7.75],[159.13,-8.11],[159.92,-8.54],[159.88,-8.34]]],[[[157.54,-7.35],[157.14,-7.02],[156.54,-6.6],[156.49,-6.77],[156.9,-7.18],[157.34,-7.4],[157.54,-7.35]]],[[[108.62,-6.78],[108.49,-6.42],[108.07,-6.35],[107.27,-5.95],[106.05,-5.9],[105.37,-6.85],[106.28,-6.92],[106.45,-7.35],[108.28,-7.77],[108.69,-7.64],[109.43,-7.74],[110.59,-8.12],[111.52,-8.3],[112.56,-8.38],[113.46,-8.35],[114.56,-8.75],[115.71,-8.37],[114.48,-7.78],[112.98,-7.59],[112.61,-6.95],[110.76,-6.47],[110.54,-6.88],[108.62,-6.78]]],[[[134.72,-6.21],[134.73,-5.74],[134.5,-5.45],[134.29,-5.78],[134.11,-6.14],[134.21,-6.9],[134.72,-6.21]]],[[[155.88,-6.82],[156.02,-6.54],[155.55,-6.2],[155.06,-5.57],[154.76,-5.34],[154.65,-5.04],[154.51,-5.14],[154.73,-5.9],[155.17,-6.54],[155.6,-6.92],[155.88,-6.82]]],[[[151.98,-5.48],[152.32,-4.87],[152.34,-4.31],[152.14,-4.15],[151.54,-4.17],[151.65,-4.76],[151.09,-5.11],[150.81,-5.46],[150.24,-5.53],[150.14,-5],[150,-5.03],[149.85,-5.51],[149.3,-5.58],[148.4,-5.44],[148.32,-5.75],[148.89,-6.03],[149.71,-6.32],[150.24,-6.32],[150.75,-6.08],[151.3,-5.84],[151.46,-5.56],[151.98,-5.48]]],[[[127.25,-3.46],[127,-3.13],[125.99,-3.18],[126.18,-3.61],[126.87,-3.79],[127.25,-3.46]]],[[[130.47,-3.09],[129.37,-2.8],[128.14,-2.84],[127.9,-3.39],[128.59,-3.43],[129.16,-3.36],[129.99,-3.45],[130.83,-3.86],[130.47,-3.09]]],[[[153.14,-4.5],[153.02,-3.98],[152.64,-3.66],[152.24,-3.24],[151.82,-3],[151.48,-2.78],[150.94,-2.5],[150.66,-2.74],[151.38,-3.04],[151.95,-3.46],[152.41,-3.79],[152.64,-4.18],[152.83,-4.77],[153.14,-4.5]]],[[[134.14,-1.15],[133.99,-.78],[132.38,-.37],[131.87,-.7],[130.52,-.94],[130.94,-1.43],[131.84,-1.62],[132.23,-2.21],[133.7,-2.21],[133.78,-2.48],[133.07,-2.46],[131.99,-2.82],[132.75,-3.31],[132.76,-3.75],[132.98,-4.11],[133.37,-4.02],[133.66,-3.54],[135.16,-4.46],[135.99,-4.55],[137.93,-5.39],[138.41,-6.23],[138.67,-7.32],[138.04,-7.6],[137.61,-8.41],[138.88,-8.38],[139.13,-8.1],[140.14,-8.3],[141.03,-9.12],[142.07,-9.16],[142.63,-9.33],[143.41,-8.98],[143.29,-8.25],[143.9,-7.92],[144.74,-7.63],[146.05,-8.07],[146.57,-8.94],[147.14,-9.49],[147.91,-10.13],[148.92,-10.28],[149.78,-10.39],[150.03,-10.65],[150.69,-10.58],[150.8,-10.29],[149.74,-9.87],[150.04,-9.68],[149.27,-9.51],[149.31,-9.07],[148.73,-9.1],[148.08,-8.04],[147.19,-7.39],[146.97,-6.72],[147.89,-6.61],[147.65,-6.08],[145.98,-5.47],[145.83,-4.88],[145.27,-4.37],[144.58,-3.86],[142.74,-3.29],[141,-2.6],[139.93,-2.41],[139.18,-2.05],[138.33,-1.7],[137.44,-1.7],[136.29,-2.31],[135.46,-3.37],[134.42,-2.77],[134.14,-1.15]]],[[[125.24,1.42],[125.07,1.64],[124.08,.92],[122.93,.88],[121.67,1.01],[120.89,1.31],[120.04,.57],[119.83,.15],[119.32,-1.35],[119.18,-2.15],[118.77,-2.8],[119.08,-3.49],[119.5,-3.49],[119.65,-4.46],[119.37,-5.38],[119.8,-5.67],[120.43,-5.53],[120.39,-4.1],[120.31,-2.93],[120.97,-2.63],[120.9,-3.6],[121.62,-4.19],[121.49,-4.57],[121.74,-4.85],[122.72,-4.46],[122.24,-5.28],[122.63,-5.63],[123.16,-5.34],[123.17,-4.68],[122.27,-3.53],[122.45,-3.19],[121.51,-1.9],[122.39,-1.52],[122.82,-.93],[123.26,-1.08],[123.34,-.62],[121.48,-.96],[120.94,-1.41],[120.04,-.52],[120.18,.24],[121.06,.38],[122.72,.43],[123.69,.24],[124.44,.43],[125.24,1.42]]],[[[128.69,1.13],[128.59,1.54],[128,1.63],[127.93,2.17],[127.6,1.81],[127.4,1.01],[127.7,-.27],[128.1,-.9],[128.38,-.78],[127.97,-.25],[128.12,.36],[128.64,.26],[128.69,1.13]]],[[[105.82,-5.85],[105.86,-4.31],[106.11,-3.06],[105.62,-2.43],[104.89,-2.34],[104.54,-1.78],[104.37,-1.08],[104.01,-1.06],[103.44,-.71],[103.84,.1],[103.08,.56],[102.5,1.4],[101.66,2.08],[100.64,2.1],[99.69,3.17],[99.14,3.59],[98.37,4.27],[97.48,5.25],[95.94,5.44],[95.29,5.48],[95.38,4.97],[96.42,3.87],[97.18,3.31],[97.7,2.45],[98.6,1.82],[98.97,1.04],[99.26,.18],[100.14,-.65],[100.9,-2.05],[101.4,-2.8],[102.16,-3.61],[102.58,-4.22],[103.87,-5.04],[104.71,-5.87],[105.82,-5.85]]],[[[117.88,1.83],[118.05,2.29],[117.31,3.23],[117.88,4.14],[118.62,4.48],[118.44,4.97],[119.11,5.02],[119.18,5.41],[118.35,5.71],[117.69,5.99],[117.64,6.42],[117.13,6.93],[116.73,6.92],[116.22,6.14],[115.45,5.45],[114.6,4.9],[114.2,4.53],[113.71,3.89],[113,3.1],[111.8,2.89],[111.37,2.7],[111.17,1.85],[110.4,1.66],[109.66,2.01],[109.07,1.34],[108.95,.42],[109.09,-.46],[109.57,-1.31],[110.07,-1.59],[110.22,-2.93],[111.05,-3.05],[111.7,-2.99],[112.07,-3.48],[113.26,-3.12],[113.76,-3.44],[114.47,-3.5],[114.86,-4.11],[116,-3.66],[116.15,-4.01],[116.53,-2.48],[116.56,-1.49],[117.52,-.8],[117.48,.1],[117.81,.78],[119,.9],[117.88,1.83]]],[[[126.38,8.41],[126.31,8.78],[126.22,9.29],[125.41,9.76],[125.47,8.99],[124.76,8.96],[124.6,8.51],[123.84,8.24],[123.49,8.69],[122.94,8.32],[122.31,8.03],[121.92,7.19],[122.09,6.9],[122.83,7.46],[123.3,7.42],[123.61,7.83],[124.24,7.36],[123.94,6.89],[124.22,6.16],[125.4,5.58],[125.68,6.05],[125.36,6.79],[125.83,7.29],[126.2,6.27],[126.54,7.19],[126.48,7.75],[126.38,8.41]]],[[[81.22,6.2],[81.64,6.48],[81.79,7.52],[81.3,8.56],[80.84,9.27],[80.15,9.82],[79.7,8.2],[79.87,6.76],[80.35,5.97],[81.22,6.2]]],[[[-60.93,10.11],[-60.89,10.86],[-61.1,10.89],[-61.68,10.76],[-61.66,10.36],[-61.95,10.09],[-61.77,10],[-60.93,10.11]]],[[[123.98,10.28],[124.08,11.23],[123.34,10.27],[123.5,10.94],[122.95,10.88],[122.84,10.26],[122.59,9.98],[122.38,9.71],[123,9.02],[123.31,9.32],[123.62,9.95],[123.98,10.28]]],[[[118.5,9.32],[119.03,10],[119.69,10.55],[119.51,11.37],[118.99,10.38],[118.39,9.68],[117.66,9.07],[117.17,8.37],[118.5,9.32]]],[[[121.88,11.89],[122.04,11.42],[121.97,10.91],[122,10.44],[122.64,10.74],[123.1,11.17],[123.12,11.58],[122.48,11.58],[121.88,11.89]]],[[[125.5,12.16],[125.23,12.54],[124.27,12.56],[124.88,11.79],[124.89,11.42],[124.3,11.5],[124.46,10.89],[124.76,10.84],[124.8,10.13],[125.28,10.36],[125.03,10.98],[125.01,11.31],[125.78,11.05],[125.5,12.16]]],[[[121.53,13.07],[121.18,13.43],[120.32,13.47],[120.83,12.7],[121.26,12.21],[121.53,13.07]]],[[[121.32,18.5],[120.72,18.51],[120.39,17.6],[120.29,16.03],[119.88,16.36],[119.92,15.41],[120.07,14.97],[120.56,14.4],[120.69,14.76],[120.99,14.53],[120.68,14.27],[120.63,13.86],[121.13,13.64],[122.03,13.78],[122.67,13.19],[122.93,13.55],[123.3,13.03],[124.08,12.54],[124.18,13],[123.86,13.24],[123.95,13.78],[122.7,14.34],[122.26,14.22],[121.73,14.33],[121.51,15.12],[121.66,15.93],[122.25,16.26],[122.52,17.09],[122.17,17.81],[122.34,18.22],[122.25,18.48],[121.94,18.22],[121.32,18.5]]],[[[-65.59,18.23],[-65.77,18.43],[-66.28,18.51],[-67.1,18.52],[-67.24,18.37],[-67.18,17.95],[-66.6,17.98],[-65.85,17.98],[-65.59,18.23]]],[[[-76.9,17.87],[-76.2,17.89],[-76.37,18.16],[-76.9,18.4],[-77.57,18.49],[-77.8,18.52],[-78.22,18.45],[-78.34,18.23],[-77.77,17.86],[-77.21,17.7],[-76.9,17.87]]],[[[-72.58,19.87],[-73.19,19.92],[-73.42,19.64],[-72.78,19.48],[-72.79,19.1],[-72.33,18.67],[-72.69,18.45],[-73.45,18.53],[-74.37,18.66],[-74.46,18.34],[-73.92,18.03],[-73.45,18.22],[-72.84,18.15],[-72.37,18.21],[-71.71,18.04],[-71.66,17.76],[-71.4,17.6],[-71,18.28],[-70.67,18.43],[-70.52,18.18],[-70.13,18.25],[-69.95,18.43],[-69.62,18.38],[-69.16,18.42],[-68.69,18.21],[-68.32,18.61],[-68.81,18.98],[-69.25,19.02],[-69.22,19.31],[-69.77,19.29],[-69.95,19.65],[-70.21,19.62],[-70.81,19.88],[-71.59,19.88],[-71.71,19.71],[-72.58,19.87]]],[[[110.34,18.68],[110.57,19.26],[111.01,19.7],[110.79,20.08],[110.21,20.1],[109.12,19.82],[108.63,19.37],[108.66,18.51],[109.48,18.2],[110.34,18.68]]],[[[-155.54,19.08],[-155.22,19.24],[-154.83,19.45],[-154.81,19.51],[-155.06,19.86],[-155.22,19.99],[-155.4,20.08],[-155.79,20.25],[-155.86,20.27],[-155.92,20.17],[-155.85,19.98],[-156.02,19.81],[-156.07,19.7],[-155.91,19.34],[-155.94,19.06],[-155.69,18.92],[-155.54,19.08]]],[[[-156.08,20.64],[-156,20.76],[-156.26,20.92],[-156.61,21.01],[-156.71,20.93],[-156.7,20.86],[-156.59,20.78],[-156.41,20.57],[-156.08,20.64]]],[[[-156.76,21.18],[-157.25,21.22],[-157.33,21.1],[-156.79,21.07],[-156.76,21.18]]],[[[-157.65,21.32],[-157.94,21.65],[-158.03,21.72],[-158.29,21.58],[-158.25,21.54],[-158.13,21.31],[-157.78,21.28],[-157.71,21.26],[-157.65,21.32]]],[[[-159.35,21.98],[-159.37,22.21],[-159.6,22.24],[-159.75,22.14],[-159.8,22.07],[-159.46,21.88],[-159.35,21.98]]],[[[-79.68,22.77],[-80.62,23.11],[-81.4,23.12],[-82.27,23.19],[-82.51,23.08],[-83.27,22.98],[-83.78,22.79],[-84.23,22.57],[-84.45,22.2],[-84.97,21.9],[-84.55,21.8],[-84.05,21.91],[-83.91,22.15],[-83.49,22.17],[-82.78,22.69],[-81.8,22.64],[-82.17,22.39],[-81.82,22.19],[-80.52,22.04],[-80.22,21.83],[-79.28,21.56],[-78.72,21.6],[-78.48,21.03],[-78.14,20.74],[-77.49,20.67],[-77.09,20.41],[-77.76,19.86],[-76.32,19.95],[-75.63,19.87],[-74.96,19.92],[-74.3,20.05],[-74.18,20.28],[-74.93,20.69],[-75.67,20.74],[-75.6,21.02],[-76.19,21.22],[-76.52,21.21],[-77.15,21.66],[-77.99,22.28],[-78.35,22.51],[-79.28,22.4],[-79.68,22.77]]],[[[-77.53,23.76],[-77.54,24.34],[-77.89,25.17],[-78.19,25.21],[-78.41,24.58],[-78.03,24.29],[-77.78,23.71],[-77.53,23.76]]],[[[121.18,22.79],[121.78,24.39],[121.95,25],[121.5,25.3],[120.69,24.54],[120.11,23.56],[120.22,22.81],[120.75,21.97],[121.18,22.79]]],[[[-77.82,26.58],[-77.85,26.84],[-78.51,26.87],[-78.98,26.79],[-78.91,26.42],[-77.82,26.58]]],[[[-77,26.59],[-77.79,27.04],[-77.79,26.93],[-77.34,26.53],[-77.36,26.01],[-77.17,25.88],[-77,26.59]]],[[[134.64,34.15],[133.9,34.36],[133.49,33.94],[132.92,34.06],[132.37,33.46],[132.36,32.99],[133.01,32.7],[133.28,33.29],[133.79,33.52],[134.2,33.2],[134.77,33.81],[134.64,34.15]]],[[[34.58,35.67],[33.67,35.37],[32.95,35.39],[32.8,35.15],[32.73,35.14],[32.26,35.1],[32.49,34.7],[32.98,34.57],[34,34.98],[33.97,35.06],[33.9,35.25],[34.58,35.67]]],[[[23.7,35.71],[23.51,35.28],[24.74,35.08],[24.72,34.92],[26.16,35],[26.29,35.3],[25.75,35.18],[25.77,35.35],[25.03,35.42],[24.25,35.37],[23.7,35.71]]],[[[15.52,38.23],[14.76,38.14],[13.74,38.03],[12.57,38.13],[12.43,37.61],[13.83,37.1],[14.34,37],[15.1,36.62],[15.31,37.13],[15.16,37.44],[15.52,38.23]]],[[[9.21,41.21],[8.71,40.9],[8.16,40.95],[8.39,40.38],[8.43,39.17],[8.81,38.91],[9.21,39.24],[9.67,39.18],[9.81,40.5],[9.21,41.21]]],[[[140.98,37.14],[140.96,38.17],[141.88,39.18],[141.91,39.99],[141.37,41.38],[140.31,41.2],[139.88,40.56],[140.05,39.44],[139.43,38.22],[138.86,37.83],[137.39,36.83],[136.72,37.3],[135.68,35.53],[134.61,35.73],[132.62,35.43],[131.88,34.75],[130.88,34.23],[130.35,33.6],[129.41,33.3],[129.81,32.61],[130.45,32.32],[130.2,31.42],[130.69,31.03],[131.33,31.45],[132,33.15],[130.99,33.89],[132.16,33.9],[133.34,34.38],[135.08,34.6],[135.12,33.85],[135.79,33.46],[137.22,34.61],[138.98,34.67],[140.25,35.14],[140.77,35.84],[140.6,36.34],[140.98,37.14]]],[[[9.56,42.15],[9.39,43.01],[8.75,42.63],[8.54,42.26],[8.78,41.58],[9.23,41.38],[9.56,42.15]]],[[[143.91,44.17],[143.14,44.51],[141.97,45.55],[141.67,44.77],[141.38,43.39],[140.31,43.33],[139.82,42.56],[139.96,41.57],[141.07,41.58],[141.61,42.68],[143.18,42],[144.06,42.99],[145.54,43.26],[145.32,44.38],[144.61,43.96],[143.91,44.17]]],[[[-63.66,46.55],[-64.01,47.04],[-64.39,46.73],[-64.14,46.39],[-62.87,45.97],[-62.5,46.03],[-62.01,46.44],[-62.94,46.42],[-63.66,46.55]]],[[[-61.81,49.11],[-61.84,49.29],[-62.86,49.71],[-64.17,49.96],[-64.52,49.87],[-63.59,49.4],[-62.29,49.09],[-61.81,49.11]]],[[[-123.51,48.51],[-123.92,49.06],[-124.92,49.48],[-125.42,49.95],[-125.76,50.3],[-126.7,50.4],[-127.31,50.55],[-128.36,50.77],[-128.44,50.54],[-128.06,49.99],[-127.03,49.81],[-126.85,49.53],[-125.95,49.18],[-125.66,48.83],[-124.01,48.37],[-123.51,48.51]]],[[[-56.13,50.69],[-55.6,51.32],[-55.41,51.59],[-55.87,51.63],[-56.74,51.29],[-57.36,50.72],[-58.39,49.13],[-59.23,48.52],[-58.8,48.25],[-59.42,47.9],[-59.27,47.6],[-57.33,47.57],[-56.25,47.63],[-55.29,47.39],[-56,46.92],[-55.4,46.88],[-54.24,47.75],[-53.96,47.63],[-54.18,46.81],[-53.52,46.62],[-53.07,46.66],[-52.65,47.54],[-52.96,48.16],[-53.09,48.69],[-53.79,48.52],[-53.48,49.25],[-54.47,49.56],[-54.94,49.31],[-55.82,49.59],[-55.47,49.94],[-56.14,50.15],[-56.8,49.81],[-56.13,50.69]]],[[[-132.71,54.04],[-133.18,54.17],[-133.24,53.85],[-133.05,53.41],[-132.55,53.1],[-132.18,52.64],[-131.58,52.18],[-131.18,52.18],[-132.05,52.98],[-131.75,54.12],[-132.71,54.04]]],[[[143.65,50.75],[143.24,51.76],[143.26,52.74],[142.91,53.7],[142.65,54.37],[142.21,54.23],[142.61,53.76],[141.68,53.3],[141.59,51.94],[142.18,50.95],[142.14,49.62],[141.9,48.86],[142.02,47.78],[141.91,46.81],[142.09,45.97],[142.75,46.74],[143.51,46.14],[143.53,46.84],[142.56,47.86],[143.17,49.31],[144.65,48.98],[143.65,50.75]]],[[[-6.79,52.26],[-6.03,53.15],[-6.2,53.87],[-5.66,54.55],[-6.73,55.17],[-7.57,55.13],[-8.33,54.66],[-9.69,53.88],[-9.17,52.86],[-9.98,51.82],[-8.56,51.67],[-6.79,52.26]]],[[[12.69,55.61],[12.37,56.11],[10.9,55.78],[11.04,55.36],[12.09,54.8],[12.69,55.61]]],[[[-153.01,57.12],[-152.14,57.59],[-152.56,57.9],[-153.23,57.97],[-153.76,57.82],[-154.67,57.46],[-154.52,56.99],[-154.01,56.73],[-153.01,57.12]]],[[[-3.01,58.64],[-4.21,58.55],[-5.01,58.63],[-5.79,57.82],[-6.15,56.79],[-5.64,56.28],[-5.59,55.31],[-5.05,55.78],[-4.72,55.51],[-5.08,55.06],[-4.84,54.79],[-3.63,54.62],[-2.95,53.98],[-3.09,53.4],[-4.58,53.5],[-4.77,52.84],[-4.22,52.3],[-5.27,51.99],[-4.98,51.59],[-3.41,51.43],[-4.31,51.21],[-5.78,50.16],[-5.25,49.96],[-4.54,50.34],[-3.62,50.23],[-2.96,50.7],[-2.49,50.5],[-.79,50.77],[.55,50.77],[1.45,51.29],[1.05,51.81],[1.56,52.1],[1.68,52.74],[.47,52.93],[.18,53.33],[-.43,54.46],[-1.11,54.62],[-2.09,55.91],[-3.12,55.97],[-2.22,56.87],[-1.96,57.68],[-3.06,57.69],[-4.07,57.55],[-3.01,58.64]]],[[[-165.58,59.91],[-165.67,60.29],[-166.47,60.38],[-167.46,60.21],[-166.85,59.94],[-166.19,59.75],[-165.58,59.91]]],[[[-79.27,62.16],[-79.52,62.36],[-79.93,62.39],[-80.32,62.09],[-80.36,62.02],[-80.1,61.72],[-79.66,61.63],[-79.27,62.16]]],[[[-81.9,62.71],[-81.88,62.9],[-83.25,62.91],[-83.99,62.45],[-83.77,62.18],[-83.07,62.16],[-81.9,62.71]]],[[[-171.73,63.78],[-171.79,63.41],[-171.55,63.32],[-170.67,63.38],[-170.29,63.19],[-169.53,62.98],[-168.77,63.19],[-168.69,63.3],[-169.68,63.43],[-170.49,63.69],[-171.11,63.59],[-171.73,63.78]]],[[[-85.16,65.66],[-85.88,65.74],[-86.22,64.82],[-86.35,64.04],[-87.22,63.54],[-85.87,63.64],[-85.52,63.05],[-84.1,63.57],[-83.11,64.1],[-82.55,63.65],[-80.99,63.41],[-80.1,63.73],[-80.82,64.06],[-81.55,63.98],[-81.64,64.46],[-82.79,64.77],[-83.88,65.11],[-84.46,65.37],[-84.98,65.22],[-85.16,65.66]]],[[[-14.51,66.46],[-16.17,66.53],[-17.8,65.99],[-19.06,66.28],[-20.58,65.73],[-22.13,66.41],[-23.65,66.26],[-24.33,65.61],[-22.23,65.38],[-22.18,65.08],[-23.96,64.89],[-21.78,64.4],[-22.76,63.96],[-19.97,63.64],[-18.66,63.5],[-17.79,63.68],[-14.91,64.36],[-13.61,65.13],[-14.74,65.81],[-14.51,66.46]]],[[[-75.87,67.15],[-75.22,67.44],[-75.1,67.58],[-75.11,68.01],[-75.9,68.29],[-76.81,68.15],[-77.24,67.59],[-76.99,67.1],[-75.87,67.15]]],[[[-175.01,66.58],[-174.93,67.21],[-177.55,68.2],[-180,68.96],[-180,64.98],[-179.43,65.4],[-179.88,65.87],[-178.69,66.11],[-178.9,65.74],[-178.36,65.39],[-177.22,65.52],[-176.21,65.36],[-175.98,64.92],[-174.65,64.63],[-173.89,64.28],[-172.96,64.25],[-172.56,64.46],[-172.53,65.44],[-170.89,65.54],[-169.9,65.98],[-171.86,66.91],[-174.57,67.06],[-174.34,66.34],[-175.01,66.58]]],[[[-95.65,69.11],[-96.26,69.49],[-96.56,69.68],[-97.16,69.86],[-98.22,70.14],[-98.92,69.71],[-99.8,69.4],[-98.43,68.95],[-97.62,69.06],[-96.27,68.76],[-95.65,69.11]]],[[[180,70.83],[180,71.52],[178.73,71.1],[178.9,70.78],[180,70.83]]],[[[-178.69,70.89],[-177.66,71.13],[-177.58,71.27],[-179.02,71.56],[-179.87,71.56],[-180,71.52],[-180,70.83],[-178.69,70.89]]],[[[-90.55,69.5],[-92.41,69.7],[-91.52,70.19],[-92.88,71.32],[-93.89,71.76],[-95.21,71.92],[-96.39,71.19],[-96.47,70.09],[-95.3,69.69],[-94.23,69.07],[-94.68,68.06],[-95.49,68.09],[-96.13,67.29],[-96.12,68.24],[-97.67,68.58],[-98.56,68.4],[-98.44,67.78],[-99.9,67.81],[-101.45,67.65],[-103.22,68.1],[-104.34,68.02],[-105.34,68.56],[-106.15,68.8],[-106.95,68.7],[-108.17,68.65],[-108.81,68.31],[-107.79,67.89],[-108.88,67.38],[-109.95,67.98],[-110.8,67.81],[-113.5,67.69],[-115.3,67.9],[-113.9,68.4],[-115.25,68.91],[-116.23,68.84],[-117.6,69.01],[-119.94,69.38],[-121.47,69.8],[-122.68,69.86],[-123.06,69.56],[-124.29,69.4],[-124.42,70.16],[-125.76,69.48],[-127.45,70.38],[-128.14,70.48],[-128.36,70.01],[-129.11,69.78],[-129.79,70.19],[-131.43,69.94],[-132.93,69.51],[-134.41,69.63],[-135.63,69.32],[-136.5,68.9],[-137.55,68.99],[-139.12,69.47],[-140.99,69.71],[-142.07,69.85],[-143.59,70.15],[-144.92,69.99],[-145.69,70.12],[-147.61,70.21],[-149.72,70.53],[-150.74,70.43],[-152.27,70.6],[-152.21,70.83],[-153.9,70.89],[-154.34,70.7],[-155.07,71.15],[-156.58,71.36],[-158.12,70.82],[-159.04,70.89],[-160.93,70.45],[-161.91,70.33],[-162.93,69.86],[-163.17,69.37],[-164.43,68.92],[-166.2,68.88],[-166.76,68.36],[-165.39,68.04],[-164.43,67.62],[-163.72,67.12],[-162.49,66.74],[-161.68,66.12],[-163.79,66.08],[-163.65,66.58],[-164.47,66.58],[-166.71,66.09],[-168.11,65.67],[-166.84,65.09],[-166.43,64.69],[-164.96,64.45],[-163.55,64.56],[-162.76,64.34],[-162.45,64.56],[-161.39,64.78],[-160.78,64.79],[-161.52,64.4],[-160.96,64.22],[-160.77,63.77],[-161.53,63.46],[-162.26,63.54],[-163.07,63.06],[-163.75,63.22],[-164.56,63.15],[-164.92,62.63],[-165.73,62.08],[-166.12,61.5],[-165.35,61.07],[-165.35,60.51],[-164.66,60.27],[-163.82,59.8],[-162.52,59.99],[-161.87,59.63],[-162.05,59.27],[-161.97,58.67],[-161.35,58.67],[-160.36,59.07],[-159.98,58.57],[-159.71,58.93],[-159.06,58.42],[-158.52,58.79],[-158.19,58.62],[-157.04,58.92],[-157.55,58.33],[-157.72,57.57],[-158.46,57.22],[-158.68,57.02],[-160.07,56.42],[-160.56,56.01],[-161.8,55.9],[-162.87,55.35],[-163.85,55.04],[-164.94,54.57],[-164.79,54.4],[-163.07,54.69],[-162.24,55.02],[-161.22,55.36],[-160.29,55.64],[-159.6,55.57],[-158.43,55.99],[-158.12,56.46],[-156.56,56.98],[-156.31,57.42],[-155.31,57.73],[-154.23,58.15],[-153.29,58.86],[-154.02,59.35],[-152.58,60.06],[-151.9,60.73],[-150.62,61.28],[-150.35,61.03],[-151.41,60.73],[-151.86,59.75],[-151.72,59.16],[-150.61,59.37],[-149.73,59.71],[-148.57,59.91],[-148.02,59.98],[-148.22,60.67],[-147.11,60.88],[-145.93,60.46],[-143.96,60],[-142.57,60.08],[-140.83,59.73],[-139.87,59.54],[-137.8,58.5],[-136.63,58.21],[-135.04,58.19],[-134.08,58.12],[-133.54,57.18],[-132.25,56.37],[-131.97,55.5],[-131.09,55.18],[-130.54,54.8],[-130.51,54.29],[-129.31,53.56],[-129.13,52.76],[-127.85,52.33],[-127.99,51.72],[-127.44,50.83],[-125.62,50.42],[-124.91,49.98],[-122.97,49],[-122.84,49],[-122.5,48.18],[-122.34,47.36],[-122.59,47.1],[-123.12,48.04],[-124.57,48.38],[-124.69,48.18],[-124.4,47.72],[-124.08,46.86],[-123.9,45.52],[-124.14,43.71],[-124.53,42.77],[-124.21,42],[-124.18,41.14],[-124.4,40.31],[-123.87,39.77],[-123.73,38.95],[-122.95,38.11],[-122.51,37.78],[-122.55,37.55],[-121.71,36.16],[-120.74,35.16],[-120.62,34.61],[-120.37,34.45],[-119.44,34.35],[-119.08,34.08],[-118.52,34.03],[-118.41,33.74],[-117.94,33.62],[-117.3,33.05],[-117.13,32.54],[-116.72,31.64],[-116.26,30.84],[-115.89,30.18],[-115.52,29.56],[-114.93,29.28],[-114.16,28.57],[-114.2,28.12],[-114.57,27.74],[-114.98,27.8],[-115.06,27.72],[-114.47,27.14],[-113.85,26.9],[-113.6,26.64],[-113.46,26.77],[-112.78,26.32],[-112.3,26.01],[-112.15,25.47],[-112.18,24.74],[-111.67,24.48],[-110.95,24],[-110.29,23.43],[-110.03,22.82],[-109.85,22.82],[-109.43,23.19],[-109.41,23.36],[-109.77,23.81],[-110.17,24.27],[-110.66,24.3],[-110.71,24.83],[-110.99,25.29],[-111.28,25.73],[-111.62,26.66],[-112.24,27.17],[-112.46,27.53],[-112.76,27.78],[-112.96,28.43],[-113.14,28.41],[-113.27,28.75],[-113.42,28.83],[-113.59,29.06],[-114.33,29.75],[-114.67,30.16],[-114.77,30.91],[-114.94,31.39],[-114.78,31.8],[-114.21,31.52],[-113.87,31.57],[-113.15,31.17],[-113.16,30.79],[-112.81,30.02],[-112.27,29.27],[-112.23,28.95],[-111.76,28.47],[-111.18,27.94],[-110.64,27.86],[-110.39,27.16],[-109.8,26.68],[-109.29,26.44],[-109.44,25.82],[-109.26,25.58],[-108.4,25.17],[-107.92,24.55],[-106.91,23.77],[-106.03,22.77],[-105.69,22.27],[-105.6,21.87],[-105.27,21.42],[-105.27,21.08],[-105.5,20.82],[-105.4,20.53],[-105.73,20.43],[-105.49,19.95],[-104.99,19.32],[-103.92,18.75],[-103.5,18.29],[-102.48,17.98],[-101.92,17.92],[-101.67,17.65],[-100.83,17.17],[-99.7,16.71],[-98.95,16.57],[-98.01,16.11],[-97.26,15.92],[-96.56,15.65],[-96.05,15.75],[-95.25,16.13],[-94.69,16.2],[-93.88,15.94],[-93.36,15.62],[-92.23,14.54],[-91.69,14.13],[-91.23,13.93],[-90.61,13.91],[-90.1,13.74],[-89.81,13.52],[-89.26,13.46],[-88.84,13.26],[-88.48,13.16],[-87.9,13.15],[-87.79,13.38],[-87.49,13.3],[-87.32,12.98],[-87.39,12.91],[-87.56,13.06],[-87.67,12.91],[-87.17,12.46],[-86.75,12.14],[-86.53,11.81],[-86.06,11.4],[-85.71,11.09],[-85.94,10.9],[-85.66,10.75],[-85.79,10.44],[-85.8,10.13],[-85.66,9.93],[-85.34,9.83],[-85.11,9.56],[-84.91,9.8],[-84.98,10.09],[-84.71,9.91],[-84.65,9.62],[-84.3,9.49],[-83.91,9.29],[-83.63,9.05],[-83.6,8.83],[-83.71,8.66],[-83.51,8.45],[-82.97,8.23],[-82.85,8.07],[-82.82,8.29],[-82.39,8.29],[-82.13,8.18],[-81.72,8.11],[-81.52,7.71],[-81.19,7.65],[-81.06,7.82],[-80.89,7.22],[-80.42,7.27],[-80.28,7.42],[-80,7.55],[-80.48,8.09],[-80.38,8.3],[-80.16,8.33],[-79.76,8.58],[-79.56,8.93],[-79.12,9],[-78.62,8.72],[-78.44,8.39],[-78.18,8.32],[-78.43,8.05],[-78.21,7.51],[-77.88,7.22],[-77.48,6.69],[-77.32,5.85],[-77.53,5.58],[-77.31,4.67],[-77.5,4.09],[-77.13,3.85],[-77.51,3.33],[-77.93,2.7],[-78.43,2.63],[-78.66,2.27],[-78.62,1.77],[-78.99,1.69],[-78.86,1.38],[-79.54,.98],[-80.09,.77],[-80.02,.36],[-80.4,-.28],[-80.58,-.91],[-80.93,-1.06],[-80.76,-1.97],[-80.97,-2.25],[-80.37,-2.69],[-79.99,-2.22],[-79.77,-2.66],[-80.3,-3.4],[-81.1,-4.04],[-81.41,-4.74],[-80.93,-5.69],[-81.25,-6.14],[-80.54,-6.54],[-79.76,-7.19],[-79.45,-7.93],[-79.04,-8.39],[-78.09,-10.38],[-77.11,-12.22],[-76.26,-13.53],[-76.42,-13.82],[-76.01,-14.65],[-75.24,-15.27],[-73.44,-16.36],[-71.46,-17.36],[-71.38,-17.77],[-70.37,-18.35],[-70.16,-19.76],[-70.09,-21.39],[-70.4,-23.63],[-70.72,-25.71],[-70.91,-27.64],[-71.49,-28.86],[-71.37,-30.1],[-71.67,-30.92],[-71.44,-32.42],[-71.86,-33.91],[-72.55,-35.51],[-73.17,-37.12],[-73.59,-37.16],[-73.51,-38.28],[-73.22,-39.26],[-73.68,-39.94],[-74.02,-41.79],[-74.33,-43.22],[-73.7,-43.37],[-73.39,-42.12],[-72.72,-42.38],[-73.24,-44.45],[-74.35,-44.1],[-74.69,-45.76],[-75.64,-46.65],[-74.13,-46.94],[-75.18,-47.71],[-75.61,-48.67],[-75.48,-50.38],[-74.98,-51.04],[-75.26,-51.63],[-74.95,-52.26],[-73.7,-52.84],[-72.56,-53.53],[-71.43,-53.86],[-71.01,-53.83],[-70.85,-52.9],[-69.94,-52.54],[-69.46,-52.29],[-68.57,-52.3],[-68.15,-52.35],[-68.82,-51.77],[-69.14,-50.73],[-68.73,-50.26],[-67.82,-49.87],[-67.17,-48.7],[-65.99,-48.13],[-65.64,-47.24],[-66.6,-47.03],[-67.58,-46.3],[-67.29,-45.55],[-66.51,-45.04],[-65.57,-45.04],[-65.33,-44.5],[-65.18,-43.5],[-64.38,-42.87],[-63.46,-42.56],[-63.76,-42.04],[-64.3,-42.36],[-64.98,-42.06],[-65.12,-41.06],[-64.73,-40.8],[-63.77,-41.17],[-62.75,-41.03],[-62.15,-40.68],[-62.33,-40.17],[-62.13,-39.42],[-62.34,-38.83],[-61.24,-38.93],[-59.23,-38.72],[-57.75,-38.18],[-56.79,-36.9],[-56.74,-36.41],[-57.36,-35.98],[-57.23,-35.29],[-58.5,-34.43],[-58.43,-33.91],[-57.82,-34.46],[-57.14,-34.43],[-56.22,-34.86],[-55.67,-34.75],[-54.94,-34.95],[-53.81,-34.4],[-53.37,-33.77],[-52.71,-33.2],[-52.26,-32.25],[-51.58,-31.78],[-50.7,-30.98],[-49.59,-29.22],[-48.89,-28.67],[-48.66,-28.19],[-48.47,-27.18],[-48.64,-26.62],[-48.5,-25.88],[-47.65,-24.89],[-46.47,-24.09],[-45.35,-23.8],[-44.65,-23.35],[-43.07,-22.97],[-41.99,-22.97],[-41.75,-22.37],[-40.94,-21.94],[-40.77,-20.9],[-39.76,-19.6],[-39.58,-18.26],[-39.27,-17.87],[-39.16,-17.21],[-38.88,-15.67],[-38.95,-13.79],[-38.67,-13.06],[-38.42,-13.04],[-37.68,-12.17],[-37.05,-11.04],[-35.64,-9.65],[-35.13,-9],[-34.73,-7.34],[-34.9,-6.74],[-35.24,-5.46],[-35.6,-5.15],[-36.45,-5.11],[-37.22,-4.82],[-38.5,-3.7],[-39.98,-2.87],[-41.47,-2.91],[-43.42,-2.38],[-44.58,-2.69],[-44.42,-2.14],[-44.91,-1.55],[-46.57,-.94],[-47.82,-.58],[-48.58,-1.24],[-48.62,-.24],[-50.39,-.08],[-50.7,.22],[-49.95,1.05],[-49.97,1.74],[-50.51,1.9],[-51.07,3.65],[-51.32,4.2],[-51.66,4.16],[-51.82,4.57],[-52.88,5.41],[-53.62,5.65],[-53.96,5.76],[-55.03,6.03],[-55.84,5.95],[-55.95,5.77],[-57.15,5.97],[-57.54,6.32],[-58.08,6.81],[-58.45,6.83],[-58.48,7.35],[-59.1,8],[-59.76,8.37],[-60.15,8.6],[-60.67,8.58],[-60.83,9.38],[-61.59,9.87],[-62.39,9.95],[-62.73,10.42],[-61.88,10.72],[-63.08,10.7],[-64.32,10.64],[-64.33,10.39],[-64.89,10.08],[-65.66,10.2],[-66.23,10.65],[-67.3,10.55],[-68.19,10.55],[-68.23,10.89],[-68.88,11.44],[-69.58,11.46],[-69.94,12.16],[-70.29,11.85],[-70.16,11.38],[-71.4,10.97],[-71.35,10.21],[-71.04,9.86],[-71.26,9.14],[-71.7,9.07],[-72.07,9.87],[-71.63,10.45],[-71.62,10.97],[-71.95,11.42],[-71.36,11.54],[-71.33,11.78],[-71.14,12.11],[-71.4,12.38],[-71.75,12.44],[-72.24,11.96],[-72.63,11.73],[-73.41,11.23],[-74.2,11.31],[-74.28,11.1],[-74.91,11.08],[-75.48,10.62],[-75.66,9.77],[-75.67,9.44],[-76.09,9.34],[-76.84,8.64],[-77.35,8.67],[-77.73,8.95],[-78.06,9.25],[-78.5,9.42],[-79.06,9.45],[-79.02,9.55],[-79.57,9.61],[-79.91,9.31],[-80.52,9.11],[-80.95,8.86],[-81.44,8.79],[-81.71,9.03],[-81.81,8.95],[-82.21,9],[-82.19,9.21],[-82.55,9.57],[-83.02,9.99],[-83.4,10.4],[-83.66,10.94],[-83.81,11.1],[-83.86,11.37],[-83.65,11.63],[-83.72,11.89],[-83.63,12.32],[-83.47,12.42],[-83.5,12.87],[-83.55,13.13],[-83.52,13.57],[-83.41,13.97],[-83.18,14.31],[-83.28,14.68],[-83.23,14.9],[-83.15,15],[-83.41,15.27],[-83.77,15.42],[-84.06,15.65],[-84.37,15.84],[-84.53,15.86],[-84.98,16],[-85.18,15.91],[-85.44,15.89],[-85.68,15.95],[-86,16.01],[-86.12,15.89],[-86.44,15.78],[-86.9,15.76],[-87.37,15.85],[-87.52,15.8],[-87.62,15.88],[-87.9,15.86],[-88.12,15.69],[-88.22,15.73],[-88.52,15.86],[-88.6,15.71],[-88.93,15.89],[-88.73,16.23],[-88.55,16.27],[-88.36,16.53],[-88.24,17.04],[-88.3,17.13],[-88.2,17.49],[-88.29,17.64],[-88.12,18.08],[-88.11,18.35],[-88.3,18.35],[-88.3,18.5],[-88.09,18.52],[-87.84,18.26],[-87.59,19.04],[-87.44,19.47],[-87.62,19.65],[-87.38,20.26],[-86.85,20.85],[-86.81,21.33],[-87.05,21.54],[-87.66,21.46],[-88.54,21.49],[-89.6,21.26],[-90.28,21],[-90.45,20.71],[-90.53,19.87],[-90.77,19.28],[-91.41,18.88],[-92.04,18.7],[-92.79,18.52],[-93.55,18.42],[-94.43,18.14],[-94.84,18.56],[-95.9,18.83],[-96.29,19.32],[-96.53,19.89],[-97.19,20.64],[-97.39,21.41],[-97.7,21.9],[-97.87,22.44],[-97.78,22.93],[-97.7,24.27],[-97.53,24.99],[-97.14,25.87],[-97.33,26.21],[-97.38,26.69],[-97.37,27.38],[-97.14,27.83],[-96.59,28.31],[-95.6,28.74],[-94.69,29.48],[-93.85,29.71],[-93.23,29.78],[-92.5,29.55],[-91.63,29.68],[-90.88,29.15],[-90.15,29.12],[-89.78,29.31],[-89.41,29.16],[-89.22,29.29],[-89.43,29.49],[-89.41,29.89],[-89.6,30.18],[-89.18,30.32],[-88.42,30.38],[-87.53,30.27],[-86.4,30.4],[-85.77,30.15],[-85.29,29.69],[-85.11,29.64],[-84.1,30.09],[-83.71,29.94],[-82.93,29.1],[-82.65,28.55],[-82.86,27.89],[-82.71,27.5],[-82.24,26.73],[-81.71,25.87],[-81.33,25.64],[-81.17,25.2],[-80.68,25.08],[-80.38,25.21],[-80.13,25.82],[-80.09,26.21],[-80.06,26.88],[-80.53,28.04],[-80.54,28.47],[-80.98,29.18],[-81.31,30.04],[-81.49,30.73],[-81.34,31.44],[-80.86,32.03],[-80.3,32.51],[-79.2,33.16],[-79.06,33.49],[-78.55,33.86],[-78.05,33.93],[-77.4,34.51],[-76.36,34.81],[-75.73,35.55],[-75.87,36.55],[-75.97,36.9],[-76.26,36.97],[-76.3,37.92],[-76.96,38.23],[-76.33,38.08],[-76.54,38.72],[-76.35,39.15],[-76.23,38.32],[-75.72,37.94],[-76.03,37.26],[-75.94,37.22],[-75.38,38.02],[-75.06,38.4],[-75.08,38.78],[-75.32,38.96],[-75.53,39.5],[-75.2,39.25],[-74.98,39.2],[-74.91,38.94],[-74.18,39.71],[-73.96,40.43],[-74.26,40.47],[-73.95,40.75],[-73.98,40.63],[-73.34,40.63],[-71.95,40.93],[-72.24,41.12],[-73.71,40.93],[-72.88,41.22],[-72.29,41.27],[-71.86,41.32],[-71.12,41.49],[-70.64,41.48],[-69.97,41.64],[-69.88,41.92],[-70.18,42.15],[-70.08,41.78],[-70.49,41.81],[-70.83,42.34],[-70.81,42.87],[-70.69,43.03],[-70.12,43.68],[-69.06,43.98],[-68.03,44.33],[-66.96,44.81],[-67.14,45.14],[-66.03,45.26],[-64.43,45.29],[-66.16,44.47],[-66.12,43.62],[-65.36,43.55],[-64.25,44.27],[-63.25,44.67],[-61.04,45.27],[-59.8,45.92],[-60.45,46.28],[-60.52,47.01],[-61.52,45.88],[-63.17,45.74],[-64.47,46.24],[-64.8,46.99],[-65.12,48.07],[-64.17,48.74],[-65.06,49.23],[-66.55,49.13],[-68.65,48.3],[-70.26,46.99],[-71.1,46.82],[-69.95,47.74],[-68.51,49.07],[-67.24,49.51],[-66.4,50.23],[-65.36,50.3],[-63.86,50.29],[-61.72,50.08],[-60.03,50.24],[-58.77,51.06],[-57.13,51.42],[-56.41,51.77],[-55.68,52.15],[-55.76,53.27],[-56.16,53.65],[-56.94,53.78],[-57.33,54.63],[-57.98,54.95],[-59.57,55.2],[-60.47,55.78],[-61.8,56.34],[-61.4,56.97],[-62.5,58.17],[-63.8,59.44],[-64.58,60.34],[-65.25,59.87],[-66.2,58.77],[-67.65,58.21],[-68.37,58.8],[-69.29,58.96],[-69.62,60.22],[-69.59,61.06],[-71.37,61.14],[-71.68,61.53],[-72.91,62.11],[-73.84,62.44],[-74.67,62.18],[-75.7,62.28],[-77.41,62.55],[-78.11,62.32],[-77.77,60.76],[-77.34,59.85],[-78.52,58.8],[-77.3,58.05],[-76.62,57.2],[-76.54,56.53],[-77.1,55.84],[-78.23,55.14],[-79.83,54.67],[-79.12,54.14],[-78.6,52.56],[-79.14,51.53],[-79.91,51.21],[-81.4,52.16],[-82.12,53.28],[-82.44,54.28],[-82.27,55.15],[-83.36,55.24],[-85.01,55.3],[-86.07,55.72],[-87.32,56],[-88.04,56.47],[-89.04,56.85],[-90.9,57.28],[-92.3,57.09],[-92.76,57.85],[-93.22,58.78],[-94.68,58.95],[-94.63,60.11],[-94.24,60.9],[-93.16,62.02],[-91.93,62.84],[-90.77,62.96],[-90.7,63.61],[-89.91,64.03],[-88.48,64.1],[-87.32,64.78],[-87.03,65.21],[-86.07,66.06],[-85.77,66.56],[-84.74,66.26],[-83.34,66.41],[-81.39,67.11],[-81.26,67.6],[-81.96,68.13],[-81.22,68.67],[-81.28,69.16],[-82.62,69.66],[-84.1,69.81],[-85.52,69.88],[-85.58,68.78],[-86.31,67.92],[-87.35,67.2],[-88.32,67.87],[-88.02,68.62],[-89.22,69.26],[-90.55,68.48],[-90.55,69.5]]],[[[-114.17,73.12],[-115.19,73.31],[-117.87,72.71],[-118.56,72.31],[-119.4,71.56],[-117.66,71.3],[-116.11,71.31],[-118.43,70.91],[-117.9,70.54],[-116.49,70.52],[-114.35,70.6],[-112.42,70.37],[-113.72,70.19],[-115.13,70.24],[-116.67,70.07],[-117.34,69.96],[-116.11,69.17],[-115.22,69.28],[-113.85,69.01],[-113.31,68.54],[-111.97,68.6],[-109,68.78],[-107.12,69.12],[-105.96,69.18],[-104.24,68.91],[-102.43,68.75],[-102.09,69.12],[-102.73,69.5],[-101.09,69.58],[-100.98,70.02],[-102.79,70.5],[-104.46,70.99],[-104.77,71.7],[-105.4,72.67],[-106.52,73.08],[-107.52,73.24],[-108.4,73.09],[-107.69,72.07],[-108.19,71.65],[-109.01,72.63],[-109.92,72.96],[-111.05,72.45],[-112.44,72.96],[-114.67,72.65],[-114.17,73.12]]],[[[-104.5,73.42],[-105.26,73.64],[-106.6,73.6],[-106.94,73.46],[-105.38,72.76],[-104.5,73.42]]],[[[-76.34,73.1],[-78.06,73.65],[-80.35,73.76],[-80.83,73.69],[-80.88,73.33],[-79.78,72.8],[-79.49,72.74],[-78.39,72.88],[-77.31,72.86],[-76.25,72.83],[-76.34,73.1]]],[[[-86.56,73.16],[-85.83,73.8],[-88.41,73.54],[-89.44,73.13],[-90.21,72.24],[-89.89,71.22],[-88.47,71.22],[-89.51,70.76],[-88.68,70.41],[-87.06,70.26],[-84.94,69.97],[-81.31,69.74],[-79.49,69.87],[-78.96,70.17],[-78.17,69.83],[-77.29,69.77],[-76.23,69.15],[-76.87,68.89],[-74.84,68.55],[-73.31,68.07],[-72.93,67.73],[-72.65,67.28],[-73.94,66.31],[-74.29,65.81],[-73.96,65.45],[-76.02,65.33],[-77.9,65.31],[-78.56,64.57],[-77.71,64.23],[-74.82,64.39],[-74.83,64.68],[-73.38,64.19],[-71.89,63.68],[-72.24,63.4],[-71.02,62.91],[-68.88,62.33],[-66.17,61.93],[-66.33,62.28],[-67.37,62.88],[-68.78,63.75],[-66.28,62.95],[-65.01,62.67],[-64.67,63.39],[-65.32,64.38],[-65.73,64.65],[-67.09,65.11],[-68.14,65.69],[-68.02,66.26],[-66.72,66.39],[-65.15,65.43],[-63.92,65],[-62.16,66.16],[-61.85,66.86],[-63.42,66.93],[-64.86,67.85],[-66.45,68.07],[-68.81,68.72],[-66.97,69.19],[-67.91,70.12],[-68.79,70.53],[-71.2,70.92],[-72.24,71.56],[-74.1,71.33],[-74.23,71.77],[-75.61,72.24],[-77.82,72.75],[-78.77,72.35],[-80.75,72.06],[-80.6,72.72],[-82.32,73.75],[-84.85,73.34],[-85.77,72.53],[-86.56,73.16]]],[[[-100.36,73.84],[-101.54,73.36],[-100.44,72.71],[-102.48,72.83],[-102.5,72.51],[-100.01,71.74],[-99.32,71.36],[-98.36,71.27],[-96.72,71.66],[-96.54,72.56],[-98.05,72.99],[-97.12,73.47],[-97.38,73.76],[-99.16,73.63],[-100.36,73.84]]],[[[143.6,73.21],[143.48,73.48],[142.06,73.86],[140.81,73.77],[139.86,73.37],[140.04,73.32],[142.09,73.21],[143.6,73.21]]],[[[-93.2,72.77],[-92,72.97],[-90.51,73.86],[-92.42,74.1],[-94.5,74.13],[-95.5,73.86],[-96.02,73.44],[-96.03,72.94],[-95.41,72.06],[-94.27,72.02],[-93.2,72.77]]],[[[-120.46,71.4],[-120.46,71.82],[-119.22,72.52],[-116.77,73.22],[-115.51,73.48],[-116.58,73.9],[-117.56,74.19],[-120.11,74.24],[-121.54,74.45],[-124.92,74.29],[-123.94,73.68],[-124.81,73.02],[-125.59,72.19],[-125.93,71.87],[-123.62,71.34],[-123.09,70.9],[-120.46,71.4]]],[[[150.73,75.08],[148.22,75.35],[146.36,75.5],[146.12,75.17],[147.98,74.78],[149.58,74.69],[150.73,75.08]]],[[[-93.61,74.98],[-93.98,75.3],[-94.85,75.65],[-96.29,75.38],[-96.82,74.93],[-95.61,74.67],[-94.16,74.59],[-93.61,74.98]]],[[[145.09,75.56],[141.47,76.09],[138.83,76.14],[137.51,75.95],[136.97,75.26],[138.96,74.61],[140.61,74.85],[144.3,74.82],[145.09,75.56]]],[[[-98.5,76.72],[-98.58,76.59],[-99.98,76.65],[-101.49,76.31],[-102.57,76.34],[-102.5,75.56],[-100.86,75.64],[-100.88,75.06],[-99.81,74.9],[-98.16,75],[-97.7,75.74],[-97.74,76.26],[-98.5,76.72]]],[[[-108.21,76.2],[-108.55,76.68],[-109.58,76.79],[-110.5,76.43],[-109.07,75.47],[-110.81,75.55],[-112.59,76.14],[-115.4,76.48],[-116.35,76.2],[-117.71,75.22],[-116.31,75.04],[-111.79,75.16],[-113.87,74.72],[-113.74,74.39],[-112.22,74.42],[-109.7,74.85],[-106.31,75.01],[-105.7,75.48],[-105.88,75.97],[-106.93,76.01],[-107.82,75.85],[-108.21,76.2]]],[[[57.54,70.72],[55.62,71.54],[55.42,72.37],[56.99,73.33],[58.48,74.31],[61.58,75.26],[64.64,75.74],[68.18,76.23],[68.85,76.54],[68.16,76.94],[66.21,76.81],[64.5,76.44],[61.17,76.25],[57.87,75.61],[55.63,75.08],[55.9,74.63],[53.51,73.75],[54.43,73.63],[52.44,72.77],[52.48,72.23],[51.46,72.01],[51.6,71.47],[53.41,71.21],[53.68,70.76],[56.94,70.63],[57.54,70.72]]],[[[-94.68,77.1],[-96.75,77.16],[-97.12,76.75],[-95.96,76.44],[-93.89,76.32],[-92.89,75.88],[-92.77,75.39],[-92.42,74.84],[-89.76,74.52],[-88.15,74.39],[-86.1,74.41],[-83.23,74.56],[-81.95,74.44],[-80.46,74.66],[-79.83,74.92],[-80.06,75.34],[-81.13,75.71],[-82.75,75.78],[-84.79,75.7],[-86.38,75.48],[-87.84,75.57],[-89.19,75.61],[-89.82,75.85],[-90.97,76.07],[-90.74,76.45],[-91.61,76.78],[-93.57,76.78],[-94.68,77.1]]],[[[-116.2,77.65],[-117.57,77.5],[-119.1,77.51],[-121.16,76.86],[-122.85,76.12],[-121.5,75.9],[-119.9,76.05],[-118.04,76.48],[-117.11,76.53],[-116.34,76.88],[-116.2,77.65]]],[[[106.97,76.97],[104.71,77.13],[106.07,77.37],[104.35,77.7],[101.99,77.29],[101.04,76.86],[100.76,76.43],[98.92,76.45],[96.68,75.92],[95.86,76.14],[93.23,76.05],[92.9,75.77],[90.26,75.64],[88.32,75.14],[87.17,75.12],[86.01,74.46],[86.82,73.94],[84.66,73.81],[82.25,73.85],[80.51,73.65],[80.61,72.58],[81.5,71.75],[79.65,72.32],[77.58,72.27],[75.9,71.87],[76.36,71.15],[75.29,71.34],[75.68,72.3],[75.16,72.86],[74.66,72.83],[74.89,72.12],[73.1,71.45],[74.4,70.63],[73.6,69.63],[73.84,69.07],[74.94,68.99],[74.47,68.33],[75.05,67.76],[74.19,67.28],[73.92,66.79],[72.82,66.53],[72.42,66.17],[71.28,66.32],[73.24,67.74],[73.67,68.41],[72.56,69.02],[72.79,70.39],[72.47,71.09],[71.85,71.41],[72.8,72.22],[72.59,72.78],[69.94,73.04],[69.2,72.84],[68.54,71.93],[66.69,71.03],[66.72,70.71],[67.26,69.93],[66.93,69.45],[68.14,69.36],[68.16,69.14],[69.18,68.62],[68.51,68.09],[64.89,69.23],[63.5,69.55],[60.55,69.85],[60.03,69.52],[61.08,68.94],[59.94,68.28],[58.8,68.88],[57.32,68.47],[55.44,68.44],[54.73,68.1],[53.49,68.2],[54.47,68.81],[53.72,68.86],[50.23,68],[48.14,67.52],[47.89,66.88],[46.35,66.67],[45.56,67.01],[45.56,67.57],[46.82,67.69],[46.25,68.25],[43.45,68.57],[44.19,67.95],[43.7,67.35],[44.53,66.76],[43.95,66.07],[43.02,66.42],[42.09,66.48],[39.76,65.5],[40.44,64.76],[39.59,64.52],[37.18,65.14],[36.52,64.78],[37.14,64.33],[37.01,63.85],[36.23,64.11],[34.94,64.41],[34.81,65.9],[33.18,66.63],[33.92,66.76],[38.38,66],[40.02,66.27],[41.13,66.79],[41.06,67.46],[40.29,67.93],[36.51,69.06],[33.78,69.3],[32.13,69.91],[31.1,69.56],[30.01,70.19],[31.29,70.45],[28.17,71.19],[26.37,70.99],[24.55,71.03],[23.02,70.2],[21.38,70.26],[19.18,69.82],[16.44,68.56],[14.76,67.81],[12.36,65.88],[10.53,64.49],[8.55,63.45],[5.91,62.61],[4.99,61.97],[5.31,59.66],[5.67,58.59],[7.05,58.08],[8.38,58.31],[10.36,59.47],[11.03,58.86],[11.79,57.44],[12.63,56.31],[12.94,55.36],[14.1,55.41],[14.67,56.2],[15.88,56.1],[16.45,57.04],[16.83,58.72],[17.87,58.95],[18.79,60.08],[17.83,60.64],[17.12,61.34],[17.85,62.75],[19.78,63.61],[21.37,64.41],[21.21,65.03],[22.18,65.72],[23.9,66.01],[25.29,65.53],[25.4,65.11],[24.73,64.9],[22.44,63.82],[21.54,63.19],[21.06,62.61],[21.54,61.71],[21.32,60.72],[22.29,60.39],[22.87,59.85],[24.5,60.06],[26.26,60.42],[28.07,60.5],[29.12,60.03],[27.98,59.48],[26.95,59.45],[25.86,59.61],[24.6,59.47],[23.34,59.19],[23.43,58.61],[24.06,58.26],[24.43,58.38],[24.31,57.79],[24.12,57.03],[23.32,57.01],[22.52,57.75],[21.58,57.41],[21.09,56.78],[21.06,56.03],[21.27,55.19],[19.89,54.87],[19.66,54.43],[18.7,54.44],[18.62,54.68],[17.62,54.85],[16.36,54.51],[14.8,54.05],[14.12,53.76],[13.65,54.08],[12.52,54.47],[11.96,54.2],[10.94,54.01],[10.95,54.36],[9.94,54.6],[9.92,54.98],[9.65,55.47],[10.37,56.19],[10.67,56.08],[10.91,56.46],[10.37,56.61],[10.25,56.89],[10.55,57.22],[10.58,57.73],[9.78,57.45],[9.42,57.17],[8.54,57.11],[8.26,56.81],[8.09,56.54],[8.12,55.52],[8.53,54.96],[8.57,54.4],[8.8,54.02],[8.12,53.53],[7.94,53.75],[7.1,53.69],[6.91,53.48],[6.07,53.51],[4.71,53.09],[3.83,51.62],[3.32,51.35],[2.51,51.15],[1.64,50.95],[1.34,50.13],[-.99,49.35],[-1.93,49.78],[-1.62,48.64],[-3.3,48.9],[-4.59,48.68],[-4.49,47.96],[-2.96,47.57],[-2.23,47.06],[-1.19,46.01],[-1.38,44.02],[-1.9,43.42],[-3.52,43.46],[-4.35,43.4],[-5.41,43.57],[-6.75,43.57],[-7.98,43.75],[-9.39,43.03],[-8.98,42.59],[-9.03,41.88],[-8.99,41.54],[-8.79,41.18],[-8.77,40.76],[-8.98,40.16],[-9.05,39.76],[-9.45,39.39],[-9.53,38.74],[-9.29,38.36],[-8.84,38.27],[-8.75,37.65],[-8.9,36.87],[-8.38,36.98],[-7.86,36.84],[-7.45,37.1],[-6.52,36.94],[-6.24,36.37],[-5.87,36.03],[-5.38,35.95],[-5,36.32],[-4.37,36.68],[-3.42,36.66],[-2.15,36.67],[-1.44,37.44],[-.68,37.64],[-.47,38.29],[.11,38.74],[-.28,39.31],[.11,40.12],[.72,40.68],[.81,41.01],[2.09,41.23],[3.04,41.89],[2.99,42.47],[3.1,43.08],[4.56,43.4],[6.53,43.13],[7.44,43.69],[7.85,43.77],[8.43,44.23],[8.89,44.37],[9.7,44.04],[10.2,43.92],[10.51,42.93],[11.19,42.36],[12.11,41.7],[12.89,41.25],[13.63,41.19],[14.06,40.79],[14.7,40.6],[15,40.17],[15.41,40.05],[15.72,39.54],[16.11,38.96],[15.89,38.75],[15.69,38.21],[15.68,37.91],[16.1,37.99],[16.64,38.84],[17.05,38.9],[17.17,39.42],[16.45,39.8],[16.87,40.44],[17.74,40.28],[18.29,39.81],[18.48,40.17],[18.38,40.36],[17.52,40.88],[16.79,41.18],[15.89,41.54],[16.17,41.74],[15.93,41.96],[15.14,41.96],[14.03,42.76],[13.53,43.59],[12.59,44.09],[12.26,44.6],[12.38,44.89],[12.33,45.38],[13.14,45.74],[13.94,45.59],[13.72,45.5],[13.68,45.48],[13.66,45.14],[13.95,44.8],[14.26,45.23],[14.9,45.08],[14.92,44.74],[15.38,44.32],[15.17,44.24],[16.02,43.51],[16.93,43.21],[17.51,42.85],[18.45,42.48],[18.88,42.28],[19.16,41.96],[19.37,41.88],[19.54,41.72],[19.4,41.41],[19.32,40.73],[19.41,40.25],[19.96,39.92],[19.98,39.7],[20.15,39.63],[20.22,39.34],[20.73,38.77],[21.12,38.31],[21.3,37.65],[21.67,36.85],[22.49,36.41],[23.15,36.42],[22.78,37.31],[23.41,37.41],[23.12,37.92],[24.04,37.66],[24.03,38.22],[23.53,38.51],[22.97,38.97],[23.35,39.19],[22.85,39.66],[22.63,40.26],[22.81,40.48],[23.34,39.96],[23.9,39.96],[24.41,40.13],[23.71,40.69],[24.93,40.95],[25.45,40.85],[26.06,40.82],[26.04,40.62],[26.36,40.15],[27.19,40.69],[27.62,41],[28.81,41.05],[28.99,41.3],[28.12,41.62],[28,42.01],[27.67,42.58],[28.04,43.29],[28.56,43.71],[28.84,44.91],[29.14,44.82],[29.63,45.04],[29.6,45.29],[30.38,46.03],[30.75,46.58],[31.68,46.71],[31.74,46.33],[33.3,46.08],[33.59,45.85],[32.63,45.52],[32.45,45.33],[33.55,45.03],[33.33,44.56],[33.88,44.36],[35.24,44.94],[36.33,45.11],[36.53,45.47],[35.51,45.41],[35.02,45.65],[34.96,46.27],[35.82,46.65],[36.76,46.7],[37.43,47.02],[38.22,47.1],[39.12,47.26],[39.15,47.04],[37.67,46.64],[38.23,46.24],[37.4,45.4],[36.68,45.24],[37.54,44.66],[38.68,44.28],[39.96,43.44],[40.32,43.13],[40.88,43.01],[41.45,42.65],[41.7,41.96],[41.55,41.54],[40.37,41.01],[39.51,41.1],[38.35,40.95],[36.91,41.34],[35.17,42.04],[33.51,42.02],[32.35,41.74],[31.15,41.09],[29.24,41.22],[28.82,40.46],[27.28,40.42],[26.17,39.46],[26.8,38.99],[26.32,38.21],[27.05,37.65],[27.64,36.66],[28.73,36.68],[29.7,36.14],[30.39,36.26],[30.62,36.68],[31.7,36.64],[32.51,36.11],[34.03,36.22],[34.71,36.8],[35.55,36.57],[36.16,36.65],[35.78,36.28],[36.15,35.82],[35.91,35.41],[36,34.64],[35.98,34.61],[35.48,33.91],[35.13,33.09],[35.1,33.08],[34.96,32.83],[34.75,32.07],[34.49,31.61],[34.56,31.55],[34.27,31.22],[33.77,30.97],[32.99,31.02],[32.19,31.26],[31.96,30.93],[31.69,31.43],[30.98,31.56],[30.1,31.47],[29.68,31.19],[28.91,30.87],[28.45,31.03],[27.46,31.32],[26.5,31.59],[25.16,31.57],[24.92,31.9],[23.93,32.02],[23.61,32.19],[23.24,32.19],[22.9,32.64],[21.54,32.84],[20.85,32.71],[20.13,32.24],[19.82,31.75],[20.05,30.99],[19.57,30.53],[19.09,30.27],[18.02,30.76],[16.61,31.18],[15.71,31.38],[15.25,32.27],[13.92,32.71],[13.08,32.88],[12.66,32.79],[11.49,33.14],[11.11,33.29],[10.86,33.77],[10.34,33.79],[10.15,34.33],[10.81,34.83],[10.94,35.7],[10.59,35.95],[10.6,36.41],[11.1,36.9],[11.03,37.09],[10.18,36.72],[10.21,37.23],[9.51,37.35],[8.42,36.95],[7.74,36.89],[7.33,37.12],[6.26,37.11],[5.32,36.72],[4.82,36.87],[3.16,36.78],[1.47,36.61],[.5,36.3],[-.13,35.89],[-1.21,35.71],[-2.17,35.17],[-2.6,35.18],[-3.64,35.4],[-4.59,35.33],[-5.19,35.76],[-5.93,35.76],[-6.24,35.15],[-6.91,34.11],[-7.65,33.7],[-8.66,33.24],[-9.3,32.56],[-9.43,32.04],[-9.81,31.18],[-9.56,29.93],[-10.4,29.1],[-10.9,28.83],[-11.69,28.15],[-12.62,28.04],[-13.14,27.64],[-13.77,26.62],[-14.44,26.25],[-14.8,25.64],[-14.82,25.1],[-15.09,24.52],[-15.43,24.36],[-15.98,23.72],[-16.33,23.02],[-16.26,22.68],[-16.59,22.16],[-16.97,21.89],[-17.02,21.42],[-17.06,21],[-16.54,20.57],[-16.28,20.09],[-16.38,19.59],[-16.26,19.1],[-16.15,18.11],[-16.27,17.17],[-16.55,16.67],[-16.46,16.14],[-16.7,15.62],[-17.19,14.92],[-17.62,14.73],[-17.13,14.37],[-16.71,13.6],[-16.84,13.15],[-16.68,12.38],[-16.61,12.17],[-16.31,11.96],[-16.31,11.81],[-16.09,11.52],[-15.66,11.46],[-15.13,11.04],[-14.84,10.88],[-14.69,10.66],[-14.58,10.21],[-14.33,10.02],[-14.07,9.89],[-13.69,9.49],[-13.25,8.9],[-13.12,8.16],[-12.95,7.8],[-12.43,7.26],[-11.71,6.86],[-11.44,6.79],[-10.77,6.14],[-9.91,5.59],[-9,4.83],[-7.97,4.36],[-7.71,4.36],[-7.52,4.34],[-6.53,4.71],[-5.83,4.99],[-4.65,5.17],[-4.01,5.18],[-3.31,4.98],[-2.86,4.99],[-1.96,4.71],[-1.06,5],[-.51,5.34],[1.06,5.93],[1.87,6.14],[2.69,6.26],[3.57,6.26],[4.33,6.27],[5.03,5.61],[5.36,4.89],[5.9,4.26],[6.7,4.24],[7.08,4.46],[7.46,4.41],[8.5,4.77],[8.49,4.5],[8.74,4.35],[8.95,3.9],[9.4,3.73],[9.8,3.07],[9.65,2.28],[9.31,1.16],[9.49,1.01],[9.29,.27],[9.05,-.46],[8.83,-.78],[8.8,-1.11],[9.41,-2.14],[10.07,-2.97],[11.09,-3.98],[11.92,-5.04],[12.18,-5.79],[12.32,-6.1],[12.23,-6.29],[12.73,-6.93],[12.93,-7.6],[13.24,-8.56],[12.93,-8.96],[12.88,-9.17],[13.12,-9.77],[13.39,-10.37],[13.69,-10.73],[13.74,-11.3],[13.63,-12.04],[13.31,-12.48],[12.74,-13.14],[12.5,-13.55],[12.18,-14.45],[12.12,-14.88],[11.78,-15.79],[11.64,-16.67],[11.73,-17.3],[11.79,-18.07],[12.61,-19.05],[12.83,-19.67],[13.35,-20.87],[13.87,-21.7],[14.26,-22.11],[14.39,-22.66],[14.41,-23.85],[14.74,-25.39],[14.99,-26.12],[15.21,-27.09],[15.6,-27.82],[16.35,-28.58],[17.06,-29.88],[17.57,-30.73],[18.22,-31.66],[18.25,-32.43],[17.93,-32.61],[18.25,-33.28],[18.24,-33.87],[18.38,-34.14],[18.42,-34],[18.86,-34.44],[19.19,-34.46],[19.62,-34.82],[20.07,-34.8],[20.69,-34.42],[21.54,-34.26],[22.57,-33.86],[22.99,-33.92],[23.59,-33.79],[24.68,-33.99],[25.17,-33.8],[25.78,-33.94],[25.91,-33.67],[26.42,-33.61],[27.46,-33.23],[28.22,-32.77],[28.93,-32.17],[30.06,-31.14],[30.62,-30.42],[30.9,-29.91],[31.33,-29.4],[31.52,-29.26],[32.2,-28.75],[32.46,-28.3],[32.58,-27.47],[32.83,-26.74],[32.92,-26.22],[32.66,-26.15],[32.57,-25.73],[33.01,-25.36],[34.22,-24.82],[35.04,-24.48],[35.46,-24.12],[35.61,-23.71],[35.37,-23.54],[35.53,-23.07],[35.56,-22.09],[35.39,-22.14],[35.37,-21.84],[35.18,-21.25],[34.7,-20.5],[34.79,-19.78],[35.2,-19.55],[35.9,-18.84],[36.28,-18.66],[37.41,-17.59],[38.54,-17.1],[39.45,-16.72],[40.09,-16.1],[40.48,-15.41],[40.78,-14.69],[40.6,-14.2],[40.56,-12.64],[40.44,-11.76],[40.48,-10.77],[40.32,-10.32],[39.95,-10.1],[39.54,-9.11],[39.19,-8.49],[39.25,-8.01],[39.19,-7.7],[39.47,-7.1],[39.44,-6.84],[38.8,-6.48],[38.74,-5.91],[39.2,-4.68],[39.6,-4.35],[39.8,-3.68],[40.12,-3.28],[40.26,-2.57],[40.64,-2.5],[40.88,-2.08],[41.59,-1.68],[41.81,-1.45],[42.04,-.92],[43.14,.29],[44.07,1.05],[45.56,2.05],[46.56,2.86],[47.74,4.22],[48.59,5.34],[49.45,6.8],[50.07,8.08],[50.55,9.2],[50.83,10.28],[51.05,10.64],[51.04,11.17],[51.13,11.75],[51.11,12.02],[50.73,12.02],[50.26,11.68],[49.73,11.58],[49.27,11.43],[48.95,11.41],[48.38,11.38],[48.02,11.19],[47.53,11.13],[46.65,10.82],[45.56,10.7],[44.61,10.44],[44.12,10.45],[43.67,10.86],[43.47,11.28],[43.15,11.46],[42.72,11.74],[43.29,11.97],[43.32,12.39],[43.08,12.7],[42.59,13],[42.28,13.34],[41.73,13.92],[41.18,14.49],[39.81,15.44],[39.27,15.92],[38.99,16.84],[38.41,18],[37.86,18.37],[37.48,18.61],[37.11,19.81],[36.97,20.84],[37.19,21.02],[36.87,22],[36.69,22.2],[35.53,23.1],[35.49,23.75],[35.69,23.93],[34.8,25.03],[34.47,25.6],[34.1,26.14],[33.35,27.7],[32.73,28.71],[32.32,29.76],[32.42,29.85],[33.14,28.42],[33.59,27.97],[33.92,27.65],[34.15,27.82],[34.43,28.34],[34.64,29.1],[34.92,29.5],[34.96,29.36],[34.83,28.96],[34.79,28.61],[34.63,28.06],[35.13,28.06],[35.64,27.38],[36.25,26.57],[36.64,25.83],[36.93,25.6],[37.21,25.08],[37.15,24.86],[37.48,24.29],[38.02,24.08],[38.49,23.69],[39.07,22.58],[39.02,21.99],[39.14,21.29],[39.8,20.34],[40.25,20.17],[40.94,19.49],[41.22,18.67],[41.75,17.83],[42.27,17.47],[42.35,17.08],[42.65,16.77],[42.78,16.35],[42.82,15.91],[42.7,15.72],[42.81,15.26],[42.6,15.21],[42.89,14.8],[43.09,14.06],[43.25,13.77],[43.22,13.22],[43.48,12.64],[44.18,12.59],[44.49,12.72],[44.99,12.7],[45.14,12.95],[45.41,13.03],[45.63,13.29],[45.88,13.35],[46.72,13.4],[47.35,13.59],[47.94,14.01],[48.24,13.95],[48.68,14],[49.57,14.71],[51.17,15.18],[52.17,15.6],[52.19,15.94],[52.39,16.38],[53.11,16.65],[53.57,16.71],[54.24,17.05],[54.79,16.95],[55.27,17.23],[55.27,17.63],[55.66,17.88],[56.28,17.88],[56.51,18.09],[56.61,18.57],[57.23,18.95],[57.69,18.94],[57.79,19.07],[57.67,19.74],[57.83,20.24],[58.03,20.48],[58.49,20.43],[58.86,21.11],[59.28,21.43],[59.44,21.71],[59.81,22.31],[59.81,22.53],[59.45,22.66],[59.18,22.99],[58.73,23.57],[58.14,23.75],[57.4,23.88],[56.85,24.24],[56.4,24.92],[56.26,25.71],[56.39,25.9],[56.49,26.31],[56.36,26.4],[56.07,26.06],[55.44,25.44],[54.69,24.8],[54.01,24.12],[53.4,24.15],[52.58,24.18],[51.79,24.02],[51.76,24.29],[51.58,24.25],[51.39,24.63],[51.61,25.22],[51.59,25.8],[51.29,26.11],[51.01,26.01],[50.74,25.48],[50.81,24.75],[50.66,25],[50.53,25.33],[50.24,25.61],[50.11,25.94],[50.21,26.28],[50.15,26.69],[49.47,27.11],[49.3,27.46],[48.81,27.69],[48.42,28.55],[48.09,29.31],[48.18,29.53],[47.97,29.98],[48.57,29.93],[48.94,30.32],[49.58,29.99],[50.12,30.15],[50.85,28.81],[51.52,27.87],[52.48,27.58],[53.49,26.81],[54.72,26.48],[55.72,26.96],[56.49,27.14],[56.97,26.97],[57.4,25.74],[58.53,25.61],[59.62,25.38],[61.5,25.08],[62.91,25.22],[64.53,25.24],[66.37,25.43],[67.15,24.66],[67.44,23.94],[68.18,23.69],[69.35,22.84],[69.64,22.45],[69.16,22.09],[70.47,20.88],[71.18,20.76],[72.63,21.36],[72.82,20.42],[72.82,19.21],[73.12,17.93],[73.53,15.99],[74.44,14.62],[74.62,13.99],[74.86,12.74],[75.4,11.78],[75.75,11.31],[76.13,10.3],[76.59,8.9],[77.54,7.97],[77.94,8.25],[78.28,8.93],[79.19,9.22],[78.89,9.55],[79.34,10.31],[79.86,10.36],[79.86,12.06],[80.29,13.01],[80.23,13.84],[80.03,15.14],[80.32,15.9],[80.79,15.95],[81.69,16.31],[82.19,16.56],[82.19,17.02],[83.19,17.67],[83.94,18.3],[85.06,19.48],[86.5,20.15],[87.03,20.74],[86.98,21.5],[88.21,21.7],[88.89,21.69],[89.03,22.06],[89.42,21.97],[89.7,21.86],[89.85,22.04],[90.27,21.84],[90.59,22.39],[90.5,22.81],[91.42,22.77],[91.83,22.18],[92.03,21.7],[92.08,21.19],[92.37,20.67],[93.08,19.86],[93.66,19.73],[93.54,19.37],[94.32,18.21],[94.53,17.28],[94.19,16.04],[94.81,15.8],[95.37,15.71],[96.51,16.43],[97.16,16.93],[97.6,16.1],[97.78,14.84],[98.1,13.64],[98.51,13.12],[98.43,12.03],[98.76,11.44],[98.46,10.68],[98.55,9.93],[98.26,8.97],[98.15,8.35],[98.34,7.79],[98.5,8.38],[98.99,7.91],[99.52,7.34],[99.69,6.85],[100.09,6.46],[100.31,6.04],[100.2,5.31],[100.56,4.77],[100.7,3.94],[101.27,3.27],[101.39,2.76],[102.57,1.97],[103.52,1.23],[104.23,1.29],[104.25,1.63],[103.85,2.52],[103.5,2.79],[103.43,3.38],[103.33,3.73],[103.44,4.18],[103.38,4.86],[102.96,5.52],[102.37,6.13],[102.14,6.22],[101.62,6.74],[101.02,6.86],[100.46,7.43],[100.28,8.3],[99.87,9.21],[99.22,9.24],[99.15,9.96],[99.48,10.85],[100.02,12.31],[100.1,13.41],[100.98,13.41],[100.83,12.63],[101.69,12.65],[102.59,12.19],[103.09,11.15],[103.5,10.63],[104.33,10.49],[105.08,9.92],[104.8,9.24],[105.16,8.6],[106.41,9.53],[107.22,10.36],[108.37,11.01],[109.2,11.67],[109.34,13.43],[108.88,15.28],[108.27,16.08],[107.36,16.7],[106.43,18],[105.66,19.06],[105.88,19.75],[106.72,20.7],[108.05,21.55],[108.52,21.72],[109.86,21.4],[109.63,21.01],[109.89,20.28],[110.44,20.34],[110.79,21.4],[111.84,21.55],[113.24,22.05],[113.81,22.55],[114.15,22.22],[114.76,22.67],[115.89,22.78],[117.28,23.62],[118.66,24.55],[119.59,25.74],[120.4,27.05],[121.13,28.14],[121.68,28.23],[121.94,29.02],[122.09,29.83],[121.5,30.14],[121.26,30.68],[121.89,30.95],[121.91,31.69],[121.23,32.46],[120.62,33.38],[120.23,34.36],[119.15,34.91],[119.66,35.61],[120.64,36.11],[121.1,36.65],[122.52,36.93],[122.36,37.45],[121.71,37.48],[120.82,37.87],[119.7,37.16],[118.91,37.45],[118.88,37.9],[118.06,38.06],[117.53,38.74],[118.04,39.2],[119.02,39.25],[119.64,39.9],[120.77,40.59],[121.64,40.95],[122.17,40.42],[121.38,39.75],[121.59,39.36],[121.05,38.9],[122.13,39.17],[122.87,39.64],[124.27,39.93],[124.74,39.66],[125.32,39.55],[125.39,39.39],[125.13,38.85],[125.22,38.67],[124.99,38.55],[124.71,38.11],[124.98,37.95],[125.24,37.86],[125.28,37.67],[125.57,37.75],[125.69,37.94],[126.17,37.75],[126.86,36.89],[126.12,36.73],[126.56,35.68],[126.37,34.93],[126.49,34.39],[127.39,34.48],[128.19,34.89],[129.09,35.08],[129.47,35.63],[129.46,36.78],[129.21,37.43],[128.35,38.61],[127.78,39.05],[127.39,39.21],[127.5,39.32],[127.53,39.76],[127.97,40.03],[128.63,40.19],[129.01,40.49],[129.19,40.66],[129.71,40.88],[129.67,41.6],[129.97,41.94],[130.4,42.28],[130.78,42.22],[130.94,42.55],[132.28,43.28],[132.91,42.8],[133.54,42.81],[134.87,43.4],[135.52,43.99],[136.86,45.14],[138.22,46.31],[138.55,47],[140.06,48.45],[140.51,50.05],[140.6,51.24],[141.38,52.24],[141.35,53.09],[139.9,54.19],[138.8,54.25],[138.16,53.76],[137.19,53.98],[136.7,54.6],[135.13,54.73],[138.96,57.09],[142.2,59.04],[145.49,59.34],[148.54,59.16],[149.78,59.66],[151.34,59.5],[151.27,58.78],[152.81,58.88],[155.04,59.15],[154.22,59.76],[156.72,61.43],[159.3,61.77],[160.12,60.54],[162.66,61.64],[163.26,62.47],[164.47,62.55],[163.67,61.14],[161.87,60.34],[160.15,59.31],[158.36,58.06],[156.81,57.83],[156.76,57.36],[155.91,56.77],[155.43,55.38],[155.99,53.16],[156.42,51.7],[156.79,51.01],[158.23,51.94],[158.53,52.96],[160.02,53.2],[160.37,54.34],[162.12,54.86],[161.7,55.29],[162.13,56.12],[163.06,56.16],[163.19,57.62],[162.05,57.84],[162.02,58.24],[163.22,59.21],[163.54,59.87],[164.88,59.73],[165.84,60.16],[166.3,59.79],[168.9,60.57],[170.33,59.88],[170.7,60.34],[172.15,60.95],[173.68,61.65],[174.57,61.77],[177.36,62.52],[179.23,62.3],[179.49,62.57],[179.37,62.98],[178.91,63.25],[178.31,64.08],[177.41,64.61],[178.71,64.53],[179.99,64.97],[180,64.98],[180,68.96],[178.6,69.4],[175.72,69.88],[173.64,69.82],[170.45,70.1],[170.01,69.65],[170.82,69.01],[169.58,68.69],[167.84,69.58],[165.94,69.47],[164.05,69.67],[162.28,69.64],[160.94,69.44],[159.71,69.72],[159.83,70.45],[159,70.87],[157.01,71.03],[152.97,70.84],[150.35,71.61],[149.5,72.2],[140.47,72.85],[139.15,72.42],[139.87,71.49],[138.23,71.63],[137.5,71.35],[135.56,71.66],[133.86,71.39],[132.25,71.84],[131.29,70.79],[129.72,71.19],[128.46,71.98],[129.05,72.4],[128.59,73.04],[126.98,73.57],[125.38,73.56],[123.26,73.74],[123.2,72.97],[119.02,73.12],[118.78,73.59],[115.57,73.75],[113.97,73.59],[113.53,73.34],[113.02,73.98],[112.12,73.79],[110.64,74.04],[109.4,74.18],[110.15,74.48],[112.78,75.03],[113.89,75.33],[114.13,75.85],[113.33,76.22],[111.08,76.71],[108.15,76.72],[107.24,76.48],[106.97,76.97]],[[49.11,41.28],[48.58,41.81],[47.49,42.99],[47.59,43.66],[46.68,44.61],[47.68,45.64],[48.65,45.81],[49.1,46.4],[50.03,46.61],[51.19,47.05],[52.04,46.8],[53.04,46.85],[53.22,46.23],[53.04,45.26],[52.17,45.41],[51.32,45.25],[51.28,44.51],[50.31,44.61],[50.34,44.28],[50.89,44.03],[51.34,43.13],[52.5,42.79],[52.69,42.44],[52.45,42.03],[52.5,41.78],[52.81,41.14],[52.92,41.87],[53.72,42.12],[54.01,41.55],[54.74,40.95],[53.86,40.63],[52.92,40.88],[52.69,40.03],[53.36,39.98],[53.1,39.29],[53.88,38.95],[53.74,37.91],[53.92,37.2],[53.83,36.97],[52.26,36.7],[50.84,36.87],[50.15,37.37],[49.2,37.58],[48.88,38.32],[48.86,38.82],[49.22,39.05],[49.4,39.4],[49.57,40.18],[50.39,40.26],[50.08,40.53],[49.62,40.57],[49.11,41.28]]],[[[-93.84,77.52],[-93.72,77.63],[-94.42,77.82],[-96.44,77.83],[-96.17,77.56],[-94.3,77.49],[-93.84,77.52]]],[[[-110.19,77.7],[-109.85,78],[-111.26,78.15],[-112.72,78.05],[-113.53,77.73],[-112.05,77.41],[-110.19,77.7]]],[[[24.72,77.85],[23.28,78.08],[22.88,78.45],[20.81,78.25],[21.42,77.94],[20.73,77.68],[22.49,77.44],[24.72,77.85]]],[[[-109.66,78.6],[-110.96,78.8],[-111.5,78.85],[-112.53,78.55],[-112.54,78.41],[-110.88,78.41],[-109.66,78.6]]],[[[-95.83,78.06],[-95.56,78.42],[-96.75,78.77],[-97.34,78.83],[-98.63,78.87],[-98.55,78.46],[-98.12,78.08],[-97.31,77.85],[-95.83,78.06]]],[[[-100.06,78.32],[-100.83,78.8],[-103.53,79.17],[-105.49,79.3],[-105.42,78.92],[-104.21,78.68],[-105.18,78.38],[-102.95,78.34],[-101.3,78.02],[-99.67,77.91],[-100.06,78.32]]],[[[105.08,78.31],[105.37,78.71],[102.84,79.28],[102.09,79.35],[101.26,79.23],[99.44,77.92],[105.08,78.31]]],[[[18.25,79.7],[16.99,80.05],[15.52,80.02],[15.14,79.67],[13.72,79.66],[13.17,80.01],[10.44,79.65],[11.22,78.87],[13.17,78.02],[14.67,77.74],[13.76,77.38],[15.91,76.77],[17.12,76.81],[17.59,77.64],[18.47,77.83],[19.03,78.56],[21.54,78.96],[18.25,79.7]]],[[[25.45,80.41],[22.92,80.66],[21.91,80.36],[20.46,80.6],[17.37,80.32],[18.46,79.86],[19.9,79.84],[20.08,79.57],[23.02,79.4],[25.92,79.52],[27.41,80.06],[25.45,80.41]]],[[[51.14,80.55],[51.52,80.7],[50.04,80.92],[49.1,80.75],[48.52,80.51],[48.32,80.78],[46.8,80.77],[44.85,80.59],[47.07,80.56],[46.5,80.25],[47.59,80.01],[48.75,80.18],[48.89,80.34],[49.79,80.42],[51.14,80.55]]],[[[99.94,78.88],[100.19,79.78],[97.88,80.75],[95.94,81.25],[93.78,81.02],[91.18,80.34],[92.55,80.14],[93.31,79.43],[94.97,79.04],[97.76,78.76],[99.94,78.88]]],[[[-87.02,79.66],[-87.81,80.32],[-89.45,80.51],[-91.13,80.72],[-92.41,81.26],[-94.74,81.21],[-94.3,80.98],[-95.32,80.91],[-96.02,80.6],[-96.71,80.16],[-96.08,79.71],[-94.97,79.37],[-93.15,79.38],[-93.94,79.11],[-93.95,78.75],[-92.88,78.34],[-90.8,78.22],[-89.04,78.29],[-87.19,79.04],[-85.81,79.34],[-87.02,79.66]]],[[[-68.5,83.11],[-70.67,83.17],[-72.83,83.23],[-75.72,83.06],[-76.25,83.17],[-79.31,83.13],[-81.1,83.02],[-82.42,82.86],[-83.18,82.32],[-84.26,82.6],[-85.5,82.65],[-86.97,82.28],[-88.93,82.12],[-90.1,82.08],[-91.59,81.89],[-91.37,81.55],[-90.2,81.26],[-89.37,80.86],[-87.6,80.52],[-84.1,80.58],[-81.85,80.46],[-83.41,80.1],[-84.2,80.21],[-86.93,80.25],[-86.51,79.74],[-85.09,79.35],[-85.38,79],[-87.15,78.76],[-87.96,78.37],[-86.34,78.18],[-84.98,77.54],[-87.65,77.97],[-88.26,77.9],[-87.77,77.18],[-89.62,76.95],[-89.49,76.47],[-87.6,76.42],[-86.11,76.3],[-83.17,76.45],[-80.56,76.18],[-77.89,76.78],[-77.91,77.02],[-79.62,76.98],[-79.76,77.21],[-78.36,77.51],[-77.89,77.9],[-76.34,78.18],[-75.39,78.53],[-76.22,79.02],[-75.53,79.2],[-76.91,79.32],[-73.88,79.43],[-73.24,79.63],[-71.18,79.8],[-69.47,80.62],[-67.84,80.9],[-65.48,81.51],[-67.66,81.5],[-66.75,81.73],[-64.33,81.93],[-61.89,82.36],[-61.85,82.63],[-63.68,82.9],[-65.83,83.03],[-68.5,83.11]]],[[[-27.1,83.52],[-35.09,83.65],[-38.62,83.55],[-39.9,83.18],[-43.41,83.23],[-46.76,82.63],[-46.9,82.2],[-44.52,81.66],[-46.6,81.99],[-48,82.06],[-50.39,82.44],[-53.04,81.89],[-54.13,82.2],[-57.21,82.19],[-60.28,82.03],[-62.65,81.77],[-62.23,81.32],[-63.69,81.21],[-67.15,80.52],[-68.02,80.12],[-65.32,79.76],[-65.71,79.39],[-69.37,78.91],[-73.16,78.43],[-73.3,78.04],[-71.04,77.64],[-66.76,77.38],[-68.78,77.32],[-71.4,77.01],[-69.66,76.38],[-68.5,76.06],[-66.06,76.13],[-63.39,76.18],[-61.27,76.1],[-58.59,75.52],[-58.6,75.1],[-57.32,74.71],[-56.12,73.65],[-55.33,72.96],[-54.72,72.59],[-55.83,71.65],[-55,71.41],[-54,71.55],[-53.11,71.2],[-51.39,70.57],[-53.43,70.84],[-54.36,70.82],[-54.75,70.29],[-54.68,69.61],[-53.46,69.28],[-52.56,69.43],[-52.01,69.57],[-50.87,69.93],[-51.08,69.15],[-51.48,68.73],[-52.98,68.36],[-53.97,67.19],[-53.3,66.84],[-53.66,66.1],[-52.28,65.18],[-52.14,64.28],[-51.63,63.63],[-49.9,62.38],[-49.23,61.41],[-48.26,60.86],[-46.26,60.85],[-44.79,60.04],[-43.38,60.1],[-42.87,61.07],[-42.42,61.9],[-42.82,62.68],[-41.19,63.48],[-40.68,64.14],[-40.67,64.84],[-39.81,65.46],[-38.38,65.69],[-37.04,65.94],[-36.35,65.98],[-34.2,66.68],[-32.81,67.74],[-31.78,68.12],[-30.67,68.13],[-27.75,68.47],[-25.03,69.26],[-22.35,70.13],[-23.73,70.18],[-26.36,70.23],[-25.2,70.75],[-25.54,71.43],[-24.31,70.86],[-23.54,70.47],[-21.75,70.66],[-22.13,71.47],[-23.44,72.08],[-24.79,72.33],[-24.28,72.6],[-22.3,72.18],[-22.31,72.63],[-23.57,73.31],[-22.17,73.31],[-20.76,73.46],[-20.43,73.82],[-21.59,74.22],[-19.37,74.3],[-20.67,75.16],[-19.6,75.25],[-19.83,76.1],[-21.68,76.63],[-20.04,76.94],[-18.47,76.99],[-19.67,77.64],[-19.7,78.75],[-18.9,79.4],[-17.73,80.13],[-20.05,80.18],[-16.85,80.35],[-16.29,80.58],[-12.21,81.29],[-12.77,81.72],[-15.77,81.91],[-20.62,81.52],[-23.17,81.15],[-22.07,81.73],[-22.9,82.09],[-24.84,81.79],[-27.86,82.13],[-31.4,82.02],[-31.9,82.2],[-26.52,82.3],[-22.69,82.34],[-20.85,82.73],[-27.1,83.52]]]];var ma=Math.PI/180,an=qt.clamp,qm=a=>a*a*(3-2*a);function Ws(a,e,t=1){let n=t*Math.cos(e*ma);return[n*Math.sin(a*ma),t*Math.sin(e*ma),n*Math.cos(a*ma)]}function Xm(){let a=document.createElement("canvas"),e=6;a.width=360*e,a.height=180*e;let t=a.getContext("2d",{willReadFrequently:!0}),n=[];for(let b of Wh){t.beginPath();for(let p of b){if(p.length<3)continue;let v=p.at(-1);for(let m=0;m<p.length;m++){let[d,c]=p[m],g=(d+180)*e,y=(90-c)*e;if(m===0?t.moveTo(g,y):t.lineTo(g,y),Math.abs(d-v[0])<180&&!(Math.abs(d)===180&&d===v[0])){let x=Math.ceil(Math.max(Math.abs(d-v[0]),Math.abs(c-v[1]))/.8),M=Ws(...v);for(let E=1;E<=x;E++){let T=Ws(v[0]+(d-v[0])*E/x,v[1]+(c-v[1])*E/x);n.push(...M,...T),M=T}}v=p[m]}t.closePath()}t.fill("evenodd")}let i=t.getImageData(0,0,a.width,a.height).data,r=64663,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=[],h=[],l=.49;for(let b=-90+l/2;b<90;b+=l){let p=Math.round(360/l*Math.cos(b*ma)),v=s();for(let m=0;m<p;m++){let d=(m+v+.69*(s()-.5)+p)%p*360/p-180,c=an(b+.72*l*(s()-.5),-89.999,89.999),g=Math.floor((d+180)*e)+Math.floor((90-c)*e)*a.width,y=i[4*g+3]>96;if(!y&&s()>.105)continue;let x=.1*Math.sin(d*.86+c*.6)*Math.cos(d*.46-c*.91)+.08*Math.cos(d*.28+c*.64);o.push(...Ws(d,c)),h.push(y?an(.4+s()*.72+x,.24,1):-.2*s())}}let u=new _t;u.setAttribute("position",new bt(o,3)),u.setAttribute("strength",new bt(h,1));let f=new _t;return f.setAttribute("position",new bt(n,3)),{dots:u,coast:f}}function Km(a,e){let{dots:t,coast:n}=Xm(),i=new ut(new Ei(1,192,128),new Mt({uniforms:{px:e},vertexShader:`
      varying vec3 vLocal, vView;
      void main() {
        vLocal=position;
        vView=normalMatrix*position;
        gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vLocal, vView;
      uniform float px;
      void main(){
        vec3 p=normalize(vLocal), n=normalize(vView);
        float z=max(n.z,0.);
        vec2 ll=vec2(atan(p.x,p.z), asin(clamp(p.y,-1.,1.))) * 3.81971863;
        vec2 d=abs(fract(ll+.5)-.5)/max(fwidth(ll),vec2(.00001));
        float line=1.-smoothstep(0.,.82*px,min(d.x,d.y));
        float rim=1.-smoothstep(.0,.115,z);
        float air=pow(1.-z,3.);
        float light=max(0.,dot(n, normalize(vec3(-.8,.9,.4))));
        vec3 col=vec3(.058,.058,.061)+vec3(.04,.04,.04)*light + vec3(.07,.065,.053)*air;
        col+=vec3(.87,.72,.48) * (line*(.28-.14*air)+rim*.66);
        gl_FragColor=vec4(col,1.);
      }`}));i.renderOrder=0,a.add(i);let r=new _i(n,new Mt({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying float z;
      void main(){
        z=(normalMatrix*position).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float z;
      void main(){if(z<=0.)discard;gl_FragColor=vec4(.9,.73,.44,.58);}
    `}));r.renderOrder=2,a.add(r);let s={value:1.6},o=new Mi(t,new Mt({uniforms:{dotSize:s,px:e},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
      attribute float strength;
      varying vec4 ink;
      uniform float dotSize, px;
      void main(){
        vec3 p=normalMatrix*position;
        float a=abs(strength);
        float light=.5+.5*dot(p,normalize(vec3(-.76,.5,.35)));
        float edge=1.-p.z;
        vec3 brass=mix(vec3(.46,.36,.22),vec3(1.,.86,.61),a*a);
        brass*=.72+.32*light;
        ink=vec4(brass,(.56+.44*a)*(1.-.25*edge));
        if(strength<0.) ink=vec4(.83,.64,.38,(.09+edge*edge*.54)*a*4.);
        gl_PointSize=max(px*.72,dotSize*(.63+.57*a)*(1.-edge*.31));
        if(p.z<=0.) ink.a=0.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.21,.5,d)));
      }`}));return o.renderOrder=1,a.add(o),s}var Jm="http://www.w3.org/2000/svg";function Bt(a,e,t,n=!1){let i=n?document.createElementNS(Jm,a):document.createElement(a);return i.style.cssText=t,e.append(i),i}function qh(a,e,t){let n=Bt("div",a,"position:absolute;inset:0;overflow:hidden;isolation:isolate;user-select:none;-webkit-user-select:none"),i=Bt("svg",n,"position:absolute;inset:0;width:100%;height:100%;pointer-events:none;stroke:none",!0);i.setAttribute("aria-hidden","true");let r=Bt("canvas",n,"position:absolute;display:block;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:-3px");r.tabIndex=0,r.setAttribute("aria-label","\u9986\u85CF\u5730\u56FE\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\uFF0C\u65B9\u5411\u952E\u79FB\u52A8\uFF0CHome \u952E\u590D\u4F4D");let s=new ei({canvas:r,antialias:!0,alpha:!0,powerPreference:"low-power"});s.setClearColor(0,0);let o=new ln,h=new oa(-1,1,1,-1,.01,10);h.position.z=4;let l=new Rt;o.add(l);let u=0,f=0,b=0,p,v,m=null,d=null,c=0,g=!1,y={lon:-103,lat:29,zoom:1},x={...y},M={value:1},E=Km(l,M),T=Bt("svg",n,"position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;stroke:none",!0);T.setAttribute("aria-hidden","true");let C=Bt("g",i,"",!0),S=Bt("g",T,"",!0),_=Z=>{let z="translate("+p+" "+v+") scale("+Z+")";C.setAttribute("transform",z),S.setAttribute("transform",z)};for(let[Z,z,q]of[[-24,1.32,.34],[15,1.21,.27]]){for(let G of[-1,1]){let ne=Bt("path",G===1?S:C,"fill:none;stroke:#debf8a;stroke-width:.74;opacity:"+(G===1?.27:.38),!0);ne.setAttribute("vector-effect","non-scaling-stroke"),ne.setAttribute("transform","rotate("+Z+")"),ne.setAttribute("d","M "+-z+" 0 A "+z+" "+q+" 0 0 "+(G===1?0:1)+" "+z+" 0")}let Y=Z<0?.35:2.85,O=Bt("circle",S,"fill:#e6ca94;stroke:none",!0);O.setAttribute("transform","rotate("+Z+")"),O.setAttribute("cx",z*Math.cos(Y)),O.setAttribute("cy",q*Math.sin(Y)),O.setAttribute("r",Z<0?.008:.005)}for(let Z=1;Z<190;Z++){let z=100*(Z*.61803398875%1),q=100*((Math.sin(Z*19.78)*1037.57+1040)%1),Y=Bt("circle",i,"fill:#f0dfbf;opacity:"+(.18+.42*(Z%11)/11),!0);Y.setAttribute("cx",z+"%"),Y.setAttribute("cy",q+"%"),Y.setAttribute("r",.35+.74*(Z%13)/13)}let I=Object.entries(e).map(([Z,z])=>{let q=new V(...Ws(z.lon,z.lat)),Y=Bt("polyline",T,"fill:none;stroke:#f1c472;stroke-width:1.4;stroke-linejoin:round;filter:drop-shadow(0 1px 2px #090604)",!0),O=Bt("button",n,'position:absolute;display:block;width:auto;height:auto;padding:8px 3px;margin:0;border:none;background:transparent;box-shadow:none;color:#f7eddc;font-family:"Songti SC",STSong,"Noto Serif SC",serif;font-weight:600;line-height:1.3;letter-spacing:.05em;cursor:pointer;white-space:nowrap;transform:translateY(-50%);text-shadow:0 1px 4px #000,0 0 6px #000');O.type="button",O.textContent=z.city,O.title=z.name,O.setAttribute("aria-label",z.city+"\uFF0C"+z.name);let G=Bt("button",n,"position:absolute;display:grid;place-items:center;width:28px;height:28px;transform:translate(-50%,-50%);padding:0;margin:0;border:none;background:none;box-shadow:none;cursor:pointer;border-radius:50%;touch-action:manipulation");G.tabIndex=-1,G.title=z.name,G.setAttribute("aria-label",z.name);let ne=Bt("span",G,"display:block;width:11px;height:11px;background:#ffce71;border-radius:50%;box-shadow:0 0 0 1px #5e3716,0 0 12px #f5bd5f80;transition:box-shadow .18s"),ue={id:Z,museum:z,vec:q,line:Y,title:O,pin:G,dot:ne,x:0,y:0,hover:!1};for(let he of[O,G])he.addEventListener("click",()=>{J(Z),t(Z)}),he.addEventListener("pointerenter",()=>{ue.hover=!0,D()}),he.addEventListener("pointerleave",()=>{ue.hover=!1,D()});return ue});function U(Z){let z=an(Math.min(u/33,f/27),15,24),q=u<480?10:16,Y=an(f*.115,45,76);for(let ge of I){let qe=ge.vec.clone().applyQuaternion(l.quaternion);ge.x=p+qe.x*Z,ge.y=v-qe.y*Z;let k=qe.z>.002&&ge.x>1&&ge.y>1&&ge.x<u-1&&ge.y<f-1;ge.visible=k;for(let Ye of[ge.pin,ge.line,ge.title])Ye.style.visibility=k?"visible":"hidden"}let O=I.filter(ge=>ge.visible),G=O.length&&Math.max(...O.map(ge=>ge.x))>u-q-z*3.5-35,ne=G?q+z*3.4+6:u-q-z*3.4-6,ue=I.reduce((ge,qe)=>ge+qe.y,0)/Math.max(I.length,1),he=an(ue-Y*1.16,26,Math.max(26,f-Y-26));for(let ge of O){let{x:qe,y:k,pin:Ye,dot:Ce,line:Re,title:ye}=ge,Ke=ge.id===m||ge.hover,pe=he+I.indexOf(ge)*Y,Ue=qe+(ne-qe)*.48,ht=pe+(k-pe)*.32;Re.setAttribute("points",qe+","+k+" "+Ue+","+ht+" "+ne+","+pe),Re.style.strokeWidth=Ke?"1.8":"1.3",Re.style.stroke=Ke?"#ffe2a1":"#e3bf83",ye.style.fontSize=z+"px",ye.style.left=G?"auto":ne+4+"px",ye.style.right=G?u-ne+4+"px":"auto",ye.style.top=pe+"px",ye.style.color=Ke?"#ffcf75":"#f7eddc",ye.setAttribute("aria-pressed",String(m===ge.id)),Ye.style.left=qe+"px",Ye.style.top=k+"px";let nt=an(b*.044,8,14);Ce.style.width=Ce.style.height=nt+"px",Ce.style.boxShadow=Ke?"0 0 0 3px #100c02a8,0 0 0 4px #efb75f,0 0 18px #fff0bb":"0 0 0 1px #241507a8,0 0 12px #f5bd5f80"}}function D(){!c&&!g&&u&&f&&(c=requestAnimationFrame(L))}function L(Z){if(c=0,!u||!f||g)return;if(d){let q=an((Z-d.start)/d.ms,0,1);for(let Y of["lon","lat","zoom"])x[Y]=qt.lerp(d.from[Y],d.to[Y],qm(q));q===1?d=null:D()}let z=b*x.zoom;h.left=-p/z,h.right=(u-p)/z,h.top=v/z,h.bottom=(v-f)/z,h.updateProjectionMatrix(),l.rotation.set(x.lat*ma,-x.lon*ma,0,"XYZ"),E.value=M.value*Math.max(1.12,z*.0071),_(z),s.render(o,h),U(z)}function W(){u=n.clientWidth,f=n.clientHeight,!(!u||!f)&&(p=u*.487,v=f*.495,b=Math.min(f*.466,u*.396),M.value=an(window.devicePixelRatio||1,1.5,2.5),s.setPixelRatio(M.value),s.setSize(u,f,!1),D())}let j=new ResizeObserver(W);j.observe(n),W();function J(Z){let z=e[Z];m=z?Z:null;let q=z?{lon:z.lon-13,lat:z.lat-6,zoom:1.28}:{...y};q.lon+=Math.round((x.lon-q.lon)/360)*360,!u||!f||matchMedia("(prefers-reduced-motion: reduce)").matches?(d=null,Object.assign(x,q)):d={start:performance.now(),ms:650,from:{...x},to:q},D()}let B=new Map;function te(){let[Z,z]=Array.from(B.values());return Z?z?{x:(Z.x+z.x)/2,y:(Z.y+z.y)/2,d:Math.hypot(Z.x-z.x,Z.y-z.y)}:{x:Z.x,y:Z.y,d:0}:null}function ie(Z,z,q=1){d=null,x.lon+=Z,x.lat=an(x.lat+z,-88,88),x.zoom=an(x.zoom*q,.68,3.4),D()}r.addEventListener("pointerdown",Z=>{Z.button===0&&(d=null,r.setPointerCapture(Z.pointerId),r.style.cursor="grabbing",B.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}))}),r.addEventListener("pointermove",Z=>{if(!B.has(Z.pointerId))return;let z=te();B.set(Z.pointerId,{x:Z.clientX,y:Z.clientY});let q=te(),Y=65/Math.max(1,b*x.zoom);ie((z.x-q.x)*Y,(q.y-z.y)*Y,z.d&&q.d?q.d/z.d:1)});for(let Z of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(Z,z=>{B.delete(z.pointerId),B.size||(r.style.cursor="grab")});r.addEventListener("wheel",Z=>{Z.preventDefault();let z=Z.deltaY*(Z.deltaMode===1?16:Z.deltaMode===2?f:1);ie(0,0,Math.exp(an(-z*.0015,-.38,.38)))},{passive:!1}),r.addEventListener("dblclick",()=>J(null)),r.addEventListener("keydown",Z=>{if(Z.ctrlKey||Z.metaKey||Z.altKey)return;let z={ArrowLeft:()=>ie(-8,0),ArrowRight:()=>ie(8,0),ArrowUp:()=>ie(0,8),ArrowDown:()=>ie(0,-8),Home:()=>J(null),"+":()=>ie(0,0,1.2),"=":()=>ie(0,0,1.2),"-":()=>ie(0,0,1/1.2)};Object.hasOwn(z,Z.key)&&(Z.stopPropagation(),Z.preventDefault(),z[Z.key]())}),r.addEventListener("webglcontextrestored",D);function fe(){g||(g=!0,j.disconnect(),c&&cancelAnimationFrame(c),l.traverse(Z=>{Z.geometry?.dispose(),Z.material?.dispose()}),s.dispose(),n.remove())}return{locate:J,destroy:fe}}var ze=a=>document.getElementById(a),Mc=["gallery","catalog","map"],Xh={gallery:"\u5C55\u5385",catalog:"\u56FE\u5F55",map:"\u5730\u56FE",detail:"\u9752\u94DC\u94D9 \xB7 \u897F\u5468"},Kh=JSON.parse(ze("archive-data").textContent);ze("archive-data").remove();var qi,Xs,qs,wc,qn,Jh=0,Ec=(a,e)=>"#nao?view="+a+"&state="+e;function Ac(a=0,e=0){let t=qn,n=()=>{qn===t&&(history.pushState({from:t},"",Ec(a,e)),Js())};t==="gallery"&&qi?qi.fly(a,n):n()}function Ym(){return wc||(wc=zh(Kh,a=>Ih(ze("view"),a)).then(a=>{qi=Gh(a,Ac),Xs=Hh(a,Kh)}).catch(a=>{console.error(a),Hs.fail(/WebGL/i.test(a.message)?"\u8BF7\u5F00\u542F WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F":"\u672A\u80FD\u8F7D\u5165\u6A21\u578B\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC",()=>location.reload())})),wc}var Zm=[[0,.946],[0,.045],[0,.39],[1,.554],[1,.11]],Qm=[...document.querySelectorAll("#sky ellipse")];for(let[a,e]of Zm){let t=Qm[a],n=t.getPointAtLength(t.getTotalLength()*e),i=document.createElementNS("http://www.w3.org/2000/svg","use");i.setAttribute("href","#dust"),i.setAttribute("transform",t.getAttribute("transform")+" translate("+n.x+" "+n.y+")"),ze("stars").append(i)}for(let[a,e]of Object.entries(Hi))ze("place").add(new Option(e.city,a));for(let a of new Set(Vi.map(e=>e.era)))ze("era").add(new Option(a,a));function Ks(){let a=ze("query").value.trim().toLowerCase();ze("clear").hidden=!a;let e=ze("plates");e.replaceChildren();let t=0;for(let n of Vi){let i=Hi[n.museum];if(ze("place").value&&ze("place").value!==n.museum||ze("era").value&&ze("era").value!==n.era)continue;let r=[n.name,n.keywords,n.era,n.accession,i.name,i.city].join(" "),s=!1;n.states.forEach(({img:o,name:h},l)=>{let u=(r+" "+h).toLowerCase();if(!a.split(/\s+/).every(b=>u.includes(b)))return;let f=document.createElement("a");f.href=Ec(0,l),f.innerHTML='<div class="art"><img src="'+o+'" alt=""></div><h3>'+n.name+" \xB7 "+h+"</h3><p>"+n.era+" \xB7 "+i.name+"</p>",f.onclick=b=>{!b.metaKey&&!b.ctrlKey&&(b.preventDefault(),Ac(0,l))},e.append(f),s=!0}),s&&t++}ze("total").textContent=t+" \u4EF6\u85CF\u54C1",ze("nothing").hidden=!!t}for(let a of["query","era","place"])ze(a).addEventListener("input",Ks);ze("clear").onclick=()=>{ze("query").value="",Ks(),ze("query").focus()};ze("all").onclick=()=>{ze("query").value=ze("place").value=ze("era").value="",Ks()};function Sc(a,e=!0){for(let t of document.querySelectorAll(".institution")){let n=t.dataset.id===a&&e;t.setAttribute("aria-expanded",n),ze(t.getAttribute("aria-controls")).hidden=!n}}function $m(){if(!qs){for(let[a,e]of Object.entries(Hi)){let t=Vi.filter(r=>r.museum===a);if(!t.length)continue;let n=document.createElement("button");n.className="institution",n.dataset.id=a,n.setAttribute("aria-controls","works-"+a),n.innerHTML='<svg><use href="#angle"/></svg>'+e.name+"<small>\uFF08"+t.length+"\uFF09</small>",n.onclick=()=>{let r=n.getAttribute("aria-expanded")!=="true";Sc(a,r),qs?.locate(r?a:null)};let i=document.createElement("div");i.id="works-"+a;for(let r of t){let s=document.createElement("a");s.className="entry",s.href="#"+r.id,s.innerHTML='<img src="'+r.states[0].img+'" alt=""><div><h3>'+r.name+"</h3><p>"+r.era+'</p></div><svg><use href="#angle"/></svg>',s.onclick=o=>{!o.metaKey&&!o.ctrlKey&&(o.preventDefault(),Ac(In.findIndex(h=>h.work===r)))},i.append(s)}ze("museums").append(n,i)}Sc("aic");try{qs=qh(ze("globe"),Hi,a=>Sc(a)),ze("recenter").onclick=()=>qs.locate(null)}catch(a){console.warn(a),ze("globe").textContent="\u8BF7\u5F00\u542F WebGL 2 \u67E5\u770B\u5730\u7403",ze("recenter").hidden=!0}}}ze("find").onclick=()=>{qn!=="catalog"&&(history.pushState(null,"","#catalog"),Js()),ze("query").focus(),ze("query").select()};var ga=ze("large"),Yh=()=>{let a=!!(document.fullscreenElement||document.webkitFullscreenElement);ga.title=a?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F",ga.setAttribute("aria-label",ga.title),ga.querySelector("use").setAttribute("href",a?"#shrink":"#expand")},Wi=document.documentElement;!Wi.requestFullscreen&&!Wi.webkitRequestFullscreen&&(ga.hidden=!0);ga.onclick=async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(Wi.requestFullscreen||Wi.webkitRequestFullscreen).call(Wi)}catch{ga.hidden=!0}};document.addEventListener("fullscreenchange",Yh);document.addEventListener("webkitfullscreenchange",Yh);ze("return").onclick=a=>{history.state?.from&&(a.preventDefault(),history.back())};window.addEventListener("keydown",a=>{a.key==="Escape"&&!document.querySelector("dialog[open]")&&!document.fullscreenElement&&qn==="detail"&&ze("return").click()});async function Js(){let[a,e]=location.hash.slice(1).split("?"),t=new URLSearchParams(e),n=a==="nao"?"detail":Mc.includes(a)?a:"gallery",i=++Jh;qn==="detail"&&Xs?.leave(),qn==="gallery"&&qi?.leave();for(let h of document.querySelectorAll("dialog[open]"))h.close();for(let h of Mc)ze(h).hidden=n!==h;for(let h of document.querySelectorAll("#mast nav a"))h.hash==="#"+n?h.setAttribute("aria-current","page"):h.removeAttribute("aria-current");if(qn=n,document.body.dataset.page=n,ze("view").tabIndex=n==="detail"?0:-1,document.title=Xh[n]+" | \u810A\u4EE4 \xB7 \u6D77\u5916\u9057\u73CD\u7D22\u5F15\u8BA1\u5212",n==="catalog"){let h=ze("catalog").scrollTop;Ks(),ze("catalog").scrollTop=h;return}if(n==="map"){$m();return}let r=Mc.includes(history.state?.from)?history.state.from:"gallery";if(ze("return").href="#"+r,ze("return").querySelector("span").textContent="\u8FD4\u56DE"+Xh[r],await Ym(),i!==Jh||!Xs)return;if(n==="gallery"){qi.enter();return}let s=In[Number(t.get("view"))]||In[0],o=Number(t.get("state"));Xs.enter(s.yaw,[0,1,2].includes(o)?o:0)}window.addEventListener("hashchange",Js);Js();document.querySelectorAll(".modes button").forEach((a,e)=>{a.addEventListener("click",()=>{if(qn!=="detail")return;let t=Number(new URLSearchParams(location.hash.split("?")[1]).get("view"))||0;history.replaceState(history.state,"",Ec(t,e))})});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/

/*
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

MIT License

Copyright (c) 2016-2025 Arseny Kapoulkine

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

Natural Earth land 110m, public domain, naturalearthdata.com
*/
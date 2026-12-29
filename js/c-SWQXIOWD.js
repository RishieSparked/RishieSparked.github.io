"use client";import{a as j}from"./c-FY7QD3AD.js";import{a as A,b as C,c as k,e as B,h as U,i as _,j as N}from"./c-5YDRLR6W.js";import{c as S,e as Q,f as z,g as L,h as l,i as R,j as c,k as r,n as V}from"./c-FVEBBHUA.js";var u=S(Q(),1);var v=S(V(),1),I=24,g=3,b=2.5,W=8*g/(2*Math.PI),Z=2.68,ee=I*g,te=`
uniform float uT,uRot,uUn,uShift,uHover,uVel,uAsp;uniform vec2 uMouse;varying vec2 vS;varying vec3 vN,vV;varying float vD;
const float R=${W.toFixed(4)},P=${Z.toFixed(3)},L=${ee.toFixed(1)};
void main(){
  float s=position.x*L,v=position.y*${b.toFixed(1)};vS=vec2(s,v);
  float a=s/R+uRot;
  vec3 coil=vec3(sin(a)*R,v+P*s/(6.28318*R),cos(a)*R);vec3 nc=vec3(sin(a),0.,cos(a));
  coil.y+=sin(a*2.+uT)*uVel*.35;
  float x=s+uShift;
  vec3 flat3=vec3(x,v+sin(x*.23+uT*.5)*.42,sin(x*.42+uT*.45)*1.15);
  vec3 nf=normalize(vec3(-cos(x*.42+uT*.45)*.48,0.,1.));
  float k=clamp(uUn*2.-(position.x+.5),0.,1.);k=k*k*(3.-2.*k);
  vec3 p=mix(coil,flat3,k);vN=normalize(normalMatrix*mix(nc,nf,k));
  vec4 w=modelMatrix*vec4(p,1.);vec4 c=projectionMatrix*viewMatrix*w;
  vec2 d=(c.xy/c.w-uMouse)*vec2(uAsp,1.);float near=exp(-dot(d,d)*5.)*uHover;               // the ribbon bulges towards the cursor
  w.xyz+=normalize(cameraPosition-w.xyz)*near*.75;w.y+=sin(length(d)*9.-uT*3.)*near*.05;
  vec4 m=viewMatrix*w;vV=-m.xyz;vD=-m.z;gl_Position=projectionMatrix*m;
}`,oe=`
uniform sampler2D uBase,uSeen;uniform vec2 uRes,uMouse;uniform float uLens,uHover,uAsp,uMidD,uRing;varying vec2 vS;varying vec3 vN,vV;varying float vD;
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec4 pick(sampler2D t,vec2 st){
  float cell=floor(st.x+12.);vec2 f=vec2((fract(st.x)-.035)/.93,(st.y-.13)/.74);
  f=clamp(f,.004,.996);float i=mod(cell*3.+floor(cell/8.)*2.,8.);
  vec2 g=vec2(.93*4.,.74*2.);return textureGrad(t,vec2((mod(i,4.)+f.x)/4.,(1.-floor(i/4.)+f.y)/2.),dFdx(vS/vec2(${g.toFixed(1)},${b.toFixed(1)}))/g,dFdy(vS/vec2(${g.toFixed(1)},${b.toFixed(1)}))/g);}
void main(){
  vec2 st=vec2(vS.x/${g.toFixed(1)},vS.y/${b.toFixed(1)}+.5);
  vec2 fc=gl_FragCoord.xy/uRes*2.-1.;float d=length((fc-uMouse)*vec2(uAsp,1.)),aa=fwidth(d);
  float lens=(1.-smoothstep(uLens-aa*1.5,uLens,d))*step(.02,uHover);
  if(!gl_FrontFacing)lens=0.;
  vec2 off=(uMouse-fc)*.5*uRes*.30*lens;vec2 sl=st+dFdx(st)*off.x+dFdy(st)*off.y;               // magnify around the cursor
  vec2 q=lens>.5?sl:st;
  float cover=1.,e=abs(q.y-.5),tick=step(.95,fract(q.x*20.))*step(.462,e)*step(e,.482);                      // a measuring scale along both edges
  float fr=box(vec2((fract(q.x)-.5)*${g.toFixed(1)},(q.y-.5)*${b.toFixed(1)}),vec2(1.395,.925),.05);float pic=1.-smoothstep(-.006,.006,fr);
  vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),v=normalize(vV);float face=max(dot(n,v),0.);
  vec3 film=vec3(.043);
  vec3 photo=mix(pick(uBase,q).rgb,pick(uSeen,q).rgb,lens);
  vec3 c=mix(film,photo,pic);c=mix(c,vec3(.55),tick*(1.-lens));
  c*=mix(.42+.62*face,1.,lens);
  c+=pow(max(dot(n,normalize(v+vec3(-.45,.75,.35))),0.),46.)*.16*(1.-lens);
  if(!gl_FrontFacing){c=mix(film*1.6,vec3(dot(photo,vec3(.33)))*.30,pic);}
  float far=smoothstep(uMidD+1.,uMidD+6.5,vD);c=mix(c,vec3(.80),far*.55);
  float ring=1.-smoothstep(aa*1.2,aa*2.6,abs(d-uLens));c=mix(c,vec3(.878,.11,.11),ring*uRing*uHover);
  gl_FragColor=vec4(c,max(cover,ring*uRing*uHover));
}`;async function G(h){let i=await(await fetch(z(h))).blob(),x=await createImageBitmap(i,{imageOrientation:"flipY"}),a=new B(x);return a.flipY=!1,a.anisotropy=8,a.generateMipmaps=!0,a.minFilter=C,a.needsUpdate=!0,a}function ae({progress:h,still:i,onReady:x}){let a=(0,u.useRef)(null),{gl:y,camera:T,size:D,invalidate:P}=U(),[E,O]=(0,u.useState)(null);(0,u.useEffect)(()=>{let d=!1;return Promise.all([G("art/base.webp"),G("art/seen.webp")]).then(n=>{d||(O(n),x(),P())}).catch(()=>{}),()=>{d=!0}},[x,P]);let t=(0,u.useMemo)(()=>({uBase:{value:null},uSeen:{value:null},uT:{value:0},uRot:{value:2.1},uUn:{value:0},uShift:{value:0},uHover:{value:0},uVel:{value:0},uAsp:{value:1},uLens:{value:.34},uMidD:{value:12},uRing:{value:1},uMouse:{value:new k(.35,.05)},uRes:{value:new k(1,1)}}),[]),$=(0,u.useRef)({born:0,mx:0,my:0,spin:0,drag:0,down:!1,lx:0,p:0,lastP:0});return(0,u.useEffect)(()=>{let d=y.domElement,n=$.current,o=m=>{n.down=!0,n.lx=m.clientX},e=m=>{n.down&&(n.drag+=(m.clientX-n.lx)*.0011,n.lx=m.clientX)},s=()=>{n.down=!1};return d.addEventListener("pointerdown",o),addEventListener("pointermove",e),addEventListener("pointerup",s),addEventListener("pointercancel",s),()=>{d.removeEventListener("pointerdown",o),removeEventListener("pointermove",e),removeEventListener("pointerup",s),removeEventListener("pointercancel",s)}},[y]),_((d,n)=>{if(!E||!a.current)return;let o=Math.min(n,.05),e=$.current,s=D.width/D.height;t.uBase.value=E[0],t.uSeen.value=E[1],e.born+=o;let m=i?0:1-R(.1,2.1,e.born);e.p=i?0:c(e.p,h.current??0,7,o);let X=(e.p-e.lastP)/o;e.lastP=e.p,t.uVel.value=c(t.uVel.value,L(X*1.4,-2,2),5,o),e.mx=c(e.mx,i?0:r.x,3.5,o),e.my=c(e.my,i?0:r.y,3.5,o),e.drag*=Math.exp(-2.6*o),i||(t.uT.value+=o,t.uRot.value+=o*.12+e.drag);let M=Math.max(R(.16,.86,e.p),m),p=s<.85;t.uUn.value=M,t.uShift.value=-6+(1-e.p)*14+m*8+Math.sin(t.uT.value*.2);let f=y.domElement.getBoundingClientRect(),F=r.active&&r.px>f.left&&r.px<f.right&&r.py>f.top&&r.py<f.bottom,Y=F?(r.px-f.left)/f.width*2-1:(p?.05:.18)+Math.sin(t.uT.value*.55)*(p?.35:.2),J=F?1-(r.py-f.top)/f.height*2:.08+Math.cos(t.uT.value*.42)*.16;t.uMouse.value.x=c(t.uMouse.value.x,Y,14,o),t.uMouse.value.y=c(t.uMouse.value.y,J,14,o),t.uHover.value=c(t.uHover.value,m>.35?0:1,4,o),t.uRing.value=c(t.uRing.value,F?0:1,12,o),t.uAsp.value=s,t.uLens.value=.34*Math.min(1,s*1.4),t.uRes.value.set(y.domElement.width,y.domElement.height);let w=l(p?14.5:13,p?10.5:7.6,R(.1,1,e.p)),q=e.mx*.34+l(0,-.55,R(.2,1,e.p)),H=e.my*-.24+l(.2,-.16,e.p);T.position.set(Math.sin(q)*Math.cos(H)*w,Math.sin(H)*w,Math.cos(q)*Math.cos(H)*w),T.up.set(Math.sin(l(.07,-.1,e.p)+e.mx*.04),1,0),T.lookAt(0,0,0),t.uMidD.value=w;let K=p?L(s*.7,.3,.6):.74;a.current.scale.setScalar(l(K,p?.8:1,M)),a.current.position.set(p?l(.1,0,M):l(2.6,0,M),p?l(.2,.42,M):0,0),i&&d.invalidate()}),E?(0,v.jsx)("group",{ref:a,children:(0,v.jsxs)("mesh",{frustumCulled:!1,children:[(0,v.jsx)("planeGeometry",{args:[1,1,I*14,8]}),(0,v.jsx)("shaderMaterial",{args:[{uniforms:t,vertexShader:te,fragmentShader:oe}],side:A,alphaToCoverage:!0})]})}):null}function ne({progress:h,active:i,still:x,onReady:a}){return(0,v.jsxs)(N,{flat:!0,linear:!0,frameloop:i?"always":"never",dpr:[1,1.75],camera:{fov:34,near:.1,far:60},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},style:{position:"absolute",inset:0},"aria-hidden":"true",children:[(0,v.jsx)(j,{}),(0,v.jsx)(ae,{progress:h,still:x,onReady:a})]})}export{ne as default};

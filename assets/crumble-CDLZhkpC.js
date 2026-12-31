import{C as I,S as L,a as D,aZ as W,V as x,b as M,c as O,b6 as F,ag as q,y as z,a$ as _,b0 as A,b1 as P,z as N,o as G}from"./three.core-msULVAPL.js";function R(){const f=document.createElement("canvas");f.width=64,f.height=256;const o=f.getContext("2d"),c=o.createLinearGradient(0,0,0,256);c.addColorStop(0,"#4d6a2a"),c.addColorStop(.45,"#7f9450"),c.addColorStop(.8,"#d9d8c0"),c.addColorStop(1,"#efeada"),o.fillStyle=c,o.beginPath(),o.moveTo(32,4),o.bezierCurveTo(62,50,60,150,36,214),o.lineTo(28,214),o.bezierCurveTo(6,150,8,60,32,4),o.fill(),o.strokeStyle="#1e2a1299",o.lineWidth=1;for(let e=20;e<210;e+=5)o.beginPath(),o.moveTo(32,e+12),o.lineTo(6,e-8),o.moveTo(32,e+12),o.lineTo(58,e-8),o.stroke();o.globalCompositeOperation="destination-out",o.lineWidth=3,o.strokeStyle="#000";for(const[e,s]of[[70,1],[120,-1],[165,1]])o.beginPath(),o.moveTo(32+s*6,e+10),o.lineTo(32+s*32,e-14),o.stroke();o.globalCompositeOperation="source-over",o.strokeStyle="#e9e2cc",o.lineWidth=3,o.beginPath(),o.moveTo(32,12),o.lineTo(32,254),o.stroke();const m=new I(f);return m.colorSpace=L,m}function Q(){const m=document.createElement("canvas");m.width=128,m.height=512;const e=m.getContext("2d"),s=()=>{e.beginPath(),e.moveTo(62,6),e.bezierCurveTo(108,26,124,120,118,230),e.bezierCurveTo(114,330,96,400,64,432),e.lineTo(52,432),e.bezierCurveTo(26,396,20,300,22,200),e.bezierCurveTo(24,100,36,30,62,6),e.closePath()},d=e.createLinearGradient(0,0,0,440);d.addColorStop(0,"#2a2018"),d.addColorStop(.2,"#5a4630"),d.addColorStop(.55,"#9a8158"),d.addColorStop(.85,"#dccfae"),d.addColorStop(1,"#f1ead6"),e.fillStyle=d,s(),e.fill(),e.save(),s(),e.clip();for(let t=0;t<6;t++){const i=74+t*56;e.strokeStyle=`rgba(30,21,14,${.82-t*.11})`,e.lineWidth=21-t*1.6,e.beginPath(),e.moveTo(-6,i-34),e.quadraticCurveTo(44,i-4,58,i),e.quadraticCurveTo(78,i-6,134,i-46),e.stroke()}e.lineWidth=1.2;for(let t=16;t<470;t+=6)e.strokeStyle=t%12?"rgba(18,12,8,.34)":"rgba(255,240,208,.2)",e.beginPath(),e.moveTo(-4,t-40),e.quadraticCurveTo(42,t-6,58,t),e.quadraticCurveTo(80,t-8,132,t-52),e.stroke();const l=e.createLinearGradient(18,0,122,0);l.addColorStop(0,"rgba(255,240,210,.32)"),l.addColorStop(.3,"rgba(255,240,210,0)"),l.addColorStop(.42,"rgba(0,0,0,.3)"),l.addColorStop(.6,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(10,6,4,.4)"),e.fillStyle=l,e.fillRect(0,0,128,512),e.restore(),e.globalCompositeOperation="destination-out";for(const[t,i,a,v]of[[122,96,34,15],[122,214,44,19],[118,306,30,14],[18,168,20,12],[22,322,18,12]]){const C=t>58?-a:a;e.beginPath(),e.moveTo(t,i-v),e.lineTo(t+C,i+v*1.3),e.lineTo(t,i+v*.4),e.closePath(),e.fill()}e.globalCompositeOperation="source-over",e.lineCap="round",e.lineWidth=3.2,e.strokeStyle="#e9e1cd";for(let t=0;t<14;t++){const i=396+t*4.6,a=30-t*1.3;e.beginPath(),e.moveTo(58,i+14),e.quadraticCurveTo(58+a*.6,i+6,58+a,i-10),e.moveTo(58,i+14),e.quadraticCurveTo(58-a*.6,i+6,58-a,i-8),e.stroke()}e.strokeStyle="#f6efdc",e.beginPath(),e.lineWidth=5,e.moveTo(61,22),e.quadraticCurveTo(54,260,58,440),e.stroke(),e.beginPath(),e.lineWidth=9,e.moveTo(58,400),e.lineTo(58,506),e.stroke();const u=new I(m);return u.colorSpace=L,u}const h=90,k=`
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,E=(f,o)=>new z({uniforms:{uStrength:{value:0},uTime:{value:0},uSwell:{value:f},uCore:{value:o}},vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    uniform float uStrength, uTime, uSwell;
    varying vec3 vNormalView; varying vec3 vAt;
    ${k}
    void main() {
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      vAt = position;
      float lick = noise(position * 26. + vec3(0., -uTime * 5., uTime));
      vec3 transformed = position;
      #include <skinning_vertex>
      vec3 normalView = normalize(normalMatrix * objectNormal);
      vNormalView = normalView;
      vec4 view = modelViewMatrix * vec4(transformed, 1.);
      float unit = length(modelViewMatrix[0].xyz);
      view.xyz += normalView * unit * uSwell * (.45 + lick) * min(1.3, uStrength);
      gl_Position = projectionMatrix * view;
    }`,fragmentShader:`
    uniform float uStrength, uTime, uCore;
    varying vec3 vNormalView; varying vec3 vAt;
    ${k}
    void main() {
      float flame = noise(vAt * 30. + vec3(0., -uTime * 6., uTime));
      // The outer fire thins out towards its silhouette, so no facet of the low-poly blade shows as an edge.
      float facing = abs(normalize(vNormalView).z);
      float body = mix(smoothstep(.15, .95, facing), .35 + .65 * (1. - facing), uCore);
      float tongue = smoothstep(.35, .85, flame);
      vec3 colour = mix(vec3(.16, .0, .3), vec3(.72, .02, .05), tongue) + vec3(.9, .42, .2) * uCore * tongue * tongue * .55;
      float glow = body * mix(.35 + .65 * tongue, .3 + .5 * tongue, uCore) * uStrength;
      gl_FragColor = vec4(colour * glow, min(1., glow * mix(.75, .3, uCore)));
    }`,transparent:!0,depthWrite:!1,side:N,blending:P,blendSrc:A,blendDst:_}),j=()=>new z({uniforms:{uStrength:{value:0},uTime:{value:0},uUp:{value:new x(0,1,0)},uViewport:{value:1}},vertexShader:`
    attribute float seed;
    uniform float uStrength, uTime, uViewport; uniform vec3 uUp;
    varying float vLife; varying float vSmoke;
    void main() {
      float life = fract(uTime * (.7 + seed * .6) + seed * 17.);
      vLife = life; vSmoke = step(.55, fract(seed * 7.3));
      vec3 sway = vec3(sin(uTime * 5. + seed * 40.), cos(uTime * 4. + seed * 31.), sin(uTime * 3. + seed * 57.)) * .02 * life;
      vec4 view = modelViewMatrix * vec4(position + sway + uUp * life * (.1 + .16 * seed), 1.);
      gl_Position = projectionMatrix * view;
      float size = mix(.022 * (1. - life * .6), .1 * (.5 + life), vSmoke) * length(modelViewMatrix[0].xyz) * min(1.4, .4 + uStrength);
      gl_PointSize = max(1., size * projectionMatrix[1][1] * uViewport * .5 / gl_Position.w);
    }`,fragmentShader:`
    uniform float uStrength; varying float vLife; varying float vSmoke;
    void main() {
      float soft = max(0., 1. - 2. * length(gl_PointCoord - .5));
      float fade = sin(vLife * 3.14159) * min(1., uStrength);
      vec4 ember = vec4(mix(vec3(1., .4, .16), vec3(.7, .02, .05), vLife), .5) * soft * fade * 1.4;
      vec4 smoke = vec4(.1, .01, .15, .75) * soft * soft * fade;
      gl_FragColor = mix(ember, smoke, vSmoke);
    }`,transparent:!0,depthWrite:!1,blending:P,blendSrc:A,blendDst:_});function X(f){let o;if(f.traverse(r=>{const n=r;n.isSkinnedMesh&&n.skeleton.bones.some(g=>g.name==="sword")&&(o??(o=n))}),!(o!=null&&o.parent))return;const c=o.skeleton.bones.findIndex(r=>r.name==="sword"),m=o.skeleton.bones[c],{position:e,skinIndex:s,skinWeight:d}=o.geometry.attributes,l=o.geometry.index;if(!l)return;const u=r=>[0,1,2,3].some(n=>s.getComponent(r,n)===c&&d.getComponent(r,n)>.9),t=[];for(let r=0;r<l.count;r+=3){const n=[l.getX(r),l.getX(r+1),l.getX(r+2)];n.every(u)&&t.push(...n)}if(!t.length)return;const i=new D;for(const[r,n]of Object.entries(o.geometry.attributes))i.setAttribute(r,n);i.setIndex(t);const a=[E(.05,0),E(.01,1),j()],v=a.slice(0,2).map(r=>{const n=new W(i,r);return n.position.copy(o.position),n.quaternion.copy(o.quaternion),n.scale.copy(o.scale),n.bind(o.skeleton,o.bindMatrix),n.frustumCulled=!1,n.renderOrder=1,o.parent.add(n),n}),C=o.skeleton.boneInverses[c].clone().multiply(o.bindMatrix),H=new x,S=new Float32Array(h*3),w=new Float32Array(h);for(let r=0;r<h;r++)H.fromBufferAttribute(e,t[Math.floor(r/h*t.length)]).applyMatrix4(C).toArray(S,r*3),w[r]=r*.618034%1;const T=new D().setAttribute("position",new M(S,3)).setAttribute("seed",new M(w,1)),b=new O(T,a[2]);b.frustumCulled=!1,b.renderOrder=2;const V=new F;b.onBeforeRender=r=>{a[2].uniforms.uViewport.value=r.getCurrentViewport(V).w},m.add(b);const y=[...v,b],B=new q;return{update(r,n){const g=r>.01;for(const p of y)p.visible=g;if(g){for(const p of a)p.uniforms.uStrength.value=r,p.uniforms.uTime.value=n;a[2].uniforms.uUp.value.set(0,1,0).applyQuaternion(m.getWorldQuaternion(B).invert())}},dispose(){for(const r of y)r.removeFromParent();T.dispose();for(const r of a)r.dispose()}}}const $="crumble",U=new G(.95,.2,.06);function Y(f,o=U){const c={value:0},m=new Set;return f.traverse(e=>{const s=e;if(!s.isMesh)return;s.geometry.computeBoundingBox();const d=s.geometry.boundingBox,l={base:{value:d.min.clone()},size:{value:d.getSize(new x)}};for(const u of Array.isArray(s.material)?s.material:[s.material]){if(m.has(u))continue;m.add(u);const t=u.onBeforeCompile,i=u.customProgramCacheKey;u.onBeforeCompile=(a,v)=>{t==null||t.call(u,a,v),Object.assign(a.uniforms,{uCrumble:c,uCrumbleBase:l.base,uCrumbleSize:l.size,uCrumbleEmber:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCrumbleBase, uCrumbleSize;
varying vec3 vCrumbleAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrumbleAt = (position - uCrumbleBase) / max(uCrumbleSize, vec3(1e-5));`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCrumble;
uniform vec3 uCrumbleEmber;
varying vec3 vCrumbleAt;
float crumbleHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float crumbleNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(crumbleHash(i), crumbleHash(i + vec3(1,0,0)), f.x), mix(crumbleHash(i + vec3(0,1,0)), crumbleHash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(crumbleHash(i + vec3(0,0,1)), crumbleHash(i + vec3(1,0,1)), f.x), mix(crumbleHash(i + vec3(0,1,1)), crumbleHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float crumbleLeft() {
  float grain = crumbleNoise(vCrumbleAt * 9.) * .6 + crumbleNoise(vCrumbleAt * 27.) * .4;
  return grain * .45 + (1. - vCrumbleAt.y) * .55 - uCrumble * 1.04 + .02;
}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (uCrumble > 0. && crumbleLeft() < 0.) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (uCrumble > 0.) {
  float left = crumbleLeft();
  gl_FragColor.rgb *= mix(.25, 1., smoothstep(.0, .12, left));
  gl_FragColor.rgb += uCrumbleEmber * (1. - smoothstep(.0, .022, left)) * .8;
}`)},u.customProgramCacheKey=()=>`${i.call(u)}|${$}`,u.needsUpdate=!0}}),c}export{Y as a,Q as b,X as c,R as f};

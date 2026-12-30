import{a as _,aZ as E,V as x,b as A,c as L,b6 as I,ag as O,y as V,a$ as z,b0 as B,b1 as T,z as j,o as U}from"./three.core-msULVAPL.js";const b=90,k=`
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,M=(u,o)=>new V({uniforms:{uStrength:{value:0},uTime:{value:0},uSwell:{value:u},uCore:{value:o}},vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,side:j,blending:T,blendSrc:B,blendDst:z}),W=()=>new V({uniforms:{uStrength:{value:0},uTime:{value:0},uUp:{value:new x(0,1,0)},uViewport:{value:1}},vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:T,blendSrc:B,blendDst:z});function Q(u){let o;if(u.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.bones.some(d=>d.name==="sword")&&(o??(o=t))}),!(o!=null&&o.parent))return;const s=o.skeleton.bones.findIndex(e=>e.name==="sword"),m=o.skeleton.bones[s],{position:p,skinIndex:a,skinWeight:v}=o.geometry.attributes,l=o.geometry.index;if(!l)return;const i=e=>[0,1,2,3].some(t=>a.getComponent(e,t)===s&&v.getComponent(e,t)>.9),n=[];for(let e=0;e<l.count;e+=3){const t=[l.getX(e),l.getX(e+1),l.getX(e+2)];t.every(i)&&n.push(...t)}if(!n.length)return;const c=new _;for(const[e,t]of Object.entries(o.geometry.attributes))c.setAttribute(e,t);c.setIndex(n);const r=[M(.05,0),M(.01,1),W()],h=r.slice(0,2).map(e=>{const t=new E(c,e);return t.position.copy(o.position),t.quaternion.copy(o.quaternion),t.scale.copy(o.scale),t.bind(o.skeleton,o.bindMatrix),t.frustumCulled=!1,t.renderOrder=1,o.parent.add(t),t}),H=o.skeleton.boneInverses[s].clone().multiply(o.bindMatrix),P=new x,w=new Float32Array(b*3),y=new Float32Array(b);for(let e=0;e<b;e++)P.fromBufferAttribute(p,n[Math.floor(e/b*n.length)]).applyMatrix4(H).toArray(w,e*3),y[e]=e*.618034%1;const C=new _().setAttribute("position",new A(w,3)).setAttribute("seed",new A(y,1)),f=new L(C,r[2]);f.frustumCulled=!1,f.renderOrder=2;const F=new I;f.onBeforeRender=e=>{r[2].uniforms.uViewport.value=e.getCurrentViewport(F).w},m.add(f);const S=[...h,f],N=new O;return{update(e,t){const d=e>.01;for(const g of S)g.visible=d;if(d){for(const g of r)g.uniforms.uStrength.value=e,g.uniforms.uTime.value=t;r[2].uniforms.uUp.value.set(0,1,0).applyQuaternion(m.getWorldQuaternion(N).invert())}},dispose(){for(const e of S)e.removeFromParent();C.dispose();for(const e of r)e.dispose()}}}const $="crumble",K=new U(.95,.2,.06);function X(u,o=K){const s={value:0},m=new Set;return u.traverse(p=>{const a=p;if(!a.isMesh)return;a.geometry.computeBoundingBox();const v=a.geometry.boundingBox,l={base:{value:v.min.clone()},size:{value:v.getSize(new x)}};for(const i of Array.isArray(a.material)?a.material:[a.material]){if(m.has(i))continue;m.add(i);const n=i.onBeforeCompile,c=i.customProgramCacheKey;i.onBeforeCompile=(r,h)=>{n==null||n.call(i,r,h),Object.assign(r.uniforms,{uCrumble:s,uCrumbleBase:l.base,uCrumbleSize:l.size,uCrumbleEmber:{value:o}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCrumbleBase, uCrumbleSize;
varying vec3 vCrumbleAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrumbleAt = (position - uCrumbleBase) / max(uCrumbleSize, vec3(1e-5));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
}`)},i.customProgramCacheKey=()=>`${c.call(i)}|${$}`,i.needsUpdate=!0}}),s}export{X as a,Q as c};

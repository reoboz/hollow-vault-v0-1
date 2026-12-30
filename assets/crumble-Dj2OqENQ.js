import{a as C,aX as L,V as h,b as _,c as I,b4 as O,ag as j,y as M,aZ as V,a_ as z,a$ as T,z as U}from"./three.core-BVBp21D1.js";const b=90,A=`
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,k=(u,t)=>new M({uniforms:{uStrength:{value:0},uTime:{value:0},uSwell:{value:u},uCore:{value:t}},vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    uniform float uStrength, uTime, uSwell;
    varying vec3 vNormalView; varying vec3 vAt;
    ${A}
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
    ${A}
    void main() {
      float flame = noise(vAt * 30. + vec3(0., -uTime * 6., uTime));
      // The outer fire thins out towards its silhouette, so no facet of the low-poly blade shows as an edge.
      float facing = abs(normalize(vNormalView).z);
      float body = mix(smoothstep(.15, .95, facing), .35 + .65 * (1. - facing), uCore);
      float tongue = smoothstep(.35, .85, flame);
      vec3 colour = mix(vec3(.16, .0, .3), vec3(.72, .02, .05), tongue) + vec3(.9, .42, .2) * uCore * tongue * tongue * .55;
      float glow = body * mix(.35 + .65 * tongue, .3 + .5 * tongue, uCore) * uStrength;
      gl_FragColor = vec4(colour * glow, min(1., glow * mix(.75, .3, uCore)));
    }`,transparent:!0,depthWrite:!1,side:U,blending:T,blendSrc:z,blendDst:V}),W=()=>new M({uniforms:{uStrength:{value:0},uTime:{value:0},uUp:{value:new h(0,1,0)},uViewport:{value:1}},vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:T,blendSrc:z,blendDst:V});function X(u){let t;if(u.traverse(e=>{const o=e;o.isSkinnedMesh&&o.skeleton.bones.some(g=>g.name==="sword")&&(t??(t=o))}),!(t!=null&&t.parent))return;const l=t.skeleton.bones.findIndex(e=>e.name==="sword"),f=t.skeleton.bones[l],{position:n,skinIndex:v,skinWeight:d}=t.geometry.attributes,r=t.geometry.index;if(!r)return;const m=e=>[0,1,2,3].some(o=>v.getComponent(e,o)===l&&d.getComponent(e,o)>.9),s=[];for(let e=0;e<r.count;e+=3){const o=[r.getX(e),r.getX(e+1),r.getX(e+2)];o.every(m)&&s.push(...o)}if(!s.length)return;const i=new C;for(const[e,o]of Object.entries(t.geometry.attributes))i.setAttribute(e,o);i.setIndex(s);const a=[k(.05,0),k(.01,1),W()],B=a.slice(0,2).map(e=>{const o=new L(i,e);return o.position.copy(t.position),o.quaternion.copy(t.quaternion),o.scale.copy(t.scale),o.bind(t.skeleton,t.bindMatrix),o.frustumCulled=!1,o.renderOrder=1,t.parent.add(o),o}),H=t.skeleton.boneInverses[l].clone().multiply(t.bindMatrix),P=new h,x=new Float32Array(b*3),w=new Float32Array(b);for(let e=0;e<b;e++)P.fromBufferAttribute(n,s[Math.floor(e/b*s.length)]).applyMatrix4(H).toArray(x,e*3),w[e]=e*.618034%1;const y=new C().setAttribute("position",new _(x,3)).setAttribute("seed",new _(w,1)),c=new I(y,a[2]);c.frustumCulled=!1,c.renderOrder=2;const F=new O;c.onBeforeRender=e=>{a[2].uniforms.uViewport.value=e.getCurrentViewport(F).w},f.add(c);const S=[...B,c],N=new j;return{update(e,o){const g=e>.01;for(const p of S)p.visible=g;if(g){for(const p of a)p.uniforms.uStrength.value=e,p.uniforms.uTime.value=o;a[2].uniforms.uUp.value.set(0,1,0).applyQuaternion(f.getWorldQuaternion(N).invert())}},dispose(){for(const e of S)e.removeFromParent();y.dispose();for(const e of a)e.dispose()}}}const $="crumble";function D(u){const t={value:0},l=new Set;return u.traverse(f=>{const n=f;if(!n.isMesh)return;n.geometry.computeBoundingBox();const v=n.geometry.boundingBox,d={base:{value:v.min.clone()},size:{value:v.getSize(new h)}};for(const r of Array.isArray(n.material)?n.material:[n.material]){if(l.has(r))continue;l.add(r);const m=r.onBeforeCompile,s=r.customProgramCacheKey;r.onBeforeCompile=(i,a)=>{m==null||m.call(r,i,a),Object.assign(i.uniforms,{uCrumble:t,uCrumbleBase:d.base,uCrumbleSize:d.size}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCrumbleBase, uCrumbleSize;
varying vec3 vCrumbleAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrumbleAt = (position - uCrumbleBase) / max(uCrumbleSize, vec3(1e-5));`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCrumble;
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
  gl_FragColor.rgb += vec3(.95, .2, .06) * (1. - smoothstep(.0, .022, left)) * .8;
}`)},r.customProgramCacheKey=()=>`${s.call(r)}|${$}`,r.needsUpdate=!0}}),t}export{D as a,X as c};

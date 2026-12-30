import{a as h,aX as O,V as y,b as x,c as j,b4 as L,ag as W,y as k,aZ as V,a_ as M,a$ as C,z as U}from"./three.core-BVBp21D1.js";const u=90,b=`
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,S=(f,o)=>new k({uniforms:{uStrength:{value:0},uTime:{value:0},uSwell:{value:f},uCore:{value:o}},vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    uniform float uStrength, uTime, uSwell;
    varying vec3 vNormalView; varying vec3 vAt;
    ${b}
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
    ${b}
    void main() {
      float flame = noise(vAt * 30. + vec3(0., -uTime * 6., uTime));
      // The outer fire thins out towards its silhouette, so no facet of the low-poly blade shows as an edge.
      float facing = abs(normalize(vNormalView).z);
      float body = mix(smoothstep(.15, .95, facing), .35 + .65 * (1. - facing), uCore);
      float tongue = smoothstep(.35, .85, flame);
      vec3 colour = mix(vec3(.16, .0, .3), vec3(.72, .02, .05), tongue) + vec3(.9, .42, .2) * uCore * tongue * tongue * .55;
      float glow = body * mix(.35 + .65 * tongue, .3 + .5 * tongue, uCore) * uStrength;
      gl_FragColor = vec4(colour * glow, min(1., glow * mix(.75, .3, uCore)));
    }`,transparent:!0,depthWrite:!1,side:U,blending:C,blendSrc:M,blendDst:V}),X=()=>new k({uniforms:{uStrength:{value:0},uTime:{value:0},uUp:{value:new y(0,1,0)},uViewport:{value:1}},vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:C,blendSrc:M,blendDst:V});function Q(f){let o;if(f.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.bones.some(s=>s.name==="sword")&&(o??(o=t))}),!(o!=null&&o.parent))return;const c=o.skeleton.bones.findIndex(e=>e.name==="sword"),v=o.skeleton.bones[c],{position:T,skinIndex:A,skinWeight:_}=o.geometry.attributes,n=o.geometry.index;if(!n)return;const z=e=>[0,1,2,3].some(t=>A.getComponent(e,t)===c&&_.getComponent(e,t)>.9),r=[];for(let e=0;e<n.count;e+=3){const t=[n.getX(e),n.getX(e+1),n.getX(e+2)];t.every(z)&&r.push(...t)}if(!r.length)return;const m=new h;for(const[e,t]of Object.entries(o.geometry.attributes))m.setAttribute(e,t);m.setIndex(r);const i=[S(.05,0),S(.01,1),X()],P=i.slice(0,2).map(e=>{const t=new O(m,e);return t.position.copy(o.position),t.quaternion.copy(o.quaternion),t.scale.copy(o.scale),t.bind(o.skeleton,o.bindMatrix),t.frustumCulled=!1,t.renderOrder=1,o.parent.add(t),t}),F=o.skeleton.boneInverses[c].clone().multiply(o.bindMatrix),I=new y,d=new Float32Array(u*3),g=new Float32Array(u);for(let e=0;e<u;e++)I.fromBufferAttribute(T,r[Math.floor(e/u*r.length)]).applyMatrix4(F).toArray(d,e*3),g[e]=e*.618034%1;const p=new h().setAttribute("position",new x(d,3)).setAttribute("seed",new x(g,1)),a=new j(p,i[2]);a.frustumCulled=!1,a.renderOrder=2;const B=new L;a.onBeforeRender=e=>{i[2].uniforms.uViewport.value=e.getCurrentViewport(B).w},v.add(a);const w=[...P,a],N=new W;return{update(e,t){const s=e>.01;for(const l of w)l.visible=s;if(s){for(const l of i)l.uniforms.uStrength.value=e,l.uniforms.uTime.value=t;i[2].uniforms.uUp.value.set(0,1,0).applyQuaternion(v.getWorldQuaternion(N).invert())}},dispose(){for(const e of w)e.removeFromParent();p.dispose();for(const e of i)e.dispose()}}}export{Q as c};

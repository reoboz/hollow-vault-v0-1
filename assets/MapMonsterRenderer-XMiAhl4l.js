var nt=Object.defineProperty;var lt=(a,e,t)=>e in a?nt(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var x=(a,e,t)=>lt(a,typeof e!="symbol"?e+"":e,t);import{W as ct}from"./three.module-Dwom2J3c.js";import{c as Ze,G as ht}from"./GLTFLoader-C906CaB0.js";import{M as dt}from"./meshopt_decoder.module-D6ReAWPT.js";import{m as de,p as ft}from"./assets-gTeJkmpA.js";import{a2 as pt,a3 as mt}from"./index-Cyl0GDcD.js";import{l as ut}from"./modelLoader-CX2NXEtH.js";import{ah as ae,ad as fe,ai as vt,M as X,a4 as gt,aj as yt,ak as wt,al as Ce,am as xt,an as Mt,a1 as bt,a2 as St,ao as At,ap as Pt,b as kt,c as Ct,m as Te}from"./animationPlayback-BEE2M_6G.js";import{M as Tt}from"./modelSizing-eUL6kcWG.js";import{a6 as be,t as Et,ag as je,n as q,V as L,K as Qe,y as _t,a$ as Ee,b0 as Lt,b1 as It,b2 as Rt,z as Se,i as ce,o as Z,X as Ft,aQ as zt,H as pe,a as Pe,F as G,ab as Ut,x as _e,a7 as Bt,ah as Ot,a2 as W,k as Nt,A as Je,f as Le,g as Ie,C as Ht,S as et,Q as Dt,ak as Gt,ai as Re,E as Wt,e as Fe,m as Ae,d as ze,aM as Ue,L as Vt,q as qt,b3 as Be,$ as Oe,aN as Kt,aq as $t,af as D,a5 as Xt,r as Yt,b as Zt,b4 as jt,M as me,b5 as tt,aW as ue,aX as Qt}from"./three.core-DissO_pL.js";import{T as Jt}from"./TerrainDepthMask-CYMtGpfz.js";import{M as eo}from"./DungeonTerrainRenderer-Cqpcf6H5.js";import"./BufferGeometryUtils-wN9lLtLx.js";import"./index-BJ1rc82q.js";import"./presentation-Qkhp_cis.js";import"./pickupPolicy-B0zASULo.js";import"./items-CnomzAsS.js";import"./dungeonStones-CupM6OJR.js";import"./approachLessons-3m_zAHSM.js";import"./phaseECatalog-DmnN_TvZ.js";import"./index-GxYKD3eh.js";import"./visibility-BuaOqkmi.js";import"./stone-DzoU3cXP.js";import"./monsterLootV2-BmTvx1z5.js";import"./chestPool-D2LvoNHw.js";import"./chronoStriker-CJC6UW47.js";import"./audio-Ba5u8BR1.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-CXAzUQWs.js";const to=Math.PI*1.5,oo="YXZ";function so(a,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(a),offsetZ:t*Math.cos(a)}}const I=`
  uniform float uT;
  uniform float uCalm;
  uniform vec3 uToward;
  float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
  float ease(float x) { x = clamp(x, 0., 1.); return 1. - pow(1. - x, 3.); }
  vec3 toCamera() { return vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); }
  // Tiles across and along the blow, from the frame whose +z is the direction to the opponent.
  vec3 facing(vec3 p) { return vec3(p.x * uToward.z + p.z * uToward.x, p.y, -p.x * uToward.x + p.z * uToward.z); }
  mat3 spin(vec3 k, float a) {
    float s = sin(a), c = cos(a), q = 1. - c;
    return mat3(c + k.x * k.x * q, k.y * k.x * q + k.z * s, k.z * k.x * q - k.y * s,
      k.x * k.y * q - k.z * s, c + k.y * k.y * q, k.z * k.y * q + k.x * s,
      k.x * k.z * q + k.y * s, k.y * k.z * q - k.x * s, c + k.z * k.z * q);
  }
`,ve=I+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,io=I+`
  varying vec2 vPlace;
  void main() {
    float r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float grown = .12 + .74 * ease(uT / .24);
    float fingers = fbm(vec3(cos(a) * 3.2, sin(a) * 3.2, 2.)) * .42 + noise(vec3(vPlace * 15., 4.)) * .12;
    float cover = smoothstep(grown, grown - .24, r + fingers * .55);
    float veins = pow(1. - abs(2. * noise(vec3(vPlace * 9., 9.)) - 1.), 7.) + pow(1. - abs(2. * noise(vec3(vPlace * 21., 3.)) - 1.), 9.) * .7;
    float grain = fbm(vec3(vPlace * 26., 1.));
    vec3 color = mix(vec3(.30, .47, .58), vec3(.86, .95, 1.), clamp(grain * .55 + veins * .75, 0., 1.));
    gl_FragColor = vec4(color, cover * (.34 + .5 * veins + .2 * grain) * (1. - smoothstep(.72, 1., uT)));
  }
`,ao=I+`
  varying vec2 vPlace;
  float surface(vec2 p) {
    float flow = uT * 2.6, h = fbm(vec3(p * 4.2 + fbm(vec3(p * 2.5, flow)) * 1.3, flow));
    for (int i = 0; i < 7; i++) {
      float n = float(i), born = fract(uT * 2.4 + hash(vec3(n, 2., 5.)));
      vec2 at = (vec2(hash(vec3(n, 1., 0.)), hash(vec3(n, 0., 3.))) - .5) * .95;
      float d = length(p - at) / (.05 + .1 * born);
      h += (smoothstep(1., .72, d) - smoothstep(.8, .3, d) * .5) * .5 * (1. - born);
    }
    return h;
  }
  void main() {
    float r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float grown = .1 + .56 * ease(uT / .26) - .16 * smoothstep(.7, 1., uT);
    float edge = grown - r - (fbm(vec3(cos(a) * 1.9, sin(a) * 1.9, uT)) - .45) * .3;
    float cover = smoothstep(0., .06, edge);
    if (cover < .01) discard;
    float h = surface(vPlace), e = .012;
    vec3 n = normalize(vec3(h - surface(vPlace + vec2(e, 0.)), e * 3.4, h - surface(vPlace + vec2(0., e))));
    vec3 v = toCamera(), l = normalize(vec3(-.45, .8, .4));
    float shine = pow(max(dot(n, normalize(l + v)), 0.), 60.), rim = smoothstep(.09, 0., edge);
    vec3 color = mix(vec3(.035, .075, .02), vec3(.23, .42, .06), smoothstep(.25, .85, h)) * (.5 + .7 * max(dot(n, l), 0.));
    color = mix(color, vec3(.17, .06, .2), .45 * smoothstep(.55, .2, h)) + vec3(.78, .95, .45) * shine * .8 + vec3(.2, .34, .05) * rim * .5;
    gl_FragColor = vec4(color, cover * .9 * (1. - smoothstep(.76, 1., uT)));
  }
`,ro=I+`
  varying vec2 vPlace;
  float band(float r, float at, float width) { return exp(-pow((r - at) / width, 2.)); }
  void main() {
    float turn = uT * .9, r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float size = mix(.92, .58, ease(uT / .34)); r /= size;
    float slot = floor((a + turn) / 6.2831853 * 16.), inSlot = fract((a + turn) / 6.2831853 * 16.) - .5;
    vec2 cell = vec2(inSlot * 3.2, (r - .83) * 12.);
    float strokes = 0.;
    for (int i = 0; i < 3; i++) {
      float n = float(i); vec2 p = vec2(hash(vec3(slot, n, 1.)), hash(vec3(slot, n, 2.))) - .5, q = vec2(hash(vec3(slot, n, 3.)), hash(vec3(slot, n, 4.))) - .5;
      p *= vec2(1.1, 1.5); q *= vec2(1.1, 1.5);
      vec2 along = q - p; float t = clamp(dot(cell - p, along) / max(dot(along, along), .001), 0., 1.);
      strokes += exp(-pow(length(cell - p - along * t) / .1, 2.));
    }
    float lines = band(r, .97, .012) + band(r, .69, .009) + strokes * step(abs(r - .83), .13);
    float embers = .55 + .75 * fbm(vec3(vPlace * 11., uT * 5.));
    float halo = band(r, .85, .2) * .16;
    float life = smoothstep(0., .14, uT) * (1. - smoothstep(.62, 1., uT)), flash = exp(-pow((uT - .36) / .06, 2.));
    vec3 color = mix(vec3(.36, .1, .85), vec3(.9, .74, 1.), clamp(lines * .55 + flash * .5, 0., 1.));
    gl_FragColor = vec4(color, clamp((lines * embers + halo) * life * (1. + flash), 0., 1.));
  }
`,Ne=I+`
  attribute vec3 aBase, aCentre, aInfo;
  varying vec3 vNormal, vPlace;
  varying float vHeight, vBurst, vSeed;
  void main() {
    float grow = clamp((uT - aInfo.x) / .15, 0., 1.);
    // Overshoots a little, like something driven up through the floor.
    float rise = 1. + 2.2 * pow(grow - 1., 3.) + 1.2 * pow(grow - 1., 2.);
    float burst = clamp((uT - .66 - aInfo.y * .07) / .3, 0., 1.);
    vec3 axis = normalize(vec3(aInfo.z - .5, aInfo.y - .3, fract(aInfo.z * 7.) - .5));
    mat3 tumble = spin(axis, burst * (3. + 7. * aInfo.z));
    vec3 local = aCentre + tumble * (position - aCentre) * (1. - burst * .65);
    vec3 away = normalize(aBase + aCentre + vec3(0., .12, 0.) + axis * .35);
    vec3 at = aBase + local * vec3(mix(.55, 1., grow), rise, mix(.55, 1., grow)) + away * burst * (.28 + .5 * aInfo.z) * (1. - uCalm);
    at.y = max(.01, at.y - .95 * burst * burst);
    vNormal = normalize(mat3(modelMatrix) * (tumble * normal));
    vPlace = aBase + position; vHeight = position.y; vBurst = burst; vSeed = aInfo.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
    if (grow <= 0. || burst >= 1.) gl_Position = vec4(2., 2., 2., 1.);
  }
`,He=I+`
  varying vec3 vNormal, vPlace;
  varying float vHeight, vBurst, vSeed;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(); if (dot(n, v) < 0.) n = -n;
    vec3 key = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.4), lit = max(dot(n, key), 0.);
    float glint = pow(max(dot(reflect(-key, n), v), 0.), 34.);
    // Trapped air and fractures, seen a little deeper than the surface.
    vec3 inside = vPlace - v * .05;
    float crack = pow(1. - abs(2. * noise(inside * vec3(15., 7., 15.)) - 1.), 12.), cloud = fbm(inside * vec3(8., 4., 8.));
    float hoar = smoothstep(.22, 0., vHeight + (cloud - .5) * .22);
    vec3 color = mix(vec3(.07, .22, .34), vec3(.42, .68, .82), lit * .75 + cloud * .35);
    color = mix(color, vec3(.83, .94, 1.), clamp(rim * .7 + crack * .55 + hoar * .6, 0., 1.)) + vec3(1.) * glint;
    float alpha = clamp(.3 + .16 * cloud + rim * .45 + crack * .4 + hoar * .35 + glint, 0., .95);
    if (!gl_FrontFacing) { color *= .62; alpha *= .7; }
    gl_FragColor = vec4(color, alpha * (1. - smoothstep(.55, 1., vBurst)));
  }
`,no=I+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec2 vUv; varying float vLife, vSeed;
  void main() {
    vUv = uv; vSeed = aSeed.x * 40.;
    float a = aSeed.y * 6.2831853, size, life; vec3 at;
    #if SMOKE_SHAPE == 0
      // Cold air rolling away over the floor.
      life = clamp((uT - aSeed.z * .12) / .85, 0., 1.);
      at = vec3(cos(a), 0., sin(a)) * (.2 + .55 * ease(life)); at.y = .1 + .1 * life; size = .42 + .4 * life;
    #elif SMOKE_SHAPE == 1
      // Fumes that climb around the body.
      life = clamp((uT - aSeed.z * .34) / .66, 0., 1.);
      a += life * 1.6; at = vec3(cos(a), 0., sin(a)) * (.32 - .12 * life + .1 * aSeed.w); at.y = .1 + life * (.6 + .5 * aSeed.w); size = .3 + .42 * life;
    #elif SMOKE_SHAPE == 2
      // Darkness drawn in to the throat.
      life = clamp((uT - aSeed.z * .2) / .72, 0., 1.);
      a += life * 2.4; at = vec3(cos(a), 0., sin(a)) * mix(.75, .2, ease(life)); at.y = mix(.2 + aSeed.w * .8, .72, ease(life)); size = .36 + .16 * life;
    #elif SMOKE_SHAPE == 3
      life = clamp(uT * 1.15, 0., 1.);
      at = facing(vec3((aSeed.x - .5) * .5 * ease(life), .5 + (aSeed.z - .4) * .45 * ease(life), .42 + (aSeed.w - .5) * .25)); size = .14 + .36 * ease(life);
    #else
      // Dust thrown up around the feet by the turn of the body.
      life = clamp(uT * 1.1, 0., 1.);
      at = vec3(cos(a), 0., sin(a)) * (.25 + .6 * ease(life)); at.y = .06 + .14 * life; size = .22 + .36 * life;
    #endif
    vLife = life;
    vec4 eye = modelViewMatrix * vec4(at, 1.);
    float turn = (aSeed.w - .5) * 2. + life * (aSeed.x - .5) * 2., s = sin(turn), c = cos(turn);
    eye.xy += mat2(c, s, -s, c) * position.xy * size * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,lo=I+`
  uniform vec3 uDark, uLight; uniform float uStrength;
  varying vec2 vUv; varying float vLife, vSeed;
  void main() {
    vec2 p = vUv - .5; float r = length(p) * 2.;
    float body = fbm(vec3(p * 4.4 + vSeed, vLife * 1.3 + vSeed)), shade = body - fbm(vec3((p + vec2(-.05, .07)) * 4.4 + vSeed, vLife * 1.3 + vSeed));
    float density = smoothstep(1., .15, r + (body - .5) * .9) * smoothstep(.2 + vLife * .22, .74, body + .16);
    float life = smoothstep(0., .16, vLife) * (1. - smoothstep(.5, 1., vLife));
    gl_FragColor = vec4(mix(uDark, uLight, clamp(body * .9 + shade * 4. - .1, 0., 1.)), density * life * uStrength);
  }
`,De=I+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec2 vUv; varying float vLife, vBright;
  // Where a spark is at time t of its own life.
  vec3 path(float t) {
    float a = aSeed.x * 6.2831853;
    #if SPARK_SHAPE == 0
      // Steel on steel: a fan thrown up and back from the point of contact.
      vec3 v = vec3((aSeed.x - .5) * 2.6, .5 + aSeed.y * 1.5, -.7 + (aSeed.z - .5) * 1.9) * (.35 + aSeed.w * .95);
      float drag = (1. - exp(-2.6 * t)) / 2.6;
      vec3 p = facing(vec3(0., .56, .42)) + facing(v) * drag * 1.5; p.y -= 1.25 * t * t;
    #elif SPARK_SHAPE == 1
      // Embers shed along the sweep of the blade.
      float along = aSeed.x * 1.15 - .575, b = along * 3.14159;
      vec3 out3 = vec3(sin(b), 0., cos(b)), side = vec3(cos(b), 0., -sin(b));
      vec3 p = facing(out3 * .9 + vec3(0., .55 + along * .35, 0.) + (side * (.5 + aSeed.y) + out3 * aSeed.z * .7) * (1. - exp(-3. * t)) * .5); p.y += (aSeed.w - .25) * .5 * t - .6 * t * t;
    #elif SPARK_SHAPE == 2
      // Ice dust hanging in the air, sinking slowly.
      vec3 p = vec3(cos(a), 0., sin(a)) * (.15 + .55 * aSeed.y); p.y = .15 + aSeed.z * 1.05 - .3 * t + sin(t * 5. + a) * .03;
    #else
      // Motes pulled up into the seal.
      float b = a + t * 3.; vec3 p = vec3(cos(b), 0., sin(b)) * mix(.62, .22, t); p.y = aSeed.z * .3 + t * .75;
    #endif
    return p;
  }
  void main() {
    vUv = uv;
    #if SPARK_SHAPE < 2
      float delay = aSeed.y * .06, t = clamp((uT - delay) / (.45 + .5 * aSeed.z), 0., 1.), trail = .05, width = .015 + .015 * aSeed.w;
    #elif SPARK_SHAPE == 2
      float t = clamp((uT - .1 - aSeed.w * .25) / .62, 0., 1.), trail = 0., width = .016 + .02 * aSeed.w;
    #else
      float t = clamp((uT - aSeed.w * .4) / .55, 0., 1.), trail = .035, width = .012 + .012 * aSeed.y;
    #endif
    vec4 head = modelViewMatrix * vec4(path(t), 1.), tail = modelViewMatrix * vec4(path(max(0., t - trail)), 1.);
    vec2 along = head.xy - tail.xy; float size = length(modelMatrix[0].xyz), reach = length(along);
    vec2 dir = reach > .0005 ? along / reach : vec2(0., 1.), across = vec2(-dir.y, dir.x);
    vec4 eye = mix(tail, head, uv.y);
    eye.xy += across * position.x * width * size * 2. + dir * position.y * width * size * 2.;
    vLife = t;
    #if SPARK_SHAPE == 2
      vBright = pow(.5 + .5 * sin(t * 30. + aSeed.x * 60.), 5.) * smoothstep(0., .1, t) * (1. - smoothstep(.7, 1., t));
    #else
      vBright = smoothstep(0., .03, t) * pow(1. - t, 1.3) * (.75 + .25 * sin(t * 70. + aSeed.x * 50.));
    #endif
    gl_Position = projectionMatrix * eye;
    if (t <= 0. || t >= 1. || (uCalm > .5 && aIndex > .35)) gl_Position = vec4(2., 2., 2., 1.);
  }
`,Ge=I+`
  uniform vec3 uHot, uCool;
  varying vec2 vUv; varying float vLife, vBright;
  void main() {
    float across = abs(vUv.x - .5) * 2., core = exp(-across * across * 9.), halo = exp(-across * across * 2.5) * .4;
    #if SPARK_SHAPE == 2
      float r = length(vUv - .5) * 2.; core = exp(-r * r * 9.); halo = exp(-r * r * 3.) * .3;
      float along = 1.;
    #else
      float along = smoothstep(0., .75, vUv.y) * smoothstep(1., .9, vUv.y);
    #endif
    gl_FragColor = vec4(mix(uHot, uCool, clamp(vLife * 1.5 + across * .3, 0., 1.)), clamp((core + halo) * along * vBright, 0., 1.));
  }
`,co=I+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    float t = clamp((uT - aSeed.z * .42) / (.36 + .2 * aSeed.w), 0., 1.), a = aSeed.x * 6.2831853;
    float pop = smoothstep(.86, 1., t), size = (.018 + .055 * aSeed.y * aSeed.y) * smoothstep(0., .3, t) * (1. + pop * .5);
    // Clings to the pool, then lets go.
    float lift = smoothstep(.25, 1., t);
    vec3 at = vec3(cos(a + lift), 0., sin(a + lift)) * (.14 + .32 * aSeed.w);
    at.y = size * .4 + lift * lift * (.35 + .55 * aSeed.y); at.x += sin(t * 9. + a) * .025 * lift;
    float wobble = sin(t * 24. + a) * .1;
    vNormal = normalize(mat3(modelMatrix) * normal); vPop = pop; vLife = t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at + position * size * vec3(1. + wobble, 1. - wobble, 1. + wobble), 1.);
    if (t <= 0. || t >= 1. || (uCalm > .5 && aIndex > .4)) gl_Position = vec4(2., 2., 2., 1.);
  }
`,ho=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,fo=I+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    // Two loops of 22 links, wound against each other, that close on the throat.
    float ring = step(.5, aIndex), slot = fract(aIndex * 2.), close = ease(uT / .34);
    float a = slot * 6.2831853 + (ring * 2. - 1.) * (1. - close) * 3.4 + ring * .2;
    float radius = mix(.95, .245, close) + .012 * sin(uT * 60.) * exp(-pow((uT - .38) / .05, 2.)), tilt = mix(-.3, .34, ring);
    vec3 out3 = vec3(cos(a), 0., sin(a)), side = vec3(-sin(a), 0., cos(a));
    float scale = mix(1.25, .62, close), quarter = mod(floor(slot * 22. + .5), 2.) * 1.5708 + .35;
    vec3 u = out3 * cos(quarter) + vec3(0., 1., 0.) * sin(quarter), w = cross(side, u);
    mat3 frame = mat3(side, u, w);
    vec3 at = out3 * radius + vec3(0., mix(.5 + ring * .35, .66 + ring * .07, close) + out3.x * radius * tilt + out3.z * radius * tilt * .6, 0.);
    // The links fall apart into cinders at the end, one after another.
    float gone = smoothstep(.72 + aSeed.x * .14, .86 + aSeed.x * .14, uT);
    at.y -= gone * gone * .4;
    vNormal = normalize(mat3(modelMatrix) * (frame * normal)); vPlace = position * 14. + aSeed.xyz * 9.;
    vHeat = exp(-pow((uT - .37) / .07, 2.)) + gone * .9;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at + frame * position * scale * (1. - gone), 1.);
  }
`,po=I+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,mo=I+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,uo=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,vo=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,go=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    float head = ease(uT / .3) * 1.12, behind = head - vUv.x;
    if (behind < 0.) discard;
    float cooling = smoothstep(.2, .95, uT);
    // Streaks run along the stroke; the inner side tears first.
    float streak = fbm(vec3(vUv.x * 2.2 - uT * 1.4, vUv.y * 17., 2.)), tear = fbm(vec3(vUv.x * 7., vUv.y * 5., uT * 3.));
    float edge = pow(vUv.y, 5.), body = smoothstep(.05, 1., vUv.y) * (.22 + .95 * streak);
    float tip = exp(-behind * 9.) * (1. - cooling), taper = smoothstep(0., .12, vUv.x) * smoothstep(1., .86, vUv.x);
    float cover = (body * .55 + edge * .95 + tip * vUv.y * .7) * taper * smoothstep(cooling * 1.05 - .22, cooling * 1.05 + .06, tear * .8 + vUv.y * .35);
    vec3 color = mix(vec3(.55, .05, .02), vec3(1., .42, .12), clamp(body + edge * .5, 0., 1.));
    color = mix(color, vec3(1., .93, .8), clamp(edge * (1.2 - cooling) + tip * .8, 0., 1.));
    gl_FragColor = vec4(color, clamp(cover * (1. - cooling * .75), 0., 1.));
  }
`,yo={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function wo(a,e){const t=Math.max(0,Math.min(1,e));return a==="parry"||a==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const re=-3;function ot(a){let e=a>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function xo(){const a=ot(71),e=[],t=[],s=[],o=[],i=[],r=(l,c,h,d,p,y)=>{const b=new Bt(d*.72,d,h*.74,6,3).translate(0,h*.37,0),T=new Ot(d*.72,h*.26,6,1).translate(0,h*.87,0),S=Math.atan2(c,l),A=a(),E=new W().makeRotationAxis(new L(Math.sin(S),0,-Math.cos(S)),p).multiply(new W().makeRotationY(a()*Math.PI));for(const P of[b,T]){const w=P.toNonIndexed().applyMatrix4(E),f=w.getAttribute("position");w.computeVertexNormals();const v=w.getAttribute("normal");for(let g=0;g<f.count;g+=3){const M=[0,0,0];for(let m=g;m<g+3;m++)M[0]+=f.getX(m)/3,M[1]+=f.getY(m)/3,M[2]+=f.getZ(m)/3;const u=a();for(let m=g;m<g+3;m++)e.push(f.getX(m),f.getY(m),f.getZ(m)),t.push(v.getX(m),v.getY(m),v.getZ(m)),s.push(l,0,c),o.push(M[0],M[1],M[2]),i.push(y,A,u)}w.dispose(),P.dispose()}};for(let l=0;l<9;l++){const c=l/9*Math.PI*2+a()*.35,h=Math.sin(c)>.35;r(Math.cos(c)*.36,Math.sin(c)*.34,(h?.34:.8)+a()*.22,.075+a()*.05,.12+a()*.2,a()*.07)}for(let l=0;l<12;l++){const c=a()*Math.PI*2,h=.44+a()*.14;r(Math.cos(c)*h,Math.sin(c)*h,.12+a()*.17,.03+a()*.03,.35+a()*.4,.05+a()*.1)}const n=new Pe;return n.setAttribute("position",new G(e,3)),n.setAttribute("normal",new G(t,3)),n.setAttribute("aBase",new G(s,3)),n.setAttribute("aCentre",new G(o,3)),n.setAttribute("aInfo",new G(i,3)),n}function J(a,e,t){const s=new Ut,o=ot(t);s.index=a.index;for(const i of["position","normal","uv"])a.getAttribute(i)&&s.setAttribute(i,a.getAttribute(i));return s.setAttribute("aSeed",new _e(Float32Array.from({length:e*4},o),4)),s.setAttribute("aIndex",new _e(Float32Array.from({length:e},(i,r)=>r/e),1)),s.instanceCount=e,s}function Mo(){const e=[],t=[],s=[];for(let i=0;i<=48;i++){const r=i/48,n=(r-.5)*Math.PI*1.15,l=Math.sin(r*Math.PI),c=.94,h=c-.03-.3*Math.pow(l,.8);for(const[d,p]of[[h,0],[c,1]])e.push(Math.sin(n)*d,0,Math.cos(n)*d),t.push(r,p);if(i<48){const d=i*2;s.push(d,d+1,d+2,d+1,d+3,d+2)}}const o=new Pe;return o.setAttribute("position",new G(e,3)),o.setAttribute("uv",new G(t,2)),o.setIndex(s),o}class bo{constructor(e){x(this,"active",new Map);x(this,"idle",[]);x(this,"shown",new Set);x(this,"shapes",[]);x(this,"geometry");this.scene=e;const t=new be(1,1),s=new Et(1,3),o=new je(.052,.019,8,18);o.scale(1.45,1,1),this.shapes.push(t,s,o),this.geometry={ice:xo(),ground:new be(2,2).rotateX(-Math.PI/2),quad:t,smoke:J(t,16,5),sparks:J(t,90,11),snow:J(t,46,23),bubbles:J(s,22,31),chain:J(o,44,41),slash:Mo()}}build(e){const t={uT:{value:0},uToward:{value:new L(0,0,1)},uCalm:{value:0}},s=new q,o=[],i=(c,h,d,p,{own:y={},glow:b=!1,side:T=Se,depthWrite:S=!1,defines:A={}}={})=>{const E=new _t({vertexShader:h,fragmentShader:d,uniforms:{...t,...y},defines:A,transparent:!0,depthWrite:S,side:T,...b?{blending:Rt,blendSrc:It,blendDst:Ee,blendSrcAlpha:Lt,blendDstAlpha:Ee}:{}}),P=new ce(c,E);return P.frustumCulled=!1,P.userData.order=p,s.add(P),o.push(E),P},r=c=>({value:new Z().setHex(c,Ft)}),n=(c,h,d,p,y)=>i(this.geometry.smoke,no,lo,y,{own:{uDark:r(c),uLight:r(h),uStrength:{value:p}},defines:{SMOKE_SHAPE:String(d)}}),l=(c,h,d,p)=>i(this.geometry.sparks,De,Ge,p,{own:{uHot:r(c),uCool:r(h)},glow:!0,defines:{SPARK_SHAPE:String(d)}});return e==="freeze"?(i(this.geometry.ground,ve,io,re),i(this.geometry.ice,Ne,He,1,{side:zt}),i(this.geometry.ice,Ne,He,2,{side:pe}),n(9417932,15267583,0,.3,3),i(this.geometry.snow,De,Ge,4,{own:{uHot:r(16777215),uCool:r(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(i(this.geometry.ground,ve,ao,re),n(1385487,6130220,1,.62,2),i(this.geometry.bubbles,co,ho,3,{side:pe})):e==="silence"?(i(this.geometry.ground,ve,ro,re,{glow:!0}),n(722707,3810656,2,.55,1),i(this.geometry.chain,fo,po,2,{side:pe,depthWrite:!0}),l(14928127,6958041,3,3)):e==="parry"?(n(4931640,10522492,3,.3,1),i(this.geometry.quad,mo,uo,2,{own:{uHot:r(16774106),uCool:r(16751164)},glow:!0}),l(16774360,16742940,0,3)):(n(3813161,9074534,4,.4,-1),i(this.geometry.slash,vo,go,2,{glow:!0}),l(16769712,16728594,1,3)),{cue:e,group:s,uniforms:t,materials:o}}update(e,t){var n,l,c,h;let s=this.active.get(e.key);if(!s){const d=this.idle.findIndex(p=>p.cue===e.cue);s=d>=0?this.idle.splice(d,1)[0]:this.build(e.cue),this.active.set(e.key,s)}this.shown.add(e.key);const{group:o,uniforms:i}=s;o.parent||this.scene.add(o),o.position.set(t.x,0,t.z),o.scale.setScalar(e.size);for(const d of o.children){const p=d.userData.order;d.renderOrder=t.renderOrder+p*.001,p===re&&d.position.set(((((n=e.ground)==null?void 0:n.x)??e.x)-e.x)/e.size,0,((((l=e.ground)==null?void 0:l.y)??e.y)-e.y)*t.rowDepth/e.size)}i.uT.value=Math.max(0,Math.min(1,e.progress)),i.uCalm.value=e.reducedMotion?1:0;const r=i.uToward.value;r.set(((c=e.toward)==null?void 0:c.x)??0,0,(((h=e.toward)==null?void 0:h.y)??1)*t.rowDepth),r.lengthSq()<1e-6&&r.set(0,0,1),r.normalize()}prune(e){for(const[t,s]of this.active)if(!this.shown.has(t)&&(s.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(s);else for(const o of s.materials)o.dispose();this.shown.clear()}warm(e,t){const o=["silence","freeze","poison","parry","counter"].map(r=>this.build(r)),i=new Qe;for(const{group:r}of o)i.add(r);e.compile(i,t);for(const r of o)r.group.removeFromParent(),this.idle.push(r)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const ge=7,We="#b46bff",So=.7,Ao=.4,Po=.35;function ye(a,e){const t=document.createElement("canvas");t.width=a,t.height=a;const s=t.getContext("2d");s&&e(s,a);const o=new Ht(t);return o.colorSpace=et,o}function ko(a,e){const t=e/2,s=e*.36;a.clearRect(0,0,e,e),a.translate(t,t),a.shadowColor=We,a.shadowBlur=e*.04,a.strokeStyle=We,a.lineWidth=e*.03,a.beginPath(),a.arc(0,0,s,0,Math.PI*2),a.stroke(),a.strokeStyle="#ecd6ff",a.lineWidth=e*.012,a.beginPath(),a.arc(0,0,s,0,Math.PI*2),a.stroke();const o=s-e*.07,i=s+e*.12,r=e*.04,n=s+e*.01;for(let l=0;l<4;l++)a.save(),a.rotate(l*Math.PI/2),a.beginPath(),a.moveTo(0,-i),a.lineTo(r,-n),a.lineTo(0,-o),a.lineTo(-r,-n),a.closePath(),a.fillStyle="#a45cff",a.fill(),a.lineWidth=e*.01,a.strokeStyle="#f2e2ff",a.stroke(),a.restore()}function Co(a,e){a.clearRect(0,0,e,e);const t=a.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),a.fillStyle=t,a.beginPath(),a.moveTo(e*.5,e*.04),a.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),a.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),a.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),a.fill()}function To(a,e){a.clearRect(0,0,e,e);const t=a.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),a.fillStyle=t,a.fillRect(0,0,e,e)}const we={transparent:!0,depthWrite:!1,blending:Je,toneMapped:!1};class Eo{constructor(e){x(this,"fx",new Map);x(this,"textures");x(this,"markerGeometry",new be(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:ye(256,ko),wisp:ye(128,Co),glow:ye(128,To)}),this.textures}create(e){const t=this.ensureTextures(),s=new q,o=new ce(this.markerGeometry,new Nt({map:t.marker,...we}));o.position.y=.02;const i=new Le(new Ie({map:t.glow,...we})),r=Array.from({length:ge},()=>new Le(new Ie({map:t.wisp,...we})));s.add(o,i,...r),this.scene.add(s);let n=0;for(let c=0;c<e.length;c++)n=n*31+e.charCodeAt(c)>>>0;const l={group:s,marker:o,glow:i,wisps:r,phase:n%1e3/1e3};return this.fx.set(e,l),l}update(e,t){const s=this.fx.get(e)??this.create(e),{x:o,z:i,renderOrder:r,width:n,alpha:l,now:c}=t,h=Math.max(t.height,n*.95,.7),d=c/1e3+s.phase*10;s.group.visible=l>0,s.group.position.set(o,0,i);const p=Math.max(1.15,n*1.5),y=.8+.2*Math.sin(d*2.4);s.marker.scale.setScalar(p),s.marker.rotation.y=d*.5,s.marker.renderOrder=r-.6,s.marker.material.opacity=l*y*So,s.glow.position.set(0,h*.5,0),s.glow.scale.setScalar(Math.max(n,h)*1.7*(.95+.05*Math.sin(d*3))),s.glow.renderOrder=r-.5,s.glow.material.opacity=l*Ao*(.6+.25*Math.sin(d*1.7)),s.wisps.forEach((b,T)=>{const S=.55+T%3*.12,A=(d*S+T/ge)%1,E=T/ge*Math.PI*2+d*.6,P=n*.36*(1-A*.35),w=Math.sin(Math.PI*A);b.position.set(Math.cos(E)*P,h*(.05+.95*A),Math.sin(E)*P*.5);const f=h*(.55+.4*w);b.scale.set(f*.85,f,1),b.material.rotation=Math.sin(d*3+T*1.7)*.18,b.material.opacity=l*Po*Math.min(1,w*1.15),b.renderOrder=r+(Math.sin(E)>0?.5:-.4)})}prune(e,t){var s;for(const[o,i]of this.fx)if(!e.has(o)){if((s=t==null?void 0:t.get(o))!=null&&s.elite){i.group.visible=!1;continue}this.scene.remove(i.group),i.group.traverse(r=>{const n=r.material;n==null||n.dispose()}),this.fx.delete(o)}}dispose(){var e,t,s;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(s=this.textures)==null||s.glow.dispose(),this.textures=void 0}}const te=.15,oe=.65,Y=new L(.299,.587,.114),_o=`ash-${te}-${oe}`;function Lo(a){const e=a.onBeforeCompile;a.onBeforeCompile=(s,o)=>{e==null||e.call(a,s,o),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${Y.x}, ${Y.y}, ${Y.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${te.toFixed(3)}) * ${oe.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=a.customProgramCacheKey;a.customProgramCacheKey=()=>`${t.call(a)}|${_o}`,a.needsUpdate=!0}function Io(a){const e=a.r*Y.x+a.g*Y.y+a.b*Y.z;return a.clone().set((e+(a.r-e)*te)*oe,(e+(a.g-e)*te)*oe,(e+(a.b-e)*te)*oe)}const Ro=new Set([5,33,41,50,71,80,88,99,141,199]),xe=new Z(11050200),st=.5,it=5,at=.02,Fo=`dark-rim-${st}-${it}-${at}`;function zo(a){return Ro.has(a)}function Uo(a){const e=a.onBeforeCompile;a.onBeforeCompile=(s,o)=>{e==null||e.call(a,s,o),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
	{
		float darkRim = pow(1.0 - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), ${it.toFixed(2)});
		outgoingLight += vec3(${xe.r.toFixed(3)}, ${xe.g.toFixed(3)}, ${xe.b.toFixed(3)}) * darkRim * ${st.toFixed(3)} * (1.0 - saturate(dot(outgoingLight, vec3(0.333)) * 2.5));
		outgoingLight += vec3(${at.toFixed(3)});
	}
#include <opaque_fragment>`)};const t=a.customProgramCacheKey;a.customProgramCacheKey=()=>`${t.call(a)}|${Fo}`,a.needsUpdate=!0}const Bo=.12;function Ve(a){const e=a.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function Oo(a,e){return a===void 0?0:Math.max(0,Math.min(Bo,(e-a)/1e3))}function No(a){return Ze(a)}function qe(a){a.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function Ho(a,e){const t=Te("attack",a.durationMs),s=Math.min(1,Te("attack",a.followUpAt)/Math.max(1,t)),o={...a,followUp:void 0,followUpAt:void 0,durationMs:a.followUpAt};return e<s?{inFollowUp:!1,progress:e/Math.max(1e-6,s),attack:o}:{inFollowUp:!0,progress:(e-s)/Math.max(1e-6,1-s),attack:o}}const Do=new $t(new L(0,1,0),0),Go=[Do],Wo=new Z("#4ddcff"),Vo=new Z("#ff3434"),Ke=new Z("#fff2d8"),qo=new Z("#8a1038"),Me=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let $e,Xe;function Ko(a,e,t){const s=Me[Math.max(0,Math.min(Me.length-1,Math.floor(t)))];if(s===Me[0])return;const o=new q;o.name="chest-tier-ornaments",o.scale.setScalar(1/a.scale.x);const i=(n,l=1,c=!1)=>{const h=new Yt({color:n,emissive:n,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:l<1,opacity:l});return c&&(h.blending=Je),e.push({material:h,opacity:l,transparent:l<1,depthWrite:!c}),h};if(s.gem!==void 0){$e??($e=new Xt(.045));const n=new ce($e,i(s.gem));n.position.set(0,.27,.2),o.add(n)}let r;if(s.halo){Xe??(Xe=new je(.4,.012,6,40)),r=new q;const n=new ce(Xe,i(16769658,.7,!0));n.rotation.x=Math.PI/2,r.add(n),r.position.y=.03,o.add(r)}return a.add(o),r}const rt=Tt,H=Math.sin(rt),$o=Math.cos(rt),ee=kt/Ct,Xo=new Set;class Yo{constructor(){x(this,"canvas",document.createElement("canvas"));x(this,"renderer");x(this,"scene",new Qe);x(this,"camera",new Dt(-.5,.5,.5,-.5,.01,100));x(this,"wallDepthMask",new Jt(this.scene));x(this,"eliteEffects",new Eo(this.scene));x(this,"cueEffects",new bo(this.scene));x(this,"cuesWarmed",!1);x(this,"warmedVariants",new Set);x(this,"activeUids",new Set);x(this,"eliteUids",new Set);x(this,"activeChestUids",new Set);x(this,"actors",new Map);x(this,"chestActors",new Map);x(this,"models",new Map);x(this,"pendingModels",new Map);x(this,"floorKey");x(this,"floorTypes");x(this,"chestModel");x(this,"scavengerModel");x(this,"scavengerIdleClip");x(this,"scavengerLoading");x(this,"hookahModel");x(this,"hookahIdleClip");x(this,"hookahLoading");x(this,"hemisphereLight",new Gt(14741503,5593419,2.1));x(this,"keyLight",new Re(16773334,2.7));x(this,"fillLight",new Re(7457262,1.2));x(this,"pointLights",Array.from({length:eo},()=>new Wt(16777215,0)));x(this,"borrowedLamp");x(this,"pointPositions",[]);x(this,"disposed",!1);x(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new ct({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=et,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[s,o]of[[this.keyLight,t.key],[this.fillLight,t.fill]])s.color.set((o==null?void 0:o.color)??16777215),s.intensity=(o==null?void 0:o.intensity)??0,o&&s.position.set(o.direction.x,o.direction.y,o.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((s,o)=>{const i=t.points[o];s.intensity=(i==null?void 0:i.intensity)??0,i&&(s.color.set(i.color),s.distance=i.distance,s.decay=i.decay,this.pointPositions[o]=i.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const s=this.loadModels(e),o=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([s,o]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,s){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const o=new Map(s.map(i=>[i.uid,i.type]));for(const[i,r]of this.actors)o.get(i)!==r.type&&(this.releaseMonster(r),this.actors.delete(i));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[i,r]of this.models)this.floorTypes.has(i)||(this.releaseModel(r.root),this.models.delete(i),this.warmedVariants.delete(i*2),this.warmedVariants.delete(i*2+1))}releaseModel(e){const t=new Set;e.traverse(s=>{const o=s;if(o.isMesh){o.geometry.dispose();for(const i of Array.isArray(o.material)?o.material:[o.material])for(const r of Object.values(i))r instanceof Fe&&t.add(r)}});for(const s of t)s.dispose()}clearChestActors(){var e,t;for(const s of this.chestActors.values()){(e=s.mixer)==null||e.stopAllAction(),(t=s.mixer)==null||t.uncacheRoot(s.root),qe(s.root),this.scene.remove(s.root);for(const o of s.materials)o.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var i;if((i=this.floorTypes)==null||i.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const s=de(e);if(!s)return Promise.resolve();const o=ut(s).then(r=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const n=r.scene;n.traverse(l=>{const c=l;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const h=Array.isArray(c.material)?c.material:[c.material];for(const d of h){const p=d.map;p&&this.configureTexture(p)}}),this.models.set(s.gameMonsterId,{root:n,clips:r.animations,animationConfig:r.animationConfig,sizing:r.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,o),o}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Ve(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Ve(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,s){const o=await new ht().setMeshoptDecoder(dt).loadAsync(ft(e)),i=new Ae().setFromObject(o.scene);if(i.isEmpty())throw new Error(`${e} contains no visible geometry`);const r=i.getSize(new L),n=Math.min(t/Math.max(r.x,r.z),s/r.y),l=i.getCenter(new L),c=new q;c.scale.setScalar(n);const h=new q;return h.name="prop-contents",h.position.set(-l.x,-i.min.y,-l.z),h.add(o.scene),c.add(h),c.traverse(d=>{const p=d;if(!p.isMesh)return;p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!1;const y=p;y.isSkinnedMesh&&!y.boundingSphere&&(y.geometry.boundingSphere||y.geometry.computeBoundingSphere(),y.boundingSphere=y.geometry.boundingSphere.clone());const b=Array.isArray(p.material)?p.material:[p.material];for(const T of b){const S=T.map;S&&this.configureTexture(S)}}),{root:c,clips:o.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,s=0){const o=this.chestActors.get(e),i=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!i)return o;const r=t==="chest"?i.clone(!0):No(i),n=[];r.traverse(p=>{const y=p;if(!y.isMesh)return;const T=(Array.isArray(y.material)?y.material:[y.material]).map(S=>{const A=S.clone();A.side=Se;const E="color"in A?A.color.clone():void 0;return n.push({material:A,opacity:A.opacity,transparent:A.transparent,depthWrite:A.depthWrite,color:E}),A});y.material=Array.isArray(y.material)?T:T[0]});let l;const c=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&c){l=new ze(r);const p=l.clipAction(c);p.setLoop(Ue,1/0),p.play(),p.time=Zo(e)*c.duration}const h=t==="chest"?Ko(r,n,s):void 0,d={model:t,root:r,materials:n,mixer:l,spin:h,bob:t!=="chest"&&!l?r.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,d),this.scene.add(r),d}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const o of e){const i=pt(o),r=o.type*2+Number(i);if(this.warmedVariants.has(r))continue;const n=this.actors.get(o.uid);if((n==null?void 0:n.type)===o.type&&n.ash===i){this.warmedVariants.add(r);continue}const l=this.ensureActor(o.uid,o.type,i);l&&(t.push(l),this.warmedVariants.add(r))}if(!t.length)return;const s=[];for(const o of this.actors.values())t.includes(o)||!o.root.visible||(o.root.visible=!1,s.push(o.root));for(const o of t){o.root.visible=!0;for(const{material:i}of o.materials)for(const r of Object.values(i))r instanceof Fe&&this.renderer.initTexture(r)}this.renderer.compile(this.scene,this.camera);for(const o of t)o.root.visible=!1,o.root.removeFromParent();for(const o of s)o.visible=!0}configureTexture(e){e.magFilter=Vt,e.minFilter=qt,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,s=!1){const o=this.actors.get(e);if(o&&o.type===t&&o.ash===s)return o;const i=this.models.get(t),r=de(t);if(!i){r&&this.loadMonster(t).catch(()=>{});return}if(!r)return;const n=new q,l=Ze(i.root),c=ae(l,"upper_arm.L"),h=ae(l,"upper_arm.R"),d=ae(l,"forearm.L"),p=ae(l,"forearm.R"),y=[];l.traverse(T=>{const S=T;if(!S.isMesh)return;const E=(Array.isArray(S.material)?S.material:[S.material]).map(w=>{var k,_;const f=w.clone();f.side=Se;const v=f,g=v.vertexColors&&!v.map,M=!v.vertexColors&&((k=v.map)==null?void 0:k.userData.mimeType)==="image/jpeg",u=!f.transparent&&f.opacity===1&&!f.alphaTest&&f.blending===Be&&!v.alphaMap&&(g||M);u&&(f.forceSinglePass=!0,f.blending=Oe),s&&Lo(f),zo(t)&&Uo(f);let m="color"in f?v.color.clone():void 0;return s&&m&&!v.map&&(m=Io(m)),y.push({material:f,opacity:f.opacity,transparent:f.transparent,singlePassFade:u,depthWrite:f.depthWrite,color:m,emissive:v.vertexColors?(_=v.emissive)==null?void 0:_.clone():void 0}),f});S.material=Array.isArray(S.material)?E:E[0],S.frustumCulled=!1;const P=S;P.isSkinnedMesh&&!P.boundingSphere&&(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),P.boundingSphere=P.geometry.boundingSphere.clone())}),n.add(l);const b={type:t,ash:s,root:n,mixer:i.clips.length?new ze(n):void 0,actions:new Map,materials:y,activeClip:"",lastFrameAt:0,summonArms:c&&h?{left:c,right:h,leftBase:c.quaternion.clone(),rightBase:h.quaternion.clone()}:void 0,summonElbows:d&&p?{left:d,right:p,leftBase:d.quaternion.clone(),rightBase:p.quaternion.clone()}:void 0};return o&&this.releaseMonster(o),this.actors.set(e,b),this.scene.add(n),b}actionFor(e,t,s,o,i){var T,S,A,E,P;if(e.activeClip===s&&e.activeAction)return e.activeAction;const r=o==null?void 0:o.attackVariant;if(t==="summon"&&!(i&&((S=(T=this.models.get(e.type))==null?void 0:T.animationConfig.special)!=null&&S[i]))){e.activeClip!==s&&((A=e.mixer)==null||A.stopAllAction(),(E=e.mixer)==null||E.update(0),e.activeAction=void 0,e.activeClip=s);return}const n=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,l=this.models.get(e.type),c=i?(P=l==null?void 0:l.animationConfig.special)==null?void 0:P[i]:void 0,h=c?fe((l==null?void 0:l.clips)??[],n,c,!0):void 0;if(c&&h&&e.mixer)return this.startAction(e,`special:${i}`,h,c,s);let p=t==="ability"?(o==null?void 0:o.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(o==null?void 0:o.hitVariant)==="ability"?"hit_ability":t==="attack"&&r==="ability"?"attack_ability":t==="attack"&&r==="far"?"attack_far":t==="attack"&&r==="close"?"attack_close":n,y=(l==null?void 0:l.animationConfig[p])??(l==null?void 0:l.animationConfig[n]);if(!y)return;let b=fe((l==null?void 0:l.clips)??[],n,y);if(!b&&p!==n&&(p=n,y=l==null?void 0:l.animationConfig[n],y&&(b=fe((l==null?void 0:l.clips)??[],n,y))),!(!b||!e.mixer||!y))return this.startAction(e,p,b,y,s)}startAction(e,t,s,o,i){if(!e.mixer)return;let r=e.actions.get(t);return r||(r=e.mixer.clipAction(s),e.actions.set(t,r)),e.activeClip!==i&&(r.reset(),r.enabled=!0,r.setLoop(o.loop?Ue:Kt,o.loop?1/0:1),r.clampWhenFinished=!o.loop,r.timeScale=o.playback_speed??1,vt(r,e.activeAction),e.activeAction=r,e.activeClip=i),r}applyMaterialState(e,t,s,o,i,r){var c;const n=t===1&&!s&&!o&&!i&&!r;if(n&&e.neutralMaterials)return;e.neutralMaterials=n;const l=r&&r.depth>.001?Go:null;for(const h of e.materials){const{material:d}=h;(((c=d.clippingPlanes)==null?void 0:c.length)??0)!==((l==null?void 0:l.length)??0)&&(d.clippingPlanes=l,d.needsUpdate=!0),d.opacity=h.opacity*t,d.transparent=h.transparent||t<.999,h.singlePassFade&&(d.blending=d.transparent?Be:Oe),d.depthWrite=t>=.999&&h.depthWrite;const{color:p,emissive:y}=d;h.emissive&&(y.copy(h.emissive),i>0&&y.lerp(Ke,Math.min(.18,i*i*.18))),h.color&&p&&(p.copy(h.color),s?p.lerp(Wo,.55):o&&p.lerp(Vo,.62),r&&r.tint>0&&p.lerp(qo,Math.min(.8,r.tint*.8)),i>0&&p.lerp(Ke,Math.min(.55,i*.5)))}}renderFrame(e,t,s,o,i,r,n,l=[],c,h=[],d=Xo){if(!this.ready)return;(this.canvas.width!==s||this.canvas.height!==o)&&this.renderer.setSize(s,o,!1);const p=t.width,y=t.height*X,b=p/2,T=y/(2*H),S=24;this.camera.left=-p/2,this.camera.right=p/2,this.camera.top=y/2,this.camera.bottom=-y/2,this.camera.position.set(b,H*S,T+$o*S),this.camera.lookAt(b,0,T),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(n,t,t.x-.5,t.y-.5-ee/H);const{activeUids:A,eliteUids:E,activeChestUids:P}=this;A.clear(),E.clear(),P.clear();for(const w of e){const{monster:f,animation:v}=w,g=this.ensureActor(f.uid,f.type,!!w.ash);if(!g)continue;g.root.parent||this.scene.add(g.root),A.add(f.uid);const M=w.placement??(v?gt(v,i,r):void 0),u=(M==null?void 0:M.kind)??"idle",m=u==="attack"&&(v!=null&&v.followUp)?Ho(v,(M==null?void 0:M.progress)??0):void 0,k=u==="idle"?mt(f):m!=null&&m.inFollowUp?v==null?void 0:v.followUp:v==null?void 0:v.clip,_=u==="idle"?`idle:${k??""}`:`${u}:${(v==null?void 0:v.attackVariant)??(v==null?void 0:v.hitVariant)??(v==null?void 0:v.abilityClip)??""}:${k??""}:${(v==null?void 0:v.startedAt)??0}`,F=u==="move"&&v?{x:v.to.x-v.from.x,y:v.to.y-v.from.y}:void 0,R=u==="move"&&!(v!=null&&v.keepFacing)&&F&&(F.x||F.y)?F:(v==null?void 0:v.monster.facing)??f.facing,z=de(f.type),B=this.models.get(f.type),K=f.type===11,$=Math.atan2(R.x,R.y)+yt(f.type),U=K&&B?so($,B.sizing):void 0,V=(U==null?void 0:U.lift)??0,j=(M==null?void 0:M.progress)??i/1e3%1,se=Math.max(0,Math.min(1,w.visibilityAlpha*((M==null?void 0:M.alpha)??1))),Q=f.size??1,ke=f.x+((M==null?void 0:M.offsetX)??0)-t.x+Q/2,ie=(f.y+((M==null?void 0:M.offsetY)??0)-t.y+Q/2)*X+ee;if(g.root.visible=se>0,g.root.position.set(ke+((U==null?void 0:U.offsetX)??0),V,ie/H+((U==null?void 0:U.offsetZ)??0)),g.root.renderOrder=ie,g.root.rotation.order=K?oo:"XYZ",g.root.rotation.set(K?to:0,$,0),f.type===119&&u==="move"){const C=1+.12*Math.sin(2*Math.PI*j),N=1/Math.sqrt(C);g.root.scale.set(N,C,N)}else g.root.scale.setScalar(1);Q>1&&g.root.scale.multiplyScalar(Q);const he=this.actionFor(g,u,_,v,k),O=g.root.children[0];if(O==null||O.rotation.set(0,0,0),u==="summon"&&M&&g.summonArms&&!he){const C=wt(M.progress);g.summonArms.left.quaternion.copy(g.summonArms.leftBase).multiply(new D().setFromAxisAngle(new L(0,0,1),C.left)),g.summonArms.right.quaternion.copy(g.summonArms.rightBase).multiply(new D().setFromAxisAngle(new L(0,0,1),C.right)),g.summonElbows&&(g.summonElbows.left.quaternion.copy(g.summonElbows.leftBase).multiply(new D().setFromAxisAngle(new L(0,0,1),-C.elbowBend)),g.summonElbows.right.quaternion.copy(g.summonElbows.rightBase).multiply(new D().setFromAxisAngle(new L(0,0,1),C.elbowBend)))}if(he&&g.mixer){const C=g.lastFrameAt?Math.max(0,Math.min(.12,(i-g.lastFrameAt)/1e3)):.05,N=m?m.inFollowUp?m.progress:Ce(m.attack,u,m.progress):Ce(v,u,j);xt(g.mixer,he,u,N,C)}else{const C=Mt((z==null?void 0:z.rig_archetype)??"humanoid",u,j,i);g.root.scale.x*=C.scaleX,g.root.scale.y*=C.scaleY,g.root.scale.z*=C.scaleZ,g.root.position.y=V+C.lift;const N=(z==null?void 0:z.model.forward_axis)==="-Z"?-1:1;O==null||O.rotation.set(C.pitch*N,0,C.roll*N)}if(u==="attack"&&(v==null?void 0:v.attackVariant)==="somersault"&&O){const C=At(j);g.root.position.y+=C.lift,O.rotation.x+=C.pitch*((z==null?void 0:z.model.forward_axis)==="-Z"?-1:1)}if(v&&bt(v)&&O){const C=Pt(j);g.root.position.y+=C.lift,g.root.scale.y*=C.scaleY,g.root.scale.z*=C.scaleZ,O.rotation.x+=C.pitch*((z==null?void 0:z.model.forward_axis)==="-Z"?-1:1)}if(w.rise){const C=B==null?void 0:B.sizing,N=C?Math.max(.5,C.sourceSize.y*C.scale):1;g.root.position.y-=w.rise.depth*N*1.05,g.root.position.x+=w.rise.shiverX}if(this.applyMaterialState(g,se,!!f.frozen,(f.burn??0)>0,(M==null?void 0:M.flash)??0,w.rise),w.elite&&se>0){E.add(f.uid);const C=B==null?void 0:B.sizing;this.eliteEffects.update(f.uid,{x:ke,z:ie/H,renderOrder:ie,height:C?Math.max(.5,C.sourceSize.y*C.scale):1,width:St(f.type).tiles*Q,alpha:se,now:i})}g.lastFrameAt=i}for(const w of l){const f=this.ensureChestActor(w.uid,w.model??"chest",w.quality??0);if(!f)continue;P.add(w.uid);const v=Math.max(0,Math.min(1,w.visibilityAlpha)),g=w.x-t.x+.5,M=(w.y-t.y+.5)*X+ee;f.root.position.set(g,0,M/H);const u=w.lookAt?Math.atan2(w.lookAt.x-w.x,w.lookAt.y-w.y):0;f.root.rotation.set(0,u,0),f.mixer?(f.mixer.update(Oo(f.lastFrameAt,i)),f.lastFrameAt=i):f.bob&&(f.bobBase??(f.bobBase=f.bob.position.y),f.bob.position.y=f.bobBase+Math.sin(i/900+w.x*1.7)*.012/f.root.scale.y),f.spin&&(f.spin.rotation.y=i/1800),f.root.renderOrder=M,f.root.visible=v>0;for(const m of f.materials)m.material.opacity=m.opacity*v,m.material.transparent=m.transparent||v<.999,m.material.depthWrite=v>.999&&m.depthWrite}this.pointPositions.forEach((w,f)=>{this.pointLights[f].position.set(w.x-t.x,w.y,((w.z-t.y)*X+ee)/H)}),this.placeCues(h,t,d),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera))}placeCues(e,t,s){var r,n;const o=this.pointLights[this.pointLights.length-1];let i=0;for(const l of e){const c=l.x-t.x+.5,h=(l.y-t.y+.5)*X+ee,d=h/H;this.cueEffects.update(l,{x:c,z:d,renderOrder:h,rowDepth:X/H});const p=yo[l.cue],y=p.intensity*wo(l.cue,l.progress)*(l.light??1)*(l.reducedMotion?.4:1);y<=i||(i=y,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(p.color),o.intensity=y,o.distance=3.2,o.decay=1.6,o.position.set(c+(((r=l.toward)==null?void 0:r.x)??0)*.45,p.height*l.size,d+(((n=l.toward)==null?void 0:n.y)??0)*.45+.35))}!i&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(s)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:s,activeChestUids:o}=this;this.eliteEffects.prune(s,e);for(const[r,n]of this.actors)t.has(r)||(n.root.visible=!1,n.root.removeFromParent());const i=e??t;if(this.actors.size>i.size+12){const r=[...this.actors].filter(([n])=>!i.has(n));r.sort((n,l)=>n[1].lastFrameAt-l[1].lastFrameAt);for(let n=0;n<r.length-12;n++){const[l,c]=r[n];this.releaseMonster(c),this.actors.delete(l)}}for(const[r,n]of this.chestActors)n.root.visible=o.has(r)&&n.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),qe(e.root);for(const s of e.materials)s.material.dispose()}dispose(){var e,t,s;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose();for(const o of this.actors.values())this.releaseMonster(o);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const o of this.models.values())this.releaseModel(o.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(o=>{const i=o;if(!i.isMesh)return;i.geometry.dispose(),(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>n.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(o=>{const i=o;if(!i.isMesh)return;i.geometry.dispose(),(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>n.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(s=this.hookahModel)==null||s.traverse(o=>{const i=o;if(!i.isMesh)return;i.geometry.dispose(),(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>n.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function Zo(a){let e=2166136261;for(let t=0;t<a.length;t++)e=Math.imul(e^a.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const jo=700;function Qo(a){let e=a;for(;e.parent instanceof tt&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function Jo(a){const e=a.geometry,t=e.getAttribute("position"),s=e.getAttribute("skinIndex"),o=e.getAttribute("skinWeight"),i=e.getIndex(),r=(i==null?void 0:i.count)??t.count,n=u=>i?i.getX(u):u,l=[],c=new Map,h=Array.from({length:t.count},(u,m)=>{const k=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let _=c.get(k);return _===void 0&&(_=l.length,l.push(_),c.set(k,_)),_}),d=u=>{for(;l[u]!==u;)l[u]=l[l[u]],u=l[u];return u};for(let u=0;u<r;u+=3){const m=d(h[n(u)]);l[d(h[n(u+1)])]=m,l[d(h[n(u+2)])]=m}const p=a.skeleton.bones,y=p.map(u=>p.indexOf(Qo(u))),b=(u,m)=>{for(let k=u;k<u+3;k++)for(let _=0;_<4;_++){const F=y[s.getComponent(n(k),_)];m.set(F,(m.get(F)??0)+o.getComponent(n(k),_))}},T=u=>[...u].reduce((m,k)=>k[1]>m[1]?k:m)[0],S=new Map;for(let u=0;u<r;u+=3){const m=d(h[n(u)]);let k=S.get(m);k||(k={triangles:[],weights:new Map},S.set(m,k)),k.triangles.push(u),b(u,k.weights)}const A=[];for(const u of S.values()){if(u.triangles.length<=jo){A.push({boneIndex:T(u.weights),triangles:u.triangles});continue}const m=new Map;for(const k of u.triangles){const _=new Map;b(k,_);const F=T(_);m.set(F,[...m.get(F)??[],k])}for(const[k,_]of m)A.push({boneIndex:k,triangles:_})}const E=[],P=[],w=[],f=new Ae().setFromBufferAttribute(t),v=new L,g=A.map(({boneIndex:u,triangles:m},k)=>{const _=new Map,F=new Ae;for(const K of m)for(let $=K;$<K+3;$++){const U=n($);let V=_.get(U);V===void 0&&(V=E.length,_.set(U,V),E.push(U),P.push(k,0,0,0),F.expandByPoint(v.fromBufferAttribute(t,U))),w.push(V)}const R=F.getSize(new L),z=F.getCenter(new L),B=Math.max(R.x,R.y,R.z);return{boneIndex:u,center:z,axis:new L(+(R.x===B),+(R.y===B),+(R.z===B)).normalize(),halfThickness:Math.min(R.x,R.y,R.z)/2,height:(z.y-f.min.y)/Math.max(1e-6,f.max.y-f.min.y)}}),M=new Pe;for(const[u,m]of Object.entries(e.attributes)){if(u==="skinIndex"||u==="skinWeight")continue;const k=new Float32Array(E.length*m.itemSize);E.forEach((_,F)=>{for(let R=0;R<m.itemSize;R++)k[F*m.itemSize+R]=m.getComponent(_,R)}),M.setAttribute(u,new Zt(k,m.itemSize))}return M.setAttribute("skinIndex",new jt(P,4)),M.setAttribute("skinWeight",new G(P.map((u,m)=>m%4===0?1:0),4)),M.setIndex(w),M.computeBoundingSphere(),{geometry:M,shards:g}}const ne=a=>Math.max(0,Math.min(1,a)),es=a=>a*a*(3-2*a),le=(a,e)=>{const t=Math.sin((a+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ye=new L(0,1,0);function ts(a,e,t,s,o,i,r,n=new W){const l=ne((t-le(e,1)*.04)/(.16+a.height*.08)),c=.42+a.height*.32,h=es(ne((t-c)/.22));if(l<=0||h>=1)return n.identity();const d=le(e,2)*Math.PI*2,p=.1+le(e,3)*.3,y=new L(r.x+Math.cos(d)*p,i,r.z+Math.sin(d)*p),b=new L(Math.cos(d*3),0,Math.sin(d*3)),T=new D().setFromUnitVectors(o,b),S=1-(1-l)**2,A=new L(me.lerp(s.x,y.x,S),me.lerp(s.y,y.y,l*l),me.lerp(s.z,y.z,S)),E=new D().slerp(T,l);if(l>=1&&h<=0){const P=le(e,1)*.04+.16+a.height*.08,w=ne((t-P)/.09),f=ne((t-c+.1)/.1);A.y+=Math.sin(w*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*f,E.premultiply(new D().setFromAxisAngle(Ye,Math.sin(t*150+e)*.16*f))}if(h>0){const P=Math.sin(h*Math.PI),w=P*.16;A.lerp(s,h),A.x+=Math.cos(d+h*Math.PI*1.5)*w,A.z+=Math.sin(d+h*Math.PI*1.5)*w,A.y+=P*.12,E.slerp(new D,h),E.premultiply(new D().setFromAxisAngle(Ye,P*1.4))}return n.makeRotationFromQuaternion(E).setPosition(A).multiply(new W().makeTranslation(-s.x,-s.y,-s.z))}const os=14;class Is extends Yo{constructor(){super();x(this,"shattered",new Map);x(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const s=t.find(i=>i.type===os),o=s&&this.actors.get(s.uid);o==null||o.root.traverse(i=>{i instanceof ue&&this.shatter(i)})}renderFrame(t,...s){var o;for(const{monster:i,revival:r}of t){const n=(o=this.actors.get(i.uid))==null?void 0:o.root,l=this.revivals.get(i.uid);if(l&&(r===void 0||l.root!==n)&&this.finish(i.uid,l),r===void 0||!n)continue;const c=this.revivals.get(i.uid)??this.begin(i.uid,n);c.progress=r}super.renderFrame(t,...s)}dispose(){for(const[t,s]of this.revivals)this.finish(t,s);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let s=this.shattered.get(t.geometry);return s||(s=Jo(t),this.shattered.set(t.geometry,s)),s}begin(t,s){const o=[];s.traverse(n=>{n instanceof ue&&o.push(n)});const i=o.map(n=>{const l=this.shatter(n),c=new ue(l.geometry,n.material);return c.position.copy(n.position),c.quaternion.copy(n.quaternion),c.scale.copy(n.scale),c.frustumCulled=!1,c.boundingSphere=l.geometry.boundingSphere.clone(),c.bind(new Qt(l.shards.map(()=>new tt),l.shards.map(()=>new W)),n.bindMatrix),n.parent.add(c),n.visible=!1,{body:n,loose:c,model:l}}),r={root:s,progress:0,parts:i};return this.revivals.set(t,r),r}finish(t,s){for(const{body:o,loose:i}of s.parts)o.visible=!0,i.removeFromParent(),i.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:s,parts:o}){const i=t.getWorldPosition(new L),r=new W,n=new W,l=new W,c=new L,h=new L;for(const{body:d,loose:p,model:y}of o)y.shards.forEach((b,T)=>{r.multiplyMatrices(d.skeleton.bones[b.boneIndex].matrixWorld,d.skeleton.boneInverses[b.boneIndex]),n.multiplyMatrices(r,d.bindMatrix),c.copy(b.center).applyMatrix4(n),h.copy(b.axis).transformDirection(n);const S=i.y+b.halfThickness*n.getMaxScaleOnAxis();ts(b,T,s,c,h,S,i,l),p.skeleton.bones[T].matrixWorld.multiplyMatrices(l,r)})}}export{Is as MapMonsterRenderer};

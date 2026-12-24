var ht=Object.defineProperty;var dt=(i,e,t)=>e in i?ht(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var M=(i,e,t)=>dt(i,typeof e!="symbol"?e+"":e,t);import{W as ft}from"./three.module-Bg2tO5xi.js";import{c as je,G as mt}from"./GLTFLoader-C785V8Ol.js";import{M as pt}from"./meshopt_decoder.module-D6ReAWPT.js";import{m as ue,p as vt}from"./assets-n9Fm3H5x.js";import{a2 as ut,a3 as gt}from"./index-b1Edk4-L.js";import{l as yt}from"./modelLoader-D2WYk4S-.js";import{ah as ce,ad as ge,ai as wt,M as Y,a4 as xt,aj as bt,ak as Mt,al as _e,am as St,an as At,a1 as Pt,a2 as kt,ao as Ct,ap as Tt,b as Et,c as _t,m as Re}from"./animationPlayback-JlVgseGM.js";import{M as Rt}from"./modelSizing-Drpf0OKd.js";import{a6 as Ce,t as It,ag as Qe,ah as Je,n as X,a$ as et,V as I,K as tt,y as zt,b0 as Ie,b1 as Lt,b2 as Ft,b3 as Bt,z as fe,i as me,o as ee,X as Nt,aQ as Ht,H as j,aY as Ut,a3 as Ot,a1 as Dt,ab as Gt,x as ze,a as re,F as L,B as Vt,a7 as Wt,a2 as W,k as Kt,A as ot,f as Le,g as Fe,C as qt,S as st,Q as Xt,ak as $t,ai as Be,E as Zt,e as Ne,m as Te,d as He,aM as Ue,L as Yt,q as jt,b4 as Oe,$ as De,aN as Qt,aq as Jt,af as V,a5 as eo,r as to,b as oo,b5 as so,M as ye,b6 as at,aW as we,aX as ao}from"./three.core-DYmu8W8i.js";import{T as io}from"./TerrainDepthMask-DSMMjwx8.js";import{M as ro}from"./DungeonTerrainRenderer-Bj47W7VA.js";import"./BufferGeometryUtils-DlgShON1.js";import"./index-BZWTUNU2.js";import"./presentation-D8mESxVq.js";import"./pickupPolicy-BQdizC68.js";import"./items-Pe-939d2.js";import"./dungeonStones-CupM6OJR.js";import"./approachLessons-DG6dyL7C.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-DEEk_Fqo.js";import"./stone-DBzr1oGX.js";import"./audio-B6CizM0a.js";import"./index-C7Ue3ZSP.js";import"./monsterLootV2-lcKtqztS.js";import"./chestPool-DZK9WA6w.js";import"./chronoStriker-CJC6UW47.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-iCE41dMo.js";const no=Math.PI*1.5,lo="YXZ";function co(i,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(i),offsetZ:t*Math.cos(i)}}const _=`
  uniform float uT;
  uniform float uCalm;
  uniform float uClock;
  uniform vec3 uToward;
  float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
  // How much of a cue that lasts (sleep) is there: it settles in, stays while uT is held, and lifts at the end.
  float presence() { return smoothstep(0., .35, uT) * (1. - smoothstep(.72, 1., uT)); }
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
`;function ho(i,e){const t=i.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+i.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+i.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
`+e.replace("void main() {",`void main() {
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const Q=_+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,fo=_+`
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
`,mo=_+`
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
`,po=_+`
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
`,vo=_+`
  varying vec2 vPlace;
  float band(float r, float at, float width) { return exp(-pow((r - at) / width, 2.)); }
  float bar(vec2 p, vec2 size) { vec2 d = abs(p) - size; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
  void main() {
    float size = mix(1., .74, ease(uT / .34)); vec2 p = vPlace / size;
    float r = length(p), a = atan(p.y, p.x) - uT * .5;
    float tooth = abs(fract(a / 6.2831853 * 14.) - .5) * 2.;
    float thorns = smoothstep(.02, 0., r - (.8 + .15 * pow(tooth, 3.))) * smoothstep(-.02, .01, r - .79);
    float cross = min(bar(p, vec2(.13, .42)), bar(p, vec2(.42, .13)));
    float shut = smoothstep(.26, .4, uT);
    // The cross is drawn whole, then struck out by one heavy stroke.
    vec2 q = vec2(p.x + p.y, p.y - p.x) * .7071; float stroke = smoothstep(.03, 0., bar(q, vec2(.66 * shut, .035)));
    float lines = band(cross, 0., .016) * mix(1., .55, shut) + band(r, .75, .012) + band(r, .62, .008) + thorns * .8 + stroke * 1.2;
    float embers = .5 + .8 * fbm(vec3(vPlace * 10., uT * 4.)), fill = smoothstep(.78, .2, r) * .13;
    float life = smoothstep(0., .12, uT) * (1. - smoothstep(.68, 1., uT)), flash = exp(-pow((uT - .38) / .05, 2.));
    vec3 color = mix(vec3(.62, .02, .07), vec3(1., .5, .36), clamp(lines * .45 + flash * .45, 0., 1.));
    gl_FragColor = vec4(color, clamp((lines * embers + fill) * life * (1. + flash), 0., 1.));
  }
`,uo=_+`
  varying vec2 vPlace;
  void main() {
    float r = length(vPlace), turn = uClock * .12 + r * 1.6, c = cos(turn), s = sin(turn);
    vec2 p = mat2(c, s, -s, c) * vPlace;
    float mist = fbm(vec3(p * 3.4, uClock * .16)), cover = smoothstep(.86, .25, r + (mist - .45) * .55) * smoothstep(.95, .6, r);
    vec2 cell = floor(p * 9.), at = fract(p * 9.) - .5 - (vec2(hash(vec3(cell, 1.)), hash(vec3(cell, 2.))) - .5) * .6;
    float star = step(.8, hash(vec3(cell, 5.))) * exp(-dot(at, at) * 90.) * (.5 + .5 * sin(uClock * 2.2 + hash(vec3(cell, 7.)) * 40.));
    vec3 color = mix(vec3(.10, .10, .34), vec3(.45, .47, .92), smoothstep(.3, .75, mist)) + vec3(.9, .92, 1.) * star;
    gl_FragColor = vec4(color, clamp(cover * (.22 + .42 * mist) + star * cover, 0., 1.) * presence());
  }
`,Ge=_+`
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
`,Ve=_+`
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
`,go=_+`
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
    #elif SMOKE_SHAPE == 5
      // Drowsy mist turning slowly around a sleeper, for as long as it sleeps.
      life = fract(uClock / 7.2 + aSeed.z);
      a += life * 1.5; at = vec3(cos(a), 0., sin(a)) * (.3 + .22 * aSeed.w); at.y = .08 + .2 * life; size = .34 + .22 * life;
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
`,yo=_+`
  uniform vec3 uDark, uLight; uniform float uStrength;
  varying vec2 vUv; varying float vLife, vSeed;
  void main() {
    vec2 p = vUv - .5; float r = length(p) * 2.;
    float body = fbm(vec3(p * 4.4 + vSeed, vLife * 1.3 + vSeed)), shade = body - fbm(vec3((p + vec2(-.05, .07)) * 4.4 + vSeed, vLife * 1.3 + vSeed));
    float density = smoothstep(1., .15, r + (body - .5) * .9) * smoothstep(.2 + vLife * .22, .74, body + .16);
    float life = smoothstep(0., .16, vLife) * (1. - smoothstep(.5, 1., vLife));
    #if SMOKE_SHAPE == 5
      life *= presence();
    #endif
    gl_FragColor = vec4(mix(uDark, uLight, clamp(body * .9 + shade * 4. - .1, 0., 1.)), density * life * uStrength);
  }
`,xe=_+`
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
    #elif SPARK_SHAPE == 4
      // Motes of a dream, drifting up from the sleeper.
      vec3 p = vec3(cos(a + t), 0., sin(a + t)) * (.16 + .3 * aSeed.y); p.y = .15 + aSeed.z * .35 + t * .95;
    #elif SPARK_SHAPE == 5
      // The healing light spilling out of the broken cross.
      vec3 v = vec3(cos(a) * (.3 + .5 * aSeed.y), .25 + .55 * aSeed.z, sin(a) * (.3 + .5 * aSeed.y));
      vec3 p = vec3(0., 1.42, 0.) + v * (1. - exp(-2.4 * t)) * .75; p.y -= 1.25 * t * t;
    #elif SPARK_SHAPE == 6
      // Hot chips bursting out of the breaking plate.
      vec3 v = vec3(cos(a) * (.4 + .9 * aSeed.y), (aSeed.z - .3) * 1.5, .25 + .7 * aSeed.w);
      vec3 p = vec3(0., .66, .36) + v * (1. - exp(-3. * t)) * .62; p.y -= 1.1 * t * t;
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
    #elif SPARK_SHAPE == 4
      float t = fract(uClock / 4.8 + aSeed.w), trail = .002, width = .012 + .014 * aSeed.y;
    #elif SPARK_SHAPE == 5
      float t = clamp((uT - .36 - step(.45, aSeed.w) * .28 - aSeed.y * .04) / .36, 0., 1.), trail = .05, width = .014 + .014 * aSeed.z;
    #elif SPARK_SHAPE == 6
      float t = clamp((uT - .42 - aSeed.y * .03) / (.25 + .25 * aSeed.z), 0., 1.), trail = .05, width = .013 + .014 * aSeed.w;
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
    #elif SPARK_SHAPE == 4
      vBright = (.55 + .45 * sin(t * 18. + aSeed.x * 60.)) * smoothstep(0., .2, t) * (1. - smoothstep(.55, 1., t)) * presence();
    #else
      vBright = smoothstep(0., .03, t) * pow(1. - t, 1.3) * (.75 + .25 * sin(t * 70. + aSeed.x * 50.));
    #endif
    gl_Position = projectionMatrix * eye;
    if (t <= 0. || t >= 1. || (uCalm > .5 && aIndex > .35)) gl_Position = vec4(2., 2., 2., 1.);
  }
`,be=_+`
  uniform vec3 uHot, uCool;
  varying vec2 vUv; varying float vLife, vBright;
  void main() {
    float across = abs(vUv.x - .5) * 2., core = exp(-across * across * 9.), halo = exp(-across * across * 2.5) * .4;
    #if SPARK_SHAPE == 2 || SPARK_SHAPE == 4
      float r = length(vUv - .5) * 2.; core = exp(-r * r * 9.); halo = exp(-r * r * 3.) * .3;
      float along = 1.;
    #else
      float along = smoothstep(0., .75, vUv.y) * smoothstep(1., .9, vUv.y);
    #endif
    gl_FragColor = vec4(mix(uHot, uCool, clamp(vLife * 1.5 + across * .3, 0., 1.)), clamp((core + halo) * along * vBright, 0., 1.));
  }
`,wo=_+`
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
`,xo=_+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,bo=_+`
  attribute vec3 aCentre, aInfo;
  varying vec3 vNormal, vPlace; varying float vBurst;
  void main() {
    float grow = ease(uT / .2), burst = clamp((uT - .64 - aInfo.y * .07) / .32, 0., 1.);
    float shake = exp(-pow((uT - .38) / .05, 2.));
    mat3 turn = spin(vec3(1., 0., 0.), -.5) * spin(vec3(0., 1., 0.), mix(-1.5, .28, grow) + shake * .25 * sin(uT * 240.) * (1. - uCalm));
    vec3 axis = normalize(vec3(aInfo.z - .5, aInfo.y - .3, fract(aInfo.z * 7.) - .5));
    mat3 tumble = spin(axis, burst * (4. + 6. * aInfo.z));
    vec3 local = turn * (aCentre + tumble * (position - aCentre) * (1. - burst * .6)) * mix(.3, 1., grow);
    vec3 at = vec3(0., mix(.8, 1.42, grow), 0.) + local + normalize(turn * aCentre + axis * .1) * burst * (.18 + .3 * aInfo.x) * (1. - uCalm);
    at.y = max(.01, at.y - 1.3 * burst * burst);
    vNormal = normalize(mat3(modelMatrix) * (turn * tumble * normal)); vPlace = position; vBurst = burst;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
    if (burst >= 1.) gl_Position = vec4(2., 2., 2., 1.);
  }
`,Mo=_+`
  varying vec3 vNormal, vPlace; varying float vBurst;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float lit = max(dot(n, l), 0.), rim = pow(1. - max(dot(n, v), 0.), 2.2), shine = pow(max(dot(n, normalize(l + v)), 0.), 40.);
    // It dies from the middle outwards, where the spikes meet.
    float dead = smoothstep(.0, .12, (uT - .35) * 1.1 - length(vPlace) * .2);
    float crack = pow(1. - abs(2. * noise(vPlace * 11. + 3.) - 1.), 16.);
    vec3 alive = mix(vec3(.08, .5, .22), vec3(.45, 1., .56), lit * .8 + .2) + vec3(.55, 1., .7) * (rim * .5 + shine);
    vec3 stone = mix(vec3(.16, .15, .16), vec3(.6, .56, .55), lit) * (.75 + .4 * fbm(vPlace * 14.)) + vec3(1., .16, .1) * crack * .9;
    gl_FragColor = vec4(mix(alive, stone, dead) + vec3(1., .5, .35) * exp(-pow((uT - .38) / .035, 2.)) * .6, smoothstep(0., .1, uT) * (1. - smoothstep(.6, 1., vBurst)));
  }
`,So=_+`
  attribute vec3 aCentre, aInfo; attribute float aRim;
  varying vec3 vNormal, vPlace; varying float vRim, vBurst;
  void main() {
    float grow = ease(uT / .13), hit = exp(-pow((uT - .4) / .035, 2.)), burst = clamp((uT - .42 - aInfo.y * .03) / (.42 + .12 * aInfo.x), 0., 1.);
    mat3 turn = spin(vec3(1., 0., 0.), -.42) * spin(vec3(0., 1., 0.), mix(1.3, 0., grow) + hit * .12 * sin(uT * 260.) * (1. - uCalm));
    vec3 axis = normalize(vec3(aInfo.z - .5, aInfo.x - .5, fract(aInfo.y * 7.) - .5) + .01);
    mat3 tumble = spin(axis, burst * (3. + 6. * aInfo.z));
    // The plates part a hair as the cracks open, then fly.
    vec3 open3 = normalize(vec3(aCentre.xy, .22)) * smoothstep(.2, .4, uT) * .022;
    vec3 local = turn * (aCentre + open3 + tumble * (position - aCentre) * (1. - burst * .2)) * mix(1.35, 1., grow);
    vec3 at = vec3(0., .68, .34) + local + turn * vec3(aCentre.xy * 1.9, .25 + .45 * aInfo.x) * ease(burst) * .62 * (1. - uCalm);
    at.y = max(.02, at.y - 1.15 * burst * burst * (1. - uCalm));
    vNormal = normalize(mat3(modelMatrix) * (turn * tumble * normal)); vPlace = position; vRim = aRim; vBurst = burst;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
    if (burst >= 1.) gl_Position = vec4(2., 2., 2., 1.);
  }
`,Ao=_+`
  varying vec3 vNormal, vPlace; varying float vRim, vBurst;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    if (dot(n, v) < 0.) n = -n;
    float lit = max(dot(n, l), 0.), edge = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 34.);
    float brushed = .82 + .3 * noise(vec3(vPlace.x * 60., vPlace.y * 6., 1.));
    vec3 steel = mix(vec3(.17, .21, .28), vec3(.72, .79, .88), lit) * brushed, gold = mix(vec3(.3, .16, .04), vec3(1., .76, .34), lit);
    // A gilded rim and a boss in the middle; the field between them is bare steel.
    float trim = max(smoothstep(.85, .87, vRim), smoothstep(.17, .155, length(vPlace.xy - vec2(0., .02))));
    vec3 color = mix(steel, gold, trim) + vec3(1., .95, .85) * shine * .8 + vec3(.5, .62, .8) * edge * .25;
    float crack = pow(1. - abs(2. * noise(vPlace * 9. + 5.) - 1.), 14.) * smoothstep(.18, .38, uT);
    float heat = exp(-pow((uT - .42) / .05, 2.));
    color += vec3(1., .55, .16) * (crack * (1.4 - vBurst) + heat * .75);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT) * (1. - smoothstep(.62, 1., vBurst)));
  }
`,Po=_+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,ko=_+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    float a = aIndex * 6.2831853 + (aSeed.x - .5) * .35, start = .2 + aSeed.y * .07, drive = clamp((uT - start) / .11, 0., 1.);
    vec3 out3 = normalize(vec3(cos(a), sin(a) * .86, sin(a) * .5 + (aSeed.z - .5) * .9));
    vec3 side = normalize(cross(out3, vec3(.13, .21, 1.))), up = cross(side, out3);
    // The cone points along +y: its tip leads the way in.
    mat3 frame = mat3(side, -out3, up);
    float gone = clamp((uT - .64 - aSeed.w * .08) / .26, 0., 1.);
    vec3 at = vec3(0., 1.42, 0.) + out3 * mix(1.05, .33 + .04 * aSeed.w, drive * drive) + out3 * gone * .16; at.y -= gone * gone * .7;
    vNormal = normalize(mat3(modelMatrix) * (frame * normal)); vPlace = position; vGone = gone;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at + frame * position * smoothstep(0., .3, drive) * (1. - gone * .7), 1.);
    if (drive <= 0. || gone >= 1.) gl_Position = vec4(2., 2., 2., 1.);
  }
`,Co=_+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,To=_+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec3 vNormal; varying float vLife;
  void main() {
    float life = fract(uClock / 4.8 + aIndex), sway = sin(life * 6.2831853 + aIndex * 6.) * (1. - uCalm);
    vec3 at = vec3(.08 + .46 * life + sway * .03, .9 + .86 * life, .05);
    // Leaning back to the camera above, and turning enough to show it has a side.
    mat3 turn = spin(vec3(1., 0., 0.), -.62) * spin(vec3(0., 1., 0.), -.3 + sway * .3) * spin(vec3(0., 0., 1.), -.14 + sway * .1);
    vNormal = normalize(mat3(modelMatrix) * (turn * normal)); vLife = life;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at + turn * position * mix(.4, 1.1, life) * smoothstep(0., .14, life), 1.);
  }
`,Eo=_+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,_o=_+`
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
`,Ro=_+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Io=_+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,zo=_+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Lo=_+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,Fo=_+`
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
`,it={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Bo(i,e){const t=Math.max(0,Math.min(1,e));return i==="parry"||i==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const D=-3;function pe(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function No(){const i=pe(71),e=[],t=[],a=[],s=[],o=[],n=(r,d,m,c,v,y)=>{const A=new Wt(c*.72,c,m*.74,6,3).translate(0,m*.37,0),k=new Je(c*.72,m*.26,6,1).translate(0,m*.87,0),f=Math.atan2(d,r),b=i(),T=new W().makeRotationAxis(new I(Math.sin(f),0,-Math.cos(f)),v).multiply(new W().makeRotationY(i()*Math.PI));for(const P of[A,k]){const x=P.toNonIndexed().applyMatrix4(T),p=x.getAttribute("position");x.computeVertexNormals();const h=x.getAttribute("normal");for(let w=0;w<p.count;w+=3){const S=[0,0,0];for(let u=w;u<w+3;u++)S[0]+=p.getX(u)/3,S[1]+=p.getY(u)/3,S[2]+=p.getZ(u)/3;const g=i();for(let u=w;u<w+3;u++)e.push(p.getX(u),p.getY(u),p.getZ(u)),t.push(h.getX(u),h.getY(u),h.getZ(u)),a.push(r,0,d),s.push(S[0],S[1],S[2]),o.push(y,b,g)}x.dispose(),P.dispose()}};for(let r=0;r<9;r++){const d=r/9*Math.PI*2+i()*.35,m=Math.sin(d)>.35;n(Math.cos(d)*.36,Math.sin(d)*.34,(m?.34:.8)+i()*.22,.075+i()*.05,.12+i()*.2,i()*.07)}for(let r=0;r<12;r++){const d=i()*Math.PI*2,m=.44+i()*.14;n(Math.cos(d)*m,Math.sin(d)*m,.12+i()*.17,.03+i()*.03,.35+i()*.4,.05+i()*.1)}const l=new re;return l.setAttribute("position",new L(e,3)),l.setAttribute("normal",new L(t,3)),l.setAttribute("aBase",new L(a,3)),l.setAttribute("aCentre",new L(s,3)),l.setAttribute("aInfo",new L(o,3)),l}function Ho(){const i=pe(97),e=[],t=[],a=[],s=[],o=.19;for(const[l,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const d=new Vt(o,o,o*.8,2,2,2),m=d.toNonIndexed().translate(l*o,r*o,0),c=m.getAttribute("position"),v=m.getAttribute("normal");for(let y=0;y<c.count;y+=3){const A=[0,0,0],k=[i(),i(),i()];for(let f=y;f<y+3;f++)A[0]+=c.getX(f)/3,A[1]+=c.getY(f)/3,A[2]+=c.getZ(f)/3;for(let f=y;f<y+3;f++)e.push(c.getX(f),c.getY(f),c.getZ(f)),t.push(v.getX(f),v.getY(f),v.getZ(f)),a.push(...A),s.push(...k)}m.dispose(),d.dispose()}const n=new re;return n.setAttribute("position",new L(e,3)),n.setAttribute("normal",new L(t,3)),n.setAttribute("aCentre",new L(a,3)),n.setAttribute("aInfo",new L(s,3)),n}function Uo(){const i=pe(113),e=[],t=[],a=[],s=[],o=[],n=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,r=[0,.42,.84,1],d=n.length,m=r.map((f,b)=>n.map(()=>b===1?[(i()-.5)*.11,(i()-.5)*.11]:[0,0])),c=(f,b)=>{const[T,P]=n[b%d],[x,p]=m[f][b%d],h=r[f];return new I(T*h+x,P*h+p,.11*(1-h*h))},v=(f,b,T,P)=>{const x=f.map(h=>new I(h.x,h.y,h.z-l)),p=(h,w,S,g)=>{const u=new I().subVectors(w,h).cross(new I().subVectors(S,h)).normalize();[h,w,S].forEach((C,R)=>{e.push(C.x,C.y,C.z),t.push(u.x,u.y,u.z),a.push(P.x,P.y,P.z),s.push(...T),o.push(g[R])})};for(let h=1;h<f.length-1;h++)p(f[0],f[h],f[h+1],[b[0],b[h],b[h+1]]),p(x[0],x[h+1],x[h],[b[0],b[h+1],b[h]]);for(let h=0;h<f.length;h++){const w=(h+1)%f.length;p(f[h],x[h],x[w],[b[h],b[h],b[w]]),p(f[h],x[w],f[w],[b[h],b[w],b[w]])}};for(let f=0;f<d;f+=2)v([c(0,0),c(1,f+2),c(1,f+1),c(1,f)],[0,r[1],r[1],r[1]],[i(),i(),i()],c(1,f+1).multiplyScalar(.6));let y=[],A=new I;for(let f=1;f<=d;f++)f%2&&(y=[i(),i(),i()],A=c(2,f+1).lerp(c(1,f+1),.4)),v([c(1,f),c(1,f+1),c(2,f+1),c(2,f)],[r[1],r[1],r[2],r[2]],y,A),v([c(2,f),c(2,f+1),c(3,f+1),c(3,f)],[r[2],r[2],1,1],y,A);const k=new re;return k.setAttribute("position",new L(e,3)),k.setAttribute("normal",new L(t,3)),k.setAttribute("aCentre",new L(a,3)),k.setAttribute("aInfo",new L(s,3)),k.setAttribute("aRim",new L(o,1)),k}function Oo(){const i=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new Ut(new Ot(i.map(([t,a])=>new Dt(t,a))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function q(i,e,t){const a=new Gt,s=pe(t);a.index=i.index;for(const o of["position","normal","uv"])i.getAttribute(o)&&a.setAttribute(o,i.getAttribute(o));return a.setAttribute("aSeed",new ze(Float32Array.from({length:e*4},s),4)),a.setAttribute("aIndex",new ze(Float32Array.from({length:e},(o,n)=>n/e),1)),a.instanceCount=e,a}function Do(){const e=[],t=[],a=[];for(let o=0;o<=48;o++){const n=o/48,l=(n-.5)*Math.PI*1.15,r=Math.sin(n*Math.PI),d=.94,m=d-.03-.3*Math.pow(r,.8);for(const[c,v]of[[m,0],[d,1]])e.push(Math.sin(l)*c,0,Math.cos(l)*c),t.push(n,v);if(o<48){const c=o*2;a.push(c,c+1,c+2,c+1,c+3,c+2)}}const s=new re;return s.setAttribute("position",new L(e,3)),s.setAttribute("uv",new L(t,2)),s.setIndex(a),s}class Go{constructor(e){M(this,"active",new Map);M(this,"idle",[]);M(this,"shown",new Set);M(this,"shapes",[]);M(this,"geometry");this.scene=e;const t=new Ce(1,1),a=new It(1,3),s=new Qe(.052,.019,8,18);s.scale(1.45,1,1);const o=new Je(.042,.46,6),n=Oo();this.shapes.push(t,a,s,o,n),this.geometry={ice:No(),ground:new Ce(2,2).rotateX(-Math.PI/2),quad:t,smoke:q(t,16,5),sparks:q(t,90,11),snow:q(t,46,23),bubbles:q(a,22,31),chain:q(s,44,41),slash:Do(),cross:Ho(),shield:Uo(),spikes:q(o,9,53),letters:q(n,3,61)}}build(e){const t={uT:{value:0},uToward:{value:new I(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new et}},a=new X,s=[],o=(d,m,c,v,{own:y={},glow:A=!1,side:k=fe,depthWrite:f=!1,defines:b={}}={})=>{const T=new zt({...v===D?{vertexShader:m,fragmentShader:c}:ho(m,c),uniforms:{...t,...y},defines:b,transparent:!0,depthWrite:f,side:k,...A?{blending:Bt,blendSrc:Ft,blendDst:Ie,blendSrcAlpha:Lt,blendDstAlpha:Ie}:{}}),P=new me(d,T);return P.frustumCulled=!1,P.userData.order=v,a.add(P),s.push(T),P},n=d=>({value:new ee().setHex(d,Nt)}),l=(d,m,c,v,y)=>o(this.geometry.smoke,go,yo,y,{own:{uDark:n(d),uLight:n(m),uStrength:{value:v}},defines:{SMOKE_SHAPE:String(c)}}),r=(d,m,c,v)=>o(this.geometry.sparks,xe,be,v,{own:{uHot:n(d),uCool:n(m)},glow:!0,defines:{SPARK_SHAPE:String(c)}});return e==="freeze"?(o(this.geometry.ground,Q,fo,D),o(this.geometry.ice,Ge,Ve,1,{side:Ht}),o(this.geometry.ice,Ge,Ve,2,{side:j}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,xe,be,4,{own:{uHot:n(16777215),uCool:n(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,Q,mo,D),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,wo,xo,3,{side:j})):e==="silence"?(o(this.geometry.ground,Q,po,D,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,_o,Ro,2,{side:j,depthWrite:!0}),r(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,Q,Po,D,{glow:!0}),o(this.geometry.shield,So,Ao,2,{side:fe,depthWrite:!0}),r(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,Q,vo,D,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,bo,Mo,2,{side:j,depthWrite:!0}),o(this.geometry.spikes,ko,Co,3,{side:j,depthWrite:!0}),r(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,Q,uo,D),l(1711174,8357592,5,.34,1),o(this.geometry.snow,xe,be,2,{own:{uHot:n(16777215),uCool:n(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,To,Eo,3,{side:j,depthWrite:!0})):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Io,zo,2,{own:{uHot:n(16774106),uCool:n(16751164)},glow:!0}),r(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Lo,Fo,2,{glow:!0}),r(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:s}}update(e,t){var l,r,d,m;let a=this.active.get(e.key);if(!a){const c=this.idle.findIndex(v=>v.cue===e.cue);a=c>=0?this.idle.splice(c,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:s,uniforms:o}=a;s.parent||this.scene.add(s),s.position.set(t.x,0,t.z),s.scale.setScalar(e.size);for(const c of s.children){const v=c.userData.order;c.renderOrder=t.renderOrder+v*.001,c.visible=v!==D||e.half!=="front",v===D&&c.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((r=e.ground)==null?void 0:r.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const n=o.uToward.value;n.set(((d=e.toward)==null?void 0:d.x)??0,0,(((m=e.toward)==null?void 0:m.y)??1)*t.rowDepth),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const s of a.materials)s.dispose();this.shown.clear()}warm(e,t){const a=Object.keys(it).map(o=>this.build(o)),s=new tt;for(const{group:o}of a)s.add(o);e.compile(s,t);for(const o of a)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Me=7,We="#b46bff",Vo=.7,Wo=.4,Ko=.35;function Se(i,e){const t=document.createElement("canvas");t.width=i,t.height=i;const a=t.getContext("2d");a&&e(a,i);const s=new qt(t);return s.colorSpace=st,s}function qo(i,e){const t=e/2,a=e*.36;i.clearRect(0,0,e,e),i.translate(t,t),i.shadowColor=We,i.shadowBlur=e*.04,i.strokeStyle=We,i.lineWidth=e*.03,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ecd6ff",i.lineWidth=e*.012,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke();const s=a-e*.07,o=a+e*.12,n=e*.04,l=a+e*.01;for(let r=0;r<4;r++)i.save(),i.rotate(r*Math.PI/2),i.beginPath(),i.moveTo(0,-o),i.lineTo(n,-l),i.lineTo(0,-s),i.lineTo(-n,-l),i.closePath(),i.fillStyle="#a45cff",i.fill(),i.lineWidth=e*.01,i.strokeStyle="#f2e2ff",i.stroke(),i.restore()}function Xo(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e*.5,e*.04),i.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),i.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),i.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),i.fill()}function $o(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}const Ae={transparent:!0,depthWrite:!1,blending:ot,toneMapped:!1};class Zo{constructor(e){M(this,"fx",new Map);M(this,"textures");M(this,"markerGeometry",new Ce(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:Se(256,qo),wisp:Se(128,Xo),glow:Se(128,$o)}),this.textures}create(e){const t=this.ensureTextures(),a=new X,s=new me(this.markerGeometry,new Kt({map:t.marker,...Ae}));s.position.y=.02;const o=new Le(new Fe({map:t.glow,...Ae})),n=Array.from({length:Me},()=>new Le(new Fe({map:t.wisp,...Ae})));a.add(s,o,...n),this.scene.add(a);let l=0;for(let d=0;d<e.length;d++)l=l*31+e.charCodeAt(d)>>>0;const r={group:a,marker:s,glow:o,wisps:n,phase:l%1e3/1e3};return this.fx.set(e,r),r}update(e,t){const a=this.fx.get(e)??this.create(e),{x:s,z:o,renderOrder:n,width:l,alpha:r,now:d}=t,m=Math.max(t.height,l*.95,.7),c=d/1e3+a.phase*10;a.group.visible=r>0,a.group.position.set(s,0,o);const v=Math.max(1.15,l*1.5),y=.8+.2*Math.sin(c*2.4);a.marker.scale.setScalar(v),a.marker.rotation.y=c*.5,a.marker.renderOrder=n-.6,a.marker.material.opacity=r*y*Vo,a.glow.position.set(0,m*.5,0),a.glow.scale.setScalar(Math.max(l,m)*1.7*(.95+.05*Math.sin(c*3))),a.glow.renderOrder=n-.5,a.glow.material.opacity=r*Wo*(.6+.25*Math.sin(c*1.7)),a.wisps.forEach((A,k)=>{const f=.55+k%3*.12,b=(c*f+k/Me)%1,T=k/Me*Math.PI*2+c*.6,P=l*.36*(1-b*.35),x=Math.sin(Math.PI*b);A.position.set(Math.cos(T)*P,m*(.05+.95*b),Math.sin(T)*P*.5);const p=m*(.55+.4*x);A.scale.set(p*.85,p,1),A.material.rotation=Math.sin(c*3+k*1.7)*.18,A.material.opacity=r*Ko*Math.min(1,x*1.15),A.renderOrder=n+(Math.sin(T)>0?.5:-.4)})}prune(e,t){var a;for(const[s,o]of this.fx)if(!e.has(s)){if((a=t==null?void 0:t.get(s))!=null&&a.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(n=>{const l=n.material;l==null||l.dispose()}),this.fx.delete(s)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const ae=.15,ie=.65,J=new I(.299,.587,.114),Yo=`ash-${ae}-${ie}`;function jo(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${J.x}, ${J.y}, ${J.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${ae.toFixed(3)}) * ${ie.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${Yo}`,i.needsUpdate=!0}function Qo(i){const e=i.r*J.x+i.g*J.y+i.b*J.z;return i.clone().set((e+(i.r-e)*ae)*ie,(e+(i.g-e)*ae)*ie,(e+(i.b-e)*ae)*ie)}const Jo=new Set([5,33,41,50,71,80,88,99,141,199]),Pe=new ee(11050200),rt=.5,nt=5,lt=.02,es=`dark-rim-${rt}-${nt}-${lt}`;function ts(i){return Jo.has(i)}function os(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
	{
		float darkRim = pow(1.0 - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), ${nt.toFixed(2)});
		outgoingLight += vec3(${Pe.r.toFixed(3)}, ${Pe.g.toFixed(3)}, ${Pe.b.toFixed(3)}) * darkRim * ${rt.toFixed(3)} * (1.0 - saturate(dot(outgoingLight, vec3(0.333)) * 2.5));
		outgoingLight += vec3(${lt.toFixed(3)});
	}
#include <opaque_fragment>`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${es}`,i.needsUpdate=!0}const ss=.12;function Ke(i){const e=i.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function as(i,e){return i===void 0?0:Math.max(0,Math.min(ss,(e-i)/1e3))}function is(i){return je(i)}function qe(i){i.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function rs(i,e){const t=Re("attack",i.durationMs),a=Math.min(1,Re("attack",i.followUpAt)/Math.max(1,t)),s={...i,followUp:void 0,followUpAt:void 0,durationMs:i.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:s}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:s}}const ns=new Jt(new I(0,1,0),0),ls=[ns],cs=new ee("#4ddcff"),hs=new ee("#ff3434"),Xe=new ee("#fff2d8"),ds=new ee("#8a1038"),ke=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let $e,Ze;function fs(i,e,t){const a=ke[Math.max(0,Math.min(ke.length-1,Math.floor(t)))];if(a===ke[0])return;const s=new X;s.name="chest-tier-ornaments",s.scale.setScalar(1/i.scale.x);const o=(l,r=1,d=!1)=>{const m=new to({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:r<1,opacity:r});return d&&(m.blending=ot),e.push({material:m,opacity:r,transparent:r<1,depthWrite:!d}),m};if(a.gem!==void 0){$e??($e=new eo(.045));const l=new me($e,o(a.gem));l.position.set(0,.27,.2),s.add(l)}let n;if(a.halo){Ze??(Ze=new Qe(.4,.012,6,40)),n=new X;const l=new me(Ze,o(16769658,.7,!0));l.rotation.x=Math.PI/2,n.add(l),n.position.y=.03,s.add(n)}return i.add(s),n}const ct=Rt,G=Math.sin(ct),ms=Math.cos(ct),se=Et/_t,ps=new Set;class vs{constructor(){M(this,"canvas",document.createElement("canvas"));M(this,"renderer");M(this,"scene",new tt);M(this,"camera",new Xt(-.5,.5,.5,-.5,.01,100));M(this,"wallDepthMask",new io(this.scene));M(this,"eliteEffects",new Zo(this.scene));M(this,"cueEffects",new Go(this.scene));M(this,"clipToWorld",new W);M(this,"cueDepthRow",new et);M(this,"cuesWarmed",!1);M(this,"warmedVariants",new Set);M(this,"activeUids",new Set);M(this,"eliteUids",new Set);M(this,"activeChestUids",new Set);M(this,"actors",new Map);M(this,"chestActors",new Map);M(this,"models",new Map);M(this,"pendingModels",new Map);M(this,"floorKey");M(this,"floorTypes");M(this,"chestModel");M(this,"scavengerModel");M(this,"scavengerIdleClip");M(this,"scavengerLoading");M(this,"hookahModel");M(this,"hookahIdleClip");M(this,"hookahLoading");M(this,"hemisphereLight",new $t(14741503,5593419,2.1));M(this,"keyLight",new Be(16773334,2.7));M(this,"fillLight",new Be(7457262,1.2));M(this,"pointLights",Array.from({length:ro},()=>new Zt(16777215,0)));M(this,"borrowedLamp");M(this,"pointPositions",[]);M(this,"disposed",!1);M(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new ft({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=st,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,s]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((s==null?void 0:s.color)??16777215),a.intensity=(s==null?void 0:s.intensity)??0,s&&a.position.set(s.direction.x,s.direction.y,s.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,s)=>{const o=t.points[s];a.intensity=(o==null?void 0:o.intensity)??0,o&&(a.color.set(o.color),a.distance=o.distance,a.decay=o.decay,this.pointPositions[s]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),s=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,s]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const s=new Map(a.map(o=>[o.uid,o.type]));for(const[o,n]of this.actors)s.get(o)!==n.type&&(this.releaseMonster(n),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,n]of this.models)this.floorTypes.has(o)||(this.releaseModel(n.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const s=a;if(s.isMesh){s.geometry.dispose();for(const o of Array.isArray(s.material)?s.material:[s.material])for(const n of Object.values(o))n instanceof Ne&&t.add(n)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),qe(a.root),this.scene.remove(a.root);for(const s of a.materials)s.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=ue(e);if(!a)return Promise.resolve();const s=yt(a).then(n=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=n.scene;l.traverse(r=>{const d=r;if(!d.isMesh)return;d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1;const m=Array.isArray(d.material)?d.material:[d.material];for(const c of m){const v=c.map;v&&this.configureTexture(v)}}),this.models.set(a.gameMonsterId,{root:l,clips:n.animations,animationConfig:n.animationConfig,sizing:n.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,s),s}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Ke(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Ke(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const s=await new mt().setMeshoptDecoder(pt).loadAsync(vt(e)),o=new Te().setFromObject(s.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const n=o.getSize(new I),l=Math.min(t/Math.max(n.x,n.z),a/n.y),r=o.getCenter(new I),d=new X;d.scale.setScalar(l);const m=new X;return m.name="prop-contents",m.position.set(-r.x,-o.min.y,-r.z),m.add(s.scene),d.add(m),d.traverse(c=>{const v=c;if(!v.isMesh)return;v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1;const y=v;y.isSkinnedMesh&&!y.boundingSphere&&(y.geometry.boundingSphere||y.geometry.computeBoundingSphere(),y.boundingSphere=y.geometry.boundingSphere.clone());const A=Array.isArray(v.material)?v.material:[v.material];for(const k of A){const f=k.map;f&&this.configureTexture(f)}}),{root:d,clips:s.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0){const s=this.chestActors.get(e),o=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(s||!o)return s;const n=t==="chest"?o.clone(!0):is(o),l=[];n.traverse(v=>{const y=v;if(!y.isMesh)return;const k=(Array.isArray(y.material)?y.material:[y.material]).map(f=>{const b=f.clone();b.side=fe;const T="color"in b?b.color.clone():void 0;return l.push({material:b,opacity:b.opacity,transparent:b.transparent,depthWrite:b.depthWrite,color:T}),b});y.material=Array.isArray(y.material)?k:k[0]});let r;const d=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&d){r=new He(n);const v=r.clipAction(d);v.setLoop(Ue,1/0),v.play(),v.time=us(e)*d.duration}const m=t==="chest"?fs(n,l,a):void 0,c={model:t,root:n,materials:l,mixer:r,spin:m,bob:t!=="chest"&&!r?n.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,c),this.scene.add(n),c}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const s of e){const o=ut(s),n=s.type*2+Number(o);if(this.warmedVariants.has(n))continue;const l=this.actors.get(s.uid);if((l==null?void 0:l.type)===s.type&&l.ash===o){this.warmedVariants.add(n);continue}const r=this.ensureActor(s.uid,s.type,o);r&&(t.push(r),this.warmedVariants.add(n))}if(!t.length)return;const a=[];for(const s of this.actors.values())t.includes(s)||!s.root.visible||(s.root.visible=!1,a.push(s.root));for(const s of t){s.root.visible=!0;for(const{material:o}of s.materials)for(const n of Object.values(o))n instanceof Ne&&this.renderer.initTexture(n)}this.renderer.compile(this.scene,this.camera);for(const s of t)s.root.visible=!1,s.root.removeFromParent();for(const s of a)s.visible=!0}configureTexture(e){e.magFilter=Yt,e.minFilter=jt,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const s=this.actors.get(e);if(s&&s.type===t&&s.ash===a)return s;const o=this.models.get(t),n=ue(t);if(!o){n&&this.loadMonster(t).catch(()=>{});return}if(!n)return;const l=new X,r=je(o.root),d=ce(r,"upper_arm.L"),m=ce(r,"upper_arm.R"),c=ce(r,"forearm.L"),v=ce(r,"forearm.R"),y=[];r.traverse(k=>{const f=k;if(!f.isMesh)return;const T=(Array.isArray(f.material)?f.material:[f.material]).map(x=>{var C,R;const p=x.clone();p.side=fe;const h=p,w=h.vertexColors&&!h.map,S=!h.vertexColors&&((C=h.map)==null?void 0:C.userData.mimeType)==="image/jpeg",g=!p.transparent&&p.opacity===1&&!p.alphaTest&&p.blending===Oe&&!h.alphaMap&&(w||S);g&&(p.forceSinglePass=!0,p.blending=De),a&&jo(p),ts(t)&&os(p);let u="color"in p?h.color.clone():void 0;return a&&u&&!h.map&&(u=Qo(u)),y.push({material:p,opacity:p.opacity,transparent:p.transparent,singlePassFade:g,depthWrite:p.depthWrite,color:u,emissive:h.vertexColors?(R=h.emissive)==null?void 0:R.clone():void 0}),p});f.material=Array.isArray(f.material)?T:T[0],f.frustumCulled=!1;const P=f;P.isSkinnedMesh&&!P.boundingSphere&&(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),P.boundingSphere=P.geometry.boundingSphere.clone())}),l.add(r);const A={type:t,ash:a,root:l,mixer:o.clips.length?new He(l):void 0,actions:new Map,materials:y,activeClip:"",lastFrameAt:0,summonArms:d&&m?{left:d,right:m,leftBase:d.quaternion.clone(),rightBase:m.quaternion.clone()}:void 0,summonElbows:c&&v?{left:c,right:v,leftBase:c.quaternion.clone(),rightBase:v.quaternion.clone()}:void 0};return s&&this.releaseMonster(s),this.actors.set(e,A),this.scene.add(l),A}actionFor(e,t,a,s,o){var k,f,b,T,P;if(e.activeClip===a&&e.activeAction)return e.activeAction;const n=s==null?void 0:s.attackVariant;if(t==="summon"&&!(o&&((f=(k=this.models.get(e.type))==null?void 0:k.animationConfig.special)!=null&&f[o]))){e.activeClip!==a&&((b=e.mixer)==null||b.stopAllAction(),(T=e.mixer)==null||T.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,r=this.models.get(e.type),d=o?(P=r==null?void 0:r.animationConfig.special)==null?void 0:P[o]:void 0,m=d?ge((r==null?void 0:r.clips)??[],l,d,!0):void 0;if(d&&m&&e.mixer)return this.startAction(e,`special:${o}`,m,d,a);let v=t==="ability"?(s==null?void 0:s.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(s==null?void 0:s.hitVariant)==="ability"?"hit_ability":t==="attack"&&n==="ability"?"attack_ability":t==="attack"&&n==="far"?"attack_far":t==="attack"&&n==="close"?"attack_close":l,y=(r==null?void 0:r.animationConfig[v])??(r==null?void 0:r.animationConfig[l]);if(!y)return;let A=ge((r==null?void 0:r.clips)??[],l,y);if(!A&&v!==l&&(v=l,y=r==null?void 0:r.animationConfig[l],y&&(A=ge((r==null?void 0:r.clips)??[],l,y))),!(!A||!e.mixer||!y))return this.startAction(e,v,A,y,a)}startAction(e,t,a,s,o){if(!e.mixer)return;let n=e.actions.get(t);return n||(n=e.mixer.clipAction(a),e.actions.set(t,n)),e.activeClip!==o&&(n.reset(),n.enabled=!0,n.setLoop(s.loop?Ue:Qt,s.loop?1/0:1),n.clampWhenFinished=!s.loop,n.timeScale=s.playback_speed??1,wt(n,e.activeAction),e.activeAction=n,e.activeClip=o),n}applyMaterialState(e,t,a,s,o,n){var d;const l=t===1&&!a&&!s&&!o&&!n;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const r=n&&n.depth>.001?ls:null;for(const m of e.materials){const{material:c}=m;(((d=c.clippingPlanes)==null?void 0:d.length)??0)!==((r==null?void 0:r.length)??0)&&(c.clippingPlanes=r,c.needsUpdate=!0),c.opacity=m.opacity*t,c.transparent=m.transparent||t<.999,m.singlePassFade&&(c.blending=c.transparent?Oe:De),c.depthWrite=t>=.999&&m.depthWrite;const{color:v,emissive:y}=c;m.emissive&&(y.copy(m.emissive),o>0&&y.lerp(Xe,Math.min(.18,o*o*.18))),m.color&&v&&(v.copy(m.color),a?v.lerp(cs,.55):s&&v.lerp(hs,.62),n&&n.tint>0&&v.lerp(ds,Math.min(.8,n.tint*.8)),o>0&&v.lerp(Xe,Math.min(.55,o*.5)))}}renderFrame(e,t,a,s,o,n,l,r=[],d,m=[],c=ps){if(!this.ready)return;(this.canvas.width!==a||this.canvas.height!==s)&&this.renderer.setSize(a,s,!1);const v=t.width,y=t.height*Y,A=v/2,k=y/(2*G),f=24;this.camera.left=-v/2,this.camera.right=v/2,this.camera.top=y/2,this.camera.bottom=-y/2,this.camera.position.set(A,G*f,k+ms*f),this.camera.lookAt(A,0,k),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-se/G);const{activeUids:b,eliteUids:T,activeChestUids:P}=this;b.clear(),T.clear(),P.clear();for(const x of e){const{monster:p,animation:h}=x,w=this.ensureActor(p.uid,p.type,!!x.ash);if(!w)continue;w.root.parent||this.scene.add(w.root),b.add(p.uid);const S=x.placement??(h?xt(h,o,n):void 0),g=(S==null?void 0:S.kind)??"idle",u=g==="attack"&&(h!=null&&h.followUp)?rs(h,(S==null?void 0:S.progress)??0):void 0,C=g==="idle"?gt(p):u!=null&&u.inFollowUp?h==null?void 0:h.followUp:h==null?void 0:h.clip,R=g==="idle"?`idle:${C??""}`:`${g}:${(h==null?void 0:h.attackVariant)??(h==null?void 0:h.hitVariant)??(h==null?void 0:h.abilityClip)??""}:${C??""}:${(h==null?void 0:h.startedAt)??0}`,F=g==="move"&&h?{x:h.to.x-h.from.x,y:h.to.y-h.from.y}:void 0,z=g==="move"&&!(h!=null&&h.keepFacing)&&F&&(F.x||F.y)?F:(h==null?void 0:h.monster.facing)??p.facing,B=ue(p.type),H=this.models.get(p.type),$=p.type===11,Z=Math.atan2(z.x,z.y)+bt(p.type),N=$&&H?co(Z,H.sizing):void 0,K=(N==null?void 0:N.lift)??0,te=(S==null?void 0:S.progress)??o/1e3%1,ne=Math.max(0,Math.min(1,x.visibilityAlpha*((S==null?void 0:S.alpha)??1))),oe=p.size??1,Ee=p.x+((S==null?void 0:S.offsetX)??0)-t.x+oe/2,le=(p.y+((S==null?void 0:S.offsetY)??0)-t.y+oe/2)*Y+se;if(w.root.visible=ne>0,w.root.position.set(Ee+((N==null?void 0:N.offsetX)??0),K,le/G+((N==null?void 0:N.offsetZ)??0)),w.root.renderOrder=le,w.root.rotation.order=$?lo:"XYZ",w.root.rotation.set($?no:0,Z,0),p.type===119&&g==="move"){const E=1+.12*Math.sin(2*Math.PI*te),O=1/Math.sqrt(E);w.root.scale.set(O,E,O)}else w.root.scale.setScalar(1);oe>1&&w.root.scale.multiplyScalar(oe);const ve=this.actionFor(w,g,R,h,C),U=w.root.children[0];if(U==null||U.rotation.set(0,0,0),g==="summon"&&S&&w.summonArms&&!ve){const E=Mt(S.progress);w.summonArms.left.quaternion.copy(w.summonArms.leftBase).multiply(new V().setFromAxisAngle(new I(0,0,1),E.left)),w.summonArms.right.quaternion.copy(w.summonArms.rightBase).multiply(new V().setFromAxisAngle(new I(0,0,1),E.right)),w.summonElbows&&(w.summonElbows.left.quaternion.copy(w.summonElbows.leftBase).multiply(new V().setFromAxisAngle(new I(0,0,1),-E.elbowBend)),w.summonElbows.right.quaternion.copy(w.summonElbows.rightBase).multiply(new V().setFromAxisAngle(new I(0,0,1),E.elbowBend)))}if(ve&&w.mixer){const E=w.lastFrameAt?Math.max(0,Math.min(.12,(o-w.lastFrameAt)/1e3)):.05,O=u?u.inFollowUp?u.progress:_e(u.attack,g,u.progress):_e(h,g,te);St(w.mixer,ve,g,O,E)}else{const E=At((B==null?void 0:B.rig_archetype)??"humanoid",g,te,o);w.root.scale.x*=E.scaleX,w.root.scale.y*=E.scaleY,w.root.scale.z*=E.scaleZ,w.root.position.y=K+E.lift;const O=(B==null?void 0:B.model.forward_axis)==="-Z"?-1:1;U==null||U.rotation.set(E.pitch*O,0,E.roll*O)}if(g==="attack"&&(h==null?void 0:h.attackVariant)==="somersault"&&U){const E=Ct(te);w.root.position.y+=E.lift,U.rotation.x+=E.pitch*((B==null?void 0:B.model.forward_axis)==="-Z"?-1:1)}if(h&&Pt(h)&&U){const E=Tt(te);w.root.position.y+=E.lift,w.root.scale.y*=E.scaleY,w.root.scale.z*=E.scaleZ,U.rotation.x+=E.pitch*((B==null?void 0:B.model.forward_axis)==="-Z"?-1:1)}if(x.rise){const E=H==null?void 0:H.sizing,O=E?Math.max(.5,E.sourceSize.y*E.scale):1;w.root.position.y-=x.rise.depth*O*1.05,w.root.position.x+=x.rise.shiverX}if(this.applyMaterialState(w,ne,!!p.frozen,(p.burn??0)>0,(S==null?void 0:S.flash)??0,x.rise),x.elite&&ne>0){T.add(p.uid);const E=H==null?void 0:H.sizing;this.eliteEffects.update(p.uid,{x:Ee,z:le/G,renderOrder:le,height:E?Math.max(.5,E.sourceSize.y*E.scale):1,width:kt(p.type).tiles*oe,alpha:ne,now:o})}w.lastFrameAt=o}for(const x of r){const p=this.ensureChestActor(x.uid,x.model??"chest",x.quality??0);if(!p)continue;P.add(x.uid);const h=Math.max(0,Math.min(1,x.visibilityAlpha)),w=x.x-t.x+.5,S=(x.y-t.y+.5)*Y+se;p.root.position.set(w,0,S/G);const g=x.lookAt?Math.atan2(x.lookAt.x-x.x,x.lookAt.y-x.y):0;p.root.rotation.set(0,g,0),p.mixer?(p.mixer.update(as(p.lastFrameAt,o)),p.lastFrameAt=o):p.bob&&(p.bobBase??(p.bobBase=p.bob.position.y),p.bob.position.y=p.bobBase+Math.sin(o/900+x.x*1.7)*.012/p.root.scale.y),p.spin&&(p.spin.rotation.y=o/1800),p.root.renderOrder=S,p.root.visible=h>0;for(const u of p.materials)u.material.opacity=u.opacity*h,u.material.transparent=u.transparent||h<.999,u.material.depthWrite=h>.999&&u.depthWrite}this.pointPositions.forEach((x,p)=>{this.pointLights[p].position.set(x.x-t.x,x.y,((x.z-t.y)*Y+se)/G)}),this.placeCues(m,t,c),this.finishPass(d),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera))}placeCues(e,t,a){var n,l;const s=this.pointLights[this.pointLights.length-1];let o=0;if(e.length){this.camera.updateMatrixWorld();const{elements:r}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(r[2],r[6],r[10],r[14])}for(const r of e){const d=r.x-t.x+.5,m=(r.y-t.y+.5)*Y+se,c=m/G;this.cueEffects.update(r,{x:d,z:c,renderOrder:m,rowDepth:Y/G,depthRow:this.cueDepthRow});const v=it[r.cue],y=v.intensity*Bo(r.cue,r.progress)*(r.light??1)*(r.reducedMotion?.4:1);y<=o||(o=y,this.borrowedLamp||(this.borrowedLamp={color:s.color.getHex(),intensity:s.intensity,distance:s.distance,decay:s.decay}),s.color.setHex(v.color),s.intensity=y,s.distance=3.2,s.decay=1.6,s.position.set(d+(((n=r.toward)==null?void 0:n.x)??0)*.45,v.height*r.size,c+(((l=r.toward)==null?void 0:l.y)??0)*.45+.35))}!o&&this.borrowedLamp&&(s.color.setHex(this.borrowedLamp.color),s.intensity=this.borrowedLamp.intensity,s.distance=this.borrowedLamp.distance,s.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:s}=this;this.eliteEffects.prune(a,e);for(const[n,l]of this.actors)t.has(n)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const n=[...this.actors].filter(([l])=>!o.has(l));n.sort((l,r)=>l[1].lastFrameAt-r[1].lastFrameAt);for(let l=0;l<n.length-12;l++){const[r,d]=n[l];this.releaseMonster(d),this.actors.delete(r)}}for(const[n,l]of this.chestActors)l.root.visible=s.has(n)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),qe(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose();for(const s of this.actors.values())this.releaseMonster(s);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const s of this.models.values())this.releaseModel(s.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function us(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const gs=700;function ys(i){let e=i;for(;e.parent instanceof at&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function ws(i){const e=i.geometry,t=e.getAttribute("position"),a=e.getAttribute("skinIndex"),s=e.getAttribute("skinWeight"),o=e.getIndex(),n=(o==null?void 0:o.count)??t.count,l=g=>o?o.getX(g):g,r=[],d=new Map,m=Array.from({length:t.count},(g,u)=>{const C=`${t.getX(u).toFixed(4)},${t.getY(u).toFixed(4)},${t.getZ(u).toFixed(4)}`;let R=d.get(C);return R===void 0&&(R=r.length,r.push(R),d.set(C,R)),R}),c=g=>{for(;r[g]!==g;)r[g]=r[r[g]],g=r[g];return g};for(let g=0;g<n;g+=3){const u=c(m[l(g)]);r[c(m[l(g+1)])]=u,r[c(m[l(g+2)])]=u}const v=i.skeleton.bones,y=v.map(g=>v.indexOf(ys(g))),A=(g,u)=>{for(let C=g;C<g+3;C++)for(let R=0;R<4;R++){const F=y[a.getComponent(l(C),R)];u.set(F,(u.get(F)??0)+s.getComponent(l(C),R))}},k=g=>[...g].reduce((u,C)=>C[1]>u[1]?C:u)[0],f=new Map;for(let g=0;g<n;g+=3){const u=c(m[l(g)]);let C=f.get(u);C||(C={triangles:[],weights:new Map},f.set(u,C)),C.triangles.push(g),A(g,C.weights)}const b=[];for(const g of f.values()){if(g.triangles.length<=gs){b.push({boneIndex:k(g.weights),triangles:g.triangles});continue}const u=new Map;for(const C of g.triangles){const R=new Map;A(C,R);const F=k(R);u.set(F,[...u.get(F)??[],C])}for(const[C,R]of u)b.push({boneIndex:C,triangles:R})}const T=[],P=[],x=[],p=new Te().setFromBufferAttribute(t),h=new I,w=b.map(({boneIndex:g,triangles:u},C)=>{const R=new Map,F=new Te;for(const $ of u)for(let Z=$;Z<$+3;Z++){const N=l(Z);let K=R.get(N);K===void 0&&(K=T.length,R.set(N,K),T.push(N),P.push(C,0,0,0),F.expandByPoint(h.fromBufferAttribute(t,N))),x.push(K)}const z=F.getSize(new I),B=F.getCenter(new I),H=Math.max(z.x,z.y,z.z);return{boneIndex:g,center:B,axis:new I(+(z.x===H),+(z.y===H),+(z.z===H)).normalize(),halfThickness:Math.min(z.x,z.y,z.z)/2,height:(B.y-p.min.y)/Math.max(1e-6,p.max.y-p.min.y)}}),S=new re;for(const[g,u]of Object.entries(e.attributes)){if(g==="skinIndex"||g==="skinWeight")continue;const C=new Float32Array(T.length*u.itemSize);T.forEach((R,F)=>{for(let z=0;z<u.itemSize;z++)C[F*u.itemSize+z]=u.getComponent(R,z)}),S.setAttribute(g,new oo(C,u.itemSize))}return S.setAttribute("skinIndex",new so(P,4)),S.setAttribute("skinWeight",new L(P.map((g,u)=>u%4===0?1:0),4)),S.setIndex(x),S.computeBoundingSphere(),{geometry:S,shards:w}}const he=i=>Math.max(0,Math.min(1,i)),xs=i=>i*i*(3-2*i),de=(i,e)=>{const t=Math.sin((i+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ye=new I(0,1,0);function bs(i,e,t,a,s,o,n,l=new W){const r=he((t-de(e,1)*.04)/(.16+i.height*.08)),d=.42+i.height*.32,m=xs(he((t-d)/.22));if(r<=0||m>=1)return l.identity();const c=de(e,2)*Math.PI*2,v=.1+de(e,3)*.3,y=new I(n.x+Math.cos(c)*v,o,n.z+Math.sin(c)*v),A=new I(Math.cos(c*3),0,Math.sin(c*3)),k=new V().setFromUnitVectors(s,A),f=1-(1-r)**2,b=new I(ye.lerp(a.x,y.x,f),ye.lerp(a.y,y.y,r*r),ye.lerp(a.z,y.z,f)),T=new V().slerp(k,r);if(r>=1&&m<=0){const P=de(e,1)*.04+.16+i.height*.08,x=he((t-P)/.09),p=he((t-d+.1)/.1);b.y+=Math.sin(x*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*p,T.premultiply(new V().setFromAxisAngle(Ye,Math.sin(t*150+e)*.16*p))}if(m>0){const P=Math.sin(m*Math.PI),x=P*.16;b.lerp(a,m),b.x+=Math.cos(c+m*Math.PI*1.5)*x,b.z+=Math.sin(c+m*Math.PI*1.5)*x,b.y+=P*.12,T.slerp(new V,m),T.premultiply(new V().setFromAxisAngle(Ye,P*1.4))}return l.makeRotationFromQuaternion(T).setPosition(b).multiply(new W().makeTranslation(-a.x,-a.y,-a.z))}const Ms=14;class Qs extends vs{constructor(){super();M(this,"shattered",new Map);M(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const a=t.find(o=>o.type===Ms),s=a&&this.actors.get(a.uid);s==null||s.root.traverse(o=>{o instanceof we&&this.shatter(o)})}renderFrame(t,...a){var s;for(const{monster:o,revival:n}of t){const l=(s=this.actors.get(o.uid))==null?void 0:s.root,r=this.revivals.get(o.uid);if(r&&(n===void 0||r.root!==l)&&this.finish(o.uid,r),n===void 0||!l)continue;const d=this.revivals.get(o.uid)??this.begin(o.uid,l);d.progress=n}super.renderFrame(t,...a)}dispose(){for(const[t,a]of this.revivals)this.finish(t,a);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let a=this.shattered.get(t.geometry);return a||(a=ws(t),this.shattered.set(t.geometry,a)),a}begin(t,a){const s=[];a.traverse(l=>{l instanceof we&&s.push(l)});const o=s.map(l=>{const r=this.shatter(l),d=new we(r.geometry,l.material);return d.position.copy(l.position),d.quaternion.copy(l.quaternion),d.scale.copy(l.scale),d.frustumCulled=!1,d.boundingSphere=r.geometry.boundingSphere.clone(),d.bind(new ao(r.shards.map(()=>new at),r.shards.map(()=>new W)),l.bindMatrix),l.parent.add(d),l.visible=!1,{body:l,loose:d,model:r}}),n={root:a,progress:0,parts:o};return this.revivals.set(t,n),n}finish(t,a){for(const{body:s,loose:o}of a.parts)s.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:a,parts:s}){const o=t.getWorldPosition(new I),n=new W,l=new W,r=new W,d=new I,m=new I;for(const{body:c,loose:v,model:y}of s)y.shards.forEach((A,k)=>{n.multiplyMatrices(c.skeleton.bones[A.boneIndex].matrixWorld,c.skeleton.boneInverses[A.boneIndex]),l.multiplyMatrices(n,c.bindMatrix),d.copy(A.center).applyMatrix4(l),m.copy(A.axis).transformDirection(l);const f=o.y+A.halfThickness*l.getMaxScaleOnAxis();bs(A,k,a,d,m,f,o,r),v.skeleton.bones[k].matrixWorld.multiplyMatrices(r,n)})}}export{Qs as MapMonsterRenderer};

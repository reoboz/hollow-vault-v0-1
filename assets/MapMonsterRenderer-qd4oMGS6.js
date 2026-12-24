var ht=Object.defineProperty;var dt=(i,e,t)=>e in i?ht(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var x=(i,e,t)=>dt(i,typeof e!="symbol"?e+"":e,t);import{W as ft}from"./three.module-Bg2tO5xi.js";import{c as je,G as pt}from"./GLTFLoader-C785V8Ol.js";import{M as mt}from"./meshopt_decoder.module-D6ReAWPT.js";import{m as me,p as vt}from"./assets-n9Fm3H5x.js";import{a2 as ut,a3 as gt}from"./index-CWn9JKNX.js";import{l as yt}from"./modelLoader-CHHsHVwb.js";import{ah as le,ad as ve,ai as wt,M as Y,a4 as xt,aj as Mt,ak as bt,al as _e,am as St,an as At,a1 as Pt,a2 as kt,ao as Ct,ap as Tt,b as Et,c as _t,m as Re}from"./animationPlayback-C1qm8aYh.js";import{M as Rt}from"./modelSizing-C7FU_9kZ.js";import{a6 as Pe,t as It,ag as Qe,ah as Je,n as X,a$ as et,V as I,K as tt,y as Lt,b0 as Ie,b1 as zt,b2 as Ft,b3 as Bt,z as ke,i as de,o as J,X as Nt,aQ as Ut,H as j,aY as Ht,a3 as Ot,a1 as Dt,ab as Gt,x as Le,B as Wt,a as fe,F as U,a7 as Vt,a2 as W,k as Kt,A as ot,f as ze,g as Fe,C as qt,S as st,Q as Xt,ak as $t,ai as Be,E as Zt,e as Ne,m as Ce,d as Ue,aM as He,L as Yt,q as jt,b4 as Oe,$ as De,aN as Qt,aq as Jt,af as G,a5 as eo,r as to,b as oo,b5 as so,M as ue,b6 as at,aW as ge,aX as ao}from"./three.core-DYmu8W8i.js";import{T as io}from"./TerrainDepthMask--oG4agW6.js";import{M as ro}from"./DungeonTerrainRenderer-DwRCV9wn.js";import"./BufferGeometryUtils-DlgShON1.js";import"./index-CxF-r2kc.js";import"./presentation-CGIyuseX.js";import"./pickupPolicy-D_pYteHt.js";import"./items-CIu4113p.js";import"./dungeonStones-CupM6OJR.js";import"./approachLessons-Be1Qj7-1.js";import"./phaseECatalog-DmnN_TvZ.js";import"./index-Ck_jNzvm.js";import"./visibility-DL4h7h3r.js";import"./stone-BrdRb7KB.js";import"./monsterLootV2-DudCYluB.js";import"./chestPool-CXQfKHjd.js";import"./chronoStriker-CJC6UW47.js";import"./audio-CHIeRrId.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-iCE41dMo.js";const no=Math.PI*1.5,lo="YXZ";function co(i,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(i),offsetZ:t*Math.cos(i)}}const _=`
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
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const oe=_+`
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
`,po=_+`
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
`,mo=_+`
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
`,We=_+`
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
`,ye=_+`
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
`,we=_+`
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
`,Mo=_+`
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
`,bo=_+`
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
`,Ao=_+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,Po=_+`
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
`,ko=_+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,Co=_+`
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
`,To=_+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Eo=_+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,_o=_+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Ro=_+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,Io=_+`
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
`,it={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Lo(i,e){const t=Math.max(0,Math.min(1,e));return i==="parry"||i==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const V=-3;function Te(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function zo(){const i=Te(71),e=[],t=[],a=[],s=[],o=[],r=(n,c,d,h,p,g)=>{const S=new Vt(h*.72,h,d*.74,6,3).translate(0,d*.37,0),T=new Je(h*.72,d*.26,6,1).translate(0,d*.87,0),w=Math.atan2(c,n),A=i(),E=new W().makeRotationAxis(new I(Math.sin(w),0,-Math.cos(w)),p).multiply(new W().makeRotationY(i()*Math.PI));for(const P of[S,T]){const M=P.toNonIndexed().applyMatrix4(E),f=M.getAttribute("position");M.computeVertexNormals();const u=M.getAttribute("normal");for(let y=0;y<f.count;y+=3){const b=[0,0,0];for(let m=y;m<y+3;m++)b[0]+=f.getX(m)/3,b[1]+=f.getY(m)/3,b[2]+=f.getZ(m)/3;const v=i();for(let m=y;m<y+3;m++)e.push(f.getX(m),f.getY(m),f.getZ(m)),t.push(u.getX(m),u.getY(m),u.getZ(m)),a.push(n,0,c),s.push(b[0],b[1],b[2]),o.push(g,A,v)}M.dispose(),P.dispose()}};for(let n=0;n<9;n++){const c=n/9*Math.PI*2+i()*.35,d=Math.sin(c)>.35;r(Math.cos(c)*.36,Math.sin(c)*.34,(d?.34:.8)+i()*.22,.075+i()*.05,.12+i()*.2,i()*.07)}for(let n=0;n<12;n++){const c=i()*Math.PI*2,d=.44+i()*.14;r(Math.cos(c)*d,Math.sin(c)*d,.12+i()*.17,.03+i()*.03,.35+i()*.4,.05+i()*.1)}const l=new fe;return l.setAttribute("position",new U(e,3)),l.setAttribute("normal",new U(t,3)),l.setAttribute("aBase",new U(a,3)),l.setAttribute("aCentre",new U(s,3)),l.setAttribute("aInfo",new U(o,3)),l}function Fo(){const i=Te(97),e=[],t=[],a=[],s=[],o=.19;for(const[l,n]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new Wt(o,o,o*.8,2,2,2),d=c.toNonIndexed().translate(l*o,n*o,0),h=d.getAttribute("position"),p=d.getAttribute("normal");for(let g=0;g<h.count;g+=3){const S=[0,0,0],T=[i(),i(),i()];for(let w=g;w<g+3;w++)S[0]+=h.getX(w)/3,S[1]+=h.getY(w)/3,S[2]+=h.getZ(w)/3;for(let w=g;w<g+3;w++)e.push(h.getX(w),h.getY(w),h.getZ(w)),t.push(p.getX(w),p.getY(w),p.getZ(w)),a.push(...S),s.push(...T)}d.dispose(),c.dispose()}const r=new fe;return r.setAttribute("position",new U(e,3)),r.setAttribute("normal",new U(t,3)),r.setAttribute("aCentre",new U(a,3)),r.setAttribute("aInfo",new U(s,3)),r}function Bo(){const i=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new Ht(new Ot(i.map(([t,a])=>new Dt(t,a))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function q(i,e,t){const a=new Gt,s=Te(t);a.index=i.index;for(const o of["position","normal","uv"])i.getAttribute(o)&&a.setAttribute(o,i.getAttribute(o));return a.setAttribute("aSeed",new Le(Float32Array.from({length:e*4},s),4)),a.setAttribute("aIndex",new Le(Float32Array.from({length:e},(o,r)=>r/e),1)),a.instanceCount=e,a}function No(){const e=[],t=[],a=[];for(let o=0;o<=48;o++){const r=o/48,l=(r-.5)*Math.PI*1.15,n=Math.sin(r*Math.PI),c=.94,d=c-.03-.3*Math.pow(n,.8);for(const[h,p]of[[d,0],[c,1]])e.push(Math.sin(l)*h,0,Math.cos(l)*h),t.push(r,p);if(o<48){const h=o*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new fe;return s.setAttribute("position",new U(e,3)),s.setAttribute("uv",new U(t,2)),s.setIndex(a),s}class Uo{constructor(e){x(this,"active",new Map);x(this,"idle",[]);x(this,"shown",new Set);x(this,"shapes",[]);x(this,"geometry");this.scene=e;const t=new Pe(1,1),a=new It(1,3),s=new Qe(.052,.019,8,18);s.scale(1.45,1,1);const o=new Je(.042,.46,6),r=Bo();this.shapes.push(t,a,s,o,r),this.geometry={ice:zo(),ground:new Pe(2,2).rotateX(-Math.PI/2),quad:t,smoke:q(t,16,5),sparks:q(t,90,11),snow:q(t,46,23),bubbles:q(a,22,31),chain:q(s,44,41),slash:No(),cross:Fo(),spikes:q(o,9,53),letters:q(r,3,61)}}build(e){const t={uT:{value:0},uToward:{value:new I(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new et}},a=new X,s=[],o=(c,d,h,p,{own:g={},glow:S=!1,side:T=ke,depthWrite:w=!1,defines:A={}}={})=>{const E=new Lt({...p===V?{vertexShader:d,fragmentShader:h}:ho(d,h),uniforms:{...t,...g},defines:A,transparent:!0,depthWrite:w,side:T,...S?{blending:Bt,blendSrc:Ft,blendDst:Ie,blendSrcAlpha:zt,blendDstAlpha:Ie}:{}}),P=new de(c,E);return P.frustumCulled=!1,P.userData.order=p,a.add(P),s.push(E),P},r=c=>({value:new J().setHex(c,Nt)}),l=(c,d,h,p,g)=>o(this.geometry.smoke,go,yo,g,{own:{uDark:r(c),uLight:r(d),uStrength:{value:p}},defines:{SMOKE_SHAPE:String(h)}}),n=(c,d,h,p)=>o(this.geometry.sparks,ye,we,p,{own:{uHot:r(c),uCool:r(d)},glow:!0,defines:{SPARK_SHAPE:String(h)}});return e==="freeze"?(o(this.geometry.ground,oe,fo,V),o(this.geometry.ice,Ge,We,1,{side:Ut}),o(this.geometry.ice,Ge,We,2,{side:j}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,ye,we,4,{own:{uHot:r(16777215),uCool:r(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,oe,po,V),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,wo,xo,3,{side:j})):e==="silence"?(o(this.geometry.ground,oe,mo,V,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Co,To,2,{side:j,depthWrite:!0}),n(14928127,6958041,3,3)):e==="healBlock"?(o(this.geometry.ground,oe,vo,V,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,Mo,bo,2,{side:j,depthWrite:!0}),o(this.geometry.spikes,So,Ao,3,{side:j,depthWrite:!0}),n(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,oe,uo,V),l(1711174,8357592,5,.34,1),o(this.geometry.snow,ye,we,2,{own:{uHot:r(16777215),uCool:r(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,Po,ko,3,{side:j,depthWrite:!0})):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Eo,_o,2,{own:{uHot:r(16774106),uCool:r(16751164)},glow:!0}),n(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Ro,Io,2,{glow:!0}),n(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:s}}update(e,t){var l,n,c,d;let a=this.active.get(e.key);if(!a){const h=this.idle.findIndex(p=>p.cue===e.cue);a=h>=0?this.idle.splice(h,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:s,uniforms:o}=a;s.parent||this.scene.add(s),s.position.set(t.x,0,t.z),s.scale.setScalar(e.size);for(const h of s.children){const p=h.userData.order;h.renderOrder=t.renderOrder+p*.001,h.visible=p!==V||e.half!=="front",p===V&&h.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((n=e.ground)==null?void 0:n.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const r=o.uToward.value;r.set(((c=e.toward)==null?void 0:c.x)??0,0,(((d=e.toward)==null?void 0:d.y)??1)*t.rowDepth),r.lengthSq()<1e-6&&r.set(0,0,1),r.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const s of a.materials)s.dispose();this.shown.clear()}warm(e,t){const a=Object.keys(it).map(o=>this.build(o)),s=new tt;for(const{group:o}of a)s.add(o);e.compile(s,t);for(const o of a)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const xe=7,Ve="#b46bff",Ho=.7,Oo=.4,Do=.35;function Me(i,e){const t=document.createElement("canvas");t.width=i,t.height=i;const a=t.getContext("2d");a&&e(a,i);const s=new qt(t);return s.colorSpace=st,s}function Go(i,e){const t=e/2,a=e*.36;i.clearRect(0,0,e,e),i.translate(t,t),i.shadowColor=Ve,i.shadowBlur=e*.04,i.strokeStyle=Ve,i.lineWidth=e*.03,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ecd6ff",i.lineWidth=e*.012,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke();const s=a-e*.07,o=a+e*.12,r=e*.04,l=a+e*.01;for(let n=0;n<4;n++)i.save(),i.rotate(n*Math.PI/2),i.beginPath(),i.moveTo(0,-o),i.lineTo(r,-l),i.lineTo(0,-s),i.lineTo(-r,-l),i.closePath(),i.fillStyle="#a45cff",i.fill(),i.lineWidth=e*.01,i.strokeStyle="#f2e2ff",i.stroke(),i.restore()}function Wo(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e*.5,e*.04),i.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),i.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),i.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),i.fill()}function Vo(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}const be={transparent:!0,depthWrite:!1,blending:ot,toneMapped:!1};class Ko{constructor(e){x(this,"fx",new Map);x(this,"textures");x(this,"markerGeometry",new Pe(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:Me(256,Go),wisp:Me(128,Wo),glow:Me(128,Vo)}),this.textures}create(e){const t=this.ensureTextures(),a=new X,s=new de(this.markerGeometry,new Kt({map:t.marker,...be}));s.position.y=.02;const o=new ze(new Fe({map:t.glow,...be})),r=Array.from({length:xe},()=>new ze(new Fe({map:t.wisp,...be})));a.add(s,o,...r),this.scene.add(a);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const n={group:a,marker:s,glow:o,wisps:r,phase:l%1e3/1e3};return this.fx.set(e,n),n}update(e,t){const a=this.fx.get(e)??this.create(e),{x:s,z:o,renderOrder:r,width:l,alpha:n,now:c}=t,d=Math.max(t.height,l*.95,.7),h=c/1e3+a.phase*10;a.group.visible=n>0,a.group.position.set(s,0,o);const p=Math.max(1.15,l*1.5),g=.8+.2*Math.sin(h*2.4);a.marker.scale.setScalar(p),a.marker.rotation.y=h*.5,a.marker.renderOrder=r-.6,a.marker.material.opacity=n*g*Ho,a.glow.position.set(0,d*.5,0),a.glow.scale.setScalar(Math.max(l,d)*1.7*(.95+.05*Math.sin(h*3))),a.glow.renderOrder=r-.5,a.glow.material.opacity=n*Oo*(.6+.25*Math.sin(h*1.7)),a.wisps.forEach((S,T)=>{const w=.55+T%3*.12,A=(h*w+T/xe)%1,E=T/xe*Math.PI*2+h*.6,P=l*.36*(1-A*.35),M=Math.sin(Math.PI*A);S.position.set(Math.cos(E)*P,d*(.05+.95*A),Math.sin(E)*P*.5);const f=d*(.55+.4*M);S.scale.set(f*.85,f,1),S.material.rotation=Math.sin(h*3+T*1.7)*.18,S.material.opacity=n*Do*Math.min(1,M*1.15),S.renderOrder=r+(Math.sin(E)>0?.5:-.4)})}prune(e,t){var a;for(const[s,o]of this.fx)if(!e.has(s)){if((a=t==null?void 0:t.get(s))!=null&&a.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(r=>{const l=r.material;l==null||l.dispose()}),this.fx.delete(s)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const ae=.15,ie=.65,Q=new I(.299,.587,.114),qo=`ash-${ae}-${ie}`;function Xo(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${Q.x}, ${Q.y}, ${Q.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${ae.toFixed(3)}) * ${ie.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${qo}`,i.needsUpdate=!0}function $o(i){const e=i.r*Q.x+i.g*Q.y+i.b*Q.z;return i.clone().set((e+(i.r-e)*ae)*ie,(e+(i.g-e)*ae)*ie,(e+(i.b-e)*ae)*ie)}const Zo=new Set([5,33,41,50,71,80,88,99,141,199]),Se=new J(11050200),rt=.5,nt=5,lt=.02,Yo=`dark-rim-${rt}-${nt}-${lt}`;function jo(i){return Zo.has(i)}function Qo(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
	{
		float darkRim = pow(1.0 - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), ${nt.toFixed(2)});
		outgoingLight += vec3(${Se.r.toFixed(3)}, ${Se.g.toFixed(3)}, ${Se.b.toFixed(3)}) * darkRim * ${rt.toFixed(3)} * (1.0 - saturate(dot(outgoingLight, vec3(0.333)) * 2.5));
		outgoingLight += vec3(${lt.toFixed(3)});
	}
#include <opaque_fragment>`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${Yo}`,i.needsUpdate=!0}const Jo=.12;function Ke(i){const e=i.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function es(i,e){return i===void 0?0:Math.max(0,Math.min(Jo,(e-i)/1e3))}function ts(i){return je(i)}function qe(i){i.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function os(i,e){const t=Re("attack",i.durationMs),a=Math.min(1,Re("attack",i.followUpAt)/Math.max(1,t)),s={...i,followUp:void 0,followUpAt:void 0,durationMs:i.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:s}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:s}}const ss=new Jt(new I(0,1,0),0),as=[ss],is=new J("#4ddcff"),rs=new J("#ff3434"),Xe=new J("#fff2d8"),ns=new J("#8a1038"),Ae=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let $e,Ze;function ls(i,e,t){const a=Ae[Math.max(0,Math.min(Ae.length-1,Math.floor(t)))];if(a===Ae[0])return;const s=new X;s.name="chest-tier-ornaments",s.scale.setScalar(1/i.scale.x);const o=(l,n=1,c=!1)=>{const d=new to({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:n<1,opacity:n});return c&&(d.blending=ot),e.push({material:d,opacity:n,transparent:n<1,depthWrite:!c}),d};if(a.gem!==void 0){$e??($e=new eo(.045));const l=new de($e,o(a.gem));l.position.set(0,.27,.2),s.add(l)}let r;if(a.halo){Ze??(Ze=new Qe(.4,.012,6,40)),r=new X;const l=new de(Ze,o(16769658,.7,!0));l.rotation.x=Math.PI/2,r.add(l),r.position.y=.03,s.add(r)}return i.add(s),r}const ct=Rt,D=Math.sin(ct),cs=Math.cos(ct),se=Et/_t,hs=new Set;class ds{constructor(){x(this,"canvas",document.createElement("canvas"));x(this,"renderer");x(this,"scene",new tt);x(this,"camera",new Xt(-.5,.5,.5,-.5,.01,100));x(this,"wallDepthMask",new io(this.scene));x(this,"eliteEffects",new Ko(this.scene));x(this,"cueEffects",new Uo(this.scene));x(this,"clipToWorld",new W);x(this,"cueDepthRow",new et);x(this,"cuesWarmed",!1);x(this,"warmedVariants",new Set);x(this,"activeUids",new Set);x(this,"eliteUids",new Set);x(this,"activeChestUids",new Set);x(this,"actors",new Map);x(this,"chestActors",new Map);x(this,"models",new Map);x(this,"pendingModels",new Map);x(this,"floorKey");x(this,"floorTypes");x(this,"chestModel");x(this,"scavengerModel");x(this,"scavengerIdleClip");x(this,"scavengerLoading");x(this,"hookahModel");x(this,"hookahIdleClip");x(this,"hookahLoading");x(this,"hemisphereLight",new $t(14741503,5593419,2.1));x(this,"keyLight",new Be(16773334,2.7));x(this,"fillLight",new Be(7457262,1.2));x(this,"pointLights",Array.from({length:ro},()=>new Zt(16777215,0)));x(this,"borrowedLamp");x(this,"pointPositions",[]);x(this,"disposed",!1);x(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new ft({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=st,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,s]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((s==null?void 0:s.color)??16777215),a.intensity=(s==null?void 0:s.intensity)??0,s&&a.position.set(s.direction.x,s.direction.y,s.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,s)=>{const o=t.points[s];a.intensity=(o==null?void 0:o.intensity)??0,o&&(a.color.set(o.color),a.distance=o.distance,a.decay=o.decay,this.pointPositions[s]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),s=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,s]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const s=new Map(a.map(o=>[o.uid,o.type]));for(const[o,r]of this.actors)s.get(o)!==r.type&&(this.releaseMonster(r),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,r]of this.models)this.floorTypes.has(o)||(this.releaseModel(r.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const s=a;if(s.isMesh){s.geometry.dispose();for(const o of Array.isArray(s.material)?s.material:[s.material])for(const r of Object.values(o))r instanceof Ne&&t.add(r)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),qe(a.root),this.scene.remove(a.root);for(const s of a.materials)s.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=me(e);if(!a)return Promise.resolve();const s=yt(a).then(r=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=r.scene;l.traverse(n=>{const c=n;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const d=Array.isArray(c.material)?c.material:[c.material];for(const h of d){const p=h.map;p&&this.configureTexture(p)}}),this.models.set(a.gameMonsterId,{root:l,clips:r.animations,animationConfig:r.animationConfig,sizing:r.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,s),s}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Ke(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Ke(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const s=await new pt().setMeshoptDecoder(mt).loadAsync(vt(e)),o=new Ce().setFromObject(s.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const r=o.getSize(new I),l=Math.min(t/Math.max(r.x,r.z),a/r.y),n=o.getCenter(new I),c=new X;c.scale.setScalar(l);const d=new X;return d.name="prop-contents",d.position.set(-n.x,-o.min.y,-n.z),d.add(s.scene),c.add(d),c.traverse(h=>{const p=h;if(!p.isMesh)return;p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!1;const g=p;g.isSkinnedMesh&&!g.boundingSphere&&(g.geometry.boundingSphere||g.geometry.computeBoundingSphere(),g.boundingSphere=g.geometry.boundingSphere.clone());const S=Array.isArray(p.material)?p.material:[p.material];for(const T of S){const w=T.map;w&&this.configureTexture(w)}}),{root:c,clips:s.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0){const s=this.chestActors.get(e),o=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(s||!o)return s;const r=t==="chest"?o.clone(!0):ts(o),l=[];r.traverse(p=>{const g=p;if(!g.isMesh)return;const T=(Array.isArray(g.material)?g.material:[g.material]).map(w=>{const A=w.clone();A.side=ke;const E="color"in A?A.color.clone():void 0;return l.push({material:A,opacity:A.opacity,transparent:A.transparent,depthWrite:A.depthWrite,color:E}),A});g.material=Array.isArray(g.material)?T:T[0]});let n;const c=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&c){n=new Ue(r);const p=n.clipAction(c);p.setLoop(He,1/0),p.play(),p.time=fs(e)*c.duration}const d=t==="chest"?ls(r,l,a):void 0,h={model:t,root:r,materials:l,mixer:n,spin:d,bob:t!=="chest"&&!n?r.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,h),this.scene.add(r),h}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const s of e){const o=ut(s),r=s.type*2+Number(o);if(this.warmedVariants.has(r))continue;const l=this.actors.get(s.uid);if((l==null?void 0:l.type)===s.type&&l.ash===o){this.warmedVariants.add(r);continue}const n=this.ensureActor(s.uid,s.type,o);n&&(t.push(n),this.warmedVariants.add(r))}if(!t.length)return;const a=[];for(const s of this.actors.values())t.includes(s)||!s.root.visible||(s.root.visible=!1,a.push(s.root));for(const s of t){s.root.visible=!0;for(const{material:o}of s.materials)for(const r of Object.values(o))r instanceof Ne&&this.renderer.initTexture(r)}this.renderer.compile(this.scene,this.camera);for(const s of t)s.root.visible=!1,s.root.removeFromParent();for(const s of a)s.visible=!0}configureTexture(e){e.magFilter=Yt,e.minFilter=jt,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const s=this.actors.get(e);if(s&&s.type===t&&s.ash===a)return s;const o=this.models.get(t),r=me(t);if(!o){r&&this.loadMonster(t).catch(()=>{});return}if(!r)return;const l=new X,n=je(o.root),c=le(n,"upper_arm.L"),d=le(n,"upper_arm.R"),h=le(n,"forearm.L"),p=le(n,"forearm.R"),g=[];n.traverse(T=>{const w=T;if(!w.isMesh)return;const E=(Array.isArray(w.material)?w.material:[w.material]).map(M=>{var k,R;const f=M.clone();f.side=ke;const u=f,y=u.vertexColors&&!u.map,b=!u.vertexColors&&((k=u.map)==null?void 0:k.userData.mimeType)==="image/jpeg",v=!f.transparent&&f.opacity===1&&!f.alphaTest&&f.blending===Oe&&!u.alphaMap&&(y||b);v&&(f.forceSinglePass=!0,f.blending=De),a&&Xo(f),jo(t)&&Qo(f);let m="color"in f?u.color.clone():void 0;return a&&m&&!u.map&&(m=$o(m)),g.push({material:f,opacity:f.opacity,transparent:f.transparent,singlePassFade:v,depthWrite:f.depthWrite,color:m,emissive:u.vertexColors?(R=u.emissive)==null?void 0:R.clone():void 0}),f});w.material=Array.isArray(w.material)?E:E[0],w.frustumCulled=!1;const P=w;P.isSkinnedMesh&&!P.boundingSphere&&(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),P.boundingSphere=P.geometry.boundingSphere.clone())}),l.add(n);const S={type:t,ash:a,root:l,mixer:o.clips.length?new Ue(l):void 0,actions:new Map,materials:g,activeClip:"",lastFrameAt:0,summonArms:c&&d?{left:c,right:d,leftBase:c.quaternion.clone(),rightBase:d.quaternion.clone()}:void 0,summonElbows:h&&p?{left:h,right:p,leftBase:h.quaternion.clone(),rightBase:p.quaternion.clone()}:void 0};return s&&this.releaseMonster(s),this.actors.set(e,S),this.scene.add(l),S}actionFor(e,t,a,s,o){var T,w,A,E,P;if(e.activeClip===a&&e.activeAction)return e.activeAction;const r=s==null?void 0:s.attackVariant;if(t==="summon"&&!(o&&((w=(T=this.models.get(e.type))==null?void 0:T.animationConfig.special)!=null&&w[o]))){e.activeClip!==a&&((A=e.mixer)==null||A.stopAllAction(),(E=e.mixer)==null||E.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,n=this.models.get(e.type),c=o?(P=n==null?void 0:n.animationConfig.special)==null?void 0:P[o]:void 0,d=c?ve((n==null?void 0:n.clips)??[],l,c,!0):void 0;if(c&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,c,a);let p=t==="ability"?(s==null?void 0:s.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(s==null?void 0:s.hitVariant)==="ability"?"hit_ability":t==="attack"&&r==="ability"?"attack_ability":t==="attack"&&r==="far"?"attack_far":t==="attack"&&r==="close"?"attack_close":l,g=(n==null?void 0:n.animationConfig[p])??(n==null?void 0:n.animationConfig[l]);if(!g)return;let S=ve((n==null?void 0:n.clips)??[],l,g);if(!S&&p!==l&&(p=l,g=n==null?void 0:n.animationConfig[l],g&&(S=ve((n==null?void 0:n.clips)??[],l,g))),!(!S||!e.mixer||!g))return this.startAction(e,p,S,g,a)}startAction(e,t,a,s,o){if(!e.mixer)return;let r=e.actions.get(t);return r||(r=e.mixer.clipAction(a),e.actions.set(t,r)),e.activeClip!==o&&(r.reset(),r.enabled=!0,r.setLoop(s.loop?He:Qt,s.loop?1/0:1),r.clampWhenFinished=!s.loop,r.timeScale=s.playback_speed??1,wt(r,e.activeAction),e.activeAction=r,e.activeClip=o),r}applyMaterialState(e,t,a,s,o,r){var c;const l=t===1&&!a&&!s&&!o&&!r;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const n=r&&r.depth>.001?as:null;for(const d of e.materials){const{material:h}=d;(((c=h.clippingPlanes)==null?void 0:c.length)??0)!==((n==null?void 0:n.length)??0)&&(h.clippingPlanes=n,h.needsUpdate=!0),h.opacity=d.opacity*t,h.transparent=d.transparent||t<.999,d.singlePassFade&&(h.blending=h.transparent?Oe:De),h.depthWrite=t>=.999&&d.depthWrite;const{color:p,emissive:g}=h;d.emissive&&(g.copy(d.emissive),o>0&&g.lerp(Xe,Math.min(.18,o*o*.18))),d.color&&p&&(p.copy(d.color),a?p.lerp(is,.55):s&&p.lerp(rs,.62),r&&r.tint>0&&p.lerp(ns,Math.min(.8,r.tint*.8)),o>0&&p.lerp(Xe,Math.min(.55,o*.5)))}}renderFrame(e,t,a,s,o,r,l,n=[],c,d=[],h=hs){if(!this.ready)return;(this.canvas.width!==a||this.canvas.height!==s)&&this.renderer.setSize(a,s,!1);const p=t.width,g=t.height*Y,S=p/2,T=g/(2*D),w=24;this.camera.left=-p/2,this.camera.right=p/2,this.camera.top=g/2,this.camera.bottom=-g/2,this.camera.position.set(S,D*w,T+cs*w),this.camera.lookAt(S,0,T),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-se/D);const{activeUids:A,eliteUids:E,activeChestUids:P}=this;A.clear(),E.clear(),P.clear();for(const M of e){const{monster:f,animation:u}=M,y=this.ensureActor(f.uid,f.type,!!M.ash);if(!y)continue;y.root.parent||this.scene.add(y.root),A.add(f.uid);const b=M.placement??(u?xt(u,o,r):void 0),v=(b==null?void 0:b.kind)??"idle",m=v==="attack"&&(u!=null&&u.followUp)?os(u,(b==null?void 0:b.progress)??0):void 0,k=v==="idle"?gt(f):m!=null&&m.inFollowUp?u==null?void 0:u.followUp:u==null?void 0:u.clip,R=v==="idle"?`idle:${k??""}`:`${v}:${(u==null?void 0:u.attackVariant)??(u==null?void 0:u.hitVariant)??(u==null?void 0:u.abilityClip)??""}:${k??""}:${(u==null?void 0:u.startedAt)??0}`,z=v==="move"&&u?{x:u.to.x-u.from.x,y:u.to.y-u.from.y}:void 0,L=v==="move"&&!(u!=null&&u.keepFacing)&&z&&(z.x||z.y)?z:(u==null?void 0:u.monster.facing)??f.facing,F=me(f.type),N=this.models.get(f.type),$=f.type===11,Z=Math.atan2(L.x,L.y)+Mt(f.type),B=$&&N?co(Z,N.sizing):void 0,K=(B==null?void 0:B.lift)??0,ee=(b==null?void 0:b.progress)??o/1e3%1,re=Math.max(0,Math.min(1,M.visibilityAlpha*((b==null?void 0:b.alpha)??1))),te=f.size??1,Ee=f.x+((b==null?void 0:b.offsetX)??0)-t.x+te/2,ne=(f.y+((b==null?void 0:b.offsetY)??0)-t.y+te/2)*Y+se;if(y.root.visible=re>0,y.root.position.set(Ee+((B==null?void 0:B.offsetX)??0),K,ne/D+((B==null?void 0:B.offsetZ)??0)),y.root.renderOrder=ne,y.root.rotation.order=$?lo:"XYZ",y.root.rotation.set($?no:0,Z,0),f.type===119&&v==="move"){const C=1+.12*Math.sin(2*Math.PI*ee),O=1/Math.sqrt(C);y.root.scale.set(O,C,O)}else y.root.scale.setScalar(1);te>1&&y.root.scale.multiplyScalar(te);const pe=this.actionFor(y,v,R,u,k),H=y.root.children[0];if(H==null||H.rotation.set(0,0,0),v==="summon"&&b&&y.summonArms&&!pe){const C=bt(b.progress);y.summonArms.left.quaternion.copy(y.summonArms.leftBase).multiply(new G().setFromAxisAngle(new I(0,0,1),C.left)),y.summonArms.right.quaternion.copy(y.summonArms.rightBase).multiply(new G().setFromAxisAngle(new I(0,0,1),C.right)),y.summonElbows&&(y.summonElbows.left.quaternion.copy(y.summonElbows.leftBase).multiply(new G().setFromAxisAngle(new I(0,0,1),-C.elbowBend)),y.summonElbows.right.quaternion.copy(y.summonElbows.rightBase).multiply(new G().setFromAxisAngle(new I(0,0,1),C.elbowBend)))}if(pe&&y.mixer){const C=y.lastFrameAt?Math.max(0,Math.min(.12,(o-y.lastFrameAt)/1e3)):.05,O=m?m.inFollowUp?m.progress:_e(m.attack,v,m.progress):_e(u,v,ee);St(y.mixer,pe,v,O,C)}else{const C=At((F==null?void 0:F.rig_archetype)??"humanoid",v,ee,o);y.root.scale.x*=C.scaleX,y.root.scale.y*=C.scaleY,y.root.scale.z*=C.scaleZ,y.root.position.y=K+C.lift;const O=(F==null?void 0:F.model.forward_axis)==="-Z"?-1:1;H==null||H.rotation.set(C.pitch*O,0,C.roll*O)}if(v==="attack"&&(u==null?void 0:u.attackVariant)==="somersault"&&H){const C=Ct(ee);y.root.position.y+=C.lift,H.rotation.x+=C.pitch*((F==null?void 0:F.model.forward_axis)==="-Z"?-1:1)}if(u&&Pt(u)&&H){const C=Tt(ee);y.root.position.y+=C.lift,y.root.scale.y*=C.scaleY,y.root.scale.z*=C.scaleZ,H.rotation.x+=C.pitch*((F==null?void 0:F.model.forward_axis)==="-Z"?-1:1)}if(M.rise){const C=N==null?void 0:N.sizing,O=C?Math.max(.5,C.sourceSize.y*C.scale):1;y.root.position.y-=M.rise.depth*O*1.05,y.root.position.x+=M.rise.shiverX}if(this.applyMaterialState(y,re,!!f.frozen,(f.burn??0)>0,(b==null?void 0:b.flash)??0,M.rise),M.elite&&re>0){E.add(f.uid);const C=N==null?void 0:N.sizing;this.eliteEffects.update(f.uid,{x:Ee,z:ne/D,renderOrder:ne,height:C?Math.max(.5,C.sourceSize.y*C.scale):1,width:kt(f.type).tiles*te,alpha:re,now:o})}y.lastFrameAt=o}for(const M of n){const f=this.ensureChestActor(M.uid,M.model??"chest",M.quality??0);if(!f)continue;P.add(M.uid);const u=Math.max(0,Math.min(1,M.visibilityAlpha)),y=M.x-t.x+.5,b=(M.y-t.y+.5)*Y+se;f.root.position.set(y,0,b/D);const v=M.lookAt?Math.atan2(M.lookAt.x-M.x,M.lookAt.y-M.y):0;f.root.rotation.set(0,v,0),f.mixer?(f.mixer.update(es(f.lastFrameAt,o)),f.lastFrameAt=o):f.bob&&(f.bobBase??(f.bobBase=f.bob.position.y),f.bob.position.y=f.bobBase+Math.sin(o/900+M.x*1.7)*.012/f.root.scale.y),f.spin&&(f.spin.rotation.y=o/1800),f.root.renderOrder=b,f.root.visible=u>0;for(const m of f.materials)m.material.opacity=m.opacity*u,m.material.transparent=m.transparent||u<.999,m.material.depthWrite=u>.999&&m.depthWrite}this.pointPositions.forEach((M,f)=>{this.pointLights[f].position.set(M.x-t.x,M.y,((M.z-t.y)*Y+se)/D)}),this.placeCues(d,t,h),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera))}placeCues(e,t,a){var r,l;const s=this.pointLights[this.pointLights.length-1];let o=0;if(e.length){this.camera.updateMatrixWorld();const{elements:n}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(n[2],n[6],n[10],n[14])}for(const n of e){const c=n.x-t.x+.5,d=(n.y-t.y+.5)*Y+se,h=d/D;this.cueEffects.update(n,{x:c,z:h,renderOrder:d,rowDepth:Y/D,depthRow:this.cueDepthRow});const p=it[n.cue],g=p.intensity*Lo(n.cue,n.progress)*(n.light??1)*(n.reducedMotion?.4:1);g<=o||(o=g,this.borrowedLamp||(this.borrowedLamp={color:s.color.getHex(),intensity:s.intensity,distance:s.distance,decay:s.decay}),s.color.setHex(p.color),s.intensity=g,s.distance=3.2,s.decay=1.6,s.position.set(c+(((r=n.toward)==null?void 0:r.x)??0)*.45,p.height*n.size,h+(((l=n.toward)==null?void 0:l.y)??0)*.45+.35))}!o&&this.borrowedLamp&&(s.color.setHex(this.borrowedLamp.color),s.intensity=this.borrowedLamp.intensity,s.distance=this.borrowedLamp.distance,s.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:s}=this;this.eliteEffects.prune(a,e);for(const[r,l]of this.actors)t.has(r)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const r=[...this.actors].filter(([l])=>!o.has(l));r.sort((l,n)=>l[1].lastFrameAt-n[1].lastFrameAt);for(let l=0;l<r.length-12;l++){const[n,c]=r[l];this.releaseMonster(c),this.actors.delete(n)}}for(const[r,l]of this.chestActors)l.root.visible=s.has(r)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),qe(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose();for(const s of this.actors.values())this.releaseMonster(s);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const s of this.models.values())this.releaseModel(s.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function fs(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const ps=700;function ms(i){let e=i;for(;e.parent instanceof at&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function vs(i){const e=i.geometry,t=e.getAttribute("position"),a=e.getAttribute("skinIndex"),s=e.getAttribute("skinWeight"),o=e.getIndex(),r=(o==null?void 0:o.count)??t.count,l=v=>o?o.getX(v):v,n=[],c=new Map,d=Array.from({length:t.count},(v,m)=>{const k=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let R=c.get(k);return R===void 0&&(R=n.length,n.push(R),c.set(k,R)),R}),h=v=>{for(;n[v]!==v;)n[v]=n[n[v]],v=n[v];return v};for(let v=0;v<r;v+=3){const m=h(d[l(v)]);n[h(d[l(v+1)])]=m,n[h(d[l(v+2)])]=m}const p=i.skeleton.bones,g=p.map(v=>p.indexOf(ms(v))),S=(v,m)=>{for(let k=v;k<v+3;k++)for(let R=0;R<4;R++){const z=g[a.getComponent(l(k),R)];m.set(z,(m.get(z)??0)+s.getComponent(l(k),R))}},T=v=>[...v].reduce((m,k)=>k[1]>m[1]?k:m)[0],w=new Map;for(let v=0;v<r;v+=3){const m=h(d[l(v)]);let k=w.get(m);k||(k={triangles:[],weights:new Map},w.set(m,k)),k.triangles.push(v),S(v,k.weights)}const A=[];for(const v of w.values()){if(v.triangles.length<=ps){A.push({boneIndex:T(v.weights),triangles:v.triangles});continue}const m=new Map;for(const k of v.triangles){const R=new Map;S(k,R);const z=T(R);m.set(z,[...m.get(z)??[],k])}for(const[k,R]of m)A.push({boneIndex:k,triangles:R})}const E=[],P=[],M=[],f=new Ce().setFromBufferAttribute(t),u=new I,y=A.map(({boneIndex:v,triangles:m},k)=>{const R=new Map,z=new Ce;for(const $ of m)for(let Z=$;Z<$+3;Z++){const B=l(Z);let K=R.get(B);K===void 0&&(K=E.length,R.set(B,K),E.push(B),P.push(k,0,0,0),z.expandByPoint(u.fromBufferAttribute(t,B))),M.push(K)}const L=z.getSize(new I),F=z.getCenter(new I),N=Math.max(L.x,L.y,L.z);return{boneIndex:v,center:F,axis:new I(+(L.x===N),+(L.y===N),+(L.z===N)).normalize(),halfThickness:Math.min(L.x,L.y,L.z)/2,height:(F.y-f.min.y)/Math.max(1e-6,f.max.y-f.min.y)}}),b=new fe;for(const[v,m]of Object.entries(e.attributes)){if(v==="skinIndex"||v==="skinWeight")continue;const k=new Float32Array(E.length*m.itemSize);E.forEach((R,z)=>{for(let L=0;L<m.itemSize;L++)k[z*m.itemSize+L]=m.getComponent(R,L)}),b.setAttribute(v,new oo(k,m.itemSize))}return b.setAttribute("skinIndex",new so(P,4)),b.setAttribute("skinWeight",new U(P.map((v,m)=>m%4===0?1:0),4)),b.setIndex(M),b.computeBoundingSphere(),{geometry:b,shards:y}}const ce=i=>Math.max(0,Math.min(1,i)),us=i=>i*i*(3-2*i),he=(i,e)=>{const t=Math.sin((i+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ye=new I(0,1,0);function gs(i,e,t,a,s,o,r,l=new W){const n=ce((t-he(e,1)*.04)/(.16+i.height*.08)),c=.42+i.height*.32,d=us(ce((t-c)/.22));if(n<=0||d>=1)return l.identity();const h=he(e,2)*Math.PI*2,p=.1+he(e,3)*.3,g=new I(r.x+Math.cos(h)*p,o,r.z+Math.sin(h)*p),S=new I(Math.cos(h*3),0,Math.sin(h*3)),T=new G().setFromUnitVectors(s,S),w=1-(1-n)**2,A=new I(ue.lerp(a.x,g.x,w),ue.lerp(a.y,g.y,n*n),ue.lerp(a.z,g.z,w)),E=new G().slerp(T,n);if(n>=1&&d<=0){const P=he(e,1)*.04+.16+i.height*.08,M=ce((t-P)/.09),f=ce((t-c+.1)/.1);A.y+=Math.sin(M*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*f,E.premultiply(new G().setFromAxisAngle(Ye,Math.sin(t*150+e)*.16*f))}if(d>0){const P=Math.sin(d*Math.PI),M=P*.16;A.lerp(a,d),A.x+=Math.cos(h+d*Math.PI*1.5)*M,A.z+=Math.sin(h+d*Math.PI*1.5)*M,A.y+=P*.12,E.slerp(new G,d),E.premultiply(new G().setFromAxisAngle(Ye,P*1.4))}return l.makeRotationFromQuaternion(E).setPosition(A).multiply(new W().makeTranslation(-a.x,-a.y,-a.z))}const ys=14;class $s extends ds{constructor(){super();x(this,"shattered",new Map);x(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const a=t.find(o=>o.type===ys),s=a&&this.actors.get(a.uid);s==null||s.root.traverse(o=>{o instanceof ge&&this.shatter(o)})}renderFrame(t,...a){var s;for(const{monster:o,revival:r}of t){const l=(s=this.actors.get(o.uid))==null?void 0:s.root,n=this.revivals.get(o.uid);if(n&&(r===void 0||n.root!==l)&&this.finish(o.uid,n),r===void 0||!l)continue;const c=this.revivals.get(o.uid)??this.begin(o.uid,l);c.progress=r}super.renderFrame(t,...a)}dispose(){for(const[t,a]of this.revivals)this.finish(t,a);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let a=this.shattered.get(t.geometry);return a||(a=vs(t),this.shattered.set(t.geometry,a)),a}begin(t,a){const s=[];a.traverse(l=>{l instanceof ge&&s.push(l)});const o=s.map(l=>{const n=this.shatter(l),c=new ge(n.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=n.geometry.boundingSphere.clone(),c.bind(new ao(n.shards.map(()=>new at),n.shards.map(()=>new W)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:n}}),r={root:a,progress:0,parts:o};return this.revivals.set(t,r),r}finish(t,a){for(const{body:s,loose:o}of a.parts)s.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:a,parts:s}){const o=t.getWorldPosition(new I),r=new W,l=new W,n=new W,c=new I,d=new I;for(const{body:h,loose:p,model:g}of s)g.shards.forEach((S,T)=>{r.multiplyMatrices(h.skeleton.bones[S.boneIndex].matrixWorld,h.skeleton.boneInverses[S.boneIndex]),l.multiplyMatrices(r,h.bindMatrix),c.copy(S.center).applyMatrix4(l),d.copy(S.axis).transformDirection(l);const w=o.y+S.halfThickness*l.getMaxScaleOnAxis();gs(S,T,a,c,d,w,o,n),p.skeleton.bones[T].matrixWorld.multiplyMatrices(n,r)})}}export{$s as MapMonsterRenderer};

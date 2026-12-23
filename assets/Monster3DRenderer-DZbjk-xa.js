var et=Object.defineProperty;var tt=(i,e,t)=>e in i?et(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var g=(i,e,t)=>tt(i,typeof e!="symbol"?e+"":e,t);import{W as ot}from"./three.module-D0uF4W-J.js";import{c as Ve,G as st}from"./GLTFLoader-D2pYdDWI.js";import{M as at}from"./meshopt_decoder.module-D6ReAWPT.js";import{m as ie,p as it}from"./assets-gTeJkmpA.js";import{a2 as rt,a3 as nt}from"./index--W2Trqxw.js";import{l as lt}from"./modelLoader-CMHxbQSr.js";import{ah as J,ad as re,ai as ct,M as N,a3 as ht,aj as dt,ak as ft,al as xe,am as pt,an as mt,a1 as vt,a2 as ut,ao as gt,ap as yt,b as wt,c as xt,m as Me}from"./animationPlayback-0s_KPZbi.js";import{M as Mt}from"./modelSizing-C-ioss45.js";import{a6 as me,t as bt,ag as qe,n as O,V as R,K as Ke,y as St,a$ as be,b0 as At,b1 as Pt,b2 as Ct,z as ve,i as oe,o as G,X as kt,aQ as Tt,H as ne,a as $e,F as B,ab as Et,x as Se,a7 as _t,ah as Lt,a2 as Ae,k as Rt,A as We,f as Pe,g as Ce,C as It,S as Xe,Q as Ft,ak as Ut,ai as ke,E as zt,e as Te,m as Bt,d as Ee,aM as _e,L as Ot,q as Ht,b3 as Le,$ as Re,aN as Nt,aq as Dt,af as ee,a5 as Gt,r as Vt}from"./three.core-CqaPNSGI.js";import{T as qt}from"./TerrainDepthMask-VWgv_vKW.js";import{M as Kt}from"./DungeonTerrainRenderer-DGoDO0zX.js";import"./BufferGeometryUtils-DvGA7ztn.js";import"./index-2qUeogk9.js";import"./presentation-CEufA7v5.js";import"./pickupPolicy-tfzoZslX.js";import"./items-BUW6E3Ii.js";import"./dungeonStones-CupM6OJR.js";import"./approachLessons-DDFkz0XW.js";import"./phaseECatalog-DmnN_TvZ.js";import"./index-Bxl_t1cd.js";import"./visibility-BKe2NFyv.js";import"./stone-VnLtd3Dq.js";import"./monsterLootV2-ETvD73R0.js";import"./chestPool-DeeBLCoz.js";import"./chronoStriker-CJC6UW47.js";import"./audio-DG74c463.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-mMg83MOY.js";const $t=Math.PI*1.5,Wt="YXZ";function Xt(i,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(i),offsetZ:t*Math.cos(i)}}const E=`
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
`,le=E+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,Yt=E+`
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
`,jt=E+`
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
`,Zt=E+`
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
`,Ie=E+`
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
`,Fe=E+`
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
`,Qt=E+`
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
`,Jt=E+`
  uniform vec3 uDark, uLight; uniform float uStrength;
  varying vec2 vUv; varying float vLife, vSeed;
  void main() {
    vec2 p = vUv - .5; float r = length(p) * 2.;
    float body = fbm(vec3(p * 4.4 + vSeed, vLife * 1.3 + vSeed)), shade = body - fbm(vec3((p + vec2(-.05, .07)) * 4.4 + vSeed, vLife * 1.3 + vSeed));
    float density = smoothstep(1., .15, r + (body - .5) * .9) * smoothstep(.2 + vLife * .22, .74, body + .16);
    float life = smoothstep(0., .16, vLife) * (1. - smoothstep(.5, 1., vLife));
    gl_FragColor = vec4(mix(uDark, uLight, clamp(body * .9 + shade * 4. - .1, 0., 1.)), density * life * uStrength);
  }
`,Ue=E+`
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
`,ze=E+`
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
`,eo=E+`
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
`,to=E+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,oo=E+`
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
`,so=E+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,ao=E+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,io=E+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,ro=E+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,no=E+`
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
`,lo={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function co(i,e){const t=Math.max(0,Math.min(1,e));return i==="parry"||i==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const te=-3;function Ye(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function ho(){const i=Ye(71),e=[],t=[],a=[],o=[],s=[],r=(n,h,p,d,m,u)=>{const S=new _t(d*.72,d,p*.74,6,3).translate(0,p*.37,0),C=new Lt(d*.72,p*.26,6,1).translate(0,p*.87,0),b=Math.atan2(h,n),A=i(),T=new Ae().makeRotationAxis(new R(Math.sin(b),0,-Math.cos(b)),m).multiply(new Ae().makeRotationY(i()*Math.PI));for(const P of[S,C]){const y=P.toNonIndexed().applyMatrix4(T),c=y.getAttribute("position");y.computeVertexNormals();const f=y.getAttribute("normal");for(let v=0;v<c.count;v+=3){const w=[0,0,0];for(let x=v;x<v+3;x++)w[0]+=c.getX(x)/3,w[1]+=c.getY(x)/3,w[2]+=c.getZ(x)/3;const k=i();for(let x=v;x<v+3;x++)e.push(c.getX(x),c.getY(x),c.getZ(x)),t.push(f.getX(x),f.getY(x),f.getZ(x)),a.push(n,0,h),o.push(w[0],w[1],w[2]),s.push(u,A,k)}y.dispose(),P.dispose()}};for(let n=0;n<9;n++){const h=n/9*Math.PI*2+i()*.35,p=Math.sin(h)>.35;r(Math.cos(h)*.36,Math.sin(h)*.34,(p?.34:.8)+i()*.22,.075+i()*.05,.12+i()*.2,i()*.07)}for(let n=0;n<12;n++){const h=i()*Math.PI*2,p=.44+i()*.14;r(Math.cos(h)*p,Math.sin(h)*p,.12+i()*.17,.03+i()*.03,.35+i()*.4,.05+i()*.1)}const l=new $e;return l.setAttribute("position",new B(e,3)),l.setAttribute("normal",new B(t,3)),l.setAttribute("aBase",new B(a,3)),l.setAttribute("aCentre",new B(o,3)),l.setAttribute("aInfo",new B(s,3)),l}function K(i,e,t){const a=new Et,o=Ye(t);a.index=i.index;for(const s of["position","normal","uv"])i.getAttribute(s)&&a.setAttribute(s,i.getAttribute(s));return a.setAttribute("aSeed",new Se(Float32Array.from({length:e*4},o),4)),a.setAttribute("aIndex",new Se(Float32Array.from({length:e},(s,r)=>r/e),1)),a.instanceCount=e,a}function fo(){const e=[],t=[],a=[];for(let s=0;s<=48;s++){const r=s/48,l=(r-.5)*Math.PI*1.15,n=Math.sin(r*Math.PI),h=.94,p=h-.03-.3*Math.pow(n,.8);for(const[d,m]of[[p,0],[h,1]])e.push(Math.sin(l)*d,0,Math.cos(l)*d),t.push(r,m);if(s<48){const d=s*2;a.push(d,d+1,d+2,d+1,d+3,d+2)}}const o=new $e;return o.setAttribute("position",new B(e,3)),o.setAttribute("uv",new B(t,2)),o.setIndex(a),o}class po{constructor(e){g(this,"active",new Map);g(this,"idle",[]);g(this,"shown",new Set);g(this,"shapes",[]);g(this,"geometry");this.scene=e;const t=new me(1,1),a=new bt(1,3),o=new qe(.052,.019,8,18);o.scale(1.45,1,1),this.shapes.push(t,a,o),this.geometry={ice:ho(),ground:new me(2,2).rotateX(-Math.PI/2),quad:t,smoke:K(t,16,5),sparks:K(t,90,11),snow:K(t,46,23),bubbles:K(a,22,31),chain:K(o,44,41),slash:fo()}}build(e){const t={uT:{value:0},uToward:{value:new R(0,0,1)},uCalm:{value:0}},a=new O,o=[],s=(h,p,d,m,{own:u={},glow:S=!1,side:C=ve,depthWrite:b=!1,defines:A={}}={})=>{const T=new St({vertexShader:p,fragmentShader:d,uniforms:{...t,...u},defines:A,transparent:!0,depthWrite:b,side:C,...S?{blending:Ct,blendSrc:Pt,blendDst:be,blendSrcAlpha:At,blendDstAlpha:be}:{}}),P=new oe(h,T);return P.frustumCulled=!1,P.userData.order=m,a.add(P),o.push(T),P},r=h=>({value:new G().setHex(h,kt)}),l=(h,p,d,m,u)=>s(this.geometry.smoke,Qt,Jt,u,{own:{uDark:r(h),uLight:r(p),uStrength:{value:m}},defines:{SMOKE_SHAPE:String(d)}}),n=(h,p,d,m)=>s(this.geometry.sparks,Ue,ze,m,{own:{uHot:r(h),uCool:r(p)},glow:!0,defines:{SPARK_SHAPE:String(d)}});return e==="freeze"?(s(this.geometry.ground,le,Yt,te),s(this.geometry.ice,Ie,Fe,1,{side:Tt}),s(this.geometry.ice,Ie,Fe,2,{side:ne}),l(9417932,15267583,0,.3,3),s(this.geometry.snow,Ue,ze,4,{own:{uHot:r(16777215),uCool:r(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(s(this.geometry.ground,le,jt,te),l(1385487,6130220,1,.62,2),s(this.geometry.bubbles,eo,to,3,{side:ne})):e==="silence"?(s(this.geometry.ground,le,Zt,te,{glow:!0}),l(722707,3810656,2,.55,1),s(this.geometry.chain,oo,so,2,{side:ne,depthWrite:!0}),n(14928127,6958041,3,3)):e==="parry"?(l(4931640,10522492,3,.3,1),s(this.geometry.quad,ao,io,2,{own:{uHot:r(16774106),uCool:r(16751164)},glow:!0}),n(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),s(this.geometry.slash,ro,no,2,{glow:!0}),n(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:o}}update(e,t){var l,n,h,p;let a=this.active.get(e.key);if(!a){const d=this.idle.findIndex(m=>m.cue===e.cue);a=d>=0?this.idle.splice(d,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:o,uniforms:s}=a;o.parent||this.scene.add(o),o.position.set(t.x,0,t.z),o.scale.setScalar(e.size);for(const d of o.children){const m=d.userData.order;d.renderOrder=t.renderOrder+m*.001,m===te&&d.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((n=e.ground)==null?void 0:n.y)??e.y)-e.y)*t.rowDepth/e.size)}s.uT.value=Math.max(0,Math.min(1,e.progress)),s.uCalm.value=e.reducedMotion?1:0;const r=s.uToward.value;r.set(((h=e.toward)==null?void 0:h.x)??0,0,(((p=e.toward)==null?void 0:p.y)??1)*t.rowDepth),r.lengthSq()<1e-6&&r.set(0,0,1),r.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const o of a.materials)o.dispose();this.shown.clear()}warm(e,t){const o=["silence","freeze","poison","parry","counter"].map(r=>this.build(r)),s=new Ke;for(const{group:r}of o)s.add(r);e.compile(s,t);for(const r of o)r.group.removeFromParent(),this.idle.push(r)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const ce=7,Be="#b46bff",mo=.7,vo=.4,uo=.35;function he(i,e){const t=document.createElement("canvas");t.width=i,t.height=i;const a=t.getContext("2d");a&&e(a,i);const o=new It(t);return o.colorSpace=Xe,o}function go(i,e){const t=e/2,a=e*.36;i.clearRect(0,0,e,e),i.translate(t,t),i.shadowColor=Be,i.shadowBlur=e*.04,i.strokeStyle=Be,i.lineWidth=e*.03,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ecd6ff",i.lineWidth=e*.012,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke();const o=a-e*.07,s=a+e*.12,r=e*.04,l=a+e*.01;for(let n=0;n<4;n++)i.save(),i.rotate(n*Math.PI/2),i.beginPath(),i.moveTo(0,-s),i.lineTo(r,-l),i.lineTo(0,-o),i.lineTo(-r,-l),i.closePath(),i.fillStyle="#a45cff",i.fill(),i.lineWidth=e*.01,i.strokeStyle="#f2e2ff",i.stroke(),i.restore()}function yo(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e*.5,e*.04),i.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),i.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),i.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),i.fill()}function wo(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}const de={transparent:!0,depthWrite:!1,blending:We,toneMapped:!1};class xo{constructor(e){g(this,"fx",new Map);g(this,"textures");g(this,"markerGeometry",new me(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:he(256,go),wisp:he(128,yo),glow:he(128,wo)}),this.textures}create(e){const t=this.ensureTextures(),a=new O,o=new oe(this.markerGeometry,new Rt({map:t.marker,...de}));o.position.y=.02;const s=new Pe(new Ce({map:t.glow,...de})),r=Array.from({length:ce},()=>new Pe(new Ce({map:t.wisp,...de})));a.add(o,s,...r),this.scene.add(a);let l=0;for(let h=0;h<e.length;h++)l=l*31+e.charCodeAt(h)>>>0;const n={group:a,marker:o,glow:s,wisps:r,phase:l%1e3/1e3};return this.fx.set(e,n),n}update(e,t){const a=this.fx.get(e)??this.create(e),{x:o,z:s,renderOrder:r,width:l,alpha:n,now:h}=t,p=Math.max(t.height,l*.95,.7),d=h/1e3+a.phase*10;a.group.visible=n>0,a.group.position.set(o,0,s);const m=Math.max(1.15,l*1.5),u=.8+.2*Math.sin(d*2.4);a.marker.scale.setScalar(m),a.marker.rotation.y=d*.5,a.marker.renderOrder=r-.6,a.marker.material.opacity=n*u*mo,a.glow.position.set(0,p*.5,0),a.glow.scale.setScalar(Math.max(l,p)*1.7*(.95+.05*Math.sin(d*3))),a.glow.renderOrder=r-.5,a.glow.material.opacity=n*vo*(.6+.25*Math.sin(d*1.7)),a.wisps.forEach((S,C)=>{const b=.55+C%3*.12,A=(d*b+C/ce)%1,T=C/ce*Math.PI*2+d*.6,P=l*.36*(1-A*.35),y=Math.sin(Math.PI*A);S.position.set(Math.cos(T)*P,p*(.05+.95*A),Math.sin(T)*P*.5);const c=p*(.55+.4*y);S.scale.set(c*.85,c,1),S.material.rotation=Math.sin(d*3+C*1.7)*.18,S.material.opacity=n*uo*Math.min(1,y*1.15),S.renderOrder=r+(Math.sin(T)>0?.5:-.4)})}prune(e,t){var a;for(const[o,s]of this.fx)if(!e.has(o)){if((a=t==null?void 0:t.get(o))!=null&&a.elite){s.group.visible=!1;continue}this.scene.remove(s.group),s.group.traverse(r=>{const l=r.material;l==null||l.dispose()}),this.fx.delete(o)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const W=.15,X=.65,D=new R(.299,.587,.114),Mo=`ash-${W}-${X}`;function bo(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,o)=>{e==null||e.call(i,a,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${D.x}, ${D.y}, ${D.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${W.toFixed(3)}) * ${X.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${Mo}`,i.needsUpdate=!0}function So(i){const e=i.r*D.x+i.g*D.y+i.b*D.z;return i.clone().set((e+(i.r-e)*W)*X,(e+(i.g-e)*W)*X,(e+(i.b-e)*W)*X)}const Ao=new Set([5,33,41,50,71,80,88,99,141,199]),fe=new G(11050200),je=.5,Ze=5,Qe=.02,Po=`dark-rim-${je}-${Ze}-${Qe}`;function Co(i){return Ao.has(i)}function ko(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,o)=>{e==null||e.call(i,a,o),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
	{
		float darkRim = pow(1.0 - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), ${Ze.toFixed(2)});
		outgoingLight += vec3(${fe.r.toFixed(3)}, ${fe.g.toFixed(3)}, ${fe.b.toFixed(3)}) * darkRim * ${je.toFixed(3)} * (1.0 - saturate(dot(outgoingLight, vec3(0.333)) * 2.5));
		outgoingLight += vec3(${Qe.toFixed(3)});
	}
#include <opaque_fragment>`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${Po}`,i.needsUpdate=!0}const To=.12;function Oe(i){const e=i.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function Eo(i,e){return i===void 0?0:Math.max(0,Math.min(To,(e-i)/1e3))}function _o(i){return Ve(i)}function He(i){i.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function Lo(i,e){const t=Me("attack",i.durationMs),a=Math.min(1,Me("attack",i.followUpAt)/Math.max(1,t)),o={...i,followUp:void 0,followUpAt:void 0,durationMs:i.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:o}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:o}}const Ro=new Dt(new R(0,1,0),0),Io=[Ro],Fo=new G("#4ddcff"),Uo=new G("#ff3434"),Ne=new G("#fff2d8"),zo=new G("#8a1038"),pe=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let De,Ge;function Bo(i,e,t){const a=pe[Math.max(0,Math.min(pe.length-1,Math.floor(t)))];if(a===pe[0])return;const o=new O;o.name="chest-tier-ornaments",o.scale.setScalar(1/i.scale.x);const s=(l,n=1,h=!1)=>{const p=new Vt({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:n<1,opacity:n});return h&&(p.blending=We),e.push({material:p,opacity:n,transparent:n<1,depthWrite:!h}),p};if(a.gem!==void 0){De??(De=new Gt(.045));const l=new oe(De,s(a.gem));l.position.set(0,.27,.2),o.add(l)}let r;if(a.halo){Ge??(Ge=new qe(.4,.012,6,40)),r=new O;const l=new oe(Ge,s(16769658,.7,!0));l.rotation.x=Math.PI/2,r.add(l),r.position.y=.03,o.add(r)}return i.add(o),r}const Je=Mt,U=Math.sin(Je),Oo=Math.cos(Je),$=wt/xt,Ho=new Set;class us{constructor(){g(this,"canvas",document.createElement("canvas"));g(this,"renderer");g(this,"scene",new Ke);g(this,"camera",new Ft(-.5,.5,.5,-.5,.01,100));g(this,"wallDepthMask",new qt(this.scene));g(this,"eliteEffects",new xo(this.scene));g(this,"cueEffects",new po(this.scene));g(this,"cuesWarmed",!1);g(this,"warmedVariants",new Set);g(this,"activeUids",new Set);g(this,"eliteUids",new Set);g(this,"activeChestUids",new Set);g(this,"actors",new Map);g(this,"chestActors",new Map);g(this,"models",new Map);g(this,"pendingModels",new Map);g(this,"floorKey");g(this,"floorTypes");g(this,"chestModel");g(this,"scavengerModel");g(this,"scavengerIdleClip");g(this,"scavengerLoading");g(this,"hookahModel");g(this,"hookahIdleClip");g(this,"hookahLoading");g(this,"hemisphereLight",new Ut(14741503,5593419,2.1));g(this,"keyLight",new ke(16773334,2.7));g(this,"fillLight",new ke(7457262,1.2));g(this,"pointLights",Array.from({length:Kt},()=>new zt(16777215,0)));g(this,"borrowedLamp");g(this,"pointPositions",[]);g(this,"disposed",!1);g(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new ot({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Xe,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,o]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((o==null?void 0:o.color)??16777215),a.intensity=(o==null?void 0:o.intensity)??0,o&&a.position.set(o.direction.x,o.direction.y,o.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,o)=>{const s=t.points[o];a.intensity=(s==null?void 0:s.intensity)??0,s&&(a.color.set(s.color),a.distance=s.distance,a.decay=s.decay,this.pointPositions[o]=s.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),o=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,o]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const o=new Map(a.map(s=>[s.uid,s.type]));for(const[s,r]of this.actors)o.get(s)!==r.type&&(this.releaseMonster(r),this.actors.delete(s));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[s,r]of this.models)this.floorTypes.has(s)||(this.releaseModel(r.root),this.models.delete(s),this.warmedVariants.delete(s*2),this.warmedVariants.delete(s*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const o=a;if(o.isMesh){o.geometry.dispose();for(const s of Array.isArray(o.material)?o.material:[o.material])for(const r of Object.values(s))r instanceof Te&&t.add(r)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),He(a.root),this.scene.remove(a.root);for(const o of a.materials)o.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var s;if((s=this.floorTypes)==null||s.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=ie(e);if(!a)return Promise.resolve();const o=lt(a).then(r=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=r.scene;l.traverse(n=>{const h=n;if(!h.isMesh)return;h.frustumCulled=!1,h.castShadow=!1,h.receiveShadow=!1;const p=Array.isArray(h.material)?h.material:[h.material];for(const d of p){const m=d.map;m&&this.configureTexture(m)}}),this.models.set(a.gameMonsterId,{root:l,clips:r.animations,animationConfig:r.animationConfig,sizing:r.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,o),o}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Oe(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Oe(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const o=await new st().setMeshoptDecoder(at).loadAsync(it(e)),s=new Bt().setFromObject(o.scene);if(s.isEmpty())throw new Error(`${e} contains no visible geometry`);const r=s.getSize(new R),l=Math.min(t/Math.max(r.x,r.z),a/r.y),n=s.getCenter(new R),h=new O;h.scale.setScalar(l);const p=new O;return p.name="prop-contents",p.position.set(-n.x,-s.min.y,-n.z),p.add(o.scene),h.add(p),h.traverse(d=>{const m=d;if(!m.isMesh)return;m.frustumCulled=!1,m.castShadow=!1,m.receiveShadow=!1;const u=m;u.isSkinnedMesh&&!u.boundingSphere&&(u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),u.boundingSphere=u.geometry.boundingSphere.clone());const S=Array.isArray(m.material)?m.material:[m.material];for(const C of S){const b=C.map;b&&this.configureTexture(b)}}),{root:h,clips:o.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0){const o=this.chestActors.get(e),s=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!s)return o;const r=t==="chest"?s.clone(!0):_o(s),l=[];r.traverse(m=>{const u=m;if(!u.isMesh)return;const C=(Array.isArray(u.material)?u.material:[u.material]).map(b=>{const A=b.clone();A.side=ve;const T="color"in A?A.color.clone():void 0;return l.push({material:A,opacity:A.opacity,transparent:A.transparent,depthWrite:A.depthWrite,color:T}),A});u.material=Array.isArray(u.material)?C:C[0]});let n;const h=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&h){n=new Ee(r);const m=n.clipAction(h);m.setLoop(_e,1/0),m.play(),m.time=No(e)*h.duration}const p=t==="chest"?Bo(r,l,a):void 0,d={model:t,root:r,materials:l,mixer:n,spin:p,bob:t!=="chest"&&!n?r.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,d),this.scene.add(r),d}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const o of e){const s=rt(o),r=o.type*2+Number(s);if(this.warmedVariants.has(r))continue;const l=this.actors.get(o.uid);if((l==null?void 0:l.type)===o.type&&l.ash===s){this.warmedVariants.add(r);continue}const n=this.ensureActor(o.uid,o.type,s);n&&(t.push(n),this.warmedVariants.add(r))}if(!t.length)return;const a=[];for(const o of this.actors.values())t.includes(o)||!o.root.visible||(o.root.visible=!1,a.push(o.root));for(const o of t){o.root.visible=!0;for(const{material:s}of o.materials)for(const r of Object.values(s))r instanceof Te&&this.renderer.initTexture(r)}this.renderer.compile(this.scene,this.camera);for(const o of t)o.root.visible=!1,o.root.removeFromParent();for(const o of a)o.visible=!0}configureTexture(e){e.magFilter=Ot,e.minFilter=Ht,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const o=this.actors.get(e);if(o&&o.type===t&&o.ash===a)return o;const s=this.models.get(t),r=ie(t);if(!s){r&&this.loadMonster(t).catch(()=>{});return}if(!r)return;const l=new O,n=Ve(s.root),h=J(n,"upper_arm.L"),p=J(n,"upper_arm.R"),d=J(n,"forearm.L"),m=J(n,"forearm.R"),u=[];n.traverse(C=>{const b=C;if(!b.isMesh)return;const T=(Array.isArray(b.material)?b.material:[b.material]).map(y=>{var H,Y;const c=y.clone();c.side=ve;const f=c,v=f.vertexColors&&!f.map,w=!f.vertexColors&&((H=f.map)==null?void 0:H.userData.mimeType)==="image/jpeg",k=!c.transparent&&c.opacity===1&&!c.alphaTest&&c.blending===Le&&!f.alphaMap&&(v||w);k&&(c.forceSinglePass=!0,c.blending=Re),a&&bo(c),Co(t)&&ko(c);let x="color"in c?f.color.clone():void 0;return a&&x&&!f.map&&(x=So(x)),u.push({material:c,opacity:c.opacity,transparent:c.transparent,singlePassFade:k,depthWrite:c.depthWrite,color:x,emissive:f.vertexColors?(Y=f.emissive)==null?void 0:Y.clone():void 0}),c});b.material=Array.isArray(b.material)?T:T[0],b.frustumCulled=!1;const P=b;P.isSkinnedMesh&&!P.boundingSphere&&(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),P.boundingSphere=P.geometry.boundingSphere.clone())}),l.add(n);const S={type:t,ash:a,root:l,mixer:s.clips.length?new Ee(l):void 0,actions:new Map,materials:u,activeClip:"",lastFrameAt:0,summonArms:h&&p?{left:h,right:p,leftBase:h.quaternion.clone(),rightBase:p.quaternion.clone()}:void 0,summonElbows:d&&m?{left:d,right:m,leftBase:d.quaternion.clone(),rightBase:m.quaternion.clone()}:void 0};return o&&this.releaseMonster(o),this.actors.set(e,S),this.scene.add(l),S}actionFor(e,t,a,o,s){var C,b,A,T,P;if(e.activeClip===a&&e.activeAction)return e.activeAction;const r=o==null?void 0:o.attackVariant;if(t==="summon"&&!(s&&((b=(C=this.models.get(e.type))==null?void 0:C.animationConfig.special)!=null&&b[s]))){e.activeClip!==a&&((A=e.mixer)==null||A.stopAllAction(),(T=e.mixer)==null||T.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,n=this.models.get(e.type),h=s?(P=n==null?void 0:n.animationConfig.special)==null?void 0:P[s]:void 0,p=h?re((n==null?void 0:n.clips)??[],l,h,!0):void 0;if(h&&p&&e.mixer)return this.startAction(e,`special:${s}`,p,h,a);let m=t==="ability"?(o==null?void 0:o.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(o==null?void 0:o.hitVariant)==="ability"?"hit_ability":t==="attack"&&r==="ability"?"attack_ability":t==="attack"&&r==="far"?"attack_far":t==="attack"&&r==="close"?"attack_close":l,u=(n==null?void 0:n.animationConfig[m])??(n==null?void 0:n.animationConfig[l]);if(!u)return;let S=re((n==null?void 0:n.clips)??[],l,u);if(!S&&m!==l&&(m=l,u=n==null?void 0:n.animationConfig[l],u&&(S=re((n==null?void 0:n.clips)??[],l,u))),!(!S||!e.mixer||!u))return this.startAction(e,m,S,u,a)}startAction(e,t,a,o,s){if(!e.mixer)return;let r=e.actions.get(t);return r||(r=e.mixer.clipAction(a),e.actions.set(t,r)),e.activeClip!==s&&(r.reset(),r.enabled=!0,r.setLoop(o.loop?_e:Nt,o.loop?1/0:1),r.clampWhenFinished=!o.loop,r.timeScale=o.playback_speed??1,ct(r,e.activeAction),e.activeAction=r,e.activeClip=s),r}applyMaterialState(e,t,a,o,s,r){var h;const l=t===1&&!a&&!o&&!s&&!r;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const n=r&&r.depth>.001?Io:null;for(const p of e.materials){const{material:d}=p;(((h=d.clippingPlanes)==null?void 0:h.length)??0)!==((n==null?void 0:n.length)??0)&&(d.clippingPlanes=n,d.needsUpdate=!0),d.opacity=p.opacity*t,d.transparent=p.transparent||t<.999,p.singlePassFade&&(d.blending=d.transparent?Le:Re),d.depthWrite=t>=.999&&p.depthWrite;const{color:m,emissive:u}=d;p.emissive&&(u.copy(p.emissive),s>0&&u.lerp(Ne,Math.min(.18,s*s*.18))),p.color&&m&&(m.copy(p.color),a?m.lerp(Fo,.55):o&&m.lerp(Uo,.62),r&&r.tint>0&&m.lerp(zo,Math.min(.8,r.tint*.8)),s>0&&m.lerp(Ne,Math.min(.55,s*.5)))}}renderFrame(e,t,a,o,s,r,l,n=[],h,p=[],d=Ho){if(!this.ready)return;(this.canvas.width!==a||this.canvas.height!==o)&&this.renderer.setSize(a,o,!1);const m=t.width,u=t.height*N,S=m/2,C=u/(2*U),b=24;this.camera.left=-m/2,this.camera.right=m/2,this.camera.top=u/2,this.camera.bottom=-u/2,this.camera.position.set(S,U*b,C+Oo*b),this.camera.lookAt(S,0,C),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-$/U);const{activeUids:A,eliteUids:T,activeChestUids:P}=this;A.clear(),T.clear(),P.clear();for(const y of e){const{monster:c,animation:f}=y,v=this.ensureActor(c.uid,c.type,!!y.ash);if(!v)continue;v.root.parent||this.scene.add(v.root),A.add(c.uid);const w=y.placement??(f?ht(f,s,r):void 0),k=(w==null?void 0:w.kind)??"idle",x=k==="attack"&&(f!=null&&f.followUp)?Lo(f,(w==null?void 0:w.progress)??0):void 0,H=k==="idle"?nt(c):x!=null&&x.inFollowUp?f==null?void 0:f.followUp:f==null?void 0:f.clip,Y=k==="idle"?`idle:${H??""}`:`${k}:${(f==null?void 0:f.attackVariant)??(f==null?void 0:f.hitVariant)??(f==null?void 0:f.abilityClip)??""}:${H??""}:${(f==null?void 0:f.startedAt)??0}`,j=k==="move"&&f?{x:f.to.x-f.from.x,y:f.to.y-f.from.y}:void 0,ue=k==="move"&&!(f!=null&&f.keepFacing)&&j&&(j.x||j.y)?j:(f==null?void 0:f.monster.facing)??c.facing,_=ie(c.type),z=this.models.get(c.type),se=c.type===11,ge=Math.atan2(ue.x,ue.y)+dt(c.type),I=se&&z?Xt(ge,z.sizing):void 0,ye=(I==null?void 0:I.lift)??0,V=(w==null?void 0:w.progress)??s/1e3%1,Z=Math.max(0,Math.min(1,y.visibilityAlpha*((w==null?void 0:w.alpha)??1))),q=c.size??1,we=c.x+((w==null?void 0:w.offsetX)??0)-t.x+q/2,Q=(c.y+((w==null?void 0:w.offsetY)??0)-t.y+q/2)*N+$;if(v.root.visible=Z>0,v.root.position.set(we+((I==null?void 0:I.offsetX)??0),ye,Q/U+((I==null?void 0:I.offsetZ)??0)),v.root.renderOrder=Q,v.root.rotation.order=se?Wt:"XYZ",v.root.rotation.set(se?$t:0,ge,0),c.type===119&&k==="move"){const M=1+.12*Math.sin(2*Math.PI*V),F=1/Math.sqrt(M);v.root.scale.set(F,M,F)}else v.root.scale.setScalar(1);q>1&&v.root.scale.multiplyScalar(q);const ae=this.actionFor(v,k,Y,f,H),L=v.root.children[0];if(L==null||L.rotation.set(0,0,0),k==="summon"&&w&&v.summonArms&&!ae){const M=ft(w.progress);v.summonArms.left.quaternion.copy(v.summonArms.leftBase).multiply(new ee().setFromAxisAngle(new R(0,0,1),M.left)),v.summonArms.right.quaternion.copy(v.summonArms.rightBase).multiply(new ee().setFromAxisAngle(new R(0,0,1),M.right)),v.summonElbows&&(v.summonElbows.left.quaternion.copy(v.summonElbows.leftBase).multiply(new ee().setFromAxisAngle(new R(0,0,1),-M.elbowBend)),v.summonElbows.right.quaternion.copy(v.summonElbows.rightBase).multiply(new ee().setFromAxisAngle(new R(0,0,1),M.elbowBend)))}if(ae&&v.mixer){const M=v.lastFrameAt?Math.max(0,Math.min(.12,(s-v.lastFrameAt)/1e3)):.05,F=x?x.inFollowUp?x.progress:xe(x.attack,k,x.progress):xe(f,k,V);pt(v.mixer,ae,k,F,M)}else{const M=mt((_==null?void 0:_.rig_archetype)??"humanoid",k,V,s);v.root.scale.x*=M.scaleX,v.root.scale.y*=M.scaleY,v.root.scale.z*=M.scaleZ,v.root.position.y=ye+M.lift;const F=(_==null?void 0:_.model.forward_axis)==="-Z"?-1:1;L==null||L.rotation.set(M.pitch*F,0,M.roll*F)}if(k==="attack"&&(f==null?void 0:f.attackVariant)==="somersault"&&L){const M=gt(V);v.root.position.y+=M.lift,L.rotation.x+=M.pitch*((_==null?void 0:_.model.forward_axis)==="-Z"?-1:1)}if(f&&vt(f)&&L){const M=yt(V);v.root.position.y+=M.lift,v.root.scale.y*=M.scaleY,v.root.scale.z*=M.scaleZ,L.rotation.x+=M.pitch*((_==null?void 0:_.model.forward_axis)==="-Z"?-1:1)}if(y.rise){const M=z==null?void 0:z.sizing,F=M?Math.max(.5,M.sourceSize.y*M.scale):1;v.root.position.y-=y.rise.depth*F*1.05,v.root.position.x+=y.rise.shiverX}if(this.applyMaterialState(v,Z,!!c.frozen,(c.burn??0)>0,(w==null?void 0:w.flash)??0,y.rise),y.elite&&Z>0){T.add(c.uid);const M=z==null?void 0:z.sizing;this.eliteEffects.update(c.uid,{x:we,z:Q/U,renderOrder:Q,height:M?Math.max(.5,M.sourceSize.y*M.scale):1,width:ut(c.type).tiles*q,alpha:Z,now:s})}v.lastFrameAt=s}for(const y of n){const c=this.ensureChestActor(y.uid,y.model??"chest",y.quality??0);if(!c)continue;P.add(y.uid);const f=Math.max(0,Math.min(1,y.visibilityAlpha)),v=y.x-t.x+.5,w=(y.y-t.y+.5)*N+$;c.root.position.set(v,0,w/U);const k=y.lookAt?Math.atan2(y.lookAt.x-y.x,y.lookAt.y-y.y):0;c.root.rotation.set(0,k,0),c.mixer?(c.mixer.update(Eo(c.lastFrameAt,s)),c.lastFrameAt=s):c.bob&&(c.bobBase??(c.bobBase=c.bob.position.y),c.bob.position.y=c.bobBase+Math.sin(s/900+y.x*1.7)*.012/c.root.scale.y),c.spin&&(c.spin.rotation.y=s/1800),c.root.renderOrder=w,c.root.visible=f>0;for(const x of c.materials)x.material.opacity=x.opacity*f,x.material.transparent=x.transparent||f<.999,x.material.depthWrite=f>.999&&x.depthWrite}this.pointPositions.forEach((y,c)=>{this.pointLights[c].position.set(y.x-t.x,y.y,((y.z-t.y)*N+$)/U)}),this.placeCues(p,t,d),this.finishPass(h),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera))}placeCues(e,t,a){var r,l;const o=this.pointLights[this.pointLights.length-1];let s=0;for(const n of e){const h=n.x-t.x+.5,p=(n.y-t.y+.5)*N+$,d=p/U;this.cueEffects.update(n,{x:h,z:d,renderOrder:p,rowDepth:N/U});const m=lo[n.cue],u=m.intensity*co(n.cue,n.progress)*(n.light??1)*(n.reducedMotion?.4:1);u<=s||(s=u,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(m.color),o.intensity=u,o.distance=3.2,o.decay=1.6,o.position.set(h+(((r=n.toward)==null?void 0:r.x)??0)*.45,m.height*n.size,d+(((l=n.toward)==null?void 0:l.y)??0)*.45+.35))}!s&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:o}=this;this.eliteEffects.prune(a,e);for(const[r,l]of this.actors)t.has(r)||(l.root.visible=!1,l.root.removeFromParent());const s=e??t;if(this.actors.size>s.size+12){const r=[...this.actors].filter(([l])=>!s.has(l));r.sort((l,n)=>l[1].lastFrameAt-n[1].lastFrameAt);for(let l=0;l<r.length-12;l++){const[n,h]=r[l];this.releaseMonster(h),this.actors.delete(n)}}for(const[r,l]of this.chestActors)l.root.visible=o.has(r)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),He(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose();for(const o of this.actors.values())this.releaseMonster(o);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const o of this.models.values())this.releaseModel(o.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(o=>{const s=o;if(!s.isMesh)return;s.geometry.dispose(),(Array.isArray(s.material)?s.material:[s.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(o=>{const s=o;if(!s.isMesh)return;s.geometry.dispose(),(Array.isArray(s.material)?s.material:[s.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(o=>{const s=o;if(!s.isMesh)return;s.geometry.dispose(),(Array.isArray(s.material)?s.material:[s.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function No(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}export{us as Monster3DRenderer};

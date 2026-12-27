var At=Object.defineProperty;var Pt=(n,e,t)=>e in n?At(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var b=(n,e,t)=>Pt(n,typeof e!="symbol"?e+"":e,t);import{W as kt}from"./three.module-DVUnaAnz.js";import{c as ct,G as Ct}from"./GLTFLoader-CTDw4dbc.js";import{MeshoptDecoder as Tt}from"./meshopt_decoder.module-BvwdjiD3.js";import{m as Se,p as Et}from"./assets-C7gEpOOq.js";import{af as zt,ag as _t}from"./index-CH4CQEc1.js";import{l as It}from"./modelLoader-DmLRKTRN.js";import{al as me,ai as Ae,am as Rt,M as K,a9 as Lt,an as Ft,ao as Ut,ap as Ge,aq as Ht,ar as Nt,a6 as Bt,a7 as Ot,as as Gt,at as Dt,b as Vt,c as Wt,n as De}from"./animationPlayback-B-uw1ZYZ.js";import{M as Xt}from"./modelSizing-CflOeNCC.js";import{a6 as ge,t as ht,ag as Ne,ah as xe,n as j,b3 as dt,V as C,K as ft,y as pt,aX as Ve,b4 as qt,b5 as Zt,aY as Kt,z as ye,i as de,o as $,X as Yt,aQ as jt,H as Q,b0 as $t,a3 as Qt,a1 as Jt,ab as mt,x as we,a as ae,F as L,B as vt,a7 as le,a2 as W,af as O,I as J,k as Ue,b6 as eo,a5 as ut,v as We,r as gt,A as yt,f as Xe,g as qe,C as to,S as wt,Q as oo,ak as so,ai as Ze,E as ao,e as Ke,m as He,d as Ye,aM as je,L as io,q as ro,b7 as $e,$ as Qe,aN as no,aq as lo,b as co,b8 as ho,M as Pe,b9 as xt,a_ as ke,a$ as fo}from"./three.core-DGObUI7H.js";import{T as po}from"./TerrainDepthMask-qkCRjEQH.js";import{M as mo}from"./DungeonTerrainRenderer-Dhd08nvp.js";import"./BufferGeometryUtils-I1Fr4b0a.js";import"./index-CC7iLg7G.js";import"./presentation-Sg98-jdV.js";import"./items-BTDJuNPk.js";import"./dungeonStones-CCt89z8F.js";import"./pickupPolicy-CtFp-J_o.js";import"./approachLessons-BvhHBXSM.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-CO_nUe3A.js";import"./stone-FxBlsJRc.js";import"./audio-Bzium_J8.js";import"./index-rIBXWy5y.js";import"./monsterLootV2-DT0UsNpI.js";import"./chestPool-fc5C-D-p.js";import"./chronoStriker-MB5tMh3i.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-BOcEbFyc.js";import"./actorGrass-1WUA_KMG.js";const vo={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,0,0,0,0,0],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,0,0,0,0,0,0,0,0],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},uo=vo;function go(n,e){const t=uo[n];if(!t)return 0;const a=Math.max(0,Math.min(1,e))*(t.length-1),s=Math.min(t.length-2,Math.floor(a));return t[s]+(t[s+1]-t[s])*(a-s)}const yo=Math.PI*1.5,wo="YXZ";function xo(n,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(n),offsetZ:t*Math.cos(n)}}const I=`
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
`;function bo(n,e){const t=n.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+n.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+n.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
`+e.replace("void main() {",`void main() {
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const ee=I+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,Mo=I+`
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
`,So=I+`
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
`,Ao=I+`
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
`,Po=I+`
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
`,ko=I+`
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
`,Je=I+`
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
`,et=I+`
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
`,Co=I+`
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
`,To=I+`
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
`,Ce=I+`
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
`,Te=I+`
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
`,Eo=I+`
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
`,zo=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,_o=I+`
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
`,Io=I+`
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
`,Ro=I+`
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
`,Lo=I+`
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
`,Fo=I+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,Uo=I+`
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
`,Ho=I+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,No=I+`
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
`,Bo=I+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,Oo=I+`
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
`,Go=I+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Do=I+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,Vo=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Wo=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,Xo=I+`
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
`,bt={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function qo(n,e){const t=Math.max(0,Math.min(1,e));return n==="parry"||n==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const X=-3;function be(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Zo(){const n=be(71),e=[],t=[],a=[],s=[],o=[],i=(r,c,d,h,v,w)=>{const S=new le(h*.72,h,d*.74,6,3).translate(0,d*.37,0),P=new xe(h*.72,d*.26,6,1).translate(0,d*.87,0),p=Math.atan2(c,r),M=n(),T=new W().makeRotationAxis(new C(Math.sin(p),0,-Math.cos(p)),v).multiply(new W().makeRotationY(n()*Math.PI));for(const k of[S,P]){const z=k.toNonIndexed().applyMatrix4(T),u=z.getAttribute("position");z.computeVertexNormals();const f=z.getAttribute("normal");for(let g=0;g<u.count;g+=3){const x=[0,0,0];for(let y=g;y<g+3;y++)x[0]+=u.getX(y)/3,x[1]+=u.getY(y)/3,x[2]+=u.getZ(y)/3;const m=n();for(let y=g;y<g+3;y++)e.push(u.getX(y),u.getY(y),u.getZ(y)),t.push(f.getX(y),f.getY(y),f.getZ(y)),a.push(r,0,c),s.push(x[0],x[1],x[2]),o.push(w,M,m)}z.dispose(),k.dispose()}};for(let r=0;r<9;r++){const c=r/9*Math.PI*2+n()*.35,d=Math.sin(c)>.35;i(Math.cos(c)*.36,Math.sin(c)*.34,(d?.34:.8)+n()*.22,.075+n()*.05,.12+n()*.2,n()*.07)}for(let r=0;r<12;r++){const c=n()*Math.PI*2,d=.44+n()*.14;i(Math.cos(c)*d,Math.sin(c)*d,.12+n()*.17,.03+n()*.03,.35+n()*.4,.05+n()*.1)}const l=new ae;return l.setAttribute("position",new L(e,3)),l.setAttribute("normal",new L(t,3)),l.setAttribute("aBase",new L(a,3)),l.setAttribute("aCentre",new L(s,3)),l.setAttribute("aInfo",new L(o,3)),l}function Ko(){const n=be(97),e=[],t=[],a=[],s=[],o=.19;for(const[l,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new vt(o,o,o*.8,2,2,2),d=c.toNonIndexed().translate(l*o,r*o,0),h=d.getAttribute("position"),v=d.getAttribute("normal");for(let w=0;w<h.count;w+=3){const S=[0,0,0],P=[n(),n(),n()];for(let p=w;p<w+3;p++)S[0]+=h.getX(p)/3,S[1]+=h.getY(p)/3,S[2]+=h.getZ(p)/3;for(let p=w;p<w+3;p++)e.push(h.getX(p),h.getY(p),h.getZ(p)),t.push(v.getX(p),v.getY(p),v.getZ(p)),a.push(...S),s.push(...P)}d.dispose(),c.dispose()}const i=new ae;return i.setAttribute("position",new L(e,3)),i.setAttribute("normal",new L(t,3)),i.setAttribute("aCentre",new L(a,3)),i.setAttribute("aInfo",new L(s,3)),i}function Yo(){const n=be(113),e=[],t=[],a=[],s=[],o=[],i=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,r=[0,.42,.84,1],c=i.length,d=r.map((p,M)=>i.map(()=>M===1?[(n()-.5)*.11,(n()-.5)*.11]:[0,0])),h=(p,M)=>{const[T,k]=i[M%c],[z,u]=d[p][M%c],f=r[p];return new C(T*f+z,k*f+u,.11*(1-f*f))},v=(p,M,T,k)=>{const z=p.map(f=>new C(f.x,f.y,f.z-l)),u=(f,g,x,m)=>{const y=new C().subVectors(g,f).cross(new C().subVectors(x,f)).normalize();[f,g,x].forEach((A,E)=>{e.push(A.x,A.y,A.z),t.push(y.x,y.y,y.z),a.push(k.x,k.y,k.z),s.push(...T),o.push(m[E])})};for(let f=1;f<p.length-1;f++)u(p[0],p[f],p[f+1],[M[0],M[f],M[f+1]]),u(z[0],z[f+1],z[f],[M[0],M[f+1],M[f]]);for(let f=0;f<p.length;f++){const g=(f+1)%p.length;u(p[f],z[f],z[g],[M[f],M[f],M[g]]),u(p[f],z[g],p[g],[M[f],M[g],M[g]])}};for(let p=0;p<c;p+=2)v([h(0,0),h(1,p+2),h(1,p+1),h(1,p)],[0,r[1],r[1],r[1]],[n(),n(),n()],h(1,p+1).multiplyScalar(.6));let w=[],S=new C;for(let p=1;p<=c;p++)p%2&&(w=[n(),n(),n()],S=h(2,p+1).lerp(h(1,p+1),.4)),v([h(1,p),h(1,p+1),h(2,p+1),h(2,p)],[r[1],r[1],r[2],r[2]],w,S),v([h(2,p),h(2,p+1),h(3,p+1),h(3,p)],[r[2],r[2],1,1],w,S);const P=new ae;return P.setAttribute("position",new L(e,3)),P.setAttribute("normal",new L(t,3)),P.setAttribute("aCentre",new L(a,3)),P.setAttribute("aInfo",new L(s,3)),P.setAttribute("aRim",new L(o,1)),P}function jo(){const n=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new $t(new Qt(n.map(([t,a])=>new Jt(t,a))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function Y(n,e,t){const a=new mt,s=be(t);a.index=n.index;for(const o of["position","normal","uv"])n.getAttribute(o)&&a.setAttribute(o,n.getAttribute(o));return a.setAttribute("aSeed",new we(Float32Array.from({length:e*4},s),4)),a.setAttribute("aIndex",new we(Float32Array.from({length:e},(o,i)=>i/e),1)),a.instanceCount=e,a}function $o(){const e=[],t=[],a=[];for(let o=0;o<=48;o++){const i=o/48,l=(i-.5)*Math.PI*1.15,r=Math.sin(i*Math.PI),c=.94,d=c-.03-.3*Math.pow(r,.8);for(const[h,v]of[[d,0],[c,1]])e.push(Math.sin(l)*h,0,Math.cos(l)*h),t.push(i,v);if(o<48){const h=o*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new ae;return s.setAttribute("position",new L(e,3)),s.setAttribute("uv",new L(t,2)),s.setIndex(a),s}class Qo{constructor(e){b(this,"active",new Map);b(this,"idle",[]);b(this,"shown",new Set);b(this,"shapes",[]);b(this,"geometry");this.scene=e;const t=new ge(1,1),a=new ht(1,3),s=new Ne(.052,.019,8,18);s.scale(1.45,1,1);const o=new xe(.042,.46,6),i=jo();this.shapes.push(t,a,s,o,i),this.geometry={ice:Zo(),ground:new ge(2,2).rotateX(-Math.PI/2),quad:t,smoke:Y(t,16,5),sparks:Y(t,90,11),snow:Y(t,46,23),bubbles:Y(a,22,31),chain:Y(s,44,41),slash:$o(),cross:Ko(),shield:Yo(),spikes:Y(o,9,53),letters:Y(i,3,61)}}build(e){const t={uT:{value:0},uToward:{value:new C(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new dt}},a=new j,s=[],o=(c,d,h,v,{own:w={},glow:S=!1,side:P=ye,depthWrite:p=!1,defines:M={}}={})=>{const T=new pt({...v===X?{vertexShader:d,fragmentShader:h}:bo(d,h),uniforms:{...t,...w},defines:M,transparent:!0,depthWrite:p,side:P,...S?{blending:Kt,blendSrc:Zt,blendDst:Ve,blendSrcAlpha:qt,blendDstAlpha:Ve}:{}}),k=new de(c,T);return k.frustumCulled=!1,k.userData.order=v,a.add(k),s.push(T),k},i=c=>({value:new $().setHex(c,Yt)}),l=(c,d,h,v,w)=>o(this.geometry.smoke,Co,To,w,{own:{uDark:i(c),uLight:i(d),uStrength:{value:v}},defines:{SMOKE_SHAPE:String(h)}}),r=(c,d,h,v)=>o(this.geometry.sparks,Ce,Te,v,{own:{uHot:i(c),uCool:i(d)},glow:!0,defines:{SPARK_SHAPE:String(h)}});return e==="freeze"?(o(this.geometry.ground,ee,Mo,X),o(this.geometry.ice,Je,et,1,{side:jt}),o(this.geometry.ice,Je,et,2,{side:Q}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,Ce,Te,4,{own:{uHot:i(16777215),uCool:i(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,ee,So,X),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,Eo,zo,3,{side:Q})):e==="silence"?(o(this.geometry.ground,ee,Ao,X,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Oo,Go,2,{side:Q,depthWrite:!0}),r(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,ee,Fo,X,{glow:!0}),o(this.geometry.shield,Ro,Lo,2,{side:ye,depthWrite:!0}),r(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,ee,Po,X,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,_o,Io,2,{side:Q,depthWrite:!0}),o(this.geometry.spikes,Uo,Ho,3,{side:Q,depthWrite:!0}),r(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,ee,ko,X),l(1711174,8357592,5,.34,1),o(this.geometry.snow,Ce,Te,2,{own:{uHot:i(16777215),uCool:i(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,No,Bo,3,{side:Q,depthWrite:!0})):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Do,Vo,2,{own:{uHot:i(16774106),uCool:i(16751164)},glow:!0}),r(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Wo,Xo,2,{glow:!0}),r(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:s}}update(e,t){var l,r,c,d;let a=this.active.get(e.key);if(!a){const h=this.idle.findIndex(v=>v.cue===e.cue);a=h>=0?this.idle.splice(h,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:s,uniforms:o}=a;s.parent||this.scene.add(s),s.position.set(t.x,0,t.z),s.scale.setScalar(e.size);for(const h of s.children){const v=h.userData.order;h.renderOrder=t.renderOrder+v*.001,h.visible=v!==X||e.half!=="front",v===X&&h.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((r=e.ground)==null?void 0:r.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const i=o.uToward.value;i.set(((c=e.toward)==null?void 0:c.x)??0,0,(((d=e.toward)==null?void 0:d.y)??1)*t.rowDepth),i.lengthSq()<1e-6&&i.set(0,0,1),i.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const s of a.materials)s.dispose();this.shown.clear()}warm(e,t){const a=Object.keys(bt).map(o=>this.build(o)),s=new ft;for(const{group:o}of a)s.add(o);e.compile(s,t);for(const o of a)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Ee={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620}},te=n=>Math.max(0,Math.min(1,n)),R=(n,e)=>{const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},ze=220,tt=96,_e=8,Jo=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,es=`
varying vec2 vUv; varying vec4 vLook;
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float billow(vec3 p) { return noise(p) * .6 + noise(p * 2.1) * .28 + noise(p * 4.3) * .12; }
void main() {
  float r2 = dot(vUv, vUv);
  if (r2 > 1.) discard;
  vec3 sphere = vec3(vUv, sqrt(1. - r2)), at = sphere * 1.7 + vLook.z * 19.;
  float n = billow(at);
  float body = smoothstep(.0, .42, sphere.z - (1. - n) * .62);
  vec3 bump = vec3(billow(at + vec3(.12, 0, 0)) - n, billow(at + vec3(0, .12, 0)) - n, 0.) * 5.;
  float light = clamp(dot(normalize(sphere - bump), normalize(vec3(-.45, .75, .5))), 0., 1.);
  vec3 smoke = vLook.w * vec3(1., .93, .85) * (.28 + .85 * light);
  float heat = clamp(vLook.x * (.55 + n) * (.45 + .75 * sphere.z), 0., 1.);
  vec3 fire = mix(vec3(.75, .1, .01), vec3(1.5, .5, .07), smoothstep(.15, .5, heat));
  fire = mix(fire, vec3(1.35, 1.05, .5), smoothstep(.62, 1., heat));
  gl_FragColor = vec4(mix(smoke, fire, smoothstep(.08, .4, heat)), body * vLook.y);
  #include <colorspace_fragment>
}`;function Mt(n){const e=[],t=[],a=[],s=new $;for(const[i,l]of n){const r=i.index?i.toNonIndexed():i;r.computeVertexNormals(),e.push(...r.attributes.position.array),t.push(...r.attributes.normal.array),s.setHex(l);for(let c=0;c<r.attributes.position.count;c++)a.push(s.r,s.g,s.b);r.dispose(),i.dispose()}const o=new ae;return o.setAttribute("position",new L(e,3)),o.setAttribute("normal",new L(t,3)),o.setAttribute("color",new L(a,3)),o}function ts(){const n=[[new le(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new xe(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new le(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new le(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new vt(.006,.058,.12).translate(0,.042,-.375);n.push([t.rotateZ(e*Math.PI*2/3),11680298])}return Mt(n).scale(1.25,1.25,1.15)}function os(){return Mt([[new ht(.1,3),4868429],[new Ne(.099,.007,6,28),1512986],[new le(.02,.02,.012,10).translate(0,.099,0),1512986]])}class ss{constructor(e){b(this,"balls");b(this,"quarrels");b(this,"wakes");b(this,"chips");b(this,"sparks");b(this,"puffs");b(this,"place");b(this,"look");b(this,"meshes");b(this,"clouds",[]);b(this,"matrix",new W);b(this,"turn",new O);b(this,"roll",new O);b(this,"size",new C);b(this,"tint",new $);const t=o=>new gt({flatShading:!1,...o});this.balls=new J(os(),t({vertexColors:!0,metalness:.55,roughness:.42}),_e),this.quarrels=new J(ts(),t({vertexColors:!0,metalness:.15,roughness:.55}),_e),this.wakes=new J(new xe(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new Ue({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),_e),this.chips=new J(new eo(1),t({metalness:.2,roughness:.75,flatShading:!0}),tt),this.sparks=new J(new ut(1),new Ue({color:16777215}),tt);const a=new ge(1,1),s=new mt;s.index=a.index,s.setAttribute("position",a.attributes.position),s.setAttribute("uv",a.attributes.uv),this.place=new we(new Float32Array(ze*4),4).setUsage(We),this.look=new we(new Float32Array(ze*4),4).setUsage(We),s.setAttribute("aPlace",this.place),s.setAttribute("aLook",this.look),this.puffs=new de(s,new pt({vertexShader:Jo,fragmentShader:es,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks])o.setColorAt(0,this.tint.setHex(16777215));this.meshes=[this.balls,this.quarrels,this.wakes,this.chips,this.sparks,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const i of[this.balls,this.quarrels,this.wakes,this.chips,this.sparks])i.count=0;this.clouds.length=0;let a;const s=t.splitZ??0,o=i=>!t.half||t.half==="back"==i.z<s;for(const i of e){const l=Ee[i.kind];if(i.ageMs<0||i.ageMs>i.flightMs+l.impactMs)continue;const r=t.project(i.from.x,i.from.y),c=t.project(i.to.x,i.to.y),d=Math.hypot(c.x-r.x,c.z-r.z)||1,h=Math.min(l.muzzleReach,d*.45),v=new C((c.x-r.x)/d,0,(c.z-r.z)/d),w=new C(r.x,l.muzzleHeight,r.z).addScaledVector(v,h),S=new C(c.x,l.hitHeight,c.z).addScaledVector(v,-.12),P=S.clone().sub(w),p=P.length(),M=P.clone().divideScalar(p||1),T=i.ageMs/Math.max(1,i.flightMs),k=i.ageMs-i.flightMs,z=te(k/l.impactMs),u=!!i.reducedMotion;if(k<0){const f=w.clone().addScaledVector(P,T);if(this.turn.setFromUnitVectors(new C(0,0,1),M),o(f))if(i.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new C(0,0,1),T*5)),this.add(this.quarrels,f,this.turn,1);const g=Math.min(.9,p*T-.3);g>0&&this.add(this.wakes,f.clone().addScaledVector(M,-.5),this.turn,this.size.set(1,1,g))}else this.add(this.balls,f,this.turn.multiply(this.roll.setFromAxisAngle(new C(1,0,0),T*11)),1)}if(i.kind==="cannonball"){this.muzzleSmoke(w,v,i.ageMs,u,o);for(let m=0;m<(u?6:34);m++){const y=(m+.5)/(u?6:34)*i.flightMs,A=i.ageMs-y;if(A<0||A>240)continue;const E=A/240,U=w.clone().addScaledVector(P,y/i.flightMs);U.y+=E*.1+(R(m,1)-.5)*(.04+E*.16),U.z+=(R(m,20)-.5)*.05,this.cloud(U,.045+R(m,21)*.06+E*.1,te(.75-E*5),(1-E)**1.6*(.2+R(m,22)*.3),m+.3,.42,o)}k>=0&&this.explode(S,z,u,o);const f=te(1-i.ageMs/90),g=k>=0?Math.pow(1-z,3):0,x=Math.max(f*9,g*14)*(u?.4:1);if(x>((a==null?void 0:a.intensity)??0)){const m=g*14>f*9?S:w;a={x:m.x,y:m.y+.25,z:m.z+.3,intensity:x}}}else k>=0&&this.splinter(S,M,z,u,o)}return this.commit(t.renderOrder),a}muzzleSmoke(e,t,a,s,o){const i=a/420;if(i>=1)return;const l=1-Math.pow(1-i,3),r=new C(-t.z,0,t.x);for(let c=0;c<(s?4:12);c++){const d=e.clone().addScaledVector(t,.02+(.1+R(c,2)*.38)*l).addScaledVector(r,(R(c,3)-.5)*.34*l);d.y+=(R(c,4)-.4)*.2*l+i*.16,this.cloud(d,.06+R(c,5)*.04+.12*l,te(1-a/90),.85*(1-i),c,.36+R(c,6)*.16,o)}}explode(e,t,a,s){const o=1-Math.pow(1-t,4),i=a?8:26;for(let r=0;r<i;r++){const c=r*2.399,d=R(r,7),h=(.12+R(r,8)*.34)*o,v=new C(e.x+Math.cos(c)*h,e.y-.22+d*.5*o+t*.3,e.z+Math.sin(c)*h);this.cloud(v,.09+R(r,9)*.06+.11*o,te(.98-t*(2.4+d*1.4)),Math.min(1,(1-t)*1.5)*.9,r+.7,.2+R(r,10)*.18,s)}const l=t*Ee.cannonball.impactMs/1e3;this.debris(e,l,t,a?5:16,2.6,[3091242,5720122],.03,s),a||this.scatter(e,new C,l,t*2.2,14,3.4,s)}splinter(e,t,a,s,o){const i=a*Ee.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,i,a,s?3:9,1.5,[10119740,7030054],.022,o,l),s||this.scatter(e,l,i,a*1.5,8,1.7,o);for(let r=0;r<4;r++){const c=e.clone().addScaledVector(t,-.06-R(r,11)*.16*a);c.x+=(R(r,12)-.5)*.2*a,c.y+=(R(r,13)-.4)*.22*a,this.cloud(c,.05+.08*a,0,(1-a)*.4,r+.1,.72,o)}}debris(e,t,a,s,o,i,l,r,c){for(let d=0;d<s;d++){const h=this.thrown(e,d,t,o,c);if(!r(h))continue;this.turn.setFromAxisAngle(new C(R(d,14)-.5,R(d,15)-.5,.4).normalize(),d+t*(9+R(d,16)*14));const v=l*(.6+R(d,17))*te((1-a)*3);this.add(this.chips,h,this.turn,this.size.set(v,v*.7,v*1.7),i[d%i.length])}}scatter(e,t,a,s,o,i,l){if(!(s>=1))for(let r=0;r<o;r++){const c=this.thrown(e,r+40,a,i,t);if(!l(c))continue;const d=c.clone().sub(this.thrown(e,r+40,Math.max(0,a-.02),i,t));d.lengthSq()<1e-8&&d.set(0,1,0),this.turn.setFromUnitVectors(new C(0,0,1),d.normalize());const h=.009*(1-s);this.add(this.sparks,c,this.turn,this.size.set(h,h,.055*(1-s*.6)),r%3?16757575:16773312)}}thrown(e,t,a,s,o){const i=t*2.399,l=s*(.4+R(t,18)*.6),r=(1-Math.exp(-4*a))/4,c=new C(e.x+(Math.cos(i)*l+((o==null?void 0:o.x)??0))*r,e.y+l*R(t,19)*1.3*r-3.2*a*a,e.z+(Math.sin(i)*l+((o==null?void 0:o.z)??0))*r);return c.y=Math.max(.02,c.y),c}cloud(e,t,a,s,o,i,l){s>.01&&this.clouds.length<ze&&l(e)&&this.clouds.push({at:e,radius:t,heat:a,alpha:s,seed:o,grey:i})}add(e,t,a,s,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,a,typeof s=="number"?this.size.setScalar(s):s)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of[this.balls,this.quarrels,this.wakes,this.chips,this.sparks])t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,a)=>t.at.z-a.at.z),this.clouds.forEach((t,a)=>{this.place.setXYZW(a,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(a,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,a){for(const s of this.meshes)s.visible=!0;e.compile(a,t);for(const s of this.meshes)s.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof J&&e.dispose()}}const Ie=7,ot="#b46bff",as=.7,is=.4,rs=.35;function Re(n,e){const t=document.createElement("canvas");t.width=n,t.height=n;const a=t.getContext("2d");a&&e(a,n);const s=new to(t);return s.colorSpace=wt,s}function ns(n,e){const t=e/2,a=e*.36;n.clearRect(0,0,e,e),n.translate(t,t),n.shadowColor=ot,n.shadowBlur=e*.04,n.strokeStyle=ot,n.lineWidth=e*.03,n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.stroke(),n.strokeStyle="#ecd6ff",n.lineWidth=e*.012,n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.stroke();const s=a-e*.07,o=a+e*.12,i=e*.04,l=a+e*.01;for(let r=0;r<4;r++)n.save(),n.rotate(r*Math.PI/2),n.beginPath(),n.moveTo(0,-o),n.lineTo(i,-l),n.lineTo(0,-s),n.lineTo(-i,-l),n.closePath(),n.fillStyle="#a45cff",n.fill(),n.lineWidth=e*.01,n.strokeStyle="#f2e2ff",n.stroke(),n.restore()}function ls(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.beginPath(),n.moveTo(e*.5,e*.04),n.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),n.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),n.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),n.fill()}function cs(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}const Le={transparent:!0,depthWrite:!1,blending:yt,toneMapped:!1};class hs{constructor(e){b(this,"fx",new Map);b(this,"textures");b(this,"markerGeometry",new ge(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:Re(256,ns),wisp:Re(128,ls),glow:Re(128,cs)}),this.textures}create(e){const t=this.ensureTextures(),a=new j,s=new de(this.markerGeometry,new Ue({map:t.marker,...Le}));s.position.y=.02;const o=new Xe(new qe({map:t.glow,...Le})),i=Array.from({length:Ie},()=>new Xe(new qe({map:t.wisp,...Le})));a.add(s,o,...i),this.scene.add(a);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const r={group:a,marker:s,glow:o,wisps:i,phase:l%1e3/1e3};return this.fx.set(e,r),r}update(e,t){const a=this.fx.get(e)??this.create(e),{x:s,z:o,renderOrder:i,width:l,alpha:r,now:c}=t,d=Math.max(t.height,l*.95,.7),h=c/1e3+a.phase*10;a.group.visible=r>0,a.group.position.set(s,0,o);const v=Math.max(1.15,l*1.5),w=.8+.2*Math.sin(h*2.4);a.marker.scale.setScalar(v),a.marker.rotation.y=h*.5,a.marker.renderOrder=i-.6,a.marker.material.opacity=r*w*as,a.glow.position.set(0,d*.5,0),a.glow.scale.setScalar(Math.max(l,d)*1.7*(.95+.05*Math.sin(h*3))),a.glow.renderOrder=i-.5,a.glow.material.opacity=r*is*(.6+.25*Math.sin(h*1.7)),a.wisps.forEach((S,P)=>{const p=.55+P%3*.12,M=(h*p+P/Ie)%1,T=P/Ie*Math.PI*2+h*.6,k=l*.36*(1-M*.35),z=Math.sin(Math.PI*M);S.position.set(Math.cos(T)*k,d*(.05+.95*M),Math.sin(T)*k*.5);const u=d*(.55+.4*z);S.scale.set(u*.85,u,1),S.material.rotation=Math.sin(h*3+P*1.7)*.18,S.material.opacity=r*rs*Math.min(1,z*1.15),S.renderOrder=i+(Math.sin(T)>0?.5:-.4)})}prune(e,t){var a;for(const[s,o]of this.fx)if(!e.has(s)){if((a=t==null?void 0:t.get(s))!=null&&a.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(i=>{const l=i.material;l==null||l.dispose()}),this.fx.delete(s)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const ce=.15,he=.65,se=new C(.299,.587,.114),ds=`ash-${ce}-${he}`;function fs(n){const e=n.onBeforeCompile;n.onBeforeCompile=(a,s)=>{e==null||e.call(n,a,s),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${se.x}, ${se.y}, ${se.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${ce.toFixed(3)}) * ${he.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=n.customProgramCacheKey;n.customProgramCacheKey=()=>`${t.call(n)}|${ds}`,n.needsUpdate=!0}function ps(n){const e=n.r*se.x+n.g*se.y+n.b*se.z;return n.clone().set((e+(n.r-e)*ce)*he,(e+(n.g-e)*ce)*he,(e+(n.b-e)*ce)*he)}const ms=.12;function st(n){const e=n.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function vs(n,e){return n===void 0?0:Math.max(0,Math.min(ms,(e-n)/1e3))}function us(n){return ct(n)}function at(n){n.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function gs(n,e){const t=De("attack",n.durationMs),a=Math.min(1,De("attack",n.followUpAt)/Math.max(1,t)),s={...n,followUp:void 0,followUpAt:void 0,durationMs:n.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:s}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:s}}const ys=new lo(new C(0,1,0),0),ws=[ys],xs=new $("#4ddcff"),bs=new $("#ff3434"),it=new $("#fff2d8"),Ms=new $("#8a1038"),Fe=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let rt,nt;function Ss(n,e,t){const a=Fe[Math.max(0,Math.min(Fe.length-1,Math.floor(t)))];if(a===Fe[0])return;const s=new j;s.name="chest-tier-ornaments",s.scale.setScalar(1/n.scale.x);const o=(l,r=1,c=!1)=>{const d=new gt({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:r<1,opacity:r});return c&&(d.blending=yt),e.push({material:d,opacity:r,transparent:r<1,depthWrite:!c}),d};if(a.gem!==void 0){rt??(rt=new ut(.045));const l=new de(rt,o(a.gem));l.position.set(0,.27,.2),s.add(l)}let i;if(a.halo){nt??(nt=new Ne(.4,.012,6,40)),i=new j;const l=new de(nt,o(16769658,.7,!0));l.rotation.x=Math.PI/2,i.add(l),i.position.y=.03,s.add(i)}return n.add(s),i}const St=Xt,V=Math.sin(St),As=Math.cos(St),oe=Vt/Wt,Ps=new Set;class ks{constructor(){b(this,"canvas",document.createElement("canvas"));b(this,"renderer");b(this,"scene",new ft);b(this,"camera",new oo(-.5,.5,.5,-.5,.01,100));b(this,"wallDepthMask",new po(this.scene));b(this,"eliteEffects",new hs(this.scene));b(this,"cueEffects",new Qo(this.scene));b(this,"shotEffects",new ss(this.scene));b(this,"clipToWorld",new W);b(this,"cueDepthRow",new dt);b(this,"cuesWarmed",!1);b(this,"warmedVariants",new Set);b(this,"activeUids",new Set);b(this,"eliteUids",new Set);b(this,"activeChestUids",new Set);b(this,"actors",new Map);b(this,"chestActors",new Map);b(this,"models",new Map);b(this,"pendingModels",new Map);b(this,"floorKey");b(this,"floorTypes");b(this,"chestModel");b(this,"scavengerModel");b(this,"scavengerIdleClip");b(this,"scavengerLoading");b(this,"hookahModel");b(this,"hookahIdleClip");b(this,"hookahLoading");b(this,"hemisphereLight",new so(14741503,5593419,2.1));b(this,"keyLight",new Ze(16773334,2.7));b(this,"fillLight",new Ze(7457262,1.2));b(this,"pointLights",Array.from({length:mo},()=>new ao(16777215,0)));b(this,"borrowedLamp");b(this,"pointPositions",[]);b(this,"disposed",!1);b(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new kt({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=wt,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,s]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((s==null?void 0:s.color)??16777215),a.intensity=(s==null?void 0:s.intensity)??0,s&&a.position.set(s.direction.x,s.direction.y,s.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,s)=>{const o=t.points[s];a.intensity=(o==null?void 0:o.intensity)??0,o&&(a.color.set(o.color),a.distance=o.distance,a.decay=o.decay,this.pointPositions[s]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),s=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,s]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const s=new Map(a.map(o=>[o.uid,o.type]));for(const[o,i]of this.actors)s.get(o)!==i.type&&(this.releaseMonster(i),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,i]of this.models)this.floorTypes.has(o)||(this.releaseModel(i.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const s=a;if(s.isMesh){s.geometry.dispose();for(const o of Array.isArray(s.material)?s.material:[s.material])for(const i of Object.values(o))i instanceof Ke&&t.add(i)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),at(a.root),this.scene.remove(a.root);for(const s of a.materials)s.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=Se(e);if(!a)return Promise.resolve();const s=It(a).then(i=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=i.scene;l.traverse(r=>{const c=r;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const d=Array.isArray(c.material)?c.material:[c.material];for(const h of d){const v=h.map;v&&this.configureTexture(v)}}),this.models.set(a.gameMonsterId,{root:l,clips:i.animations,animationConfig:i.animationConfig,sizing:i.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,s),s}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=st(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=st(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const s=await new Ct().setMeshoptDecoder(Tt).loadAsync(Et(e)),o=new He().setFromObject(s.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const i=o.getSize(new C),l=Math.min(t/Math.max(i.x,i.z),a/i.y),r=o.getCenter(new C),c=new j;c.scale.setScalar(l);const d=new j;return d.name="prop-contents",d.position.set(-r.x,-o.min.y,-r.z),d.add(s.scene),c.add(d),c.traverse(h=>{const v=h;if(!v.isMesh)return;v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1;const w=v;w.isSkinnedMesh&&!w.boundingSphere&&(w.geometry.boundingSphere||w.geometry.computeBoundingSphere(),w.boundingSphere=w.geometry.boundingSphere.clone());const S=Array.isArray(v.material)?v.material:[v.material];for(const P of S){const p=P.map;p&&this.configureTexture(p)}}),{root:c,clips:s.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0){const s=this.chestActors.get(e),o=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(s||!o)return s;const i=t==="chest"?o.clone(!0):us(o),l=[];i.traverse(v=>{const w=v;if(!w.isMesh)return;const P=(Array.isArray(w.material)?w.material:[w.material]).map(p=>{const M=p.clone();M.side=ye;const T="color"in M?M.color.clone():void 0;return l.push({material:M,opacity:M.opacity,transparent:M.transparent,depthWrite:M.depthWrite,color:T}),M});w.material=Array.isArray(w.material)?P:P[0]});let r;const c=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&c){r=new Ye(i);const v=r.clipAction(c);v.setLoop(je,1/0),v.play(),v.time=Cs(e)*c.duration}const d=t==="chest"?Ss(i,l,a):void 0,h={model:t,root:i,materials:l,mixer:r,spin:d,bob:t!=="chest"&&!r?i.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,h),this.scene.add(i),h}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const s of e){const o=zt(s),i=s.type*2+Number(o);if(this.warmedVariants.has(i))continue;const l=this.actors.get(s.uid);if((l==null?void 0:l.type)===s.type&&l.ash===o){this.warmedVariants.add(i);continue}const r=this.ensureActor(s.uid,s.type,o);r&&(t.push(r),this.warmedVariants.add(i))}if(!t.length)return;const a=[];for(const s of this.actors.values())t.includes(s)||!s.root.visible||(s.root.visible=!1,a.push(s.root));for(const s of t){s.root.visible=!0;for(const{material:o}of s.materials)for(const i of Object.values(o))i instanceof Ke&&this.renderer.initTexture(i)}this.renderer.compile(this.scene,this.camera);for(const s of t)s.root.visible=!1,s.root.removeFromParent();for(const s of a)s.visible=!0}configureTexture(e){e.magFilter=io,e.minFilter=ro,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const s=this.actors.get(e);if(s&&s.type===t&&s.ash===a)return s;const o=this.models.get(t),i=Se(t);if(!o){i&&this.loadMonster(t).catch(()=>{});return}if(!i)return;const l=new j,r=ct(o.root),c=me(r,"upper_arm.L"),d=me(r,"upper_arm.R"),h=me(r,"forearm.L"),v=me(r,"forearm.R"),w=[];r.traverse(P=>{const p=P;if(!p.isMesh)return;const T=(Array.isArray(p.material)?p.material:[p.material]).map(z=>{var A,E;const u=z.clone();u.side=ye;const f=u,g=f.vertexColors&&!f.map,x=!f.vertexColors&&((A=f.map)==null?void 0:A.userData.mimeType)==="image/jpeg",m=!u.transparent&&u.opacity===1&&!u.alphaTest&&u.blending===$e&&!f.alphaMap&&(g||x);m&&(u.forceSinglePass=!0,u.blending=Qe),a&&fs(u);let y="color"in u?f.color.clone():void 0;return a&&y&&!f.map&&(y=ps(y)),w.push({material:u,opacity:u.opacity,transparent:u.transparent,singlePassFade:m,depthWrite:u.depthWrite,color:y,emissive:f.vertexColors?(E=f.emissive)==null?void 0:E.clone():void 0}),u});p.material=Array.isArray(p.material)?T:T[0],p.frustumCulled=!1;const k=p;k.isSkinnedMesh&&!k.boundingSphere&&(k.geometry.boundingSphere||k.geometry.computeBoundingSphere(),k.boundingSphere=k.geometry.boundingSphere.clone())}),l.add(r);const S={type:t,ash:a,root:l,mixer:o.clips.length?new Ye(l):void 0,actions:new Map,materials:w,activeClip:"",lastFrameAt:0,summonArms:c&&d?{left:c,right:d,leftBase:c.quaternion.clone(),rightBase:d.quaternion.clone()}:void 0,summonElbows:h&&v?{left:h,right:v,leftBase:h.quaternion.clone(),rightBase:v.quaternion.clone()}:void 0};return s&&this.releaseMonster(s),this.actors.set(e,S),this.scene.add(l),S}actionFor(e,t,a,s,o){var P,p,M,T,k;if(e.activeClip===a&&e.activeAction)return e.activeAction;const i=s==null?void 0:s.attackVariant;if(t==="summon"&&!(o&&((p=(P=this.models.get(e.type))==null?void 0:P.animationConfig.special)!=null&&p[o]))){e.activeClip!==a&&((M=e.mixer)==null||M.stopAllAction(),(T=e.mixer)==null||T.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,r=this.models.get(e.type),c=o?(k=r==null?void 0:r.animationConfig.special)==null?void 0:k[o]:void 0,d=c?Ae((r==null?void 0:r.clips)??[],l,c,!0):void 0;if(c&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,c,a);let v=t==="ability"?(s==null?void 0:s.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(s==null?void 0:s.hitVariant)==="ability"?"hit_ability":t==="attack"&&i==="ability"?"attack_ability":t==="attack"&&i==="far"?"attack_far":t==="attack"&&i==="close"?"attack_close":l,w=(r==null?void 0:r.animationConfig[v])??(r==null?void 0:r.animationConfig[l]);if(!w)return;let S=Ae((r==null?void 0:r.clips)??[],l,w);if(!S&&v!==l&&(v=l,w=r==null?void 0:r.animationConfig[l],w&&(S=Ae((r==null?void 0:r.clips)??[],l,w))),!(!S||!e.mixer||!w))return this.startAction(e,v,S,w,a)}startAction(e,t,a,s,o){if(!e.mixer)return;let i=e.actions.get(t);return i||(i=e.mixer.clipAction(a),e.actions.set(t,i)),e.activeClip!==o&&(i.reset(),i.enabled=!0,i.setLoop(s.loop?je:no,s.loop?1/0:1),i.clampWhenFinished=!s.loop,i.timeScale=s.playback_speed??1,Rt(i,e.activeAction),e.activeAction=i,e.activeClip=o),i}applyMaterialState(e,t,a,s,o,i){var c;const l=t===1&&!a&&!s&&!o&&!i;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const r=i&&i.depth>.001?ws:null;for(const d of e.materials){const{material:h}=d;(((c=h.clippingPlanes)==null?void 0:c.length)??0)!==((r==null?void 0:r.length)??0)&&(h.clippingPlanes=r,h.needsUpdate=!0),h.opacity=d.opacity*t,h.transparent=d.transparent||t<.999,d.singlePassFade&&(h.blending=h.transparent?$e:Qe),h.depthWrite=t>=.999&&d.depthWrite;const{color:v,emissive:w}=h;d.emissive&&(w.copy(d.emissive),o>0&&w.lerp(it,Math.min(.18,o*o*.18))),d.color&&v&&(v.copy(d.color),a?v.lerp(xs,.55):s&&v.lerp(bs,.62),i&&i.tint>0&&v.lerp(Ms,Math.min(.8,i.tint*.8)),o>0&&v.lerp(it,Math.min(.55,o*.5)))}}renderFrame(e,t,a,s,o,i,l,r=[],c,d=[],h=Ps,v){if(!this.ready)return;(this.canvas.width!==a||this.canvas.height!==s)&&this.renderer.setSize(a,s,!1);const w=t.width,S=t.height*K,P=w/2,p=S/(2*V),M=24;this.camera.left=-w/2,this.camera.right=w/2,this.camera.top=S/2,this.camera.bottom=-S/2,this.camera.position.set(P,V*M,p+As*M),this.camera.lookAt(P,0,p),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-oe/V);const{activeUids:T,eliteUids:k,activeChestUids:z}=this;T.clear(),k.clear(),z.clear();for(const u of e){const{monster:f,animation:g}=u,x=this.ensureActor(f.uid,f.type,!!u.ash);if(!x)continue;x.root.parent||this.scene.add(x.root),T.add(f.uid);const m=u.placement??(g?Lt(g,o,i):void 0),y=(m==null?void 0:m.kind)??"idle",A=y==="attack"&&(g!=null&&g.followUp)?gs(g,(m==null?void 0:m.progress)??0):void 0,E=y==="idle"?_t(f):A!=null&&A.inFollowUp?g==null?void 0:g.followUp:g==null?void 0:g.clip,U=y==="idle"?`idle:${E??""}`:`${y}:${(g==null?void 0:g.attackVariant)??(g==null?void 0:g.hitVariant)??(g==null?void 0:g.abilityClip)??""}:${E??""}:${(g==null?void 0:g.startedAt)??0}`,F=y==="move"&&g?{x:g.to.x-g.from.x,y:g.to.y-g.from.y}:void 0,ie=y==="move"&&!(g!=null&&g.keepFacing)&&F&&(F.x||F.y)?F:(g==null?void 0:g.monster.facing)??f.facing,H=Se(f.type),N=this.models.get(f.type),q=f.type===11,Z=Math.atan2(ie.x,ie.y)+Ft(f.type),B=q&&N?xo(Z,N.sizing):void 0,Be=(B==null?void 0:B.lift)??0,re=(m==null?void 0:m.progress)??o/1e3%1,fe=Math.max(0,Math.min(1,u.visibilityAlpha*((m==null?void 0:m.alpha)??1))),ne=f.size??1,Oe=f.x+((m==null?void 0:m.offsetX)??0)-t.x+ne/2,pe=(f.y+((m==null?void 0:m.offsetY)??0)-t.y+ne/2)*K+oe;if(x.root.visible=fe>0,x.root.position.set(Oe+((B==null?void 0:B.offsetX)??0),Be,pe/V+((B==null?void 0:B.offsetZ)??0)),x.root.renderOrder=pe,x.root.rotation.order=q?wo:"XYZ",x.root.rotation.set(q?yo:0,Z,0),f.type===119&&y==="move"){const _=1+.12*Math.sin(2*Math.PI*re),D=1/Math.sqrt(_);x.root.scale.set(D,_,D)}else x.root.scale.setScalar(1);ne>1&&x.root.scale.multiplyScalar(ne);const Me=this.actionFor(x,y,U,g,E),G=x.root.children[0];if(G==null||G.rotation.set(0,0,0),y==="summon"&&m&&x.summonArms&&!Me){const _=Ut(m.progress);x.summonArms.left.quaternion.copy(x.summonArms.leftBase).multiply(new O().setFromAxisAngle(new C(0,0,1),_.left)),x.summonArms.right.quaternion.copy(x.summonArms.rightBase).multiply(new O().setFromAxisAngle(new C(0,0,1),_.right)),x.summonElbows&&(x.summonElbows.left.quaternion.copy(x.summonElbows.leftBase).multiply(new O().setFromAxisAngle(new C(0,0,1),-_.elbowBend)),x.summonElbows.right.quaternion.copy(x.summonElbows.rightBase).multiply(new O().setFromAxisAngle(new C(0,0,1),_.elbowBend)))}if(Me&&x.mixer){const _=x.lastFrameAt?Math.max(0,Math.min(.12,(o-x.lastFrameAt)/1e3)):.05,D=A?A.inFollowUp?A.progress:Ge(A.attack,y,A.progress):Ge(g,y,re);Ht(x.mixer,Me,y,D,_),y==="death"&&N&&(x.root.position.y+=go(f.type,D)*N.sizing.sourceSize.y*N.sizing.scale*x.root.scale.y)}else{const _=Nt((H==null?void 0:H.rig_archetype)??"humanoid",y,re,o);x.root.scale.x*=_.scaleX,x.root.scale.y*=_.scaleY,x.root.scale.z*=_.scaleZ,x.root.position.y=Be+_.lift;const D=(H==null?void 0:H.model.forward_axis)==="-Z"?-1:1;G==null||G.rotation.set(_.pitch*D,0,_.roll*D)}if(y==="attack"&&(g==null?void 0:g.attackVariant)==="somersault"&&G){const _=Gt(re);x.root.position.y+=_.lift,G.rotation.x+=_.pitch*((H==null?void 0:H.model.forward_axis)==="-Z"?-1:1)}if(g&&Bt(g)&&G){const _=Dt(re);x.root.position.y+=_.lift,x.root.scale.y*=_.scaleY,x.root.scale.z*=_.scaleZ,G.rotation.x+=_.pitch*((H==null?void 0:H.model.forward_axis)==="-Z"?-1:1)}if(u.rise){const _=N==null?void 0:N.sizing,D=_?Math.max(.5,_.sourceSize.y*_.scale):1;x.root.position.y-=u.rise.depth*D*1.05,x.root.position.x+=u.rise.shiverX}if(this.applyMaterialState(x,fe,!!f.frozen,(f.burn??0)>0,(m==null?void 0:m.flash)??0,u.rise),u.elite&&fe>0){k.add(f.uid);const _=N==null?void 0:N.sizing;this.eliteEffects.update(f.uid,{x:Oe,z:pe/V,renderOrder:pe,height:_?Math.max(.5,_.sourceSize.y*_.scale):1,width:Ot(f.type).tiles*ne,alpha:fe,now:o})}x.lastFrameAt=o}for(const u of r){const f=this.ensureChestActor(u.uid,u.model??"chest",u.quality??0);if(!f)continue;z.add(u.uid);const g=Math.max(0,Math.min(1,u.visibilityAlpha)),x=u.x-t.x+.5,m=(u.y-t.y+.5)*K+oe;f.root.position.set(x,0,m/V);const y=u.lookAt?Math.atan2(u.lookAt.x-u.x,u.lookAt.y-u.y):0;f.root.rotation.set(0,y,0),f.mixer?(f.mixer.update(vs(f.lastFrameAt,o)),f.lastFrameAt=o):f.bob&&(f.bobBase??(f.bobBase=f.bob.position.y),f.bob.position.y=f.bobBase+Math.sin(o/900+u.x*1.7)*.012/f.root.scale.y),f.spin&&(f.spin.rotation.y=o/1800),f.root.renderOrder=m,f.root.visible=g>0;for(const A of f.materials)A.material.opacity=A.opacity*g,A.material.transparent=A.transparent||g<.999,A.material.depthWrite=g>.999&&A.depthWrite}this.pointPositions.forEach((u,f)=>{this.pointLights[f].position.set(u.x-t.x,u.y,((u.z-t.y)*K+oe)/V)}),this.placeCues(d,t,h,v),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,a,s){var c,d;const o=this.pointLights[this.pointLights.length-1];let i=0;if(e.length){this.camera.updateMatrixWorld();const{elements:h}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(h[2],h[6],h[10],h[14])}for(const h of e){const v=h.x-t.x+.5,w=(h.y-t.y+.5)*K+oe,S=w/V;this.cueEffects.update(h,{x:v,z:S,renderOrder:w,rowDepth:K/V,depthRow:this.cueDepthRow});const P=bt[h.cue],p=P.intensity*qo(h.cue,h.progress)*(h.light??1)*(h.reducedMotion?.4:1);p<=i||(i=p,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(P.color),o.intensity=p,o.distance=3.2,o.decay=1.6,o.position.set(v+(((c=h.toward)==null?void 0:c.x)??0)*.45,P.height*h.size,S+(((d=h.toward)==null?void 0:d.y)??0)*.45+.35))}const l=(h,v)=>({x:h-t.x+.5,z:((v-t.y+.5)*K+oe)/V}),r=this.shotEffects.update((s==null?void 0:s.items)??[],{project:l,renderOrder:1e3,half:s==null?void 0:s.half,splitZ:s?l(0,s.splitRow).z:0});r&&r.intensity>i&&(i=r.intensity,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(16751173),o.intensity=r.intensity,o.distance=3.6,o.decay=1.6,o.position.set(r.x,r.y,r.z)),!i&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:s}=this;this.eliteEffects.prune(a,e);for(const[i,l]of this.actors)t.has(i)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const i=[...this.actors].filter(([l])=>!o.has(l));i.sort((l,r)=>l[1].lastFrameAt-r[1].lastFrameAt);for(let l=0;l<i.length-12;l++){const[r,c]=i[l];this.releaseMonster(c),this.actors.delete(r)}}for(const[i,l]of this.chestActors)l.root.visible=s.has(i)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),at(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose();for(const s of this.actors.values())this.releaseMonster(s);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const s of this.models.values())this.releaseModel(s.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function Cs(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const Ts=700;function Es(n){let e=n;for(;e.parent instanceof xt&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function zs(n){const e=n.geometry,t=e.getAttribute("position"),a=e.getAttribute("skinIndex"),s=e.getAttribute("skinWeight"),o=e.getIndex(),i=(o==null?void 0:o.count)??t.count,l=m=>o?o.getX(m):m,r=[],c=new Map,d=Array.from({length:t.count},(m,y)=>{const A=`${t.getX(y).toFixed(4)},${t.getY(y).toFixed(4)},${t.getZ(y).toFixed(4)}`;let E=c.get(A);return E===void 0&&(E=r.length,r.push(E),c.set(A,E)),E}),h=m=>{for(;r[m]!==m;)r[m]=r[r[m]],m=r[m];return m};for(let m=0;m<i;m+=3){const y=h(d[l(m)]);r[h(d[l(m+1)])]=y,r[h(d[l(m+2)])]=y}const v=n.skeleton.bones,w=v.map(m=>v.indexOf(Es(m))),S=(m,y)=>{for(let A=m;A<m+3;A++)for(let E=0;E<4;E++){const U=w[a.getComponent(l(A),E)];y.set(U,(y.get(U)??0)+s.getComponent(l(A),E))}},P=m=>[...m].reduce((y,A)=>A[1]>y[1]?A:y)[0],p=new Map;for(let m=0;m<i;m+=3){const y=h(d[l(m)]);let A=p.get(y);A||(A={triangles:[],weights:new Map},p.set(y,A)),A.triangles.push(m),S(m,A.weights)}const M=[];for(const m of p.values()){if(m.triangles.length<=Ts){M.push({boneIndex:P(m.weights),triangles:m.triangles});continue}const y=new Map;for(const A of m.triangles){const E=new Map;S(A,E);const U=P(E);y.set(U,[...y.get(U)??[],A])}for(const[A,E]of y)M.push({boneIndex:A,triangles:E})}const T=[],k=[],z=[],u=new He().setFromBufferAttribute(t),f=new C,g=M.map(({boneIndex:m,triangles:y},A)=>{const E=new Map,U=new He;for(const N of y)for(let q=N;q<N+3;q++){const Z=l(q);let B=E.get(Z);B===void 0&&(B=T.length,E.set(Z,B),T.push(Z),k.push(A,0,0,0),U.expandByPoint(f.fromBufferAttribute(t,Z))),z.push(B)}const F=U.getSize(new C),ie=U.getCenter(new C),H=Math.max(F.x,F.y,F.z);return{boneIndex:m,center:ie,axis:new C(+(F.x===H),+(F.y===H),+(F.z===H)).normalize(),halfThickness:Math.min(F.x,F.y,F.z)/2,height:(ie.y-u.min.y)/Math.max(1e-6,u.max.y-u.min.y)}}),x=new ae;for(const[m,y]of Object.entries(e.attributes)){if(m==="skinIndex"||m==="skinWeight")continue;const A=new Float32Array(T.length*y.itemSize);T.forEach((E,U)=>{for(let F=0;F<y.itemSize;F++)A[U*y.itemSize+F]=y.getComponent(E,F)}),x.setAttribute(m,new co(A,y.itemSize))}return x.setAttribute("skinIndex",new ho(k,4)),x.setAttribute("skinWeight",new L(k.map((m,y)=>y%4===0?1:0),4)),x.setIndex(z),x.computeBoundingSphere(),{geometry:x,shards:g}}const ve=n=>Math.max(0,Math.min(1,n)),_s=n=>n*n*(3-2*n),ue=(n,e)=>{const t=Math.sin((n+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},lt=new C(0,1,0);function Is(n,e,t,a,s,o,i,l=new W){const r=ve((t-ue(e,1)*.04)/(.16+n.height*.08)),c=.42+n.height*.32,d=_s(ve((t-c)/.22));if(r<=0||d>=1)return l.identity();const h=ue(e,2)*Math.PI*2,v=.1+ue(e,3)*.3,w=new C(i.x+Math.cos(h)*v,o,i.z+Math.sin(h)*v),S=new C(Math.cos(h*3),0,Math.sin(h*3)),P=new O().setFromUnitVectors(s,S),p=1-(1-r)**2,M=new C(Pe.lerp(a.x,w.x,p),Pe.lerp(a.y,w.y,r*r),Pe.lerp(a.z,w.z,p)),T=new O().slerp(P,r);if(r>=1&&d<=0){const k=ue(e,1)*.04+.16+n.height*.08,z=ve((t-k)/.09),u=ve((t-c+.1)/.1);M.y+=Math.sin(z*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*u,T.premultiply(new O().setFromAxisAngle(lt,Math.sin(t*150+e)*.16*u))}if(d>0){const k=Math.sin(d*Math.PI),z=k*.16;M.lerp(a,d),M.x+=Math.cos(h+d*Math.PI*1.5)*z,M.z+=Math.sin(h+d*Math.PI*1.5)*z,M.y+=k*.12,T.slerp(new O,d),T.premultiply(new O().setFromAxisAngle(lt,k*1.4))}return l.makeRotationFromQuaternion(T).setPosition(M).multiply(new W().makeTranslation(-a.x,-a.y,-a.z))}const Rs=14;class ha extends ks{constructor(){super();b(this,"shattered",new Map);b(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const a=t.find(o=>o.type===Rs),s=a&&this.actors.get(a.uid);s==null||s.root.traverse(o=>{o instanceof ke&&this.shatter(o)})}renderFrame(t,...a){var s;for(const{monster:o,revival:i}of t){const l=(s=this.actors.get(o.uid))==null?void 0:s.root,r=this.revivals.get(o.uid);if(r&&(i===void 0||r.root!==l)&&this.finish(o.uid,r),i===void 0||!l)continue;const c=this.revivals.get(o.uid)??this.begin(o.uid,l);c.progress=i}super.renderFrame(t,...a)}dispose(){for(const[t,a]of this.revivals)this.finish(t,a);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let a=this.shattered.get(t.geometry);return a||(a=zs(t),this.shattered.set(t.geometry,a)),a}begin(t,a){const s=[];a.traverse(l=>{l instanceof ke&&s.push(l)});const o=s.map(l=>{const r=this.shatter(l),c=new ke(r.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=r.geometry.boundingSphere.clone(),c.bind(new fo(r.shards.map(()=>new xt),r.shards.map(()=>new W)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:r}}),i={root:a,progress:0,parts:o};return this.revivals.set(t,i),i}finish(t,a){for(const{body:s,loose:o}of a.parts)s.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:a,parts:s}){const o=t.getWorldPosition(new C),i=new W,l=new W,r=new W,c=new C,d=new C;for(const{body:h,loose:v,model:w}of s)w.shards.forEach((S,P)=>{i.multiplyMatrices(h.skeleton.bones[S.boneIndex].matrixWorld,h.skeleton.boneInverses[S.boneIndex]),l.multiplyMatrices(i,h.bindMatrix),c.copy(S.center).applyMatrix4(l),d.copy(S.axis).transformDirection(l);const p=o.y+S.halfThickness*l.getMaxScaleOnAxis();Is(S,P,a,c,d,p,o,r),v.skeleton.bones[P].matrixWorld.multiplyMatrices(r,i)})}}export{ha as MapMonsterRenderer};

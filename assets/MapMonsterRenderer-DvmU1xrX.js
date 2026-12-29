var Pt=Object.defineProperty;var kt=(n,e,t)=>e in n?Pt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var M=(n,e,t)=>kt(n,typeof e!="symbol"?e+"":e,t);import{W as zt}from"./three.module-IGhG0z_l.js";import{c as mt,G as Ct}from"./GLTFLoader-CAImxAtH.js";import{MeshoptDecoder as Tt}from"./meshopt_decoder.module-BvwdjiD3.js";import{m as Ce,p as Et}from"./assets-Bk54BOIk.js";import{aC as _t,aD as Rt,aE as It}from"./index-CJzitzRi.js";import{l as Ft}from"./modelLoader-DUJnTrHV.js";import{M as Lt,ak as ue,ah as Te,al as Ht,a8 as Ut,am as Nt,an as Bt,ao as qe,ap as Ot,aq as Vt,a5 as Gt,a6 as Dt,ar as Wt,as as Xt,b as qt,c as Zt,m as Ze}from"./animationPlayback-eYBKJcgs.js";import{M as Kt}from"./modelSizing-DFOVzekW.js";import{a7 as Me,t as be,ah as Ve,ai as ee,n as Q,b3 as pt,V as C,K as vt,y as Ge,a_ as Ke,b4 as jt,b5 as Yt,a$ as $t,z as Se,i as me,o as K,X as Qt,aR as Jt,H as oe,b6 as ut,a4 as gt,a1 as eo,ac as yt,x as Ae,a as ne,F,B as De,a8 as J,a2 as D,ag as O,I as B,k as xe,a6 as Be,b7 as to,v as je,r as wt,A as xt,f as Ye,g as $e,C as oo,S as Mt,Q as so,al as io,aj as Qe,E as ao,e as Je,m as Oe,d as et,aN as tt,L as ro,q as no,b8 as ot,$ as st,aO as lo,ar as co,b as ho,b9 as fo,M as Ee,ba as bt,aX as _e,aY as mo}from"./three.core-CbFgnTl8.js";import{T as po}from"./TerrainDepthMask-yBAPxCqb.js";import{M as vo}from"./DungeonTerrainRenderer-522pbzrw.js";import"./BufferGeometryUtils-TwX9ZC4u.js";import"./index-L1TL11xc.js";import"./presentation-CBI0xkVA.js";import"./items-DJpYXBnV.js";import"./dungeonStones-CCt89z8F.js";import"./pickupPolicy-BeTAkryB.js";import"./approachLessons-DowjuhCq.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-DnGURv8R.js";import"./stone-fUZsvwW9.js";import"./audio-D0Mihxp2.js";import"./index-Cduo24Sf.js";import"./monsterLootV2-CyvddyPX.js";import"./chestPool-DDDAfwpO.js";import"./chronoStriker-BOuZ2vvj.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-CrW8iqqg.js";import"./actorGrass-1WUA_KMG.js";const uo={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],12:[0,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07],13:[0,-.11,-.1,-.11,-.11,-.11,-.11,-.11,-.11,-.11,-.11],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],20:[0,-.09,-.09,-.1,-.1,-.1,-.1,-.1,-.09,-.09,-.09],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],35:[0,-.11,-.12,-.11,-.11,-.11,-.1,-.1,-.1,-.1,-.1],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],44:[0,0,-.01,-.03,-.04,-.06,-.08,-.09,-.11,-.12,-.12],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],71:[0,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13],75:[0,0,0,0,0,0,-.05,-.07,-.08,-.09,-.09],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],95:[0,-.07,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],100:[0,0,0,0,-.01,-.04,-.09,-.11,-.12,-.13,-.14],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,-.01,-.1,-.12,-.13,-.13],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,-.02,-.04,-.05,-.07,-.08,-.09,-.1,-.1],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],191:[0,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},go=uo;function yo(n,e){const t=go[n];if(!t)return 0;const s=Math.max(0,Math.min(1,e))*(t.length-1),i=Math.min(t.length-2,Math.floor(s));return t[i]+(t[i+1]-t[i])*(s-i)}const wo=Math.PI*1.5,xo="YXZ";function Mo(n,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(n),offsetZ:t*Math.cos(n)}}const I=`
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
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const se=I+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,So=I+`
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
`,Ao=I+`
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
`,Po=I+`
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
`,ko=I+`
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
`,zo=I+`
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
`,it=I+`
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
`,at=I+`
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
`,Re=I+`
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
`,Ie=I+`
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
`,_o=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,Ro=I+`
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
`,Fo=I+`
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
`,Ho=I+`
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
`,No=I+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,Bo=I+`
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
`,Oo=I+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,Vo=I+`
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
`,Wo=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Xo=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,qo=I+`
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
`,St={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Zo(n,e){const t=Math.max(0,Math.min(1,e));return n==="parry"||n==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const X=-3;function Pe(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ko(){const n=Pe(71),e=[],t=[],s=[],i=[],o=[],a=(r,c,d,h,v,x)=>{const b=new J(h*.72,h,d*.74,6,3).translate(0,d*.37,0),P=new ee(h*.72,d*.26,6,1).translate(0,d*.87,0),p=Math.atan2(c,r),A=n(),T=new D().makeRotationAxis(new C(Math.sin(p),0,-Math.cos(p)),v).multiply(new D().makeRotationY(n()*Math.PI));for(const z of[b,P]){const _=z.toNonIndexed().applyMatrix4(T),u=_.getAttribute("position");_.computeVertexNormals();const f=_.getAttribute("normal");for(let g=0;g<u.count;g+=3){const w=[0,0,0];for(let y=g;y<g+3;y++)w[0]+=u.getX(y)/3,w[1]+=u.getY(y)/3,w[2]+=u.getZ(y)/3;const m=n();for(let y=g;y<g+3;y++)e.push(u.getX(y),u.getY(y),u.getZ(y)),t.push(f.getX(y),f.getY(y),f.getZ(y)),s.push(r,0,c),i.push(w[0],w[1],w[2]),o.push(x,A,m)}_.dispose(),z.dispose()}};for(let r=0;r<9;r++){const c=r/9*Math.PI*2+n()*.35,d=Math.sin(c)>.35;a(Math.cos(c)*.36,Math.sin(c)*.34,(d?.34:.8)+n()*.22,.075+n()*.05,.12+n()*.2,n()*.07)}for(let r=0;r<12;r++){const c=n()*Math.PI*2,d=.44+n()*.14;a(Math.cos(c)*d,Math.sin(c)*d,.12+n()*.17,.03+n()*.03,.35+n()*.4,.05+n()*.1)}const l=new ne;return l.setAttribute("position",new F(e,3)),l.setAttribute("normal",new F(t,3)),l.setAttribute("aBase",new F(s,3)),l.setAttribute("aCentre",new F(i,3)),l.setAttribute("aInfo",new F(o,3)),l}function jo(){const n=Pe(97),e=[],t=[],s=[],i=[],o=.19;for(const[l,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new De(o,o,o*.8,2,2,2),d=c.toNonIndexed().translate(l*o,r*o,0),h=d.getAttribute("position"),v=d.getAttribute("normal");for(let x=0;x<h.count;x+=3){const b=[0,0,0],P=[n(),n(),n()];for(let p=x;p<x+3;p++)b[0]+=h.getX(p)/3,b[1]+=h.getY(p)/3,b[2]+=h.getZ(p)/3;for(let p=x;p<x+3;p++)e.push(h.getX(p),h.getY(p),h.getZ(p)),t.push(v.getX(p),v.getY(p),v.getZ(p)),s.push(...b),i.push(...P)}d.dispose(),c.dispose()}const a=new ne;return a.setAttribute("position",new F(e,3)),a.setAttribute("normal",new F(t,3)),a.setAttribute("aCentre",new F(s,3)),a.setAttribute("aInfo",new F(i,3)),a}function Yo(){const n=Pe(113),e=[],t=[],s=[],i=[],o=[],a=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,r=[0,.42,.84,1],c=a.length,d=r.map((p,A)=>a.map(()=>A===1?[(n()-.5)*.11,(n()-.5)*.11]:[0,0])),h=(p,A)=>{const[T,z]=a[A%c],[_,u]=d[p][A%c],f=r[p];return new C(T*f+_,z*f+u,.11*(1-f*f))},v=(p,A,T,z)=>{const _=p.map(f=>new C(f.x,f.y,f.z-l)),u=(f,g,w,m)=>{const y=new C().subVectors(g,f).cross(new C().subVectors(w,f)).normalize();[f,g,w].forEach((S,k)=>{e.push(S.x,S.y,S.z),t.push(y.x,y.y,y.z),s.push(z.x,z.y,z.z),i.push(...T),o.push(m[k])})};for(let f=1;f<p.length-1;f++)u(p[0],p[f],p[f+1],[A[0],A[f],A[f+1]]),u(_[0],_[f+1],_[f],[A[0],A[f+1],A[f]]);for(let f=0;f<p.length;f++){const g=(f+1)%p.length;u(p[f],_[f],_[g],[A[f],A[f],A[g]]),u(p[f],_[g],p[g],[A[f],A[g],A[g]])}};for(let p=0;p<c;p+=2)v([h(0,0),h(1,p+2),h(1,p+1),h(1,p)],[0,r[1],r[1],r[1]],[n(),n(),n()],h(1,p+1).multiplyScalar(.6));let x=[],b=new C;for(let p=1;p<=c;p++)p%2&&(x=[n(),n(),n()],b=h(2,p+1).lerp(h(1,p+1),.4)),v([h(1,p),h(1,p+1),h(2,p+1),h(2,p)],[r[1],r[1],r[2],r[2]],x,b),v([h(2,p),h(2,p+1),h(3,p+1),h(3,p)],[r[2],r[2],1,1],x,b);const P=new ne;return P.setAttribute("position",new F(e,3)),P.setAttribute("normal",new F(t,3)),P.setAttribute("aCentre",new F(s,3)),P.setAttribute("aInfo",new F(i,3)),P.setAttribute("aRim",new F(o,1)),P}function $o(){const n=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new ut(new gt(n.map(([t,s])=>new eo(t,s))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function $(n,e,t){const s=new yt,i=Pe(t);s.index=n.index;for(const o of["position","normal","uv"])n.getAttribute(o)&&s.setAttribute(o,n.getAttribute(o));return s.setAttribute("aSeed",new Ae(Float32Array.from({length:e*4},i),4)),s.setAttribute("aIndex",new Ae(Float32Array.from({length:e},(o,a)=>a/e),1)),s.instanceCount=e,s}function Qo(){const e=[],t=[],s=[];for(let o=0;o<=48;o++){const a=o/48,l=(a-.5)*Math.PI*1.15,r=Math.sin(a*Math.PI),c=.94,d=c-.03-.3*Math.pow(r,.8);for(const[h,v]of[[d,0],[c,1]])e.push(Math.sin(l)*h,0,Math.cos(l)*h),t.push(a,v);if(o<48){const h=o*2;s.push(h,h+1,h+2,h+1,h+3,h+2)}}const i=new ne;return i.setAttribute("position",new F(e,3)),i.setAttribute("uv",new F(t,2)),i.setIndex(s),i}class Jo{constructor(e){M(this,"active",new Map);M(this,"idle",[]);M(this,"shown",new Set);M(this,"shapes",[]);M(this,"geometry");this.scene=e;const t=new Me(1,1),s=new be(1,3),i=new Ve(.052,.019,8,18);i.scale(1.45,1,1);const o=new ee(.042,.46,6),a=$o();this.shapes.push(t,s,i,o,a),this.geometry={ice:Ko(),ground:new Me(2,2).rotateX(-Math.PI/2),quad:t,smoke:$(t,16,5),sparks:$(t,90,11),snow:$(t,46,23),bubbles:$(s,22,31),chain:$(i,44,41),slash:Qo(),cross:jo(),shield:Yo(),spikes:$(o,9,53),letters:$(a,3,61)}}build(e){const t={uT:{value:0},uToward:{value:new C(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new pt}},s=new Q,i=[],o=(c,d,h,v,{own:x={},glow:b=!1,side:P=Se,depthWrite:p=!1,defines:A={}}={})=>{const T=new Ge({...v===X?{vertexShader:d,fragmentShader:h}:bo(d,h),uniforms:{...t,...x},defines:A,transparent:!0,depthWrite:p,side:P,...b?{blending:$t,blendSrc:Yt,blendDst:Ke,blendSrcAlpha:jt,blendDstAlpha:Ke}:{}}),z=new me(c,T);return z.frustumCulled=!1,z.userData.order=v,s.add(z),i.push(T),z},a=c=>({value:new K().setHex(c,Qt)}),l=(c,d,h,v,x)=>o(this.geometry.smoke,Co,To,x,{own:{uDark:a(c),uLight:a(d),uStrength:{value:v}},defines:{SMOKE_SHAPE:String(h)}}),r=(c,d,h,v)=>o(this.geometry.sparks,Re,Ie,v,{own:{uHot:a(c),uCool:a(d)},glow:!0,defines:{SPARK_SHAPE:String(h)}});return e==="freeze"?(o(this.geometry.ground,se,So,X),o(this.geometry.ice,it,at,1,{side:Jt}),o(this.geometry.ice,it,at,2,{side:oe}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,Re,Ie,4,{own:{uHot:a(16777215),uCool:a(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,se,Ao,X),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,Eo,_o,3,{side:oe})):e==="silence"?(o(this.geometry.ground,se,Po,X,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Vo,Go,2,{side:oe,depthWrite:!0}),r(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,se,Ho,X,{glow:!0}),o(this.geometry.shield,Fo,Lo,2,{side:Se,depthWrite:!0}),r(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,se,ko,X,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,Ro,Io,2,{side:oe,depthWrite:!0}),o(this.geometry.spikes,Uo,No,3,{side:oe,depthWrite:!0}),r(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,se,zo,X),l(1711174,8357592,5,.34,1),o(this.geometry.snow,Re,Ie,2,{own:{uHot:a(16777215),uCool:a(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,Bo,Oo,3,{side:oe,depthWrite:!0})):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Do,Wo,2,{own:{uHot:a(16774106),uCool:a(16751164)},glow:!0}),r(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Xo,qo,2,{glow:!0}),r(16769712,16728594,1,3)),{cue:e,group:s,uniforms:t,materials:i}}update(e,t){var l,r,c,d;let s=this.active.get(e.key);if(!s){const h=this.idle.findIndex(v=>v.cue===e.cue);s=h>=0?this.idle.splice(h,1)[0]:this.build(e.cue),this.active.set(e.key,s)}this.shown.add(e.key);const{group:i,uniforms:o}=s;i.parent||this.scene.add(i),i.position.set(t.x,0,t.z),i.scale.setScalar(e.size);for(const h of i.children){const v=h.userData.order;h.renderOrder=t.renderOrder+v*.001,h.visible=v!==X||e.half!=="front",v===X&&h.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((r=e.ground)==null?void 0:r.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const a=o.uToward.value;a.set(((c=e.toward)==null?void 0:c.x)??0,0,(((d=e.toward)==null?void 0:d.y)??1)*t.rowDepth),a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize()}prune(e){for(const[t,s]of this.active)if(!this.shown.has(t)&&(s.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(s);else for(const i of s.materials)i.dispose();this.shown.clear()}warm(e,t){const s=Object.keys(St).map(o=>this.build(o)),i=new vt;for(const{group:o}of s)i.add(o);e.compile(i,t);for(const o of s)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const ge={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620},volley:{muzzleReach:.45,muzzleHeight:.45,hitHeight:.56,impactMs:260},arrow:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.58,impactMs:240},harpoon:{muzzleReach:.4,muzzleHeight:.5,hitHeight:.56,impactMs:260},shard:{muzzleReach:.3,muzzleHeight:.6,hitHeight:.58,impactMs:320},orb:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.6,impactMs:340},star:{muzzleReach:.35,muzzleHeight:.5,hitHeight:.6,impactMs:340},fireball:{muzzleReach:.45,muzzleHeight:.6,hitHeight:.6,impactMs:360},flame:{muzzleReach:.45,muzzleHeight:.35,hitHeight:.5,impactMs:380}},q=n=>Math.max(0,Math.min(1,n)),E=(n,e)=>{const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Fe=220,he=96,ie=8,es=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,ts=`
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
}`;function ke(n){const e=[],t=[],s=[],i=new K;for(const[a,l]of n){const r=a.index?a.toNonIndexed():a;r.computeVertexNormals(),e.push(...r.attributes.position.array),t.push(...r.attributes.normal.array),i.setHex(l);for(let c=0;c<r.attributes.position.count;c++)s.push(i.r,i.g,i.b);r.dispose(),a.dispose()}const o=new ne;return o.setAttribute("position",new F(e,3)),o.setAttribute("normal",new F(t,3)),o.setAttribute("color",new F(s,3)),o}function os(){const n=[[new J(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new ee(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new J(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new J(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new De(.006,.058,.12).translate(0,.042,-.375);n.push([t.rotateZ(e*Math.PI*2/3),11680298])}return ke(n).scale(1.25,1.25,1.15)}function ss(){const n=[[new J(.015,.015,.42,6).rotateX(Math.PI/2).translate(0,0,-.28),16050904],[new ee(.036,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),16777215]];for(let e=0;e<3;e++)n.push([new De(.006,.034,.11).translate(0,.03,-.43).rotateZ(e*Math.PI*2/3),16777215]);return ke(n).scale(1.2,1.2,1.1)}function is(){const n=[[new J(.018,.024,.5,7).rotateX(Math.PI/2).translate(0,0,-.34),15764074],[new ee(.04,.15,5).rotateX(Math.PI/2).translate(0,0,-.075),14677247]];for(const e of[-1,1])n.push([new ee(.018,.13,4).rotateX(-Math.PI/2).rotateY(e*.5).translate(e*.045,0,-.17),14677247]);return ke(n).scale(1.2,1.2,1.1)}function as(){const n=new gt;for(let e=0;e<10;e++){const t=e*Math.PI/5+Math.PI/2,s=e%2?.055:.13;n[e?"lineTo":"moveTo"](Math.cos(t)*s,Math.sin(t)*s)}return new ut(n,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02)}function rs(){return ke([[new be(.1,3),4868429],[new Ve(.099,.007,6,28),1512986],[new J(.02,.02,.012,10).translate(0,.099,0),1512986]])}const ns=new K(16777215);function ls(){return new Ge({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:"varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vNormal2 = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-p.xyz); vTint = instanceColor; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { float facing = max(0.0, dot(normalize(vNormal2), normalize(vView))); float level = max(vTint.r, max(vTint.g, vTint.b)); float cover = pow(facing, 2.4) * sqrt(level); gl_FragColor = vec4(vTint / max(level, 0.001), 1.0);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * 0.75);
}`})}class cs{constructor(e){M(this,"balls");M(this,"quarrels");M(this,"wakes");M(this,"arrows");M(this,"harpoons");M(this,"shards");M(this,"cores");M(this,"stars");M(this,"halos");M(this,"solids");M(this,"chips");M(this,"sparks");M(this,"puffs");M(this,"place");M(this,"look");M(this,"meshes");M(this,"clouds",[]);M(this,"matrix",new D);M(this,"turn",new O);M(this,"roll",new O);M(this,"size",new C);M(this,"tint",new K);const t=o=>new wt({flatShading:!1,...o});this.balls=new B(rs(),t({vertexColors:!0,metalness:.55,roughness:.42}),ie),this.quarrels=new B(os(),t({vertexColors:!0,metalness:.15,roughness:.55}),ie),this.wakes=new B(new ee(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new xe({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),ie),this.arrows=new B(ss(),t({vertexColors:!0,metalness:.1,roughness:.6}),ie),this.harpoons=new B(is(),t({vertexColors:!0,metalness:.15,roughness:.5}),ie),this.shards=new B(new Be(1),t({metalness:.1,roughness:.18,flatShading:!0,emissive:2906746}),he),this.cores=new B(new be(1,2),new xe({color:16777215}),he),this.stars=new B(as(),t({metalness:.2,roughness:.4,emissive:6965760}),ie),this.halos=new B(new be(1,3),ls(),he),this.chips=new B(new to(1),t({metalness:.2,roughness:.75,flatShading:!0}),he),this.sparks=new B(new Be(1),new xe({color:16777215}),he);const s=new Me(1,1),i=new yt;i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv),this.place=new Ae(new Float32Array(Fe*4),4).setUsage(je),this.look=new Ae(new Float32Array(Fe*4),4).setUsage(je),i.setAttribute("aPlace",this.place),i.setAttribute("aLook",this.look),this.puffs=new me(i,new Ge({vertexShader:es,fragmentShader:ts,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks,this.arrows,this.shards,this.cores,this.stars,this.halos])o.setColorAt(0,this.tint.setHex(16777215));this.solids=[this.balls,this.quarrels,this.wakes,this.arrows,this.harpoons,this.shards,this.cores,this.stars,this.halos,this.chips,this.sparks],this.meshes=[...this.solids,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const a of this.solids)a.count=0;this.clouds.length=0;let s;const i=t.splitZ??0,o=a=>!t.half||t.half==="back"==a.z<i;for(const a of e){const l=ge[a.kind];if(a.ageMs<0||a.ageMs>a.flightMs+l.impactMs)continue;const r=t.project(a.from.x,a.from.y),c=t.project(a.to.x,a.to.y),d=Math.hypot(c.x-r.x,c.z-r.z)||1,h=Math.min(l.muzzleReach,d*.45),v=new C((c.x-r.x)/d,0,(c.z-r.z)/d),x=new C(r.x,a.muzzleHeight??l.muzzleHeight,r.z).addScaledVector(v,h),b=new C(c.x,l.hitHeight,c.z).addScaledVector(v,-.12),P=b.clone().sub(x),p=P.length(),A=P.clone().divideScalar(p||1),T=a.ageMs/Math.max(1,a.flightMs),z=a.ageMs-a.flightMs,_=q(z/l.impactMs),u=!!a.reducedMotion;if(a.kind!=="bolt"&&a.kind!=="cannonball"){const f=this.spell(a,x,b,P,A,T,z,_,u,o);f&&f.intensity>((s==null?void 0:s.intensity)??0)&&(s=f);continue}if(z<0){const f=x.clone().addScaledVector(P,T);if(this.turn.setFromUnitVectors(new C(0,0,1),A),o(f))if(a.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new C(0,0,1),T*5)),this.add(this.quarrels,f,this.turn,1);const g=Math.min(.9,p*T-.3);g>0&&this.add(this.wakes,f.clone().addScaledVector(A,-.5),this.turn,this.size.set(1,1,g))}else this.add(this.balls,f,this.turn.multiply(this.roll.setFromAxisAngle(new C(1,0,0),T*11)),1)}if(a.kind==="cannonball"){this.muzzleSmoke(x,v,a.ageMs,u,o);for(let m=0;m<(u?6:34);m++){const y=(m+.5)/(u?6:34)*a.flightMs,S=a.ageMs-y;if(S<0||S>240)continue;const k=S/240,L=x.clone().addScaledVector(P,y/a.flightMs);L.y+=k*.1+(E(m,1)-.5)*(.04+k*.16),L.z+=(E(m,20)-.5)*.05,this.cloud(L,.045+E(m,21)*.06+k*.1,q(.75-k*5),(1-k)**1.6*(.2+E(m,22)*.3),m+.3,.42,o)}z>=0&&this.explode(b,_,u,o);const f=q(1-a.ageMs/90),g=z>=0?Math.pow(1-_,3):0,w=Math.max(f*9,g*14)*(u?.4:1);if(w>((s==null?void 0:s.intensity)??0)){const m=g*14>f*9?b:x;s={x:m.x,y:m.y+.25,z:m.z+.3,intensity:w}}}else z>=0&&this.splinter(b,A,_,u,o)}return this.commit(t.renderOrder),s}spell(e,t,s,i,o,a,l,r,c,d){const h=this.tint.set(e.color??"#ffffff").getHex(),v=new C(0,0,1),x=r*ge[e.kind].impactMs/1e3,b=l<0,P=t.clone().addScaledVector(i,Math.min(1,a));if(e.kind==="arrow"||e.kind==="harpoon"||e.kind==="volley"){const u=e.kind==="arrow"?this.arrows:e.kind==="harpoon"?this.harpoons:this.quarrels,f=e.kind==="volley"?3:1,g=new C(-o.z,0,o.x);if(b)for(let w=0;w<f;w++){const m=a-w*.16;if(m<0)continue;const y=t.clone().addScaledVector(i,m).addScaledVector(g,(w-(f-1)/2)*.13);if(!d(y))continue;this.turn.setFromUnitVectors(v,o).multiply(this.roll.setFromAxisAngle(v,m*6+w)),this.add(u,y,this.turn,f>1?.72:1,e.kind==="arrow"?h:void 0);const S=Math.min(.8,i.length()*m-.3);S>0&&this.add(this.wakes,y.clone().addScaledVector(o,-.45),this.turn,this.size.set(.8,.8,S))}e.kind!=="volley"&&!c&&this.motes(e,t,i,h,12,d),b||this.splinter(s,o,r,c,d);return}if(e.kind==="shard"){if(b)for(let u=0;u<3;u++){const f=a-u*.1,g=t.clone().addScaledVector(i,f);if(f<0||!d(g))continue;g.y+=Math.sin(u*2.1)*.07,g.z+=Math.cos(u*2.1)*.05,this.turn.setFromUnitVectors(v,o).multiply(this.roll.setFromAxisAngle(v,f*9+u));const w=u?.7:1;this.add(this.shards,g,this.turn,this.size.set(.045*w,.045*w,.17*w),h)}if(c||this.motes(e,t,i,h,14,d),!b){for(let u=0;u<(c?4:12);u++){const f=this.thrown(s,u,x,2.1);if(!d(f))continue;this.turn.setFromAxisAngle(new C(E(u,14)-.5,E(u,15)-.5,.4).normalize(),u+x*12);const g=.032*(.6+E(u,17))*q((1-r)*3);this.add(this.shards,f,this.turn,this.size.set(g*.6,g*.6,g*1.9),h)}this.glow(s,.14+r*.22,h,(1-r)**2*.8,d)}return}if(e.kind==="orb"||e.kind==="star"){if(b&&d(P)){const u=c?1:1+Math.sin(e.ageMs/28)*.08;e.kind==="star"?(this.turn.setFromAxisAngle(new C(0,0,1),a*9).multiply(this.roll.setFromAxisAngle(new C(0,1,0),Math.sin(a*6)*.5)),this.add(this.stars,P,this.turn,1.15,h)):this.add(this.cores,P,this.turn.identity(),.055*u,this.tint.set(h).lerp(ns,.75).getHex()),this.glow(P,.17*u,h,1,d);for(let f=1;f<(c?3:8);f++){const g=a-f*.055;g>0&&this.glow(t.clone().addScaledVector(i,g),.15*(1-f/9),h,.55*(1-f/9),d)}}c||this.motes(e,t,i,h,16,d),b||(this.glow(s,.16+(1-(1-r)**3)*.3,h,(1-r)**1.6,d),c||this.scatter(s,o.clone().multiplyScalar(-.8),x,r,16,2,d,[h,16777215]));return}const p=e.kind==="flame",A=c?10:p?60:30,T=p?e.flightMs+130:e.flightMs,z=p?e.flightMs:1;for(let u=0;u<A;u++){const f=(u+.5)/A*T,g=e.ageMs-f,w=p?e.flightMs+90:210;if(g<0||g>w)continue;const m=g/w,y=p?Math.min(1,g/z):f/e.flightMs,S=t.clone().addScaledVector(i,y),k=p?.02+y*.16:.05+m*.06;S.x+=(E(u,1)-.5)*k,S.y+=(E(u,2)-.5)*k+m*.08,S.z+=(E(u,3)-.5)*k,this.cloud(S,p?.045+y*.12+E(u,4)*.03:.1*(1-m*.5),q(1.05-m*(p?.75:1.1)),(1-m)**.8*.85,u+.2,.3,d)}if(!p&&b)for(let u=0;u<5;u++){const f=P.clone();f.x+=(E(u,5)-.5)*.07,f.y+=(E(u,6)-.5)*.07,this.cloud(f,.11,1,.95,u+.6,.3,d)}if(!b){const u=1-(1-r)**3;for(let f=0;f<(c?5:14);f++){const g=f*2.399,w=(.06+E(f,8)*.2)*u,m=new C(s.x+Math.cos(g)*w,s.y-.12+E(f,7)*.3*u+r*.2,s.z+Math.sin(g)*w);this.cloud(m,.08+E(f,9)*.05+.05*u,q(1-r*1.5),(1-r)**1.3*.85,f+.9,.25,d)}c||this.scatter(s,new C,x,r,12,2.2,d)}const _=(b?5:8*(1-r)**2)*(c?.4:1);return{x:P.x,y:P.y+.2,z:P.z+.3,intensity:_}}motes(e,t,s,i,o,a){for(let l=0;l<o;l++){const r=(l+.5)/o,c=e.ageMs-r*e.flightMs;if(c<0||c>260)continue;const d=c/260,h=t.clone().addScaledVector(s,r);h.x+=(E(l,30)-.5)*.12,h.y+=(E(l,31)-.5)*.14-d*.06,h.z+=(E(l,32)-.5)*.1,this.glow(h,.032*(1-d*.6),i,1-d,a)}}glow(e,t,s,i,o){i>.01&&o(e)&&this.add(this.halos,e,this.turn.identity(),t,this.tint.set(s).multiplyScalar(i).getHex())}muzzleSmoke(e,t,s,i,o){const a=s/420;if(a>=1)return;const l=1-Math.pow(1-a,3),r=new C(-t.z,0,t.x);for(let c=0;c<(i?4:12);c++){const d=e.clone().addScaledVector(t,.02+(.1+E(c,2)*.38)*l).addScaledVector(r,(E(c,3)-.5)*.34*l);d.y+=(E(c,4)-.4)*.2*l+a*.16,this.cloud(d,.06+E(c,5)*.04+.12*l,q(1-s/90),.85*(1-a),c,.36+E(c,6)*.16,o)}}explode(e,t,s,i){const o=1-Math.pow(1-t,4),a=s?8:26;for(let r=0;r<a;r++){const c=r*2.399,d=E(r,7),h=(.12+E(r,8)*.34)*o,v=new C(e.x+Math.cos(c)*h,e.y-.22+d*.5*o+t*.3,e.z+Math.sin(c)*h);this.cloud(v,.09+E(r,9)*.06+.11*o,q(.98-t*(2.4+d*1.4)),Math.min(1,(1-t)*1.5)*.9,r+.7,.2+E(r,10)*.18,i)}const l=t*ge.cannonball.impactMs/1e3;this.debris(e,l,t,s?5:16,2.6,[3091242,5720122],.03,i),s||this.scatter(e,new C,l,t*2.2,14,3.4,i)}splinter(e,t,s,i,o){const a=s*ge.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,a,s,i?3:9,1.5,[10119740,7030054],.022,o,l),i||this.scatter(e,l,a,s*1.5,8,1.7,o);for(let r=0;r<4;r++){const c=e.clone().addScaledVector(t,-.06-E(r,11)*.16*s);c.x+=(E(r,12)-.5)*.2*s,c.y+=(E(r,13)-.4)*.22*s,this.cloud(c,.05+.08*s,0,(1-s)*.4,r+.1,.72,o)}}debris(e,t,s,i,o,a,l,r,c){for(let d=0;d<i;d++){const h=this.thrown(e,d,t,o,c);if(!r(h))continue;this.turn.setFromAxisAngle(new C(E(d,14)-.5,E(d,15)-.5,.4).normalize(),d+t*(9+E(d,16)*14));const v=l*(.6+E(d,17))*q((1-s)*3);this.add(this.chips,h,this.turn,this.size.set(v,v*.7,v*1.7),a[d%a.length])}}scatter(e,t,s,i,o,a,l,r=[16757575,16773312]){if(!(i>=1))for(let c=0;c<o;c++){const d=this.thrown(e,c+40,s,a,t);if(!l(d))continue;const h=d.clone().sub(this.thrown(e,c+40,Math.max(0,s-.02),a,t));h.lengthSq()<1e-8&&h.set(0,1,0),this.turn.setFromUnitVectors(new C(0,0,1),h.normalize());const v=.009*(1-i);this.add(this.sparks,d,this.turn,this.size.set(v,v,.055*(1-i*.6)),r[c%3?0:1])}}thrown(e,t,s,i,o){const a=t*2.399,l=i*(.4+E(t,18)*.6),r=(1-Math.exp(-4*s))/4,c=new C(e.x+(Math.cos(a)*l+((o==null?void 0:o.x)??0))*r,e.y+l*E(t,19)*1.3*r-3.2*s*s,e.z+(Math.sin(a)*l+((o==null?void 0:o.z)??0))*r);return c.y=Math.max(.02,c.y),c}cloud(e,t,s,i,o,a,l){i>.01&&this.clouds.length<Fe&&l(e)&&this.clouds.push({at:e,radius:t,heat:s,alpha:i,seed:o,grey:a})}add(e,t,s,i,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,s,typeof i=="number"?this.size.setScalar(i):i)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of this.solids)t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,s)=>t.at.z-s.at.z),this.clouds.forEach((t,s)=>{this.place.setXYZW(s,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(s,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,s){for(const i of this.meshes)i.visible=!0;e.compile(s,t);for(const i of this.meshes)i.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof B&&e.dispose()}}const Le=7,rt="#b46bff",hs=.7,ds=.4,fs=.35;function He(n,e){const t=document.createElement("canvas");t.width=n,t.height=n;const s=t.getContext("2d");s&&e(s,n);const i=new oo(t);return i.colorSpace=Mt,i}function ms(n,e){const t=e/2,s=e*.36;n.clearRect(0,0,e,e),n.translate(t,t),n.shadowColor=rt,n.shadowBlur=e*.04,n.strokeStyle=rt,n.lineWidth=e*.03,n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.stroke(),n.strokeStyle="#ecd6ff",n.lineWidth=e*.012,n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.stroke();const i=s-e*.07,o=s+e*.12,a=e*.04,l=s+e*.01;for(let r=0;r<4;r++)n.save(),n.rotate(r*Math.PI/2),n.beginPath(),n.moveTo(0,-o),n.lineTo(a,-l),n.lineTo(0,-i),n.lineTo(-a,-l),n.closePath(),n.fillStyle="#a45cff",n.fill(),n.lineWidth=e*.01,n.strokeStyle="#f2e2ff",n.stroke(),n.restore()}function ps(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.beginPath(),n.moveTo(e*.5,e*.04),n.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),n.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),n.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),n.fill()}function vs(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}const Ue={transparent:!0,depthWrite:!1,blending:xt,toneMapped:!1};class us{constructor(e){M(this,"fx",new Map);M(this,"textures");M(this,"markerGeometry",new Me(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:He(256,ms),wisp:He(128,ps),glow:He(128,vs)}),this.textures}create(e){const t=this.ensureTextures(),s=new Q,i=new me(this.markerGeometry,new xe({map:t.marker,...Ue}));i.position.y=.02;const o=new Ye(new $e({map:t.glow,...Ue})),a=Array.from({length:Le},()=>new Ye(new $e({map:t.wisp,...Ue})));s.add(i,o,...a),this.scene.add(s);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const r={group:s,marker:i,glow:o,wisps:a,phase:l%1e3/1e3};return this.fx.set(e,r),r}update(e,t){const s=this.fx.get(e)??this.create(e),{x:i,z:o,renderOrder:a,width:l,alpha:r,now:c}=t,d=Math.max(t.height,l*.95,.7),h=c/1e3+s.phase*10;s.group.visible=r>0,s.group.position.set(i,0,o);const v=Math.max(1.15,l*1.5),x=.8+.2*Math.sin(h*2.4);s.marker.scale.setScalar(v),s.marker.rotation.y=h*.5,s.marker.renderOrder=a-.6,s.marker.material.opacity=r*x*hs,s.glow.position.set(0,d*.5,0),s.glow.scale.setScalar(Math.max(l,d)*1.7*(.95+.05*Math.sin(h*3))),s.glow.renderOrder=a-.5,s.glow.material.opacity=r*ds*(.6+.25*Math.sin(h*1.7)),s.wisps.forEach((b,P)=>{const p=.55+P%3*.12,A=(h*p+P/Le)%1,T=P/Le*Math.PI*2+h*.6,z=l*.36*(1-A*.35),_=Math.sin(Math.PI*A);b.position.set(Math.cos(T)*z,d*(.05+.95*A),Math.sin(T)*z*.5);const u=d*(.55+.4*_);b.scale.set(u*.85,u,1),b.material.rotation=Math.sin(h*3+P*1.7)*.18,b.material.opacity=r*fs*Math.min(1,_*1.15),b.renderOrder=a+(Math.sin(T)>0?.5:-.4)})}prune(e,t){var s;for(const[i,o]of this.fx)if(!e.has(i)){if((s=t==null?void 0:t.get(i))!=null&&s.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(a=>{const l=a.material;l==null||l.dispose()}),this.fx.delete(i)}}dispose(){var e,t,s;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(s=this.textures)==null||s.glow.dispose(),this.textures=void 0}}const de=.15,fe=.65,re=new C(.299,.587,.114),gs=`ash-${de}-${fe}`;function ys(n){const e=n.onBeforeCompile;n.onBeforeCompile=(s,i)=>{e==null||e.call(n,s,i),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${re.x}, ${re.y}, ${re.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${de.toFixed(3)}) * ${fe.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=n.customProgramCacheKey;n.customProgramCacheKey=()=>`${t.call(n)}|${gs}`,n.needsUpdate=!0}function ws(n){const e=n.r*re.x+n.g*re.y+n.b*re.z;return n.clone().set((e+(n.r-e)*de)*fe,(e+(n.g-e)*de)*fe,(e+(n.b-e)*de)*fe)}const xs=.12;function nt(n){const e=n.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function Ms(n,e){return n===void 0?0:Math.max(0,Math.min(xs,(e-n)/1e3))}function bs(n){return mt(n)}function lt(n){n.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function Ss(n,e){const t=Ze("attack",n.durationMs),s=Math.min(1,Ze("attack",n.followUpAt)/Math.max(1,t)),i={...n,followUp:void 0,followUpAt:void 0,durationMs:n.followUpAt};return e<s?{inFollowUp:!1,progress:e/Math.max(1e-6,s),attack:i}:{inFollowUp:!0,progress:(e-s)/Math.max(1e-6,1-s),attack:i}}const As=new co(new C(0,1,0),0),Ps=[As],ks=new K("#4ddcff"),zs=new K("#ff3434"),ct=new K("#fff2d8"),Cs=new K("#8a1038"),Ne=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let ht,dt;function Ts(n,e,t){const s=Ne[Math.max(0,Math.min(Ne.length-1,Math.floor(t)))];if(s===Ne[0])return;const i=new Q;i.name="chest-tier-ornaments",i.scale.setScalar(1/n.scale.x);const o=(l,r=1,c=!1)=>{const d=new wt({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:r<1,opacity:r});return c&&(d.blending=xt),e.push({material:d,opacity:r,transparent:r<1,depthWrite:!c}),d};if(s.gem!==void 0){ht??(ht=new Be(.045));const l=new me(ht,o(s.gem));l.position.set(0,.27,.2),i.add(l)}let a;if(s.halo){dt??(dt=new Ve(.4,.012,6,40)),a=new Q;const l=new me(dt,o(16769658,.7,!0));l.rotation.x=Math.PI/2,a.add(l),a.position.y=.03,i.add(a)}return n.add(i),a}const At=Kt,Es=Math.sin(At),_s=Math.cos(At),ae=qt/Zt,Rs=new Set;class Is{constructor(){M(this,"frameRow",Lt);M(this,"frameSin",Es);M(this,"frameCos",_s);M(this,"canvas",document.createElement("canvas"));M(this,"renderer");M(this,"scene",new vt);M(this,"camera",new so(-.5,.5,.5,-.5,.01,100));M(this,"wallDepthMask",new po(this.scene));M(this,"eliteEffects",new us(this.scene));M(this,"cueEffects",new Jo(this.scene));M(this,"shotEffects",new cs(this.scene));M(this,"clipToWorld",new D);M(this,"cueDepthRow",new pt);M(this,"cuesWarmed",!1);M(this,"warmedVariants",new Set);M(this,"activeUids",new Set);M(this,"eliteUids",new Set);M(this,"activeChestUids",new Set);M(this,"actors",new Map);M(this,"chestActors",new Map);M(this,"models",new Map);M(this,"pendingModels",new Map);M(this,"floorKey");M(this,"floorTypes");M(this,"chestModel");M(this,"scavengerModel");M(this,"scavengerIdleClip");M(this,"scavengerLoading");M(this,"hookahModel");M(this,"hookahIdleClip");M(this,"hookahLoading");M(this,"hemisphereLight",new io(14741503,5593419,2.1));M(this,"keyLight",new Qe(16773334,2.7));M(this,"fillLight",new Qe(7457262,1.2));M(this,"pointLights",Array.from({length:vo},()=>new ao(16777215,0)));M(this,"borrowedLamp");M(this,"pointPositions",[]);M(this,"disposed",!1);M(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new zt({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Mt,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[s,i]of[[this.keyLight,t.key],[this.fillLight,t.fill]])s.color.set((i==null?void 0:i.color)??16777215),s.intensity=(i==null?void 0:i.intensity)??0,i&&s.position.set(i.direction.x,i.direction.y,i.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((s,i)=>{const o=t.points[i];s.intensity=(o==null?void 0:o.intensity)??0,o&&(s.color.set(o.color),s.distance=o.distance,s.decay=o.decay,this.pointPositions[i]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const s=this.loadModels(e),i=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([s,i]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,s){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const i=new Map(s.map(o=>[o.uid,o.type]));for(const[o,a]of this.actors)i.get(o)!==a.type&&(this.releaseMonster(a),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,a]of this.models)this.floorTypes.has(o)||(this.releaseModel(a.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(s=>{const i=s;if(i.isMesh){i.geometry.dispose();for(const o of Array.isArray(i.material)?i.material:[i.material])for(const a of Object.values(o))a instanceof Je&&t.add(a)}});for(const s of t)s.dispose()}clearChestActors(){var e,t;for(const s of this.chestActors.values()){(e=s.mixer)==null||e.stopAllAction(),(t=s.mixer)==null||t.uncacheRoot(s.root),lt(s.root),this.scene.remove(s.root);for(const i of s.materials)i.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const s=Ce(e);if(!s)return Promise.resolve();const i=Ft(s).then(a=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=a.scene;l.traverse(r=>{const c=r;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const d=Array.isArray(c.material)?c.material:[c.material];for(const h of d){const v=h.map;v&&this.configureTexture(v)}}),this.models.set(s.gameMonsterId,{root:l,clips:a.animations,animationConfig:a.animationConfig,sizing:a.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,i),i}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=nt(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=nt(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,s){const i=await new Ct().setMeshoptDecoder(Tt).loadAsync(Et(e)),o=new Oe().setFromObject(i.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const a=o.getSize(new C),l=Math.min(t/Math.max(a.x,a.z),s/a.y),r=o.getCenter(new C),c=new Q;c.scale.setScalar(l);const d=new Q;return d.name="prop-contents",d.position.set(-r.x,-o.min.y,-r.z),d.add(i.scene),c.add(d),c.traverse(h=>{const v=h;if(!v.isMesh)return;v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1;const x=v;x.isSkinnedMesh&&!x.boundingSphere&&(x.geometry.boundingSphere||x.geometry.computeBoundingSphere(),x.boundingSphere=x.geometry.boundingSphere.clone());const b=Array.isArray(v.material)?v.material:[v.material];for(const P of b){const p=P.map;p&&this.configureTexture(p)}}),{root:c,clips:i.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,s=0){const i=this.chestActors.get(e),o=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(i||!o)return i;const a=t==="chest"?o.clone(!0):bs(o),l=[];a.traverse(v=>{const x=v;if(!x.isMesh)return;const P=(Array.isArray(x.material)?x.material:[x.material]).map(p=>{const A=p.clone();A.side=Se;const T="color"in A?A.color.clone():void 0;return l.push({material:A,opacity:A.opacity,transparent:A.transparent,depthWrite:A.depthWrite,color:T}),A});x.material=Array.isArray(x.material)?P:P[0]});let r;const c=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&c){r=new et(a);const v=r.clipAction(c);v.setLoop(tt,1/0),v.play(),v.time=Fs(e)*c.duration}const d=t==="chest"?Ts(a,l,s):void 0,h={model:t,root:a,materials:l,mixer:r,spin:d,bob:t!=="chest"&&!r?a.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,h),this.scene.add(a),h}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const i of e){const o=_t(i),a=i.type*2+Number(o);if(this.warmedVariants.has(a))continue;const l=this.actors.get(i.uid);if((l==null?void 0:l.type)===i.type&&l.ash===o){this.warmedVariants.add(a);continue}const r=this.ensureActor(i.uid,i.type,o);r&&(t.push(r),this.warmedVariants.add(a))}if(!t.length)return;const s=[];for(const i of this.actors.values())t.includes(i)||!i.root.visible||(i.root.visible=!1,s.push(i.root));for(const i of t){i.root.visible=!0;for(const{material:o}of i.materials)for(const a of Object.values(o))a instanceof Je&&this.renderer.initTexture(a)}this.renderer.compile(this.scene,this.camera);for(const i of t)i.root.visible=!1,i.root.removeFromParent();for(const i of s)i.visible=!0}configureTexture(e){e.magFilter=ro,e.minFilter=no,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,s=!1){const i=this.actors.get(e);if(i&&i.type===t&&i.ash===s)return i;const o=this.models.get(t),a=Ce(t);if(!o){a&&this.loadMonster(t).catch(()=>{});return}if(!a)return;const l=new Q,r=mt(o.root),c=ue(r,"upper_arm.L"),d=ue(r,"upper_arm.R"),h=ue(r,"forearm.L"),v=ue(r,"forearm.R"),x=[];r.traverse(P=>{const p=P;if(!p.isMesh)return;const T=(Array.isArray(p.material)?p.material:[p.material]).map(_=>{var S,k;const u=_.clone();u.side=Se;const f=u,g=f.vertexColors&&!f.map,w=!f.vertexColors&&((S=f.map)==null?void 0:S.userData.mimeType)==="image/jpeg",m=!u.transparent&&u.opacity===1&&!u.alphaTest&&u.blending===ot&&!f.alphaMap&&(g||w);m&&(u.forceSinglePass=!0,u.blending=st),s&&ys(u);let y="color"in u?f.color.clone():void 0;return s&&y&&!f.map&&(y=ws(y)),x.push({material:u,opacity:u.opacity,transparent:u.transparent,singlePassFade:m,depthWrite:u.depthWrite,color:y,emissive:f.vertexColors?(k=f.emissive)==null?void 0:k.clone():void 0}),u});p.material=Array.isArray(p.material)?T:T[0],p.frustumCulled=!1;const z=p;z.isSkinnedMesh&&!z.boundingSphere&&(z.geometry.boundingSphere||z.geometry.computeBoundingSphere(),z.boundingSphere=z.geometry.boundingSphere.clone())}),l.add(r);const b={type:t,ash:s,root:l,mixer:o.clips.length?new et(l):void 0,actions:new Map,materials:x,activeClip:"",lastFrameAt:0,summonArms:c&&d?{left:c,right:d,leftBase:c.quaternion.clone(),rightBase:d.quaternion.clone()}:void 0,summonElbows:h&&v?{left:h,right:v,leftBase:h.quaternion.clone(),rightBase:v.quaternion.clone()}:void 0};return i&&this.releaseMonster(i),this.actors.set(e,b),this.scene.add(l),b}actionFor(e,t,s,i,o){var P,p,A,T,z;if(e.activeClip===s&&e.activeAction)return e.activeAction;const a=i==null?void 0:i.attackVariant;if(t==="summon"&&!(o&&((p=(P=this.models.get(e.type))==null?void 0:P.animationConfig.special)!=null&&p[o]))){e.activeClip!==s&&((A=e.mixer)==null||A.stopAllAction(),(T=e.mixer)==null||T.update(0),e.activeAction=void 0,e.activeClip=s);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,r=this.models.get(e.type),c=o?(z=r==null?void 0:r.animationConfig.special)==null?void 0:z[o]:void 0,d=c?Te((r==null?void 0:r.clips)??[],l,c,!0):void 0;if(c&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,c,s);let v=t==="ability"?(i==null?void 0:i.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(i==null?void 0:i.hitVariant)==="ability"?"hit_ability":t==="attack"&&a==="ability"?"attack_ability":t==="attack"&&a==="far"?"attack_far":t==="attack"&&a==="close"?"attack_close":l,x=(r==null?void 0:r.animationConfig[v])??(r==null?void 0:r.animationConfig[l]);if(!x)return;let b=Te((r==null?void 0:r.clips)??[],l,x);if(!b&&v!==l&&(v=l,x=r==null?void 0:r.animationConfig[l],x&&(b=Te((r==null?void 0:r.clips)??[],l,x))),!(!b||!e.mixer||!x))return this.startAction(e,v,b,x,s)}startAction(e,t,s,i,o){if(!e.mixer)return;let a=e.actions.get(t);return a||(a=e.mixer.clipAction(s),e.actions.set(t,a)),e.activeClip!==o&&(a.reset(),a.enabled=!0,a.setLoop(i.loop?tt:lo,i.loop?1/0:1),a.clampWhenFinished=!i.loop,a.timeScale=i.playback_speed??1,Ht(a,e.activeAction),e.activeAction=a,e.activeClip=o),a}applyMaterialState(e,t,s,i,o,a){var c;const l=t===1&&!s&&!i&&!o&&!a;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const r=a&&a.depth>.001?Ps:null;for(const d of e.materials){const{material:h}=d;(((c=h.clippingPlanes)==null?void 0:c.length)??0)!==((r==null?void 0:r.length)??0)&&(h.clippingPlanes=r,h.needsUpdate=!0),h.opacity=d.opacity*t,h.transparent=d.transparent||t<.999,d.singlePassFade&&(h.blending=h.transparent?ot:st),h.depthWrite=t>=.999&&d.depthWrite;const{color:v,emissive:x}=h;d.emissive&&(x.copy(d.emissive),o>0&&x.lerp(ct,Math.min(.18,o*o*.18))),d.color&&v&&(v.copy(d.color),s?v.lerp(ks,.55):i&&v.lerp(zs,.62),a&&a.tint>0&&v.lerp(Cs,Math.min(.8,a.tint*.8)),o>0&&v.lerp(ct,Math.min(.55,o*.5)))}}renderFrame(e,t,s,i,o,a,l,r=[],c,d=[],h=Rs,v){if(!this.ready)return;const x=t.projection??Rt;this.frameRow=x.rowScale,this.frameSin=Math.sin(x.pitch),this.frameCos=Math.cos(x.pitch),(this.canvas.width!==s||this.canvas.height!==i)&&this.renderer.setSize(s,i,!1);const b=t.width,P=t.height*this.frameRow,p=b/2,A=P/(2*this.frameSin),T=24;this.camera.left=-b/2,this.camera.right=b/2,this.camera.top=P/2,this.camera.bottom=-P/2,this.camera.position.set(p,this.frameSin*T,A+this.frameCos*T),this.camera.lookAt(p,0,A),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-ae/this.frameSin);const{activeUids:z,eliteUids:_,activeChestUids:u}=this;z.clear(),_.clear(),u.clear();for(const f of e){const{monster:g,animation:w}=f,m=this.ensureActor(g.uid,g.type,!!f.ash);if(!m)continue;m.root.parent||this.scene.add(m.root),z.add(g.uid);const y=f.placement??(w?Ut(w,o,a):void 0),S=(y==null?void 0:y.kind)??"idle",k=S==="attack"&&(w!=null&&w.followUp)?Ss(w,(y==null?void 0:y.progress)??0):void 0,L=S==="idle"?It(g):k!=null&&k.inFollowUp?w==null?void 0:w.followUp:w==null?void 0:w.clip,H=S==="idle"?`idle:${L??""}`:`${S}:${(w==null?void 0:w.attackVariant)??(w==null?void 0:w.hitVariant)??(w==null?void 0:w.abilityClip)??""}:${L??""}:${(w==null?void 0:w.startedAt)??0}`,j=S==="move"&&w?{x:w.to.x-w.from.x,y:w.to.y-w.from.y}:void 0,te=S==="move"&&!(w!=null&&w.keepFacing)&&j&&(j.x||j.y)?j:(w==null?void 0:w.monster.facing)??g.facing,U=Ce(g.type),N=this.models.get(g.type),Z=g.type===11,Y=Math.atan2(te.x,te.y)+Nt(g.type),W=Z&&N?Mo(Y,N.sizing):void 0,We=(W==null?void 0:W.lift)??0,le=(y==null?void 0:y.progress)??o/1e3%1,pe=Math.max(0,Math.min(1,f.visibilityAlpha*((y==null?void 0:y.alpha)??1))),ce=g.size??1,Xe=g.x+((y==null?void 0:y.offsetX)??0)-t.x+ce/2,ve=(g.y+((y==null?void 0:y.offsetY)??0)-t.y+ce/2)*this.frameRow+ae;if(m.root.visible=pe>0,m.root.position.set(Xe+((W==null?void 0:W.offsetX)??0),We,ve/this.frameSin+((W==null?void 0:W.offsetZ)??0)),m.root.renderOrder=ve,m.root.rotation.order=Z?xo:"XYZ",m.root.rotation.set(Z?wo:0,Y,0),g.type===119&&S==="move"){const R=1+.12*Math.sin(2*Math.PI*le),G=1/Math.sqrt(R);m.root.scale.set(G,R,G)}else m.root.scale.setScalar(1);ce>1&&m.root.scale.multiplyScalar(ce);const ze=this.actionFor(m,S,H,w,L),V=m.root.children[0];if(V==null||V.rotation.set(0,0,0),S==="summon"&&y&&m.summonArms&&!ze){const R=Bt(y.progress);m.summonArms.left.quaternion.copy(m.summonArms.leftBase).multiply(new O().setFromAxisAngle(new C(0,0,1),R.left)),m.summonArms.right.quaternion.copy(m.summonArms.rightBase).multiply(new O().setFromAxisAngle(new C(0,0,1),R.right)),m.summonElbows&&(m.summonElbows.left.quaternion.copy(m.summonElbows.leftBase).multiply(new O().setFromAxisAngle(new C(0,0,1),-R.elbowBend)),m.summonElbows.right.quaternion.copy(m.summonElbows.rightBase).multiply(new O().setFromAxisAngle(new C(0,0,1),R.elbowBend)))}if(ze&&m.mixer){const R=m.lastFrameAt?Math.max(0,Math.min(.12,(o-m.lastFrameAt)/1e3)):.05,G=k?k.inFollowUp?k.progress:qe(k.attack,S,k.progress):qe(w,S,le);Ot(m.mixer,ze,S,G,R),S==="death"&&N&&(m.root.position.y+=yo(g.type,G)*N.sizing.sourceSize.y*N.sizing.scale*m.root.scale.y)}else{const R=Vt((U==null?void 0:U.rig_archetype)??"humanoid",S,le,o);m.root.scale.x*=R.scaleX,m.root.scale.y*=R.scaleY,m.root.scale.z*=R.scaleZ,m.root.position.y=We+R.lift;const G=(U==null?void 0:U.model.forward_axis)==="-Z"?-1:1;V==null||V.rotation.set(R.pitch*G,0,R.roll*G)}if(S==="attack"&&(w==null?void 0:w.attackVariant)==="somersault"&&V){const R=Wt(le);m.root.position.y+=R.lift,V.rotation.x+=R.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(w&&Gt(w)&&V){const R=Xt(le);m.root.position.y+=R.lift,m.root.scale.y*=R.scaleY,m.root.scale.z*=R.scaleZ,V.rotation.x+=R.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(f.rise){const R=N==null?void 0:N.sizing,G=R?Math.max(.5,R.sourceSize.y*R.scale):1;m.root.position.y-=f.rise.depth*G*1.05,m.root.position.x+=f.rise.shiverX}if(this.applyMaterialState(m,pe,!!g.frozen,(g.burn??0)>0,(y==null?void 0:y.flash)??0,f.rise),f.elite&&pe>0){_.add(g.uid);const R=N==null?void 0:N.sizing;this.eliteEffects.update(g.uid,{x:Xe,z:ve/this.frameSin,renderOrder:ve,height:R?Math.max(.5,R.sourceSize.y*R.scale):1,width:Dt(g.type).tiles*ce,alpha:pe,now:o})}m.lastFrameAt=o}for(const f of r){const g=this.ensureChestActor(f.uid,f.model??"chest",f.quality??0);if(!g)continue;u.add(f.uid);const w=Math.max(0,Math.min(1,f.visibilityAlpha)),m=f.x-t.x+.5,y=(f.y-t.y+.5)*this.frameRow+ae;g.root.position.set(m,0,y/this.frameSin);const S=f.lookAt?Math.atan2(f.lookAt.x-f.x,f.lookAt.y-f.y):0;g.root.rotation.set(0,S,0),g.mixer?(g.mixer.update(Ms(g.lastFrameAt,o)),g.lastFrameAt=o):g.bob&&(g.bobBase??(g.bobBase=g.bob.position.y),g.bob.position.y=g.bobBase+Math.sin(o/900+f.x*1.7)*.012/g.root.scale.y),g.spin&&(g.spin.rotation.y=o/1800),g.root.renderOrder=y,g.root.visible=w>0;for(const k of g.materials)k.material.opacity=k.opacity*w,k.material.transparent=k.transparent||w<.999,k.material.depthWrite=w>.999&&k.depthWrite}this.pointPositions.forEach((f,g)=>{this.pointLights[g].position.set(f.x-t.x,f.y,((f.z-t.y)*this.frameRow+ae)/this.frameSin)}),this.placeCues(d,t,h,v),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,s,i){var c,d;const o=this.pointLights[this.pointLights.length-1];let a=0;if(e.length){this.camera.updateMatrixWorld();const{elements:h}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(h[2],h[6],h[10],h[14])}for(const h of e){const v=h.x-t.x+.5,x=(h.y-t.y+.5)*this.frameRow+ae,b=x/this.frameSin;this.cueEffects.update(h,{x:v,z:b,renderOrder:x,rowDepth:this.frameRow/this.frameSin,depthRow:this.cueDepthRow});const P=St[h.cue],p=P.intensity*Zo(h.cue,h.progress)*(h.light??1)*(h.reducedMotion?.4:1);p<=a||(a=p,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(P.color),o.intensity=p,o.distance=3.2,o.decay=1.6,o.position.set(v+(((c=h.toward)==null?void 0:c.x)??0)*.45,P.height*h.size,b+(((d=h.toward)==null?void 0:d.y)??0)*.45+.35))}const l=(h,v)=>({x:h-t.x+.5,z:((v-t.y+.5)*this.frameRow+ae)/this.frameSin}),r=this.shotEffects.update((i==null?void 0:i.items)??[],{project:l,renderOrder:1e3,half:i==null?void 0:i.half,splitZ:i?l(0,i.splitRow).z:0});r&&r.intensity>a&&(a=r.intensity,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(16751173),o.intensity=r.intensity,o.distance=3.6,o.decay=1.6,o.position.set(r.x,r.y,r.z)),!a&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(s)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:s,activeChestUids:i}=this;this.eliteEffects.prune(s,e);for(const[a,l]of this.actors)t.has(a)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const a=[...this.actors].filter(([l])=>!o.has(l));a.sort((l,r)=>l[1].lastFrameAt-r[1].lastFrameAt);for(let l=0;l<a.length-12;l++){const[r,c]=a[l];this.releaseMonster(c),this.actors.delete(r)}}for(const[a,l]of this.chestActors)l.root.visible=i.has(a)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),lt(e.root);for(const s of e.materials)s.material.dispose()}dispose(){var e,t,s;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose();for(const i of this.actors.values())this.releaseMonster(i);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const i of this.models.values())this.releaseModel(i.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(i=>{const o=i;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(i=>{const o=i;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(s=this.hookahModel)==null||s.traverse(i=>{const o=i;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function Fs(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const Ls=700;function Hs(n){let e=n;for(;e.parent instanceof bt&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function Us(n){const e=n.geometry,t=e.getAttribute("position"),s=e.getAttribute("skinIndex"),i=e.getAttribute("skinWeight"),o=e.getIndex(),a=(o==null?void 0:o.count)??t.count,l=m=>o?o.getX(m):m,r=[],c=new Map,d=Array.from({length:t.count},(m,y)=>{const S=`${t.getX(y).toFixed(4)},${t.getY(y).toFixed(4)},${t.getZ(y).toFixed(4)}`;let k=c.get(S);return k===void 0&&(k=r.length,r.push(k),c.set(S,k)),k}),h=m=>{for(;r[m]!==m;)r[m]=r[r[m]],m=r[m];return m};for(let m=0;m<a;m+=3){const y=h(d[l(m)]);r[h(d[l(m+1)])]=y,r[h(d[l(m+2)])]=y}const v=n.skeleton.bones,x=v.map(m=>v.indexOf(Hs(m))),b=(m,y)=>{for(let S=m;S<m+3;S++)for(let k=0;k<4;k++){const L=x[s.getComponent(l(S),k)];y.set(L,(y.get(L)??0)+i.getComponent(l(S),k))}},P=m=>[...m].reduce((y,S)=>S[1]>y[1]?S:y)[0],p=new Map;for(let m=0;m<a;m+=3){const y=h(d[l(m)]);let S=p.get(y);S||(S={triangles:[],weights:new Map},p.set(y,S)),S.triangles.push(m),b(m,S.weights)}const A=[];for(const m of p.values()){if(m.triangles.length<=Ls){A.push({boneIndex:P(m.weights),triangles:m.triangles});continue}const y=new Map;for(const S of m.triangles){const k=new Map;b(S,k);const L=P(k);y.set(L,[...y.get(L)??[],S])}for(const[S,k]of y)A.push({boneIndex:S,triangles:k})}const T=[],z=[],_=[],u=new Oe().setFromBufferAttribute(t),f=new C,g=A.map(({boneIndex:m,triangles:y},S)=>{const k=new Map,L=new Oe;for(const U of y)for(let N=U;N<U+3;N++){const Z=l(N);let Y=k.get(Z);Y===void 0&&(Y=T.length,k.set(Z,Y),T.push(Z),z.push(S,0,0,0),L.expandByPoint(f.fromBufferAttribute(t,Z))),_.push(Y)}const H=L.getSize(new C),j=L.getCenter(new C),te=Math.max(H.x,H.y,H.z);return{boneIndex:m,center:j,axis:new C(+(H.x===te),+(H.y===te),+(H.z===te)).normalize(),halfThickness:Math.min(H.x,H.y,H.z)/2,height:(j.y-u.min.y)/Math.max(1e-6,u.max.y-u.min.y)}}),w=new ne;for(const[m,y]of Object.entries(e.attributes)){if(m==="skinIndex"||m==="skinWeight")continue;const S=new Float32Array(T.length*y.itemSize);T.forEach((k,L)=>{for(let H=0;H<y.itemSize;H++)S[L*y.itemSize+H]=y.getComponent(k,H)}),w.setAttribute(m,new ho(S,y.itemSize))}return w.setAttribute("skinIndex",new fo(z,4)),w.setAttribute("skinWeight",new F(z.map((m,y)=>y%4===0?1:0),4)),w.setIndex(_),w.computeBoundingSphere(),{geometry:w,shards:g}}const ye=n=>Math.max(0,Math.min(1,n)),Ns=n=>n*n*(3-2*n),we=(n,e)=>{const t=Math.sin((n+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},ft=new C(0,1,0);function Bs(n,e,t,s,i,o,a,l=new D){const r=ye((t-we(e,1)*.04)/(.16+n.height*.08)),c=.42+n.height*.32,d=Ns(ye((t-c)/.22));if(r<=0||d>=1)return l.identity();const h=we(e,2)*Math.PI*2,v=.1+we(e,3)*.3,x=new C(a.x+Math.cos(h)*v,o,a.z+Math.sin(h)*v),b=new C(Math.cos(h*3),0,Math.sin(h*3)),P=new O().setFromUnitVectors(i,b),p=1-(1-r)**2,A=new C(Ee.lerp(s.x,x.x,p),Ee.lerp(s.y,x.y,r*r),Ee.lerp(s.z,x.z,p)),T=new O().slerp(P,r);if(r>=1&&d<=0){const z=we(e,1)*.04+.16+n.height*.08,_=ye((t-z)/.09),u=ye((t-c+.1)/.1);A.y+=Math.sin(_*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*u,T.premultiply(new O().setFromAxisAngle(ft,Math.sin(t*150+e)*.16*u))}if(d>0){const z=Math.sin(d*Math.PI),_=z*.16;A.lerp(s,d),A.x+=Math.cos(h+d*Math.PI*1.5)*_,A.z+=Math.sin(h+d*Math.PI*1.5)*_,A.y+=z*.12,T.slerp(new O,d),T.premultiply(new O().setFromAxisAngle(ft,z*1.4))}return l.makeRotationFromQuaternion(T).setPosition(A).multiply(new D().makeTranslation(-s.x,-s.y,-s.z))}const Os=14;class gi extends Is{constructor(){super();M(this,"shattered",new Map);M(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const s=t.find(o=>o.type===Os),i=s&&this.actors.get(s.uid);i==null||i.root.traverse(o=>{o instanceof _e&&this.shatter(o)})}renderFrame(t,...s){var i;for(const{monster:o,revival:a}of t){const l=(i=this.actors.get(o.uid))==null?void 0:i.root,r=this.revivals.get(o.uid);if(r&&(a===void 0||r.root!==l)&&this.finish(o.uid,r),a===void 0||!l)continue;const c=this.revivals.get(o.uid)??this.begin(o.uid,l);c.progress=a}super.renderFrame(t,...s)}dispose(){for(const[t,s]of this.revivals)this.finish(t,s);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let s=this.shattered.get(t.geometry);return s||(s=Us(t),this.shattered.set(t.geometry,s)),s}begin(t,s){const i=[];s.traverse(l=>{l instanceof _e&&i.push(l)});const o=i.map(l=>{const r=this.shatter(l),c=new _e(r.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=r.geometry.boundingSphere.clone(),c.bind(new mo(r.shards.map(()=>new bt),r.shards.map(()=>new D)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:r}}),a={root:s,progress:0,parts:o};return this.revivals.set(t,a),a}finish(t,s){for(const{body:i,loose:o}of s.parts)i.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:s,parts:i}){const o=t.getWorldPosition(new C),a=new D,l=new D,r=new D,c=new C,d=new C;for(const{body:h,loose:v,model:x}of i)x.shards.forEach((b,P)=>{a.multiplyMatrices(h.skeleton.bones[b.boneIndex].matrixWorld,h.skeleton.boneInverses[b.boneIndex]),l.multiplyMatrices(a,h.bindMatrix),c.copy(b.center).applyMatrix4(l),d.copy(b.axis).transformDirection(l);const p=o.y+b.halfThickness*l.getMaxScaleOnAxis();Bs(b,P,s,c,d,p,o,r),v.skeleton.bones[P].matrixWorld.multiplyMatrices(r,a)})}}export{gi as MapMonsterRenderer};

var fe=Object.defineProperty;var ve=(c,e,o)=>e in c?fe(c,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[e]=o;var g=(c,e,o)=>ve(c,typeof e!="symbol"?e+"":e,o);import{o as ee,V as R,a1 as ue,b6 as le,D as me,p as de,L as pe,b as te,ac as ge,y as oe,i as ye,a as we,A as xe,c as be,x as Me,v as Se}from"./three.core-msULVAPL.js";import{S as Mt,a as St,b as Tt,s as Ct,c as kt}from"./solidTerrain-nnVUo0yt.js";import"./index-XuMnrZT2.js";import"./actorGrass-1WUA_KMG.js";import"./assets---aEQOEA.js";import"./DungeonTerrainRenderer-BDUxOz5J.js";import"./three.module-CBYrVZIF.js";import"./animationPlayback-BW1c9UbN.js";import"./chronoStriker-BtDUGYeE.js";import"./classes-CdRJip8-.js";import"./BufferGeometryUtils-BJSiV9bA.js";import"./index-CPyUd9oh.js";import"./presentation-DVJOjJww.js";import"./items-CghLt56y.js";import"./dungeonStones-DwplUUg5.js";import"./pickupPolicy-DTIuMgOI.js";import"./equipment-Dwju9jC_.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-mO9bBM6M.js";import"./stone-2ODepGf7.js";import"./index-zKVrWMI9.js";import"./monsterLootV2-B8q_04l4.js";import"./chestPool-CMKdMwbE.js";import"./audio-D1RxGpoh.js";import"./shopCatalog-DUVLSfHW.js";const he=.42,X=3.7,B=.77,V=(c,e,o)=>{const t=Math.min(1,Math.max(0,(o-c)/(e-c)));return t*t*(3-2*t)},j=Math.ceil(X),ie=[{dx:0,dy:-1,reach:.85,depth:.46},{dx:-1,dy:0,reach:.7,depth:.36},{dx:1,dy:0,reach:.7,depth:.36},{dx:0,dy:1,reach:.45,depth:.22}];class Te{constructor(){g(this,"stamps",new Map);g(this,"texels",0);g(this,"wallShades",[]);g(this,"traced",0)}bake(e,o,t,s,r,l,i){const n=Math.max(1,r-t),h=Math.max(1,l-s);i!==this.texels&&(this.texels=i,this.stamps.clear(),this.wallShades=ie.map(({reach:f,depth:u})=>Float64Array.from({length:i},(C,x)=>1-u*(1-V(0,f,(x+.5)/i)))));const d=new Uint8Array(n*h),y=new Float32Array(n*h);for(const{x:f,y:u,wall:C,light:x}of e)f<t||f>=r||u<s||u>=l||x<he||(d[(u-s)*n+f-t]=C?2:1,y[(u-s)*n+f-t]=Math.min(1,x));const M=(f,u)=>f<0||u<0||f>=n||u>=h?0:d[u*n+f],b=new Float32Array(n*h);for(let f=0;f<h;f++)for(let u=0;u<n;u++){let C=0;for(let x=-2;x<=2;x++)for(let H=-2;H<=2;H++)M(u+H,f+x)===1&&C++;b[f*n+u]=V(.16,.92,C/25)}const T=n*i,F=h*i,w=[new Float32Array(T*F),new Float32Array(T*F)],a=new Map;o.forEach((f,u)=>{const C=`${f.x},${f.z},${f.strength}`,x=a.get(C)??this.stamp(C,f,(A,L)=>M(A-t,L-s));a.set(C,x);const H=w[u%2],P=x.u-t*i,E=x.v-s*i,$=Math.max(0,-P),O=Math.min(x.size,T-P);for(let A=Math.max(0,-E),L=Math.min(x.size,F-E);A<L;A++){const G=A*x.size,U=(A+E)*T+P;for(let _=$;_<O;_++)H[U+_]+=x.values[G+_]}}),this.stamps=a;const v=w.map(f=>Ce(f,T,F)),p=new Uint8Array(T*F*4),m=f=>Math.round(Math.min(1,Math.max(0,f))*255),S=m(B);for(let f=0;f<h;f++)for(let u=0;u<n;u++){const C=d[f*n+u],x=y[f*n+u],H=C?V(.5,.9,x):0,[P,E,$,O]=ie.map(({dx:A,dy:L},G)=>C===1&&M(u+A,f+L)===2?this.wallShades[G]:void 0);for(let A=0;A<i;A++)for(let L=0;L<i;L++){const G=((f*i+A)*T+u*i+L)*4;if(!C){p[G+1]=S,p[G+2]=255;continue}p[G]=m(v[0][G/4]*x),p[G+3]=m(v[1][G/4]*x);const U=u+(L+.5)/i,_=f+(A+.5)/i,Y=Math.min(n-1,Math.max(0,U-.5)),q=Math.min(h-1,Math.max(0,_-.5)),N=Math.floor(Y),W=Math.floor(q),I=Y-N,Z=q-W,J=Math.min(n-1,N+1),Q=Math.min(h-1,W+1),ce=(b[W*n+N]*(1-I)+b[W*n+J]*I)*(1-Z)+(b[Q*n+N]*(1-I)+b[Q*n+J]*I)*Z;p[G+1]=m(B+(ce-B)*H);let z=1;P&&(z*=P[A]),E&&(z*=E[L]),$&&(z*=$[i-1-L]),O&&(z*=O[i-1-A]),p[G+2]=m(1+(z-1)*H)}}return{data:p,width:T,height:F}}stamp(e,o,t){const s=this.texels,r=j*2+1,l=Math.floor(o.x)-j,i=Math.floor(o.z)-j,n=o.x-l,h=o.z-i,d=new Uint8Array(r*r);for(let w=0;w<r;w++)for(let a=0;a<r;a++)Math.hypot(Math.max(a-n,0,n-a-1),Math.max(w-h,0,h-w-1))<X&&(d[w*r+a]=t(l+a,i+w));const y=d.join(""),M=this.stamps.get(e);if((M==null?void 0:M.key)===y)return M;this.traced++;const b=r*s,T=new Float64Array(b*b),F=(w,a)=>{const v=Math.floor(w),p=Math.floor(a),m=Math.ceil(Math.hypot(w-n,a-h)*4);for(let S=1;S<m;S++){const f=Math.floor(n+(w-n)*S/m),u=Math.floor(h+(a-h)*S/m);if(f===v&&u===p)return!0;if(d[u*r+f]!==1)return!1}return!0};for(let w=0;w<b;w++)for(let a=0;a<b;a++){const v=(a+.5)/s,p=(w+.5)/s,m=Math.hypot(v-n,p-h)/X;if(m>=1||!d[Math.floor(p)*r+Math.floor(v)]||!F(v,p))continue;const S=1-m*m;T[w*b+a]=o.strength*S*S/(1+5*m*m)}return{key:y,u:l*s,v:i*s,size:b,values:T}}}function Ce(c,e,o){const t=new Float64Array(e*o),s=new Float64Array(e*o);for(let r=0;r<o;r++)for(let l=0,i=r*e;l<e;l++,i++){const n=l>0,h=l<e-1;t[i]=(c[i]*2+(n?c[i-1]:0)+(h?c[i+1]:0))/(2+Number(n)+Number(h))}for(let r=0;r<o;r++){const l=r>0,i=r<o-1,n=2+Number(l)+Number(i);for(let h=0,d=r*e;h<e;h++,d++)s[d]=(t[d]*2+(l?t[d-e]:0)+(i?t[d+e]:0))/n}return s}function ft(c,e,o){if(e)return[1,1];const t=s=>.5*Math.sin(c*6.1+s)+.3*Math.sin(c*11.7+s*2.3)+.2*Math.sin(c*19.3+s*.7);return[1+o*t(0),1+o*t(2.4)]}class K{constructor(){g(this,"baker",new Te);g(this,"inputs","");g(this,"texture",K.create({data:new Uint8Array([0,196,255,0]),width:1,height:1}));g(this,"uniforms",{hvField:{value:this.texture},hvWindow:{value:new le(0,0,1,1)},hvFlicker:{value:new ue(1,1)},hvCarried:{value:new R},hvGradeSaturation:{value:1},hvGradeShadow:{value:new ee(1,1,1)},hvGradeHighlight:{value:new ee(1,1,1)}})}static create({data:e,width:o,height:t}){const s=new me(e,o,t,de);return s.magFilter=s.minFilter=pe,s.needsUpdate=!0,s}update(e,o,t,s,r,l,i){const n=o.slice(0,i.flames);let h=`${t},${s},${r},${l},${i.texels}|${n.map(y=>`${y.x},${y.z},${y.strength}`).join(";")}|`;for(const{x:y,y:M,wall:b,light:T}of e)T>=he&&(h+=`${y},${M}${b?"w":"f"}${T};`);if(h===this.inputs)return;this.inputs=h;const d=this.baker.bake(e,n,t,s,r,l,i.texels);d.width===this.texture.image.width&&d.height===this.texture.image.height?(this.texture.image.data=d.data,this.texture.needsUpdate=!0):(this.texture.dispose(),this.texture=K.create(d),this.uniforms.hvField.value=this.texture),this.uniforms.hvWindow.value.set(t,s,1/Math.max(1,r-t),1/Math.max(1,l-s))}setGrade(e){this.uniforms.hvGradeSaturation.value=e.saturation,this.uniforms.hvGradeShadow.value.setHex(e.shadowTint),this.uniforms.hvGradeHighlight.value.setHex(e.highlightTint)}patch(e,o,t=!1){const s=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(l,i)=>{s.call(e,l,i),Object.assign(l.uniforms,this.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHvLight;
varying float vHvTile;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 hvLightWorld = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
            hvLightWorld = instanceMatrix * hvLightWorld;
          #endif
          vHvLight = (modelMatrix * hvLightWorld).xyz;
          vHvTile = 1.;
          #ifdef USE_INSTANCING_COLOR
            vHvTile = max(instanceColor.r, max(instanceColor.g, instanceColor.b));
          #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vHvLight;
          varying float vHvTile;
          uniform sampler2D hvField;
          uniform vec4 hvWindow;
          uniform vec2 hvFlicker;
          uniform float hvGradeSaturation;
          uniform vec3 hvCarried, hvGradeShadow, hvGradeHighlight;`).replace("#include <opaque_fragment>",`
          {
            vec4 hvF = texture2D(hvField, (vHvLight.xz - hvWindow.xy) * hvWindow.zw);
            // Light on the floor does not reach the wall faces and chasm below it.
            float hvAbove = smoothstep(-.7, -.02, vHvLight.y);
            float hvFlame = (hvF.r * hvFlicker.x + hvF.a * hvFlicker.y) * hvAbove;
            // Overlapping pools level off instead of burning out.
            hvFlame /= 1. + .7 * hvFlame;
            float hvNear = 1. - smoothstep(.3, 3.4, distance(vHvLight.xz, hvCarried.xy));
            float hvWarm = hvFlame + hvCarried.z * hvNear * hvAbove;
            float hvLuma = dot(outgoingLight, vec3(.2126, .7152, .0722));
            // Stone away from the flames keeps its brightness but turns blue-grey.
            float hvPeak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
            float hvChroma = 1. - min(outgoingLight.r, min(outgoingLight.g, outgoingLight.b)) / max(hvPeak, 1e-4);
            // 0 on remembered tiles (brightness .42), 1 on tiles in view.
            float hvSeen = smoothstep(.45, .85, vHvTile);
            // Remembered tiles only. Tiles never seen (.22) stay as dark as Legacy draws them, so nothing unexplored shows.
            float hvMemory = (1. - hvSeen) * smoothstep(.34, .41, vHvTile);
            // Strong paint (banners, blood) keeps its hue.
            float hvCold = (1. - smoothstep(.02, .42, hvWarm)) * (1. - .8 * smoothstep(.8, .95, hvChroma));
            ${o?"":`// The base grade cuts the darkest tones to black, and blue-grey ones first: leave those as painted.
            hvCold *= smoothstep(.006, .045, hvLuma);`}
            ${t?`// The ground units stand on stays earthen: their greys and blues read against its hue.
            hvCold *= .3 * hvSeen;`:""}
            outgoingLight = mix(outgoingLight, hvLuma * vec3(.82, 1.04, 1.22), hvCold * .74);
            // Wall faces sink into the dark below the floor line.
            float hvFoot = mix(.9, 1., smoothstep(-.5, -.02, vHvLight.y));
            ${t?`// Broad, faint patches break the evenness of a large room, and slabs away from any light fall back, so units
            // and the lit area stand out. Remembered tiles are lifted instead, or the way back is lost in the dark.
            float hvPatch = sin(vHvLight.x * .83 + 1.7 * sin(vHvLight.z * .41)) * sin(vHvLight.z * .97 + 1.3 * sin(vHvLight.x * .37));
            float hvShade = hvF.b * mix(1., (1. + .1 * hvPatch) * mix(.9, 1., smoothstep(0., .4, hvWarm)), hvSeen) * (1. + .32 * hvMemory);`:`// The shade of a corner lies on the floor. Upright pieces standing in it (pillars) take only part of it.
            float hvShade = mix(1., hvF.b, .2);
            // Capstones catch the cold light, the faces below them do not: low walls read as solid blocks.
            hvShade *= mix(1., mix(.80, 1.24, smoothstep(.06, .30, vHvLight.y)), hvCold * (1. - smoothstep(.36, .60, vHvLight.y)));
            // Tall walls on remembered tiles would sink to black under the grade.
            hvShade *= 1. + .4 * hvMemory * smoothstep(-.01, .02, vHvLight.y);`}
            float hvLevel = mix(${t?".8":".96"}, 1.06, hvF.g) * hvShade * hvFoot;
            outgoingLight *= hvLevel + hvFlame * .72;
            outgoingLight *= mix(vec3(1.), vec3(1.12, .98, .82), min(1., hvFlame * 1.3));
            ${o?`
            hvLuma = dot(outgoingLight, vec3(.2126, .7152, .0722));
            outgoingLight = mix(vec3(hvLuma), outgoingLight, hvGradeSaturation);
            outgoingLight *= mix(hvGradeShadow, hvGradeHighlight, smoothstep(0., .6, hvLuma));`:""}
          }
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|hv-light${o?"-front":""}${t?"-ground":""}`,e}dispose(){this.texture.dispose()}}const ke=({ember:c,leaf:e,page:o,drop:t,rise:s,smoke:r,glint:l})=>l?7:r?6:s?5:t?4:o?3:e?2:c?1:0,Fe=4,Ae=3,Le=8,Ge=.1,He={height:.05,color:[.2,.19,.18],strength:.38},D=(c,e,o)=>{const t=Math.min(1,Math.max(0,(o-c)/(e-c)));return t*t*(3-2*t)};function k(c,e,o){let t=Math.imul(Math.round(c*64)+374761393,668265263)^Math.imul(Math.round(e*64)+o*7919,2246822519);return t=Math.imul(t^t>>>15,3266489917),((t^t>>>16)>>>0)/4294967296}const se=.42;function ae({ground:c,light:e}){return c==="path"?D(.3,.95,e):c==="pit"?D(.3,.8,e):0}function vt(c,e,o,t){var w;const s=(a,v)=>`${a},${v}`,r=new Map(c.map(a=>[s(a.x,a.y),a.ground])),l=new Set(c.filter(({ground:a,light:v})=>(a==="path"||a==="bare")&&v>=se).map(a=>s(a.x,a.y))),i=({x:a,y:v})=>[-1,0,1].some(p=>[-1,0,1].some(m=>l.has(s(a+m,v+p)))),n=c.filter(a=>a.ground!=="pit"&&a.light<se&&!(a.ground==="wall"&&i(a))),h=({x:a,y:v,ground:p})=>{if(p!=="pit")return 1;if(l.has(s(a,v+2)))return 0;let m=1/0;for(const S of n)m=Math.min(m,Math.hypot(S.x-a,S.y-v));return D(1,4,m)},d=a=>Math.hypot(a.x+.5-o,a.y+.5-t),y=c.map(a=>({tile:a,distance:d(a),density:ae(a)&&ae(a)*h(a)})).filter(({density:a})=>a>0).sort((a,v)=>a.distance-v.distance||a.tile.y-v.tile.y||a.tile.x-v.tile.x),M=(w=y[e])==null?void 0:w.distance,b=new Map,T=[];for(const{tile:a,distance:v,density:p}of y.slice(0,e)){const m=M===void 0?p:p*(1-D(M-2.5,M,v));m<=0||(T.push(a),b.set(s(a.x,a.y),m))}const F=(a,v,p)=>{let m=0,S=0;for(let f=-1;f<=0;f++)for(let u=-1;u<=0;u++){const C=s(a+u,v+f),x=r.get(C);if(!x||!p&&(x==="wall"||x==="pit"))continue;const H=b.get(C)??0;if(!H)return 0;m+=H,S++}return S?m/S:0};return T.map(({x:a,y:v,ground:p})=>{const m=p==="pit";return{x:a,y:v,pit:m,corners:[F(a,v,m),F(a+1,v,m),F(a,v+1,m),F(a+1,v+1,m)]}}).filter(a=>a.corners.some(v=>v>0))}function ut(c,e,o){const t=[],s=[];for(const{x:r,y:l,z:i,kind:n}of c){if(n==="flame")for(let h=0;h<Fe&&t.length<o.embers;h++)t.push({x:r,y:l,z:i,seed:k(r,i,h),ember:!0});for(let h=0;h<Ae&&s.length<o.motes;h++){const d=k(r,i,20+h)*Math.PI*2,y=.25+.75*k(r,i,30+h);s.push({x:r+Math.cos(d)*y,y:l+.1+.6*k(r,i,40+h),z:i+Math.abs(Math.sin(d))*y*.7,seed:k(r,i,50+h),ember:!1})}}for(const{x:r,z:l}of e)for(let i=0;i<Le&&s.length<o.motes;i++){const n=.15+1.9*k(r,l,60+i);s.push({x:r-n*.28+(k(r,l,70+i)-.5)*1.1,y:n,z:l+.1,seed:k(r,l,80+i),ember:!1})}return[...t,...s]}function Pe(c,e,o=!1){return c.filter(({x:t,y:s})=>k(t,s,90)<.15).slice(0,e).map(({x:t,y:s})=>({x:t+.2+.6*k(t,s,91),y:0,z:s+.5,seed:k(t,s,92),ember:!1,leaf:!0,...o?{page:o}:{}}))}const mt=(c,e)=>Pe(c,e).map(({x:o,y:t,z:s,seed:r})=>({x:o,y:t,z:s,seed:r,ember:!1,rise:!0}));function dt(c,e){return c.filter(({x:o,y:t})=>k(o,t,95)<.11).slice(0,e).map(({x:o,y:t})=>({x:o+.15+.7*k(o,t,96),y:0,z:t+.3+.5*k(o,t,97),seed:k(o,t,98),ember:!1,drop:!0}))}function pt(c,e){return c.flatMap(({x:o,y:t,z:s})=>[0,1,2,3].map(r=>({x:o,y:t,z:s,seed:k(o,s,95+r),ember:!1,smoke:!0}))).slice(0,e)}function gt(c,e){return c.flatMap(({x:o,y:t,z:s,reach:r})=>[0,1,2].map(l=>{const i=(k(o,s,100+l)-.5)*1.1,n=.1+.45*k(o,s,120+l);return{x:o+i*r,y:t+r*(.56*(1-Math.hypot(i,n)**1.7)+.06),z:s+n*r*.55,seed:k(o,s,130+l),ember:!1,glint:!0}})).slice(0,e)}const Ee=`
  attribute vec3 cell;
  attribute vec4 corners;
  varying vec2 vTile, vWorld;
  varying vec4 vCorners;
  varying float vPit;
  void main() {
    vec3 world = vec3(cell.x + position.x, cell.y, cell.z + position.z);
    vTile = position.xz;
    vWorld = world.xz;
    vCorners = corners;
    vPit = step(cell.y, 0.);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.);
  }
`,_e=`
  uniform float uTime;
  uniform vec4 uPath;
  varying vec2 vTile, vWorld;
  varying vec4 vCorners;
  varying float vPit;
  float hash(vec2 p) {
    p = fract(p * vec2(.1031, .1130));
    p += dot(p, p.yx + 33.33);
    return fract((p.x + p.y) * p.x);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
  }
  void main() {
    float density = mix(mix(vCorners.x, vCorners.y, vTile.x), mix(vCorners.z, vCorners.w, vTile.x), vTile.y);
    // Two layers sliding past each other: banks form and thin out instead of scrolling by.
    vec2 at = vWorld * vec2(.42, .8);
    float bank = noise(at + vec2(uTime * .045, uTime * .012)) * .62 + noise(at * 2.3 + vec2(-uTime * .06, uTime * .03) + 17.) * .38;
    float a = density * smoothstep(.3, .8, bank) * mix(uPath.a, .2, vPit);
    if (a < .004) discard;
    gl_FragColor = vec4(mix(uPath.rgb, vec3(.1, .122, .15), vPit), a);
    #include <colorspace_fragment>
  }
`,ze=`
  attribute vec2 seed;
  uniform float uTime, uSize, uEmbers;
  uniform vec3 uRising, uSpent, uDrifting, uRise;
  varying float vAlpha;
  varying vec3 vColor;
  varying vec2 vTurn;
  varying float vSmoke;
  void main() {
    vTurn = vec2(0.);
    vSmoke = 0.;
    float a = seed.x, b = fract(seed.x * 57.31), c = fract(seed.x * 191.7);
    vec3 world = position;
    float size;
    if (seed.y > 6.5) {
      // A gleam lasts a third of a second or so, and a place has one every few seconds at most.
      float cycle = uTime * (.30 + .14 * a) + b * 9.;
      float life = fract(cycle), show = step(.35, fract(sin(floor(cycle) * 12.9898 + a * 78.233) * 43758.5453));
      vAlpha = show * uEmbers * .8 * smoothstep(0., .05, life) * (1. - smoothstep(.06, .15, life));
      vColor = vec3(1.5, 1.12, .48);
      size = .042 + .022 * c;
    } else if (seed.y > 5.5) {
      // Smoke climbs from the flame, spreads and thins out. It is lit by the fire, so it only ever adds light.
      float life = fract(uTime * (.13 + .05 * a) + b * 9.);
      world += vec3(life * .26 + sin(uTime * .8 + b * 40.) * .07 * life, .16 + life * .85, -.04);
      vAlpha = uEmbers * .17 * smoothstep(0., .3, life) * pow(1. - life, 1.2);
      vSmoke = 1. + a * 20. + life * 1.5;
      vColor = mix(vec3(.62, .40, .24), vec3(.30, .27, .25), smoothstep(0., .5, life));
      size = .34 + .42 * life;
    } else if (seed.y > 4.5) {
      float life = fract(uTime * (.07 + .04 * a) + b);
      world += vec3(sin(uTime * .4 + c * 40.) * .10, .05 + life * 1.25, 0.);
      vAlpha = uEmbers * .85 * smoothstep(0., .15, life) * (1. - smoothstep(.55, 1., life));
      vColor = uRise;
      size = .050 * (.7 + .6 * c);
    } else if (seed.y > 3.5) {
      // A drop falls in under half a second, leaves a faint splash, and then nothing comes for a while.
      float life = fract(uTime * (.16 + .08 * a) + b * 9.) * 14.;
      float fall = min(1., life), splash = clamp(life - 1., 0., 1.);
      world.y += .02 + 1.7 * (1. - fall * fall);
      vTurn = life < 1. ? vec2(0., 1.) : vec2(0.);
      vAlpha = uEmbers * (life < 1. ? .30 * smoothstep(0., .2, life) : .10 * (1. - splash));
      vColor = vec3(.55, .85, .84);
      size = life < 1. ? .10 : .05 + .10 * splash;
    } else if (seed.y > 1.5) {
      // A leaf takes about ten seconds to come down, swinging, and most of the time there is none.
      float cycle = uTime * (.07 + .03 * a) + b * 9.;
      float life = fract(cycle), show = step(.45, fract(sin(floor(cycle) * 12.9898 + a * 78.233) * 43758.5453));
      float swing = sin(life * 17. + c * 6.) * (1. - .5 * life);
      world += vec3(life * 1.1 - .8 + swing * .22, 1.5 * (1. - life) + .03, swing * .08);
      vAlpha = show * uEmbers * .8 * smoothstep(0., .12, life) * (1. - smoothstep(.86, 1., life));
      vColor = mix(vec3(.16, .22, .17), vec3(.30, .24, .13), c);
      if (seed.y > 2.5) vColor = vec3(.40, .35, .27) * (.8 + .4 * c);
      float turn = life * 9. + swing;
      vTurn = vec2(cos(turn), sin(turn)) * (seed.y > 2.5 ? 1.5 : 1.);
      size = seed.y > 2.5 ? .14 : .10;
    } else if (seed.y > .5) {
      // An ember lives about three seconds, and only some lives show one, so sparks come irregularly.
      float cycle = uTime * (.26 + .14 * a) + b * 9.;
      float life = fract(cycle), show = step(.4, fract(sin(floor(cycle) * 12.9898 + a * 78.233) * 43758.5453));
      world += vec3((c - .5) * .16 + life * .14 + sin(uTime * 1.9 + b * 40.) * .05 * life, .04 + life * (.5 + .45 * c), .02);
      vAlpha = show * uEmbers * smoothstep(0., .08, life) * pow(1. - life, 1.4);
      vColor = mix(uRising, uSpent, life);
      size = .045 * (1. - .45 * life);
    } else {
      world += vec3(sin(uTime * .23 + a * 40.) * .22, sin(uTime * .31 + b * 40.) * .14, sin(uTime * .19 + c * 40.) * .16);
      vAlpha = .22 * (.55 + .45 * sin(uTime * .7 + b * 40.));
      vColor = uDrifting;
      size = .032 * (.7 + .6 * c);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.);
    gl_PointSize = max(1.5, uSize * size);
  }
`,Re=`
  varying float vAlpha;
  varying vec3 vColor;
  varying vec2 vTurn;
  varying float vSmoke;
  void main() {
    vec2 at = gl_PointCoord * 2. - 1.;
    // A leaf is a pointed oval turned about; everything else is a round glow.
    vec2 leaf = vec2(dot(at, vTurn), dot(at, vec2(-vTurn.y, vTurn.x)));
    // A page is a sheet that shows more or less of its face as it turns; its vTurn is longer.
    vec2 sheet = abs(leaf) / 1.5;
    float face = .22 + .34 * abs(vTurn.x) / 1.5;
    float a = (dot(vTurn, vTurn) > 1.5 ? (1. - smoothstep(.62, .72, sheet.x)) * (1. - smoothstep(face, face + .10, sheet.y)) : dot(vTurn, vTurn) > .5 ? 1. - smoothstep(.75, 1., abs(leaf.x) + abs(leaf.y) * 2.6) : 1. - smoothstep(.15, 1., length(at))) * vAlpha;
    if (vSmoke > .5) {
      // Torn wisps without a rim, not a disc.
      vec2 wisp = at + .32 * vec2(sin(at.y * 4.1 + vSmoke * 3.), sin(at.x * 3.3 + vSmoke * 2.3));
      float body = max(0., 1. - dot(at, at));
      a = body * body * exp(-3.2 * wisp.x * wisp.x - 1.6 * wisp.y * wisp.y) * (.6 + .4 * sin(wisp.x * 5. + wisp.y * 3.7 + vSmoke * 1.7)) * vAlpha;
    }
    if (a < (vSmoke > .5 ? .002 : .01)) discard;
    gl_FragColor = vec4(vColor * a, a);
    #include <colorspace_fragment>
  }
`;class yt{constructor(e,o,t,s=He,r=[0,0,0]){g(this,"clock",{value:0});g(this,"pulse",{value:0});g(this,"fogGeometry",new ge);g(this,"fogMaterial",new oe({vertexShader:Ee,fragmentShader:_e,uniforms:{uTime:this.clock,uPath:{value:new le}},transparent:!0,depthWrite:!1}));g(this,"fog",new ye(this.fogGeometry,this.fogMaterial));g(this,"particleGeometry",new we);g(this,"particleMaterial",new oe({vertexShader:ze,fragmentShader:Re,uniforms:{uTime:this.clock,uSize:{value:100},uEmbers:{value:1},uRising:{value:new R(2.2,1,.28)},uSpent:{value:new R(1.2,.24,.04)},uDrifting:{value:new R(1,.78,.5)},uRise:{value:new R}},transparent:!0,depthWrite:!1,blending:xe,premultipliedAlpha:!0}));g(this,"particles",new be(this.particleGeometry,this.particleMaterial));g(this,"fogCount",0);g(this,"particleCount",0);if(this.scene=e,this.pitDepth=o,this.pathFog=s,this.particleMaterial.uniforms.uRise.value.set(...r),this.fogMaterial.uniforms.uPath.value.set(...s.color,s.strength),s.spores)for(const[i,n]of[["uRising","rising"],["uSpent","spent"],["uDrifting","drifting"]])this.particleMaterial.uniforms[i].value.set(...s.spores[n]);this.fogGeometry.setAttribute("position",new te(new Float32Array([0,0,0,1,0,0,0,0,1,1,0,1]),3)),this.fogGeometry.setIndex([0,2,1,2,3,1]);const l=(i,n,h,d,y=!1)=>{const M=new Float32Array(h*d);i.setAttribute(n,(y?new Me(M,d):new te(M,d)).setUsage(Se))};l(this.fogGeometry,"cell",t.fog,3,!0),l(this.fogGeometry,"corners",t.fog,4,!0),l(this.particleGeometry,"position",t.embers+t.motes,3),l(this.particleGeometry,"seed",t.embers+t.motes,2),this.fog.renderOrder=2.5,this.particles.renderOrder=10;for(const i of[this.fog,this.particles])i.frustumCulled=!1,i.visible=!1,e.add(i)}get moving(){return this.fogCount>0||this.particleCount>0}update(e,o){const{cell:t,corners:s}=this.fogGeometry.attributes;this.fogCount=Math.min(t.count,e.length);for(let i=0;i<this.fogCount;i++){const{x:n,y:h,pit:d,corners:y}=e[i];t.setXYZ(i,n,d?Ge-this.pitDepth:this.pathFog.height,h),s.setXYZW(i,...y)}this.fogGeometry.instanceCount=this.fogCount;const{position:r,seed:l}=this.particleGeometry.attributes;this.particleCount=Math.min(r.count,o.length);for(let i=0;i<this.particleCount;i++){const n=o[i];r.setXYZ(i,n.x,n.y,n.z),l.setXY(i,n.seed,ke(n))}this.particleGeometry.setDrawRange(0,this.particleCount);for(const i of[t,s,r,l])i.needsUpdate=!0}frame(e,o,t,s,r){this.fog.visible=e==="base"&&this.fogCount>0,this.particles.visible=e==="base"&&this.particleCount>0,this.clock.value=t?0:o,this.pulse.value=t?0:s,this.particleMaterial.uniforms.uSize.value=r,this.particleMaterial.uniforms.uEmbers.value=t?0:1}patchFlame(e,o){const t=e.onBeforeCompile,s=e.customProgramCacheKey();return e.onBeforeCompile=(r,l)=>{t.call(e,r,l),r.uniforms.hvFlameClock=this.clock,r.uniforms.hvFlamePulse=this.pulse,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying float vHvFlamePhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vHvFlamePhase = 0.;
          #ifdef USE_INSTANCING
            vHvFlamePhase = dot(instanceMatrix[3].xz, vec2(2.7, 4.1));
          #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vHvFlamePhase;
uniform float hvFlameClock, hvFlamePulse;`).replace("#include <opaque_fragment>",`
          {
            float hvBeat = .5 * sin(hvFlameClock * 4.3 + vHvFlamePhase) + .3 * sin(hvFlameClock * 7.9 + vHvFlamePhase * 2.3) + .2 * sin(hvFlameClock * 12.7 + vHvFlamePhase * .7);
            float hvHot = ${o?"1.":"smoothstep(.55, .95, diffuseColor.r) * smoothstep(.3, .7, diffuseColor.g)"};
            // Dips only: painted flames are close to white already, so brighter would not show.
            outgoingLight *= 1. - hvHot * hvFlamePulse * (.5 + .5 * hvBeat);
          }
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${s}|hv-flame${o?"-glow":""}`,e}dispose(){this.scene.remove(this.fog,this.particles),this.fogGeometry.dispose(),this.fogMaterial.dispose(),this.particleGeometry.dispose(),this.particleMaterial.dispose()}}const $e=1,Oe=2,re=3,ne=4,Ne=[void 0,"wall","stairs","floor","floor"];class wt{constructor(){g(this,"window",{x0:0,y0:0,x1:0,y1:0,wide:0,tall:0,near:0});g(this,"lights",new Float64Array(0));g(this,"kinds",new Uint8Array(0));g(this,"source");g(this,"revision",0);g(this,"known",(e,o)=>Ne[this.kinds[this.at(e,o)]??0]);g(this,"mud",(e,o)=>this.kinds[this.at(e,o)]===ne);g(this,"light",(e,o)=>this.lights[this.at(e,o)]??0)}read(e,o,t,s,r=0){const l=this.window,{x0:i,y0:n,x1:h,y1:d,wide:y,tall:M,near:b}=o,T=h-i+y*2,F=d-n+M*2;let w=e!==this.source||i!==l.x0||n!==l.y0||h!==l.x1||d!==l.y1||y!==l.wide||M!==l.tall||b!==l.near;this.lights.length!==T*F&&(this.lights=new Float64Array(T*F),this.kinds=new Uint8Array(T*F)),this.source=e,this.window=o;for(let a=n-M,v=0;a<d+M;a++)for(let p=i-y;p<h+y;p++,v++){const m=p<i-b||p>=h+b||a<n-b||a>=d+b,S=t(p,a),f=S===void 0?0:s(p,a,m),u=S===void 0?0:Math.max(f,r),C=u?S==="wall"?$e:u<=r?re:S==="stairs"?Oe:S==="mud"?ne:re:0;(C!==this.kinds[v]||!m&&u!==this.lights[v])&&(w=!0),this.kinds[v]=C,this.lights[v]=u}w&&this.revision++}at(e,o){const{x0:t,y0:s,x1:r,y1:l,wide:i,tall:n}=this.window;return e>=t-i&&e<r+i&&o>=s-n&&o<l+n?(o-s+n)*(r-t+i*2)+e-t+i:-1}}export{yt as EnhancedFx,K as EnhancedLight,Mt as SOLID_ROOM_DEPTH,St as SOLID_ROOM_REACH,wt as SolidSight,Tt as SolidTerrain,ft as flameFlicker,vt as fogCells,dt as fxDrips,gt as fxGlints,Pe as fxLeaves,ut as fxParticles,mt as fxRising,pt as fxSmoke,Ct as solidFlameOrder,kt as solidLayout};

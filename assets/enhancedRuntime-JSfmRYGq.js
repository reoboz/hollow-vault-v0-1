var ce=Object.defineProperty;var ve=(u,e,a)=>e in u?ce(u,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):u[e]=a;var y=(u,e,a)=>ve(u,typeof e!="symbol"?e+"":e,a);import{o as Q,V as fe,a1 as ue,b3 as ne,D as me,p as de,L as ge,b as ee,ab as pe,y as te,i as ye,a as xe,A as we,c as be,x as Me,v as Fe}from"./three.core-6s0kyRCN.js";import{S as dt,a as gt,b as pt,s as yt,c as xt}from"./solidTerrain-CN-SUVVk.js";import"./index-Cp0Taeba.js";import"./assets-BpbcseKC.js";import"./DungeonTerrainRenderer-9q9mlwt4.js";import"./three.module-BNA8p85z.js";import"./animationPlayback-CDVdekgh.js";import"./chronoStriker-MB5tMh3i.js";import"./BufferGeometryUtils-DU03TJVW.js";import"./index-lNmFboxX.js";import"./presentation-BiK_YS4V.js";import"./items-BMXrT9Rc.js";import"./dungeonStones-CupM6OJR.js";import"./pickupPolicy-BZ1sYDNC.js";import"./approachLessons-CJ108NKU.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-DjI-vpW-.js";import"./stone-CE9tWguS.js";import"./audio-CNSpH3SA.js";import"./index-BNYlKrsP.js";import"./monsterLootV2-BUW5v1ge.js";import"./chestPool-9fHptFqS.js";import"./shopCatalog-DUVLSfHW.js";const le=.42,j=3.7,D=.77,B=(u,e,a)=>{const t=Math.min(1,Math.max(0,(a-u)/(e-u)));return t*t*(3-2*t)},V=Math.ceil(j),oe=[{dx:0,dy:-1,reach:.85,depth:.46},{dx:-1,dy:0,reach:.7,depth:.36},{dx:1,dy:0,reach:.7,depth:.36},{dx:0,dy:1,reach:.45,depth:.22}];class Ce{constructor(){y(this,"stamps",new Map);y(this,"texels",0);y(this,"wallShades",[]);y(this,"traced",0)}bake(e,a,t,n,r,l,o){const s=Math.max(1,r-t),h=Math.max(1,l-n);o!==this.texels&&(this.texels=o,this.stamps.clear(),this.wallShades=oe.map(({reach:c,depth:f})=>Float64Array.from({length:o},(T,w)=>1-f*(1-B(0,c,(w+.5)/o)))));const d=new Uint8Array(s*h),p=new Float32Array(s*h);for(const{x:c,y:f,wall:T,light:w}of e)c<t||c>=r||f<n||f>=l||w<le||(d[(f-n)*s+c-t]=T?2:1,p[(f-n)*s+c-t]=Math.min(1,w));const C=(c,f)=>c<0||f<0||c>=s||f>=h?0:d[f*s+c],b=new Float32Array(s*h);for(let c=0;c<h;c++)for(let f=0;f<s;f++){let T=0;for(let w=-2;w<=2;w++)for(let G=-2;G<=2;G++)C(f+G,c+w)===1&&T++;b[c*s+f]=B(.16,.92,T/25)}const F=s*o,S=h*o,x=[new Float32Array(F*S),new Float32Array(F*S)],i=new Map;a.forEach((c,f)=>{const T=`${c.x},${c.z},${c.strength}`,w=i.get(T)??this.stamp(T,c,(L,k)=>C(L-t,k-n));i.set(T,w);const G=x[f%2],P=w.u-t*o,_=w.v-n*o,$=Math.max(0,-P),N=Math.min(w.size,F-P);for(let L=Math.max(0,-_),k=Math.min(w.size,S-_);L<k;L++){const A=L*w.size,U=(L+_)*F+P;for(let E=$;E<N;E++)G[U+E]+=w.values[A+E]}}),this.stamps=i;const v=x.map(c=>Te(c,F,S)),g=new Uint8Array(F*S*4),m=c=>Math.round(Math.min(1,Math.max(0,c))*255),M=m(D);for(let c=0;c<h;c++)for(let f=0;f<s;f++){const T=d[c*s+f],w=p[c*s+f],G=T?B(.5,.9,w):0,[P,_,$,N]=oe.map(({dx:L,dy:k},A)=>T===1&&C(f+L,c+k)===2?this.wallShades[A]:void 0);for(let L=0;L<o;L++)for(let k=0;k<o;k++){const A=((c*o+L)*F+f*o+k)*4;if(!T){g[A+1]=M,g[A+2]=255;continue}g[A]=m(v[0][A/4]*w),g[A+3]=m(v[1][A/4]*w);const U=f+(k+.5)/o,E=c+(L+.5)/o,K=Math.min(s-1,Math.max(0,U-.5)),Y=Math.min(h-1,Math.max(0,E-.5)),O=Math.floor(K),W=Math.floor(Y),R=K-O,q=Y-W,Z=Math.min(s-1,O+1),J=Math.min(h-1,W+1),he=(b[W*s+O]*(1-R)+b[W*s+Z]*R)*(1-q)+(b[J*s+O]*(1-R)+b[J*s+Z]*R)*q;g[A+1]=m(D+(he-D)*G);let z=1;P&&(z*=P[L]),_&&(z*=_[k]),$&&(z*=$[o-1-k]),N&&(z*=N[o-1-L]),g[A+2]=m(1+(z-1)*G)}}return{data:g,width:F,height:S}}stamp(e,a,t){const n=this.texels,r=V*2+1,l=Math.floor(a.x)-V,o=Math.floor(a.z)-V,s=a.x-l,h=a.z-o,d=new Uint8Array(r*r);for(let x=0;x<r;x++)for(let i=0;i<r;i++)Math.hypot(Math.max(i-s,0,s-i-1),Math.max(x-h,0,h-x-1))<j&&(d[x*r+i]=t(l+i,o+x));const p=d.join(""),C=this.stamps.get(e);if((C==null?void 0:C.key)===p)return C;this.traced++;const b=r*n,F=new Float64Array(b*b),S=(x,i)=>{const v=Math.floor(x),g=Math.floor(i),m=Math.ceil(Math.hypot(x-s,i-h)*4);for(let M=1;M<m;M++){const c=Math.floor(s+(x-s)*M/m),f=Math.floor(h+(i-h)*M/m);if(c===v&&f===g)return!0;if(d[f*r+c]!==1)return!1}return!0};for(let x=0;x<b;x++)for(let i=0;i<b;i++){const v=(i+.5)/n,g=(x+.5)/n,m=Math.hypot(v-s,g-h)/j;if(m>=1||!d[Math.floor(g)*r+Math.floor(v)]||!S(v,g))continue;const M=1-m*m;F[x*b+i]=a.strength*M*M/(1+5*m*m)}return{key:p,u:l*n,v:o*n,size:b,values:F}}}function Te(u,e,a){const t=new Float64Array(e*a),n=new Float64Array(e*a);for(let r=0;r<a;r++)for(let l=0,o=r*e;l<e;l++,o++){const s=l>0,h=l<e-1;t[o]=(u[o]*2+(s?u[o-1]:0)+(h?u[o+1]:0))/(2+Number(s)+Number(h))}for(let r=0;r<a;r++){const l=r>0,o=r<a-1,s=2+Number(l)+Number(o);for(let h=0,d=r*e;h<e;h++,d++)n[d]=(t[d]*2+(l?t[d-e]:0)+(o?t[d+e]:0))/s}return n}function nt(u,e,a){if(e)return[1,1];const t=n=>.5*Math.sin(u*6.1+n)+.3*Math.sin(u*11.7+n*2.3)+.2*Math.sin(u*19.3+n*.7);return[1+a*t(0),1+a*t(2.4)]}class X{constructor(){y(this,"baker",new Ce);y(this,"inputs","");y(this,"texture",X.create({data:new Uint8Array([0,196,255,0]),width:1,height:1}));y(this,"uniforms",{hvField:{value:this.texture},hvWindow:{value:new ne(0,0,1,1)},hvFlicker:{value:new ue(1,1)},hvCarried:{value:new fe},hvGradeSaturation:{value:1},hvGradeShadow:{value:new Q(1,1,1)},hvGradeHighlight:{value:new Q(1,1,1)}})}static create({data:e,width:a,height:t}){const n=new me(e,a,t,de);return n.magFilter=n.minFilter=ge,n.needsUpdate=!0,n}update(e,a,t,n,r,l,o){const s=a.slice(0,o.flames);let h=`${t},${n},${r},${l},${o.texels}|${s.map(p=>`${p.x},${p.z},${p.strength}`).join(";")}|`;for(const{x:p,y:C,wall:b,light:F}of e)F>=le&&(h+=`${p},${C}${b?"w":"f"}${F};`);if(h===this.inputs)return;this.inputs=h;const d=this.baker.bake(e,s,t,n,r,l,o.texels);d.width===this.texture.image.width&&d.height===this.texture.image.height?(this.texture.image.data=d.data,this.texture.needsUpdate=!0):(this.texture.dispose(),this.texture=X.create(d),this.uniforms.hvField.value=this.texture),this.uniforms.hvWindow.value.set(t,n,1/Math.max(1,r-t),1/Math.max(1,l-n))}setGrade(e){this.uniforms.hvGradeSaturation.value=e.saturation,this.uniforms.hvGradeShadow.value.setHex(e.shadowTint),this.uniforms.hvGradeHighlight.value.setHex(e.highlightTint)}patch(e,a,t=!1){const n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(l,o)=>{n.call(e,l,o),Object.assign(l.uniforms,this.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
            ${a?"":`// The base grade cuts the darkest tones to black, and blue-grey ones first: leave those as painted.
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
            ${a?`
            hvLuma = dot(outgoingLight, vec3(.2126, .7152, .0722));
            outgoingLight = mix(vec3(hvLuma), outgoingLight, hvGradeSaturation);
            outgoingLight *= mix(hvGradeShadow, hvGradeHighlight, smoothstep(0., .6, hvLuma));`:""}
          }
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|hv-light${a?"-front":""}${t?"-ground":""}`,e}dispose(){this.texture.dispose()}}const Se=4,Le=3,ke=8,Ae=.1,Ge={height:.05,color:[.2,.19,.18],strength:.38},I=(u,e,a)=>{const t=Math.min(1,Math.max(0,(a-u)/(e-u)));return t*t*(3-2*t)};function H(u,e,a){let t=Math.imul(Math.round(u*64)+374761393,668265263)^Math.imul(Math.round(e*64)+a*7919,2246822519);return t=Math.imul(t^t>>>15,3266489917),((t^t>>>16)>>>0)/4294967296}const ie=.42;function ae({ground:u,light:e}){return u==="path"?I(.3,.95,e):u==="pit"?I(.3,.8,e):0}function lt(u,e,a,t){var x;const n=(i,v)=>`${i},${v}`,r=new Map(u.map(i=>[n(i.x,i.y),i.ground])),l=new Set(u.filter(({ground:i,light:v})=>(i==="path"||i==="bare")&&v>=ie).map(i=>n(i.x,i.y))),o=({x:i,y:v})=>[-1,0,1].some(g=>[-1,0,1].some(m=>l.has(n(i+m,v+g)))),s=u.filter(i=>i.ground!=="pit"&&i.light<ie&&!(i.ground==="wall"&&o(i))),h=({x:i,y:v,ground:g})=>{if(g!=="pit")return 1;if(l.has(n(i,v+2)))return 0;let m=1/0;for(const M of s)m=Math.min(m,Math.hypot(M.x-i,M.y-v));return I(1,4,m)},d=i=>Math.hypot(i.x+.5-a,i.y+.5-t),p=u.map(i=>({tile:i,distance:d(i),density:ae(i)&&ae(i)*h(i)})).filter(({density:i})=>i>0).sort((i,v)=>i.distance-v.distance||i.tile.y-v.tile.y||i.tile.x-v.tile.x),C=(x=p[e])==null?void 0:x.distance,b=new Map,F=[];for(const{tile:i,distance:v,density:g}of p.slice(0,e)){const m=C===void 0?g:g*(1-I(C-2.5,C,v));m<=0||(F.push(i),b.set(n(i.x,i.y),m))}const S=(i,v,g)=>{let m=0,M=0;for(let c=-1;c<=0;c++)for(let f=-1;f<=0;f++){const T=n(i+f,v+c),w=r.get(T);if(!w||!g&&(w==="wall"||w==="pit"))continue;const G=b.get(T)??0;if(!G)return 0;m+=G,M++}return M?m/M:0};return F.map(({x:i,y:v,ground:g})=>{const m=g==="pit";return{x:i,y:v,pit:m,corners:[S(i,v,m),S(i+1,v,m),S(i,v+1,m),S(i+1,v+1,m)]}}).filter(i=>i.corners.some(v=>v>0))}function ht(u,e,a){const t=[],n=[];for(const{x:r,y:l,z:o,kind:s}of u){if(s==="flame")for(let h=0;h<Se&&t.length<a.embers;h++)t.push({x:r,y:l,z:o,seed:H(r,o,h),ember:!0});for(let h=0;h<Le&&n.length<a.motes;h++){const d=H(r,o,20+h)*Math.PI*2,p=.25+.75*H(r,o,30+h);n.push({x:r+Math.cos(d)*p,y:l+.1+.6*H(r,o,40+h),z:o+Math.abs(Math.sin(d))*p*.7,seed:H(r,o,50+h),ember:!1})}}for(const{x:r,z:l}of e)for(let o=0;o<ke&&n.length<a.motes;o++){const s=.15+1.9*H(r,l,60+o);n.push({x:r-s*.28+(H(r,l,70+o)-.5)*1.1,y:s,z:l+.1,seed:H(r,l,80+o),ember:!1})}return[...t,...n]}function ct(u,e){return u.filter(({x:a,y:t})=>H(a,t,90)<.15).slice(0,e).map(({x:a,y:t})=>({x:a+.2+.6*H(a,t,91),y:0,z:t+.5,seed:H(a,t,92),ember:!1,leaf:!0}))}const He=`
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
`,Pe=`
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
`,_e=`
  attribute vec2 seed;
  uniform float uTime, uSize, uEmbers;
  varying float vAlpha;
  varying vec3 vColor;
  varying vec2 vTurn;
  void main() {
    vTurn = vec2(0.);
    float a = seed.x, b = fract(seed.x * 57.31), c = fract(seed.x * 191.7);
    vec3 world = position;
    float size;
    if (seed.y > 1.5) {
      // A leaf takes about ten seconds to come down, swinging, and most of the time there is none.
      float cycle = uTime * (.07 + .03 * a) + b * 9.;
      float life = fract(cycle), show = step(.45, fract(sin(floor(cycle) * 12.9898 + a * 78.233) * 43758.5453));
      float swing = sin(life * 17. + c * 6.) * (1. - .5 * life);
      world += vec3(life * 1.1 - .8 + swing * .22, 1.5 * (1. - life) + .03, swing * .08);
      vAlpha = show * uEmbers * .8 * smoothstep(0., .12, life) * (1. - smoothstep(.86, 1., life));
      vColor = mix(vec3(.16, .22, .17), vec3(.30, .24, .13), c);
      float turn = life * 9. + swing;
      vTurn = vec2(cos(turn), sin(turn));
      size = .10;
    } else if (seed.y > .5) {
      // An ember lives about three seconds, and only some lives show one, so sparks come irregularly.
      float cycle = uTime * (.26 + .14 * a) + b * 9.;
      float life = fract(cycle), show = step(.4, fract(sin(floor(cycle) * 12.9898 + a * 78.233) * 43758.5453));
      world += vec3((c - .5) * .16 + life * .14 + sin(uTime * 1.9 + b * 40.) * .05 * life, .04 + life * (.5 + .45 * c), .02);
      vAlpha = show * uEmbers * smoothstep(0., .08, life) * pow(1. - life, 1.4);
      vColor = mix(vec3(2.2, 1., .28), vec3(1.2, .24, .04), life);
      size = .045 * (1. - .45 * life);
    } else {
      world += vec3(sin(uTime * .23 + a * 40.) * .22, sin(uTime * .31 + b * 40.) * .14, sin(uTime * .19 + c * 40.) * .16);
      vAlpha = .22 * (.55 + .45 * sin(uTime * .7 + b * 40.));
      vColor = vec3(1., .78, .5);
      size = .032 * (.7 + .6 * c);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.);
    gl_PointSize = max(1.5, uSize * size);
  }
`,Ee=`
  varying float vAlpha;
  varying vec3 vColor;
  varying vec2 vTurn;
  void main() {
    vec2 at = gl_PointCoord * 2. - 1.;
    // A leaf is a pointed oval turned about; everything else is a round glow.
    vec2 leaf = vec2(dot(at, vTurn), dot(at, vec2(-vTurn.y, vTurn.x)));
    float a = (dot(vTurn, vTurn) > .5 ? 1. - smoothstep(.75, 1., abs(leaf.x) + abs(leaf.y) * 2.6) : 1. - smoothstep(.15, 1., length(at))) * vAlpha;
    if (a < .01) discard;
    gl_FragColor = vec4(vColor * a, a);
    #include <colorspace_fragment>
  }
`;class vt{constructor(e,a,t,n=Ge){y(this,"clock",{value:0});y(this,"pulse",{value:0});y(this,"fogGeometry",new pe);y(this,"fogMaterial",new te({vertexShader:He,fragmentShader:Pe,uniforms:{uTime:this.clock,uPath:{value:new ne}},transparent:!0,depthWrite:!1}));y(this,"fog",new ye(this.fogGeometry,this.fogMaterial));y(this,"particleGeometry",new xe);y(this,"particleMaterial",new te({vertexShader:_e,fragmentShader:Ee,uniforms:{uTime:this.clock,uSize:{value:100},uEmbers:{value:1}},transparent:!0,depthWrite:!1,blending:we,premultipliedAlpha:!0}));y(this,"particles",new be(this.particleGeometry,this.particleMaterial));y(this,"fogCount",0);y(this,"particleCount",0);this.scene=e,this.pitDepth=a,this.pathFog=n,this.fogMaterial.uniforms.uPath.value.set(...n.color,n.strength),this.fogGeometry.setAttribute("position",new ee(new Float32Array([0,0,0,1,0,0,0,0,1,1,0,1]),3)),this.fogGeometry.setIndex([0,2,1,2,3,1]);const r=(l,o,s,h,d=!1)=>{const p=new Float32Array(s*h);l.setAttribute(o,(d?new Me(p,h):new ee(p,h)).setUsage(Fe))};r(this.fogGeometry,"cell",t.fog,3,!0),r(this.fogGeometry,"corners",t.fog,4,!0),r(this.particleGeometry,"position",t.embers+t.motes,3),r(this.particleGeometry,"seed",t.embers+t.motes,2),this.fog.renderOrder=2.5,this.particles.renderOrder=10;for(const l of[this.fog,this.particles])l.frustumCulled=!1,l.visible=!1,e.add(l)}get moving(){return this.fogCount>0||this.particleCount>0}update(e,a){const{cell:t,corners:n}=this.fogGeometry.attributes;this.fogCount=Math.min(t.count,e.length);for(let o=0;o<this.fogCount;o++){const{x:s,y:h,pit:d,corners:p}=e[o];t.setXYZ(o,s,d?Ae-this.pitDepth:this.pathFog.height,h),n.setXYZW(o,...p)}this.fogGeometry.instanceCount=this.fogCount;const{position:r,seed:l}=this.particleGeometry.attributes;this.particleCount=Math.min(r.count,a.length);for(let o=0;o<this.particleCount;o++){const s=a[o];r.setXYZ(o,s.x,s.y,s.z),l.setXY(o,s.seed,s.leaf?2:s.ember?1:0)}this.particleGeometry.setDrawRange(0,this.particleCount);for(const o of[t,n,r,l])o.needsUpdate=!0}frame(e,a,t,n,r){this.fog.visible=e==="base"&&this.fogCount>0,this.particles.visible=e==="base"&&this.particleCount>0,this.clock.value=t?0:a,this.pulse.value=t?0:n,this.particleMaterial.uniforms.uSize.value=r,this.particleMaterial.uniforms.uEmbers.value=t?0:1}patchFlame(e,a){const t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(r,l)=>{t.call(e,r,l),r.uniforms.hvFlameClock=this.clock,r.uniforms.hvFlamePulse=this.pulse,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying float vHvFlamePhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vHvFlamePhase = 0.;
          #ifdef USE_INSTANCING
            vHvFlamePhase = dot(instanceMatrix[3].xz, vec2(2.7, 4.1));
          #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vHvFlamePhase;
uniform float hvFlameClock, hvFlamePulse;`).replace("#include <opaque_fragment>",`
          {
            float hvBeat = .5 * sin(hvFlameClock * 4.3 + vHvFlamePhase) + .3 * sin(hvFlameClock * 7.9 + vHvFlamePhase * 2.3) + .2 * sin(hvFlameClock * 12.7 + vHvFlamePhase * .7);
            float hvHot = ${a?"1.":"smoothstep(.55, .95, diffuseColor.r) * smoothstep(.3, .7, diffuseColor.g)"};
            // Dips only: painted flames are close to white already, so brighter would not show.
            outgoingLight *= 1. - hvHot * hvFlamePulse * (.5 + .5 * hvBeat);
          }
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${n}|hv-flame${a?"-glow":""}`,e}dispose(){this.scene.remove(this.fog,this.particles),this.fogGeometry.dispose(),this.fogMaterial.dispose(),this.particleGeometry.dispose(),this.particleMaterial.dispose()}}const ze=1,$e=2,re=3,se=4,Ne=[void 0,"wall","stairs","floor","floor"];class ft{constructor(){y(this,"window",{x0:0,y0:0,x1:0,y1:0,wide:0,tall:0,near:0});y(this,"lights",new Float64Array(0));y(this,"kinds",new Uint8Array(0));y(this,"source");y(this,"revision",0);y(this,"known",(e,a)=>Ne[this.kinds[this.at(e,a)]??0]);y(this,"mud",(e,a)=>this.kinds[this.at(e,a)]===se);y(this,"light",(e,a)=>this.lights[this.at(e,a)]??0)}read(e,a,t,n,r=0){const l=this.window,{x0:o,y0:s,x1:h,y1:d,wide:p,tall:C,near:b}=a,F=h-o+p*2,S=d-s+C*2;let x=e!==this.source||o!==l.x0||s!==l.y0||h!==l.x1||d!==l.y1||p!==l.wide||C!==l.tall||b!==l.near;this.lights.length!==F*S&&(this.lights=new Float64Array(F*S),this.kinds=new Uint8Array(F*S)),this.source=e,this.window=a;for(let i=s-C,v=0;i<d+C;i++)for(let g=o-p;g<h+p;g++,v++){const m=g<o-b||g>=h+b||i<s-b||i>=d+b,M=t(g,i),c=M===void 0?0:n(g,i,m),f=M===void 0?0:Math.max(c,r),T=f?M==="wall"?ze:f<=r?re:M==="stairs"?$e:M==="mud"?se:re:0;(T!==this.kinds[v]||!m&&f!==this.lights[v])&&(x=!0),this.kinds[v]=T,this.lights[v]=f}x&&this.revision++}at(e,a){const{x0:t,y0:n,x1:r,y1:l,wide:o,tall:s}=this.window;return e>=t-o&&e<r+o&&a>=n-s&&a<l+s?(a-n+s)*(r-t+o*2)+e-t+o:-1}}export{vt as EnhancedFx,X as EnhancedLight,dt as SOLID_ROOM_DEPTH,gt as SOLID_ROOM_REACH,ft as SolidSight,pt as SolidTerrain,nt as flameFlicker,lt as fogCells,ct as fxLeaves,ht as fxParticles,yt as solidFlameOrder,xt as solidLayout};

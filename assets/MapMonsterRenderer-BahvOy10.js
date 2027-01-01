var fo=Object.defineProperty;var po=(n,e,t)=>e in n?fo(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var S=(n,e,t)=>po(n,typeof e!="symbol"?e+"":e,t);import{m as ne}from"./BufferGeometryUtils-BJSiV9bA.js";import{p as qt,m as qe}from"./assets---aEQOEA.js";import{n as J,r as te,k as K,A as ht,a7 as Q,ar as Kt,i as Z,ah as Ve,ai as se,b5 as mo,S as Pe,a as ae,F as N,ap as jt,a9 as $t,a1 as dt,j as uo,o as D,V as _,C as Yt,R as vo,t as Oe,b6 as Jt,K as Qt,y as ft,b0 as wt,b7 as go,b8 as wo,b1 as yo,z as ge,X as xo,aT as Mo,H as pe,b9 as eo,a4 as to,ac as oo,x as Ge,B as pt,a8 as re,a2 as q,ag as V,I as G,a6 as lt,ba as bo,v as yt,O as So,f as xt,g as Mt,Q as Ao,al as Po,aj as bt,E as ko,e as St,m as ct,d as At,aP as Pt,L as Co,q as To,bb as kt,$ as Ct,aQ as Eo,b as _o,bc as zo,M as Ke,bd as so,aZ as je,a_ as Ro}from"./three.core-msULVAPL.js";import{W as Io}from"./three.module-CBYrVZIF.js";import{c as ao,G as Fo}from"./GLTFLoader-B4XoyYt2.js";import{MeshoptDecoder as Lo}from"./meshopt_decoder.module-BvwdjiD3.js";import{ae as U,aK as Ho,aL as No,aM as Uo,aN as Bo}from"./index-CPyUd9oh.js";import{l as Oo,p as Go}from"./modelLoader-BATlfXG-.js";import{M as Vo,ab as ze,a8 as $e,ac as Do,a4 as Wo,ad as Xo,a3 as Zo,ae as qo,af as Ko,ag as Tt,ah as jo,ai as $o,a0 as Yo,a1 as Jo,aj as Qo,ak as es,b as ts,c as os,n as Et}from"./animationPlayback-BW1c9UbN.js";import{M as ss}from"./modelSizing-D3ie5Y9g.js";import{b as as,a as is,c as ns}from"./crumble-CDLZhkpC.js";import{T as rs}from"./TerrainDepthMask-BmLO502V.js";import{M as ls}from"./DungeonTerrainRenderer-BDUxOz5J.js";import"./index-XuMnrZT2.js";import"./presentation-DVJOjJww.js";import"./items-CghLt56y.js";import"./dungeonStones-DwplUUg5.js";import"./pickupPolicy-DTIuMgOI.js";import"./equipment-Dwju9jC_.js";import"./classes-CdRJip8-.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-mO9bBM6M.js";import"./chronoStriker-BtDUGYeE.js";import"./stone-2ODepGf7.js";import"./index-zKVrWMI9.js";import"./monsterLootV2-B8q_04l4.js";import"./chestPool-CMKdMwbE.js";import"./audio-D1RxGpoh.js";import"./shopCatalog-DUVLSfHW.js";import"./bossMovie--RbteFTg.js";import"./assetCache-AuRlqgjE.js";import"./actorGrass-1WUA_KMG.js";const oe=Math.PI*2,H=n=>{const e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function be(n,e,t=Pe,s){const i=document.createElement("canvas");i.width=i.height=n;const o=i.getContext("2d");e(o,n);const a=new Yt(i);return a.colorSpace=t,a.wrapS=a.wrapT=vo,a.anisotropy=4,s==null||s.then(l=>{l&&(o.clearRect(0,0,n,n),e(o,n,l),a.needsUpdate=!0)}),a}function cs(n){return n==="forgotten-royal-tomb"?"royal-tomb-enhanced":`${n==="forgotten-arcane-library"?"star-eater-observatory":n}-enhanced`}function io(n,e,t){n.fillStyle="#5b5566",n.fillRect(0,0,e,e),t&&n.drawImage(t,t.width/2,0,t.width/2,t.height/2,0,0,e,e)}function no(n,e){const t=e/2,s=(i,o)=>[t+Math.sin(i)*o*e,t-Math.cos(i)*o*e];n.beginPath();for(const i of[.335,.25,.075])n.moveTo(t+i*e,t),n.arc(t,t,i*e,0,oe);for(let i=0;i<=7;i++){const o=s(i*3*oe/7,.25);i?n.lineTo(...o):n.moveTo(...o)}for(let i=0;i<14;i++){const o=(i+.5)*oe/14,a=.035+H(i)*.02;n.moveTo(...s(o,.268)),n.lineTo(...s(o,.318)),n.moveTo(...s(o-a,.3-H(i+20)*.02)),n.lineTo(...s(o+a,.285+H(i+40)*.02)),i%3===0&&(n.moveTo(...s(o+a,.318)),n.lineTo(...s(o,.3)))}}const hs=(n,e,t)=>{io(n,e,t);const s=e/2;for(let o=0;o<34;o++){const a=H(o+100)*oe,l=Math.pow(H(o+140),1.5)*.27*e,r=(.025+H(o+180)*.07)*e,c=s+Math.cos(a)*l,h=s+Math.sin(a)*l,d=n.createRadialGradient(c,h,0,c,h,r);d.addColorStop(0,"rgba(52,10,12,.42)"),d.addColorStop(.7,"rgba(44,9,12,.24)"),d.addColorStop(1,"rgba(40,8,12,0)"),n.fillStyle=d,n.fillRect(c-r,h-r,r*2,r*2)}const i=n.createRadialGradient(s,s,e*.2,s,s,e*.5);i.addColorStop(0,"rgba(14,11,16,0)"),i.addColorStop(1,"rgba(14,11,16,.5)"),n.fillStyle=i,n.fillRect(0,0,e,e),n.lineJoin=n.lineCap="round";for(const[o,a,l]of[[1.6,.013,"rgba(255,244,232,.26)"],[-.8,.015,"rgba(12,9,14,.55)"],[0,.009,"rgba(8,5,9,.92)"]])n.save(),n.translate(o*e/512,o*e/512),n.strokeStyle=l,n.lineWidth=a*e,no(n,e),n.stroke(),n.restore()},ds=(n,e)=>{n.fillStyle="#000",n.fillRect(0,0,e,e),n.lineJoin=n.lineCap="round";for(const[t,s,i]of[[.006,.03,"rgba(255,255,255,.4)"],[.0045,.006,"rgba(255,255,255,.9)"]])n.save(),n.shadowColor="#fff",n.shadowBlur=s*e,n.strokeStyle=i,n.lineWidth=t*e,no(n,e),n.stroke(),n.restore();for(let t=0;t<26;t++){const s=H(t+300)*e,i=H(t+340)*e,o=(.04+H(t+380)*.08)*e,a=n.createRadialGradient(s,i,0,s,i,o);a.addColorStop(0,"rgba(0,0,0,.75)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(s-o,i-o,o*2,o*2)}},fs=(n,e)=>{const t=n.createLinearGradient(0,0,0,e);t.addColorStop(0,"#ded9d2"),t.addColorStop(.3,"#aaa39b"),t.addColorStop(1,"#77695e"),n.fillStyle=t,n.fillRect(0,0,e,e);for(let i=0;i<260;i++){const o=H(i)*e,a=Math.pow(H(i+500),.7)*e,l=(.006+H(i+900)*.03)*e,r=(.02+H(i+1300)*.16)*e;n.fillStyle=[`rgba(158,84,40,${.1+H(i+7)*.26})`,`rgba(112,58,34,${.14+H(i+7)*.28})`,`rgba(20,16,16,${.1+H(i+7)*.25})`,`rgba(236,228,216,${H(i+7)*.3})`][i%4],n.beginPath(),n.ellipse(o,a,l,r,0,0,oe),n.fill()}const s=n.createLinearGradient(0,0,0,e*.55);s.addColorStop(0,"rgba(96,18,16,.42)"),s.addColorStop(.5,"rgba(84,16,15,.26)"),s.addColorStop(1,"rgba(50,10,12,0)"),n.fillStyle=s,n.fillRect(0,0,e,e*.55)},ps=(n,e)=>{const t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)},_t=new Map;let ms;const ro=()=>ms??(ms={glow:be(512,ds),iron:be(256,fs),spot:be(64,ps)});function us(n){let e=_t.get(n);if(!e){const t=new mo().loadAsync(qt(`/models/dungeon/${cs(n)}/solid/atlas.webp`)).catch(()=>{});e={side:be(512,io,Pe,t),top:be(512,hs,Pe,t)},_t.set(n,e)}return e}function zt(n,e,t,s,i){const a=t-e,l=[[1.03,0],[1.02,.3],[1,.72],[.955,1]],r=[],c=[],h=[],d=[],x=M=>{const f=oe/8,w=(M%f+f)%f-f/2;return Math.cos(f/2)/Math.cos(w)};l.forEach(([M,f],w)=>{for(let P=0;P<=48;P++){const A=P%48,E=A/48*oe,v=w>=2&&H(s+A*3.7)>.74?.03+H(s+A)*.035:0,g=n*x(E)*M*(1+(H(s+A*5.1+w)-.5)*.018-v*(w===3?1:.45)),T=e+a*f-(w===3?v*a*2.4:0);r.push(Math.sin(E)*g,T,Math.cos(E)*g),c.push(P/48*3,T*1.4+s*.13);const k=.42+f*.58;h.push(k,k,k)}});for(let M=0;M<l.length-1;M++)for(let f=0;f<48;f++){const w=M*49+f,P=w+48+1;d.push(w,w+1,P,P,w+1,P+1)}if(!i){const M=(l.length-1)*49,f=r.length/3;for(let w=0;w<48;w++){const P=r[(M+w)*3],A=r[(M+w)*3+2];r.push(P,r[(M+w)*3+1],A),c.push(P+.5,A+.5),h.push(1,1,1)}r.push(0,t,0),c.push(.5,.5),h.push(.35,.35,.35);for(let w=0;w<48;w++)d.push(f+w,f+(w+1)%48,f+48)}const b=new ae;b.setAttribute("position",new N(r,3)),b.setAttribute("uv",new N(c,2)),b.setAttribute("color",new N(h,3)),b.setIndex(d);const u=b.toNonIndexed();return u.computeVertexNormals(),u}function lo(n,e,t=0,s=0){return new jt(n,32).rotateX(-Math.PI/2).translate(t,e,s)}function vs(n,e,t,s,i){const o=.028+H(i)*.009,a=new $t([[o*2.1,0],[o*1.75,.008],[o*1.12,.02],[o*1.02,s*.5],[o,s*.9],[o*.86,s],[o*.5,s-.008],[0,s-.01]].map(([r,c])=>new dt(r,c)),14),l=[0,1,2,3].map(r=>{const c=H(i+r*3)*oe,h=s*(.25+H(i+r*7)*.5);return new uo(.0075+H(i+r)*.004,h,3,6).translate(Math.sin(c)*o,s-h/2-.012,Math.cos(c)*o)});return ne([a,...l].map(r=>r.toNonIndexed())).translate(n,t,e)}function gs(){const n=[[0,0],[.011,.008],[.0155,.022],[.012,.042],[.0055,.062],[0,.08]],e=new $t(n.map(([o,a])=>new dt(o,a)),10),t=e.getAttribute("position"),s=[],i=new D;for(let o=0;o<t.count;o++){const a=t.getY(o)/.08;i.set(16773311).lerp(new D(16742946),Math.pow(a,1.3)),s.push(i.r,i.g,i.b)}return e.setAttribute("color",new N(s,3))}const ws=[5055592,6956152,9183044,11015183],Rt=0,ys=4022642,It=10721940,Re=.07,Ie=.13,Ft=[[-.31,-.29,.19],[-.36,-.21,.11],[.32,-.3,.15],[-.33,.28,.13],[.33,.27,.2],[.26,.34,.1]];function xs(n){const e=new J,t=us(n),{glow:s,spot:i}=ro(),o=new te({color:It,map:t.side,bumpMap:t.side,bumpScale:1.4,vertexColors:!0,roughness:.95}),a=new te({color:It,map:t.top,bumpMap:t.top,bumpScale:2,roughness:.88,emissive:Rt,emissiveMap:s}),l=new te({color:4863283,roughness:.5}),r=new K({vertexColors:!0}),c=new K({map:i,color:0,transparent:!0,opacity:.6,depthWrite:!1}),h=new K({map:i,color:16747066,transparent:!0,opacity:.2,depthWrite:!1,blending:ht}),d=(u,M)=>{const f=new Z(u,M);return e.add(f),f};d(new Q(1.24,1.24).rotateX(-Math.PI/2).translate(0,.003,.03),c),d(ne([zt(.5,0,Re,11,!1),zt(.415,Re-.004,Ie,47,!0)]),o),d(lo(.388,Ie-.002),a),d(ne(Ft.map(([u,M,f],w)=>vs(u,M,Math.hypot(u,M)>.4?Re-.004:Ie-.004,f,w*11+3))),l);const x=gs(),b=Ft.map(([u,M,f])=>{const w=(Math.hypot(u,M)>.4?Re:Ie)+f-.016,P=d(x,r);P.position.set(u,w,M);const A=d(new Q(.3,.3),h);return A.position.set(u,w+.03,M),A.rotation.x=-.7,{mesh:P,light:A}});return{root:e,update({altar:u},M){if(!u)return;const f=u.active&&!u.sealed;a.emissive.setHex(u.sealed?ys:u.active?ws[Math.max(0,Math.min(3,u.level))]:Rt),a.emissiveIntensity=f?1.15+u.level*.3+Math.sin(M/420)*.25:.6,b.forEach(({mesh:w,light:P},A)=>{w.visible=P.visible=f;const E=Math.sin(M/83+A*2.1)*.1+Math.sin(M/37+A*5.3)*.06;w.scale.set(1-E*.4,1+E,1-E*.4),w.rotation.z=Math.sin(M/310+A*1.7)*.09,P.scale.setScalar(1+E*.6)})}}}const Lt=.5,Ms=.27,Fe=[-1,0,1].flatMap(n=>(n?[-1,0,1]:[-1.45,-.5,.5,1.45]).map(e=>({x:e*(n?.28:.25),z:n*Ms}))),bs=new Kt(new _(0,1,0),0);function Ss(){const n=new J,{iron:e,spot:t}=ro(),s=new te({map:e,bumpMap:e,bumpScale:1.6,roughness:.5,metalness:.1,clippingPlanes:[bs]}),i=new te({map:e,color:11576216,roughness:.85}),o=new K({color:394503}),a=new K({map:t,color:0,transparent:!0,opacity:.75,depthWrite:!1});n.add(new Z(ne(Fe.map(({x:r,z:c})=>new Q(.25,.25).rotateX(-Math.PI/2).translate(r,.002,c))),a)),n.add(new Z(ne(Fe.map(({x:r,z:c})=>lo(.07,.005,r,c))),o)),n.add(new Z(ne(Fe.map(({x:r,z:c},h)=>new Ve(.072,.013,5,12).rotateX(-Math.PI/2).rotateY(h).translate(r,.006,c))),i));const l=new Z(ne(Fe.map(({x:r,z:c},h)=>{const d=Lt*(.84+H(h+60)*.16);return new se(.064,d,4,1).toNonIndexed().rotateY(.4+H(h+80)*1.2).translate(0,d/2,0).rotateX((H(h+20)-.5)*.14).rotateZ((H(h+40)-.5)*.14).translate(r,0,c)})),s);return l.geometry.computeVertexNormals(),n.add(l),{root:n,update({spikes:r}){r&&(l.position.set(r.shiver*.008,(r.rise-1)*Lt,0),l.visible=r.rise>0)}}}const As={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],12:[0,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07],13:[0,-.11,-.1,-.11,-.11,-.11,-.11,-.11,-.11,-.11,-.11],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],20:[0,-.09,-.09,-.1,-.1,-.1,-.1,-.1,-.09,-.09,-.09],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],35:[0,-.11,-.12,-.11,-.11,-.11,-.1,-.1,-.1,-.1,-.1],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],44:[0,0,-.01,-.03,-.04,-.06,-.08,-.09,-.11,-.12,-.12],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],71:[0,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13],75:[0,0,0,0,0,0,-.05,-.07,-.08,-.09,-.09],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],95:[0,-.07,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],100:[0,0,0,0,-.01,-.04,-.09,-.11,-.12,-.13,-.14],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,-.01,-.1,-.12,-.13,-.13],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,-.02,-.04,-.05,-.07,-.08,-.09,-.1,-.1],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],191:[0,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},Ps=As;function ks(n,e){const t=Ps[n];if(!t)return 0;const s=Math.max(0,Math.min(1,e))*(t.length-1),i=Math.min(t.length-2,Math.floor(s));return t[i]+(t[i+1]-t[i])*(s-i)}const Cs=Math.PI*1.5,Ts="YXZ";function Es(n,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(n),offsetZ:t*Math.cos(n)}}const I=`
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
`;function _s(n,e){const t=n.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+n.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+n.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
`+e.replace("void main() {",`void main() {
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const ke=`
  // 0..1 as it gathers, and as it is thrown off at the end.
  float reel() { return ease(uT / .32); }
  float freed() { return smoothstep(.6, 1., uT); }
  float orbit() { return uClock * 3.3 * (1. - uCalm); }
  // A tilted ring that lurches about the head like a dropped coin.
  vec3 crown(float a, float radius) {
    float lean = uClock * 1.5 * (1. - uCalm);
    return vec3(cos(a) * radius, 1.06 + .08 * cos(a - lean), sin(a) * radius);
  }
`,me=I+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,zs=I+`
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
`,Rs=I+`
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
`,Is=I+`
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
`,Fs=I+`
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
`,Ls=I+`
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
`,Ht=I+`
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
`,Nt=I+`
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
`,Hs=I+ke+`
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
    #elif SMOKE_SHAPE == 6
      // Soot wound round a reeling head, thinning as it climbs.
      life = fract(uClock / 2.8 + aSeed.z);
      a += orbit() * .55 + life * .8; at = crown(a, .3 + .12 * aSeed.w) * vec3(reel(), 1., reel()); at.y += .18 * life - .07; size = .34 + .3 * life;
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
`,Ns=I+`
  uniform vec3 uDark, uLight; uniform float uStrength;
  varying vec2 vUv; varying float vLife, vSeed;
  void main() {
    vec2 p = vUv - .5; float r = length(p) * 2.;
    float body = fbm(vec3(p * 4.4 + vSeed, vLife * 1.3 + vSeed)), shade = body - fbm(vec3((p + vec2(-.05, .07)) * 4.4 + vSeed, vLife * 1.3 + vSeed));
    float density = smoothstep(1., .15, r + (body - .5) * .9) * smoothstep(.2 + vLife * .22, .74, body + .16);
    float life = smoothstep(0., .16, vLife) * (1. - smoothstep(.5, 1., vLife));
    #if SMOKE_SHAPE >= 5
      life *= presence();
    #endif
    gl_FragColor = vec4(mix(uDark, uLight, clamp(body * .9 + shade * 4. - .1, 0., 1.)), density * life * uStrength);
  }
`,Ye=I+ke+`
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
    #elif SPARK_SHAPE == 7
      // Gold dust shed by the wheeling stars.
      float b = a + orbit() * .4 + t * 1.5; vec3 p = crown(b, .34 + .3 * t * aSeed.y); p.y += (aSeed.z - .3) * .4 * t - .3 * t * t;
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
    #elif SPARK_SHAPE == 7
      float t = fract(uClock / 1.7 + aSeed.w), trail = .06, width = .006 + .008 * aSeed.y;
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
    #elif SPARK_SHAPE == 7
      vBright = smoothstep(0., .12, t) * pow(1. - t, 1.2) * (.6 + .4 * sin(t * 40. + aSeed.x * 50.)) * presence();
    #else
      vBright = smoothstep(0., .03, t) * pow(1. - t, 1.3) * (.75 + .25 * sin(t * 70. + aSeed.x * 50.));
    #endif
    gl_Position = projectionMatrix * eye;
    if (t <= 0. || t >= 1. || (uCalm > .5 && aIndex > .35)) gl_Position = vec4(2., 2., 2., 1.);
  }
`,Je=I+`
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
`,Us=I+`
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
`,Bs=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,Os=I+`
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
`,Gs=I+`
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
`,Vs=I+`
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
`,Ds=I+`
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
`,Ws=I+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,Xs=I+`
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
`,Zs=I+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,qs=I+`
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
`,Ks=I+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,js=I+ke+`
  attribute vec4 aSeed; attribute float aIndex;
  varying vec3 vNormal, vPlace; varying float vTip, vHeat;
  void main() {
    float off = freed(), rock = uClock * (1.2 + aSeed.w * .9) * (1. - uCalm) + aSeed.x * 6.;
    float a = aIndex * 6.2831853 + orbit() + sin(uClock * 1.3 + aSeed.z * 9.) * .14 * (1. - uCalm);
    vec3 at = crown(a, .38 + (aSeed.y - .5) * .07) * vec3(reel(), 1., reel()) + vec3(0., (aSeed.z - .5) * .09, 0.);
    // Struck loose at the end: flung outwards, then falling.
    at += vec3(cos(a), 0., sin(a)) * off * .4 + vec3(0., .16 * off - .95 * off * off, 0.);
    // Leaning back to the camera above, rocking far enough to show their sides.
    mat3 turn = spin(vec3(1., 0., 0.), -.7) * spin(vec3(0., 1., 0.), sin(rock) * .8) * spin(vec3(0., 0., 1.), rock * .45 + off * 5.);
    vNormal = normalize(mat3(modelMatrix) * (turn * normal)); vPlace = position * 17. + aSeed.xyz * 11.; vTip = length(position.xy) / .105;
    vHeat = (.65 + .35 * sin(uClock * 2.3 * (1. - uCalm) + aSeed.w * 9.)) * (1. - off);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at + turn * position * (1.05 + .3 * aSeed.w) * reel() * (1. - smoothstep(.6, 1., off)), 1.);
  }
`,$s=I+`
  varying vec3 vNormal, vPlace; varying float vTip, vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    if (dot(n, v) < 0.) n = -n;
    float grain = fbm(vPlace * 1.6), pit = smoothstep(.5, .72, fbm(vPlace * .8 + 5.)), lit = max(dot(n, l), 0.);
    // Old gold: near black where it lies in shade, brown with age, bright only where the edges are rubbed bare.
    vec3 color = mix(vec3(.07, .042, .018), vec3(.78, .54, .2), pow(lit, 1.5) * (.55 + .65 * grain));
    color = mix(color, vec3(.1, .075, .05) * (.5 + lit), pit * .75);
    color += vec3(1., .82, .48) * pow(max(dot(n, normalize(l + v)), 0.), 26.) * (.35 + .6 * grain) * (1. - pit);
    color += vec3(.95, .55, .14) * (smoothstep(.45, 1.05, vTip) * .3 + pow(1. - max(dot(n, v), 0.), 3.) * .35) * vHeat;
    gl_FragColor = vec4(color, 1.);
  }
`,Ys=I+ke+`
  varying vec2 vBand;
  void main() {
    vBand = position.xy;
    vec3 at = crown(position.x, .36 + .04 * sin(position.x * 3. - orbit() * .6)) * vec3(reel(), 1., reel());
    at += vec3(cos(position.x) * .5, .85, sin(position.x) * .5) * position.y * .13;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
  }
`,Js=I+ke+`
  varying vec2 vBand;
  void main() {
    float a = vBand.x - orbit() * .8;
    float torn = fbm(vec3(cos(a) * 2.6, sin(a) * 2.6, vBand.y * 1.6 + uClock * .35 * (1. - uCalm)));
    float strand = pow(1. - abs(2. * torn - 1.), 4.), rim = pow(1. - abs(vBand.y), 1.4);
    gl_FragColor = vec4(mix(vec3(.5, .22, .03), vec3(1., .8, .42), strand), strand * rim * smoothstep(.2, .55, noise(vec3(cos(a) * 1.4, sin(a) * 1.4, 5.))) * .8 * reel() * (1. - freed()));
  }
`,Qs=I+`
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
`,ea=I+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,ta=I+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,oa=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,sa=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,aa=I+`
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
`,co={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},stun:{color:16756816,intensity:2.5,height:1.1},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function ia(n,e){const t=Math.max(0,Math.min(1,e));return n==="parry"||n==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const $=-3;function Ce(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function na(){const n=Ce(71),e=[],t=[],s=[],i=[],o=[],a=(r,c,h,d,x,b)=>{const u=new re(d*.72,d,h*.74,6,3).translate(0,h*.37,0),M=new se(d*.72,h*.26,6,1).translate(0,h*.87,0),f=Math.atan2(c,r),w=n(),P=new q().makeRotationAxis(new _(Math.sin(f),0,-Math.cos(f)),x).multiply(new q().makeRotationY(n()*Math.PI));for(const A of[u,M]){const E=A.toNonIndexed().applyMatrix4(P),v=E.getAttribute("position");E.computeVertexNormals();const g=E.getAttribute("normal");for(let T=0;T<v.count;T+=3){const k=[0,0,0];for(let m=T;m<T+3;m++)k[0]+=v.getX(m)/3,k[1]+=v.getY(m)/3,k[2]+=v.getZ(m)/3;const p=n();for(let m=T;m<T+3;m++)e.push(v.getX(m),v.getY(m),v.getZ(m)),t.push(g.getX(m),g.getY(m),g.getZ(m)),s.push(r,0,c),i.push(k[0],k[1],k[2]),o.push(b,w,p)}E.dispose(),A.dispose()}};for(let r=0;r<9;r++){const c=r/9*Math.PI*2+n()*.35,h=Math.sin(c)>.35;a(Math.cos(c)*.36,Math.sin(c)*.34,(h?.34:.8)+n()*.22,.075+n()*.05,.12+n()*.2,n()*.07)}for(let r=0;r<12;r++){const c=n()*Math.PI*2,h=.44+n()*.14;a(Math.cos(c)*h,Math.sin(c)*h,.12+n()*.17,.03+n()*.03,.35+n()*.4,.05+n()*.1)}const l=new ae;return l.setAttribute("position",new N(e,3)),l.setAttribute("normal",new N(t,3)),l.setAttribute("aBase",new N(s,3)),l.setAttribute("aCentre",new N(i,3)),l.setAttribute("aInfo",new N(o,3)),l}function ra(){const n=Ce(97),e=[],t=[],s=[],i=[],o=.19;for(const[l,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new pt(o,o,o*.8,2,2,2),h=c.toNonIndexed().translate(l*o,r*o,0),d=h.getAttribute("position"),x=h.getAttribute("normal");for(let b=0;b<d.count;b+=3){const u=[0,0,0],M=[n(),n(),n()];for(let f=b;f<b+3;f++)u[0]+=d.getX(f)/3,u[1]+=d.getY(f)/3,u[2]+=d.getZ(f)/3;for(let f=b;f<b+3;f++)e.push(d.getX(f),d.getY(f),d.getZ(f)),t.push(x.getX(f),x.getY(f),x.getZ(f)),s.push(...u),i.push(...M)}h.dispose(),c.dispose()}const a=new ae;return a.setAttribute("position",new N(e,3)),a.setAttribute("normal",new N(t,3)),a.setAttribute("aCentre",new N(s,3)),a.setAttribute("aInfo",new N(i,3)),a}function la(){const n=Ce(113),e=[],t=[],s=[],i=[],o=[],a=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,r=[0,.42,.84,1],c=a.length,h=r.map((f,w)=>a.map(()=>w===1?[(n()-.5)*.11,(n()-.5)*.11]:[0,0])),d=(f,w)=>{const[P,A]=a[w%c],[E,v]=h[f][w%c],g=r[f];return new _(P*g+E,A*g+v,.11*(1-g*g))},x=(f,w,P,A)=>{const E=f.map(g=>new _(g.x,g.y,g.z-l)),v=(g,T,k,p)=>{const m=new _().subVectors(T,g).cross(new _().subVectors(k,g)).normalize();[g,T,k].forEach((y,C)=>{e.push(y.x,y.y,y.z),t.push(m.x,m.y,m.z),s.push(A.x,A.y,A.z),i.push(...P),o.push(p[C])})};for(let g=1;g<f.length-1;g++)v(f[0],f[g],f[g+1],[w[0],w[g],w[g+1]]),v(E[0],E[g+1],E[g],[w[0],w[g+1],w[g]]);for(let g=0;g<f.length;g++){const T=(g+1)%f.length;v(f[g],E[g],E[T],[w[g],w[g],w[T]]),v(f[g],E[T],f[T],[w[g],w[T],w[T]])}};for(let f=0;f<c;f+=2)x([d(0,0),d(1,f+2),d(1,f+1),d(1,f)],[0,r[1],r[1],r[1]],[n(),n(),n()],d(1,f+1).multiplyScalar(.6));let b=[],u=new _;for(let f=1;f<=c;f++)f%2&&(b=[n(),n(),n()],u=d(2,f+1).lerp(d(1,f+1),.4)),x([d(1,f),d(1,f+1),d(2,f+1),d(2,f)],[r[1],r[1],r[2],r[2]],b,u),x([d(2,f),d(2,f+1),d(3,f+1),d(3,f)],[r[2],r[2],1,1],b,u);const M=new ae;return M.setAttribute("position",new N(e,3)),M.setAttribute("normal",new N(t,3)),M.setAttribute("aCentre",new N(s,3)),M.setAttribute("aInfo",new N(i,3)),M.setAttribute("aRim",new N(o,1)),M}function ca(){const n=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new eo(new to(n.map(([t,s])=>new dt(t,s))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function ha(){const n=Ce(67),e=[],t=.034,s=Array.from({length:10},(o,a)=>{const l=a*Math.PI/5+Math.PI/2,r=a%2?.042:.105*(.86+n()*.14);return[Math.cos(l)*r,Math.sin(l)*r,0]});for(let o=0;o<10;o++){const a=s[o],l=s[(o+1)%10];e.push(0,0,t,...a,...l,0,0,-t,...l,...a)}const i=new ae;return i.setAttribute("position",new N(e,3)),i.computeVertexNormals(),i}function da(){return new Q(Math.PI*2,2,72,1).translate(Math.PI,0,0)}function ee(n,e,t){const s=new oo,i=Ce(t);s.index=n.index;for(const o of["position","normal","uv"])n.getAttribute(o)&&s.setAttribute(o,n.getAttribute(o));return s.setAttribute("aSeed",new Ge(Float32Array.from({length:e*4},i),4)),s.setAttribute("aIndex",new Ge(Float32Array.from({length:e},(o,a)=>a/e),1)),s.instanceCount=e,s}function fa(){const e=[],t=[],s=[];for(let o=0;o<=48;o++){const a=o/48,l=(a-.5)*Math.PI*1.15,r=Math.sin(a*Math.PI),c=.94,h=c-.03-.3*Math.pow(r,.8);for(const[d,x]of[[h,0],[c,1]])e.push(Math.sin(l)*d,0,Math.cos(l)*d),t.push(a,x);if(o<48){const d=o*2;s.push(d,d+1,d+2,d+1,d+3,d+2)}}const i=new ae;return i.setAttribute("position",new N(e,3)),i.setAttribute("uv",new N(t,2)),i.setIndex(s),i}class pa{constructor(e){S(this,"active",new Map);S(this,"idle",[]);S(this,"shown",new Set);S(this,"shapes",[]);S(this,"geometry");this.scene=e;const t=new Q(1,1),s=new Oe(1,3),i=new Ve(.052,.019,8,18);i.scale(1.45,1,1);const o=new se(.042,.46,6),a=ca(),l=ha();this.shapes.push(t,s,i,o,a,l),this.geometry={ice:na(),ground:new Q(2,2).rotateX(-Math.PI/2),quad:t,smoke:ee(t,16,5),sparks:ee(t,90,11),snow:ee(t,46,23),bubbles:ee(s,22,31),chain:ee(i,44,41),slash:fa(),cross:ra(),shield:la(),spikes:ee(o,9,53),letters:ee(a,3,61),stars:ee(l,5,73),wisp:da()}}build(e){const t={uT:{value:0},uToward:{value:new _(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new Jt}},s=new J,i=[],o=(c,h,d,x,{own:b={},glow:u=!1,side:M=ge,depthWrite:f=!1,defines:w={}}={})=>{const P=new ft({...x===$?{vertexShader:h,fragmentShader:d}:_s(h,d),uniforms:{...t,...b},defines:w,transparent:!0,depthWrite:f,side:M,...u?{blending:yo,blendSrc:wo,blendDst:wt,blendSrcAlpha:go,blendDstAlpha:wt}:{}}),A=new Z(c,P);return A.frustumCulled=!1,A.userData.order=x,s.add(A),i.push(P),A},a=c=>({value:new D().setHex(c,xo)}),l=(c,h,d,x,b)=>o(this.geometry.smoke,Hs,Ns,b,{own:{uDark:a(c),uLight:a(h),uStrength:{value:x}},defines:{SMOKE_SHAPE:String(d)}}),r=(c,h,d,x)=>o(this.geometry.sparks,Ye,Je,x,{own:{uHot:a(c),uCool:a(h)},glow:!0,defines:{SPARK_SHAPE:String(d)}});return e==="freeze"?(o(this.geometry.ground,me,zs,$),o(this.geometry.ice,Ht,Nt,1,{side:Mo}),o(this.geometry.ice,Ht,Nt,2,{side:pe}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,Ye,Je,4,{own:{uHot:a(16777215),uCool:a(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,me,Rs,$),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,Us,Bs,3,{side:pe})):e==="silence"?(o(this.geometry.ground,me,Is,$,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Qs,ea,2,{side:pe,depthWrite:!0}),r(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,me,Ws,$,{glow:!0}),o(this.geometry.shield,Vs,Ds,2,{side:ge,depthWrite:!0}),r(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,me,Fs,$,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,Os,Gs,2,{side:pe,depthWrite:!0}),o(this.geometry.spikes,Xs,Zs,3,{side:pe,depthWrite:!0}),r(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,me,Ls,$),l(1711174,8357592,5,.34,1),o(this.geometry.snow,Ye,Je,2,{own:{uHot:a(16777215),uCool:a(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,qs,Ks,3,{side:pe,depthWrite:!0})):e==="stun"?(l(394245,5917760,6,.6,1),o(this.geometry.stars,js,$s,2,{side:ge,depthWrite:!0}),o(this.geometry.wisp,Ys,Js,3,{glow:!0}),r(16770736,12087324,7,4)):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,ta,oa,2,{own:{uHot:a(16774106),uCool:a(16751164)},glow:!0}),r(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,sa,aa,2,{glow:!0}),r(16769712,16728594,1,3)),{cue:e,group:s,uniforms:t,materials:i}}update(e,t){var l,r,c,h;let s=this.active.get(e.key);if(!s){const d=this.idle.findIndex(x=>x.cue===e.cue);s=d>=0?this.idle.splice(d,1)[0]:this.build(e.cue),this.active.set(e.key,s)}this.shown.add(e.key);const{group:i,uniforms:o}=s;i.parent||this.scene.add(i),i.position.set(t.x,0,t.z),i.scale.setScalar(e.size);for(const d of i.children){const x=d.userData.order;d.renderOrder=t.renderOrder+x*.001,d.visible=x!==$||e.half!=="front",x===$&&d.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((r=e.ground)==null?void 0:r.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const a=o.uToward.value;a.set(((c=e.toward)==null?void 0:c.x)??0,0,(((h=e.toward)==null?void 0:h.y)??1)*t.rowDepth),a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize()}prune(e){for(const[t,s]of this.active)if(!this.shown.has(t)&&(s.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(s);else for(const i of s.materials)i.dispose();this.shown.clear()}warm(e,t){const s=Object.keys(co).map(o=>this.build(o)),i=new Qt;for(const{group:o}of s)i.add(o);e.compile(i,t);for(const o of s)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Le={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620},volley:{muzzleReach:.45,muzzleHeight:.45,hitHeight:.56,impactMs:260},arrow:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.58,impactMs:240},harpoon:{muzzleReach:.4,muzzleHeight:.5,hitHeight:.56,impactMs:260},shard:{muzzleReach:.3,muzzleHeight:.6,hitHeight:.58,impactMs:320},orb:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.6,impactMs:340},star:{muzzleReach:.35,muzzleHeight:.5,hitHeight:.6,impactMs:340},fireball:{muzzleReach:.45,muzzleHeight:.6,hitHeight:.6,impactMs:360},flame:{muzzleReach:.45,muzzleHeight:.35,hitHeight:.5,impactMs:380}},Y=n=>Math.max(0,Math.min(1,n)),z=(n,e)=>{const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Qe=220,Me=96,ue=8,ma=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,ua=`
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
}`;function De(n){const e=[],t=[],s=[],i=new D;for(const[a,l]of n){const r=a.index?a.toNonIndexed():a;r.computeVertexNormals(),e.push(...r.attributes.position.array),t.push(...r.attributes.normal.array),i.setHex(l);for(let c=0;c<r.attributes.position.count;c++)s.push(i.r,i.g,i.b);r.dispose(),a.dispose()}const o=new ae;return o.setAttribute("position",new N(e,3)),o.setAttribute("normal",new N(t,3)),o.setAttribute("color",new N(s,3)),o}function va(){const n=[[new re(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new se(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new re(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new re(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new pt(.006,.058,.12).translate(0,.042,-.375);n.push([t.rotateZ(e*Math.PI*2/3),11680298])}return De(n).scale(1.25,1.25,1.15)}function ga(){const n=[[new re(.015,.015,.42,6).rotateX(Math.PI/2).translate(0,0,-.28),16050904],[new se(.036,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),16777215]];for(let e=0;e<3;e++)n.push([new pt(.006,.034,.11).translate(0,.03,-.43).rotateZ(e*Math.PI*2/3),16777215]);return De(n).scale(1.2,1.2,1.1)}function wa(){const n=[[new re(.018,.024,.5,7).rotateX(Math.PI/2).translate(0,0,-.34),15764074],[new se(.04,.15,5).rotateX(Math.PI/2).translate(0,0,-.075),14677247]];for(const e of[-1,1])n.push([new se(.018,.13,4).rotateX(-Math.PI/2).rotateY(e*.5).translate(e*.045,0,-.17),14677247]);return De(n).scale(1.2,1.2,1.1)}function ya(){const n=new to;for(let e=0;e<10;e++){const t=e*Math.PI/5+Math.PI/2,s=e%2?.055:.13;n[e?"lineTo":"moveTo"](Math.cos(t)*s,Math.sin(t)*s)}return new eo(n,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02)}function xa(){return De([[new Oe(.1,3),4868429],[new Ve(.099,.007,6,28),1512986],[new re(.02,.02,.012,10).translate(0,.099,0),1512986]])}const Ma=new D(16777215);function ba(){return new ft({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:"varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vNormal2 = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-p.xyz); vTint = instanceColor; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { float facing = max(0.0, dot(normalize(vNormal2), normalize(vView))); float level = max(vTint.r, max(vTint.g, vTint.b)); float cover = pow(facing, 2.4) * sqrt(level); gl_FragColor = vec4(vTint / max(level, 0.001), 1.0);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * 0.75);
}`})}class Sa{constructor(e){S(this,"balls");S(this,"quarrels");S(this,"wakes");S(this,"arrows");S(this,"harpoons");S(this,"shards");S(this,"cores");S(this,"stars");S(this,"halos");S(this,"solids");S(this,"chips");S(this,"sparks");S(this,"puffs");S(this,"place");S(this,"look");S(this,"meshes");S(this,"clouds",[]);S(this,"matrix",new q);S(this,"turn",new V);S(this,"roll",new V);S(this,"size",new _);S(this,"tint",new D);const t=o=>new te({flatShading:!1,...o});this.balls=new G(xa(),t({vertexColors:!0,metalness:.55,roughness:.42}),ue),this.quarrels=new G(va(),t({vertexColors:!0,metalness:.15,roughness:.55}),ue),this.wakes=new G(new se(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new K({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),ue),this.arrows=new G(ga(),t({vertexColors:!0,metalness:.1,roughness:.6}),ue),this.harpoons=new G(wa(),t({vertexColors:!0,metalness:.15,roughness:.5}),ue),this.shards=new G(new lt(1),t({metalness:.1,roughness:.18,flatShading:!0,emissive:2906746}),Me),this.cores=new G(new Oe(1,2),new K({color:16777215}),Me),this.stars=new G(ya(),t({metalness:.2,roughness:.4,emissive:6965760}),ue),this.halos=new G(new Oe(1,3),ba(),Me),this.chips=new G(new bo(1),t({metalness:.2,roughness:.75,flatShading:!0}),Me),this.sparks=new G(new lt(1),new K({color:16777215}),Me);const s=new Q(1,1),i=new oo;i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv),this.place=new Ge(new Float32Array(Qe*4),4).setUsage(yt),this.look=new Ge(new Float32Array(Qe*4),4).setUsage(yt),i.setAttribute("aPlace",this.place),i.setAttribute("aLook",this.look),this.puffs=new Z(i,new ft({vertexShader:ma,fragmentShader:ua,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks,this.arrows,this.shards,this.cores,this.stars,this.halos])o.setColorAt(0,this.tint.setHex(16777215));this.solids=[this.balls,this.quarrels,this.wakes,this.arrows,this.harpoons,this.shards,this.cores,this.stars,this.halos,this.chips,this.sparks],this.meshes=[...this.solids,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const a of this.solids)a.count=0;this.clouds.length=0;let s;const i=t.splitZ??0,o=a=>!t.half||t.half==="back"==a.z<i;for(const a of e){const l=Le[a.kind];if(a.ageMs<0||a.ageMs>a.flightMs+l.impactMs)continue;const r=t.project(a.from.x,a.from.y),c=t.project(a.to.x,a.to.y),h=Math.hypot(c.x-r.x,c.z-r.z)||1,d=Math.min(l.muzzleReach,h*.45),x=new _((c.x-r.x)/h,0,(c.z-r.z)/h),b=new _(r.x,a.muzzleHeight??l.muzzleHeight,r.z).addScaledVector(x,d),u=new _(c.x,l.hitHeight,c.z).addScaledVector(x,-.12),M=u.clone().sub(b),f=M.length(),w=M.clone().divideScalar(f||1),P=a.ageMs/Math.max(1,a.flightMs),A=a.ageMs-a.flightMs,E=Y(A/l.impactMs),v=!!a.reducedMotion;if(a.kind!=="bolt"&&a.kind!=="cannonball"){const g=this.spell(a,b,u,M,w,P,A,E,v,o);g&&g.intensity>((s==null?void 0:s.intensity)??0)&&(s=g);continue}if(A<0){const g=b.clone().addScaledVector(M,P);if(this.turn.setFromUnitVectors(new _(0,0,1),w),o(g))if(a.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new _(0,0,1),P*5)),this.add(this.quarrels,g,this.turn,1);const T=Math.min(.9,f*P-.3);T>0&&this.add(this.wakes,g.clone().addScaledVector(w,-.5),this.turn,this.size.set(1,1,T))}else this.add(this.balls,g,this.turn.multiply(this.roll.setFromAxisAngle(new _(1,0,0),P*11)),1)}if(a.kind==="cannonball"){this.muzzleSmoke(b,x,a.ageMs,v,o);for(let p=0;p<(v?6:34);p++){const m=(p+.5)/(v?6:34)*a.flightMs,y=a.ageMs-m;if(y<0||y>240)continue;const C=y/240,R=b.clone().addScaledVector(M,m/a.flightMs);R.y+=C*.1+(z(p,1)-.5)*(.04+C*.16),R.z+=(z(p,20)-.5)*.05,this.cloud(R,.045+z(p,21)*.06+C*.1,Y(.75-C*5),(1-C)**1.6*(.2+z(p,22)*.3),p+.3,.42,o)}A>=0&&this.explode(u,E,v,o);const g=Y(1-a.ageMs/90),T=A>=0?Math.pow(1-E,3):0,k=Math.max(g*9,T*14)*(v?.4:1);if(k>((s==null?void 0:s.intensity)??0)){const p=T*14>g*9?u:b;s={x:p.x,y:p.y+.25,z:p.z+.3,intensity:k}}}else A>=0&&this.splinter(u,w,E,v,o)}return this.commit(t.renderOrder),s}spell(e,t,s,i,o,a,l,r,c,h){const d=this.tint.set(e.color??"#ffffff").getHex(),x=new _(0,0,1),b=r*Le[e.kind].impactMs/1e3,u=l<0,M=t.clone().addScaledVector(i,Math.min(1,a));if(e.kind==="arrow"||e.kind==="harpoon"||e.kind==="volley"){const v=e.kind==="arrow"?this.arrows:e.kind==="harpoon"?this.harpoons:this.quarrels,g=e.kind==="volley"?3:1,T=new _(-o.z,0,o.x);if(u)for(let k=0;k<g;k++){const p=a-k*.16;if(p<0)continue;const m=t.clone().addScaledVector(i,p).addScaledVector(T,(k-(g-1)/2)*.13);if(!h(m))continue;this.turn.setFromUnitVectors(x,o).multiply(this.roll.setFromAxisAngle(x,p*6+k)),this.add(v,m,this.turn,g>1?.72:1,e.kind==="arrow"?d:void 0);const y=Math.min(.8,i.length()*p-.3);y>0&&this.add(this.wakes,m.clone().addScaledVector(o,-.45),this.turn,this.size.set(.8,.8,y))}e.kind!=="volley"&&!c&&this.motes(e,t,i,d,12,h),u||this.splinter(s,o,r,c,h);return}if(e.kind==="shard"){if(u)for(let v=0;v<3;v++){const g=a-v*.1,T=t.clone().addScaledVector(i,g);if(g<0||!h(T))continue;T.y+=Math.sin(v*2.1)*.07,T.z+=Math.cos(v*2.1)*.05,this.turn.setFromUnitVectors(x,o).multiply(this.roll.setFromAxisAngle(x,g*9+v));const k=v?.7:1;this.add(this.shards,T,this.turn,this.size.set(.045*k,.045*k,.17*k),d)}if(c||this.motes(e,t,i,d,14,h),!u){for(let v=0;v<(c?4:12);v++){const g=this.thrown(s,v,b,2.1);if(!h(g))continue;this.turn.setFromAxisAngle(new _(z(v,14)-.5,z(v,15)-.5,.4).normalize(),v+b*12);const T=.032*(.6+z(v,17))*Y((1-r)*3);this.add(this.shards,g,this.turn,this.size.set(T*.6,T*.6,T*1.9),d)}this.glow(s,.14+r*.22,d,(1-r)**2*.8,h)}return}if(e.kind==="orb"||e.kind==="star"){if(u&&h(M)){const v=c?1:1+Math.sin(e.ageMs/28)*.08;e.kind==="star"?(this.turn.setFromAxisAngle(new _(0,0,1),a*9).multiply(this.roll.setFromAxisAngle(new _(0,1,0),Math.sin(a*6)*.5)),this.add(this.stars,M,this.turn,1.15,d)):this.add(this.cores,M,this.turn.identity(),.055*v,this.tint.set(d).lerp(Ma,.75).getHex()),this.glow(M,.17*v,d,1,h);for(let g=1;g<(c?3:8);g++){const T=a-g*.055;T>0&&this.glow(t.clone().addScaledVector(i,T),.15*(1-g/9),d,.55*(1-g/9),h)}}c||this.motes(e,t,i,d,16,h),u||(this.glow(s,.16+(1-(1-r)**3)*.3,d,(1-r)**1.6,h),c||this.scatter(s,o.clone().multiplyScalar(-.8),b,r,16,2,h,[d,16777215]));return}const f=e.kind==="flame",w=c?10:f?60:30,P=f?e.flightMs+130:e.flightMs,A=f?e.flightMs:1;for(let v=0;v<w;v++){const g=(v+.5)/w*P,T=e.ageMs-g,k=f?e.flightMs+90:210;if(T<0||T>k)continue;const p=T/k,m=f?Math.min(1,T/A):g/e.flightMs,y=t.clone().addScaledVector(i,m),C=f?.02+m*.16:.05+p*.06;y.x+=(z(v,1)-.5)*C,y.y+=(z(v,2)-.5)*C+p*.08,y.z+=(z(v,3)-.5)*C,this.cloud(y,f?.045+m*.12+z(v,4)*.03:.1*(1-p*.5),Y(1.05-p*(f?.75:1.1)),(1-p)**.8*.85,v+.2,.3,h)}if(!f&&u)for(let v=0;v<5;v++){const g=M.clone();g.x+=(z(v,5)-.5)*.07,g.y+=(z(v,6)-.5)*.07,this.cloud(g,.11,1,.95,v+.6,.3,h)}if(!u){const v=1-(1-r)**3;for(let g=0;g<(c?5:14);g++){const T=g*2.399,k=(.06+z(g,8)*.2)*v,p=new _(s.x+Math.cos(T)*k,s.y-.12+z(g,7)*.3*v+r*.2,s.z+Math.sin(T)*k);this.cloud(p,.08+z(g,9)*.05+.05*v,Y(1-r*1.5),(1-r)**1.3*.85,g+.9,.25,h)}c||this.scatter(s,new _,b,r,12,2.2,h)}const E=(u?5:8*(1-r)**2)*(c?.4:1);return{x:M.x,y:M.y+.2,z:M.z+.3,intensity:E}}motes(e,t,s,i,o,a){for(let l=0;l<o;l++){const r=(l+.5)/o,c=e.ageMs-r*e.flightMs;if(c<0||c>260)continue;const h=c/260,d=t.clone().addScaledVector(s,r);d.x+=(z(l,30)-.5)*.12,d.y+=(z(l,31)-.5)*.14-h*.06,d.z+=(z(l,32)-.5)*.1,this.glow(d,.032*(1-h*.6),i,1-h,a)}}glow(e,t,s,i,o){i>.01&&o(e)&&this.add(this.halos,e,this.turn.identity(),t,this.tint.set(s).multiplyScalar(i).getHex())}muzzleSmoke(e,t,s,i,o){const a=s/420;if(a>=1)return;const l=1-Math.pow(1-a,3),r=new _(-t.z,0,t.x);for(let c=0;c<(i?4:12);c++){const h=e.clone().addScaledVector(t,.02+(.1+z(c,2)*.38)*l).addScaledVector(r,(z(c,3)-.5)*.34*l);h.y+=(z(c,4)-.4)*.2*l+a*.16,this.cloud(h,.06+z(c,5)*.04+.12*l,Y(1-s/90),.85*(1-a),c,.36+z(c,6)*.16,o)}}explode(e,t,s,i){const o=1-Math.pow(1-t,4),a=s?8:26;for(let r=0;r<a;r++){const c=r*2.399,h=z(r,7),d=(.12+z(r,8)*.34)*o,x=new _(e.x+Math.cos(c)*d,e.y-.22+h*.5*o+t*.3,e.z+Math.sin(c)*d);this.cloud(x,.09+z(r,9)*.06+.11*o,Y(.98-t*(2.4+h*1.4)),Math.min(1,(1-t)*1.5)*.9,r+.7,.2+z(r,10)*.18,i)}const l=t*Le.cannonball.impactMs/1e3;this.debris(e,l,t,s?5:16,2.6,[3091242,5720122],.03,i),s||this.scatter(e,new _,l,t*2.2,14,3.4,i)}splinter(e,t,s,i,o){const a=s*Le.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,a,s,i?3:9,1.5,[10119740,7030054],.022,o,l),i||this.scatter(e,l,a,s*1.5,8,1.7,o);for(let r=0;r<4;r++){const c=e.clone().addScaledVector(t,-.06-z(r,11)*.16*s);c.x+=(z(r,12)-.5)*.2*s,c.y+=(z(r,13)-.4)*.22*s,this.cloud(c,.05+.08*s,0,(1-s)*.4,r+.1,.72,o)}}debris(e,t,s,i,o,a,l,r,c){for(let h=0;h<i;h++){const d=this.thrown(e,h,t,o,c);if(!r(d))continue;this.turn.setFromAxisAngle(new _(z(h,14)-.5,z(h,15)-.5,.4).normalize(),h+t*(9+z(h,16)*14));const x=l*(.6+z(h,17))*Y((1-s)*3);this.add(this.chips,d,this.turn,this.size.set(x,x*.7,x*1.7),a[h%a.length])}}scatter(e,t,s,i,o,a,l,r=[16757575,16773312]){if(!(i>=1))for(let c=0;c<o;c++){const h=this.thrown(e,c+40,s,a,t);if(!l(h))continue;const d=h.clone().sub(this.thrown(e,c+40,Math.max(0,s-.02),a,t));d.lengthSq()<1e-8&&d.set(0,1,0),this.turn.setFromUnitVectors(new _(0,0,1),d.normalize());const x=.009*(1-i);this.add(this.sparks,h,this.turn,this.size.set(x,x,.055*(1-i*.6)),r[c%3?0:1])}}thrown(e,t,s,i,o){const a=t*2.399,l=i*(.4+z(t,18)*.6),r=(1-Math.exp(-4*s))/4,c=new _(e.x+(Math.cos(a)*l+((o==null?void 0:o.x)??0))*r,e.y+l*z(t,19)*1.3*r-3.2*s*s,e.z+(Math.sin(a)*l+((o==null?void 0:o.z)??0))*r);return c.y=Math.max(.02,c.y),c}cloud(e,t,s,i,o,a,l){i>.01&&this.clouds.length<Qe&&l(e)&&this.clouds.push({at:e,radius:t,heat:s,alpha:i,seed:o,grey:a})}add(e,t,s,i,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,s,typeof i=="number"?this.size.setScalar(i):i)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of this.solids)t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,s)=>t.at.z-s.at.z),this.clouds.forEach((t,s)=>{this.place.setXYZW(s,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(s,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,s){for(const i of this.meshes)i.visible=!0;e.compile(s,t);for(const i of this.meshes)i.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof G&&e.dispose()}}const et=240,tt=1650,Ut=5,Aa=2,Pa=2,He=1400,Ne={x:-.42,z:-.16},ka=420,ot=320,Bt=new _(0,1,0),st=n=>Math.max(0,Math.min(1,n));function Ca(){const n=new Q(.27,.9,4,6).translate(0,.45,0),e=n.getAttribute("position");for(let t=0;t<e.count;t++){const s=e.getX(t),i=e.getY(t);e.setZ(t,s*s*4-.13*(i/.9)**2)}return n.computeVertexNormals(),n}class Ta{constructor(e){S(this,"map",as());S(this,"feathers");S(this,"shadows");S(this,"place",new So);S(this,"lean",new _);S(this,"turn",new V);S(this,"tint",new D);this.map.anisotropy=4,this.feathers=new G(Ca(),new te({map:this.map,alphaTest:.4,side:ge,roughness:.8}),He),this.shadows=new G(new jt(1,12).rotateX(-Math.PI/2),new K({color:328707,transparent:!0,opacity:.34,depthWrite:!1}),He),this.feathers.setColorAt(0,this.tint.setHex(16777215));for(const t of[this.shadows,this.feathers])t.frustumCulled=!1,t.visible=!1,e.add(t)}update(e,t,s){this.feathers.count=this.shadows.count=0;const i=t.splitZ??0,o=a=>!t.half||t.half==="back"==a<i;for(const a of e){const{x:l,z:r}=t.project(a.x,a.y),c=a.x*17.3+a.y*59.9;a.landedMs===void 0?a.reducedMotion||this.drifting(l,r,c,s,o):this.volley(l,r,c,a.landedMs,!!a.reducedMotion,o)}for(const a of[this.shadows,this.feathers])a.visible=a.count>0,a.renderOrder=t.renderOrder+(a===this.shadows?-.001:0),a.instanceMatrix.needsUpdate=!0;this.feathers.instanceColor&&(this.feathers.instanceColor.needsUpdate=!0)}drifting(e,t,s,i,o){for(let a=0;a<Pa;a++){const l=s+a*7.7,r=(i/(2100+U(l)*900)+U(l+1))%1,c=Math.sin(r*11+l),h=e+(U(l+2)-.5)*.6+c*.12,d=t+(U(l+3)-.5)*.6;if(!o(d))continue;const x=.42*Math.sin(r*Math.PI)**.4,b=.05+1.7*(1-r);this.place.rotation.set(-1.15+c*.4,c*.5,l+r*2),this.add(h,b,d,x,l),this.shadow(h,d,x*.22*r)}}volley(e,t,s,i,o,a){const{place:l}=this;for(let r=0;r<Ut;r++){const c=s+r*5.1,h=i-(r&&!o?U(c)*190-120:0);if(h<(o?0:-et))continue;const d=r/Ut*Math.PI*2+s,x=r?.22+U(c+1)*.28:.06,b=e+Math.cos(d+U(c+2))*x,u=t+Math.sin(d+U(c+2))*x;if(!a(u))continue;const M=h<0?5.2*-h/et:0,f=(.58+U(c+3)*.42)*st((tt-i)/ot),w=o||h<0?0:Math.sin(h/11)*Math.exp(-h/120)*.2,P=o?0:st((i-(tt-ot-ka+U(c+4)*120))/300)**2,A=U(c+5)*Math.PI*2;this.lean.set(Ne.x+(U(c+6)-.5)*.75+w,1,Ne.z+(U(c+7)-.5)*.8).normalize(),P&&this.lean.lerp(new _(Math.cos(A),.06,Math.sin(A)),P).normalize(),l.quaternion.setFromUnitVectors(Bt,this.lean).multiply(this.turn.setFromAxisAngle(Bt,(U(c+8)-.5)*1.7)),this.add(b+Ne.x*M,M-.07*(1-P)+.02*P,u+Ne.z*M,f,c,h<0?1.2:1),this.shadow(b,u,.085*f*(h<0?1+h/et:1))}if(!(o||i<0))for(let r=0;r<Aa;r++){const c=s+300+r*6.3,h=U(c)*Math.PI*2,d=i/1e3,x=.5+U(c+1)*.6,b=Math.max(.02,x*(1-Math.exp(-d*9))-d*.62),u=.22+(1-Math.exp(-d*5))*(.3+U(c+2)*.4),M=b>.02?Math.sin(d*7+c):0,f=e+Math.cos(h)*u,w=t+Math.sin(h)*u;if(!a(w))continue;l.rotation.set(-1.4+M*.45,M*.5,c+d);const P=(.2+U(c+3)*.14)*st((tt-i)/ot);this.add(f+M*.06,b,w,P,c),this.shadow(f,w,P*.2)}}add(e,t,s,i,o,a=1){if(i<=.01||this.feathers.count>=He)return;this.place.position.set(e,t,s),this.place.scale.set(i,i*a,i),this.place.updateMatrix(),this.feathers.setMatrixAt(this.feathers.count,this.place.matrix);const l=.55+U(o+40)*.45;this.feathers.setColorAt(this.feathers.count++,this.tint.setRGB(l,l*(.92+U(o+41)*.08),l*(.8+U(o+42)*.2)))}shadow(e,t,s){s<=.005||this.shadows.count>=He||(this.place.position.set(e,.006,t),this.place.rotation.set(0,0,0),this.place.scale.set(s*1.5,1,s),this.place.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,this.place.matrix))}warm(e,t,s){this.feathers.visible=this.shadows.visible=!0,e.compile(s,t),e.initTexture(this.map),this.feathers.visible=this.shadows.visible=!1}dispose(){for(const e of[this.feathers,this.shadows])e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e.dispose();this.map.dispose()}}const at=7,Ot="#b46bff",Ea=.7,_a=.4,za=.35;function it(n,e){const t=document.createElement("canvas");t.width=n,t.height=n;const s=t.getContext("2d");s&&e(s,n);const i=new Yt(t);return i.colorSpace=Pe,i}function Ra(n,e){const t=e/2,s=e*.36;n.clearRect(0,0,e,e),n.translate(t,t),n.shadowColor=Ot,n.shadowBlur=e*.04,n.strokeStyle=Ot,n.lineWidth=e*.03,n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.stroke(),n.strokeStyle="#ecd6ff",n.lineWidth=e*.012,n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.stroke();const i=s-e*.07,o=s+e*.12,a=e*.04,l=s+e*.01;for(let r=0;r<4;r++)n.save(),n.rotate(r*Math.PI/2),n.beginPath(),n.moveTo(0,-o),n.lineTo(a,-l),n.lineTo(0,-i),n.lineTo(-a,-l),n.closePath(),n.fillStyle="#a45cff",n.fill(),n.lineWidth=e*.01,n.strokeStyle="#f2e2ff",n.stroke(),n.restore()}function Ia(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.beginPath(),n.moveTo(e*.5,e*.04),n.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),n.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),n.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),n.fill()}function Fa(n,e){n.clearRect(0,0,e,e);const t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}const nt={transparent:!0,depthWrite:!1,blending:ht,toneMapped:!1};class La{constructor(e){S(this,"fx",new Map);S(this,"textures");S(this,"markerGeometry",new Q(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:it(256,Ra),wisp:it(128,Ia),glow:it(128,Fa)}),this.textures}create(e){const t=this.ensureTextures(),s=new J,i=new Z(this.markerGeometry,new K({map:t.marker,...nt}));i.position.y=.02;const o=new xt(new Mt({map:t.glow,...nt})),a=Array.from({length:at},()=>new xt(new Mt({map:t.wisp,...nt})));s.add(i,o,...a),this.scene.add(s);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const r={group:s,marker:i,glow:o,wisps:a,phase:l%1e3/1e3};return this.fx.set(e,r),r}update(e,t){const s=this.fx.get(e)??this.create(e),{x:i,z:o,renderOrder:a,width:l,alpha:r,now:c}=t,h=Math.max(t.height,l*.95,.7),d=c/1e3+s.phase*10;s.group.visible=r>0,s.group.position.set(i,0,o);const x=Math.max(1.15,l*1.5),b=.8+.2*Math.sin(d*2.4);s.marker.scale.setScalar(x),s.marker.rotation.y=d*.5,s.marker.renderOrder=a-.6,s.marker.material.opacity=r*b*Ea,s.glow.position.set(0,h*.5,0),s.glow.scale.setScalar(Math.max(l,h)*1.7*(.95+.05*Math.sin(d*3))),s.glow.renderOrder=a-.5,s.glow.material.opacity=r*_a*(.6+.25*Math.sin(d*1.7)),s.wisps.forEach((u,M)=>{const f=.55+M%3*.12,w=(d*f+M/at)%1,P=M/at*Math.PI*2+d*.6,A=l*.36*(1-w*.35),E=Math.sin(Math.PI*w);u.position.set(Math.cos(P)*A,h*(.05+.95*w),Math.sin(P)*A*.5);const v=h*(.55+.4*E);u.scale.set(v*.85,v,1),u.material.rotation=Math.sin(d*3+M*1.7)*.18,u.material.opacity=r*za*Math.min(1,E*1.15),u.renderOrder=a+(Math.sin(P)>0?.5:-.4)})}prune(e,t){var s;for(const[i,o]of this.fx)if(!e.has(i)){if((s=t==null?void 0:t.get(i))!=null&&s.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(a=>{const l=a.material;l==null||l.dispose()}),this.fx.delete(i)}}dispose(){var e,t,s;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(s=this.textures)==null||s.glow.dispose(),this.textures=void 0}}const Se=.15,Ae=.65,we=new _(.299,.587,.114),Ha=`ash-${Se}-${Ae}`;function Na(n){const e=n.onBeforeCompile;n.onBeforeCompile=(s,i)=>{e==null||e.call(n,s,i),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${we.x}, ${we.y}, ${we.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${Se.toFixed(3)}) * ${Ae.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=n.customProgramCacheKey;n.customProgramCacheKey=()=>`${t.call(n)}|${Ha}`,n.needsUpdate=!0}function Ua(n){const e=n.r*we.x+n.g*we.y+n.b*we.z;return n.clone().set((e+(n.r-e)*Se)*Ae,(e+(n.g-e)*Se)*Ae,(e+(n.b-e)*Se)*Ae)}const Ba=.12;function Gt(n){const e=n.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function Oa(n,e){return n===void 0?0:Math.max(0,Math.min(Ba,(e-n)/1e3))}function Ga(n){return ao(n)}function Vt(n){n.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function Va(n,e){const t=Et("attack",n.durationMs),s=Math.min(1,Et("attack",n.followUpAt)/Math.max(1,t)),i={...n,followUp:void 0,followUpAt:void 0,durationMs:n.followUpAt};return e<s?{inFollowUp:!1,progress:e/Math.max(1e-6,s),attack:i}:{inFollowUp:!0,progress:(e-s)/Math.max(1e-6,1-s),attack:i}}const Da=new Kt(new _(0,1,0),0),Wa=[Da],Xa=new D("#4ddcff"),Za=new D("#ff3434"),Dt=new D("#fff2d8"),qa=new D("#8a1038"),rt=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let Wt,Xt;function Ka(n,e,t){const s=rt[Math.max(0,Math.min(rt.length-1,Math.floor(t)))];if(s===rt[0])return;const i=new J;i.name="chest-tier-ornaments",i.scale.setScalar(1/n.scale.x);const o=(l,r=1,c=!1)=>{const h=new te({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:r<1,opacity:r});return c&&(h.blending=ht),e.push({material:h,opacity:r,transparent:r<1,depthWrite:!c}),h};if(s.gem!==void 0){Wt??(Wt=new lt(.045));const l=new Z(Wt,o(s.gem));l.position.set(0,.27,.2),i.add(l)}let a;if(s.halo){Xt??(Xt=new Ve(.4,.012,6,40)),a=new J;const l=new Z(Xt,o(16769658,.7,!0));l.rotation.x=Math.PI/2,a.add(l),a.position.y=.03,i.add(a)}return n.add(i),a}const ho=ss,ja=100,$a=75,Ya=Math.sin(ho),Ja=Math.cos(ho),ve=ts/os,Qa=new Set;class ei{constructor(){S(this,"frameRow",Vo);S(this,"frameSin",Ya);S(this,"frameCos",Ja);S(this,"canvas",document.createElement("canvas"));S(this,"renderer");S(this,"scene",new Qt);S(this,"camera",new Ao(-.5,.5,.5,-.5,.01,100));S(this,"wallDepthMask",new rs(this.scene));S(this,"eliteEffects",new La(this.scene));S(this,"cueEffects",new pa(this.scene));S(this,"shotEffects",new Sa(this.scene));S(this,"crystalEffects");S(this,"featherEffects");S(this,"clipToWorld",new q);S(this,"cueDepthRow",new Jt);S(this,"cuesWarmed",!1);S(this,"warmedVariants",new Set);S(this,"activeUids",new Set);S(this,"eliteUids",new Set);S(this,"activeChestUids",new Set);S(this,"actors",new Map);S(this,"chestActors",new Map);S(this,"models",new Map);S(this,"pendingModels",new Map);S(this,"floorKey");S(this,"floorTypes");S(this,"chestModel");S(this,"scavengerModel");S(this,"scavengerIdleClip");S(this,"scavengerLoading");S(this,"hookahModel");S(this,"hookahIdleClip");S(this,"hookahLoading");S(this,"hemisphereLight",new Po(14741503,5593419,2.1));S(this,"keyLight",new bt(16773334,2.7));S(this,"fillLight",new bt(7457262,1.2));S(this,"pointLights",Array.from({length:ls},()=>new ko(16777215,0)));S(this,"borrowedLamp");S(this,"pointPositions",[]);S(this,"disposed",!1);S(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new Io({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Pe,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[s,i]of[[this.keyLight,t.key],[this.fillLight,t.fill]])s.color.set((i==null?void 0:i.color)??16777215),s.intensity=(i==null?void 0:i.intensity)??0,i&&s.position.set(i.direction.x,i.direction.y,i.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((s,i)=>{const o=t.points[i];s.intensity=(o==null?void 0:o.intensity)??0,o&&(s.color.set(o.color),s.distance=o.distance,s.decay=o.decay,this.pointPositions[i]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const s=this.loadModels(e),i=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([s,i]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,s){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const i=new Map(s.map(o=>[o.uid,o.type]));for(const[o,a]of this.actors)i.get(o)!==a.type&&(this.releaseMonster(a),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,a]of this.models)this.floorTypes.has(o)||(this.releaseModel(a.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(s=>{const i=s;if(i.isMesh){i.geometry.dispose();for(const o of Array.isArray(i.material)?i.material:[i.material])for(const a of Object.values(o))a instanceof St&&t.add(a)}});for(const s of t)s.dispose()}clearChestActors(){var e,t;for(const s of this.chestActors.values()){(e=s.mixer)==null||e.stopAllAction(),(t=s.mixer)==null||t.uncacheRoot(s.root),Vt(s.root),this.scene.remove(s.root);for(const i of s.materials)i.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t))),e.includes(ja)&&!this.crystalEffects&&!this.disposed&&(this.crystalEffects=new Ho(this.scene),this.crystalEffects.warm(this.renderer,this.camera,this.scene)),e.includes($a)&&!this.featherEffects&&!this.disposed&&(this.featherEffects=new Ta(this.scene),this.featherEffects.warm(this.renderer,this.camera,this.scene))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const s=qe(e);if(!s)return Promise.resolve();const i=Oo(s).then(a=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=a.scene;l.traverse(r=>{const c=r;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const h=Array.isArray(c.material)?c.material:[c.material];for(const d of h){const x=d.map;x&&this.configureTexture(x)}}),this.models.set(s.gameMonsterId,{root:l,clips:a.animations,animationConfig:a.animationConfig,sizing:a.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,i),i}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Gt(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Gt(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,s){const i=await new Fo().setMeshoptDecoder(Lo).loadAsync(qt(e)),o=new ct().setFromObject(i.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const a=o.getSize(new _),l=Math.min(t/Math.max(a.x,a.z),s/a.y),r=o.getCenter(new _),c=new J;c.scale.setScalar(l);const h=new J;return h.name="prop-contents",h.position.set(-r.x,-o.min.y,-r.z),h.add(i.scene),c.add(h),c.traverse(d=>{const x=d;if(!x.isMesh)return;x.frustumCulled=!1,x.castShadow=!1,x.receiveShadow=!1;const b=x;b.isSkinnedMesh&&!b.boundingSphere&&(b.geometry.boundingSphere||b.geometry.computeBoundingSphere(),b.boundingSphere=b.geometry.boundingSphere.clone());const u=Array.isArray(x.material)?x.material:[x.material];for(const M of u){const f=M.map;f&&this.configureTexture(f)}}),{root:c,clips:i.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,s=0,i="abyssal-altar"){const o=this.chestActors.get(e);if(!o&&(t==="altar"||t==="spikes")){const{root:b,update:u}=t==="altar"?xs(i):Ss(),M=[],f=new Set;b.traverse(P=>{const A=P.material;!A||f.has(A)||(f.add(A),M.push({material:A,opacity:A.opacity,transparent:A.transparent,depthWrite:A.depthWrite}))});const w={model:t,root:b,materials:M,updateGimmick:u};return this.chestActors.set(e,w),this.scene.add(b),w}const a=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!a)return o;const l=t==="chest"?a.clone(!0):Ga(a),r=[];l.traverse(b=>{const u=b;if(!u.isMesh)return;const f=(Array.isArray(u.material)?u.material:[u.material]).map(w=>{const P=w.clone();P.side=ge;const A="color"in P?P.color.clone():void 0;return r.push({material:P,opacity:P.opacity,transparent:P.transparent,depthWrite:P.depthWrite,color:A}),P});u.material=Array.isArray(u.material)?f:f[0]});let c;const h=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&h){c=new At(l);const b=c.clipAction(h);b.setLoop(Pt,1/0),b.play(),b.time=ti(e)*h.duration}const d=t==="chest"?Ka(l,r,s):void 0,x={model:t,root:l,materials:r,mixer:c,spin:d,bob:t!=="chest"&&!c?l.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,x),this.scene.add(l),x}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const i of e){const o=No(i),a=i.type*2+Number(o);if(this.warmedVariants.has(a))continue;const l=this.actors.get(i.uid);if((l==null?void 0:l.type)===i.type&&l.ash===o){this.warmedVariants.add(a);continue}const r=this.ensureActor(i.uid,i.type,o);r&&(t.push(r),this.warmedVariants.add(a))}if(!t.length)return;const s=[];for(const i of this.actors.values())t.includes(i)||!i.root.visible||(i.root.visible=!1,s.push(i.root));for(const i of t){i.root.visible=!0;for(const{material:o}of i.materials)for(const a of Object.values(o))a instanceof St&&this.renderer.initTexture(a)}this.renderer.compile(this.scene,this.camera);for(const i of t)i.root.visible=!1,i.root.removeFromParent();for(const i of s)i.visible=!0}configureTexture(e){e.magFilter=Co,e.minFilter=To,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,s=!1){const i=this.actors.get(e);if(i&&i.type===t&&i.ash===s)return i;const o=this.models.get(t),a=qe(t);if(!o){a&&this.loadMonster(t).catch(()=>{});return}if(!a)return;const l=new J,r=ao(o.root),c=ze(r,"upper_arm.L"),h=ze(r,"upper_arm.R"),d=ze(r,"forearm.L"),x=ze(r,"forearm.R"),b=[];r.traverse(M=>{const f=M;if(!f.isMesh)return;const P=(Array.isArray(f.material)?f.material:[f.material]).map(E=>{var y,C;const v=E.clone();v.side=ge;const g=v,T=g.vertexColors&&!g.map,k=!g.vertexColors&&((y=g.map)==null?void 0:y.userData.mimeType)==="image/jpeg",p=!v.transparent&&v.opacity===1&&!v.alphaTest&&v.blending===kt&&!g.alphaMap&&(T||k);p&&(v.forceSinglePass=!0,v.blending=Ct),s&&Na(v);let m="color"in v?g.color.clone():void 0;return s&&m&&!g.map&&(m=Ua(m)),b.push({material:v,opacity:v.opacity,transparent:v.transparent,singlePassFade:p,depthWrite:v.depthWrite,color:m,emissive:g.vertexColors?(C=g.emissive)==null?void 0:C.clone():void 0}),v});f.material=Array.isArray(f.material)?P:P[0],f.frustumCulled=!1;const A=f;A.isSkinnedMesh&&!A.boundingSphere&&(A.geometry.boundingSphere||A.geometry.computeBoundingSphere(),A.boundingSphere=A.geometry.boundingSphere.clone())}),l.add(r);const u={type:t,ash:s,root:l,mixer:o.clips.length?new At(l):void 0,actions:new Map,materials:b,activeClip:"",lastFrameAt:0,summonArms:c&&h?{left:c,right:h,leftBase:c.quaternion.clone(),rightBase:h.quaternion.clone()}:void 0,summonElbows:d&&x?{left:d,right:x,leftBase:d.quaternion.clone(),rightBase:x.quaternion.clone()}:void 0};return i&&this.releaseMonster(i),this.actors.set(e,u),this.scene.add(l),u}actionFor(e,t,s,i,o,a=!1){var w,P,A,E,v;if(e.activeClip===s&&e.activeAction)return e.activeAction;const l=i==null?void 0:i.attackVariant;if(t==="summon"&&!(o&&((P=(w=this.models.get(e.type))==null?void 0:w.animationConfig.special)!=null&&P[o]))){e.activeClip!==s&&((A=e.mixer)==null||A.stopAllAction(),(E=e.mixer)==null||E.update(0),e.activeAction=void 0,e.activeClip=s);return}const r=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,c=this.models.get(e.type),h=o?(v=c==null?void 0:c.animationConfig.special)==null?void 0:v[o]:void 0,d=h?$e((c==null?void 0:c.clips)??[],r,h,!0):void 0;if(h&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,h,s);let b=t==="ability"?(i==null?void 0:i.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(i==null?void 0:i.hitVariant)==="ability"?"hit_ability":t==="attack"&&l==="ability"?"attack_ability":t==="attack"&&l==="far"?"attack_far":t==="attack"&&l==="close"?"attack_close":r,u=(c==null?void 0:c.animationConfig[b])??(c==null?void 0:c.animationConfig[r]);if(!u)return;let M=$e((c==null?void 0:c.clips)??[],r,u);if(!M&&b!==r&&(b=r,u=c==null?void 0:c.animationConfig[r],u&&(M=$e((c==null?void 0:c.clips)??[],r,u))),!M||!e.mixer||!u)return;const f=a?c==null?void 0:c.clips.find(({name:g})=>g===Go(M.name)):void 0;return f?this.startAction(e,`${b}:poised`,f,u,s):this.startAction(e,b,M,u,s)}startAction(e,t,s,i,o){if(!e.mixer)return;let a=e.actions.get(t);return a||(a=e.mixer.clipAction(s),e.actions.set(t,a)),e.activeClip!==o&&(a.reset(),a.enabled=!0,a.setLoop(i.loop?Pt:Eo,i.loop?1/0:1),a.clampWhenFinished=!i.loop,a.timeScale=i.playback_speed??1,Do(a,e.activeAction),e.activeAction=a,e.activeClip=o),a}applyMaterialState(e,t,s,i,o,a){var c;const l=t===1&&!s&&!i&&!o&&!a;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const r=a&&a.depth>.001?Wa:null;for(const h of e.materials){const{material:d}=h;(((c=d.clippingPlanes)==null?void 0:c.length)??0)!==((r==null?void 0:r.length)??0)&&(d.clippingPlanes=r,d.needsUpdate=!0),d.opacity=h.opacity*t,d.transparent=h.transparent||t<.999,h.singlePassFade&&(d.blending=d.transparent?kt:Ct),d.depthWrite=t>=.999&&h.depthWrite;const{color:x,emissive:b}=d;h.emissive&&(b.copy(h.emissive),o>0&&b.lerp(Dt,Math.min(.18,o*o*.18))),h.color&&x&&(x.copy(h.color),s?x.lerp(Xa,.55):i&&x.lerp(Za,.62),a&&a.tint>0&&x.lerp(qa,Math.min(.8,a.tint*.8)),o>0&&x.lerp(Dt,Math.min(.55,o*.5)))}}renderFrame(e,t,s,i,o,a,l,r=[],c,h=[],d=Qa,x){var g,T;if(!this.ready)return;const b=t.projection??Uo;this.frameRow=b.rowScale,this.frameSin=Math.sin(b.pitch),this.frameCos=Math.cos(b.pitch),(this.canvas.width!==s||this.canvas.height!==i)&&this.renderer.setSize(s,i,!1);const u=t.width,M=t.height*this.frameRow,f=u/2,w=M/(2*this.frameSin),P=24;this.camera.left=-u/2,this.camera.right=u/2,this.camera.top=M/2,this.camera.bottom=-M/2,this.camera.position.set(f,this.frameSin*P,w+this.frameCos*P),this.camera.lookAt(f,0,w),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-ve/this.frameSin);const{activeUids:A,eliteUids:E,activeChestUids:v}=this;A.clear(),E.clear(),v.clear();for(const k of e){const{monster:p,animation:m}=k,y=this.ensureActor(p.uid,p.type,!!k.ash);if(!y)continue;y.root.parent||this.scene.add(y.root),A.add(p.uid);const C=k.placement??(m?Wo(m,o,a):void 0),R=m!=null&&m.knockback&&(C==null?void 0:C.kind)==="move"?"hit":(C==null?void 0:C.kind)??"idle",L=R==="attack"&&(m!=null&&m.followUp)?Va(m,(C==null?void 0:C.progress)??0):void 0,le=R==="idle"?Bo(p):L!=null&&L.inFollowUp?m==null?void 0:m.followUp:m==null?void 0:m.clip,ye=R==="idle"?`idle:${le??""}`:`${R}:${(m==null?void 0:m.attackVariant)??(m==null?void 0:m.hitVariant)??(m==null?void 0:m.abilityClip)??""}:${le??""}:${(m==null?void 0:m.startedAt)??0}${p.poised?":poised":""}`,ie=R==="move"&&m?{x:m.to.x-m.from.x,y:m.to.y-m.from.y}:void 0,ce=R==="move"&&!(m!=null&&m.keepFacing)&&ie&&(ie.x||ie.y)?ie:(m==null?void 0:m.monster.facing)??p.facing,B=qe(p.type),O=this.models.get(p.type),We=p.type===11,he=Math.atan2(ce.x,ce.y)+Xo(p.type),j=We&&O?Es(he,O.sizing):void 0,mt=(j==null?void 0:j.lift)??0,xe=(C==null?void 0:C.progress)??o/1e3%1,Te=Math.max(0,Math.min(1,k.visibilityAlpha*((C==null?void 0:C.alpha)??1))),Xe=p.size??1,ut=Zo(p),Ee=qo(p),de=p.frozen&&(C==null?void 0:C.kind)==="hit"?void 0:C,vt=p.x+((de==null?void 0:de.offsetX)??0)-t.x+Xe/2,_e=(p.y+((de==null?void 0:de.offsetY)??0)-t.y+Xe/2)*this.frameRow+ve;if(y.root.visible=Te>0,y.root.position.set(vt+((j==null?void 0:j.offsetX)??0)+Ee.x*Math.cos(he)+Ee.z*Math.sin(he),mt,_e/this.frameSin+((j==null?void 0:j.offsetZ)??0)-Ee.x*Math.sin(he)+Ee.z*Math.cos(he)),y.root.renderOrder=_e,y.root.rotation.order=We?Ts:"XYZ",y.root.rotation.set(We?Cs:0,he,0),p.type===119&&R==="move"){const F=1+.12*Math.sin(2*Math.PI*xe),X=1/Math.sqrt(F);y.root.scale.set(X,F,X)}else y.root.scale.setScalar(1);ut!==1&&y.root.scale.multiplyScalar(ut);const fe=!!p.frozen&&(R==="idle"||R==="hit");y.frozenAt=fe?y.frozenAt??o:void 0;const gt=fe&&!!y.mixer&&!!y.activeAction,Ze=gt?y.activeAction:fe?this.actionFor(y,"idle","idle:",void 0,void 0,p.poised):this.actionFor(y,R,ye,m,le,p.poised),W=y.root.children[0];if(W==null||W.rotation.set(0,0,0),R==="summon"&&C&&y.summonArms&&!Ze){const F=Ko(C.progress);y.summonArms.left.quaternion.copy(y.summonArms.leftBase).multiply(new V().setFromAxisAngle(new _(0,0,1),F.left)),y.summonArms.right.quaternion.copy(y.summonArms.rightBase).multiply(new V().setFromAxisAngle(new _(0,0,1),F.right)),y.summonElbows&&(y.summonElbows.left.quaternion.copy(y.summonElbows.leftBase).multiply(new V().setFromAxisAngle(new _(0,0,1),-F.elbowBend)),y.summonElbows.right.quaternion.copy(y.summonElbows.rightBase).multiply(new V().setFromAxisAngle(new _(0,0,1),F.elbowBend)))}if(!gt)if(Ze&&y.mixer){const F=y.lastFrameAt?Math.max(0,Math.min(.12,(o-y.lastFrameAt)/1e3)):.05,X=L?L.inFollowUp?L.progress:Tt(L.attack,R,L.progress):Tt(m,R,xe);jo(y.mixer,Ze,fe?"idle":R,X,F),R==="death"&&O&&(y.root.position.y+=ks(p.type,X)*O.sizing.sourceSize.y*O.sizing.scale*y.root.scale.y)}else{const F=$o((B==null?void 0:B.rig_archetype)??"humanoid",fe?"idle":R,fe?y.frozenAt/1e3%1:xe,y.frozenAt??o);y.root.scale.x*=F.scaleX,y.root.scale.y*=F.scaleY,y.root.scale.z*=F.scaleZ,y.root.position.y=mt+F.lift;const X=(B==null?void 0:B.model.forward_axis)==="-Z"?-1:1;W==null||W.rotation.set(F.pitch*X,0,F.roll*X)}if(R==="attack"&&(m==null?void 0:m.attackVariant)==="somersault"&&W){const F=Qo(xe);y.root.position.y+=F.lift,W.rotation.x+=F.pitch*((B==null?void 0:B.model.forward_axis)==="-Z"?-1:1)}if(m&&Yo(m)&&W){const F=es(xe);y.root.position.y+=F.lift,y.root.scale.y*=F.scaleY,y.root.scale.z*=F.scaleZ,W.rotation.x+=F.pitch*((B==null?void 0:B.model.forward_axis)==="-Z"?-1:1)}if(k.rise){const F=O==null?void 0:O.sizing,X=F?Math.max(.5,F.sourceSize.y*F.scale):1;y.root.position.y-=k.rise.depth*X*1.05,y.root.position.x+=k.rise.shiverX}if(this.applyMaterialState(y,Te,!!p.frozen,(p.burn??0)>0,(C==null?void 0:C.flash)??0,k.rise),k.elite&&Te>0){E.add(p.uid);const F=O==null?void 0:O.sizing;this.eliteEffects.update(p.uid,{x:vt,z:_e/this.frameSin,renderOrder:_e,height:F?Math.max(.5,F.sourceSize.y*F.scale):1,width:Jo(p.type).tiles*Xe,alpha:Te,now:o})}y.lastFrameAt=o}for(const k of r){const p=this.ensureChestActor(k.uid,k.model??"chest",k.quality??0,(g=k.gimmick)==null?void 0:g.theme);if(!p)continue;v.add(k.uid);const m=Math.max(0,Math.min(1,k.visibilityAlpha)),y=k.x-t.x+.5,C=(k.y-t.y+.5)*this.frameRow+ve;p.root.position.set(y,0,C/this.frameSin);const R=k.lookAt?Math.atan2(k.lookAt.x-k.x,k.lookAt.y-k.y):0;p.root.rotation.set(0,R,0),p.mixer?(p.mixer.update(Oa(p.lastFrameAt,o)),p.lastFrameAt=o):p.bob&&(p.bobBase??(p.bobBase=p.bob.position.y),p.bob.position.y=p.bobBase+Math.sin(o/900+k.x*1.7)*.012/p.root.scale.y),p.spin&&(p.spin.rotation.y=o/1800),k.gimmick&&((T=p.updateGimmick)==null||T.call(p,k.gimmick,o)),p.root.renderOrder=C,p.root.visible=m>0;for(const L of p.materials)L.material.opacity=L.opacity*m,L.material.transparent=L.transparent||m<.999,L.material.depthWrite=m>.999&&L.depthWrite}this.pointPositions.forEach((k,p)=>{this.pointLights[p].position.set(k.x-t.x,k.y,((k.z-t.y)*this.frameRow+ve)/this.frameSin)}),this.placeCues(h,t,d,o,x),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,s,i,o){var x,b,u,M;const a=this.pointLights[this.pointLights.length-1];let l=0;if(e.length){this.camera.updateMatrixWorld();const{elements:f}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(f[2],f[6],f[10],f[14])}for(const f of e){const w=f.x-t.x+.5,P=(f.y-t.y+.5)*this.frameRow+ve,A=P/this.frameSin;this.cueEffects.update(f,{x:w,z:A,renderOrder:P,rowDepth:this.frameRow/this.frameSin,depthRow:this.cueDepthRow});const E=co[f.cue],v=E.intensity*ia(f.cue,f.progress)*(f.light??1)*(f.reducedMotion?.4:1);v<=l||(l=v,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(E.color),a.intensity=v,a.distance=3.2,a.decay=1.6,a.position.set(w+(((x=f.toward)==null?void 0:x.x)??0)*.45,E.height*f.size,A+(((b=f.toward)==null?void 0:b.y)??0)*.45+.35))}const r=(f,w)=>({x:f-t.x+.5,z:((w-t.y+.5)*this.frameRow+ve)/this.frameSin}),c={project:r,renderOrder:1e3,half:o==null?void 0:o.half,splitZ:o?r(0,o.splitRow).z:0},h=this.shotEffects.update((o==null?void 0:o.items)??[],c),d=(u=this.crystalEffects)==null?void 0:u.update((o==null?void 0:o.crystals)??[],c,i);(M=this.featherEffects)==null||M.update((o==null?void 0:o.feathers)??[],c,i),h&&h.intensity>l&&(l=h.intensity,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(16751173),a.intensity=h.intensity,a.distance=3.6,a.decay=1.6,a.position.set(h.x,h.y,h.z)),d&&d.intensity>l&&(l=d.intensity,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(10112511),a.intensity=d.intensity,a.distance=9,a.decay=1.6,a.position.set(d.x,d.y,d.z)),!l&&this.borrowedLamp&&(a.color.setHex(this.borrowedLamp.color),a.intensity=this.borrowedLamp.intensity,a.distance=this.borrowedLamp.distance,a.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(s)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:s,activeChestUids:i}=this;this.eliteEffects.prune(s,e);for(const[a,l]of this.actors)t.has(a)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const a=[...this.actors].filter(([l])=>!o.has(l));a.sort((l,r)=>l[1].lastFrameAt-r[1].lastFrameAt);for(let l=0;l<a.length-12;l++){const[r,c]=a[l];this.releaseMonster(c),this.actors.delete(r)}}for(const[a,l]of this.chestActors)l.root.visible=i.has(a)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),Vt(e.root);for(const s of e.materials)s.material.dispose()}dispose(){var e,t,s,i,o;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose(),(e=this.crystalEffects)==null||e.dispose(),(t=this.featherEffects)==null||t.dispose();for(const a of this.actors.values())this.releaseMonster(a);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const a of this.models.values())this.releaseModel(a.root);this.models.clear(),(s=this.chestModel)==null||s.traverse(a=>{const l=a;if(!l.isMesh)return;l.geometry.dispose(),(Array.isArray(l.material)?l.material:[l.material]).forEach(c=>c.dispose())}),this.chestModel=void 0,(i=this.scavengerModel)==null||i.traverse(a=>{const l=a;if(!l.isMesh)return;l.geometry.dispose(),(Array.isArray(l.material)?l.material:[l.material]).forEach(c=>c.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(o=this.hookahModel)==null||o.traverse(a=>{const l=a;if(!l.isMesh)return;l.geometry.dispose(),(Array.isArray(l.material)?l.material:[l.material]).forEach(c=>c.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function ti(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const oi=700;function si(n){let e=n;for(;e.parent instanceof so&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function ai(n){const e=n.geometry,t=e.getAttribute("position"),s=e.getAttribute("skinIndex"),i=e.getAttribute("skinWeight"),o=e.getIndex(),a=(o==null?void 0:o.count)??t.count,l=p=>o?o.getX(p):p,r=[],c=new Map,h=Array.from({length:t.count},(p,m)=>{const y=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let C=c.get(y);return C===void 0&&(C=r.length,r.push(C),c.set(y,C)),C}),d=p=>{for(;r[p]!==p;)r[p]=r[r[p]],p=r[p];return p};for(let p=0;p<a;p+=3){const m=d(h[l(p)]);r[d(h[l(p+1)])]=m,r[d(h[l(p+2)])]=m}const x=n.skeleton.bones,b=x.map(p=>x.indexOf(si(p))),u=(p,m)=>{for(let y=p;y<p+3;y++)for(let C=0;C<4;C++){const R=b[s.getComponent(l(y),C)];m.set(R,(m.get(R)??0)+i.getComponent(l(y),C))}},M=p=>[...p].reduce((m,y)=>y[1]>m[1]?y:m)[0],f=new Map;for(let p=0;p<a;p+=3){const m=d(h[l(p)]);let y=f.get(m);y||(y={triangles:[],weights:new Map},f.set(m,y)),y.triangles.push(p),u(p,y.weights)}const w=[];for(const p of f.values()){if(p.triangles.length<=oi){w.push({boneIndex:M(p.weights),triangles:p.triangles});continue}const m=new Map;for(const y of p.triangles){const C=new Map;u(y,C);const R=M(C);m.set(R,[...m.get(R)??[],y])}for(const[y,C]of m)w.push({boneIndex:y,triangles:C})}const P=[],A=[],E=[],v=new ct().setFromBufferAttribute(t),g=new _,T=w.map(({boneIndex:p,triangles:m},y)=>{const C=new Map,R=new ct;for(const ie of m)for(let ce=ie;ce<ie+3;ce++){const B=l(ce);let O=C.get(B);O===void 0&&(O=P.length,C.set(B,O),P.push(B),A.push(y,0,0,0),R.expandByPoint(g.fromBufferAttribute(t,B))),E.push(O)}const L=R.getSize(new _),le=R.getCenter(new _),ye=Math.max(L.x,L.y,L.z);return{boneIndex:p,center:le,axis:new _(+(L.x===ye),+(L.y===ye),+(L.z===ye)).normalize(),halfThickness:Math.min(L.x,L.y,L.z)/2,height:(le.y-v.min.y)/Math.max(1e-6,v.max.y-v.min.y)}}),k=new ae;for(const[p,m]of Object.entries(e.attributes)){if(p==="skinIndex"||p==="skinWeight")continue;const y=new Float32Array(P.length*m.itemSize);P.forEach((C,R)=>{for(let L=0;L<m.itemSize;L++)y[R*m.itemSize+L]=m.getComponent(C,L)}),k.setAttribute(p,new _o(y,m.itemSize))}return k.setAttribute("skinIndex",new zo(A,4)),k.setAttribute("skinWeight",new N(A.map((p,m)=>m%4===0?1:0),4)),k.setIndex(E),k.computeBoundingSphere(),{geometry:k,shards:T}}const Ue=n=>Math.max(0,Math.min(1,n)),ii=n=>n*n*(3-2*n),Be=(n,e)=>{const t=Math.sin((n+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Zt=new _(0,1,0);function ni(n,e,t,s,i,o,a,l=new q){const r=Ue((t-Be(e,1)*.04)/(.16+n.height*.08)),c=.42+n.height*.32,h=ii(Ue((t-c)/.22));if(r<=0||h>=1)return l.identity();const d=Be(e,2)*Math.PI*2,x=.1+Be(e,3)*.3,b=new _(a.x+Math.cos(d)*x,o,a.z+Math.sin(d)*x),u=new _(Math.cos(d*3),0,Math.sin(d*3)),M=new V().setFromUnitVectors(i,u),f=1-(1-r)**2,w=new _(Ke.lerp(s.x,b.x,f),Ke.lerp(s.y,b.y,r*r),Ke.lerp(s.z,b.z,f)),P=new V().slerp(M,r);if(r>=1&&h<=0){const A=Be(e,1)*.04+.16+n.height*.08,E=Ue((t-A)/.09),v=Ue((t-c+.1)/.1);w.y+=Math.sin(E*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*v,P.premultiply(new V().setFromAxisAngle(Zt,Math.sin(t*150+e)*.16*v))}if(h>0){const A=Math.sin(h*Math.PI),E=A*.16;w.lerp(s,h),w.x+=Math.cos(d+h*Math.PI*1.5)*E,w.z+=Math.sin(d+h*Math.PI*1.5)*E,w.y+=A*.12,P.slerp(new V,h),P.premultiply(new V().setFromAxisAngle(Zt,A*1.4))}return l.makeRotationFromQuaternion(P).setPosition(w).multiply(new q().makeTranslation(-s.x,-s.y,-s.z))}const ri=5,li=14;class Vi extends ei{constructor(){super();S(this,"shattered",new Map);S(this,"revivals",new Map);S(this,"litSwords",new Map);S(this,"crumbling",new WeakMap);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const s=t.find(o=>o.type===li),i=s&&this.actors.get(s.uid);i==null||i.root.traverse(o=>{o instanceof je&&this.shatter(o)})}renderFrame(t,...s){var o,a;for(const{monster:l,revival:r}of t){const c=(o=this.actors.get(l.uid))==null?void 0:o.root,h=this.revivals.get(l.uid);if(h&&(r===void 0||h.root!==c)&&this.finish(l.uid,h),r===void 0||!c)continue;const d=this.revivals.get(l.uid)??this.begin(l.uid,c);d.progress=r}const i=s[3];for(const{monster:l,swordAura:r}of t)this.lightSword(l.uid,r??0,i);for(const{monster:l,crumble:r}of t){const c=r===void 0||(a=this.actors.get(l.uid))==null?void 0:a.root;c&&(this.crumbling.has(c)||this.crumbling.set(c,is(c)),this.crumbling.get(c).value=r)}super.renderFrame(t,...s)}lightSword(t,s,i){var l;const o=(l=this.actors.get(t))==null?void 0:l.root;let a=this.litSwords.get(t);if(a&&a.root!==o&&(a.aura.dispose(),this.litSwords.delete(t),a=void 0),!a){const r=o&&s>0?ns(o):void 0;if(!o||!r)return;a={root:o,aura:r,strength:0,at:i},this.litSwords.set(t,a)}a.strength=s>1?s:a.strength+(s-a.strength)*Math.min(1,(i-a.at)/1e3*ri),a.at=i,a.aura.update(a.strength,i/1e3)}dispose(){for(const[t,s]of this.revivals)this.finish(t,s);for(const{aura:t}of this.litSwords.values())t.dispose();this.litSwords.clear();for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let s=this.shattered.get(t.geometry);return s||(s=ai(t),this.shattered.set(t.geometry,s)),s}begin(t,s){const i=[];s.traverse(l=>{l instanceof je&&i.push(l)});const o=i.map(l=>{const r=this.shatter(l),c=new je(r.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=r.geometry.boundingSphere.clone(),c.bind(new Ro(r.shards.map(()=>new so),r.shards.map(()=>new q)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:r}}),a={root:s,progress:0,parts:o};return this.revivals.set(t,a),a}finish(t,s){for(const{body:i,loose:o}of s.parts)i.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:s,parts:i}){const o=t.getWorldPosition(new _),a=new q,l=new q,r=new q,c=new _,h=new _;for(const{body:d,loose:x,model:b}of i)b.shards.forEach((u,M)=>{a.multiplyMatrices(d.skeleton.bones[u.boneIndex].matrixWorld,d.skeleton.boneInverses[u.boneIndex]),l.multiplyMatrices(a,d.bindMatrix),c.copy(u.center).applyMatrix4(l),h.copy(u.axis).transformDirection(l);const f=o.y+u.halfThickness*l.getMaxScaleOnAxis();ni(u,M,s,c,h,f,o,r),x.skeleton.bones[M].matrixWorld.multiplyMatrices(r,a)})}}export{Vi as MapMonsterRenderer};

var Jt=Object.defineProperty;var Qt=(i,e,t)=>e in i?Jt(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var A=(i,e,t)=>Qt(i,typeof e!="symbol"?e+"":e,t);import{m as ae}from"./BufferGeometryUtils-BqVmtMIa.js";import{p as Ft,m as Ve}from"./assets-Bbu_japY.js";import{n as $,r as ie,k as Y,A as tt,a7 as ee,ar as Ht,i as W,ah as Ne,ai as te,b3 as eo,S as be,a as oe,F as N,ap as to,a9 as Nt,a1 as ot,j as oo,o as q,V as E,C as Ut,R as so,t as Fe,b4 as Bt,K as Gt,y as st,a_ as lt,b5 as ao,b6 as io,a$ as ro,z as we,X as no,aR as lo,H as he,b7 as Ot,a4 as Vt,ac as Dt,x as He,B as at,a8 as re,a2 as X,ag as O,I as G,a6 as Qe,b8 as co,v as ct,f as ht,g as dt,Q as ho,al as fo,aj as ft,E as po,e as pt,m as et,d as mt,aN as vt,L as mo,q as vo,b9 as ut,$ as gt,aO as uo,b as go,ba as wo,M as De,bb as Wt,aX as We,aY as yo}from"./three.core-BVBp21D1.js";import{W as xo}from"./three.module-CmVeo9uS.js";import{c as Xt,G as Mo}from"./GLTFLoader-aapsuGZx.js";import{MeshoptDecoder as bo}from"./meshopt_decoder.module-BvwdjiD3.js";import{aE as So,aF as Ao,aG as Po}from"./index-Dd5czgXD.js";import{l as ko}from"./modelLoader-BjgIUIcQ.js";import{M as Co,a9 as Te,a6 as Xe,aa as To,a2 as Eo,ab as _o,a1 as zo,ac as Ro,ad as Io,ae as wt,af as Lo,ag as Fo,_ as Ho,$ as No,ah as Uo,ai as Bo,b as Go,c as Oo,m as yt}from"./animationPlayback-289Ws80N.js";import{M as Vo}from"./modelSizing-DXguM3uH.js";import{T as Do}from"./TerrainDepthMask-D6PfXtYc.js";import{M as Wo}from"./DungeonTerrainRenderer-BWXOQ86k.js";import{a as Xo,c as qo}from"./crumble-Dj2OqENQ.js";import"./index-Bx9qNb6V.js";import"./presentation-MwKqLOJd.js";import"./items-EJOjEECF.js";import"./dungeonStones-CCt89z8F.js";import"./pickupPolicy-CV5SrHQE.js";import"./approachLessons-DLfQiS4L.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-DkKGIx72.js";import"./chronoStriker-8hgGlkaH.js";import"./stone-8SjVeOTz.js";import"./index-BD18n7in.js";import"./monsterLootV2-1N9SbNPK.js";import"./chestPool-DwcyrLgZ.js";import"./audio-6xezOI2k.js";import"./shopCatalog-DUVLSfHW.js";import"./bossMovie-ChPRVKm-.js";import"./assetCache-CCOxztRz.js";import"./actorGrass-1WUA_KMG.js";const Q=Math.PI*2,H=i=>{const e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ye(i,e,t=be,a){const s=document.createElement("canvas");s.width=s.height=i;const o=s.getContext("2d");e(o,i);const r=new Ut(s);return r.colorSpace=t,r.wrapS=r.wrapT=so,r.anisotropy=4,a==null||a.then(l=>{l&&(o.clearRect(0,0,i,i),e(o,i,l),r.needsUpdate=!0)}),r}function Zo(i){return i==="forgotten-royal-tomb"?"royal-tomb-enhanced":`${i==="forgotten-arcane-library"?"star-eater-observatory":i}-enhanced`}function qt(i,e,t){i.fillStyle="#5b5566",i.fillRect(0,0,e,e),t&&i.drawImage(t,t.width/2,0,t.width/2,t.height/2,0,0,e,e)}function Zt(i,e){const t=e/2,a=(s,o)=>[t+Math.sin(s)*o*e,t-Math.cos(s)*o*e];i.beginPath();for(const s of[.335,.25,.075])i.moveTo(t+s*e,t),i.arc(t,t,s*e,0,Q);for(let s=0;s<=7;s++){const o=a(s*3*Q/7,.25);s?i.lineTo(...o):i.moveTo(...o)}for(let s=0;s<14;s++){const o=(s+.5)*Q/14,r=.035+H(s)*.02;i.moveTo(...a(o,.268)),i.lineTo(...a(o,.318)),i.moveTo(...a(o-r,.3-H(s+20)*.02)),i.lineTo(...a(o+r,.285+H(s+40)*.02)),s%3===0&&(i.moveTo(...a(o+r,.318)),i.lineTo(...a(o,.3)))}}const Ko=(i,e,t)=>{qt(i,e,t);const a=e/2;for(let o=0;o<34;o++){const r=H(o+100)*Q,l=Math.pow(H(o+140),1.5)*.27*e,n=(.025+H(o+180)*.07)*e,c=a+Math.cos(r)*l,d=a+Math.sin(r)*l,h=i.createRadialGradient(c,d,0,c,d,n);h.addColorStop(0,"rgba(52,10,12,.42)"),h.addColorStop(.7,"rgba(44,9,12,.24)"),h.addColorStop(1,"rgba(40,8,12,0)"),i.fillStyle=h,i.fillRect(c-n,d-n,n*2,n*2)}const s=i.createRadialGradient(a,a,e*.2,a,a,e*.5);s.addColorStop(0,"rgba(14,11,16,0)"),s.addColorStop(1,"rgba(14,11,16,.5)"),i.fillStyle=s,i.fillRect(0,0,e,e),i.lineJoin=i.lineCap="round";for(const[o,r,l]of[[1.6,.013,"rgba(255,244,232,.26)"],[-.8,.015,"rgba(12,9,14,.55)"],[0,.009,"rgba(8,5,9,.92)"]])i.save(),i.translate(o*e/512,o*e/512),i.strokeStyle=l,i.lineWidth=r*e,Zt(i,e),i.stroke(),i.restore()},jo=(i,e)=>{i.fillStyle="#000",i.fillRect(0,0,e,e),i.lineJoin=i.lineCap="round";for(const[t,a,s]of[[.006,.03,"rgba(255,255,255,.4)"],[.0045,.006,"rgba(255,255,255,.9)"]])i.save(),i.shadowColor="#fff",i.shadowBlur=a*e,i.strokeStyle=s,i.lineWidth=t*e,Zt(i,e),i.stroke(),i.restore();for(let t=0;t<26;t++){const a=H(t+300)*e,s=H(t+340)*e,o=(.04+H(t+380)*.08)*e,r=i.createRadialGradient(a,s,0,a,s,o);r.addColorStop(0,"rgba(0,0,0,.75)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(a-o,s-o,o*2,o*2)}},$o=(i,e)=>{const t=i.createLinearGradient(0,0,0,e);t.addColorStop(0,"#ded9d2"),t.addColorStop(.3,"#aaa39b"),t.addColorStop(1,"#77695e"),i.fillStyle=t,i.fillRect(0,0,e,e);for(let s=0;s<260;s++){const o=H(s)*e,r=Math.pow(H(s+500),.7)*e,l=(.006+H(s+900)*.03)*e,n=(.02+H(s+1300)*.16)*e;i.fillStyle=[`rgba(158,84,40,${.1+H(s+7)*.26})`,`rgba(112,58,34,${.14+H(s+7)*.28})`,`rgba(20,16,16,${.1+H(s+7)*.25})`,`rgba(236,228,216,${H(s+7)*.3})`][s%4],i.beginPath(),i.ellipse(o,r,l,n,0,0,Q),i.fill()}const a=i.createLinearGradient(0,0,0,e*.55);a.addColorStop(0,"rgba(96,18,16,.42)"),a.addColorStop(.5,"rgba(84,16,15,.26)"),a.addColorStop(1,"rgba(50,10,12,0)"),i.fillStyle=a,i.fillRect(0,0,e,e*.55)},Yo=(i,e)=>{const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)},xt=new Map;let Jo;const Kt=()=>Jo??(Jo={glow:ye(512,jo),iron:ye(256,$o),spot:ye(64,Yo)});function Qo(i){let e=xt.get(i);if(!e){const t=new eo().loadAsync(Ft(`/models/dungeon/${Zo(i)}/solid/atlas.webp`)).catch(()=>{});e={side:ye(512,qt,be,t),top:ye(512,Ko,be,t)},xt.set(i,e)}return e}function Mt(i,e,t,a,s){const r=t-e,l=[[1.03,0],[1.02,.3],[1,.72],[.955,1]],n=[],c=[],d=[],h=[],u=M=>{const f=Q/8,x=(M%f+f)%f-f/2;return Math.cos(f/2)/Math.cos(x)};l.forEach(([M,f],x)=>{for(let k=0;k<=48;k++){const S=k%48,_=S/48*Q,g=x>=2&&H(a+S*3.7)>.74?.03+H(a+S)*.035:0,v=i*u(_)*M*(1+(H(a+S*5.1+x)-.5)*.018-g*(x===3?1:.45)),T=e+r*f-(x===3?g*r*2.4:0);n.push(Math.sin(_)*v,T,Math.cos(_)*v),c.push(k/48*3,T*1.4+a*.13);const P=.42+f*.58;d.push(P,P,P)}});for(let M=0;M<l.length-1;M++)for(let f=0;f<48;f++){const x=M*49+f,k=x+48+1;h.push(x,x+1,k,k,x+1,k+1)}if(!s){const M=(l.length-1)*49,f=n.length/3;for(let x=0;x<48;x++){const k=n[(M+x)*3],S=n[(M+x)*3+2];n.push(k,n[(M+x)*3+1],S),c.push(k+.5,S+.5),d.push(1,1,1)}n.push(0,t,0),c.push(.5,.5),d.push(.35,.35,.35);for(let x=0;x<48;x++)h.push(f+x,f+(x+1)%48,f+48)}const b=new oe;b.setAttribute("position",new N(n,3)),b.setAttribute("uv",new N(c,2)),b.setAttribute("color",new N(d,3)),b.setIndex(h);const w=b.toNonIndexed();return w.computeVertexNormals(),w}function jt(i,e,t=0,a=0){return new to(i,32).rotateX(-Math.PI/2).translate(t,e,a)}function es(i,e,t,a,s){const o=.028+H(s)*.009,r=new Nt([[o*2.1,0],[o*1.75,.008],[o*1.12,.02],[o*1.02,a*.5],[o,a*.9],[o*.86,a],[o*.5,a-.008],[0,a-.01]].map(([n,c])=>new ot(n,c)),14),l=[0,1,2,3].map(n=>{const c=H(s+n*3)*Q,d=a*(.25+H(s+n*7)*.5);return new oo(.0075+H(s+n)*.004,d,3,6).translate(Math.sin(c)*o,a-d/2-.012,Math.cos(c)*o)});return ae([r,...l].map(n=>n.toNonIndexed())).translate(i,t,e)}function ts(){const i=[[0,0],[.011,.008],[.0155,.022],[.012,.042],[.0055,.062],[0,.08]],e=new Nt(i.map(([o,r])=>new ot(o,r)),10),t=e.getAttribute("position"),a=[],s=new q;for(let o=0;o<t.count;o++){const r=t.getY(o)/.08;s.set(16773311).lerp(new q(16742946),Math.pow(r,1.3)),a.push(s.r,s.g,s.b)}return e.setAttribute("color",new N(a,3))}const os=[5055592,6956152,9183044,11015183],bt=0,ss=4022642,St=10721940,Ee=.07,_e=.13,At=[[-.31,-.29,.19],[-.36,-.21,.11],[.32,-.3,.15],[-.33,.28,.13],[.33,.27,.2],[.26,.34,.1]];function as(i){const e=new $,t=Qo(i),{glow:a,spot:s}=Kt(),o=new ie({color:St,map:t.side,bumpMap:t.side,bumpScale:1.4,vertexColors:!0,roughness:.95}),r=new ie({color:St,map:t.top,bumpMap:t.top,bumpScale:2,roughness:.88,emissive:bt,emissiveMap:a}),l=new ie({color:4863283,roughness:.5}),n=new Y({vertexColors:!0}),c=new Y({map:s,color:0,transparent:!0,opacity:.6,depthWrite:!1}),d=new Y({map:s,color:16747066,transparent:!0,opacity:.2,depthWrite:!1,blending:tt}),h=(w,M)=>{const f=new W(w,M);return e.add(f),f};h(new ee(1.24,1.24).rotateX(-Math.PI/2).translate(0,.003,.03),c),h(ae([Mt(.5,0,Ee,11,!1),Mt(.415,Ee-.004,_e,47,!0)]),o),h(jt(.388,_e-.002),r),h(ae(At.map(([w,M,f],x)=>es(w,M,Math.hypot(w,M)>.4?Ee-.004:_e-.004,f,x*11+3))),l);const u=ts(),b=At.map(([w,M,f])=>{const x=(Math.hypot(w,M)>.4?Ee:_e)+f-.016,k=h(u,n);k.position.set(w,x,M);const S=h(new ee(.3,.3),d);return S.position.set(w,x+.03,M),S.rotation.x=-.7,{mesh:k,light:S}});return{root:e,update({altar:w},M){if(!w)return;const f=w.active&&!w.sealed;r.emissive.setHex(w.sealed?ss:w.active?os[Math.max(0,Math.min(3,w.level))]:bt),r.emissiveIntensity=f?1.15+w.level*.3+Math.sin(M/420)*.25:.6,b.forEach(({mesh:x,light:k},S)=>{x.visible=k.visible=f;const _=Math.sin(M/83+S*2.1)*.1+Math.sin(M/37+S*5.3)*.06;x.scale.set(1-_*.4,1+_,1-_*.4),x.rotation.z=Math.sin(M/310+S*1.7)*.09,k.scale.setScalar(1+_*.6)})}}}const Pt=.5,is=.27,ze=[-1,0,1].flatMap(i=>(i?[-1,0,1]:[-1.45,-.5,.5,1.45]).map(e=>({x:e*(i?.28:.25),z:i*is}))),rs=new Ht(new E(0,1,0),0);function ns(){const i=new $,{iron:e,spot:t}=Kt(),a=new ie({map:e,bumpMap:e,bumpScale:1.6,roughness:.5,metalness:.1,clippingPlanes:[rs]}),s=new ie({map:e,color:11576216,roughness:.85}),o=new Y({color:394503}),r=new Y({map:t,color:0,transparent:!0,opacity:.75,depthWrite:!1});i.add(new W(ae(ze.map(({x:n,z:c})=>new ee(.25,.25).rotateX(-Math.PI/2).translate(n,.002,c))),r)),i.add(new W(ae(ze.map(({x:n,z:c})=>jt(.07,.005,n,c))),o)),i.add(new W(ae(ze.map(({x:n,z:c},d)=>new Ne(.072,.013,5,12).rotateX(-Math.PI/2).rotateY(d).translate(n,.006,c))),s));const l=new W(ae(ze.map(({x:n,z:c},d)=>{const h=Pt*(.84+H(d+60)*.16);return new te(.064,h,4,1).toNonIndexed().rotateY(.4+H(d+80)*1.2).translate(0,h/2,0).rotateX((H(d+20)-.5)*.14).rotateZ((H(d+40)-.5)*.14).translate(n,0,c)})),a);return l.geometry.computeVertexNormals(),i.add(l),{root:i,update({spikes:n}){n&&(l.position.set(n.shiver*.008,(n.rise-1)*Pt,0),l.visible=n.rise>0)}}}const ls={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],12:[0,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07],13:[0,-.11,-.1,-.11,-.11,-.11,-.11,-.11,-.11,-.11,-.11],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],20:[0,-.09,-.09,-.1,-.1,-.1,-.1,-.1,-.09,-.09,-.09],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],35:[0,-.11,-.12,-.11,-.11,-.11,-.1,-.1,-.1,-.1,-.1],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],44:[0,0,-.01,-.03,-.04,-.06,-.08,-.09,-.11,-.12,-.12],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],71:[0,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13],75:[0,0,0,0,0,0,-.05,-.07,-.08,-.09,-.09],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],95:[0,-.07,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],100:[0,0,0,0,-.01,-.04,-.09,-.11,-.12,-.13,-.14],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,-.01,-.1,-.12,-.13,-.13],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,-.02,-.04,-.05,-.07,-.08,-.09,-.1,-.1],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],191:[0,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},cs=ls;function hs(i,e){const t=cs[i];if(!t)return 0;const a=Math.max(0,Math.min(1,e))*(t.length-1),s=Math.min(t.length-2,Math.floor(a));return t[s]+(t[s+1]-t[s])*(a-s)}const ds=Math.PI*1.5,fs="YXZ";function ps(i,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(i),offsetZ:t*Math.cos(i)}}const I=`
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
`;function ms(i,e){const t=i.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+i.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+i.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
`+e.replace("void main() {",`void main() {
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const Se=`
  // 0..1 as it gathers, and as it is thrown off at the end.
  float reel() { return ease(uT / .32); }
  float freed() { return smoothstep(.6, 1., uT); }
  float orbit() { return uClock * 3.3 * (1. - uCalm); }
  // A tilted ring that lurches about the head like a dropped coin.
  vec3 crown(float a, float radius) {
    float lean = uClock * 1.5 * (1. - uCalm);
    return vec3(cos(a) * radius, 1.06 + .08 * cos(a - lean), sin(a) * radius);
  }
`,de=I+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,vs=I+`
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
`,us=I+`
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
`,gs=I+`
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
`,ws=I+`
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
`,ys=I+`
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
`,kt=I+`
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
`,Ct=I+`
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
`,xs=I+Se+`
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
`,Ms=I+`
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
`,qe=I+Se+`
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
`,Ze=I+`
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
`,bs=I+`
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
`,Ss=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,As=I+`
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
`,Ps=I+`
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
`,ks=I+`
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
`,Cs=I+`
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
`,Ts=I+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,Es=I+`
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
`,_s=I+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,zs=I+`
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
`,Rs=I+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,Is=I+Se+`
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
`,Ls=I+`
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
`,Fs=I+Se+`
  varying vec2 vBand;
  void main() {
    vBand = position.xy;
    vec3 at = crown(position.x, .36 + .04 * sin(position.x * 3. - orbit() * .6)) * vec3(reel(), 1., reel());
    at += vec3(cos(position.x) * .5, .85, sin(position.x) * .5) * position.y * .13;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
  }
`,Hs=I+Se+`
  varying vec2 vBand;
  void main() {
    float a = vBand.x - orbit() * .8;
    float torn = fbm(vec3(cos(a) * 2.6, sin(a) * 2.6, vBand.y * 1.6 + uClock * .35 * (1. - uCalm)));
    float strand = pow(1. - abs(2. * torn - 1.), 4.), rim = pow(1. - abs(vBand.y), 1.4);
    gl_FragColor = vec4(mix(vec3(.5, .22, .03), vec3(1., .8, .42), strand), strand * rim * smoothstep(.2, .55, noise(vec3(cos(a) * 1.4, sin(a) * 1.4, 5.))) * .8 * reel() * (1. - freed()));
  }
`,Ns=I+`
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
`,Us=I+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Bs=I+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,Gs=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Os=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,Vs=I+`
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
`,$t={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},stun:{color:16756816,intensity:2.5,height:1.1},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Ds(i,e){const t=Math.max(0,Math.min(1,e));return i==="parry"||i==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const K=-3;function Ae(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ws(){const i=Ae(71),e=[],t=[],a=[],s=[],o=[],r=(n,c,d,h,u,b)=>{const w=new re(h*.72,h,d*.74,6,3).translate(0,d*.37,0),M=new te(h*.72,d*.26,6,1).translate(0,d*.87,0),f=Math.atan2(c,n),x=i(),k=new X().makeRotationAxis(new E(Math.sin(f),0,-Math.cos(f)),u).multiply(new X().makeRotationY(i()*Math.PI));for(const S of[w,M]){const _=S.toNonIndexed().applyMatrix4(k),g=_.getAttribute("position");_.computeVertexNormals();const v=_.getAttribute("normal");for(let T=0;T<g.count;T+=3){const P=[0,0,0];for(let m=T;m<T+3;m++)P[0]+=g.getX(m)/3,P[1]+=g.getY(m)/3,P[2]+=g.getZ(m)/3;const p=i();for(let m=T;m<T+3;m++)e.push(g.getX(m),g.getY(m),g.getZ(m)),t.push(v.getX(m),v.getY(m),v.getZ(m)),a.push(n,0,c),s.push(P[0],P[1],P[2]),o.push(b,x,p)}_.dispose(),S.dispose()}};for(let n=0;n<9;n++){const c=n/9*Math.PI*2+i()*.35,d=Math.sin(c)>.35;r(Math.cos(c)*.36,Math.sin(c)*.34,(d?.34:.8)+i()*.22,.075+i()*.05,.12+i()*.2,i()*.07)}for(let n=0;n<12;n++){const c=i()*Math.PI*2,d=.44+i()*.14;r(Math.cos(c)*d,Math.sin(c)*d,.12+i()*.17,.03+i()*.03,.35+i()*.4,.05+i()*.1)}const l=new oe;return l.setAttribute("position",new N(e,3)),l.setAttribute("normal",new N(t,3)),l.setAttribute("aBase",new N(a,3)),l.setAttribute("aCentre",new N(s,3)),l.setAttribute("aInfo",new N(o,3)),l}function Xs(){const i=Ae(97),e=[],t=[],a=[],s=[],o=.19;for(const[l,n]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new at(o,o,o*.8,2,2,2),d=c.toNonIndexed().translate(l*o,n*o,0),h=d.getAttribute("position"),u=d.getAttribute("normal");for(let b=0;b<h.count;b+=3){const w=[0,0,0],M=[i(),i(),i()];for(let f=b;f<b+3;f++)w[0]+=h.getX(f)/3,w[1]+=h.getY(f)/3,w[2]+=h.getZ(f)/3;for(let f=b;f<b+3;f++)e.push(h.getX(f),h.getY(f),h.getZ(f)),t.push(u.getX(f),u.getY(f),u.getZ(f)),a.push(...w),s.push(...M)}d.dispose(),c.dispose()}const r=new oe;return r.setAttribute("position",new N(e,3)),r.setAttribute("normal",new N(t,3)),r.setAttribute("aCentre",new N(a,3)),r.setAttribute("aInfo",new N(s,3)),r}function qs(){const i=Ae(113),e=[],t=[],a=[],s=[],o=[],r=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,n=[0,.42,.84,1],c=r.length,d=n.map((f,x)=>r.map(()=>x===1?[(i()-.5)*.11,(i()-.5)*.11]:[0,0])),h=(f,x)=>{const[k,S]=r[x%c],[_,g]=d[f][x%c],v=n[f];return new E(k*v+_,S*v+g,.11*(1-v*v))},u=(f,x,k,S)=>{const _=f.map(v=>new E(v.x,v.y,v.z-l)),g=(v,T,P,p)=>{const m=new E().subVectors(T,v).cross(new E().subVectors(P,v)).normalize();[v,T,P].forEach((y,C)=>{e.push(y.x,y.y,y.z),t.push(m.x,m.y,m.z),a.push(S.x,S.y,S.z),s.push(...k),o.push(p[C])})};for(let v=1;v<f.length-1;v++)g(f[0],f[v],f[v+1],[x[0],x[v],x[v+1]]),g(_[0],_[v+1],_[v],[x[0],x[v+1],x[v]]);for(let v=0;v<f.length;v++){const T=(v+1)%f.length;g(f[v],_[v],_[T],[x[v],x[v],x[T]]),g(f[v],_[T],f[T],[x[v],x[T],x[T]])}};for(let f=0;f<c;f+=2)u([h(0,0),h(1,f+2),h(1,f+1),h(1,f)],[0,n[1],n[1],n[1]],[i(),i(),i()],h(1,f+1).multiplyScalar(.6));let b=[],w=new E;for(let f=1;f<=c;f++)f%2&&(b=[i(),i(),i()],w=h(2,f+1).lerp(h(1,f+1),.4)),u([h(1,f),h(1,f+1),h(2,f+1),h(2,f)],[n[1],n[1],n[2],n[2]],b,w),u([h(2,f),h(2,f+1),h(3,f+1),h(3,f)],[n[2],n[2],1,1],b,w);const M=new oe;return M.setAttribute("position",new N(e,3)),M.setAttribute("normal",new N(t,3)),M.setAttribute("aCentre",new N(a,3)),M.setAttribute("aInfo",new N(s,3)),M.setAttribute("aRim",new N(o,1)),M}function Zs(){const i=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new Ot(new Vt(i.map(([t,a])=>new ot(t,a))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function Ks(){const i=Ae(67),e=[],t=.034,a=Array.from({length:10},(o,r)=>{const l=r*Math.PI/5+Math.PI/2,n=r%2?.042:.105*(.86+i()*.14);return[Math.cos(l)*n,Math.sin(l)*n,0]});for(let o=0;o<10;o++){const r=a[o],l=a[(o+1)%10];e.push(0,0,t,...r,...l,0,0,-t,...l,...r)}const s=new oe;return s.setAttribute("position",new N(e,3)),s.computeVertexNormals(),s}function js(){return new ee(Math.PI*2,2,72,1).translate(Math.PI,0,0)}function J(i,e,t){const a=new Dt,s=Ae(t);a.index=i.index;for(const o of["position","normal","uv"])i.getAttribute(o)&&a.setAttribute(o,i.getAttribute(o));return a.setAttribute("aSeed",new He(Float32Array.from({length:e*4},s),4)),a.setAttribute("aIndex",new He(Float32Array.from({length:e},(o,r)=>r/e),1)),a.instanceCount=e,a}function $s(){const e=[],t=[],a=[];for(let o=0;o<=48;o++){const r=o/48,l=(r-.5)*Math.PI*1.15,n=Math.sin(r*Math.PI),c=.94,d=c-.03-.3*Math.pow(n,.8);for(const[h,u]of[[d,0],[c,1]])e.push(Math.sin(l)*h,0,Math.cos(l)*h),t.push(r,u);if(o<48){const h=o*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new oe;return s.setAttribute("position",new N(e,3)),s.setAttribute("uv",new N(t,2)),s.setIndex(a),s}class Ys{constructor(e){A(this,"active",new Map);A(this,"idle",[]);A(this,"shown",new Set);A(this,"shapes",[]);A(this,"geometry");this.scene=e;const t=new ee(1,1),a=new Fe(1,3),s=new Ne(.052,.019,8,18);s.scale(1.45,1,1);const o=new te(.042,.46,6),r=Zs(),l=Ks();this.shapes.push(t,a,s,o,r,l),this.geometry={ice:Ws(),ground:new ee(2,2).rotateX(-Math.PI/2),quad:t,smoke:J(t,16,5),sparks:J(t,90,11),snow:J(t,46,23),bubbles:J(a,22,31),chain:J(s,44,41),slash:$s(),cross:Xs(),shield:qs(),spikes:J(o,9,53),letters:J(r,3,61),stars:J(l,5,73),wisp:js()}}build(e){const t={uT:{value:0},uToward:{value:new E(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new Bt}},a=new $,s=[],o=(c,d,h,u,{own:b={},glow:w=!1,side:M=we,depthWrite:f=!1,defines:x={}}={})=>{const k=new st({...u===K?{vertexShader:d,fragmentShader:h}:ms(d,h),uniforms:{...t,...b},defines:x,transparent:!0,depthWrite:f,side:M,...w?{blending:ro,blendSrc:io,blendDst:lt,blendSrcAlpha:ao,blendDstAlpha:lt}:{}}),S=new W(c,k);return S.frustumCulled=!1,S.userData.order=u,a.add(S),s.push(k),S},r=c=>({value:new q().setHex(c,no)}),l=(c,d,h,u,b)=>o(this.geometry.smoke,xs,Ms,b,{own:{uDark:r(c),uLight:r(d),uStrength:{value:u}},defines:{SMOKE_SHAPE:String(h)}}),n=(c,d,h,u)=>o(this.geometry.sparks,qe,Ze,u,{own:{uHot:r(c),uCool:r(d)},glow:!0,defines:{SPARK_SHAPE:String(h)}});return e==="freeze"?(o(this.geometry.ground,de,vs,K),o(this.geometry.ice,kt,Ct,1,{side:lo}),o(this.geometry.ice,kt,Ct,2,{side:he}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,qe,Ze,4,{own:{uHot:r(16777215),uCool:r(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,de,us,K),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,bs,Ss,3,{side:he})):e==="silence"?(o(this.geometry.ground,de,gs,K,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Ns,Us,2,{side:he,depthWrite:!0}),n(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,de,Ts,K,{glow:!0}),o(this.geometry.shield,ks,Cs,2,{side:we,depthWrite:!0}),n(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,de,ws,K,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,As,Ps,2,{side:he,depthWrite:!0}),o(this.geometry.spikes,Es,_s,3,{side:he,depthWrite:!0}),n(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,de,ys,K),l(1711174,8357592,5,.34,1),o(this.geometry.snow,qe,Ze,2,{own:{uHot:r(16777215),uCool:r(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,zs,Rs,3,{side:he,depthWrite:!0})):e==="stun"?(l(394245,5917760,6,.6,1),o(this.geometry.stars,Is,Ls,2,{side:we,depthWrite:!0}),o(this.geometry.wisp,Fs,Hs,3,{glow:!0}),n(16770736,12087324,7,4)):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Bs,Gs,2,{own:{uHot:r(16774106),uCool:r(16751164)},glow:!0}),n(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Os,Vs,2,{glow:!0}),n(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:s}}update(e,t){var l,n,c,d;let a=this.active.get(e.key);if(!a){const h=this.idle.findIndex(u=>u.cue===e.cue);a=h>=0?this.idle.splice(h,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:s,uniforms:o}=a;s.parent||this.scene.add(s),s.position.set(t.x,0,t.z),s.scale.setScalar(e.size);for(const h of s.children){const u=h.userData.order;h.renderOrder=t.renderOrder+u*.001,h.visible=u!==K||e.half!=="front",u===K&&h.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((n=e.ground)==null?void 0:n.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const r=o.uToward.value;r.set(((c=e.toward)==null?void 0:c.x)??0,0,(((d=e.toward)==null?void 0:d.y)??1)*t.rowDepth),r.lengthSq()<1e-6&&r.set(0,0,1),r.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const s of a.materials)s.dispose();this.shown.clear()}warm(e,t){const a=Object.keys($t).map(o=>this.build(o)),s=new Gt;for(const{group:o}of a)s.add(o);e.compile(s,t);for(const o of a)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Re={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620},volley:{muzzleReach:.45,muzzleHeight:.45,hitHeight:.56,impactMs:260},arrow:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.58,impactMs:240},harpoon:{muzzleReach:.4,muzzleHeight:.5,hitHeight:.56,impactMs:260},shard:{muzzleReach:.3,muzzleHeight:.6,hitHeight:.58,impactMs:320},orb:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.6,impactMs:340},star:{muzzleReach:.35,muzzleHeight:.5,hitHeight:.6,impactMs:340},fireball:{muzzleReach:.45,muzzleHeight:.6,hitHeight:.6,impactMs:360},flame:{muzzleReach:.45,muzzleHeight:.35,hitHeight:.5,impactMs:380}},j=i=>Math.max(0,Math.min(1,i)),z=(i,e)=>{const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ke=220,ge=96,fe=8,Js=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,Qs=`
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
}`;function Ue(i){const e=[],t=[],a=[],s=new q;for(const[r,l]of i){const n=r.index?r.toNonIndexed():r;n.computeVertexNormals(),e.push(...n.attributes.position.array),t.push(...n.attributes.normal.array),s.setHex(l);for(let c=0;c<n.attributes.position.count;c++)a.push(s.r,s.g,s.b);n.dispose(),r.dispose()}const o=new oe;return o.setAttribute("position",new N(e,3)),o.setAttribute("normal",new N(t,3)),o.setAttribute("color",new N(a,3)),o}function ea(){const i=[[new re(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new te(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new re(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new re(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new at(.006,.058,.12).translate(0,.042,-.375);i.push([t.rotateZ(e*Math.PI*2/3),11680298])}return Ue(i).scale(1.25,1.25,1.15)}function ta(){const i=[[new re(.015,.015,.42,6).rotateX(Math.PI/2).translate(0,0,-.28),16050904],[new te(.036,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),16777215]];for(let e=0;e<3;e++)i.push([new at(.006,.034,.11).translate(0,.03,-.43).rotateZ(e*Math.PI*2/3),16777215]);return Ue(i).scale(1.2,1.2,1.1)}function oa(){const i=[[new re(.018,.024,.5,7).rotateX(Math.PI/2).translate(0,0,-.34),15764074],[new te(.04,.15,5).rotateX(Math.PI/2).translate(0,0,-.075),14677247]];for(const e of[-1,1])i.push([new te(.018,.13,4).rotateX(-Math.PI/2).rotateY(e*.5).translate(e*.045,0,-.17),14677247]);return Ue(i).scale(1.2,1.2,1.1)}function sa(){const i=new Vt;for(let e=0;e<10;e++){const t=e*Math.PI/5+Math.PI/2,a=e%2?.055:.13;i[e?"lineTo":"moveTo"](Math.cos(t)*a,Math.sin(t)*a)}return new Ot(i,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02)}function aa(){return Ue([[new Fe(.1,3),4868429],[new Ne(.099,.007,6,28),1512986],[new re(.02,.02,.012,10).translate(0,.099,0),1512986]])}const ia=new q(16777215);function ra(){return new st({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:"varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vNormal2 = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-p.xyz); vTint = instanceColor; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { float facing = max(0.0, dot(normalize(vNormal2), normalize(vView))); float level = max(vTint.r, max(vTint.g, vTint.b)); float cover = pow(facing, 2.4) * sqrt(level); gl_FragColor = vec4(vTint / max(level, 0.001), 1.0);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * 0.75);
}`})}class na{constructor(e){A(this,"balls");A(this,"quarrels");A(this,"wakes");A(this,"arrows");A(this,"harpoons");A(this,"shards");A(this,"cores");A(this,"stars");A(this,"halos");A(this,"solids");A(this,"chips");A(this,"sparks");A(this,"puffs");A(this,"place");A(this,"look");A(this,"meshes");A(this,"clouds",[]);A(this,"matrix",new X);A(this,"turn",new O);A(this,"roll",new O);A(this,"size",new E);A(this,"tint",new q);const t=o=>new ie({flatShading:!1,...o});this.balls=new G(aa(),t({vertexColors:!0,metalness:.55,roughness:.42}),fe),this.quarrels=new G(ea(),t({vertexColors:!0,metalness:.15,roughness:.55}),fe),this.wakes=new G(new te(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new Y({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),fe),this.arrows=new G(ta(),t({vertexColors:!0,metalness:.1,roughness:.6}),fe),this.harpoons=new G(oa(),t({vertexColors:!0,metalness:.15,roughness:.5}),fe),this.shards=new G(new Qe(1),t({metalness:.1,roughness:.18,flatShading:!0,emissive:2906746}),ge),this.cores=new G(new Fe(1,2),new Y({color:16777215}),ge),this.stars=new G(sa(),t({metalness:.2,roughness:.4,emissive:6965760}),fe),this.halos=new G(new Fe(1,3),ra(),ge),this.chips=new G(new co(1),t({metalness:.2,roughness:.75,flatShading:!0}),ge),this.sparks=new G(new Qe(1),new Y({color:16777215}),ge);const a=new ee(1,1),s=new Dt;s.index=a.index,s.setAttribute("position",a.attributes.position),s.setAttribute("uv",a.attributes.uv),this.place=new He(new Float32Array(Ke*4),4).setUsage(ct),this.look=new He(new Float32Array(Ke*4),4).setUsage(ct),s.setAttribute("aPlace",this.place),s.setAttribute("aLook",this.look),this.puffs=new W(s,new st({vertexShader:Js,fragmentShader:Qs,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks,this.arrows,this.shards,this.cores,this.stars,this.halos])o.setColorAt(0,this.tint.setHex(16777215));this.solids=[this.balls,this.quarrels,this.wakes,this.arrows,this.harpoons,this.shards,this.cores,this.stars,this.halos,this.chips,this.sparks],this.meshes=[...this.solids,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const r of this.solids)r.count=0;this.clouds.length=0;let a;const s=t.splitZ??0,o=r=>!t.half||t.half==="back"==r.z<s;for(const r of e){const l=Re[r.kind];if(r.ageMs<0||r.ageMs>r.flightMs+l.impactMs)continue;const n=t.project(r.from.x,r.from.y),c=t.project(r.to.x,r.to.y),d=Math.hypot(c.x-n.x,c.z-n.z)||1,h=Math.min(l.muzzleReach,d*.45),u=new E((c.x-n.x)/d,0,(c.z-n.z)/d),b=new E(n.x,r.muzzleHeight??l.muzzleHeight,n.z).addScaledVector(u,h),w=new E(c.x,l.hitHeight,c.z).addScaledVector(u,-.12),M=w.clone().sub(b),f=M.length(),x=M.clone().divideScalar(f||1),k=r.ageMs/Math.max(1,r.flightMs),S=r.ageMs-r.flightMs,_=j(S/l.impactMs),g=!!r.reducedMotion;if(r.kind!=="bolt"&&r.kind!=="cannonball"){const v=this.spell(r,b,w,M,x,k,S,_,g,o);v&&v.intensity>((a==null?void 0:a.intensity)??0)&&(a=v);continue}if(S<0){const v=b.clone().addScaledVector(M,k);if(this.turn.setFromUnitVectors(new E(0,0,1),x),o(v))if(r.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new E(0,0,1),k*5)),this.add(this.quarrels,v,this.turn,1);const T=Math.min(.9,f*k-.3);T>0&&this.add(this.wakes,v.clone().addScaledVector(x,-.5),this.turn,this.size.set(1,1,T))}else this.add(this.balls,v,this.turn.multiply(this.roll.setFromAxisAngle(new E(1,0,0),k*11)),1)}if(r.kind==="cannonball"){this.muzzleSmoke(b,u,r.ageMs,g,o);for(let p=0;p<(g?6:34);p++){const m=(p+.5)/(g?6:34)*r.flightMs,y=r.ageMs-m;if(y<0||y>240)continue;const C=y/240,R=b.clone().addScaledVector(M,m/r.flightMs);R.y+=C*.1+(z(p,1)-.5)*(.04+C*.16),R.z+=(z(p,20)-.5)*.05,this.cloud(R,.045+z(p,21)*.06+C*.1,j(.75-C*5),(1-C)**1.6*(.2+z(p,22)*.3),p+.3,.42,o)}S>=0&&this.explode(w,_,g,o);const v=j(1-r.ageMs/90),T=S>=0?Math.pow(1-_,3):0,P=Math.max(v*9,T*14)*(g?.4:1);if(P>((a==null?void 0:a.intensity)??0)){const p=T*14>v*9?w:b;a={x:p.x,y:p.y+.25,z:p.z+.3,intensity:P}}}else S>=0&&this.splinter(w,x,_,g,o)}return this.commit(t.renderOrder),a}spell(e,t,a,s,o,r,l,n,c,d){const h=this.tint.set(e.color??"#ffffff").getHex(),u=new E(0,0,1),b=n*Re[e.kind].impactMs/1e3,w=l<0,M=t.clone().addScaledVector(s,Math.min(1,r));if(e.kind==="arrow"||e.kind==="harpoon"||e.kind==="volley"){const g=e.kind==="arrow"?this.arrows:e.kind==="harpoon"?this.harpoons:this.quarrels,v=e.kind==="volley"?3:1,T=new E(-o.z,0,o.x);if(w)for(let P=0;P<v;P++){const p=r-P*.16;if(p<0)continue;const m=t.clone().addScaledVector(s,p).addScaledVector(T,(P-(v-1)/2)*.13);if(!d(m))continue;this.turn.setFromUnitVectors(u,o).multiply(this.roll.setFromAxisAngle(u,p*6+P)),this.add(g,m,this.turn,v>1?.72:1,e.kind==="arrow"?h:void 0);const y=Math.min(.8,s.length()*p-.3);y>0&&this.add(this.wakes,m.clone().addScaledVector(o,-.45),this.turn,this.size.set(.8,.8,y))}e.kind!=="volley"&&!c&&this.motes(e,t,s,h,12,d),w||this.splinter(a,o,n,c,d);return}if(e.kind==="shard"){if(w)for(let g=0;g<3;g++){const v=r-g*.1,T=t.clone().addScaledVector(s,v);if(v<0||!d(T))continue;T.y+=Math.sin(g*2.1)*.07,T.z+=Math.cos(g*2.1)*.05,this.turn.setFromUnitVectors(u,o).multiply(this.roll.setFromAxisAngle(u,v*9+g));const P=g?.7:1;this.add(this.shards,T,this.turn,this.size.set(.045*P,.045*P,.17*P),h)}if(c||this.motes(e,t,s,h,14,d),!w){for(let g=0;g<(c?4:12);g++){const v=this.thrown(a,g,b,2.1);if(!d(v))continue;this.turn.setFromAxisAngle(new E(z(g,14)-.5,z(g,15)-.5,.4).normalize(),g+b*12);const T=.032*(.6+z(g,17))*j((1-n)*3);this.add(this.shards,v,this.turn,this.size.set(T*.6,T*.6,T*1.9),h)}this.glow(a,.14+n*.22,h,(1-n)**2*.8,d)}return}if(e.kind==="orb"||e.kind==="star"){if(w&&d(M)){const g=c?1:1+Math.sin(e.ageMs/28)*.08;e.kind==="star"?(this.turn.setFromAxisAngle(new E(0,0,1),r*9).multiply(this.roll.setFromAxisAngle(new E(0,1,0),Math.sin(r*6)*.5)),this.add(this.stars,M,this.turn,1.15,h)):this.add(this.cores,M,this.turn.identity(),.055*g,this.tint.set(h).lerp(ia,.75).getHex()),this.glow(M,.17*g,h,1,d);for(let v=1;v<(c?3:8);v++){const T=r-v*.055;T>0&&this.glow(t.clone().addScaledVector(s,T),.15*(1-v/9),h,.55*(1-v/9),d)}}c||this.motes(e,t,s,h,16,d),w||(this.glow(a,.16+(1-(1-n)**3)*.3,h,(1-n)**1.6,d),c||this.scatter(a,o.clone().multiplyScalar(-.8),b,n,16,2,d,[h,16777215]));return}const f=e.kind==="flame",x=c?10:f?60:30,k=f?e.flightMs+130:e.flightMs,S=f?e.flightMs:1;for(let g=0;g<x;g++){const v=(g+.5)/x*k,T=e.ageMs-v,P=f?e.flightMs+90:210;if(T<0||T>P)continue;const p=T/P,m=f?Math.min(1,T/S):v/e.flightMs,y=t.clone().addScaledVector(s,m),C=f?.02+m*.16:.05+p*.06;y.x+=(z(g,1)-.5)*C,y.y+=(z(g,2)-.5)*C+p*.08,y.z+=(z(g,3)-.5)*C,this.cloud(y,f?.045+m*.12+z(g,4)*.03:.1*(1-p*.5),j(1.05-p*(f?.75:1.1)),(1-p)**.8*.85,g+.2,.3,d)}if(!f&&w)for(let g=0;g<5;g++){const v=M.clone();v.x+=(z(g,5)-.5)*.07,v.y+=(z(g,6)-.5)*.07,this.cloud(v,.11,1,.95,g+.6,.3,d)}if(!w){const g=1-(1-n)**3;for(let v=0;v<(c?5:14);v++){const T=v*2.399,P=(.06+z(v,8)*.2)*g,p=new E(a.x+Math.cos(T)*P,a.y-.12+z(v,7)*.3*g+n*.2,a.z+Math.sin(T)*P);this.cloud(p,.08+z(v,9)*.05+.05*g,j(1-n*1.5),(1-n)**1.3*.85,v+.9,.25,d)}c||this.scatter(a,new E,b,n,12,2.2,d)}const _=(w?5:8*(1-n)**2)*(c?.4:1);return{x:M.x,y:M.y+.2,z:M.z+.3,intensity:_}}motes(e,t,a,s,o,r){for(let l=0;l<o;l++){const n=(l+.5)/o,c=e.ageMs-n*e.flightMs;if(c<0||c>260)continue;const d=c/260,h=t.clone().addScaledVector(a,n);h.x+=(z(l,30)-.5)*.12,h.y+=(z(l,31)-.5)*.14-d*.06,h.z+=(z(l,32)-.5)*.1,this.glow(h,.032*(1-d*.6),s,1-d,r)}}glow(e,t,a,s,o){s>.01&&o(e)&&this.add(this.halos,e,this.turn.identity(),t,this.tint.set(a).multiplyScalar(s).getHex())}muzzleSmoke(e,t,a,s,o){const r=a/420;if(r>=1)return;const l=1-Math.pow(1-r,3),n=new E(-t.z,0,t.x);for(let c=0;c<(s?4:12);c++){const d=e.clone().addScaledVector(t,.02+(.1+z(c,2)*.38)*l).addScaledVector(n,(z(c,3)-.5)*.34*l);d.y+=(z(c,4)-.4)*.2*l+r*.16,this.cloud(d,.06+z(c,5)*.04+.12*l,j(1-a/90),.85*(1-r),c,.36+z(c,6)*.16,o)}}explode(e,t,a,s){const o=1-Math.pow(1-t,4),r=a?8:26;for(let n=0;n<r;n++){const c=n*2.399,d=z(n,7),h=(.12+z(n,8)*.34)*o,u=new E(e.x+Math.cos(c)*h,e.y-.22+d*.5*o+t*.3,e.z+Math.sin(c)*h);this.cloud(u,.09+z(n,9)*.06+.11*o,j(.98-t*(2.4+d*1.4)),Math.min(1,(1-t)*1.5)*.9,n+.7,.2+z(n,10)*.18,s)}const l=t*Re.cannonball.impactMs/1e3;this.debris(e,l,t,a?5:16,2.6,[3091242,5720122],.03,s),a||this.scatter(e,new E,l,t*2.2,14,3.4,s)}splinter(e,t,a,s,o){const r=a*Re.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,r,a,s?3:9,1.5,[10119740,7030054],.022,o,l),s||this.scatter(e,l,r,a*1.5,8,1.7,o);for(let n=0;n<4;n++){const c=e.clone().addScaledVector(t,-.06-z(n,11)*.16*a);c.x+=(z(n,12)-.5)*.2*a,c.y+=(z(n,13)-.4)*.22*a,this.cloud(c,.05+.08*a,0,(1-a)*.4,n+.1,.72,o)}}debris(e,t,a,s,o,r,l,n,c){for(let d=0;d<s;d++){const h=this.thrown(e,d,t,o,c);if(!n(h))continue;this.turn.setFromAxisAngle(new E(z(d,14)-.5,z(d,15)-.5,.4).normalize(),d+t*(9+z(d,16)*14));const u=l*(.6+z(d,17))*j((1-a)*3);this.add(this.chips,h,this.turn,this.size.set(u,u*.7,u*1.7),r[d%r.length])}}scatter(e,t,a,s,o,r,l,n=[16757575,16773312]){if(!(s>=1))for(let c=0;c<o;c++){const d=this.thrown(e,c+40,a,r,t);if(!l(d))continue;const h=d.clone().sub(this.thrown(e,c+40,Math.max(0,a-.02),r,t));h.lengthSq()<1e-8&&h.set(0,1,0),this.turn.setFromUnitVectors(new E(0,0,1),h.normalize());const u=.009*(1-s);this.add(this.sparks,d,this.turn,this.size.set(u,u,.055*(1-s*.6)),n[c%3?0:1])}}thrown(e,t,a,s,o){const r=t*2.399,l=s*(.4+z(t,18)*.6),n=(1-Math.exp(-4*a))/4,c=new E(e.x+(Math.cos(r)*l+((o==null?void 0:o.x)??0))*n,e.y+l*z(t,19)*1.3*n-3.2*a*a,e.z+(Math.sin(r)*l+((o==null?void 0:o.z)??0))*n);return c.y=Math.max(.02,c.y),c}cloud(e,t,a,s,o,r,l){s>.01&&this.clouds.length<Ke&&l(e)&&this.clouds.push({at:e,radius:t,heat:a,alpha:s,seed:o,grey:r})}add(e,t,a,s,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,a,typeof s=="number"?this.size.setScalar(s):s)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of this.solids)t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,a)=>t.at.z-a.at.z),this.clouds.forEach((t,a)=>{this.place.setXYZW(a,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(a,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,a){for(const s of this.meshes)s.visible=!0;e.compile(a,t);for(const s of this.meshes)s.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof G&&e.dispose()}}const je=7,Tt="#b46bff",la=.7,ca=.4,ha=.35;function $e(i,e){const t=document.createElement("canvas");t.width=i,t.height=i;const a=t.getContext("2d");a&&e(a,i);const s=new Ut(t);return s.colorSpace=be,s}function da(i,e){const t=e/2,a=e*.36;i.clearRect(0,0,e,e),i.translate(t,t),i.shadowColor=Tt,i.shadowBlur=e*.04,i.strokeStyle=Tt,i.lineWidth=e*.03,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ecd6ff",i.lineWidth=e*.012,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke();const s=a-e*.07,o=a+e*.12,r=e*.04,l=a+e*.01;for(let n=0;n<4;n++)i.save(),i.rotate(n*Math.PI/2),i.beginPath(),i.moveTo(0,-o),i.lineTo(r,-l),i.lineTo(0,-s),i.lineTo(-r,-l),i.closePath(),i.fillStyle="#a45cff",i.fill(),i.lineWidth=e*.01,i.strokeStyle="#f2e2ff",i.stroke(),i.restore()}function fa(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e*.5,e*.04),i.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),i.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),i.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),i.fill()}function pa(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}const Ye={transparent:!0,depthWrite:!1,blending:tt,toneMapped:!1};class ma{constructor(e){A(this,"fx",new Map);A(this,"textures");A(this,"markerGeometry",new ee(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:$e(256,da),wisp:$e(128,fa),glow:$e(128,pa)}),this.textures}create(e){const t=this.ensureTextures(),a=new $,s=new W(this.markerGeometry,new Y({map:t.marker,...Ye}));s.position.y=.02;const o=new ht(new dt({map:t.glow,...Ye})),r=Array.from({length:je},()=>new ht(new dt({map:t.wisp,...Ye})));a.add(s,o,...r),this.scene.add(a);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const n={group:a,marker:s,glow:o,wisps:r,phase:l%1e3/1e3};return this.fx.set(e,n),n}update(e,t){const a=this.fx.get(e)??this.create(e),{x:s,z:o,renderOrder:r,width:l,alpha:n,now:c}=t,d=Math.max(t.height,l*.95,.7),h=c/1e3+a.phase*10;a.group.visible=n>0,a.group.position.set(s,0,o);const u=Math.max(1.15,l*1.5),b=.8+.2*Math.sin(h*2.4);a.marker.scale.setScalar(u),a.marker.rotation.y=h*.5,a.marker.renderOrder=r-.6,a.marker.material.opacity=n*b*la,a.glow.position.set(0,d*.5,0),a.glow.scale.setScalar(Math.max(l,d)*1.7*(.95+.05*Math.sin(h*3))),a.glow.renderOrder=r-.5,a.glow.material.opacity=n*ca*(.6+.25*Math.sin(h*1.7)),a.wisps.forEach((w,M)=>{const f=.55+M%3*.12,x=(h*f+M/je)%1,k=M/je*Math.PI*2+h*.6,S=l*.36*(1-x*.35),_=Math.sin(Math.PI*x);w.position.set(Math.cos(k)*S,d*(.05+.95*x),Math.sin(k)*S*.5);const g=d*(.55+.4*_);w.scale.set(g*.85,g,1),w.material.rotation=Math.sin(h*3+M*1.7)*.18,w.material.opacity=n*ha*Math.min(1,_*1.15),w.renderOrder=r+(Math.sin(k)>0?.5:-.4)})}prune(e,t){var a;for(const[s,o]of this.fx)if(!e.has(s)){if((a=t==null?void 0:t.get(s))!=null&&a.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(r=>{const l=r.material;l==null||l.dispose()}),this.fx.delete(s)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const xe=.15,Me=.65,me=new E(.299,.587,.114),va=`ash-${xe}-${Me}`;function ua(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${me.x}, ${me.y}, ${me.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${xe.toFixed(3)}) * ${Me.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${va}`,i.needsUpdate=!0}function ga(i){const e=i.r*me.x+i.g*me.y+i.b*me.z;return i.clone().set((e+(i.r-e)*xe)*Me,(e+(i.g-e)*xe)*Me,(e+(i.b-e)*xe)*Me)}const wa=.12;function Et(i){const e=i.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function ya(i,e){return i===void 0?0:Math.max(0,Math.min(wa,(e-i)/1e3))}function xa(i){return Xt(i)}function _t(i){i.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function Ma(i,e){const t=yt("attack",i.durationMs),a=Math.min(1,yt("attack",i.followUpAt)/Math.max(1,t)),s={...i,followUp:void 0,followUpAt:void 0,durationMs:i.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:s}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:s}}const ba=new Ht(new E(0,1,0),0),Sa=[ba],Aa=new q("#4ddcff"),Pa=new q("#ff3434"),zt=new q("#fff2d8"),ka=new q("#8a1038"),Je=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let Rt,It;function Ca(i,e,t){const a=Je[Math.max(0,Math.min(Je.length-1,Math.floor(t)))];if(a===Je[0])return;const s=new $;s.name="chest-tier-ornaments",s.scale.setScalar(1/i.scale.x);const o=(l,n=1,c=!1)=>{const d=new ie({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:n<1,opacity:n});return c&&(d.blending=tt),e.push({material:d,opacity:n,transparent:n<1,depthWrite:!c}),d};if(a.gem!==void 0){Rt??(Rt=new Qe(.045));const l=new W(Rt,o(a.gem));l.position.set(0,.27,.2),s.add(l)}let r;if(a.halo){It??(It=new Ne(.4,.012,6,40)),r=new $;const l=new W(It,o(16769658,.7,!0));l.rotation.x=Math.PI/2,r.add(l),r.position.y=.03,s.add(r)}return i.add(s),r}const Yt=Vo,Ta=Math.sin(Yt),Ea=Math.cos(Yt),pe=Go/Oo,_a=new Set;class za{constructor(){A(this,"frameRow",Co);A(this,"frameSin",Ta);A(this,"frameCos",Ea);A(this,"canvas",document.createElement("canvas"));A(this,"renderer");A(this,"scene",new Gt);A(this,"camera",new ho(-.5,.5,.5,-.5,.01,100));A(this,"wallDepthMask",new Do(this.scene));A(this,"eliteEffects",new ma(this.scene));A(this,"cueEffects",new Ys(this.scene));A(this,"shotEffects",new na(this.scene));A(this,"clipToWorld",new X);A(this,"cueDepthRow",new Bt);A(this,"cuesWarmed",!1);A(this,"warmedVariants",new Set);A(this,"activeUids",new Set);A(this,"eliteUids",new Set);A(this,"activeChestUids",new Set);A(this,"actors",new Map);A(this,"chestActors",new Map);A(this,"models",new Map);A(this,"pendingModels",new Map);A(this,"floorKey");A(this,"floorTypes");A(this,"chestModel");A(this,"scavengerModel");A(this,"scavengerIdleClip");A(this,"scavengerLoading");A(this,"hookahModel");A(this,"hookahIdleClip");A(this,"hookahLoading");A(this,"hemisphereLight",new fo(14741503,5593419,2.1));A(this,"keyLight",new ft(16773334,2.7));A(this,"fillLight",new ft(7457262,1.2));A(this,"pointLights",Array.from({length:Wo},()=>new po(16777215,0)));A(this,"borrowedLamp");A(this,"pointPositions",[]);A(this,"disposed",!1);A(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new xo({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=be,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,s]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((s==null?void 0:s.color)??16777215),a.intensity=(s==null?void 0:s.intensity)??0,s&&a.position.set(s.direction.x,s.direction.y,s.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,s)=>{const o=t.points[s];a.intensity=(o==null?void 0:o.intensity)??0,o&&(a.color.set(o.color),a.distance=o.distance,a.decay=o.decay,this.pointPositions[s]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),s=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,s]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const s=new Map(a.map(o=>[o.uid,o.type]));for(const[o,r]of this.actors)s.get(o)!==r.type&&(this.releaseMonster(r),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,r]of this.models)this.floorTypes.has(o)||(this.releaseModel(r.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const s=a;if(s.isMesh){s.geometry.dispose();for(const o of Array.isArray(s.material)?s.material:[s.material])for(const r of Object.values(o))r instanceof pt&&t.add(r)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),_t(a.root),this.scene.remove(a.root);for(const s of a.materials)s.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=Ve(e);if(!a)return Promise.resolve();const s=ko(a).then(r=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=r.scene;l.traverse(n=>{const c=n;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const d=Array.isArray(c.material)?c.material:[c.material];for(const h of d){const u=h.map;u&&this.configureTexture(u)}}),this.models.set(a.gameMonsterId,{root:l,clips:r.animations,animationConfig:r.animationConfig,sizing:r.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,s),s}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Et(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Et(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const s=await new Mo().setMeshoptDecoder(bo).loadAsync(Ft(e)),o=new et().setFromObject(s.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const r=o.getSize(new E),l=Math.min(t/Math.max(r.x,r.z),a/r.y),n=o.getCenter(new E),c=new $;c.scale.setScalar(l);const d=new $;return d.name="prop-contents",d.position.set(-n.x,-o.min.y,-n.z),d.add(s.scene),c.add(d),c.traverse(h=>{const u=h;if(!u.isMesh)return;u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1;const b=u;b.isSkinnedMesh&&!b.boundingSphere&&(b.geometry.boundingSphere||b.geometry.computeBoundingSphere(),b.boundingSphere=b.geometry.boundingSphere.clone());const w=Array.isArray(u.material)?u.material:[u.material];for(const M of w){const f=M.map;f&&this.configureTexture(f)}}),{root:c,clips:s.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0,s="abyssal-altar"){const o=this.chestActors.get(e);if(!o&&(t==="altar"||t==="spikes")){const{root:b,update:w}=t==="altar"?as(s):ns(),M=[],f=new Set;b.traverse(k=>{const S=k.material;!S||f.has(S)||(f.add(S),M.push({material:S,opacity:S.opacity,transparent:S.transparent,depthWrite:S.depthWrite}))});const x={model:t,root:b,materials:M,updateGimmick:w};return this.chestActors.set(e,x),this.scene.add(b),x}const r=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!r)return o;const l=t==="chest"?r.clone(!0):xa(r),n=[];l.traverse(b=>{const w=b;if(!w.isMesh)return;const f=(Array.isArray(w.material)?w.material:[w.material]).map(x=>{const k=x.clone();k.side=we;const S="color"in k?k.color.clone():void 0;return n.push({material:k,opacity:k.opacity,transparent:k.transparent,depthWrite:k.depthWrite,color:S}),k});w.material=Array.isArray(w.material)?f:f[0]});let c;const d=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&d){c=new mt(l);const b=c.clipAction(d);b.setLoop(vt,1/0),b.play(),b.time=Ra(e)*d.duration}const h=t==="chest"?Ca(l,n,a):void 0,u={model:t,root:l,materials:n,mixer:c,spin:h,bob:t!=="chest"&&!c?l.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,u),this.scene.add(l),u}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const s of e){const o=So(s),r=s.type*2+Number(o);if(this.warmedVariants.has(r))continue;const l=this.actors.get(s.uid);if((l==null?void 0:l.type)===s.type&&l.ash===o){this.warmedVariants.add(r);continue}const n=this.ensureActor(s.uid,s.type,o);n&&(t.push(n),this.warmedVariants.add(r))}if(!t.length)return;const a=[];for(const s of this.actors.values())t.includes(s)||!s.root.visible||(s.root.visible=!1,a.push(s.root));for(const s of t){s.root.visible=!0;for(const{material:o}of s.materials)for(const r of Object.values(o))r instanceof pt&&this.renderer.initTexture(r)}this.renderer.compile(this.scene,this.camera);for(const s of t)s.root.visible=!1,s.root.removeFromParent();for(const s of a)s.visible=!0}configureTexture(e){e.magFilter=mo,e.minFilter=vo,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const s=this.actors.get(e);if(s&&s.type===t&&s.ash===a)return s;const o=this.models.get(t),r=Ve(t);if(!o){r&&this.loadMonster(t).catch(()=>{});return}if(!r)return;const l=new $,n=Xt(o.root),c=Te(n,"upper_arm.L"),d=Te(n,"upper_arm.R"),h=Te(n,"forearm.L"),u=Te(n,"forearm.R"),b=[];n.traverse(M=>{const f=M;if(!f.isMesh)return;const k=(Array.isArray(f.material)?f.material:[f.material]).map(_=>{var y,C;const g=_.clone();g.side=we;const v=g,T=v.vertexColors&&!v.map,P=!v.vertexColors&&((y=v.map)==null?void 0:y.userData.mimeType)==="image/jpeg",p=!g.transparent&&g.opacity===1&&!g.alphaTest&&g.blending===ut&&!v.alphaMap&&(T||P);p&&(g.forceSinglePass=!0,g.blending=gt),a&&ua(g);let m="color"in g?v.color.clone():void 0;return a&&m&&!v.map&&(m=ga(m)),b.push({material:g,opacity:g.opacity,transparent:g.transparent,singlePassFade:p,depthWrite:g.depthWrite,color:m,emissive:v.vertexColors?(C=v.emissive)==null?void 0:C.clone():void 0}),g});f.material=Array.isArray(f.material)?k:k[0],f.frustumCulled=!1;const S=f;S.isSkinnedMesh&&!S.boundingSphere&&(S.geometry.boundingSphere||S.geometry.computeBoundingSphere(),S.boundingSphere=S.geometry.boundingSphere.clone())}),l.add(n);const w={type:t,ash:a,root:l,mixer:o.clips.length?new mt(l):void 0,actions:new Map,materials:b,activeClip:"",lastFrameAt:0,summonArms:c&&d?{left:c,right:d,leftBase:c.quaternion.clone(),rightBase:d.quaternion.clone()}:void 0,summonElbows:h&&u?{left:h,right:u,leftBase:h.quaternion.clone(),rightBase:u.quaternion.clone()}:void 0};return s&&this.releaseMonster(s),this.actors.set(e,w),this.scene.add(l),w}actionFor(e,t,a,s,o){var M,f,x,k,S;if(e.activeClip===a&&e.activeAction)return e.activeAction;const r=s==null?void 0:s.attackVariant;if(t==="summon"&&!(o&&((f=(M=this.models.get(e.type))==null?void 0:M.animationConfig.special)!=null&&f[o]))){e.activeClip!==a&&((x=e.mixer)==null||x.stopAllAction(),(k=e.mixer)==null||k.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,n=this.models.get(e.type),c=o?(S=n==null?void 0:n.animationConfig.special)==null?void 0:S[o]:void 0,d=c?Xe((n==null?void 0:n.clips)??[],l,c,!0):void 0;if(c&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,c,a);let u=t==="ability"?(s==null?void 0:s.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(s==null?void 0:s.hitVariant)==="ability"?"hit_ability":t==="attack"&&r==="ability"?"attack_ability":t==="attack"&&r==="far"?"attack_far":t==="attack"&&r==="close"?"attack_close":l,b=(n==null?void 0:n.animationConfig[u])??(n==null?void 0:n.animationConfig[l]);if(!b)return;let w=Xe((n==null?void 0:n.clips)??[],l,b);if(!w&&u!==l&&(u=l,b=n==null?void 0:n.animationConfig[l],b&&(w=Xe((n==null?void 0:n.clips)??[],l,b))),!(!w||!e.mixer||!b))return this.startAction(e,u,w,b,a)}startAction(e,t,a,s,o){if(!e.mixer)return;let r=e.actions.get(t);return r||(r=e.mixer.clipAction(a),e.actions.set(t,r)),e.activeClip!==o&&(r.reset(),r.enabled=!0,r.setLoop(s.loop?vt:uo,s.loop?1/0:1),r.clampWhenFinished=!s.loop,r.timeScale=s.playback_speed??1,To(r,e.activeAction),e.activeAction=r,e.activeClip=o),r}applyMaterialState(e,t,a,s,o,r){var c;const l=t===1&&!a&&!s&&!o&&!r;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const n=r&&r.depth>.001?Sa:null;for(const d of e.materials){const{material:h}=d;(((c=h.clippingPlanes)==null?void 0:c.length)??0)!==((n==null?void 0:n.length)??0)&&(h.clippingPlanes=n,h.needsUpdate=!0),h.opacity=d.opacity*t,h.transparent=d.transparent||t<.999,d.singlePassFade&&(h.blending=h.transparent?ut:gt),h.depthWrite=t>=.999&&d.depthWrite;const{color:u,emissive:b}=h;d.emissive&&(b.copy(d.emissive),o>0&&b.lerp(zt,Math.min(.18,o*o*.18))),d.color&&u&&(u.copy(d.color),a?u.lerp(Aa,.55):s&&u.lerp(Pa,.62),r&&r.tint>0&&u.lerp(ka,Math.min(.8,r.tint*.8)),o>0&&u.lerp(zt,Math.min(.55,o*.5)))}}renderFrame(e,t,a,s,o,r,l,n=[],c,d=[],h=_a,u){var v,T;if(!this.ready)return;const b=t.projection??Ao;this.frameRow=b.rowScale,this.frameSin=Math.sin(b.pitch),this.frameCos=Math.cos(b.pitch),(this.canvas.width!==a||this.canvas.height!==s)&&this.renderer.setSize(a,s,!1);const w=t.width,M=t.height*this.frameRow,f=w/2,x=M/(2*this.frameSin),k=24;this.camera.left=-w/2,this.camera.right=w/2,this.camera.top=M/2,this.camera.bottom=-M/2,this.camera.position.set(f,this.frameSin*k,x+this.frameCos*k),this.camera.lookAt(f,0,x),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-pe/this.frameSin);const{activeUids:S,eliteUids:_,activeChestUids:g}=this;S.clear(),_.clear(),g.clear();for(const P of e){const{monster:p,animation:m}=P,y=this.ensureActor(p.uid,p.type,!!P.ash);if(!y)continue;y.root.parent||this.scene.add(y.root),S.add(p.uid);const C=P.placement??(m?Eo(m,o,r):void 0),R=m!=null&&m.knockback&&(C==null?void 0:C.kind)==="move"?"hit":(C==null?void 0:C.kind)??"idle",F=R==="attack"&&(m!=null&&m.followUp)?Ma(m,(C==null?void 0:C.progress)??0):void 0,ne=R==="idle"?Po(p):F!=null&&F.inFollowUp?m==null?void 0:m.followUp:m==null?void 0:m.clip,ve=R==="idle"?`idle:${ne??""}`:`${R}:${(m==null?void 0:m.attackVariant)??(m==null?void 0:m.hitVariant)??(m==null?void 0:m.abilityClip)??""}:${ne??""}:${(m==null?void 0:m.startedAt)??0}`,se=R==="move"&&m?{x:m.to.x-m.from.x,y:m.to.y-m.from.y}:void 0,le=R==="move"&&!(m!=null&&m.keepFacing)&&se&&(se.x||se.y)?se:(m==null?void 0:m.monster.facing)??p.facing,U=Ve(p.type),B=this.models.get(p.type),Be=p.type===11,ce=Math.atan2(le.x,le.y)+_o(p.type),Z=Be&&B?ps(ce,B.sizing):void 0,it=(Z==null?void 0:Z.lift)??0,ue=(C==null?void 0:C.progress)??o/1e3%1,Pe=Math.max(0,Math.min(1,P.visibilityAlpha*((C==null?void 0:C.alpha)??1))),Ge=p.size??1,rt=zo(p),ke=Ro(p),nt=p.x+((C==null?void 0:C.offsetX)??0)-t.x+Ge/2,Ce=(p.y+((C==null?void 0:C.offsetY)??0)-t.y+Ge/2)*this.frameRow+pe;if(y.root.visible=Pe>0,y.root.position.set(nt+((Z==null?void 0:Z.offsetX)??0)+ke.x*Math.cos(ce)+ke.z*Math.sin(ce),it,Ce/this.frameSin+((Z==null?void 0:Z.offsetZ)??0)-ke.x*Math.sin(ce)+ke.z*Math.cos(ce)),y.root.renderOrder=Ce,y.root.rotation.order=Be?fs:"XYZ",y.root.rotation.set(Be?ds:0,ce,0),p.type===119&&R==="move"){const L=1+.12*Math.sin(2*Math.PI*ue),D=1/Math.sqrt(L);y.root.scale.set(D,L,D)}else y.root.scale.setScalar(1);rt!==1&&y.root.scale.multiplyScalar(rt);const Oe=this.actionFor(y,R,ve,m,ne),V=y.root.children[0];if(V==null||V.rotation.set(0,0,0),R==="summon"&&C&&y.summonArms&&!Oe){const L=Io(C.progress);y.summonArms.left.quaternion.copy(y.summonArms.leftBase).multiply(new O().setFromAxisAngle(new E(0,0,1),L.left)),y.summonArms.right.quaternion.copy(y.summonArms.rightBase).multiply(new O().setFromAxisAngle(new E(0,0,1),L.right)),y.summonElbows&&(y.summonElbows.left.quaternion.copy(y.summonElbows.leftBase).multiply(new O().setFromAxisAngle(new E(0,0,1),-L.elbowBend)),y.summonElbows.right.quaternion.copy(y.summonElbows.rightBase).multiply(new O().setFromAxisAngle(new E(0,0,1),L.elbowBend)))}if(Oe&&y.mixer){const L=y.lastFrameAt?Math.max(0,Math.min(.12,(o-y.lastFrameAt)/1e3)):.05,D=F?F.inFollowUp?F.progress:wt(F.attack,R,F.progress):wt(m,R,ue);Lo(y.mixer,Oe,R,D,L),R==="death"&&B&&(y.root.position.y+=hs(p.type,D)*B.sizing.sourceSize.y*B.sizing.scale*y.root.scale.y)}else{const L=Fo((U==null?void 0:U.rig_archetype)??"humanoid",R,ue,o);y.root.scale.x*=L.scaleX,y.root.scale.y*=L.scaleY,y.root.scale.z*=L.scaleZ,y.root.position.y=it+L.lift;const D=(U==null?void 0:U.model.forward_axis)==="-Z"?-1:1;V==null||V.rotation.set(L.pitch*D,0,L.roll*D)}if(R==="attack"&&(m==null?void 0:m.attackVariant)==="somersault"&&V){const L=Uo(ue);y.root.position.y+=L.lift,V.rotation.x+=L.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(m&&Ho(m)&&V){const L=Bo(ue);y.root.position.y+=L.lift,y.root.scale.y*=L.scaleY,y.root.scale.z*=L.scaleZ,V.rotation.x+=L.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(P.rise){const L=B==null?void 0:B.sizing,D=L?Math.max(.5,L.sourceSize.y*L.scale):1;y.root.position.y-=P.rise.depth*D*1.05,y.root.position.x+=P.rise.shiverX}if(this.applyMaterialState(y,Pe,!!p.frozen,(p.burn??0)>0,(C==null?void 0:C.flash)??0,P.rise),P.elite&&Pe>0){_.add(p.uid);const L=B==null?void 0:B.sizing;this.eliteEffects.update(p.uid,{x:nt,z:Ce/this.frameSin,renderOrder:Ce,height:L?Math.max(.5,L.sourceSize.y*L.scale):1,width:No(p.type).tiles*Ge,alpha:Pe,now:o})}y.lastFrameAt=o}for(const P of n){const p=this.ensureChestActor(P.uid,P.model??"chest",P.quality??0,(v=P.gimmick)==null?void 0:v.theme);if(!p)continue;g.add(P.uid);const m=Math.max(0,Math.min(1,P.visibilityAlpha)),y=P.x-t.x+.5,C=(P.y-t.y+.5)*this.frameRow+pe;p.root.position.set(y,0,C/this.frameSin);const R=P.lookAt?Math.atan2(P.lookAt.x-P.x,P.lookAt.y-P.y):0;p.root.rotation.set(0,R,0),p.mixer?(p.mixer.update(ya(p.lastFrameAt,o)),p.lastFrameAt=o):p.bob&&(p.bobBase??(p.bobBase=p.bob.position.y),p.bob.position.y=p.bobBase+Math.sin(o/900+P.x*1.7)*.012/p.root.scale.y),p.spin&&(p.spin.rotation.y=o/1800),P.gimmick&&((T=p.updateGimmick)==null||T.call(p,P.gimmick,o)),p.root.renderOrder=C,p.root.visible=m>0;for(const F of p.materials)F.material.opacity=F.opacity*m,F.material.transparent=F.transparent||m<.999,F.material.depthWrite=m>.999&&F.depthWrite}this.pointPositions.forEach((P,p)=>{this.pointLights[p].position.set(P.x-t.x,P.y,((P.z-t.y)*this.frameRow+pe)/this.frameSin)}),this.placeCues(d,t,h,u),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,a,s){var c,d;const o=this.pointLights[this.pointLights.length-1];let r=0;if(e.length){this.camera.updateMatrixWorld();const{elements:h}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(h[2],h[6],h[10],h[14])}for(const h of e){const u=h.x-t.x+.5,b=(h.y-t.y+.5)*this.frameRow+pe,w=b/this.frameSin;this.cueEffects.update(h,{x:u,z:w,renderOrder:b,rowDepth:this.frameRow/this.frameSin,depthRow:this.cueDepthRow});const M=$t[h.cue],f=M.intensity*Ds(h.cue,h.progress)*(h.light??1)*(h.reducedMotion?.4:1);f<=r||(r=f,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(M.color),o.intensity=f,o.distance=3.2,o.decay=1.6,o.position.set(u+(((c=h.toward)==null?void 0:c.x)??0)*.45,M.height*h.size,w+(((d=h.toward)==null?void 0:d.y)??0)*.45+.35))}const l=(h,u)=>({x:h-t.x+.5,z:((u-t.y+.5)*this.frameRow+pe)/this.frameSin}),n=this.shotEffects.update((s==null?void 0:s.items)??[],{project:l,renderOrder:1e3,half:s==null?void 0:s.half,splitZ:s?l(0,s.splitRow).z:0});n&&n.intensity>r&&(r=n.intensity,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(16751173),o.intensity=n.intensity,o.distance=3.6,o.decay=1.6,o.position.set(n.x,n.y,n.z)),!r&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:s}=this;this.eliteEffects.prune(a,e);for(const[r,l]of this.actors)t.has(r)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const r=[...this.actors].filter(([l])=>!o.has(l));r.sort((l,n)=>l[1].lastFrameAt-n[1].lastFrameAt);for(let l=0;l<r.length-12;l++){const[n,c]=r[l];this.releaseMonster(c),this.actors.delete(n)}}for(const[r,l]of this.chestActors)l.root.visible=s.has(r)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),_t(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose();for(const s of this.actors.values())this.releaseMonster(s);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const s of this.models.values())this.releaseModel(s.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function Ra(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const Ia=700;function La(i){let e=i;for(;e.parent instanceof Wt&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function Fa(i){const e=i.geometry,t=e.getAttribute("position"),a=e.getAttribute("skinIndex"),s=e.getAttribute("skinWeight"),o=e.getIndex(),r=(o==null?void 0:o.count)??t.count,l=p=>o?o.getX(p):p,n=[],c=new Map,d=Array.from({length:t.count},(p,m)=>{const y=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let C=c.get(y);return C===void 0&&(C=n.length,n.push(C),c.set(y,C)),C}),h=p=>{for(;n[p]!==p;)n[p]=n[n[p]],p=n[p];return p};for(let p=0;p<r;p+=3){const m=h(d[l(p)]);n[h(d[l(p+1)])]=m,n[h(d[l(p+2)])]=m}const u=i.skeleton.bones,b=u.map(p=>u.indexOf(La(p))),w=(p,m)=>{for(let y=p;y<p+3;y++)for(let C=0;C<4;C++){const R=b[a.getComponent(l(y),C)];m.set(R,(m.get(R)??0)+s.getComponent(l(y),C))}},M=p=>[...p].reduce((m,y)=>y[1]>m[1]?y:m)[0],f=new Map;for(let p=0;p<r;p+=3){const m=h(d[l(p)]);let y=f.get(m);y||(y={triangles:[],weights:new Map},f.set(m,y)),y.triangles.push(p),w(p,y.weights)}const x=[];for(const p of f.values()){if(p.triangles.length<=Ia){x.push({boneIndex:M(p.weights),triangles:p.triangles});continue}const m=new Map;for(const y of p.triangles){const C=new Map;w(y,C);const R=M(C);m.set(R,[...m.get(R)??[],y])}for(const[y,C]of m)x.push({boneIndex:y,triangles:C})}const k=[],S=[],_=[],g=new et().setFromBufferAttribute(t),v=new E,T=x.map(({boneIndex:p,triangles:m},y)=>{const C=new Map,R=new et;for(const se of m)for(let le=se;le<se+3;le++){const U=l(le);let B=C.get(U);B===void 0&&(B=k.length,C.set(U,B),k.push(U),S.push(y,0,0,0),R.expandByPoint(v.fromBufferAttribute(t,U))),_.push(B)}const F=R.getSize(new E),ne=R.getCenter(new E),ve=Math.max(F.x,F.y,F.z);return{boneIndex:p,center:ne,axis:new E(+(F.x===ve),+(F.y===ve),+(F.z===ve)).normalize(),halfThickness:Math.min(F.x,F.y,F.z)/2,height:(ne.y-g.min.y)/Math.max(1e-6,g.max.y-g.min.y)}}),P=new oe;for(const[p,m]of Object.entries(e.attributes)){if(p==="skinIndex"||p==="skinWeight")continue;const y=new Float32Array(k.length*m.itemSize);k.forEach((C,R)=>{for(let F=0;F<m.itemSize;F++)y[R*m.itemSize+F]=m.getComponent(C,F)}),P.setAttribute(p,new go(y,m.itemSize))}return P.setAttribute("skinIndex",new wo(S,4)),P.setAttribute("skinWeight",new N(S.map((p,m)=>m%4===0?1:0),4)),P.setIndex(_),P.computeBoundingSphere(),{geometry:P,shards:T}}const Ie=i=>Math.max(0,Math.min(1,i)),Ha=i=>i*i*(3-2*i),Le=(i,e)=>{const t=Math.sin((i+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Lt=new E(0,1,0);function Na(i,e,t,a,s,o,r,l=new X){const n=Ie((t-Le(e,1)*.04)/(.16+i.height*.08)),c=.42+i.height*.32,d=Ha(Ie((t-c)/.22));if(n<=0||d>=1)return l.identity();const h=Le(e,2)*Math.PI*2,u=.1+Le(e,3)*.3,b=new E(r.x+Math.cos(h)*u,o,r.z+Math.sin(h)*u),w=new E(Math.cos(h*3),0,Math.sin(h*3)),M=new O().setFromUnitVectors(s,w),f=1-(1-n)**2,x=new E(De.lerp(a.x,b.x,f),De.lerp(a.y,b.y,n*n),De.lerp(a.z,b.z,f)),k=new O().slerp(M,n);if(n>=1&&d<=0){const S=Le(e,1)*.04+.16+i.height*.08,_=Ie((t-S)/.09),g=Ie((t-c+.1)/.1);x.y+=Math.sin(_*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*g,k.premultiply(new O().setFromAxisAngle(Lt,Math.sin(t*150+e)*.16*g))}if(d>0){const S=Math.sin(d*Math.PI),_=S*.16;x.lerp(a,d),x.x+=Math.cos(h+d*Math.PI*1.5)*_,x.z+=Math.sin(h+d*Math.PI*1.5)*_,x.y+=S*.12,k.slerp(new O,d),k.premultiply(new O().setFromAxisAngle(Lt,S*1.4))}return l.makeRotationFromQuaternion(k).setPosition(x).multiply(new X().makeTranslation(-a.x,-a.y,-a.z))}const Ua=5,Ba=14;class wi extends za{constructor(){super();A(this,"shattered",new Map);A(this,"revivals",new Map);A(this,"litSwords",new Map);A(this,"crumbling",new WeakMap);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const a=t.find(o=>o.type===Ba),s=a&&this.actors.get(a.uid);s==null||s.root.traverse(o=>{o instanceof We&&this.shatter(o)})}renderFrame(t,...a){var o,r;for(const{monster:l,revival:n}of t){const c=(o=this.actors.get(l.uid))==null?void 0:o.root,d=this.revivals.get(l.uid);if(d&&(n===void 0||d.root!==c)&&this.finish(l.uid,d),n===void 0||!c)continue;const h=this.revivals.get(l.uid)??this.begin(l.uid,c);h.progress=n}const s=a[3];for(const{monster:l,swordAura:n}of t)this.lightSword(l.uid,n??0,s);for(const{monster:l,crumble:n}of t){const c=n===void 0||(r=this.actors.get(l.uid))==null?void 0:r.root;c&&(this.crumbling.has(c)||this.crumbling.set(c,Xo(c)),this.crumbling.get(c).value=n)}super.renderFrame(t,...a)}lightSword(t,a,s){var l;const o=(l=this.actors.get(t))==null?void 0:l.root;let r=this.litSwords.get(t);if(r&&r.root!==o&&(r.aura.dispose(),this.litSwords.delete(t),r=void 0),!r){const n=o&&a>0?qo(o):void 0;if(!o||!n)return;r={root:o,aura:n,strength:0,at:s},this.litSwords.set(t,r)}r.strength=a>1?a:r.strength+(a-r.strength)*Math.min(1,(s-r.at)/1e3*Ua),r.at=s,r.aura.update(r.strength,s/1e3)}dispose(){for(const[t,a]of this.revivals)this.finish(t,a);for(const{aura:t}of this.litSwords.values())t.dispose();this.litSwords.clear();for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let a=this.shattered.get(t.geometry);return a||(a=Fa(t),this.shattered.set(t.geometry,a)),a}begin(t,a){const s=[];a.traverse(l=>{l instanceof We&&s.push(l)});const o=s.map(l=>{const n=this.shatter(l),c=new We(n.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=n.geometry.boundingSphere.clone(),c.bind(new yo(n.shards.map(()=>new Wt),n.shards.map(()=>new X)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:n}}),r={root:a,progress:0,parts:o};return this.revivals.set(t,r),r}finish(t,a){for(const{body:s,loose:o}of a.parts)s.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:a,parts:s}){const o=t.getWorldPosition(new E),r=new X,l=new X,n=new X,c=new E,d=new E;for(const{body:h,loose:u,model:b}of s)b.shards.forEach((w,M)=>{r.multiplyMatrices(h.skeleton.bones[w.boneIndex].matrixWorld,h.skeleton.boneInverses[w.boneIndex]),l.multiplyMatrices(r,h.bindMatrix),c.copy(w.center).applyMatrix4(l),d.copy(w.axis).transformDirection(l);const f=o.y+w.halfThickness*l.getMaxScaleOnAxis();Na(w,M,a,c,d,f,o,n),u.skeleton.bones[M].matrixWorld.multiplyMatrices(n,r)})}}export{wi as MapMonsterRenderer};

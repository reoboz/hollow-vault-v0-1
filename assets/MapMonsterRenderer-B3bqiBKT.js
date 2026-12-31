var Jt=Object.defineProperty;var Qt=(r,e,t)=>e in r?Jt(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var A=(r,e,t)=>Qt(r,typeof e!="symbol"?e+"":e,t);import{m as ae}from"./BufferGeometryUtils-BJSiV9bA.js";import{p as Ft,m as Ve}from"./assets-Bbu_japY.js";import{n as $,r as ie,k as Y,A as tt,a7 as ee,ar as Ht,i as W,ah as Ne,ai as te,b5 as eo,S as be,a as oe,F as N,ap as to,a9 as Nt,a1 as ot,j as oo,o as K,V as _,C as Ut,R as so,t as Fe,b6 as Bt,K as Gt,y as st,b0 as lt,b7 as ao,b8 as io,b1 as ro,z as we,X as no,aT as lo,H as he,b9 as Ot,a4 as Vt,ac as Dt,x as He,B as at,a8 as re,a2 as X,ag as O,I as G,a6 as Qe,ba as co,v as ct,f as ht,g as dt,Q as ho,al as fo,aj as ft,E as po,e as pt,m as et,d as mt,aP as vt,L as mo,q as vo,bb as ut,$ as gt,aQ as uo,b as go,bc as wo,M as De,bd as Wt,aZ as We,a_ as yo}from"./three.core-msULVAPL.js";import{W as xo}from"./three.module-CBYrVZIF.js";import{c as Xt,G as Mo}from"./GLTFLoader-B4XoyYt2.js";import{MeshoptDecoder as bo}from"./meshopt_decoder.module-BvwdjiD3.js";import{aK as So,aL as Ao,aM as Po,aN as ko}from"./index-B7Fn7gUl.js";import{l as Co}from"./modelLoader-gLmY30TI.js";import{M as To,a9 as Te,a6 as Xe,aa as Eo,a2 as _o,ab as zo,a1 as Ro,ac as Io,ad as Lo,ae as wt,af as Fo,ag as Ho,_ as No,$ as Uo,ah as Bo,ai as Go,b as Oo,c as Vo,m as yt}from"./animationPlayback-lgRL6R-L.js";import{M as Do}from"./modelSizing-BBr0A_X5.js";import{T as Wo}from"./TerrainDepthMask-D0jnlYEX.js";import{M as Xo}from"./DungeonTerrainRenderer-hM5V9lm3.js";import{a as Ko,c as Zo}from"./crumble-C4uIfANA.js";import"./index-MIUyZy80.js";import"./presentation-iUbXZxMl.js";import"./items-BdzDw_8y.js";import"./dungeonStones-CCt89z8F.js";import"./pickupPolicy-D-cQbo3g.js";import"./approachLessons-BvmobpK4.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-CWzHG8hi.js";import"./chronoStriker-8hgGlkaH.js";import"./stone-7Jz8BYbl.js";import"./index-DOHZ5LCm.js";import"./monsterLootV2-7NCGoW4Q.js";import"./chestPool-B-ZlQfqC.js";import"./audio-DPmHdULW.js";import"./shopCatalog-DUVLSfHW.js";import"./bossMovie-DgizGr1Z.js";import"./assetCache-BxXh8JjS.js";import"./actorGrass-1WUA_KMG.js";const Q=Math.PI*2,H=r=>{const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ye(r,e,t=be,s){const i=document.createElement("canvas");i.width=i.height=r;const o=i.getContext("2d");e(o,r);const a=new Ut(i);return a.colorSpace=t,a.wrapS=a.wrapT=so,a.anisotropy=4,s==null||s.then(l=>{l&&(o.clearRect(0,0,r,r),e(o,r,l),a.needsUpdate=!0)}),a}function qo(r){return r==="forgotten-royal-tomb"?"royal-tomb-enhanced":`${r==="forgotten-arcane-library"?"star-eater-observatory":r}-enhanced`}function Kt(r,e,t){r.fillStyle="#5b5566",r.fillRect(0,0,e,e),t&&r.drawImage(t,t.width/2,0,t.width/2,t.height/2,0,0,e,e)}function Zt(r,e){const t=e/2,s=(i,o)=>[t+Math.sin(i)*o*e,t-Math.cos(i)*o*e];r.beginPath();for(const i of[.335,.25,.075])r.moveTo(t+i*e,t),r.arc(t,t,i*e,0,Q);for(let i=0;i<=7;i++){const o=s(i*3*Q/7,.25);i?r.lineTo(...o):r.moveTo(...o)}for(let i=0;i<14;i++){const o=(i+.5)*Q/14,a=.035+H(i)*.02;r.moveTo(...s(o,.268)),r.lineTo(...s(o,.318)),r.moveTo(...s(o-a,.3-H(i+20)*.02)),r.lineTo(...s(o+a,.285+H(i+40)*.02)),i%3===0&&(r.moveTo(...s(o+a,.318)),r.lineTo(...s(o,.3)))}}const jo=(r,e,t)=>{Kt(r,e,t);const s=e/2;for(let o=0;o<34;o++){const a=H(o+100)*Q,l=Math.pow(H(o+140),1.5)*.27*e,n=(.025+H(o+180)*.07)*e,c=s+Math.cos(a)*l,h=s+Math.sin(a)*l,d=r.createRadialGradient(c,h,0,c,h,n);d.addColorStop(0,"rgba(52,10,12,.42)"),d.addColorStop(.7,"rgba(44,9,12,.24)"),d.addColorStop(1,"rgba(40,8,12,0)"),r.fillStyle=d,r.fillRect(c-n,h-n,n*2,n*2)}const i=r.createRadialGradient(s,s,e*.2,s,s,e*.5);i.addColorStop(0,"rgba(14,11,16,0)"),i.addColorStop(1,"rgba(14,11,16,.5)"),r.fillStyle=i,r.fillRect(0,0,e,e),r.lineJoin=r.lineCap="round";for(const[o,a,l]of[[1.6,.013,"rgba(255,244,232,.26)"],[-.8,.015,"rgba(12,9,14,.55)"],[0,.009,"rgba(8,5,9,.92)"]])r.save(),r.translate(o*e/512,o*e/512),r.strokeStyle=l,r.lineWidth=a*e,Zt(r,e),r.stroke(),r.restore()},$o=(r,e)=>{r.fillStyle="#000",r.fillRect(0,0,e,e),r.lineJoin=r.lineCap="round";for(const[t,s,i]of[[.006,.03,"rgba(255,255,255,.4)"],[.0045,.006,"rgba(255,255,255,.9)"]])r.save(),r.shadowColor="#fff",r.shadowBlur=s*e,r.strokeStyle=i,r.lineWidth=t*e,Zt(r,e),r.stroke(),r.restore();for(let t=0;t<26;t++){const s=H(t+300)*e,i=H(t+340)*e,o=(.04+H(t+380)*.08)*e,a=r.createRadialGradient(s,i,0,s,i,o);a.addColorStop(0,"rgba(0,0,0,.75)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(s-o,i-o,o*2,o*2)}},Yo=(r,e)=>{const t=r.createLinearGradient(0,0,0,e);t.addColorStop(0,"#ded9d2"),t.addColorStop(.3,"#aaa39b"),t.addColorStop(1,"#77695e"),r.fillStyle=t,r.fillRect(0,0,e,e);for(let i=0;i<260;i++){const o=H(i)*e,a=Math.pow(H(i+500),.7)*e,l=(.006+H(i+900)*.03)*e,n=(.02+H(i+1300)*.16)*e;r.fillStyle=[`rgba(158,84,40,${.1+H(i+7)*.26})`,`rgba(112,58,34,${.14+H(i+7)*.28})`,`rgba(20,16,16,${.1+H(i+7)*.25})`,`rgba(236,228,216,${H(i+7)*.3})`][i%4],r.beginPath(),r.ellipse(o,a,l,n,0,0,Q),r.fill()}const s=r.createLinearGradient(0,0,0,e*.55);s.addColorStop(0,"rgba(96,18,16,.42)"),s.addColorStop(.5,"rgba(84,16,15,.26)"),s.addColorStop(1,"rgba(50,10,12,0)"),r.fillStyle=s,r.fillRect(0,0,e,e*.55)},Jo=(r,e)=>{const t=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=t,r.fillRect(0,0,e,e)},xt=new Map;let Qo;const qt=()=>Qo??(Qo={glow:ye(512,$o),iron:ye(256,Yo),spot:ye(64,Jo)});function es(r){let e=xt.get(r);if(!e){const t=new eo().loadAsync(Ft(`/models/dungeon/${qo(r)}/solid/atlas.webp`)).catch(()=>{});e={side:ye(512,Kt,be,t),top:ye(512,jo,be,t)},xt.set(r,e)}return e}function Mt(r,e,t,s,i){const a=t-e,l=[[1.03,0],[1.02,.3],[1,.72],[.955,1]],n=[],c=[],h=[],d=[],w=v=>{const f=Q/8,x=(v%f+f)%f-f/2;return Math.cos(f/2)/Math.cos(x)};l.forEach(([v,f],x)=>{for(let k=0;k<=48;k++){const S=k%48,E=S/48*Q,g=x>=2&&H(s+S*3.7)>.74?.03+H(s+S)*.035:0,u=r*w(E)*v*(1+(H(s+S*5.1+x)-.5)*.018-g*(x===3?1:.45)),T=e+a*f-(x===3?g*a*2.4:0);n.push(Math.sin(E)*u,T,Math.cos(E)*u),c.push(k/48*3,T*1.4+s*.13);const P=.42+f*.58;h.push(P,P,P)}});for(let v=0;v<l.length-1;v++)for(let f=0;f<48;f++){const x=v*49+f,k=x+48+1;d.push(x,x+1,k,k,x+1,k+1)}if(!i){const v=(l.length-1)*49,f=n.length/3;for(let x=0;x<48;x++){const k=n[(v+x)*3],S=n[(v+x)*3+2];n.push(k,n[(v+x)*3+1],S),c.push(k+.5,S+.5),h.push(1,1,1)}n.push(0,t,0),c.push(.5,.5),h.push(.35,.35,.35);for(let x=0;x<48;x++)d.push(f+x,f+(x+1)%48,f+48)}const b=new oe;b.setAttribute("position",new N(n,3)),b.setAttribute("uv",new N(c,2)),b.setAttribute("color",new N(h,3)),b.setIndex(d);const y=b.toNonIndexed();return y.computeVertexNormals(),y}function jt(r,e,t=0,s=0){return new to(r,32).rotateX(-Math.PI/2).translate(t,e,s)}function ts(r,e,t,s,i){const o=.028+H(i)*.009,a=new Nt([[o*2.1,0],[o*1.75,.008],[o*1.12,.02],[o*1.02,s*.5],[o,s*.9],[o*.86,s],[o*.5,s-.008],[0,s-.01]].map(([n,c])=>new ot(n,c)),14),l=[0,1,2,3].map(n=>{const c=H(i+n*3)*Q,h=s*(.25+H(i+n*7)*.5);return new oo(.0075+H(i+n)*.004,h,3,6).translate(Math.sin(c)*o,s-h/2-.012,Math.cos(c)*o)});return ae([a,...l].map(n=>n.toNonIndexed())).translate(r,t,e)}function os(){const r=[[0,0],[.011,.008],[.0155,.022],[.012,.042],[.0055,.062],[0,.08]],e=new Nt(r.map(([o,a])=>new ot(o,a)),10),t=e.getAttribute("position"),s=[],i=new K;for(let o=0;o<t.count;o++){const a=t.getY(o)/.08;i.set(16773311).lerp(new K(16742946),Math.pow(a,1.3)),s.push(i.r,i.g,i.b)}return e.setAttribute("color",new N(s,3))}const ss=[5055592,6956152,9183044,11015183],bt=0,as=4022642,St=10721940,Ee=.07,_e=.13,At=[[-.31,-.29,.19],[-.36,-.21,.11],[.32,-.3,.15],[-.33,.28,.13],[.33,.27,.2],[.26,.34,.1]];function is(r){const e=new $,t=es(r),{glow:s,spot:i}=qt(),o=new ie({color:St,map:t.side,bumpMap:t.side,bumpScale:1.4,vertexColors:!0,roughness:.95}),a=new ie({color:St,map:t.top,bumpMap:t.top,bumpScale:2,roughness:.88,emissive:bt,emissiveMap:s}),l=new ie({color:4863283,roughness:.5}),n=new Y({vertexColors:!0}),c=new Y({map:i,color:0,transparent:!0,opacity:.6,depthWrite:!1}),h=new Y({map:i,color:16747066,transparent:!0,opacity:.2,depthWrite:!1,blending:tt}),d=(y,v)=>{const f=new W(y,v);return e.add(f),f};d(new ee(1.24,1.24).rotateX(-Math.PI/2).translate(0,.003,.03),c),d(ae([Mt(.5,0,Ee,11,!1),Mt(.415,Ee-.004,_e,47,!0)]),o),d(jt(.388,_e-.002),a),d(ae(At.map(([y,v,f],x)=>ts(y,v,Math.hypot(y,v)>.4?Ee-.004:_e-.004,f,x*11+3))),l);const w=os(),b=At.map(([y,v,f])=>{const x=(Math.hypot(y,v)>.4?Ee:_e)+f-.016,k=d(w,n);k.position.set(y,x,v);const S=d(new ee(.3,.3),h);return S.position.set(y,x+.03,v),S.rotation.x=-.7,{mesh:k,light:S}});return{root:e,update({altar:y},v){if(!y)return;const f=y.active&&!y.sealed;a.emissive.setHex(y.sealed?as:y.active?ss[Math.max(0,Math.min(3,y.level))]:bt),a.emissiveIntensity=f?1.15+y.level*.3+Math.sin(v/420)*.25:.6,b.forEach(({mesh:x,light:k},S)=>{x.visible=k.visible=f;const E=Math.sin(v/83+S*2.1)*.1+Math.sin(v/37+S*5.3)*.06;x.scale.set(1-E*.4,1+E,1-E*.4),x.rotation.z=Math.sin(v/310+S*1.7)*.09,k.scale.setScalar(1+E*.6)})}}}const Pt=.5,rs=.27,ze=[-1,0,1].flatMap(r=>(r?[-1,0,1]:[-1.45,-.5,.5,1.45]).map(e=>({x:e*(r?.28:.25),z:r*rs}))),ns=new Ht(new _(0,1,0),0);function ls(){const r=new $,{iron:e,spot:t}=qt(),s=new ie({map:e,bumpMap:e,bumpScale:1.6,roughness:.5,metalness:.1,clippingPlanes:[ns]}),i=new ie({map:e,color:11576216,roughness:.85}),o=new Y({color:394503}),a=new Y({map:t,color:0,transparent:!0,opacity:.75,depthWrite:!1});r.add(new W(ae(ze.map(({x:n,z:c})=>new ee(.25,.25).rotateX(-Math.PI/2).translate(n,.002,c))),a)),r.add(new W(ae(ze.map(({x:n,z:c})=>jt(.07,.005,n,c))),o)),r.add(new W(ae(ze.map(({x:n,z:c},h)=>new Ne(.072,.013,5,12).rotateX(-Math.PI/2).rotateY(h).translate(n,.006,c))),i));const l=new W(ae(ze.map(({x:n,z:c},h)=>{const d=Pt*(.84+H(h+60)*.16);return new te(.064,d,4,1).toNonIndexed().rotateY(.4+H(h+80)*1.2).translate(0,d/2,0).rotateX((H(h+20)-.5)*.14).rotateZ((H(h+40)-.5)*.14).translate(n,0,c)})),s);return l.geometry.computeVertexNormals(),r.add(l),{root:r,update({spikes:n}){n&&(l.position.set(n.shiver*.008,(n.rise-1)*Pt,0),l.visible=n.rise>0)}}}const cs={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],12:[0,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07],13:[0,-.11,-.1,-.11,-.11,-.11,-.11,-.11,-.11,-.11,-.11],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],20:[0,-.09,-.09,-.1,-.1,-.1,-.1,-.1,-.09,-.09,-.09],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],35:[0,-.11,-.12,-.11,-.11,-.11,-.1,-.1,-.1,-.1,-.1],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],44:[0,0,-.01,-.03,-.04,-.06,-.08,-.09,-.11,-.12,-.12],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],71:[0,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13],75:[0,0,0,0,0,0,-.05,-.07,-.08,-.09,-.09],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],95:[0,-.07,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],100:[0,0,0,0,-.01,-.04,-.09,-.11,-.12,-.13,-.14],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,-.01,-.1,-.12,-.13,-.13],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,-.02,-.04,-.05,-.07,-.08,-.09,-.1,-.1],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],191:[0,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},hs=cs;function ds(r,e){const t=hs[r];if(!t)return 0;const s=Math.max(0,Math.min(1,e))*(t.length-1),i=Math.min(t.length-2,Math.floor(s));return t[i]+(t[i+1]-t[i])*(s-i)}const fs=Math.PI*1.5,ps="YXZ";function ms(r,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(r),offsetZ:t*Math.cos(r)}}const I=`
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
`;function vs(r,e){const t=r.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+r.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+r.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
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
`,us=I+`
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
`,gs=I+`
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
`,ws=I+`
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
`,ys=I+`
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
`,xs=I+`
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
`,Ms=I+Se+`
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
`,bs=I+`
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
`,Ke=I+Se+`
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
`,Ss=I+`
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
`,As=I+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,Ps=I+`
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
`,ks=I+`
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
`,Cs=I+`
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
`,Ts=I+`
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
`,Es=I+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,_s=I+`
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
`,zs=I+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,Rs=I+`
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
`,Is=I+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,Ls=I+Se+`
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
`,Fs=I+`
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
`,Hs=I+Se+`
  varying vec2 vBand;
  void main() {
    vBand = position.xy;
    vec3 at = crown(position.x, .36 + .04 * sin(position.x * 3. - orbit() * .6)) * vec3(reel(), 1., reel());
    at += vec3(cos(position.x) * .5, .85, sin(position.x) * .5) * position.y * .13;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
  }
`,Ns=I+Se+`
  varying vec2 vBand;
  void main() {
    float a = vBand.x - orbit() * .8;
    float torn = fbm(vec3(cos(a) * 2.6, sin(a) * 2.6, vBand.y * 1.6 + uClock * .35 * (1. - uCalm)));
    float strand = pow(1. - abs(2. * torn - 1.), 4.), rim = pow(1. - abs(vBand.y), 1.4);
    gl_FragColor = vec4(mix(vec3(.5, .22, .03), vec3(1., .8, .42), strand), strand * rim * smoothstep(.2, .55, noise(vec3(cos(a) * 1.4, sin(a) * 1.4, 5.))) * .8 * reel() * (1. - freed()));
  }
`,Us=I+`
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
`,Bs=I+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Gs=I+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,Os=I+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,Vs=I+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,Ds=I+`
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
`,$t={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},stun:{color:16756816,intensity:2.5,height:1.1},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Ws(r,e){const t=Math.max(0,Math.min(1,e));return r==="parry"||r==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const q=-3;function Ae(r){let e=r>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Xs(){const r=Ae(71),e=[],t=[],s=[],i=[],o=[],a=(n,c,h,d,w,b)=>{const y=new re(d*.72,d,h*.74,6,3).translate(0,h*.37,0),v=new te(d*.72,h*.26,6,1).translate(0,h*.87,0),f=Math.atan2(c,n),x=r(),k=new X().makeRotationAxis(new _(Math.sin(f),0,-Math.cos(f)),w).multiply(new X().makeRotationY(r()*Math.PI));for(const S of[y,v]){const E=S.toNonIndexed().applyMatrix4(k),g=E.getAttribute("position");E.computeVertexNormals();const u=E.getAttribute("normal");for(let T=0;T<g.count;T+=3){const P=[0,0,0];for(let m=T;m<T+3;m++)P[0]+=g.getX(m)/3,P[1]+=g.getY(m)/3,P[2]+=g.getZ(m)/3;const p=r();for(let m=T;m<T+3;m++)e.push(g.getX(m),g.getY(m),g.getZ(m)),t.push(u.getX(m),u.getY(m),u.getZ(m)),s.push(n,0,c),i.push(P[0],P[1],P[2]),o.push(b,x,p)}E.dispose(),S.dispose()}};for(let n=0;n<9;n++){const c=n/9*Math.PI*2+r()*.35,h=Math.sin(c)>.35;a(Math.cos(c)*.36,Math.sin(c)*.34,(h?.34:.8)+r()*.22,.075+r()*.05,.12+r()*.2,r()*.07)}for(let n=0;n<12;n++){const c=r()*Math.PI*2,h=.44+r()*.14;a(Math.cos(c)*h,Math.sin(c)*h,.12+r()*.17,.03+r()*.03,.35+r()*.4,.05+r()*.1)}const l=new oe;return l.setAttribute("position",new N(e,3)),l.setAttribute("normal",new N(t,3)),l.setAttribute("aBase",new N(s,3)),l.setAttribute("aCentre",new N(i,3)),l.setAttribute("aInfo",new N(o,3)),l}function Ks(){const r=Ae(97),e=[],t=[],s=[],i=[],o=.19;for(const[l,n]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new at(o,o,o*.8,2,2,2),h=c.toNonIndexed().translate(l*o,n*o,0),d=h.getAttribute("position"),w=h.getAttribute("normal");for(let b=0;b<d.count;b+=3){const y=[0,0,0],v=[r(),r(),r()];for(let f=b;f<b+3;f++)y[0]+=d.getX(f)/3,y[1]+=d.getY(f)/3,y[2]+=d.getZ(f)/3;for(let f=b;f<b+3;f++)e.push(d.getX(f),d.getY(f),d.getZ(f)),t.push(w.getX(f),w.getY(f),w.getZ(f)),s.push(...y),i.push(...v)}h.dispose(),c.dispose()}const a=new oe;return a.setAttribute("position",new N(e,3)),a.setAttribute("normal",new N(t,3)),a.setAttribute("aCentre",new N(s,3)),a.setAttribute("aInfo",new N(i,3)),a}function Zs(){const r=Ae(113),e=[],t=[],s=[],i=[],o=[],a=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,n=[0,.42,.84,1],c=a.length,h=n.map((f,x)=>a.map(()=>x===1?[(r()-.5)*.11,(r()-.5)*.11]:[0,0])),d=(f,x)=>{const[k,S]=a[x%c],[E,g]=h[f][x%c],u=n[f];return new _(k*u+E,S*u+g,.11*(1-u*u))},w=(f,x,k,S)=>{const E=f.map(u=>new _(u.x,u.y,u.z-l)),g=(u,T,P,p)=>{const m=new _().subVectors(T,u).cross(new _().subVectors(P,u)).normalize();[u,T,P].forEach((M,C)=>{e.push(M.x,M.y,M.z),t.push(m.x,m.y,m.z),s.push(S.x,S.y,S.z),i.push(...k),o.push(p[C])})};for(let u=1;u<f.length-1;u++)g(f[0],f[u],f[u+1],[x[0],x[u],x[u+1]]),g(E[0],E[u+1],E[u],[x[0],x[u+1],x[u]]);for(let u=0;u<f.length;u++){const T=(u+1)%f.length;g(f[u],E[u],E[T],[x[u],x[u],x[T]]),g(f[u],E[T],f[T],[x[u],x[T],x[T]])}};for(let f=0;f<c;f+=2)w([d(0,0),d(1,f+2),d(1,f+1),d(1,f)],[0,n[1],n[1],n[1]],[r(),r(),r()],d(1,f+1).multiplyScalar(.6));let b=[],y=new _;for(let f=1;f<=c;f++)f%2&&(b=[r(),r(),r()],y=d(2,f+1).lerp(d(1,f+1),.4)),w([d(1,f),d(1,f+1),d(2,f+1),d(2,f)],[n[1],n[1],n[2],n[2]],b,y),w([d(2,f),d(2,f+1),d(3,f+1),d(3,f)],[n[2],n[2],1,1],b,y);const v=new oe;return v.setAttribute("position",new N(e,3)),v.setAttribute("normal",new N(t,3)),v.setAttribute("aCentre",new N(s,3)),v.setAttribute("aInfo",new N(i,3)),v.setAttribute("aRim",new N(o,1)),v}function qs(){const r=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new Ot(new Vt(r.map(([t,s])=>new ot(t,s))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function js(){const r=Ae(67),e=[],t=.034,s=Array.from({length:10},(o,a)=>{const l=a*Math.PI/5+Math.PI/2,n=a%2?.042:.105*(.86+r()*.14);return[Math.cos(l)*n,Math.sin(l)*n,0]});for(let o=0;o<10;o++){const a=s[o],l=s[(o+1)%10];e.push(0,0,t,...a,...l,0,0,-t,...l,...a)}const i=new oe;return i.setAttribute("position",new N(e,3)),i.computeVertexNormals(),i}function $s(){return new ee(Math.PI*2,2,72,1).translate(Math.PI,0,0)}function J(r,e,t){const s=new Dt,i=Ae(t);s.index=r.index;for(const o of["position","normal","uv"])r.getAttribute(o)&&s.setAttribute(o,r.getAttribute(o));return s.setAttribute("aSeed",new He(Float32Array.from({length:e*4},i),4)),s.setAttribute("aIndex",new He(Float32Array.from({length:e},(o,a)=>a/e),1)),s.instanceCount=e,s}function Ys(){const e=[],t=[],s=[];for(let o=0;o<=48;o++){const a=o/48,l=(a-.5)*Math.PI*1.15,n=Math.sin(a*Math.PI),c=.94,h=c-.03-.3*Math.pow(n,.8);for(const[d,w]of[[h,0],[c,1]])e.push(Math.sin(l)*d,0,Math.cos(l)*d),t.push(a,w);if(o<48){const d=o*2;s.push(d,d+1,d+2,d+1,d+3,d+2)}}const i=new oe;return i.setAttribute("position",new N(e,3)),i.setAttribute("uv",new N(t,2)),i.setIndex(s),i}class Js{constructor(e){A(this,"active",new Map);A(this,"idle",[]);A(this,"shown",new Set);A(this,"shapes",[]);A(this,"geometry");this.scene=e;const t=new ee(1,1),s=new Fe(1,3),i=new Ne(.052,.019,8,18);i.scale(1.45,1,1);const o=new te(.042,.46,6),a=qs(),l=js();this.shapes.push(t,s,i,o,a,l),this.geometry={ice:Xs(),ground:new ee(2,2).rotateX(-Math.PI/2),quad:t,smoke:J(t,16,5),sparks:J(t,90,11),snow:J(t,46,23),bubbles:J(s,22,31),chain:J(i,44,41),slash:Ys(),cross:Ks(),shield:Zs(),spikes:J(o,9,53),letters:J(a,3,61),stars:J(l,5,73),wisp:$s()}}build(e){const t={uT:{value:0},uToward:{value:new _(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new Bt}},s=new $,i=[],o=(c,h,d,w,{own:b={},glow:y=!1,side:v=we,depthWrite:f=!1,defines:x={}}={})=>{const k=new st({...w===q?{vertexShader:h,fragmentShader:d}:vs(h,d),uniforms:{...t,...b},defines:x,transparent:!0,depthWrite:f,side:v,...y?{blending:ro,blendSrc:io,blendDst:lt,blendSrcAlpha:ao,blendDstAlpha:lt}:{}}),S=new W(c,k);return S.frustumCulled=!1,S.userData.order=w,s.add(S),i.push(k),S},a=c=>({value:new K().setHex(c,no)}),l=(c,h,d,w,b)=>o(this.geometry.smoke,Ms,bs,b,{own:{uDark:a(c),uLight:a(h),uStrength:{value:w}},defines:{SMOKE_SHAPE:String(d)}}),n=(c,h,d,w)=>o(this.geometry.sparks,Ke,Ze,w,{own:{uHot:a(c),uCool:a(h)},glow:!0,defines:{SPARK_SHAPE:String(d)}});return e==="freeze"?(o(this.geometry.ground,de,us,q),o(this.geometry.ice,kt,Ct,1,{side:lo}),o(this.geometry.ice,kt,Ct,2,{side:he}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,Ke,Ze,4,{own:{uHot:a(16777215),uCool:a(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,de,gs,q),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,Ss,As,3,{side:he})):e==="silence"?(o(this.geometry.ground,de,ws,q,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,Us,Bs,2,{side:he,depthWrite:!0}),n(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,de,Es,q,{glow:!0}),o(this.geometry.shield,Cs,Ts,2,{side:we,depthWrite:!0}),n(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,de,ys,q,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,Ps,ks,2,{side:he,depthWrite:!0}),o(this.geometry.spikes,_s,zs,3,{side:he,depthWrite:!0}),n(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,de,xs,q),l(1711174,8357592,5,.34,1),o(this.geometry.snow,Ke,Ze,2,{own:{uHot:a(16777215),uCool:a(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,Rs,Is,3,{side:he,depthWrite:!0})):e==="stun"?(l(394245,5917760,6,.6,1),o(this.geometry.stars,Ls,Fs,2,{side:we,depthWrite:!0}),o(this.geometry.wisp,Hs,Ns,3,{glow:!0}),n(16770736,12087324,7,4)):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Gs,Os,2,{own:{uHot:a(16774106),uCool:a(16751164)},glow:!0}),n(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,Vs,Ds,2,{glow:!0}),n(16769712,16728594,1,3)),{cue:e,group:s,uniforms:t,materials:i}}update(e,t){var l,n,c,h;let s=this.active.get(e.key);if(!s){const d=this.idle.findIndex(w=>w.cue===e.cue);s=d>=0?this.idle.splice(d,1)[0]:this.build(e.cue),this.active.set(e.key,s)}this.shown.add(e.key);const{group:i,uniforms:o}=s;i.parent||this.scene.add(i),i.position.set(t.x,0,t.z),i.scale.setScalar(e.size);for(const d of i.children){const w=d.userData.order;d.renderOrder=t.renderOrder+w*.001,d.visible=w!==q||e.half!=="front",w===q&&d.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((n=e.ground)==null?void 0:n.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const a=o.uToward.value;a.set(((c=e.toward)==null?void 0:c.x)??0,0,(((h=e.toward)==null?void 0:h.y)??1)*t.rowDepth),a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize()}prune(e){for(const[t,s]of this.active)if(!this.shown.has(t)&&(s.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(s);else for(const i of s.materials)i.dispose();this.shown.clear()}warm(e,t){const s=Object.keys($t).map(o=>this.build(o)),i=new Gt;for(const{group:o}of s)i.add(o);e.compile(i,t);for(const o of s)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Re={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620},volley:{muzzleReach:.45,muzzleHeight:.45,hitHeight:.56,impactMs:260},arrow:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.58,impactMs:240},harpoon:{muzzleReach:.4,muzzleHeight:.5,hitHeight:.56,impactMs:260},shard:{muzzleReach:.3,muzzleHeight:.6,hitHeight:.58,impactMs:320},orb:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.6,impactMs:340},star:{muzzleReach:.35,muzzleHeight:.5,hitHeight:.6,impactMs:340},fireball:{muzzleReach:.45,muzzleHeight:.6,hitHeight:.6,impactMs:360},flame:{muzzleReach:.45,muzzleHeight:.35,hitHeight:.5,impactMs:380}},j=r=>Math.max(0,Math.min(1,r)),z=(r,e)=>{const t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},qe=220,ge=96,fe=8,Qs=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,ea=`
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
}`;function Ue(r){const e=[],t=[],s=[],i=new K;for(const[a,l]of r){const n=a.index?a.toNonIndexed():a;n.computeVertexNormals(),e.push(...n.attributes.position.array),t.push(...n.attributes.normal.array),i.setHex(l);for(let c=0;c<n.attributes.position.count;c++)s.push(i.r,i.g,i.b);n.dispose(),a.dispose()}const o=new oe;return o.setAttribute("position",new N(e,3)),o.setAttribute("normal",new N(t,3)),o.setAttribute("color",new N(s,3)),o}function ta(){const r=[[new re(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new te(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new re(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new re(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new at(.006,.058,.12).translate(0,.042,-.375);r.push([t.rotateZ(e*Math.PI*2/3),11680298])}return Ue(r).scale(1.25,1.25,1.15)}function oa(){const r=[[new re(.015,.015,.42,6).rotateX(Math.PI/2).translate(0,0,-.28),16050904],[new te(.036,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),16777215]];for(let e=0;e<3;e++)r.push([new at(.006,.034,.11).translate(0,.03,-.43).rotateZ(e*Math.PI*2/3),16777215]);return Ue(r).scale(1.2,1.2,1.1)}function sa(){const r=[[new re(.018,.024,.5,7).rotateX(Math.PI/2).translate(0,0,-.34),15764074],[new te(.04,.15,5).rotateX(Math.PI/2).translate(0,0,-.075),14677247]];for(const e of[-1,1])r.push([new te(.018,.13,4).rotateX(-Math.PI/2).rotateY(e*.5).translate(e*.045,0,-.17),14677247]);return Ue(r).scale(1.2,1.2,1.1)}function aa(){const r=new Vt;for(let e=0;e<10;e++){const t=e*Math.PI/5+Math.PI/2,s=e%2?.055:.13;r[e?"lineTo":"moveTo"](Math.cos(t)*s,Math.sin(t)*s)}return new Ot(r,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02)}function ia(){return Ue([[new Fe(.1,3),4868429],[new Ne(.099,.007,6,28),1512986],[new re(.02,.02,.012,10).translate(0,.099,0),1512986]])}const ra=new K(16777215);function na(){return new st({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:"varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vNormal2 = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-p.xyz); vTint = instanceColor; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { float facing = max(0.0, dot(normalize(vNormal2), normalize(vView))); float level = max(vTint.r, max(vTint.g, vTint.b)); float cover = pow(facing, 2.4) * sqrt(level); gl_FragColor = vec4(vTint / max(level, 0.001), 1.0);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * 0.75);
}`})}class la{constructor(e){A(this,"balls");A(this,"quarrels");A(this,"wakes");A(this,"arrows");A(this,"harpoons");A(this,"shards");A(this,"cores");A(this,"stars");A(this,"halos");A(this,"solids");A(this,"chips");A(this,"sparks");A(this,"puffs");A(this,"place");A(this,"look");A(this,"meshes");A(this,"clouds",[]);A(this,"matrix",new X);A(this,"turn",new O);A(this,"roll",new O);A(this,"size",new _);A(this,"tint",new K);const t=o=>new ie({flatShading:!1,...o});this.balls=new G(ia(),t({vertexColors:!0,metalness:.55,roughness:.42}),fe),this.quarrels=new G(ta(),t({vertexColors:!0,metalness:.15,roughness:.55}),fe),this.wakes=new G(new te(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new Y({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),fe),this.arrows=new G(oa(),t({vertexColors:!0,metalness:.1,roughness:.6}),fe),this.harpoons=new G(sa(),t({vertexColors:!0,metalness:.15,roughness:.5}),fe),this.shards=new G(new Qe(1),t({metalness:.1,roughness:.18,flatShading:!0,emissive:2906746}),ge),this.cores=new G(new Fe(1,2),new Y({color:16777215}),ge),this.stars=new G(aa(),t({metalness:.2,roughness:.4,emissive:6965760}),fe),this.halos=new G(new Fe(1,3),na(),ge),this.chips=new G(new co(1),t({metalness:.2,roughness:.75,flatShading:!0}),ge),this.sparks=new G(new Qe(1),new Y({color:16777215}),ge);const s=new ee(1,1),i=new Dt;i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv),this.place=new He(new Float32Array(qe*4),4).setUsage(ct),this.look=new He(new Float32Array(qe*4),4).setUsage(ct),i.setAttribute("aPlace",this.place),i.setAttribute("aLook",this.look),this.puffs=new W(i,new st({vertexShader:Qs,fragmentShader:ea,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks,this.arrows,this.shards,this.cores,this.stars,this.halos])o.setColorAt(0,this.tint.setHex(16777215));this.solids=[this.balls,this.quarrels,this.wakes,this.arrows,this.harpoons,this.shards,this.cores,this.stars,this.halos,this.chips,this.sparks],this.meshes=[...this.solids,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const a of this.solids)a.count=0;this.clouds.length=0;let s;const i=t.splitZ??0,o=a=>!t.half||t.half==="back"==a.z<i;for(const a of e){const l=Re[a.kind];if(a.ageMs<0||a.ageMs>a.flightMs+l.impactMs)continue;const n=t.project(a.from.x,a.from.y),c=t.project(a.to.x,a.to.y),h=Math.hypot(c.x-n.x,c.z-n.z)||1,d=Math.min(l.muzzleReach,h*.45),w=new _((c.x-n.x)/h,0,(c.z-n.z)/h),b=new _(n.x,a.muzzleHeight??l.muzzleHeight,n.z).addScaledVector(w,d),y=new _(c.x,l.hitHeight,c.z).addScaledVector(w,-.12),v=y.clone().sub(b),f=v.length(),x=v.clone().divideScalar(f||1),k=a.ageMs/Math.max(1,a.flightMs),S=a.ageMs-a.flightMs,E=j(S/l.impactMs),g=!!a.reducedMotion;if(a.kind!=="bolt"&&a.kind!=="cannonball"){const u=this.spell(a,b,y,v,x,k,S,E,g,o);u&&u.intensity>((s==null?void 0:s.intensity)??0)&&(s=u);continue}if(S<0){const u=b.clone().addScaledVector(v,k);if(this.turn.setFromUnitVectors(new _(0,0,1),x),o(u))if(a.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new _(0,0,1),k*5)),this.add(this.quarrels,u,this.turn,1);const T=Math.min(.9,f*k-.3);T>0&&this.add(this.wakes,u.clone().addScaledVector(x,-.5),this.turn,this.size.set(1,1,T))}else this.add(this.balls,u,this.turn.multiply(this.roll.setFromAxisAngle(new _(1,0,0),k*11)),1)}if(a.kind==="cannonball"){this.muzzleSmoke(b,w,a.ageMs,g,o);for(let p=0;p<(g?6:34);p++){const m=(p+.5)/(g?6:34)*a.flightMs,M=a.ageMs-m;if(M<0||M>240)continue;const C=M/240,R=b.clone().addScaledVector(v,m/a.flightMs);R.y+=C*.1+(z(p,1)-.5)*(.04+C*.16),R.z+=(z(p,20)-.5)*.05,this.cloud(R,.045+z(p,21)*.06+C*.1,j(.75-C*5),(1-C)**1.6*(.2+z(p,22)*.3),p+.3,.42,o)}S>=0&&this.explode(y,E,g,o);const u=j(1-a.ageMs/90),T=S>=0?Math.pow(1-E,3):0,P=Math.max(u*9,T*14)*(g?.4:1);if(P>((s==null?void 0:s.intensity)??0)){const p=T*14>u*9?y:b;s={x:p.x,y:p.y+.25,z:p.z+.3,intensity:P}}}else S>=0&&this.splinter(y,x,E,g,o)}return this.commit(t.renderOrder),s}spell(e,t,s,i,o,a,l,n,c,h){const d=this.tint.set(e.color??"#ffffff").getHex(),w=new _(0,0,1),b=n*Re[e.kind].impactMs/1e3,y=l<0,v=t.clone().addScaledVector(i,Math.min(1,a));if(e.kind==="arrow"||e.kind==="harpoon"||e.kind==="volley"){const g=e.kind==="arrow"?this.arrows:e.kind==="harpoon"?this.harpoons:this.quarrels,u=e.kind==="volley"?3:1,T=new _(-o.z,0,o.x);if(y)for(let P=0;P<u;P++){const p=a-P*.16;if(p<0)continue;const m=t.clone().addScaledVector(i,p).addScaledVector(T,(P-(u-1)/2)*.13);if(!h(m))continue;this.turn.setFromUnitVectors(w,o).multiply(this.roll.setFromAxisAngle(w,p*6+P)),this.add(g,m,this.turn,u>1?.72:1,e.kind==="arrow"?d:void 0);const M=Math.min(.8,i.length()*p-.3);M>0&&this.add(this.wakes,m.clone().addScaledVector(o,-.45),this.turn,this.size.set(.8,.8,M))}e.kind!=="volley"&&!c&&this.motes(e,t,i,d,12,h),y||this.splinter(s,o,n,c,h);return}if(e.kind==="shard"){if(y)for(let g=0;g<3;g++){const u=a-g*.1,T=t.clone().addScaledVector(i,u);if(u<0||!h(T))continue;T.y+=Math.sin(g*2.1)*.07,T.z+=Math.cos(g*2.1)*.05,this.turn.setFromUnitVectors(w,o).multiply(this.roll.setFromAxisAngle(w,u*9+g));const P=g?.7:1;this.add(this.shards,T,this.turn,this.size.set(.045*P,.045*P,.17*P),d)}if(c||this.motes(e,t,i,d,14,h),!y){for(let g=0;g<(c?4:12);g++){const u=this.thrown(s,g,b,2.1);if(!h(u))continue;this.turn.setFromAxisAngle(new _(z(g,14)-.5,z(g,15)-.5,.4).normalize(),g+b*12);const T=.032*(.6+z(g,17))*j((1-n)*3);this.add(this.shards,u,this.turn,this.size.set(T*.6,T*.6,T*1.9),d)}this.glow(s,.14+n*.22,d,(1-n)**2*.8,h)}return}if(e.kind==="orb"||e.kind==="star"){if(y&&h(v)){const g=c?1:1+Math.sin(e.ageMs/28)*.08;e.kind==="star"?(this.turn.setFromAxisAngle(new _(0,0,1),a*9).multiply(this.roll.setFromAxisAngle(new _(0,1,0),Math.sin(a*6)*.5)),this.add(this.stars,v,this.turn,1.15,d)):this.add(this.cores,v,this.turn.identity(),.055*g,this.tint.set(d).lerp(ra,.75).getHex()),this.glow(v,.17*g,d,1,h);for(let u=1;u<(c?3:8);u++){const T=a-u*.055;T>0&&this.glow(t.clone().addScaledVector(i,T),.15*(1-u/9),d,.55*(1-u/9),h)}}c||this.motes(e,t,i,d,16,h),y||(this.glow(s,.16+(1-(1-n)**3)*.3,d,(1-n)**1.6,h),c||this.scatter(s,o.clone().multiplyScalar(-.8),b,n,16,2,h,[d,16777215]));return}const f=e.kind==="flame",x=c?10:f?60:30,k=f?e.flightMs+130:e.flightMs,S=f?e.flightMs:1;for(let g=0;g<x;g++){const u=(g+.5)/x*k,T=e.ageMs-u,P=f?e.flightMs+90:210;if(T<0||T>P)continue;const p=T/P,m=f?Math.min(1,T/S):u/e.flightMs,M=t.clone().addScaledVector(i,m),C=f?.02+m*.16:.05+p*.06;M.x+=(z(g,1)-.5)*C,M.y+=(z(g,2)-.5)*C+p*.08,M.z+=(z(g,3)-.5)*C,this.cloud(M,f?.045+m*.12+z(g,4)*.03:.1*(1-p*.5),j(1.05-p*(f?.75:1.1)),(1-p)**.8*.85,g+.2,.3,h)}if(!f&&y)for(let g=0;g<5;g++){const u=v.clone();u.x+=(z(g,5)-.5)*.07,u.y+=(z(g,6)-.5)*.07,this.cloud(u,.11,1,.95,g+.6,.3,h)}if(!y){const g=1-(1-n)**3;for(let u=0;u<(c?5:14);u++){const T=u*2.399,P=(.06+z(u,8)*.2)*g,p=new _(s.x+Math.cos(T)*P,s.y-.12+z(u,7)*.3*g+n*.2,s.z+Math.sin(T)*P);this.cloud(p,.08+z(u,9)*.05+.05*g,j(1-n*1.5),(1-n)**1.3*.85,u+.9,.25,h)}c||this.scatter(s,new _,b,n,12,2.2,h)}const E=(y?5:8*(1-n)**2)*(c?.4:1);return{x:v.x,y:v.y+.2,z:v.z+.3,intensity:E}}motes(e,t,s,i,o,a){for(let l=0;l<o;l++){const n=(l+.5)/o,c=e.ageMs-n*e.flightMs;if(c<0||c>260)continue;const h=c/260,d=t.clone().addScaledVector(s,n);d.x+=(z(l,30)-.5)*.12,d.y+=(z(l,31)-.5)*.14-h*.06,d.z+=(z(l,32)-.5)*.1,this.glow(d,.032*(1-h*.6),i,1-h,a)}}glow(e,t,s,i,o){i>.01&&o(e)&&this.add(this.halos,e,this.turn.identity(),t,this.tint.set(s).multiplyScalar(i).getHex())}muzzleSmoke(e,t,s,i,o){const a=s/420;if(a>=1)return;const l=1-Math.pow(1-a,3),n=new _(-t.z,0,t.x);for(let c=0;c<(i?4:12);c++){const h=e.clone().addScaledVector(t,.02+(.1+z(c,2)*.38)*l).addScaledVector(n,(z(c,3)-.5)*.34*l);h.y+=(z(c,4)-.4)*.2*l+a*.16,this.cloud(h,.06+z(c,5)*.04+.12*l,j(1-s/90),.85*(1-a),c,.36+z(c,6)*.16,o)}}explode(e,t,s,i){const o=1-Math.pow(1-t,4),a=s?8:26;for(let n=0;n<a;n++){const c=n*2.399,h=z(n,7),d=(.12+z(n,8)*.34)*o,w=new _(e.x+Math.cos(c)*d,e.y-.22+h*.5*o+t*.3,e.z+Math.sin(c)*d);this.cloud(w,.09+z(n,9)*.06+.11*o,j(.98-t*(2.4+h*1.4)),Math.min(1,(1-t)*1.5)*.9,n+.7,.2+z(n,10)*.18,i)}const l=t*Re.cannonball.impactMs/1e3;this.debris(e,l,t,s?5:16,2.6,[3091242,5720122],.03,i),s||this.scatter(e,new _,l,t*2.2,14,3.4,i)}splinter(e,t,s,i,o){const a=s*Re.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,a,s,i?3:9,1.5,[10119740,7030054],.022,o,l),i||this.scatter(e,l,a,s*1.5,8,1.7,o);for(let n=0;n<4;n++){const c=e.clone().addScaledVector(t,-.06-z(n,11)*.16*s);c.x+=(z(n,12)-.5)*.2*s,c.y+=(z(n,13)-.4)*.22*s,this.cloud(c,.05+.08*s,0,(1-s)*.4,n+.1,.72,o)}}debris(e,t,s,i,o,a,l,n,c){for(let h=0;h<i;h++){const d=this.thrown(e,h,t,o,c);if(!n(d))continue;this.turn.setFromAxisAngle(new _(z(h,14)-.5,z(h,15)-.5,.4).normalize(),h+t*(9+z(h,16)*14));const w=l*(.6+z(h,17))*j((1-s)*3);this.add(this.chips,d,this.turn,this.size.set(w,w*.7,w*1.7),a[h%a.length])}}scatter(e,t,s,i,o,a,l,n=[16757575,16773312]){if(!(i>=1))for(let c=0;c<o;c++){const h=this.thrown(e,c+40,s,a,t);if(!l(h))continue;const d=h.clone().sub(this.thrown(e,c+40,Math.max(0,s-.02),a,t));d.lengthSq()<1e-8&&d.set(0,1,0),this.turn.setFromUnitVectors(new _(0,0,1),d.normalize());const w=.009*(1-i);this.add(this.sparks,h,this.turn,this.size.set(w,w,.055*(1-i*.6)),n[c%3?0:1])}}thrown(e,t,s,i,o){const a=t*2.399,l=i*(.4+z(t,18)*.6),n=(1-Math.exp(-4*s))/4,c=new _(e.x+(Math.cos(a)*l+((o==null?void 0:o.x)??0))*n,e.y+l*z(t,19)*1.3*n-3.2*s*s,e.z+(Math.sin(a)*l+((o==null?void 0:o.z)??0))*n);return c.y=Math.max(.02,c.y),c}cloud(e,t,s,i,o,a,l){i>.01&&this.clouds.length<qe&&l(e)&&this.clouds.push({at:e,radius:t,heat:s,alpha:i,seed:o,grey:a})}add(e,t,s,i,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,s,typeof i=="number"?this.size.setScalar(i):i)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of this.solids)t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,s)=>t.at.z-s.at.z),this.clouds.forEach((t,s)=>{this.place.setXYZW(s,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(s,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,s){for(const i of this.meshes)i.visible=!0;e.compile(s,t);for(const i of this.meshes)i.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof G&&e.dispose()}}const je=7,Tt="#b46bff",ca=.7,ha=.4,da=.35;function $e(r,e){const t=document.createElement("canvas");t.width=r,t.height=r;const s=t.getContext("2d");s&&e(s,r);const i=new Ut(t);return i.colorSpace=be,i}function fa(r,e){const t=e/2,s=e*.36;r.clearRect(0,0,e,e),r.translate(t,t),r.shadowColor=Tt,r.shadowBlur=e*.04,r.strokeStyle=Tt,r.lineWidth=e*.03,r.beginPath(),r.arc(0,0,s,0,Math.PI*2),r.stroke(),r.strokeStyle="#ecd6ff",r.lineWidth=e*.012,r.beginPath(),r.arc(0,0,s,0,Math.PI*2),r.stroke();const i=s-e*.07,o=s+e*.12,a=e*.04,l=s+e*.01;for(let n=0;n<4;n++)r.save(),r.rotate(n*Math.PI/2),r.beginPath(),r.moveTo(0,-o),r.lineTo(a,-l),r.lineTo(0,-i),r.lineTo(-a,-l),r.closePath(),r.fillStyle="#a45cff",r.fill(),r.lineWidth=e*.01,r.strokeStyle="#f2e2ff",r.stroke(),r.restore()}function pa(r,e){r.clearRect(0,0,e,e);const t=r.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),r.fillStyle=t,r.beginPath(),r.moveTo(e*.5,e*.04),r.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),r.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),r.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),r.fill()}function ma(r,e){r.clearRect(0,0,e,e);const t=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),r.fillStyle=t,r.fillRect(0,0,e,e)}const Ye={transparent:!0,depthWrite:!1,blending:tt,toneMapped:!1};class va{constructor(e){A(this,"fx",new Map);A(this,"textures");A(this,"markerGeometry",new ee(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:$e(256,fa),wisp:$e(128,pa),glow:$e(128,ma)}),this.textures}create(e){const t=this.ensureTextures(),s=new $,i=new W(this.markerGeometry,new Y({map:t.marker,...Ye}));i.position.y=.02;const o=new ht(new dt({map:t.glow,...Ye})),a=Array.from({length:je},()=>new ht(new dt({map:t.wisp,...Ye})));s.add(i,o,...a),this.scene.add(s);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const n={group:s,marker:i,glow:o,wisps:a,phase:l%1e3/1e3};return this.fx.set(e,n),n}update(e,t){const s=this.fx.get(e)??this.create(e),{x:i,z:o,renderOrder:a,width:l,alpha:n,now:c}=t,h=Math.max(t.height,l*.95,.7),d=c/1e3+s.phase*10;s.group.visible=n>0,s.group.position.set(i,0,o);const w=Math.max(1.15,l*1.5),b=.8+.2*Math.sin(d*2.4);s.marker.scale.setScalar(w),s.marker.rotation.y=d*.5,s.marker.renderOrder=a-.6,s.marker.material.opacity=n*b*ca,s.glow.position.set(0,h*.5,0),s.glow.scale.setScalar(Math.max(l,h)*1.7*(.95+.05*Math.sin(d*3))),s.glow.renderOrder=a-.5,s.glow.material.opacity=n*ha*(.6+.25*Math.sin(d*1.7)),s.wisps.forEach((y,v)=>{const f=.55+v%3*.12,x=(d*f+v/je)%1,k=v/je*Math.PI*2+d*.6,S=l*.36*(1-x*.35),E=Math.sin(Math.PI*x);y.position.set(Math.cos(k)*S,h*(.05+.95*x),Math.sin(k)*S*.5);const g=h*(.55+.4*E);y.scale.set(g*.85,g,1),y.material.rotation=Math.sin(d*3+v*1.7)*.18,y.material.opacity=n*da*Math.min(1,E*1.15),y.renderOrder=a+(Math.sin(k)>0?.5:-.4)})}prune(e,t){var s;for(const[i,o]of this.fx)if(!e.has(i)){if((s=t==null?void 0:t.get(i))!=null&&s.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(a=>{const l=a.material;l==null||l.dispose()}),this.fx.delete(i)}}dispose(){var e,t,s;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(s=this.textures)==null||s.glow.dispose(),this.textures=void 0}}const xe=.15,Me=.65,me=new _(.299,.587,.114),ua=`ash-${xe}-${Me}`;function ga(r){const e=r.onBeforeCompile;r.onBeforeCompile=(s,i)=>{e==null||e.call(r,s,i),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${me.x}, ${me.y}, ${me.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${xe.toFixed(3)}) * ${Me.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=r.customProgramCacheKey;r.customProgramCacheKey=()=>`${t.call(r)}|${ua}`,r.needsUpdate=!0}function wa(r){const e=r.r*me.x+r.g*me.y+r.b*me.z;return r.clone().set((e+(r.r-e)*xe)*Me,(e+(r.g-e)*xe)*Me,(e+(r.b-e)*xe)*Me)}const ya=.12;function Et(r){const e=r.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function xa(r,e){return r===void 0?0:Math.max(0,Math.min(ya,(e-r)/1e3))}function Ma(r){return Xt(r)}function _t(r){r.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function ba(r,e){const t=yt("attack",r.durationMs),s=Math.min(1,yt("attack",r.followUpAt)/Math.max(1,t)),i={...r,followUp:void 0,followUpAt:void 0,durationMs:r.followUpAt};return e<s?{inFollowUp:!1,progress:e/Math.max(1e-6,s),attack:i}:{inFollowUp:!0,progress:(e-s)/Math.max(1e-6,1-s),attack:i}}const Sa=new Ht(new _(0,1,0),0),Aa=[Sa],Pa=new K("#4ddcff"),ka=new K("#ff3434"),zt=new K("#fff2d8"),Ca=new K("#8a1038"),Je=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let Rt,It;function Ta(r,e,t){const s=Je[Math.max(0,Math.min(Je.length-1,Math.floor(t)))];if(s===Je[0])return;const i=new $;i.name="chest-tier-ornaments",i.scale.setScalar(1/r.scale.x);const o=(l,n=1,c=!1)=>{const h=new ie({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:n<1,opacity:n});return c&&(h.blending=tt),e.push({material:h,opacity:n,transparent:n<1,depthWrite:!c}),h};if(s.gem!==void 0){Rt??(Rt=new Qe(.045));const l=new W(Rt,o(s.gem));l.position.set(0,.27,.2),i.add(l)}let a;if(s.halo){It??(It=new Ne(.4,.012,6,40)),a=new $;const l=new W(It,o(16769658,.7,!0));l.rotation.x=Math.PI/2,a.add(l),a.position.y=.03,i.add(a)}return r.add(i),a}const Yt=Do,Ea=100,_a=Math.sin(Yt),za=Math.cos(Yt),pe=Oo/Vo,Ra=new Set;class Ia{constructor(){A(this,"frameRow",To);A(this,"frameSin",_a);A(this,"frameCos",za);A(this,"canvas",document.createElement("canvas"));A(this,"renderer");A(this,"scene",new Gt);A(this,"camera",new ho(-.5,.5,.5,-.5,.01,100));A(this,"wallDepthMask",new Wo(this.scene));A(this,"eliteEffects",new va(this.scene));A(this,"cueEffects",new Js(this.scene));A(this,"shotEffects",new la(this.scene));A(this,"crystalEffects");A(this,"clipToWorld",new X);A(this,"cueDepthRow",new Bt);A(this,"cuesWarmed",!1);A(this,"warmedVariants",new Set);A(this,"activeUids",new Set);A(this,"eliteUids",new Set);A(this,"activeChestUids",new Set);A(this,"actors",new Map);A(this,"chestActors",new Map);A(this,"models",new Map);A(this,"pendingModels",new Map);A(this,"floorKey");A(this,"floorTypes");A(this,"chestModel");A(this,"scavengerModel");A(this,"scavengerIdleClip");A(this,"scavengerLoading");A(this,"hookahModel");A(this,"hookahIdleClip");A(this,"hookahLoading");A(this,"hemisphereLight",new fo(14741503,5593419,2.1));A(this,"keyLight",new ft(16773334,2.7));A(this,"fillLight",new ft(7457262,1.2));A(this,"pointLights",Array.from({length:Xo},()=>new po(16777215,0)));A(this,"borrowedLamp");A(this,"pointPositions",[]);A(this,"disposed",!1);A(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new xo({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=be,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[s,i]of[[this.keyLight,t.key],[this.fillLight,t.fill]])s.color.set((i==null?void 0:i.color)??16777215),s.intensity=(i==null?void 0:i.intensity)??0,i&&s.position.set(i.direction.x,i.direction.y,i.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((s,i)=>{const o=t.points[i];s.intensity=(o==null?void 0:o.intensity)??0,o&&(s.color.set(o.color),s.distance=o.distance,s.decay=o.decay,this.pointPositions[i]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const s=this.loadModels(e),i=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([s,i]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,s){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const i=new Map(s.map(o=>[o.uid,o.type]));for(const[o,a]of this.actors)i.get(o)!==a.type&&(this.releaseMonster(a),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,a]of this.models)this.floorTypes.has(o)||(this.releaseModel(a.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(s=>{const i=s;if(i.isMesh){i.geometry.dispose();for(const o of Array.isArray(i.material)?i.material:[i.material])for(const a of Object.values(o))a instanceof pt&&t.add(a)}});for(const s of t)s.dispose()}clearChestActors(){var e,t;for(const s of this.chestActors.values()){(e=s.mixer)==null||e.stopAllAction(),(t=s.mixer)==null||t.uncacheRoot(s.root),_t(s.root),this.scene.remove(s.root);for(const i of s.materials)i.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t))),e.includes(Ea)&&!this.crystalEffects&&!this.disposed&&(this.crystalEffects=new So(this.scene),this.crystalEffects.warm(this.renderer,this.camera,this.scene))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const s=Ve(e);if(!s)return Promise.resolve();const i=Co(s).then(a=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=a.scene;l.traverse(n=>{const c=n;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const h=Array.isArray(c.material)?c.material:[c.material];for(const d of h){const w=d.map;w&&this.configureTexture(w)}}),this.models.set(s.gameMonsterId,{root:l,clips:a.animations,animationConfig:a.animationConfig,sizing:a.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,i),i}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=Et(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=Et(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,s){const i=await new Mo().setMeshoptDecoder(bo).loadAsync(Ft(e)),o=new et().setFromObject(i.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const a=o.getSize(new _),l=Math.min(t/Math.max(a.x,a.z),s/a.y),n=o.getCenter(new _),c=new $;c.scale.setScalar(l);const h=new $;return h.name="prop-contents",h.position.set(-n.x,-o.min.y,-n.z),h.add(i.scene),c.add(h),c.traverse(d=>{const w=d;if(!w.isMesh)return;w.frustumCulled=!1,w.castShadow=!1,w.receiveShadow=!1;const b=w;b.isSkinnedMesh&&!b.boundingSphere&&(b.geometry.boundingSphere||b.geometry.computeBoundingSphere(),b.boundingSphere=b.geometry.boundingSphere.clone());const y=Array.isArray(w.material)?w.material:[w.material];for(const v of y){const f=v.map;f&&this.configureTexture(f)}}),{root:c,clips:i.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,s=0,i="abyssal-altar"){const o=this.chestActors.get(e);if(!o&&(t==="altar"||t==="spikes")){const{root:b,update:y}=t==="altar"?is(i):ls(),v=[],f=new Set;b.traverse(k=>{const S=k.material;!S||f.has(S)||(f.add(S),v.push({material:S,opacity:S.opacity,transparent:S.transparent,depthWrite:S.depthWrite}))});const x={model:t,root:b,materials:v,updateGimmick:y};return this.chestActors.set(e,x),this.scene.add(b),x}const a=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!a)return o;const l=t==="chest"?a.clone(!0):Ma(a),n=[];l.traverse(b=>{const y=b;if(!y.isMesh)return;const f=(Array.isArray(y.material)?y.material:[y.material]).map(x=>{const k=x.clone();k.side=we;const S="color"in k?k.color.clone():void 0;return n.push({material:k,opacity:k.opacity,transparent:k.transparent,depthWrite:k.depthWrite,color:S}),k});y.material=Array.isArray(y.material)?f:f[0]});let c;const h=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&h){c=new mt(l);const b=c.clipAction(h);b.setLoop(vt,1/0),b.play(),b.time=La(e)*h.duration}const d=t==="chest"?Ta(l,n,s):void 0,w={model:t,root:l,materials:n,mixer:c,spin:d,bob:t!=="chest"&&!c?l.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,w),this.scene.add(l),w}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const i of e){const o=Ao(i),a=i.type*2+Number(o);if(this.warmedVariants.has(a))continue;const l=this.actors.get(i.uid);if((l==null?void 0:l.type)===i.type&&l.ash===o){this.warmedVariants.add(a);continue}const n=this.ensureActor(i.uid,i.type,o);n&&(t.push(n),this.warmedVariants.add(a))}if(!t.length)return;const s=[];for(const i of this.actors.values())t.includes(i)||!i.root.visible||(i.root.visible=!1,s.push(i.root));for(const i of t){i.root.visible=!0;for(const{material:o}of i.materials)for(const a of Object.values(o))a instanceof pt&&this.renderer.initTexture(a)}this.renderer.compile(this.scene,this.camera);for(const i of t)i.root.visible=!1,i.root.removeFromParent();for(const i of s)i.visible=!0}configureTexture(e){e.magFilter=mo,e.minFilter=vo,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,s=!1){const i=this.actors.get(e);if(i&&i.type===t&&i.ash===s)return i;const o=this.models.get(t),a=Ve(t);if(!o){a&&this.loadMonster(t).catch(()=>{});return}if(!a)return;const l=new $,n=Xt(o.root),c=Te(n,"upper_arm.L"),h=Te(n,"upper_arm.R"),d=Te(n,"forearm.L"),w=Te(n,"forearm.R"),b=[];n.traverse(v=>{const f=v;if(!f.isMesh)return;const k=(Array.isArray(f.material)?f.material:[f.material]).map(E=>{var M,C;const g=E.clone();g.side=we;const u=g,T=u.vertexColors&&!u.map,P=!u.vertexColors&&((M=u.map)==null?void 0:M.userData.mimeType)==="image/jpeg",p=!g.transparent&&g.opacity===1&&!g.alphaTest&&g.blending===ut&&!u.alphaMap&&(T||P);p&&(g.forceSinglePass=!0,g.blending=gt),s&&ga(g);let m="color"in g?u.color.clone():void 0;return s&&m&&!u.map&&(m=wa(m)),b.push({material:g,opacity:g.opacity,transparent:g.transparent,singlePassFade:p,depthWrite:g.depthWrite,color:m,emissive:u.vertexColors?(C=u.emissive)==null?void 0:C.clone():void 0}),g});f.material=Array.isArray(f.material)?k:k[0],f.frustumCulled=!1;const S=f;S.isSkinnedMesh&&!S.boundingSphere&&(S.geometry.boundingSphere||S.geometry.computeBoundingSphere(),S.boundingSphere=S.geometry.boundingSphere.clone())}),l.add(n);const y={type:t,ash:s,root:l,mixer:o.clips.length?new mt(l):void 0,actions:new Map,materials:b,activeClip:"",lastFrameAt:0,summonArms:c&&h?{left:c,right:h,leftBase:c.quaternion.clone(),rightBase:h.quaternion.clone()}:void 0,summonElbows:d&&w?{left:d,right:w,leftBase:d.quaternion.clone(),rightBase:w.quaternion.clone()}:void 0};return i&&this.releaseMonster(i),this.actors.set(e,y),this.scene.add(l),y}actionFor(e,t,s,i,o){var v,f,x,k,S;if(e.activeClip===s&&e.activeAction)return e.activeAction;const a=i==null?void 0:i.attackVariant;if(t==="summon"&&!(o&&((f=(v=this.models.get(e.type))==null?void 0:v.animationConfig.special)!=null&&f[o]))){e.activeClip!==s&&((x=e.mixer)==null||x.stopAllAction(),(k=e.mixer)==null||k.update(0),e.activeAction=void 0,e.activeClip=s);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,n=this.models.get(e.type),c=o?(S=n==null?void 0:n.animationConfig.special)==null?void 0:S[o]:void 0,h=c?Xe((n==null?void 0:n.clips)??[],l,c,!0):void 0;if(c&&h&&e.mixer)return this.startAction(e,`special:${o}`,h,c,s);let w=t==="ability"?(i==null?void 0:i.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(i==null?void 0:i.hitVariant)==="ability"?"hit_ability":t==="attack"&&a==="ability"?"attack_ability":t==="attack"&&a==="far"?"attack_far":t==="attack"&&a==="close"?"attack_close":l,b=(n==null?void 0:n.animationConfig[w])??(n==null?void 0:n.animationConfig[l]);if(!b)return;let y=Xe((n==null?void 0:n.clips)??[],l,b);if(!y&&w!==l&&(w=l,b=n==null?void 0:n.animationConfig[l],b&&(y=Xe((n==null?void 0:n.clips)??[],l,b))),!(!y||!e.mixer||!b))return this.startAction(e,w,y,b,s)}startAction(e,t,s,i,o){if(!e.mixer)return;let a=e.actions.get(t);return a||(a=e.mixer.clipAction(s),e.actions.set(t,a)),e.activeClip!==o&&(a.reset(),a.enabled=!0,a.setLoop(i.loop?vt:uo,i.loop?1/0:1),a.clampWhenFinished=!i.loop,a.timeScale=i.playback_speed??1,Eo(a,e.activeAction),e.activeAction=a,e.activeClip=o),a}applyMaterialState(e,t,s,i,o,a){var c;const l=t===1&&!s&&!i&&!o&&!a;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const n=a&&a.depth>.001?Aa:null;for(const h of e.materials){const{material:d}=h;(((c=d.clippingPlanes)==null?void 0:c.length)??0)!==((n==null?void 0:n.length)??0)&&(d.clippingPlanes=n,d.needsUpdate=!0),d.opacity=h.opacity*t,d.transparent=h.transparent||t<.999,h.singlePassFade&&(d.blending=d.transparent?ut:gt),d.depthWrite=t>=.999&&h.depthWrite;const{color:w,emissive:b}=d;h.emissive&&(b.copy(h.emissive),o>0&&b.lerp(zt,Math.min(.18,o*o*.18))),h.color&&w&&(w.copy(h.color),s?w.lerp(Pa,.55):i&&w.lerp(ka,.62),a&&a.tint>0&&w.lerp(Ca,Math.min(.8,a.tint*.8)),o>0&&w.lerp(zt,Math.min(.55,o*.5)))}}renderFrame(e,t,s,i,o,a,l,n=[],c,h=[],d=Ra,w){var u,T;if(!this.ready)return;const b=t.projection??Po;this.frameRow=b.rowScale,this.frameSin=Math.sin(b.pitch),this.frameCos=Math.cos(b.pitch),(this.canvas.width!==s||this.canvas.height!==i)&&this.renderer.setSize(s,i,!1);const y=t.width,v=t.height*this.frameRow,f=y/2,x=v/(2*this.frameSin),k=24;this.camera.left=-y/2,this.camera.right=y/2,this.camera.top=v/2,this.camera.bottom=-v/2,this.camera.position.set(f,this.frameSin*k,x+this.frameCos*k),this.camera.lookAt(f,0,x),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-pe/this.frameSin);const{activeUids:S,eliteUids:E,activeChestUids:g}=this;S.clear(),E.clear(),g.clear();for(const P of e){const{monster:p,animation:m}=P,M=this.ensureActor(p.uid,p.type,!!P.ash);if(!M)continue;M.root.parent||this.scene.add(M.root),S.add(p.uid);const C=P.placement??(m?_o(m,o,a):void 0),R=m!=null&&m.knockback&&(C==null?void 0:C.kind)==="move"?"hit":(C==null?void 0:C.kind)??"idle",F=R==="attack"&&(m!=null&&m.followUp)?ba(m,(C==null?void 0:C.progress)??0):void 0,ne=R==="idle"?ko(p):F!=null&&F.inFollowUp?m==null?void 0:m.followUp:m==null?void 0:m.clip,ve=R==="idle"?`idle:${ne??""}`:`${R}:${(m==null?void 0:m.attackVariant)??(m==null?void 0:m.hitVariant)??(m==null?void 0:m.abilityClip)??""}:${ne??""}:${(m==null?void 0:m.startedAt)??0}`,se=R==="move"&&m?{x:m.to.x-m.from.x,y:m.to.y-m.from.y}:void 0,le=R==="move"&&!(m!=null&&m.keepFacing)&&se&&(se.x||se.y)?se:(m==null?void 0:m.monster.facing)??p.facing,U=Ve(p.type),B=this.models.get(p.type),Be=p.type===11,ce=Math.atan2(le.x,le.y)+zo(p.type),Z=Be&&B?ms(ce,B.sizing):void 0,it=(Z==null?void 0:Z.lift)??0,ue=(C==null?void 0:C.progress)??o/1e3%1,Pe=Math.max(0,Math.min(1,P.visibilityAlpha*((C==null?void 0:C.alpha)??1))),Ge=p.size??1,rt=Ro(p),ke=Io(p),nt=p.x+((C==null?void 0:C.offsetX)??0)-t.x+Ge/2,Ce=(p.y+((C==null?void 0:C.offsetY)??0)-t.y+Ge/2)*this.frameRow+pe;if(M.root.visible=Pe>0,M.root.position.set(nt+((Z==null?void 0:Z.offsetX)??0)+ke.x*Math.cos(ce)+ke.z*Math.sin(ce),it,Ce/this.frameSin+((Z==null?void 0:Z.offsetZ)??0)-ke.x*Math.sin(ce)+ke.z*Math.cos(ce)),M.root.renderOrder=Ce,M.root.rotation.order=Be?ps:"XYZ",M.root.rotation.set(Be?fs:0,ce,0),p.type===119&&R==="move"){const L=1+.12*Math.sin(2*Math.PI*ue),D=1/Math.sqrt(L);M.root.scale.set(D,L,D)}else M.root.scale.setScalar(1);rt!==1&&M.root.scale.multiplyScalar(rt);const Oe=this.actionFor(M,R,ve,m,ne),V=M.root.children[0];if(V==null||V.rotation.set(0,0,0),R==="summon"&&C&&M.summonArms&&!Oe){const L=Lo(C.progress);M.summonArms.left.quaternion.copy(M.summonArms.leftBase).multiply(new O().setFromAxisAngle(new _(0,0,1),L.left)),M.summonArms.right.quaternion.copy(M.summonArms.rightBase).multiply(new O().setFromAxisAngle(new _(0,0,1),L.right)),M.summonElbows&&(M.summonElbows.left.quaternion.copy(M.summonElbows.leftBase).multiply(new O().setFromAxisAngle(new _(0,0,1),-L.elbowBend)),M.summonElbows.right.quaternion.copy(M.summonElbows.rightBase).multiply(new O().setFromAxisAngle(new _(0,0,1),L.elbowBend)))}if(Oe&&M.mixer){const L=M.lastFrameAt?Math.max(0,Math.min(.12,(o-M.lastFrameAt)/1e3)):.05,D=F?F.inFollowUp?F.progress:wt(F.attack,R,F.progress):wt(m,R,ue);Fo(M.mixer,Oe,R,D,L),R==="death"&&B&&(M.root.position.y+=ds(p.type,D)*B.sizing.sourceSize.y*B.sizing.scale*M.root.scale.y)}else{const L=Ho((U==null?void 0:U.rig_archetype)??"humanoid",R,ue,o);M.root.scale.x*=L.scaleX,M.root.scale.y*=L.scaleY,M.root.scale.z*=L.scaleZ,M.root.position.y=it+L.lift;const D=(U==null?void 0:U.model.forward_axis)==="-Z"?-1:1;V==null||V.rotation.set(L.pitch*D,0,L.roll*D)}if(R==="attack"&&(m==null?void 0:m.attackVariant)==="somersault"&&V){const L=Bo(ue);M.root.position.y+=L.lift,V.rotation.x+=L.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(m&&No(m)&&V){const L=Go(ue);M.root.position.y+=L.lift,M.root.scale.y*=L.scaleY,M.root.scale.z*=L.scaleZ,V.rotation.x+=L.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(P.rise){const L=B==null?void 0:B.sizing,D=L?Math.max(.5,L.sourceSize.y*L.scale):1;M.root.position.y-=P.rise.depth*D*1.05,M.root.position.x+=P.rise.shiverX}if(this.applyMaterialState(M,Pe,!!p.frozen,(p.burn??0)>0,(C==null?void 0:C.flash)??0,P.rise),P.elite&&Pe>0){E.add(p.uid);const L=B==null?void 0:B.sizing;this.eliteEffects.update(p.uid,{x:nt,z:Ce/this.frameSin,renderOrder:Ce,height:L?Math.max(.5,L.sourceSize.y*L.scale):1,width:Uo(p.type).tiles*Ge,alpha:Pe,now:o})}M.lastFrameAt=o}for(const P of n){const p=this.ensureChestActor(P.uid,P.model??"chest",P.quality??0,(u=P.gimmick)==null?void 0:u.theme);if(!p)continue;g.add(P.uid);const m=Math.max(0,Math.min(1,P.visibilityAlpha)),M=P.x-t.x+.5,C=(P.y-t.y+.5)*this.frameRow+pe;p.root.position.set(M,0,C/this.frameSin);const R=P.lookAt?Math.atan2(P.lookAt.x-P.x,P.lookAt.y-P.y):0;p.root.rotation.set(0,R,0),p.mixer?(p.mixer.update(xa(p.lastFrameAt,o)),p.lastFrameAt=o):p.bob&&(p.bobBase??(p.bobBase=p.bob.position.y),p.bob.position.y=p.bobBase+Math.sin(o/900+P.x*1.7)*.012/p.root.scale.y),p.spin&&(p.spin.rotation.y=o/1800),P.gimmick&&((T=p.updateGimmick)==null||T.call(p,P.gimmick,o)),p.root.renderOrder=C,p.root.visible=m>0;for(const F of p.materials)F.material.opacity=F.opacity*m,F.material.transparent=F.transparent||m<.999,F.material.depthWrite=m>.999&&F.depthWrite}this.pointPositions.forEach((P,p)=>{this.pointLights[p].position.set(P.x-t.x,P.y,((P.z-t.y)*this.frameRow+pe)/this.frameSin)}),this.placeCues(h,t,d,o,w),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,s,i,o){var w,b,y;const a=this.pointLights[this.pointLights.length-1];let l=0;if(e.length){this.camera.updateMatrixWorld();const{elements:v}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(v[2],v[6],v[10],v[14])}for(const v of e){const f=v.x-t.x+.5,x=(v.y-t.y+.5)*this.frameRow+pe,k=x/this.frameSin;this.cueEffects.update(v,{x:f,z:k,renderOrder:x,rowDepth:this.frameRow/this.frameSin,depthRow:this.cueDepthRow});const S=$t[v.cue],E=S.intensity*Ws(v.cue,v.progress)*(v.light??1)*(v.reducedMotion?.4:1);E<=l||(l=E,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(S.color),a.intensity=E,a.distance=3.2,a.decay=1.6,a.position.set(f+(((w=v.toward)==null?void 0:w.x)??0)*.45,S.height*v.size,k+(((b=v.toward)==null?void 0:b.y)??0)*.45+.35))}const n=(v,f)=>({x:v-t.x+.5,z:((f-t.y+.5)*this.frameRow+pe)/this.frameSin}),c={project:n,renderOrder:1e3,half:o==null?void 0:o.half,splitZ:o?n(0,o.splitRow).z:0},h=this.shotEffects.update((o==null?void 0:o.items)??[],c),d=(y=this.crystalEffects)==null?void 0:y.update((o==null?void 0:o.crystals)??[],c,i);h&&h.intensity>l&&(l=h.intensity,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(16751173),a.intensity=h.intensity,a.distance=3.6,a.decay=1.6,a.position.set(h.x,h.y,h.z)),d&&d.intensity>l&&(l=d.intensity,this.borrowedLamp||(this.borrowedLamp={color:a.color.getHex(),intensity:a.intensity,distance:a.distance,decay:a.decay}),a.color.setHex(10112511),a.intensity=d.intensity,a.distance=9,a.decay=1.6,a.position.set(d.x,d.y,d.z)),!l&&this.borrowedLamp&&(a.color.setHex(this.borrowedLamp.color),a.intensity=this.borrowedLamp.intensity,a.distance=this.borrowedLamp.distance,a.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(s)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:s,activeChestUids:i}=this;this.eliteEffects.prune(s,e);for(const[a,l]of this.actors)t.has(a)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const a=[...this.actors].filter(([l])=>!o.has(l));a.sort((l,n)=>l[1].lastFrameAt-n[1].lastFrameAt);for(let l=0;l<a.length-12;l++){const[n,c]=a[l];this.releaseMonster(c),this.actors.delete(n)}}for(const[a,l]of this.chestActors)l.root.visible=i.has(a)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),_t(e.root);for(const s of e.materials)s.material.dispose()}dispose(){var e,t,s,i;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose(),(e=this.crystalEffects)==null||e.dispose();for(const o of this.actors.values())this.releaseMonster(o);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const o of this.models.values())this.releaseModel(o.root);this.models.clear(),(t=this.chestModel)==null||t.traverse(o=>{const a=o;if(!a.isMesh)return;a.geometry.dispose(),(Array.isArray(a.material)?a.material:[a.material]).forEach(n=>n.dispose())}),this.chestModel=void 0,(s=this.scavengerModel)==null||s.traverse(o=>{const a=o;if(!a.isMesh)return;a.geometry.dispose(),(Array.isArray(a.material)?a.material:[a.material]).forEach(n=>n.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(i=this.hookahModel)==null||i.traverse(o=>{const a=o;if(!a.isMesh)return;a.geometry.dispose(),(Array.isArray(a.material)?a.material:[a.material]).forEach(n=>n.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function La(r){let e=2166136261;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const Fa=700;function Ha(r){let e=r;for(;e.parent instanceof Wt&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function Na(r){const e=r.geometry,t=e.getAttribute("position"),s=e.getAttribute("skinIndex"),i=e.getAttribute("skinWeight"),o=e.getIndex(),a=(o==null?void 0:o.count)??t.count,l=p=>o?o.getX(p):p,n=[],c=new Map,h=Array.from({length:t.count},(p,m)=>{const M=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let C=c.get(M);return C===void 0&&(C=n.length,n.push(C),c.set(M,C)),C}),d=p=>{for(;n[p]!==p;)n[p]=n[n[p]],p=n[p];return p};for(let p=0;p<a;p+=3){const m=d(h[l(p)]);n[d(h[l(p+1)])]=m,n[d(h[l(p+2)])]=m}const w=r.skeleton.bones,b=w.map(p=>w.indexOf(Ha(p))),y=(p,m)=>{for(let M=p;M<p+3;M++)for(let C=0;C<4;C++){const R=b[s.getComponent(l(M),C)];m.set(R,(m.get(R)??0)+i.getComponent(l(M),C))}},v=p=>[...p].reduce((m,M)=>M[1]>m[1]?M:m)[0],f=new Map;for(let p=0;p<a;p+=3){const m=d(h[l(p)]);let M=f.get(m);M||(M={triangles:[],weights:new Map},f.set(m,M)),M.triangles.push(p),y(p,M.weights)}const x=[];for(const p of f.values()){if(p.triangles.length<=Fa){x.push({boneIndex:v(p.weights),triangles:p.triangles});continue}const m=new Map;for(const M of p.triangles){const C=new Map;y(M,C);const R=v(C);m.set(R,[...m.get(R)??[],M])}for(const[M,C]of m)x.push({boneIndex:M,triangles:C})}const k=[],S=[],E=[],g=new et().setFromBufferAttribute(t),u=new _,T=x.map(({boneIndex:p,triangles:m},M)=>{const C=new Map,R=new et;for(const se of m)for(let le=se;le<se+3;le++){const U=l(le);let B=C.get(U);B===void 0&&(B=k.length,C.set(U,B),k.push(U),S.push(M,0,0,0),R.expandByPoint(u.fromBufferAttribute(t,U))),E.push(B)}const F=R.getSize(new _),ne=R.getCenter(new _),ve=Math.max(F.x,F.y,F.z);return{boneIndex:p,center:ne,axis:new _(+(F.x===ve),+(F.y===ve),+(F.z===ve)).normalize(),halfThickness:Math.min(F.x,F.y,F.z)/2,height:(ne.y-g.min.y)/Math.max(1e-6,g.max.y-g.min.y)}}),P=new oe;for(const[p,m]of Object.entries(e.attributes)){if(p==="skinIndex"||p==="skinWeight")continue;const M=new Float32Array(k.length*m.itemSize);k.forEach((C,R)=>{for(let F=0;F<m.itemSize;F++)M[R*m.itemSize+F]=m.getComponent(C,F)}),P.setAttribute(p,new go(M,m.itemSize))}return P.setAttribute("skinIndex",new wo(S,4)),P.setAttribute("skinWeight",new N(S.map((p,m)=>m%4===0?1:0),4)),P.setIndex(E),P.computeBoundingSphere(),{geometry:P,shards:T}}const Ie=r=>Math.max(0,Math.min(1,r)),Ua=r=>r*r*(3-2*r),Le=(r,e)=>{const t=Math.sin((r+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Lt=new _(0,1,0);function Ba(r,e,t,s,i,o,a,l=new X){const n=Ie((t-Le(e,1)*.04)/(.16+r.height*.08)),c=.42+r.height*.32,h=Ua(Ie((t-c)/.22));if(n<=0||h>=1)return l.identity();const d=Le(e,2)*Math.PI*2,w=.1+Le(e,3)*.3,b=new _(a.x+Math.cos(d)*w,o,a.z+Math.sin(d)*w),y=new _(Math.cos(d*3),0,Math.sin(d*3)),v=new O().setFromUnitVectors(i,y),f=1-(1-n)**2,x=new _(De.lerp(s.x,b.x,f),De.lerp(s.y,b.y,n*n),De.lerp(s.z,b.z,f)),k=new O().slerp(v,n);if(n>=1&&h<=0){const S=Le(e,1)*.04+.16+r.height*.08,E=Ie((t-S)/.09),g=Ie((t-c+.1)/.1);x.y+=Math.sin(E*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*g,k.premultiply(new O().setFromAxisAngle(Lt,Math.sin(t*150+e)*.16*g))}if(h>0){const S=Math.sin(h*Math.PI),E=S*.16;x.lerp(s,h),x.x+=Math.cos(d+h*Math.PI*1.5)*E,x.z+=Math.sin(d+h*Math.PI*1.5)*E,x.y+=S*.12,k.slerp(new O,h),k.premultiply(new O().setFromAxisAngle(Lt,S*1.4))}return l.makeRotationFromQuaternion(k).setPosition(x).multiply(new X().makeTranslation(-s.x,-s.y,-s.z))}const Ga=5,Oa=14;class xi extends Ia{constructor(){super();A(this,"shattered",new Map);A(this,"revivals",new Map);A(this,"litSwords",new Map);A(this,"crumbling",new WeakMap);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const s=t.find(o=>o.type===Oa),i=s&&this.actors.get(s.uid);i==null||i.root.traverse(o=>{o instanceof We&&this.shatter(o)})}renderFrame(t,...s){var o,a;for(const{monster:l,revival:n}of t){const c=(o=this.actors.get(l.uid))==null?void 0:o.root,h=this.revivals.get(l.uid);if(h&&(n===void 0||h.root!==c)&&this.finish(l.uid,h),n===void 0||!c)continue;const d=this.revivals.get(l.uid)??this.begin(l.uid,c);d.progress=n}const i=s[3];for(const{monster:l,swordAura:n}of t)this.lightSword(l.uid,n??0,i);for(const{monster:l,crumble:n}of t){const c=n===void 0||(a=this.actors.get(l.uid))==null?void 0:a.root;c&&(this.crumbling.has(c)||this.crumbling.set(c,Ko(c)),this.crumbling.get(c).value=n)}super.renderFrame(t,...s)}lightSword(t,s,i){var l;const o=(l=this.actors.get(t))==null?void 0:l.root;let a=this.litSwords.get(t);if(a&&a.root!==o&&(a.aura.dispose(),this.litSwords.delete(t),a=void 0),!a){const n=o&&s>0?Zo(o):void 0;if(!o||!n)return;a={root:o,aura:n,strength:0,at:i},this.litSwords.set(t,a)}a.strength=s>1?s:a.strength+(s-a.strength)*Math.min(1,(i-a.at)/1e3*Ga),a.at=i,a.aura.update(a.strength,i/1e3)}dispose(){for(const[t,s]of this.revivals)this.finish(t,s);for(const{aura:t}of this.litSwords.values())t.dispose();this.litSwords.clear();for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let s=this.shattered.get(t.geometry);return s||(s=Na(t),this.shattered.set(t.geometry,s)),s}begin(t,s){const i=[];s.traverse(l=>{l instanceof We&&i.push(l)});const o=i.map(l=>{const n=this.shatter(l),c=new We(n.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=n.geometry.boundingSphere.clone(),c.bind(new yo(n.shards.map(()=>new Wt),n.shards.map(()=>new X)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:n}}),a={root:s,progress:0,parts:o};return this.revivals.set(t,a),a}finish(t,s){for(const{body:i,loose:o}of s.parts)i.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:s,parts:i}){const o=t.getWorldPosition(new _),a=new X,l=new X,n=new X,c=new _,h=new _;for(const{body:d,loose:w,model:b}of i)b.shards.forEach((y,v)=>{a.multiplyMatrices(d.skeleton.bones[y.boneIndex].matrixWorld,d.skeleton.boneInverses[y.boneIndex]),l.multiplyMatrices(a,d.bindMatrix),c.copy(y.center).applyMatrix4(l),h.copy(y.axis).transformDirection(l);const f=o.y+y.halfThickness*l.getMaxScaleOnAxis();Ba(y,v,s,c,h,f,o,n),w.skeleton.bones[v].matrixWorld.multiplyMatrices(n,a)})}}export{xi as MapMonsterRenderer};

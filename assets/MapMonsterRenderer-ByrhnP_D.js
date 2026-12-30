var jt=Object.defineProperty;var $t=(i,e,t)=>e in i?jt(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var P=(i,e,t)=>$t(i,typeof e!="symbol"?e+"":e,t);import{m as oe}from"./BufferGeometryUtils-BqVmtMIa.js";import{p as Rt,m as Be}from"./assets-Bk54BOIk.js";import{n as $,r as se,k as Y,A as Je,a7 as ie,ar as It,i as W,ah as Le,ai as Q,b3 as Yt,S as Me,a as ne,F as N,ap as Jt,a9 as Lt,a1 as Qe,j as Qt,o as q,V as E,C as Ft,R as eo,t as ze,b4 as Ht,K as Nt,y as et,a_ as it,b5 as to,b6 as oo,a$ as so,z as Re,X as ao,aR as io,H as ce,b7 as Ut,a4 as Bt,ac as Gt,x as Ie,B as tt,a8 as ae,a2 as X,ag as O,I as G,a6 as $e,b8 as no,v as nt,f as rt,g as lt,Q as ro,al as lo,aj as ct,E as co,e as ht,m as Ye,d as dt,aN as ft,L as ho,q as fo,b9 as pt,$ as mt,aO as po,b as mo,ba as uo,M as Ge,bb as Ot,aX as Oe,aY as vo}from"./three.core-BVBp21D1.js";import{W as go}from"./three.module-CmVeo9uS.js";import{c as Vt,G as yo}from"./GLTFLoader-aapsuGZx.js";import{MeshoptDecoder as wo}from"./meshopt_decoder.module-BvwdjiD3.js";import{aC as xo,aD as Mo,aE as bo}from"./index-C5IqtRL3.js";import{l as So}from"./modelLoader-mQJYYbJn.js";import{M as Ao,a8 as Ae,a5 as Ve,a9 as Po,a1 as ko,aa as Co,ab as To,ac as ut,ad as Eo,ae as _o,_ as zo,$ as Ro,af as Io,ag as Lo,b as Fo,c as Ho,m as vt}from"./animationPlayback-CzILnDJZ.js";import{M as No}from"./modelSizing-1K0AbX5g.js";import{T as Uo}from"./TerrainDepthMask-DM6HPgni.js";import{M as Bo}from"./DungeonTerrainRenderer-CsjUJKWr.js";import"./index-Bl-ykKxh.js";import"./presentation-BhNiRJXa.js";import"./items-BCxx9rz1.js";import"./dungeonStones-CCt89z8F.js";import"./pickupPolicy-qxh_uBeo.js";import"./approachLessons-Di5sl-ut.js";import"./phaseECatalog-DmnN_TvZ.js";import"./visibility-BObN-EKX.js";import"./stone-BL0KL6pd.js";import"./audio-DnYvNdZg.js";import"./index-znP53Oen.js";import"./monsterLootV2-DC94JkHO.js";import"./chestPool-nEpqv-57.js";import"./chronoStriker-BOuZ2vvj.js";import"./shopCatalog-DUVLSfHW.js";import"./assetCache-D2Gsfk9N.js";import"./actorGrass-1WUA_KMG.js";const J=Math.PI*2,H=i=>{const e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ye(i,e,t=Me,a){const s=document.createElement("canvas");s.width=s.height=i;const o=s.getContext("2d");e(o,i);const n=new Ft(s);return n.colorSpace=t,n.wrapS=n.wrapT=eo,n.anisotropy=4,a==null||a.then(l=>{l&&(o.clearRect(0,0,i,i),e(o,i,l),n.needsUpdate=!0)}),n}function Go(i){return i==="forgotten-royal-tomb"?"royal-tomb-enhanced":`${i==="forgotten-arcane-library"?"star-eater-observatory":i}-enhanced`}function Dt(i,e,t){i.fillStyle="#5b5566",i.fillRect(0,0,e,e),t&&i.drawImage(t,t.width/2,0,t.width/2,t.height/2,0,0,e,e)}function Wt(i,e){const t=e/2,a=(s,o)=>[t+Math.sin(s)*o*e,t-Math.cos(s)*o*e];i.beginPath();for(const s of[.335,.25,.075])i.moveTo(t+s*e,t),i.arc(t,t,s*e,0,J);for(let s=0;s<=7;s++){const o=a(s*3*J/7,.25);s?i.lineTo(...o):i.moveTo(...o)}for(let s=0;s<14;s++){const o=(s+.5)*J/14,n=.035+H(s)*.02;i.moveTo(...a(o,.268)),i.lineTo(...a(o,.318)),i.moveTo(...a(o-n,.3-H(s+20)*.02)),i.lineTo(...a(o+n,.285+H(s+40)*.02)),s%3===0&&(i.moveTo(...a(o+n,.318)),i.lineTo(...a(o,.3)))}}const Oo=(i,e,t)=>{Dt(i,e,t);const a=e/2;for(let o=0;o<34;o++){const n=H(o+100)*J,l=Math.pow(H(o+140),1.5)*.27*e,r=(.025+H(o+180)*.07)*e,c=a+Math.cos(n)*l,d=a+Math.sin(n)*l,h=i.createRadialGradient(c,d,0,c,d,r);h.addColorStop(0,"rgba(52,10,12,.42)"),h.addColorStop(.7,"rgba(44,9,12,.24)"),h.addColorStop(1,"rgba(40,8,12,0)"),i.fillStyle=h,i.fillRect(c-r,d-r,r*2,r*2)}const s=i.createRadialGradient(a,a,e*.2,a,a,e*.5);s.addColorStop(0,"rgba(14,11,16,0)"),s.addColorStop(1,"rgba(14,11,16,.5)"),i.fillStyle=s,i.fillRect(0,0,e,e),i.lineJoin=i.lineCap="round";for(const[o,n,l]of[[1.6,.013,"rgba(255,244,232,.26)"],[-.8,.015,"rgba(12,9,14,.55)"],[0,.009,"rgba(8,5,9,.92)"]])i.save(),i.translate(o*e/512,o*e/512),i.strokeStyle=l,i.lineWidth=n*e,Wt(i,e),i.stroke(),i.restore()},Vo=(i,e)=>{i.fillStyle="#000",i.fillRect(0,0,e,e),i.lineJoin=i.lineCap="round";for(const[t,a,s]of[[.006,.03,"rgba(255,255,255,.4)"],[.0045,.006,"rgba(255,255,255,.9)"]])i.save(),i.shadowColor="#fff",i.shadowBlur=a*e,i.strokeStyle=s,i.lineWidth=t*e,Wt(i,e),i.stroke(),i.restore();for(let t=0;t<26;t++){const a=H(t+300)*e,s=H(t+340)*e,o=(.04+H(t+380)*.08)*e,n=i.createRadialGradient(a,s,0,a,s,o);n.addColorStop(0,"rgba(0,0,0,.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(a-o,s-o,o*2,o*2)}},Do=(i,e)=>{const t=i.createLinearGradient(0,0,0,e);t.addColorStop(0,"#ded9d2"),t.addColorStop(.3,"#aaa39b"),t.addColorStop(1,"#77695e"),i.fillStyle=t,i.fillRect(0,0,e,e);for(let s=0;s<260;s++){const o=H(s)*e,n=Math.pow(H(s+500),.7)*e,l=(.006+H(s+900)*.03)*e,r=(.02+H(s+1300)*.16)*e;i.fillStyle=[`rgba(158,84,40,${.1+H(s+7)*.26})`,`rgba(112,58,34,${.14+H(s+7)*.28})`,`rgba(20,16,16,${.1+H(s+7)*.25})`,`rgba(236,228,216,${H(s+7)*.3})`][s%4],i.beginPath(),i.ellipse(o,n,l,r,0,0,J),i.fill()}const a=i.createLinearGradient(0,0,0,e*.55);a.addColorStop(0,"rgba(96,18,16,.42)"),a.addColorStop(.5,"rgba(84,16,15,.26)"),a.addColorStop(1,"rgba(50,10,12,0)"),i.fillStyle=a,i.fillRect(0,0,e,e*.55)},Wo=(i,e)=>{const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)},gt=new Map;let Xo;const Xt=()=>Xo??(Xo={glow:ye(512,Vo),iron:ye(256,Do),spot:ye(64,Wo)});function qo(i){let e=gt.get(i);if(!e){const t=new Yt().loadAsync(Rt(`/models/dungeon/${Go(i)}/solid/atlas.webp`)).catch(()=>{});e={side:ye(512,Dt,Me,t),top:ye(512,Oo,Me,t)},gt.set(i,e)}return e}function yt(i,e,t,a,s){const n=t-e,l=[[1.03,0],[1.02,.3],[1,.72],[.955,1]],r=[],c=[],d=[],h=[],v=M=>{const f=J/8,x=(M%f+f)%f-f/2;return Math.cos(f/2)/Math.cos(x)};l.forEach(([M,f],x)=>{for(let k=0;k<=48;k++){const S=k%48,_=S/48*J,g=x>=2&&H(a+S*3.7)>.74?.03+H(a+S)*.035:0,u=i*v(_)*M*(1+(H(a+S*5.1+x)-.5)*.018-g*(x===3?1:.45)),T=e+n*f-(x===3?g*n*2.4:0);r.push(Math.sin(_)*u,T,Math.cos(_)*u),c.push(k/48*3,T*1.4+a*.13);const A=.42+f*.58;d.push(A,A,A)}});for(let M=0;M<l.length-1;M++)for(let f=0;f<48;f++){const x=M*49+f,k=x+48+1;h.push(x,x+1,k,k,x+1,k+1)}if(!s){const M=(l.length-1)*49,f=r.length/3;for(let x=0;x<48;x++){const k=r[(M+x)*3],S=r[(M+x)*3+2];r.push(k,r[(M+x)*3+1],S),c.push(k+.5,S+.5),d.push(1,1,1)}r.push(0,t,0),c.push(.5,.5),d.push(.35,.35,.35);for(let x=0;x<48;x++)h.push(f+x,f+(x+1)%48,f+48)}const b=new ne;b.setAttribute("position",new N(r,3)),b.setAttribute("uv",new N(c,2)),b.setAttribute("color",new N(d,3)),b.setIndex(h);const y=b.toNonIndexed();return y.computeVertexNormals(),y}function qt(i,e,t=0,a=0){return new Jt(i,32).rotateX(-Math.PI/2).translate(t,e,a)}function Ko(i,e,t,a,s){const o=.028+H(s)*.009,n=new Lt([[o*2.1,0],[o*1.75,.008],[o*1.12,.02],[o*1.02,a*.5],[o,a*.9],[o*.86,a],[o*.5,a-.008],[0,a-.01]].map(([r,c])=>new Qe(r,c)),14),l=[0,1,2,3].map(r=>{const c=H(s+r*3)*J,d=a*(.25+H(s+r*7)*.5);return new Qt(.0075+H(s+r)*.004,d,3,6).translate(Math.sin(c)*o,a-d/2-.012,Math.cos(c)*o)});return oe([n,...l].map(r=>r.toNonIndexed())).translate(i,t,e)}function Zo(){const i=[[0,0],[.011,.008],[.0155,.022],[.012,.042],[.0055,.062],[0,.08]],e=new Lt(i.map(([o,n])=>new Qe(o,n)),10),t=e.getAttribute("position"),a=[],s=new q;for(let o=0;o<t.count;o++){const n=t.getY(o)/.08;s.set(16773311).lerp(new q(16742946),Math.pow(n,1.3)),a.push(s.r,s.g,s.b)}return e.setAttribute("color",new N(a,3))}const jo=[5055592,6956152,9183044,11015183],wt=0,$o=4022642,xt=10721940,Pe=.07,ke=.13,Mt=[[-.31,-.29,.19],[-.36,-.21,.11],[.32,-.3,.15],[-.33,.28,.13],[.33,.27,.2],[.26,.34,.1]];function Yo(i){const e=new $,t=qo(i),{glow:a,spot:s}=Xt(),o=new se({color:xt,map:t.side,bumpMap:t.side,bumpScale:1.4,vertexColors:!0,roughness:.95}),n=new se({color:xt,map:t.top,bumpMap:t.top,bumpScale:2,roughness:.88,emissive:wt,emissiveMap:a}),l=new se({color:4863283,roughness:.5}),r=new Y({vertexColors:!0}),c=new Y({map:s,color:0,transparent:!0,opacity:.6,depthWrite:!1}),d=new Y({map:s,color:16747066,transparent:!0,opacity:.2,depthWrite:!1,blending:Je}),h=(y,M)=>{const f=new W(y,M);return e.add(f),f};h(new ie(1.24,1.24).rotateX(-Math.PI/2).translate(0,.003,.03),c),h(oe([yt(.5,0,Pe,11,!1),yt(.415,Pe-.004,ke,47,!0)]),o),h(qt(.388,ke-.002),n),h(oe(Mt.map(([y,M,f],x)=>Ko(y,M,Math.hypot(y,M)>.4?Pe-.004:ke-.004,f,x*11+3))),l);const v=Zo(),b=Mt.map(([y,M,f])=>{const x=(Math.hypot(y,M)>.4?Pe:ke)+f-.016,k=h(v,r);k.position.set(y,x,M);const S=h(new ie(.3,.3),d);return S.position.set(y,x+.03,M),S.rotation.x=-.7,{mesh:k,light:S}});return{root:e,update({altar:y},M){if(!y)return;const f=y.active&&!y.sealed;n.emissive.setHex(y.sealed?$o:y.active?jo[Math.max(0,Math.min(3,y.level))]:wt),n.emissiveIntensity=f?1.15+y.level*.3+Math.sin(M/420)*.25:.6,b.forEach(({mesh:x,light:k},S)=>{x.visible=k.visible=f;const _=Math.sin(M/83+S*2.1)*.1+Math.sin(M/37+S*5.3)*.06;x.scale.set(1-_*.4,1+_,1-_*.4),x.rotation.z=Math.sin(M/310+S*1.7)*.09,k.scale.setScalar(1+_*.6)})}}}const bt=.5,Jo=.27,Ce=[-1,0,1].flatMap(i=>(i?[-1,0,1]:[-1.45,-.5,.5,1.45]).map(e=>({x:e*(i?.28:.25),z:i*Jo}))),Qo=new It(new E(0,1,0),0);function es(){const i=new $,{iron:e,spot:t}=Xt(),a=new se({map:e,bumpMap:e,bumpScale:1.6,roughness:.5,metalness:.1,clippingPlanes:[Qo]}),s=new se({map:e,color:11576216,roughness:.85}),o=new Y({color:394503}),n=new Y({map:t,color:0,transparent:!0,opacity:.75,depthWrite:!1});i.add(new W(oe(Ce.map(({x:r,z:c})=>new ie(.25,.25).rotateX(-Math.PI/2).translate(r,.002,c))),n)),i.add(new W(oe(Ce.map(({x:r,z:c})=>qt(.07,.005,r,c))),o)),i.add(new W(oe(Ce.map(({x:r,z:c},d)=>new Le(.072,.013,5,12).rotateX(-Math.PI/2).rotateY(d).translate(r,.006,c))),s));const l=new W(oe(Ce.map(({x:r,z:c},d)=>{const h=bt*(.84+H(d+60)*.16);return new Q(.064,h,4,1).toNonIndexed().rotateY(.4+H(d+80)*1.2).translate(0,h/2,0).rotateX((H(d+20)-.5)*.14).rotateZ((H(d+40)-.5)*.14).translate(r,0,c)})),a);return l.geometry.computeVertexNormals(),i.add(l),{root:i,update({spikes:r}){r&&(l.position.set(r.shiver*.008,(r.rise-1)*bt,0),l.visible=r.rise>0)}}}const ts={2:[0,0,.16,.16,.16,.17,.16,.14,.14,.14,.14],3:[0,0,0,0,0,.14,.15,.15,.15,.15,.15],4:[0,0,0,.01,.06,.15,.22,.25,.25,.25,.25],5:[0,.01,.01,.07,.07,.14,.23,.26,.29,.31,.33],6:[0,0,.09,.36,.6,.66,.68,.68,.68,.68,.68],7:[0,0,.07,.3,.5,.55,.55,.55,.55,.55,.55],8:[0,0,.01,.08,.21,.35,.45,.46,.46,.46,.46],9:[0,0,0,0,0,.19,.17,.17,.17,.17,.17],10:[0,0,.09,.4,.77,1.03,1.15,1.21,1.22,1.22,1.22],12:[0,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07,-.07],13:[0,-.11,-.1,-.11,-.11,-.11,-.11,-.11,-.11,-.11,-.11],16:[0,0,.01,.16,.43,.69,.86,.89,.88,.88,.88],19:[0,0,0,.02,.07,.11,.14,.14,.14,.14,.14],20:[0,-.09,-.09,-.1,-.1,-.1,-.1,-.1,-.09,-.09,-.09],22:[0,0,.01,.12,.32,.51,.64,.66,.66,.66,.66],24:[0,0,0,0,0,.08,.19,.18,.19,.19,.19],31:[0,0,0,0,.01,.1,.08,.08,.08,.08,.08],33:[0,0,.06,.25,.44,.6,.77,.89,.9,.9,.9],35:[0,-.11,-.12,-.11,-.11,-.11,-.1,-.1,-.1,-.1,-.1],37:[0,0,0,.12,.12,0,0,.13,.14,.14,.14],38:[0,.01,.01,.06,.08,.09,.12,.12,.12,.12,.12],41:[0,0,.07,.31,.53,.59,.62,.62,.62,.62,.62],43:[0,0,.2,.79,1.33,1.63,1.86,1.99,2,2,2],44:[0,0,-.01,-.03,-.04,-.06,-.08,-.09,-.11,-.12,-.12],45:[0,0,.07,.29,.49,.52,.56,.59,.59,.59,.59],51:[0,.16,.43,.45,.51,.74,.91,.91,.91,.91,.91],52:[0,.03,.04,.18,.22,.25,.32,.37,.37,.37,.37],53:[0,.08,.03,.14,.16,.17,.28,.61,.63,.63,.63],54:[0,0,.03,.33,.42,.45,.51,.55,.55,.55,.55],55:[0,.01,.01,.06,.08,.15,.39,.39,.39,.39,.39],56:[0,.23,.43,.46,.55,.68,.95,.95,.95,.95,.95],57:[0,0,0,0,0,.05,.17,.36,.36,.36,.36],58:[0,0,0,.1,.15,.1,.12,.12,.12,.12,.12],64:[0,.2,.18,.17,.31,.34,.36,.36,.35,.35,.36],71:[0,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13,-.13],75:[0,0,0,0,0,0,-.05,-.07,-.08,-.09,-.09],76:[0,.08,.01,0,0,0,0,0,0,0,0],79:[0,.01,.09,.11,.07,.03,.02,.02,.02,.02,.02],80:[0,.02,.03,.11,.31,.32,.4,.44,.47,.49,.49],81:[0,.01,.12,.26,.38,.08,.09,.04,.04,.04,.04],84:[0,.01,.02,.04,.11,.18,.27,.32,.34,.34,.34],89:[0,0,.03,.2,.43,.59,.66,.68,.68,.68,.68],91:[0,.01,.02,0,.04,.09,.18,.25,.29,.3,.31],93:[0,.03,.1,.17,0,0,0,0,0,0,0],95:[0,-.07,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],100:[0,0,0,0,-.01,-.04,-.09,-.11,-.12,-.13,-.14],101:[.04,0,.05,.1,.1,.06,.03,.04,.04,.04,.04],102:[0,0,0,0,0,0,0,.07,.12,.12,.12],103:[0,0,0,0,.01,.02,.02,.05,.07,.08,.09],105:[0,0,0,0,.03,.07,.12,.13,.22,.24,.27],106:[0,.04,.14,.4,.34,.07,.12,.12,.12,.12,.12],107:[0,.02,.08,.14,.16,.11,-.01,-.1,-.12,-.13,-.13],108:[0,0,.04,.2,.35,.41,.41,.41,.41,.41,.41],109:[0,.01,.01,.01,.02,.22,.59,.59,.59,.59,.59],112:[0,.01,.18,.35,.11,.02,.02,.02,.03,.03,.03],113:[0,.01,.02,0,.07,.14,.28,.4,.46,.48,.49],114:[.02,.03,.03,.04,.06,.07,.07,.07,.07,.07,.07],115:[0,0,0,0,.03,.07,.13,.15,.15,.15,.15],117:[0,0,0,0,.05,.14,.55,.79,.84,.85,.87],118:[.07,.02,.04,.04,.02,0,0,0,0,0,0],119:[0,0,0,0,.04,.1,.18,.26,.29,.3,.3],120:[0,0,0,0,.05,.12,.44,.68,.73,.74,.77],122:[0,.01,.05,.12,.15,.15,.23,.21,.2,.2,.2],124:[0,.09,.04,-.02,-.04,-.05,-.07,-.08,-.09,-.1,-.1],125:[0,.01,.02,0,.06,.13,.24,.35,.4,.41,.42],127:[0,.01,.02,0,.09,.18,.34,.49,.56,.58,.6],129:[0,0,0,0,.03,.07,.12,.13,.14,.14,.16],131:[0,.02,.04,.01,.11,.22,.4,.56,.64,.65,.67],132:[0,0,0,0,.01,.24,.64,.68,.68,.68,.68],133:[0,0,0,0,.04,.07,.13,.15,.16,.16,.16],135:[.07,.09,.15,.23,.29,0,0,0,0,0,0],137:[0,0,0,0,.03,.05,.06,.06,.07,.07,.07],138:[0,.01,.02,0,.07,.14,.27,.4,.46,.48,.49],140:[0,0,0,0,.04,.08,.15,.22,.25,.25,.26],141:[.02,0,.03,.23,.4,.46,.42,.41,.41,.41,.41],142:[0,.01,.02,0,.07,.14,.26,.38,.44,.45,.47],143:[0,0,.16,.19,.2,.23,.08,0,0,0,0],145:[0,0,0,0,.03,.06,.11,.12,.13,.13,.15],146:[0,0,.09,.35,.51,.53,.53,.53,.53,.53,.53],147:[0,.05,.2,.26,.21,.14,.07,.04,.04,.04,.04],148:[0,0,0,0,.03,.06,.11,.13,.31,.36,.4],149:[0,0,0,0,.03,.06,.1,.14,.38,.43,.48],150:[0,.01,.02,0,.06,.12,.22,.32,.37,.38,.39],153:[0,0,.02,.05,.08,.1,.11,.11,.11,.11,.11],162:[0,0,0,.02,.05,.07,.07,.07,.07,.07,.07],163:[0,.09,.11,.21,.25,.28,.37,.48,.48,.48,.48],164:[0,.12,.18,.3,.3,.34,.44,.46,.47,.47,.47],166:[0,0,0,0,.01,.13,.48,.48,.48,.48,.48],167:[0,0,.03,.1,.13,.15,.21,.33,.33,.33,.33],168:[0,.1,.09,.08,.12,.29,.57,.58,.58,.58,.58],169:[0,0,.01,.07,.11,.16,.28,.36,.37,.37,.37],170:[0,.01,.01,.03,.04,.06,.11,.2,.2,.2,.2],177:[0,0,0,0,0,0,.08,.2,.2,.2,.2],179:[0,.03,.04,.16,.19,.24,.37,.41,.41,.41,.41],181:[0,0,0,.06,.06,.04,.27,.3,.3,.3,.3],183:[0,0,0,0,0,.01,.21,.27,.27,.27,.27],186:[0,.06,.07,.07,.06,.06,.06,.06,.06,.06,.06],187:[0,.13,.35,.36,.36,.56,.88,.88,.88,.88,.88],188:[0,.02,.04,.11,.13,.14,.27,.28,.28,.28,.28],191:[0,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08,-.08],194:[0,0,.06,.14,.15,.21,.27,.27,.27,.27,.27],197:[0,.08,.09,.11,.12,.12,.13,.13,.13,.13,.13],198:[0,.08,.09,.1,.1,.1,.11,.11,.11,.11,.11],199:[0,0,0,0,.05,.05,.06,.07,.07,.07,.07],200:[0,.11,.16,.29,.34,.38,.46,.52,.53,.53,.53],201:[0,.06,.07,.1,.09,.21,.59,.61,.61,.61,.61],202:[0,0,0,0,0,.05,.38,.46,.46,.46,.46],203:[0,0,.01,.05,.06,.12,.29,.33,.33,.33,.33],204:[0,.02,.03,.05,.08,.08,.09,.09,.09,.09,.09],205:[0,.06,.09,.06,0,0,0,.01,.01,.01,.01],207:[0,0,0,.08,.13,.18,.41,.44,.44,.44,.44],208:[0,0,0,.1,.13,.16,.35,.39,.39,.39,.39],209:[0,0,0,.1,.15,.18,.35,.38,.38,.38,.38],210:[0,0,0,.07,.1,.16,.27,.3,.31,.31,.31],212:[0,.02,.03,.05,.08,.22,.41,.45,.45,.45,.45],213:[0,0,.01,.11,.11,.1,.09,.09,.09,.09,.09]},os=ts;function ss(i,e){const t=os[i];if(!t)return 0;const a=Math.max(0,Math.min(1,e))*(t.length-1),s=Math.min(t.length-2,Math.floor(a));return t[s]+(t[s+1]-t[s])*(a-s)}const as=Math.PI*1.5,is="YXZ";function ns(i,e){const t=e.sourceSize.y*e.scale*.5;return{lift:e.sourceSize.z*e.scale*.5,offsetX:t*Math.sin(i),offsetZ:t*Math.cos(i)}}const F=`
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
`;function rs(i,e){const t=i.lastIndexOf("}");return{vertexShader:`uniform vec4 uDepthRow; varying float vDepthZ;
`+i.slice(0,t)+`  vDepthZ = dot(uDepthRow, gl_Position);
`+i.slice(t),fragmentShader:`uniform float uHalf, uFeetZ; varying float vDepthZ;
`+e.replace("void main() {",`void main() {
    if (uHalf * (vDepthZ - uFeetZ) < 0.) discard;`)}}const he=F+`
  varying vec2 vPlace;
  void main() { vPlace = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0., .012, 0.), 1.); }
`,ls=F+`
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
`,cs=F+`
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
`,hs=F+`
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
`,ds=F+`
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
`,fs=F+`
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
`,St=F+`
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
`,At=F+`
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
`,ps=F+`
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
`,ms=F+`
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
`,De=F+`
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
`,We=F+`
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
`,us=F+`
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
`,vs=F+`
  varying vec3 vNormal; varying float vPop, vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 90.), back = pow(max(dot(n, normalize(vec3(.4, -.6, .3))), 0.), 3.);
    vec3 color = mix(vec3(.1, .2, .03), vec3(.42, .62, .12), rim) + vec3(.36, .5, .08) * back * .7 + vec3(.95, 1., .8) * shine;
    float skin = smoothstep(vPop * 1.1 - .15, vPop * 1.1, noise(n * 5.) + .001);
    gl_FragColor = vec4(color, clamp(.42 + rim * .5 + shine, 0., 1.) * skin * (1. - vPop * .6));
  }
`,gs=F+`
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
`,ys=F+`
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
`,ws=F+`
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
`,xs=F+`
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
`,Ms=F+`
  varying vec2 vPlace;
  void main() {
    float t = clamp((uT - .41) / .5, 0., 1.), r = length(vPlace), a = atan(vPlace.y, vPlace.x);
    float slot = a / 6.2831853 * 11. + (noise(vec3(vPlace * 6., 2.)) - .5) * .5, id = mod(floor(slot), 11.), reach = (.45 + .45 * hash(vec3(id, 3., 1.))) * ease(t / .3);
    float ray = exp(-pow((fract(slot) - .5) * r / .011, 2.)) * smoothstep(reach, reach - .18, r) * smoothstep(.06, .16, r);
    float wave = exp(-pow((r - ease(t) * .95) / .045, 2.)) * (1. - t) * .7;
    float life = step(.0001, t) * (1. - smoothstep(.35, 1., t));
    gl_FragColor = vec4(mix(vec3(1., .42, .1), vec3(1., .88, .6), ray * (1. - t)), clamp(ray * life + wave * step(.0001, t), 0., 1.) * smoothstep(1., .85, r));
  }
`,bs=F+`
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
`,Ss=F+`
  varying vec3 vNormal, vPlace; varying float vGone;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float rim = pow(1. - max(dot(n, v), 0.), 2.), shine = pow(max(dot(n, normalize(l + v)), 0.), 24.);
    float heat = exp(-pow((uT - .38) / .07, 2.)) * smoothstep(-.1, .15, vPlace.y);
    vec3 color = mix(vec3(.05, .015, .03), vec3(.26, .05, .08), max(dot(n, l), 0.)) + vec3(.8, .06, .1) * rim * .5 + vec3(1., .7, .65) * shine * .5 + vec3(1., .35, .15) * heat;
    gl_FragColor = vec4(color, 1. - smoothstep(.4, 1., vGone));
  }
`,As=F+`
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
`,Ps=F+`
  varying vec3 vNormal; varying float vLife;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float front = max(dot(n, v), 0.), rim = pow(1. - front, 2.);
    vec3 color = mix(vec3(.2, .2, .58), vec3(.74, .78, 1.), smoothstep(.45, .95, front)) + vec3(.55, .5, 1.) * rim * .4 + vec3(1.) * pow(max(dot(n, normalize(l + v)), 0.), 30.) * .35;
    gl_FragColor = vec4(color, smoothstep(0., .12, vLife) * (1. - smoothstep(.68, 1., vLife)) * presence());
  }
`,ks=F+`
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
`,Cs=F+`
  varying vec3 vNormal, vPlace; varying float vHeat;
  void main() {
    vec3 n = normalize(vNormal), v = toCamera(), l = normalize(vec3(-.45, .8, .5));
    float pits = fbm(vPlace * 1.4), lit = max(dot(n, l), 0.), shine = pow(max(dot(n, normalize(l + v)), 0.), 26.), rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 iron = mix(vec3(.10, .09, .085), vec3(.32, .29, .27), pits) * (.35 + 1.1 * lit) + vec3(.85, .82, .9) * shine * (.35 + .5 * pits);
    vec3 color = iron + vec3(.38, .16, .85) * rim * .7 + mix(vec3(.45, .12, 1.), vec3(.95, .8, 1.), clamp(vHeat, 0., 1.)) * vHeat * (.35 + pits);
    gl_FragColor = vec4(color, smoothstep(0., .07, uT));
  }
`,Ts=F+`
  varying vec2 vUv;
  void main() {
    vUv = uv - .5;
    vec4 eye = modelViewMatrix * vec4(facing(vec3(0., .56, .42)), 1.);
    eye.xy += position.xy * 1.5 * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,Es=F+`
  uniform vec3 uHot, uCool; varying vec2 vUv;
  void main() {
    float r = length(vUv) * 2., life = pow(clamp(1. - uT / .55, 0., 1.), 1.6), a = atan(vUv.y, vUv.x);
    float core = exp(-r * r * 70.) * 1.3, bloom = exp(-r * r * 9.) * .42;
    // Uneven glare, the way a lens smears a hard light.
    float glare = exp(-r * 5.5) * pow(noise(vec3(cos(a) * 6., sin(a) * 6., 3.)), 3.) * 1.6;
    gl_FragColor = vec4(mix(uCool, uHot, clamp(core + glare * .5, 0., 1.)), clamp((core + bloom + glare) * life, 0., 1.) * mix(1., .5, uCalm) * smoothstep(1., .8, r));
  }
`,_s=F+`
  varying vec2 vUv; varying vec3 vPlace;
  void main() {
    vUv = uv; vec3 p = position;
    // The stroke rises across the body.
    p.y = .55 + (uv.x - .5) * .4; vPlace = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(facing(p), 1.);
  }
`,zs=F+`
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
`,Kt={silence:{color:9063935,intensity:5,height:.9},freeze:{color:8376575,intensity:7,height:.7},poison:{color:8248122,intensity:4.5,height:.4},armorBreak:{color:16758896,intensity:3.2,height:.8},healBlock:{color:16726586,intensity:6,height:1},sleep:{color:8357631,intensity:2.5,height:.8},parry:{color:16761466,intensity:11,height:.65},counter:{color:16734762,intensity:9,height:.6}};function Rs(i,e){const t=Math.max(0,Math.min(1,e));return i==="parry"||i==="counter"?Math.min(1,t/.06)*Math.pow(1-t,3):Math.min(1,t/.18)*Math.min(1,(1-t)/.35)}const Z=-3;function Fe(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Is(){const i=Fe(71),e=[],t=[],a=[],s=[],o=[],n=(r,c,d,h,v,b)=>{const y=new ae(h*.72,h,d*.74,6,3).translate(0,d*.37,0),M=new Q(h*.72,d*.26,6,1).translate(0,d*.87,0),f=Math.atan2(c,r),x=i(),k=new X().makeRotationAxis(new E(Math.sin(f),0,-Math.cos(f)),v).multiply(new X().makeRotationY(i()*Math.PI));for(const S of[y,M]){const _=S.toNonIndexed().applyMatrix4(k),g=_.getAttribute("position");_.computeVertexNormals();const u=_.getAttribute("normal");for(let T=0;T<g.count;T+=3){const A=[0,0,0];for(let m=T;m<T+3;m++)A[0]+=g.getX(m)/3,A[1]+=g.getY(m)/3,A[2]+=g.getZ(m)/3;const p=i();for(let m=T;m<T+3;m++)e.push(g.getX(m),g.getY(m),g.getZ(m)),t.push(u.getX(m),u.getY(m),u.getZ(m)),a.push(r,0,c),s.push(A[0],A[1],A[2]),o.push(b,x,p)}_.dispose(),S.dispose()}};for(let r=0;r<9;r++){const c=r/9*Math.PI*2+i()*.35,d=Math.sin(c)>.35;n(Math.cos(c)*.36,Math.sin(c)*.34,(d?.34:.8)+i()*.22,.075+i()*.05,.12+i()*.2,i()*.07)}for(let r=0;r<12;r++){const c=i()*Math.PI*2,d=.44+i()*.14;n(Math.cos(c)*d,Math.sin(c)*d,.12+i()*.17,.03+i()*.03,.35+i()*.4,.05+i()*.1)}const l=new ne;return l.setAttribute("position",new N(e,3)),l.setAttribute("normal",new N(t,3)),l.setAttribute("aBase",new N(a,3)),l.setAttribute("aCentre",new N(s,3)),l.setAttribute("aInfo",new N(o,3)),l}function Ls(){const i=Fe(97),e=[],t=[],a=[],s=[],o=.19;for(const[l,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=new tt(o,o,o*.8,2,2,2),d=c.toNonIndexed().translate(l*o,r*o,0),h=d.getAttribute("position"),v=d.getAttribute("normal");for(let b=0;b<h.count;b+=3){const y=[0,0,0],M=[i(),i(),i()];for(let f=b;f<b+3;f++)y[0]+=h.getX(f)/3,y[1]+=h.getY(f)/3,y[2]+=h.getZ(f)/3;for(let f=b;f<b+3;f++)e.push(h.getX(f),h.getY(f),h.getZ(f)),t.push(v.getX(f),v.getY(f),v.getZ(f)),a.push(...y),s.push(...M)}d.dispose(),c.dispose()}const n=new ne;return n.setAttribute("position",new N(e,3)),n.setAttribute("normal",new N(t,3)),n.setAttribute("aCentre",new N(a,3)),n.setAttribute("aInfo",new N(s,3)),n}function Fs(){const i=Fe(113),e=[],t=[],a=[],s=[],o=[],n=[[0,.43],[.17,.4],[.35,.37],[.36,.16],[.34,-.04],[.23,-.29],[0,-.5],[-.23,-.29],[-.34,-.04],[-.36,.16],[-.35,.37],[-.17,.4]],l=.035,r=[0,.42,.84,1],c=n.length,d=r.map((f,x)=>n.map(()=>x===1?[(i()-.5)*.11,(i()-.5)*.11]:[0,0])),h=(f,x)=>{const[k,S]=n[x%c],[_,g]=d[f][x%c],u=r[f];return new E(k*u+_,S*u+g,.11*(1-u*u))},v=(f,x,k,S)=>{const _=f.map(u=>new E(u.x,u.y,u.z-l)),g=(u,T,A,p)=>{const m=new E().subVectors(T,u).cross(new E().subVectors(A,u)).normalize();[u,T,A].forEach((w,C)=>{e.push(w.x,w.y,w.z),t.push(m.x,m.y,m.z),a.push(S.x,S.y,S.z),s.push(...k),o.push(p[C])})};for(let u=1;u<f.length-1;u++)g(f[0],f[u],f[u+1],[x[0],x[u],x[u+1]]),g(_[0],_[u+1],_[u],[x[0],x[u+1],x[u]]);for(let u=0;u<f.length;u++){const T=(u+1)%f.length;g(f[u],_[u],_[T],[x[u],x[u],x[T]]),g(f[u],_[T],f[T],[x[u],x[T],x[T]])}};for(let f=0;f<c;f+=2)v([h(0,0),h(1,f+2),h(1,f+1),h(1,f)],[0,r[1],r[1],r[1]],[i(),i(),i()],h(1,f+1).multiplyScalar(.6));let b=[],y=new E;for(let f=1;f<=c;f++)f%2&&(b=[i(),i(),i()],y=h(2,f+1).lerp(h(1,f+1),.4)),v([h(1,f),h(1,f+1),h(2,f+1),h(2,f)],[r[1],r[1],r[2],r[2]],b,y),v([h(2,f),h(2,f+1),h(3,f+1),h(3,f)],[r[2],r[2],1,1],b,y);const M=new ne;return M.setAttribute("position",new N(e,3)),M.setAttribute("normal",new N(t,3)),M.setAttribute("aCentre",new N(a,3)),M.setAttribute("aInfo",new N(s,3)),M.setAttribute("aRim",new N(o,1)),M}function Hs(){const i=[[-.1,.12],[.1,.12],[.1,.065],[-.025,-.065],[.1,-.065],[.1,-.12],[-.1,-.12],[-.1,-.065],[.025,.065],[-.1,.065]];return new Ut(new Bt(i.map(([t,a])=>new Qe(t,a))),{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.022)}function te(i,e,t){const a=new Gt,s=Fe(t);a.index=i.index;for(const o of["position","normal","uv"])i.getAttribute(o)&&a.setAttribute(o,i.getAttribute(o));return a.setAttribute("aSeed",new Ie(Float32Array.from({length:e*4},s),4)),a.setAttribute("aIndex",new Ie(Float32Array.from({length:e},(o,n)=>n/e),1)),a.instanceCount=e,a}function Ns(){const e=[],t=[],a=[];for(let o=0;o<=48;o++){const n=o/48,l=(n-.5)*Math.PI*1.15,r=Math.sin(n*Math.PI),c=.94,d=c-.03-.3*Math.pow(r,.8);for(const[h,v]of[[d,0],[c,1]])e.push(Math.sin(l)*h,0,Math.cos(l)*h),t.push(n,v);if(o<48){const h=o*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new ne;return s.setAttribute("position",new N(e,3)),s.setAttribute("uv",new N(t,2)),s.setIndex(a),s}class Us{constructor(e){P(this,"active",new Map);P(this,"idle",[]);P(this,"shown",new Set);P(this,"shapes",[]);P(this,"geometry");this.scene=e;const t=new ie(1,1),a=new ze(1,3),s=new Le(.052,.019,8,18);s.scale(1.45,1,1);const o=new Q(.042,.46,6),n=Hs();this.shapes.push(t,a,s,o,n),this.geometry={ice:Is(),ground:new ie(2,2).rotateX(-Math.PI/2),quad:t,smoke:te(t,16,5),sparks:te(t,90,11),snow:te(t,46,23),bubbles:te(a,22,31),chain:te(s,44,41),slash:Ns(),cross:Ls(),shield:Fs(),spikes:te(o,9,53),letters:te(n,3,61)}}build(e){const t={uT:{value:0},uToward:{value:new E(0,0,1)},uCalm:{value:0},uClock:{value:0},uHalf:{value:0},uFeetZ:{value:0},uDepthRow:{value:new Ht}},a=new $,s=[],o=(c,d,h,v,{own:b={},glow:y=!1,side:M=Re,depthWrite:f=!1,defines:x={}}={})=>{const k=new et({...v===Z?{vertexShader:d,fragmentShader:h}:rs(d,h),uniforms:{...t,...b},defines:x,transparent:!0,depthWrite:f,side:M,...y?{blending:so,blendSrc:oo,blendDst:it,blendSrcAlpha:to,blendDstAlpha:it}:{}}),S=new W(c,k);return S.frustumCulled=!1,S.userData.order=v,a.add(S),s.push(k),S},n=c=>({value:new q().setHex(c,ao)}),l=(c,d,h,v,b)=>o(this.geometry.smoke,ps,ms,b,{own:{uDark:n(c),uLight:n(d),uStrength:{value:v}},defines:{SMOKE_SHAPE:String(h)}}),r=(c,d,h,v)=>o(this.geometry.sparks,De,We,v,{own:{uHot:n(c),uCool:n(d)},glow:!0,defines:{SPARK_SHAPE:String(h)}});return e==="freeze"?(o(this.geometry.ground,he,ls,Z),o(this.geometry.ice,St,At,1,{side:io}),o(this.geometry.ice,St,At,2,{side:ce}),l(9417932,15267583,0,.3,3),o(this.geometry.snow,De,We,4,{own:{uHot:n(16777215),uCool:n(10475775)},glow:!0,defines:{SPARK_SHAPE:"2"}})):e==="poison"?(o(this.geometry.ground,he,cs,Z),l(1385487,6130220,1,.62,2),o(this.geometry.bubbles,us,vs,3,{side:ce})):e==="silence"?(o(this.geometry.ground,he,hs,Z,{glow:!0}),l(722707,3810656,2,.55,1),o(this.geometry.chain,ks,Cs,2,{side:ce,depthWrite:!0}),r(14928127,6958041,3,3)):e==="armorBreak"?(o(this.geometry.ground,he,Ms,Z,{glow:!0}),o(this.geometry.shield,ws,xs,2,{side:Re,depthWrite:!0}),r(16773320,16747050,6,3)):e==="healBlock"?(o(this.geometry.ground,he,ds,Z,{glow:!0}),l(1180423,5903392,1,.5,1),o(this.geometry.cross,gs,ys,2,{side:ce,depthWrite:!0}),o(this.geometry.spikes,bs,Ss,3,{side:ce,depthWrite:!0}),r(11075512,13637680,5,4)):e==="sleep"?(o(this.geometry.ground,he,fs,Z),l(1711174,8357592,5,.34,1),o(this.geometry.snow,De,We,2,{own:{uHot:n(16777215),uCool:n(10132991)},glow:!0,defines:{SPARK_SHAPE:"4"}}),o(this.geometry.letters,As,Ps,3,{side:ce,depthWrite:!0})):e==="parry"?(l(4931640,10522492,3,.3,1),o(this.geometry.quad,Ts,Es,2,{own:{uHot:n(16774106),uCool:n(16751164)},glow:!0}),r(16774360,16742940,0,3)):(l(3813161,9074534,4,.4,-1),o(this.geometry.slash,_s,zs,2,{glow:!0}),r(16769712,16728594,1,3)),{cue:e,group:a,uniforms:t,materials:s}}update(e,t){var l,r,c,d;let a=this.active.get(e.key);if(!a){const h=this.idle.findIndex(v=>v.cue===e.cue);a=h>=0?this.idle.splice(h,1)[0]:this.build(e.cue),this.active.set(e.key,a)}this.shown.add(e.key);const{group:s,uniforms:o}=a;s.parent||this.scene.add(s),s.position.set(t.x,0,t.z),s.scale.setScalar(e.size);for(const h of s.children){const v=h.userData.order;h.renderOrder=t.renderOrder+v*.001,h.visible=v!==Z||e.half!=="front",v===Z&&h.position.set(((((l=e.ground)==null?void 0:l.x)??e.x)-e.x)/e.size,0,((((r=e.ground)==null?void 0:r.y)??e.y)-e.y)*t.rowDepth/e.size)}o.uT.value=Math.max(0,Math.min(1,e.progress)),o.uCalm.value=e.reducedMotion?1:0,o.uClock.value=e.clock??0,o.uHalf.value=e.half==="back"?-1:e.half==="front"?1:0,o.uFeetZ.value=t.z,o.uDepthRow.value.copy(t.depthRow);const n=o.uToward.value;n.set(((c=e.toward)==null?void 0:c.x)??0,0,(((d=e.toward)==null?void 0:d.y)??1)*t.rowDepth),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize()}prune(e){for(const[t,a]of this.active)if(!this.shown.has(t)&&(a.group.removeFromParent(),!e.has(t)))if(this.active.delete(t),this.idle.length<10)this.idle.push(a);else for(const s of a.materials)s.dispose();this.shown.clear()}warm(e,t){const a=Object.keys(Kt).map(o=>this.build(o)),s=new Nt;for(const{group:o}of a)s.add(o);e.compile(s,t);for(const o of a)o.group.removeFromParent(),this.idle.push(o)}dispose(){for(const e of[...this.active.values(),...this.idle]){e.group.removeFromParent();for(const t of e.materials)t.dispose()}this.active.clear(),this.idle.length=0;for(const e of[...Object.values(this.geometry),...this.shapes])e.dispose()}}const Te={bolt:{muzzleReach:.5,muzzleHeight:.5,hitHeight:.58,impactMs:260},cannonball:{muzzleReach:.62,muzzleHeight:.56,hitHeight:.66,impactMs:620},volley:{muzzleReach:.45,muzzleHeight:.45,hitHeight:.56,impactMs:260},arrow:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.58,impactMs:240},harpoon:{muzzleReach:.4,muzzleHeight:.5,hitHeight:.56,impactMs:260},shard:{muzzleReach:.3,muzzleHeight:.6,hitHeight:.58,impactMs:320},orb:{muzzleReach:.4,muzzleHeight:.6,hitHeight:.6,impactMs:340},star:{muzzleReach:.35,muzzleHeight:.5,hitHeight:.6,impactMs:340},fireball:{muzzleReach:.45,muzzleHeight:.6,hitHeight:.6,impactMs:360},flame:{muzzleReach:.45,muzzleHeight:.35,hitHeight:.5,impactMs:380}},j=i=>Math.max(0,Math.min(1,i)),z=(i,e)=>{const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Xe=220,ge=96,de=8,Bs=`
attribute vec4 aPlace; // centre, radius
attribute vec4 aLook;  // heat, opacity, seed, grey
varying vec2 vUv; varying vec4 vLook;
void main() {
  vUv = uv * 2. - 1.; vLook = aLook;
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.);
  view.xy += position.xy * 2. * aPlace.w;
  view.z += aPlace.w * .5;
  gl_Position = projectionMatrix * view;
}`,Gs=`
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
}`;function He(i){const e=[],t=[],a=[],s=new q;for(const[n,l]of i){const r=n.index?n.toNonIndexed():n;r.computeVertexNormals(),e.push(...r.attributes.position.array),t.push(...r.attributes.normal.array),s.setHex(l);for(let c=0;c<r.attributes.position.count;c++)a.push(s.r,s.g,s.b);r.dispose(),n.dispose()}const o=new ne;return o.setAttribute("position",new N(e,3)),o.setAttribute("normal",new N(t,3)),o.setAttribute("color",new N(a,3)),o}function Os(){const i=[[new ae(.017,.017,.36,8).rotateX(Math.PI/2).translate(0,0,-.27),13212258],[new Q(.042,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),14015458],[new ae(.024,.03,.05,8).rotateX(Math.PI/2).translate(0,0,-.14),8160397],[new ae(.022,.022,.02,8).rotateX(Math.PI/2).translate(0,0,-.45),3811869]];for(let e=0;e<3;e++){const t=new tt(.006,.058,.12).translate(0,.042,-.375);i.push([t.rotateZ(e*Math.PI*2/3),11680298])}return He(i).scale(1.25,1.25,1.15)}function Vs(){const i=[[new ae(.015,.015,.42,6).rotateX(Math.PI/2).translate(0,0,-.28),16050904],[new Q(.036,.12,4).rotateX(Math.PI/2).translate(0,0,-.06),16777215]];for(let e=0;e<3;e++)i.push([new tt(.006,.034,.11).translate(0,.03,-.43).rotateZ(e*Math.PI*2/3),16777215]);return He(i).scale(1.2,1.2,1.1)}function Ds(){const i=[[new ae(.018,.024,.5,7).rotateX(Math.PI/2).translate(0,0,-.34),15764074],[new Q(.04,.15,5).rotateX(Math.PI/2).translate(0,0,-.075),14677247]];for(const e of[-1,1])i.push([new Q(.018,.13,4).rotateX(-Math.PI/2).rotateY(e*.5).translate(e*.045,0,-.17),14677247]);return He(i).scale(1.2,1.2,1.1)}function Ws(){const i=new Bt;for(let e=0;e<10;e++){const t=e*Math.PI/5+Math.PI/2,a=e%2?.055:.13;i[e?"lineTo":"moveTo"](Math.cos(t)*a,Math.sin(t)*a)}return new Ut(i,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02)}function Xs(){return He([[new ze(.1,3),4868429],[new Le(.099,.007,6,28),1512986],[new ae(.02,.02,.012,10).translate(0,.099,0),1512986]])}const qs=new q(16777215);function Ks(){return new et({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:"varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vNormal2 = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-p.xyz); vTint = instanceColor; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vNormal2; varying vec3 vView; varying vec3 vTint; void main() { float facing = max(0.0, dot(normalize(vNormal2), normalize(vView))); float level = max(vTint.r, max(vTint.g, vTint.b)); float cover = pow(facing, 2.4) * sqrt(level); gl_FragColor = vec4(vTint / max(level, 0.001), 1.0);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * 0.75);
}`})}class Zs{constructor(e){P(this,"balls");P(this,"quarrels");P(this,"wakes");P(this,"arrows");P(this,"harpoons");P(this,"shards");P(this,"cores");P(this,"stars");P(this,"halos");P(this,"solids");P(this,"chips");P(this,"sparks");P(this,"puffs");P(this,"place");P(this,"look");P(this,"meshes");P(this,"clouds",[]);P(this,"matrix",new X);P(this,"turn",new O);P(this,"roll",new O);P(this,"size",new E);P(this,"tint",new q);const t=o=>new se({flatShading:!1,...o});this.balls=new G(Xs(),t({vertexColors:!0,metalness:.55,roughness:.42}),de),this.quarrels=new G(Os(),t({vertexColors:!0,metalness:.15,roughness:.55}),de),this.wakes=new G(new Q(.02,1,8,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),new Y({color:15327954,transparent:!0,opacity:.3,depthWrite:!1}),de),this.arrows=new G(Vs(),t({vertexColors:!0,metalness:.1,roughness:.6}),de),this.harpoons=new G(Ds(),t({vertexColors:!0,metalness:.15,roughness:.5}),de),this.shards=new G(new $e(1),t({metalness:.1,roughness:.18,flatShading:!0,emissive:2906746}),ge),this.cores=new G(new ze(1,2),new Y({color:16777215}),ge),this.stars=new G(Ws(),t({metalness:.2,roughness:.4,emissive:6965760}),de),this.halos=new G(new ze(1,3),Ks(),ge),this.chips=new G(new no(1),t({metalness:.2,roughness:.75,flatShading:!0}),ge),this.sparks=new G(new $e(1),new Y({color:16777215}),ge);const a=new ie(1,1),s=new Gt;s.index=a.index,s.setAttribute("position",a.attributes.position),s.setAttribute("uv",a.attributes.uv),this.place=new Ie(new Float32Array(Xe*4),4).setUsage(nt),this.look=new Ie(new Float32Array(Xe*4),4).setUsage(nt),s.setAttribute("aPlace",this.place),s.setAttribute("aLook",this.look),this.puffs=new W(s,new et({vertexShader:Bs,fragmentShader:Gs,transparent:!0,depthWrite:!1}));for(const o of[this.chips,this.sparks,this.arrows,this.shards,this.cores,this.stars,this.halos])o.setColorAt(0,this.tint.setHex(16777215));this.solids=[this.balls,this.quarrels,this.wakes,this.arrows,this.harpoons,this.shards,this.cores,this.stars,this.halos,this.chips,this.sparks],this.meshes=[...this.solids,this.puffs];for(const o of this.meshes)o.frustumCulled=!1,o.visible=!1,e.add(o)}update(e,t){for(const n of this.solids)n.count=0;this.clouds.length=0;let a;const s=t.splitZ??0,o=n=>!t.half||t.half==="back"==n.z<s;for(const n of e){const l=Te[n.kind];if(n.ageMs<0||n.ageMs>n.flightMs+l.impactMs)continue;const r=t.project(n.from.x,n.from.y),c=t.project(n.to.x,n.to.y),d=Math.hypot(c.x-r.x,c.z-r.z)||1,h=Math.min(l.muzzleReach,d*.45),v=new E((c.x-r.x)/d,0,(c.z-r.z)/d),b=new E(r.x,n.muzzleHeight??l.muzzleHeight,r.z).addScaledVector(v,h),y=new E(c.x,l.hitHeight,c.z).addScaledVector(v,-.12),M=y.clone().sub(b),f=M.length(),x=M.clone().divideScalar(f||1),k=n.ageMs/Math.max(1,n.flightMs),S=n.ageMs-n.flightMs,_=j(S/l.impactMs),g=!!n.reducedMotion;if(n.kind!=="bolt"&&n.kind!=="cannonball"){const u=this.spell(n,b,y,M,x,k,S,_,g,o);u&&u.intensity>((a==null?void 0:a.intensity)??0)&&(a=u);continue}if(S<0){const u=b.clone().addScaledVector(M,k);if(this.turn.setFromUnitVectors(new E(0,0,1),x),o(u))if(n.kind==="bolt"){this.turn.multiply(this.roll.setFromAxisAngle(new E(0,0,1),k*5)),this.add(this.quarrels,u,this.turn,1);const T=Math.min(.9,f*k-.3);T>0&&this.add(this.wakes,u.clone().addScaledVector(x,-.5),this.turn,this.size.set(1,1,T))}else this.add(this.balls,u,this.turn.multiply(this.roll.setFromAxisAngle(new E(1,0,0),k*11)),1)}if(n.kind==="cannonball"){this.muzzleSmoke(b,v,n.ageMs,g,o);for(let p=0;p<(g?6:34);p++){const m=(p+.5)/(g?6:34)*n.flightMs,w=n.ageMs-m;if(w<0||w>240)continue;const C=w/240,R=b.clone().addScaledVector(M,m/n.flightMs);R.y+=C*.1+(z(p,1)-.5)*(.04+C*.16),R.z+=(z(p,20)-.5)*.05,this.cloud(R,.045+z(p,21)*.06+C*.1,j(.75-C*5),(1-C)**1.6*(.2+z(p,22)*.3),p+.3,.42,o)}S>=0&&this.explode(y,_,g,o);const u=j(1-n.ageMs/90),T=S>=0?Math.pow(1-_,3):0,A=Math.max(u*9,T*14)*(g?.4:1);if(A>((a==null?void 0:a.intensity)??0)){const p=T*14>u*9?y:b;a={x:p.x,y:p.y+.25,z:p.z+.3,intensity:A}}}else S>=0&&this.splinter(y,x,_,g,o)}return this.commit(t.renderOrder),a}spell(e,t,a,s,o,n,l,r,c,d){const h=this.tint.set(e.color??"#ffffff").getHex(),v=new E(0,0,1),b=r*Te[e.kind].impactMs/1e3,y=l<0,M=t.clone().addScaledVector(s,Math.min(1,n));if(e.kind==="arrow"||e.kind==="harpoon"||e.kind==="volley"){const g=e.kind==="arrow"?this.arrows:e.kind==="harpoon"?this.harpoons:this.quarrels,u=e.kind==="volley"?3:1,T=new E(-o.z,0,o.x);if(y)for(let A=0;A<u;A++){const p=n-A*.16;if(p<0)continue;const m=t.clone().addScaledVector(s,p).addScaledVector(T,(A-(u-1)/2)*.13);if(!d(m))continue;this.turn.setFromUnitVectors(v,o).multiply(this.roll.setFromAxisAngle(v,p*6+A)),this.add(g,m,this.turn,u>1?.72:1,e.kind==="arrow"?h:void 0);const w=Math.min(.8,s.length()*p-.3);w>0&&this.add(this.wakes,m.clone().addScaledVector(o,-.45),this.turn,this.size.set(.8,.8,w))}e.kind!=="volley"&&!c&&this.motes(e,t,s,h,12,d),y||this.splinter(a,o,r,c,d);return}if(e.kind==="shard"){if(y)for(let g=0;g<3;g++){const u=n-g*.1,T=t.clone().addScaledVector(s,u);if(u<0||!d(T))continue;T.y+=Math.sin(g*2.1)*.07,T.z+=Math.cos(g*2.1)*.05,this.turn.setFromUnitVectors(v,o).multiply(this.roll.setFromAxisAngle(v,u*9+g));const A=g?.7:1;this.add(this.shards,T,this.turn,this.size.set(.045*A,.045*A,.17*A),h)}if(c||this.motes(e,t,s,h,14,d),!y){for(let g=0;g<(c?4:12);g++){const u=this.thrown(a,g,b,2.1);if(!d(u))continue;this.turn.setFromAxisAngle(new E(z(g,14)-.5,z(g,15)-.5,.4).normalize(),g+b*12);const T=.032*(.6+z(g,17))*j((1-r)*3);this.add(this.shards,u,this.turn,this.size.set(T*.6,T*.6,T*1.9),h)}this.glow(a,.14+r*.22,h,(1-r)**2*.8,d)}return}if(e.kind==="orb"||e.kind==="star"){if(y&&d(M)){const g=c?1:1+Math.sin(e.ageMs/28)*.08;e.kind==="star"?(this.turn.setFromAxisAngle(new E(0,0,1),n*9).multiply(this.roll.setFromAxisAngle(new E(0,1,0),Math.sin(n*6)*.5)),this.add(this.stars,M,this.turn,1.15,h)):this.add(this.cores,M,this.turn.identity(),.055*g,this.tint.set(h).lerp(qs,.75).getHex()),this.glow(M,.17*g,h,1,d);for(let u=1;u<(c?3:8);u++){const T=n-u*.055;T>0&&this.glow(t.clone().addScaledVector(s,T),.15*(1-u/9),h,.55*(1-u/9),d)}}c||this.motes(e,t,s,h,16,d),y||(this.glow(a,.16+(1-(1-r)**3)*.3,h,(1-r)**1.6,d),c||this.scatter(a,o.clone().multiplyScalar(-.8),b,r,16,2,d,[h,16777215]));return}const f=e.kind==="flame",x=c?10:f?60:30,k=f?e.flightMs+130:e.flightMs,S=f?e.flightMs:1;for(let g=0;g<x;g++){const u=(g+.5)/x*k,T=e.ageMs-u,A=f?e.flightMs+90:210;if(T<0||T>A)continue;const p=T/A,m=f?Math.min(1,T/S):u/e.flightMs,w=t.clone().addScaledVector(s,m),C=f?.02+m*.16:.05+p*.06;w.x+=(z(g,1)-.5)*C,w.y+=(z(g,2)-.5)*C+p*.08,w.z+=(z(g,3)-.5)*C,this.cloud(w,f?.045+m*.12+z(g,4)*.03:.1*(1-p*.5),j(1.05-p*(f?.75:1.1)),(1-p)**.8*.85,g+.2,.3,d)}if(!f&&y)for(let g=0;g<5;g++){const u=M.clone();u.x+=(z(g,5)-.5)*.07,u.y+=(z(g,6)-.5)*.07,this.cloud(u,.11,1,.95,g+.6,.3,d)}if(!y){const g=1-(1-r)**3;for(let u=0;u<(c?5:14);u++){const T=u*2.399,A=(.06+z(u,8)*.2)*g,p=new E(a.x+Math.cos(T)*A,a.y-.12+z(u,7)*.3*g+r*.2,a.z+Math.sin(T)*A);this.cloud(p,.08+z(u,9)*.05+.05*g,j(1-r*1.5),(1-r)**1.3*.85,u+.9,.25,d)}c||this.scatter(a,new E,b,r,12,2.2,d)}const _=(y?5:8*(1-r)**2)*(c?.4:1);return{x:M.x,y:M.y+.2,z:M.z+.3,intensity:_}}motes(e,t,a,s,o,n){for(let l=0;l<o;l++){const r=(l+.5)/o,c=e.ageMs-r*e.flightMs;if(c<0||c>260)continue;const d=c/260,h=t.clone().addScaledVector(a,r);h.x+=(z(l,30)-.5)*.12,h.y+=(z(l,31)-.5)*.14-d*.06,h.z+=(z(l,32)-.5)*.1,this.glow(h,.032*(1-d*.6),s,1-d,n)}}glow(e,t,a,s,o){s>.01&&o(e)&&this.add(this.halos,e,this.turn.identity(),t,this.tint.set(a).multiplyScalar(s).getHex())}muzzleSmoke(e,t,a,s,o){const n=a/420;if(n>=1)return;const l=1-Math.pow(1-n,3),r=new E(-t.z,0,t.x);for(let c=0;c<(s?4:12);c++){const d=e.clone().addScaledVector(t,.02+(.1+z(c,2)*.38)*l).addScaledVector(r,(z(c,3)-.5)*.34*l);d.y+=(z(c,4)-.4)*.2*l+n*.16,this.cloud(d,.06+z(c,5)*.04+.12*l,j(1-a/90),.85*(1-n),c,.36+z(c,6)*.16,o)}}explode(e,t,a,s){const o=1-Math.pow(1-t,4),n=a?8:26;for(let r=0;r<n;r++){const c=r*2.399,d=z(r,7),h=(.12+z(r,8)*.34)*o,v=new E(e.x+Math.cos(c)*h,e.y-.22+d*.5*o+t*.3,e.z+Math.sin(c)*h);this.cloud(v,.09+z(r,9)*.06+.11*o,j(.98-t*(2.4+d*1.4)),Math.min(1,(1-t)*1.5)*.9,r+.7,.2+z(r,10)*.18,s)}const l=t*Te.cannonball.impactMs/1e3;this.debris(e,l,t,a?5:16,2.6,[3091242,5720122],.03,s),a||this.scatter(e,new E,l,t*2.2,14,3.4,s)}splinter(e,t,a,s,o){const n=a*Te.bolt.impactMs/1e3,l=t.clone().multiplyScalar(-1.5);this.debris(e,n,a,s?3:9,1.5,[10119740,7030054],.022,o,l),s||this.scatter(e,l,n,a*1.5,8,1.7,o);for(let r=0;r<4;r++){const c=e.clone().addScaledVector(t,-.06-z(r,11)*.16*a);c.x+=(z(r,12)-.5)*.2*a,c.y+=(z(r,13)-.4)*.22*a,this.cloud(c,.05+.08*a,0,(1-a)*.4,r+.1,.72,o)}}debris(e,t,a,s,o,n,l,r,c){for(let d=0;d<s;d++){const h=this.thrown(e,d,t,o,c);if(!r(h))continue;this.turn.setFromAxisAngle(new E(z(d,14)-.5,z(d,15)-.5,.4).normalize(),d+t*(9+z(d,16)*14));const v=l*(.6+z(d,17))*j((1-a)*3);this.add(this.chips,h,this.turn,this.size.set(v,v*.7,v*1.7),n[d%n.length])}}scatter(e,t,a,s,o,n,l,r=[16757575,16773312]){if(!(s>=1))for(let c=0;c<o;c++){const d=this.thrown(e,c+40,a,n,t);if(!l(d))continue;const h=d.clone().sub(this.thrown(e,c+40,Math.max(0,a-.02),n,t));h.lengthSq()<1e-8&&h.set(0,1,0),this.turn.setFromUnitVectors(new E(0,0,1),h.normalize());const v=.009*(1-s);this.add(this.sparks,d,this.turn,this.size.set(v,v,.055*(1-s*.6)),r[c%3?0:1])}}thrown(e,t,a,s,o){const n=t*2.399,l=s*(.4+z(t,18)*.6),r=(1-Math.exp(-4*a))/4,c=new E(e.x+(Math.cos(n)*l+((o==null?void 0:o.x)??0))*r,e.y+l*z(t,19)*1.3*r-3.2*a*a,e.z+(Math.sin(n)*l+((o==null?void 0:o.z)??0))*r);return c.y=Math.max(.02,c.y),c}cloud(e,t,a,s,o,n,l){s>.01&&this.clouds.length<Xe&&l(e)&&this.clouds.push({at:e,radius:t,heat:a,alpha:s,seed:o,grey:n})}add(e,t,a,s,o){e.count>=e.instanceMatrix.count||(e.setMatrixAt(e.count,this.matrix.compose(t,a,typeof s=="number"?this.size.setScalar(s):s)),o!==void 0&&e.setColorAt(e.count,this.tint.setHex(o)),e.count++)}commit(e){for(const t of this.solids)t.visible=t.count>0,t.renderOrder=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);this.clouds.sort((t,a)=>t.at.z-a.at.z),this.clouds.forEach((t,a)=>{this.place.setXYZW(a,t.at.x,t.at.y,t.at.z,t.radius),this.look.setXYZW(a,t.heat,t.alpha,t.seed,t.grey)}),this.place.needsUpdate=this.look.needsUpdate=!0,this.puffs.geometry.instanceCount=this.clouds.length,this.puffs.visible=this.clouds.length>0,this.puffs.renderOrder=e+.002}warm(e,t,a){for(const s of this.meshes)s.visible=!0;e.compile(a,t);for(const s of this.meshes)s.visible=!1}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e instanceof G&&e.dispose()}}const qe=7,Pt="#b46bff",js=.7,$s=.4,Ys=.35;function Ke(i,e){const t=document.createElement("canvas");t.width=i,t.height=i;const a=t.getContext("2d");a&&e(a,i);const s=new Ft(t);return s.colorSpace=Me,s}function Js(i,e){const t=e/2,a=e*.36;i.clearRect(0,0,e,e),i.translate(t,t),i.shadowColor=Pt,i.shadowBlur=e*.04,i.strokeStyle=Pt,i.lineWidth=e*.03,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ecd6ff",i.lineWidth=e*.012,i.beginPath(),i.arc(0,0,a,0,Math.PI*2),i.stroke();const s=a-e*.07,o=a+e*.12,n=e*.04,l=a+e*.01;for(let r=0;r<4;r++)i.save(),i.rotate(r*Math.PI/2),i.beginPath(),i.moveTo(0,-o),i.lineTo(n,-l),i.lineTo(0,-s),i.lineTo(-n,-l),i.closePath(),i.fillStyle="#a45cff",i.fill(),i.lineWidth=e*.01,i.strokeStyle="#f2e2ff",i.stroke(),i.restore()}function Qs(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e*.5,e*.68,e*.02,e*.5,e*.6,e*.42);t.addColorStop(0,"rgba(236,210,255,0.95)"),t.addColorStop(.35,"rgba(170,96,255,0.6)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e*.5,e*.04),i.bezierCurveTo(e*.62,e*.3,e*.9,e*.5,e*.72,e*.82),i.bezierCurveTo(e*.62,e*.98,e*.38,e*.98,e*.28,e*.82),i.bezierCurveTo(e*.1,e*.5,e*.38,e*.3,e*.5,e*.04),i.fill()}function ea(i,e){i.clearRect(0,0,e,e);const t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(190,120,255,0.55)"),t.addColorStop(.5,"rgba(120,50,220,0.22)"),t.addColorStop(1,"rgba(80,20,160,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}const Ze={transparent:!0,depthWrite:!1,blending:Je,toneMapped:!1};class ta{constructor(e){P(this,"fx",new Map);P(this,"textures");P(this,"markerGeometry",new ie(1,1).rotateX(-Math.PI/2));this.scene=e}ensureTextures(){return this.textures??(this.textures={marker:Ke(256,Js),wisp:Ke(128,Qs),glow:Ke(128,ea)}),this.textures}create(e){const t=this.ensureTextures(),a=new $,s=new W(this.markerGeometry,new Y({map:t.marker,...Ze}));s.position.y=.02;const o=new rt(new lt({map:t.glow,...Ze})),n=Array.from({length:qe},()=>new rt(new lt({map:t.wisp,...Ze})));a.add(s,o,...n),this.scene.add(a);let l=0;for(let c=0;c<e.length;c++)l=l*31+e.charCodeAt(c)>>>0;const r={group:a,marker:s,glow:o,wisps:n,phase:l%1e3/1e3};return this.fx.set(e,r),r}update(e,t){const a=this.fx.get(e)??this.create(e),{x:s,z:o,renderOrder:n,width:l,alpha:r,now:c}=t,d=Math.max(t.height,l*.95,.7),h=c/1e3+a.phase*10;a.group.visible=r>0,a.group.position.set(s,0,o);const v=Math.max(1.15,l*1.5),b=.8+.2*Math.sin(h*2.4);a.marker.scale.setScalar(v),a.marker.rotation.y=h*.5,a.marker.renderOrder=n-.6,a.marker.material.opacity=r*b*js,a.glow.position.set(0,d*.5,0),a.glow.scale.setScalar(Math.max(l,d)*1.7*(.95+.05*Math.sin(h*3))),a.glow.renderOrder=n-.5,a.glow.material.opacity=r*$s*(.6+.25*Math.sin(h*1.7)),a.wisps.forEach((y,M)=>{const f=.55+M%3*.12,x=(h*f+M/qe)%1,k=M/qe*Math.PI*2+h*.6,S=l*.36*(1-x*.35),_=Math.sin(Math.PI*x);y.position.set(Math.cos(k)*S,d*(.05+.95*x),Math.sin(k)*S*.5);const g=d*(.55+.4*_);y.scale.set(g*.85,g,1),y.material.rotation=Math.sin(h*3+M*1.7)*.18,y.material.opacity=r*Ys*Math.min(1,_*1.15),y.renderOrder=n+(Math.sin(k)>0?.5:-.4)})}prune(e,t){var a;for(const[s,o]of this.fx)if(!e.has(s)){if((a=t==null?void 0:t.get(s))!=null&&a.elite){o.group.visible=!1;continue}this.scene.remove(o.group),o.group.traverse(n=>{const l=n.material;l==null||l.dispose()}),this.fx.delete(s)}}dispose(){var e,t,a;this.prune(new Set),this.markerGeometry.dispose(),(e=this.textures)==null||e.marker.dispose(),(t=this.textures)==null||t.wisp.dispose(),(a=this.textures)==null||a.glow.dispose(),this.textures=void 0}}const we=.15,xe=.65,pe=new E(.299,.587,.114),oa=`ash-${we}-${xe}`;function sa(i){const e=i.onBeforeCompile;i.onBeforeCompile=(a,s)=>{e==null||e.call(i,a,s),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
const vec3 ashLuma = vec3(${pe.x}, ${pe.y}, ${pe.z});
vec3 ashGrade(vec3 c) { return mix(vec3(dot(c, ashLuma)), c, ${we.toFixed(3)}) * ${xe.toFixed(3)}; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance = ashGrade(totalEmissiveRadiance);`).replace("#include <map_fragment>",`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	sampledDiffuseColor.rgb = ashGrade(sampledDiffuseColor.rgb);
	diffuseColor *= sampledDiffuseColor;
#endif`)};const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>`${t.call(i)}|${oa}`,i.needsUpdate=!0}function aa(i){const e=i.r*pe.x+i.g*pe.y+i.b*pe.z;return i.clone().set((e+(i.r-e)*we)*xe,(e+(i.g-e)*we)*xe,(e+(i.b-e)*we)*xe)}const ia=.12;function kt(i){const e=i.filter(t=>t.duration>0);return e.find(t=>t.name==="Idle")??e.find(t=>t.name.toLowerCase()==="idle")}function na(i,e){return i===void 0?0:Math.max(0,Math.min(ia,(e-i)/1e3))}function ra(i){return Vt(i)}function Ct(i){i.traverse(e=>{const t=e;t.isSkinnedMesh&&t.skeleton.dispose()})}function la(i,e){const t=vt("attack",i.durationMs),a=Math.min(1,vt("attack",i.followUpAt)/Math.max(1,t)),s={...i,followUp:void 0,followUpAt:void 0,durationMs:i.followUpAt};return e<a?{inFollowUp:!1,progress:e/Math.max(1e-6,a),attack:s}:{inFollowUp:!0,progress:(e-a)/Math.max(1e-6,1-a),attack:s}}const ca=new It(new E(0,1,0),0),ha=[ca],da=new q("#4ddcff"),fa=new q("#ff3434"),Tt=new q("#fff2d8"),pa=new q("#8a1038"),je=[{},{gem:12109522},{gem:4892927},{gem:11689215},{gem:16773288,halo:!0}];let Et,_t;function ma(i,e,t){const a=je[Math.max(0,Math.min(je.length-1,Math.floor(t)))];if(a===je[0])return;const s=new $;s.name="chest-tier-ornaments",s.scale.setScalar(1/i.scale.x);const o=(l,r=1,c=!1)=>{const d=new se({color:l,emissive:l,emissiveIntensity:.9,metalness:.5,roughness:.3,transparent:r<1,opacity:r});return c&&(d.blending=Je),e.push({material:d,opacity:r,transparent:r<1,depthWrite:!c}),d};if(a.gem!==void 0){Et??(Et=new $e(.045));const l=new W(Et,o(a.gem));l.position.set(0,.27,.2),s.add(l)}let n;if(a.halo){_t??(_t=new Le(.4,.012,6,40)),n=new $;const l=new W(_t,o(16769658,.7,!0));l.rotation.x=Math.PI/2,n.add(l),n.position.y=.03,s.add(n)}return i.add(s),n}const Zt=No,ua=Math.sin(Zt),va=Math.cos(Zt),fe=Fo/Ho,ga=new Set;class ya{constructor(){P(this,"frameRow",Ao);P(this,"frameSin",ua);P(this,"frameCos",va);P(this,"canvas",document.createElement("canvas"));P(this,"renderer");P(this,"scene",new Nt);P(this,"camera",new ro(-.5,.5,.5,-.5,.01,100));P(this,"wallDepthMask",new Uo(this.scene));P(this,"eliteEffects",new ta(this.scene));P(this,"cueEffects",new Us(this.scene));P(this,"shotEffects",new Zs(this.scene));P(this,"clipToWorld",new X);P(this,"cueDepthRow",new Ht);P(this,"cuesWarmed",!1);P(this,"warmedVariants",new Set);P(this,"activeUids",new Set);P(this,"eliteUids",new Set);P(this,"activeChestUids",new Set);P(this,"actors",new Map);P(this,"chestActors",new Map);P(this,"models",new Map);P(this,"pendingModels",new Map);P(this,"floorKey");P(this,"floorTypes");P(this,"chestModel");P(this,"scavengerModel");P(this,"scavengerIdleClip");P(this,"scavengerLoading");P(this,"hookahModel");P(this,"hookahIdleClip");P(this,"hookahLoading");P(this,"hemisphereLight",new lo(14741503,5593419,2.1));P(this,"keyLight",new ct(16773334,2.7));P(this,"fillLight",new ct(7457262,1.2));P(this,"pointLights",Array.from({length:Bo},()=>new co(16777215,0)));P(this,"borrowedLamp");P(this,"pointPositions",[]);P(this,"disposed",!1);P(this,"ready",!1);this.canvas.dataset.monster3dLayer="true",this.canvas.className="monster-3d-layer",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new go({canvas:this.canvas,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Me,this.renderer.setSize(1,1,!1),this.scene.add(this.hemisphereLight,this.keyLight,this.keyLight.target,this.fillLight,this.fillLight.target,...this.pointLights),this.setLighting(),this.camera.up.set(0,1,0)}setLighting(e){const t=e??{hemisphere:{sky:14741503,ground:5593419,intensity:2.1},key:{color:16773334,intensity:2.7,direction:{x:-2.4,y:4.5,z:3.8}},fill:{color:7457262,intensity:1.2,direction:{x:2,y:1.4,z:-2}},points:[]};this.hemisphereLight.color.set(t.hemisphere.sky),this.hemisphereLight.groundColor.set(t.hemisphere.ground),this.hemisphereLight.intensity=t.hemisphere.intensity;for(const[a,s]of[[this.keyLight,t.key],[this.fillLight,t.fill]])a.color.set((s==null?void 0:s.color)??16777215),a.intensity=(s==null?void 0:s.intensity)??0,s&&a.position.set(s.direction.x,s.direction.y,s.direction.z).normalize().multiplyScalar(10);this.borrowedLamp=void 0,this.pointPositions=[],this.pointLights.forEach((a,s)=>{const o=t.points[s];a.intensity=(o==null?void 0:o.intensity)??0,o&&(a.color.set(o.color),a.distance=o.distance,a.decay=o.decay,this.pointPositions[s]=o.position)}),this.canvas.dataset.monster3dLighting=e?`terrain:${this.pointPositions.length}`:"studio"}async load(e,t){const a=this.loadModels(e),s=t?this.loadChestModel().catch(()=>{}):Promise.resolve();await Promise.all([a,s]),this.disposed||(this.warmCues(),this.ready=!0)}beginFloor(e,t,a){if(this.floorKey===e)return;this.floorKey=e,this.floorTypes=new Set(t);const s=new Map(a.map(o=>[o.uid,o.type]));for(const[o,n]of this.actors)s.get(o)!==n.type&&(this.releaseMonster(n),this.actors.delete(o));this.eliteUids.clear(),this.eliteEffects.prune(this.eliteUids),this.clearChestActors();for(const[o,n]of this.models)this.floorTypes.has(o)||(this.releaseModel(n.root),this.models.delete(o),this.warmedVariants.delete(o*2),this.warmedVariants.delete(o*2+1))}releaseModel(e){const t=new Set;e.traverse(a=>{const s=a;if(s.isMesh){s.geometry.dispose();for(const o of Array.isArray(s.material)?s.material:[s.material])for(const n of Object.values(o))n instanceof ht&&t.add(n)}});for(const a of t)a.dispose()}clearChestActors(){var e,t;for(const a of this.chestActors.values()){(e=a.mixer)==null||e.stopAllAction(),(t=a.mixer)==null||t.uncacheRoot(a.root),Ct(a.root),this.scene.remove(a.root);for(const s of a.materials)s.material.dispose()}this.chestActors.clear()}async loadModels(e){await Promise.all([...new Set(e)].map(t=>this.loadMonster(t)))}loadMonster(e){var o;if((o=this.floorTypes)==null||o.add(e),this.models.has(e))return Promise.resolve();const t=this.pendingModels.get(e);if(t)return t;const a=Be(e);if(!a)return Promise.resolve();const s=So(a).then(n=>{if(this.disposed||this.floorTypes&&!this.floorTypes.has(e))return;const l=n.scene;l.traverse(r=>{const c=r;if(!c.isMesh)return;c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const d=Array.isArray(c.material)?c.material:[c.material];for(const h of d){const v=h.map;v&&this.configureTexture(v)}}),this.models.set(a.gameMonsterId,{root:l,clips:n.animations,animationConfig:n.animationConfig,sizing:n.sizing})}).finally(()=>{this.pendingModels.delete(e)});return this.pendingModels.set(e,s),s}async loadChestModel(){const{root:e}=await this.loadPropModel("/assets/props/sun-seal-coffer.glb",.68,.46);this.disposed||(this.chestModel=e)}loadScavengerModel(){return this.scavengerModel?Promise.resolve():(this.scavengerLoading??(this.scavengerLoading=this.loadPropModel("/assets/props/scavenger.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.scavengerIdleClip=kt(t),this.scavengerModel=e)}).catch(()=>{this.scavengerLoading=void 0})),this.scavengerLoading)}hasScavengerModel(){return!!this.scavengerModel}loadHookahCompanionModel(){return this.hookahModel?Promise.resolve():(this.hookahLoading??(this.hookahLoading=this.loadPropModel("/assets/props/hookah-mystic.glb",.6,.86).then(({root:e,clips:t})=>{this.disposed||(this.hookahIdleClip=kt(t),this.hookahModel=e)}).catch(()=>{this.hookahLoading=void 0})),this.hookahLoading)}hasHookahCompanionModel(){return!!this.hookahModel}async loadPropModel(e,t,a){const s=await new yo().setMeshoptDecoder(wo).loadAsync(Rt(e)),o=new Ye().setFromObject(s.scene);if(o.isEmpty())throw new Error(`${e} contains no visible geometry`);const n=o.getSize(new E),l=Math.min(t/Math.max(n.x,n.z),a/n.y),r=o.getCenter(new E),c=new $;c.scale.setScalar(l);const d=new $;return d.name="prop-contents",d.position.set(-r.x,-o.min.y,-r.z),d.add(s.scene),c.add(d),c.traverse(h=>{const v=h;if(!v.isMesh)return;v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1;const b=v;b.isSkinnedMesh&&!b.boundingSphere&&(b.geometry.boundingSphere||b.geometry.computeBoundingSphere(),b.boundingSphere=b.geometry.boundingSphere.clone());const y=Array.isArray(v.material)?v.material:[v.material];for(const M of y){const f=M.map;f&&this.configureTexture(f)}}),{root:c,clips:s.animations}}hasChestModel(){return!!this.chestModel}ensureChestActor(e,t,a=0,s="abyssal-altar"){const o=this.chestActors.get(e);if(!o&&(t==="altar"||t==="spikes")){const{root:b,update:y}=t==="altar"?Yo(s):es(),M=[],f=new Set;b.traverse(k=>{const S=k.material;!S||f.has(S)||(f.add(S),M.push({material:S,opacity:S.opacity,transparent:S.transparent,depthWrite:S.depthWrite}))});const x={model:t,root:b,materials:M,updateGimmick:y};return this.chestActors.set(e,x),this.scene.add(b),x}const n=t==="scavenger"?this.scavengerModel:t==="hookah-companion"?this.hookahModel:this.chestModel;if(o||!n)return o;const l=t==="chest"?n.clone(!0):ra(n),r=[];l.traverse(b=>{const y=b;if(!y.isMesh)return;const f=(Array.isArray(y.material)?y.material:[y.material]).map(x=>{const k=x.clone();k.side=Re;const S="color"in k?k.color.clone():void 0;return r.push({material:k,opacity:k.opacity,transparent:k.transparent,depthWrite:k.depthWrite,color:S}),k});y.material=Array.isArray(y.material)?f:f[0]});let c;const d=t==="scavenger"?this.scavengerIdleClip:t==="hookah-companion"?this.hookahIdleClip:void 0;if(t!=="chest"&&d){c=new dt(l);const b=c.clipAction(d);b.setLoop(ft,1/0),b.play(),b.time=wa(e)*d.duration}const h=t==="chest"?ma(l,r,a):void 0,v={model:t,root:l,materials:r,mixer:c,spin:h,bob:t!=="chest"&&!c?l.getObjectByName("prop-contents")??void 0:void 0};return this.chestActors.set(e,v),this.scene.add(l),v}hasModel(e){return this.models.has(e)}prewarm(e){if(!this.ready||this.disposed)return;const t=[];for(const s of e){const o=xo(s),n=s.type*2+Number(o);if(this.warmedVariants.has(n))continue;const l=this.actors.get(s.uid);if((l==null?void 0:l.type)===s.type&&l.ash===o){this.warmedVariants.add(n);continue}const r=this.ensureActor(s.uid,s.type,o);r&&(t.push(r),this.warmedVariants.add(n))}if(!t.length)return;const a=[];for(const s of this.actors.values())t.includes(s)||!s.root.visible||(s.root.visible=!1,a.push(s.root));for(const s of t){s.root.visible=!0;for(const{material:o}of s.materials)for(const n of Object.values(o))n instanceof ht&&this.renderer.initTexture(n)}this.renderer.compile(this.scene,this.camera);for(const s of t)s.root.visible=!1,s.root.removeFromParent();for(const s of a)s.visible=!0}configureTexture(e){e.magFilter=ho,e.minFilter=fo,e.generateMipmaps=!0,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0}ensureActor(e,t,a=!1){const s=this.actors.get(e);if(s&&s.type===t&&s.ash===a)return s;const o=this.models.get(t),n=Be(t);if(!o){n&&this.loadMonster(t).catch(()=>{});return}if(!n)return;const l=new $,r=Vt(o.root),c=Ae(r,"upper_arm.L"),d=Ae(r,"upper_arm.R"),h=Ae(r,"forearm.L"),v=Ae(r,"forearm.R"),b=[];r.traverse(M=>{const f=M;if(!f.isMesh)return;const k=(Array.isArray(f.material)?f.material:[f.material]).map(_=>{var w,C;const g=_.clone();g.side=Re;const u=g,T=u.vertexColors&&!u.map,A=!u.vertexColors&&((w=u.map)==null?void 0:w.userData.mimeType)==="image/jpeg",p=!g.transparent&&g.opacity===1&&!g.alphaTest&&g.blending===pt&&!u.alphaMap&&(T||A);p&&(g.forceSinglePass=!0,g.blending=mt),a&&sa(g);let m="color"in g?u.color.clone():void 0;return a&&m&&!u.map&&(m=aa(m)),b.push({material:g,opacity:g.opacity,transparent:g.transparent,singlePassFade:p,depthWrite:g.depthWrite,color:m,emissive:u.vertexColors?(C=u.emissive)==null?void 0:C.clone():void 0}),g});f.material=Array.isArray(f.material)?k:k[0],f.frustumCulled=!1;const S=f;S.isSkinnedMesh&&!S.boundingSphere&&(S.geometry.boundingSphere||S.geometry.computeBoundingSphere(),S.boundingSphere=S.geometry.boundingSphere.clone())}),l.add(r);const y={type:t,ash:a,root:l,mixer:o.clips.length?new dt(l):void 0,actions:new Map,materials:b,activeClip:"",lastFrameAt:0,summonArms:c&&d?{left:c,right:d,leftBase:c.quaternion.clone(),rightBase:d.quaternion.clone()}:void 0,summonElbows:h&&v?{left:h,right:v,leftBase:h.quaternion.clone(),rightBase:v.quaternion.clone()}:void 0};return s&&this.releaseMonster(s),this.actors.set(e,y),this.scene.add(l),y}actionFor(e,t,a,s,o){var M,f,x,k,S;if(e.activeClip===a&&e.activeAction)return e.activeAction;const n=s==null?void 0:s.attackVariant;if(t==="summon"&&!(o&&((f=(M=this.models.get(e.type))==null?void 0:M.animationConfig.special)!=null&&f[o]))){e.activeClip!==a&&((x=e.mixer)==null||x.stopAllAction(),(k=e.mixer)==null||k.update(0),e.activeAction=void 0,e.activeClip=a);return}const l=t==="move"?"walk":t==="summon"?"attack":t==="ability"?"idle":t,r=this.models.get(e.type),c=o?(S=r==null?void 0:r.animationConfig.special)==null?void 0:S[o]:void 0,d=c?Ve((r==null?void 0:r.clips)??[],l,c,!0):void 0;if(c&&d&&e.mixer)return this.startAction(e,`special:${o}`,d,c,a);let v=t==="ability"?(s==null?void 0:s.abilityClip)==="spawn"?"spawn":"ability":t==="hit"&&(s==null?void 0:s.hitVariant)==="ability"?"hit_ability":t==="attack"&&n==="ability"?"attack_ability":t==="attack"&&n==="far"?"attack_far":t==="attack"&&n==="close"?"attack_close":l,b=(r==null?void 0:r.animationConfig[v])??(r==null?void 0:r.animationConfig[l]);if(!b)return;let y=Ve((r==null?void 0:r.clips)??[],l,b);if(!y&&v!==l&&(v=l,b=r==null?void 0:r.animationConfig[l],b&&(y=Ve((r==null?void 0:r.clips)??[],l,b))),!(!y||!e.mixer||!b))return this.startAction(e,v,y,b,a)}startAction(e,t,a,s,o){if(!e.mixer)return;let n=e.actions.get(t);return n||(n=e.mixer.clipAction(a),e.actions.set(t,n)),e.activeClip!==o&&(n.reset(),n.enabled=!0,n.setLoop(s.loop?ft:po,s.loop?1/0:1),n.clampWhenFinished=!s.loop,n.timeScale=s.playback_speed??1,Po(n,e.activeAction),e.activeAction=n,e.activeClip=o),n}applyMaterialState(e,t,a,s,o,n){var c;const l=t===1&&!a&&!s&&!o&&!n;if(l&&e.neutralMaterials)return;e.neutralMaterials=l;const r=n&&n.depth>.001?ha:null;for(const d of e.materials){const{material:h}=d;(((c=h.clippingPlanes)==null?void 0:c.length)??0)!==((r==null?void 0:r.length)??0)&&(h.clippingPlanes=r,h.needsUpdate=!0),h.opacity=d.opacity*t,h.transparent=d.transparent||t<.999,d.singlePassFade&&(h.blending=h.transparent?pt:mt),h.depthWrite=t>=.999&&d.depthWrite;const{color:v,emissive:b}=h;d.emissive&&(b.copy(d.emissive),o>0&&b.lerp(Tt,Math.min(.18,o*o*.18))),d.color&&v&&(v.copy(d.color),a?v.lerp(da,.55):s&&v.lerp(fa,.62),n&&n.tint>0&&v.lerp(pa,Math.min(.8,n.tint*.8)),o>0&&v.lerp(Tt,Math.min(.55,o*.5)))}}renderFrame(e,t,a,s,o,n,l,r=[],c,d=[],h=ga,v){var u,T;if(!this.ready)return;const b=t.projection??Mo;this.frameRow=b.rowScale,this.frameSin=Math.sin(b.pitch),this.frameCos=Math.cos(b.pitch),(this.canvas.width!==a||this.canvas.height!==s)&&this.renderer.setSize(a,s,!1);const y=t.width,M=t.height*this.frameRow,f=y/2,x=M/(2*this.frameSin),k=24;this.camera.left=-y/2,this.camera.right=y/2,this.camera.top=M/2,this.camera.bottom=-M/2,this.camera.position.set(f,this.frameSin*k,x+this.frameCos*k),this.camera.lookAt(f,0,x),this.camera.updateProjectionMatrix(),this.wallDepthMask.update(l,t,t.x-.5,t.y-.5-fe/this.frameSin);const{activeUids:S,eliteUids:_,activeChestUids:g}=this;S.clear(),_.clear(),g.clear();for(const A of e){const{monster:p,animation:m}=A,w=this.ensureActor(p.uid,p.type,!!A.ash);if(!w)continue;w.root.parent||this.scene.add(w.root),S.add(p.uid);const C=A.placement??(m?ko(m,o,n):void 0),R=m!=null&&m.knockback&&(C==null?void 0:C.kind)==="move"?"hit":(C==null?void 0:C.kind)??"idle",L=R==="attack"&&(m!=null&&m.followUp)?la(m,(C==null?void 0:C.progress)??0):void 0,re=R==="idle"?bo(p):L!=null&&L.inFollowUp?m==null?void 0:m.followUp:m==null?void 0:m.clip,me=R==="idle"?`idle:${re??""}`:`${R}:${(m==null?void 0:m.attackVariant)??(m==null?void 0:m.hitVariant)??(m==null?void 0:m.abilityClip)??""}:${re??""}:${(m==null?void 0:m.startedAt)??0}`,ee=R==="move"&&m?{x:m.to.x-m.from.x,y:m.to.y-m.from.y}:void 0,le=R==="move"&&!(m!=null&&m.keepFacing)&&ee&&(ee.x||ee.y)?ee:(m==null?void 0:m.monster.facing)??p.facing,U=Be(p.type),B=this.models.get(p.type),Ne=p.type===11,ot=Math.atan2(le.x,le.y)+Co(p.type),K=Ne&&B?ns(ot,B.sizing):void 0,st=(K==null?void 0:K.lift)??0,ue=(C==null?void 0:C.progress)??o/1e3%1,be=Math.max(0,Math.min(1,A.visibilityAlpha*((C==null?void 0:C.alpha)??1))),ve=p.size??1,at=p.x+((C==null?void 0:C.offsetX)??0)-t.x+ve/2,Se=(p.y+((C==null?void 0:C.offsetY)??0)-t.y+ve/2)*this.frameRow+fe;if(w.root.visible=be>0,w.root.position.set(at+((K==null?void 0:K.offsetX)??0),st,Se/this.frameSin+((K==null?void 0:K.offsetZ)??0)),w.root.renderOrder=Se,w.root.rotation.order=Ne?is:"XYZ",w.root.rotation.set(Ne?as:0,ot,0),p.type===119&&R==="move"){const I=1+.12*Math.sin(2*Math.PI*ue),D=1/Math.sqrt(I);w.root.scale.set(D,I,D)}else w.root.scale.setScalar(1);ve>1&&w.root.scale.multiplyScalar(ve);const Ue=this.actionFor(w,R,me,m,re),V=w.root.children[0];if(V==null||V.rotation.set(0,0,0),R==="summon"&&C&&w.summonArms&&!Ue){const I=To(C.progress);w.summonArms.left.quaternion.copy(w.summonArms.leftBase).multiply(new O().setFromAxisAngle(new E(0,0,1),I.left)),w.summonArms.right.quaternion.copy(w.summonArms.rightBase).multiply(new O().setFromAxisAngle(new E(0,0,1),I.right)),w.summonElbows&&(w.summonElbows.left.quaternion.copy(w.summonElbows.leftBase).multiply(new O().setFromAxisAngle(new E(0,0,1),-I.elbowBend)),w.summonElbows.right.quaternion.copy(w.summonElbows.rightBase).multiply(new O().setFromAxisAngle(new E(0,0,1),I.elbowBend)))}if(Ue&&w.mixer){const I=w.lastFrameAt?Math.max(0,Math.min(.12,(o-w.lastFrameAt)/1e3)):.05,D=L?L.inFollowUp?L.progress:ut(L.attack,R,L.progress):ut(m,R,ue);Eo(w.mixer,Ue,R,D,I),R==="death"&&B&&(w.root.position.y+=ss(p.type,D)*B.sizing.sourceSize.y*B.sizing.scale*w.root.scale.y)}else{const I=_o((U==null?void 0:U.rig_archetype)??"humanoid",R,ue,o);w.root.scale.x*=I.scaleX,w.root.scale.y*=I.scaleY,w.root.scale.z*=I.scaleZ,w.root.position.y=st+I.lift;const D=(U==null?void 0:U.model.forward_axis)==="-Z"?-1:1;V==null||V.rotation.set(I.pitch*D,0,I.roll*D)}if(R==="attack"&&(m==null?void 0:m.attackVariant)==="somersault"&&V){const I=Io(ue);w.root.position.y+=I.lift,V.rotation.x+=I.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(m&&zo(m)&&V){const I=Lo(ue);w.root.position.y+=I.lift,w.root.scale.y*=I.scaleY,w.root.scale.z*=I.scaleZ,V.rotation.x+=I.pitch*((U==null?void 0:U.model.forward_axis)==="-Z"?-1:1)}if(A.rise){const I=B==null?void 0:B.sizing,D=I?Math.max(.5,I.sourceSize.y*I.scale):1;w.root.position.y-=A.rise.depth*D*1.05,w.root.position.x+=A.rise.shiverX}if(this.applyMaterialState(w,be,!!p.frozen,(p.burn??0)>0,(C==null?void 0:C.flash)??0,A.rise),A.elite&&be>0){_.add(p.uid);const I=B==null?void 0:B.sizing;this.eliteEffects.update(p.uid,{x:at,z:Se/this.frameSin,renderOrder:Se,height:I?Math.max(.5,I.sourceSize.y*I.scale):1,width:Ro(p.type).tiles*ve,alpha:be,now:o})}w.lastFrameAt=o}for(const A of r){const p=this.ensureChestActor(A.uid,A.model??"chest",A.quality??0,(u=A.gimmick)==null?void 0:u.theme);if(!p)continue;g.add(A.uid);const m=Math.max(0,Math.min(1,A.visibilityAlpha)),w=A.x-t.x+.5,C=(A.y-t.y+.5)*this.frameRow+fe;p.root.position.set(w,0,C/this.frameSin);const R=A.lookAt?Math.atan2(A.lookAt.x-A.x,A.lookAt.y-A.y):0;p.root.rotation.set(0,R,0),p.mixer?(p.mixer.update(na(p.lastFrameAt,o)),p.lastFrameAt=o):p.bob&&(p.bobBase??(p.bobBase=p.bob.position.y),p.bob.position.y=p.bobBase+Math.sin(o/900+A.x*1.7)*.012/p.root.scale.y),p.spin&&(p.spin.rotation.y=o/1800),A.gimmick&&((T=p.updateGimmick)==null||T.call(p,A.gimmick,o)),p.root.renderOrder=C,p.root.visible=m>0;for(const L of p.materials)L.material.opacity=L.opacity*m,L.material.transparent=L.transparent||m<.999,L.material.depthWrite=m>.999&&L.depthWrite}this.pointPositions.forEach((A,p)=>{this.pointLights[p].position.set(A.x-t.x,A.y,((A.z-t.y)*this.frameRow+fe)/this.frameSin)}),this.placeCues(d,t,h,v),this.finishPass(c),this.renderer.render(this.scene,this.camera)}warmCues(){this.cuesWarmed||(this.cuesWarmed=!0,this.cueEffects.warm(this.renderer,this.camera),this.shotEffects.warm(this.renderer,this.camera,this.scene))}placeCues(e,t,a,s){var c,d;const o=this.pointLights[this.pointLights.length-1];let n=0;if(e.length){this.camera.updateMatrixWorld();const{elements:h}=this.clipToWorld.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse);this.cueDepthRow.set(h[2],h[6],h[10],h[14])}for(const h of e){const v=h.x-t.x+.5,b=(h.y-t.y+.5)*this.frameRow+fe,y=b/this.frameSin;this.cueEffects.update(h,{x:v,z:y,renderOrder:b,rowDepth:this.frameRow/this.frameSin,depthRow:this.cueDepthRow});const M=Kt[h.cue],f=M.intensity*Rs(h.cue,h.progress)*(h.light??1)*(h.reducedMotion?.4:1);f<=n||(n=f,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(M.color),o.intensity=f,o.distance=3.2,o.decay=1.6,o.position.set(v+(((c=h.toward)==null?void 0:c.x)??0)*.45,M.height*h.size,y+(((d=h.toward)==null?void 0:d.y)??0)*.45+.35))}const l=(h,v)=>({x:h-t.x+.5,z:((v-t.y+.5)*this.frameRow+fe)/this.frameSin}),r=this.shotEffects.update((s==null?void 0:s.items)??[],{project:l,renderOrder:1e3,half:s==null?void 0:s.half,splitZ:s?l(0,s.splitRow).z:0});r&&r.intensity>n&&(n=r.intensity,this.borrowedLamp||(this.borrowedLamp={color:o.color.getHex(),intensity:o.intensity,distance:o.distance,decay:o.decay}),o.color.setHex(16751173),o.intensity=r.intensity,o.distance=3.6,o.decay=1.6,o.position.set(r.x,r.y,r.z)),!n&&this.borrowedLamp&&(o.color.setHex(this.borrowedLamp.color),o.intensity=this.borrowedLamp.intensity,o.distance=this.borrowedLamp.distance,o.decay=this.borrowedLamp.decay,this.borrowedLamp=void 0),this.cueEffects.prune(a)}clearVisibleActors(){!this.activeUids.size&&!this.eliteUids.size&&!this.activeChestUids.size&&this.actors.size<=12||(this.activeUids.clear(),this.eliteUids.clear(),this.activeChestUids.clear(),this.finishPass())}finishPass(e){const{activeUids:t,eliteUids:a,activeChestUids:s}=this;this.eliteEffects.prune(a,e);for(const[n,l]of this.actors)t.has(n)||(l.root.visible=!1,l.root.removeFromParent());const o=e??t;if(this.actors.size>o.size+12){const n=[...this.actors].filter(([l])=>!o.has(l));n.sort((l,r)=>l[1].lastFrameAt-r[1].lastFrameAt);for(let l=0;l<n.length-12;l++){const[r,c]=n[l];this.releaseMonster(c),this.actors.delete(r)}}for(const[n,l]of this.chestActors)l.root.visible=s.has(n)&&l.root.visible}releaseMonster(e){var t;(t=e.mixer)==null||t.stopAllAction(),e.root.removeFromParent(),Ct(e.root);for(const a of e.materials)a.material.dispose()}dispose(){var e,t,a;this.disposed=!0,this.ready=!1,this.wallDepthMask.dispose(),this.eliteEffects.dispose(),this.cueEffects.dispose(),this.shotEffects.dispose();for(const s of this.actors.values())this.releaseMonster(s);this.actors.clear(),this.warmedVariants.clear(),this.clearChestActors();for(const s of this.models.values())this.releaseModel(s.root);this.models.clear(),(e=this.chestModel)==null||e.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.chestModel=void 0,(t=this.scavengerModel)==null||t.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.scavengerModel=void 0,this.scavengerIdleClip=void 0,(a=this.hookahModel)==null||a.traverse(s=>{const o=s;if(!o.isMesh)return;o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>l.dispose())}),this.hookahModel=void 0,this.hookahIdleClip=void 0,this.renderer.dispose(),this.canvas.remove()}}function wa(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4/1e4}const xa=700;function Ma(i){let e=i;for(;e.parent instanceof Ot&&/(?:Hand(?:Index|Middle|Pinky|Ring|Thumb)\d|Toe|HeadTop|headfront|^Bone_)/i.test(e.name);)e=e.parent;return e}function ba(i){const e=i.geometry,t=e.getAttribute("position"),a=e.getAttribute("skinIndex"),s=e.getAttribute("skinWeight"),o=e.getIndex(),n=(o==null?void 0:o.count)??t.count,l=p=>o?o.getX(p):p,r=[],c=new Map,d=Array.from({length:t.count},(p,m)=>{const w=`${t.getX(m).toFixed(4)},${t.getY(m).toFixed(4)},${t.getZ(m).toFixed(4)}`;let C=c.get(w);return C===void 0&&(C=r.length,r.push(C),c.set(w,C)),C}),h=p=>{for(;r[p]!==p;)r[p]=r[r[p]],p=r[p];return p};for(let p=0;p<n;p+=3){const m=h(d[l(p)]);r[h(d[l(p+1)])]=m,r[h(d[l(p+2)])]=m}const v=i.skeleton.bones,b=v.map(p=>v.indexOf(Ma(p))),y=(p,m)=>{for(let w=p;w<p+3;w++)for(let C=0;C<4;C++){const R=b[a.getComponent(l(w),C)];m.set(R,(m.get(R)??0)+s.getComponent(l(w),C))}},M=p=>[...p].reduce((m,w)=>w[1]>m[1]?w:m)[0],f=new Map;for(let p=0;p<n;p+=3){const m=h(d[l(p)]);let w=f.get(m);w||(w={triangles:[],weights:new Map},f.set(m,w)),w.triangles.push(p),y(p,w.weights)}const x=[];for(const p of f.values()){if(p.triangles.length<=xa){x.push({boneIndex:M(p.weights),triangles:p.triangles});continue}const m=new Map;for(const w of p.triangles){const C=new Map;y(w,C);const R=M(C);m.set(R,[...m.get(R)??[],w])}for(const[w,C]of m)x.push({boneIndex:w,triangles:C})}const k=[],S=[],_=[],g=new Ye().setFromBufferAttribute(t),u=new E,T=x.map(({boneIndex:p,triangles:m},w)=>{const C=new Map,R=new Ye;for(const ee of m)for(let le=ee;le<ee+3;le++){const U=l(le);let B=C.get(U);B===void 0&&(B=k.length,C.set(U,B),k.push(U),S.push(w,0,0,0),R.expandByPoint(u.fromBufferAttribute(t,U))),_.push(B)}const L=R.getSize(new E),re=R.getCenter(new E),me=Math.max(L.x,L.y,L.z);return{boneIndex:p,center:re,axis:new E(+(L.x===me),+(L.y===me),+(L.z===me)).normalize(),halfThickness:Math.min(L.x,L.y,L.z)/2,height:(re.y-g.min.y)/Math.max(1e-6,g.max.y-g.min.y)}}),A=new ne;for(const[p,m]of Object.entries(e.attributes)){if(p==="skinIndex"||p==="skinWeight")continue;const w=new Float32Array(k.length*m.itemSize);k.forEach((C,R)=>{for(let L=0;L<m.itemSize;L++)w[R*m.itemSize+L]=m.getComponent(C,L)}),A.setAttribute(p,new mo(w,m.itemSize))}return A.setAttribute("skinIndex",new uo(S,4)),A.setAttribute("skinWeight",new N(S.map((p,m)=>m%4===0?1:0),4)),A.setIndex(_),A.computeBoundingSphere(),{geometry:A,shards:T}}const Ee=i=>Math.max(0,Math.min(1,i)),Sa=i=>i*i*(3-2*i),_e=(i,e)=>{const t=Math.sin((i+1)*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},zt=new E(0,1,0);function Aa(i,e,t,a,s,o,n,l=new X){const r=Ee((t-_e(e,1)*.04)/(.16+i.height*.08)),c=.42+i.height*.32,d=Sa(Ee((t-c)/.22));if(r<=0||d>=1)return l.identity();const h=_e(e,2)*Math.PI*2,v=.1+_e(e,3)*.3,b=new E(n.x+Math.cos(h)*v,o,n.z+Math.sin(h)*v),y=new E(Math.cos(h*3),0,Math.sin(h*3)),M=new O().setFromUnitVectors(s,y),f=1-(1-r)**2,x=new E(Ge.lerp(a.x,b.x,f),Ge.lerp(a.y,b.y,r*r),Ge.lerp(a.z,b.z,f)),k=new O().slerp(M,r);if(r>=1&&d<=0){const S=_e(e,1)*.04+.16+i.height*.08,_=Ee((t-S)/.09),g=Ee((t-c+.1)/.1);x.y+=Math.sin(_*Math.PI)*.05+Math.abs(Math.sin(t*190+e))*.025*g,k.premultiply(new O().setFromAxisAngle(zt,Math.sin(t*150+e)*.16*g))}if(d>0){const S=Math.sin(d*Math.PI),_=S*.16;x.lerp(a,d),x.x+=Math.cos(h+d*Math.PI*1.5)*_,x.z+=Math.sin(h+d*Math.PI*1.5)*_,x.y+=S*.12,k.slerp(new O,d),k.premultiply(new O().setFromAxisAngle(zt,S*1.4))}return l.makeRotationFromQuaternion(k).setPosition(x).multiply(new X().makeTranslation(-a.x,-a.y,-a.z))}const Pa=14;class oi extends ya{constructor(){super();P(this,"shattered",new Map);P(this,"revivals",new Map);this.scene.onBeforeRender=()=>{for(const t of this.revivals.values())t.root.visible&&this.pose(t)}}prewarm(t){super.prewarm(t);const a=t.find(o=>o.type===Pa),s=a&&this.actors.get(a.uid);s==null||s.root.traverse(o=>{o instanceof Oe&&this.shatter(o)})}renderFrame(t,...a){var s;for(const{monster:o,revival:n}of t){const l=(s=this.actors.get(o.uid))==null?void 0:s.root,r=this.revivals.get(o.uid);if(r&&(n===void 0||r.root!==l)&&this.finish(o.uid,r),n===void 0||!l)continue;const c=this.revivals.get(o.uid)??this.begin(o.uid,l);c.progress=n}super.renderFrame(t,...a)}dispose(){for(const[t,a]of this.revivals)this.finish(t,a);for(const t of this.shattered.values())t.geometry.dispose();this.shattered.clear(),super.dispose()}shatter(t){let a=this.shattered.get(t.geometry);return a||(a=ba(t),this.shattered.set(t.geometry,a)),a}begin(t,a){const s=[];a.traverse(l=>{l instanceof Oe&&s.push(l)});const o=s.map(l=>{const r=this.shatter(l),c=new Oe(r.geometry,l.material);return c.position.copy(l.position),c.quaternion.copy(l.quaternion),c.scale.copy(l.scale),c.frustumCulled=!1,c.boundingSphere=r.geometry.boundingSphere.clone(),c.bind(new vo(r.shards.map(()=>new Ot),r.shards.map(()=>new X)),l.bindMatrix),l.parent.add(c),l.visible=!1,{body:l,loose:c,model:r}}),n={root:a,progress:0,parts:o};return this.revivals.set(t,n),n}finish(t,a){for(const{body:s,loose:o}of a.parts)s.visible=!0,o.removeFromParent(),o.skeleton.dispose();this.revivals.delete(t)}pose({root:t,progress:a,parts:s}){const o=t.getWorldPosition(new E),n=new X,l=new X,r=new X,c=new E,d=new E;for(const{body:h,loose:v,model:b}of s)b.shards.forEach((y,M)=>{n.multiplyMatrices(h.skeleton.bones[y.boneIndex].matrixWorld,h.skeleton.boneInverses[y.boneIndex]),l.multiplyMatrices(n,h.bindMatrix),c.copy(y.center).applyMatrix4(l),d.copy(y.axis).transformDirection(l);const f=o.y+y.halfThickness*l.getMaxScaleOnAxis();Aa(y,M,a,c,d,f,o,r),v.skeleton.bones[M].matrixWorld.multiplyMatrices(r,n)})}}export{oi as MapMonsterRenderer};

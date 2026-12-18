(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=new URL(`fredoka-latin-400-normal-17JuUzdy.woff2`,import.meta.url).href,t=new URL(`fredoka-latin-600-normal-C4zohCW5.woff2`,import.meta.url).href,n=new URL(`fredoka-latin-700-normal-BOIZVyIN.woff2`,import.meta.url).href,r=new URL(`lilita-one-latin-400-normal-87r-Z-Re.woff2`,import.meta.url).href,i=`popstorm.save.v1`;function a(){return{music:.55,sfx:.85,vibrate:!0,shake:1,quality:`auto`,sensitivity:1,showFps:!1,leftHanded:!1}}function o(){return{v:1,savedAt:0,confetti:0,pins:0,totalPops:0,totalConfetti:0,stages:{},flags:{},gear:{quill:{owned:!0,nodes:{},path:`A`}},loadout:{main:`quill`,podL:null,podR:null,backpack:null},settings:a()}}function s(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function c(e){let t=o();if(!s(e))return t;let n=(e,t)=>typeof e==`number`&&isFinite(e)?e:t;if(t.savedAt=n(e.savedAt,0),t.confetti=Math.max(0,n(e.confetti,0)),t.pins=Math.max(0,n(e.pins,0)),t.totalPops=n(e.totalPops,0),t.totalConfetti=n(e.totalConfetti,0),s(e.stages))for(let[r,i]of Object.entries(e.stages)){if(!s(i))continue;let e=Array.isArray(i.stars)?i.stars:[];t.stages[r]={cleared:!!i.cleared,stars:[!!e[0],!!e[1],!!e[2]],bestPct:n(i.bestPct,0),golden:!!i.golden,plays:n(i.plays,0)}}if(s(e.flags))for(let[n,r]of Object.entries(e.flags))t.flags[n]=!!r;if(s(e.gear))for(let[n,r]of Object.entries(e.gear)){if(!s(r))continue;let e={};if(s(r.nodes))for(let[t,n]of Object.entries(r.nodes))n&&(e[t]=!0);t.gear[n]={owned:!!r.owned,nodes:e,path:r.path===`B`?`B`:`A`}}if(t.gear.quill=t.gear.quill??{owned:!0,nodes:{},path:`A`},t.gear.quill.owned=!0,s(e.loadout)){let n=e.loadout,r=e=>e===`quill`||e===`needle`||e===`frost`||e===`missile`?e:null;t.loadout={main:r(n.main)??`quill`,podL:r(n.podL),podR:r(n.podR),backpack:r(n.backpack)}}if(s(e.settings)){let r=e.settings,i=a();t.settings={music:Math.min(1,Math.max(0,n(r.music,i.music))),sfx:Math.min(1,Math.max(0,n(r.sfx,i.sfx))),vibrate:r.vibrate===void 0?i.vibrate:!!r.vibrate,shake:Math.min(1,Math.max(0,n(r.shake,i.shake))),quality:r.quality===`low`||r.quality===`medium`||r.quality===`high`?r.quality:`auto`,sensitivity:Math.min(2,Math.max(.4,n(r.sensitivity,i.sensitivity))),showFps:!!r.showFps,leftHanded:!!r.leftHanded}}return t}function l(e){let t=e.totalConfetti+e.pins*1e3;for(let n of Object.values(e.stages))t+=(n.cleared?500:0)+n.stars.filter(Boolean).length*200;return t}var u=new class{constructor(){this.data=o(),this.canLocal=!1,this.cloudDoc=null,this.cloudBusy=!1,this.cloudDirty=!1,this.cloudTimer=null,this.onExternalLoad=null}load(e){try{let e=`__ps_test`;localStorage.setItem(e,`1`),localStorage.removeItem(e),this.canLocal=!0}catch{this.canLocal=!1}let t=null;if(this.canLocal)try{let e=localStorage.getItem(i);e&&(t=JSON.parse(e))}catch{t=null}if(this.data=c(t),s(e)&&s(e.save)){let t=c(e.save);t.savedAt>this.data.savedAt&&(this.data=t)}try{window.claude?.hot?.snapshot?.(()=>({save:this.data}))}catch{}}save(){if(this.data.savedAt=Date.now(),this.canLocal)try{localStorage.setItem(i,JSON.stringify(this.data))}catch{}this.queueCloud()}async attachCloud(){let e=window.claude;if(e&&typeof e.use==`function`)try{let[t,n]=await Promise.all([e.use(`db`),e.use(`user`)]);if(!t||!n)return;let r=await n.id();if(!r)return;let a=t.doc(`data/users/${r}/popstorm`),o=await a.get();if(this.cloudDoc=a,o&&o.exists){let e=o.data(),t=null;try{t=c(typeof e?.json==`string`?JSON.parse(e.json):null)}catch{t=null}if(t&&(t.savedAt>this.data.savedAt||l(t)>l(this.data)+2e3)&&l(t)>=l(this.data)-500){if(this.data=t,this.canLocal)try{localStorage.setItem(i,JSON.stringify(this.data))}catch{}this.onExternalLoad?.();return}this.data.savedAt>(t?.savedAt??0)&&this.queueCloud()}else this.data.savedAt>0&&o&&o.metadata?.fromCache===!1&&this.queueCloud()}catch{this.cloudDoc=null}}queueCloud(){this.cloudDoc&&(this.cloudDirty=!0,this.cloudTimer===null&&(this.cloudTimer=window.setTimeout(()=>{this.cloudTimer=null,this.flushCloud()},1500)))}async flushCloud(){if(this.cloudDoc&&!this.cloudBusy&&this.cloudDirty){this.cloudBusy=!0,this.cloudDirty=!1;try{await this.cloudDoc.set({json:JSON.stringify(this.data),savedAt:this.data.savedAt})}catch{}finally{this.cloudBusy=!1,this.cloudDirty&&this.queueCloud()}}}exportCode(){let e=JSON.stringify(this.data);return`POPSTORM1:`+btoa(unescape(encodeURIComponent(e)))}importCode(e){try{let t=e.trim();if(!t.startsWith(`POPSTORM1:`))return!1;let n=decodeURIComponent(escape(atob(t.slice(10)))),r=JSON.parse(n);return this.data=c(r),this.save(),!0}catch{return!1}}reset(){let e=this.data.settings;this.data=o(),this.data.settings=e,this.save()}},d=(e,t,n,r,i={})=>({t:e,type:`wave`,spec:{kind:t,count:n,formation:r,...i}}),f=(e,t,n,r)=>({t:e,type:`tip`,text:t,touch:n,dur:r}),p=(e,t,n=``,r=`stage`)=>({t:e,type:`banner`,text:t,sub:n,style:r}),m=(e=0,t=40)=>({t:e,type:`waitClear`,max:t}),h=(e,t,n,r=3,i)=>({t:e,type:`lifter`,cargo:`sheep`,x:t,z:n,n:r,speed:i}),g=(e,t,n,r=8)=>({t:e,type:`lifter`,cargo:`barn`,x:t,z:n,n:r,speed:.85}),_=[-.85,-1.2,-.6,-.55,.55,-.25,.6,.25,-.35,.6,-.7,1.25],v=_.map((e,t)=>t%2==0?-e:e),y=[-1.2,-.75,-.2,-.85,.35,-.45,.05,0,-.55,.15,-.25,.7,.3,1.25],b=y.map((e,t)=>t%2==0?-e:e),x=[0,-1.2,-.7,-.75,.7,-.35,-.7,.1,.7,.55,0,1.25],S=[-1.2,-.35,-.6,-.65,.2,-.75,.75,-.4,.5,.15,-.3,.45,-.6,1.25],C=S.map((e,t)=>t%2==0?-e:e),w=[{id:`1-1`,num:`1-1`,name:`First Breeze`,type:`sweep`,blurb:`Learn to fly and pop. The Inflatable Empire has sent its first balloons over the Breezelands!`,music:`meadow`,seed:11,clearBonus:50,stars:[{kind:`clear`},{kind:`popPct`,pct:.8},{kind:`popPct`,pct:.95}],events:[p(.4,`1-1  First Breeze`,`Pop the balloons!`),f(1.6,`Move with the mouse, WASD or the arrow keys`,`Drag anywhere on the screen to fly`,5),d(1.5,`bobber`,5,`line`,{speed:.13}),f(2.5,`Your quills fire all by themselves. Pop every balloon!`,void 0,4.5),d(2,`bobber`,7,`vee`,{x:-.3}),d(3.5,`bobber`,7,`vee`,{x:.3}),d(3.5,`bobber`,9,`line`,{color:`rainbow`,spacing:.2}),f(2.5,`Don't let balloons float past you. They steal your breeze!`,void 0,4.5),d(1.5,`bobber`,12,`random`,{speed:.15}),d(4,`bobber`,12,`grid`,{rows:2}),d(3,`gift`,1,`single`,{powerup:`frenzy`,z:-.55}),f(.5,`Pop Gift Balloons for power-ups!`,void 0,4),d(2,`bobber`,14,`stream`,{move:`path`,path:_,pathDur:11,interval:.32,color:`rainbow`}),d(4,`bobber`,7,`column`,{x:-.55}),d(0,`bobber`,7,`column`,{x:.55}),f(3,`Press Space to DASH and dodge`,`Tap DASH to zoom and dodge`,4.5),d(2,`nester`,4,`line`,{spacing:.3}),f(.6,`Nesters hide a balloon inside. Pop them twice!`,void 0,4.5),d(4,`bobber`,11,`vee`,{color:`rainbow`,spacing:.18}),d(3,`nester`,5,`vee`,{x:.1}),d(3,`bobber`,14,`random`,{speed:.16}),d(3,`gift`,1,`single`,{enter:`right`,z:-.45}),d(1.5,`bobber`,15,`grid`,{rows:3,color:`rainbow`}),d(3.5,`bobber`,12,`stream`,{move:`path`,path:v,pathDur:10,interval:.3}),d(2.5,`nester`,6,`grid`,{rows:2,spacing:.3}),d(3,`bobber`,16,`random`,{speed:.17}),m(1),p(1,`Final wave!`,``,`warn`),d(1.2,`bobber`,20,`grid`,{rows:4,color:`rainbow`,spacing:.18}),d(1.2,`nester`,6,`line`,{spacing:.3}),d(2,`bobber`,12,`vee`,{spacing:.17,speed:.17}),m(0)]},{id:`1-2`,num:`1-2`,name:`Windmill Way`,type:`sweep`,blurb:`Zippers, Splitters and Poppers swirl around the windmills. Keep an eye out for something shiny!`,music:`meadow`,seed:12,clearBonus:80,stars:[{kind:`clear`},{kind:`popPct`,pct:.85},{kind:`golden`}],events:[p(.4,`1-2  Windmill Way`,`Mind the Zippers!`),d(1.5,`bobber`,10,`vee`,{spacing:.18}),d(3,`bobber`,14,`stream`,{move:`path`,path:_,pathDur:10,interval:.28,color:`rainbow`}),d(4,`zipper`,3,`line`,{spacing:.5}),f(.6,`Zippers dash from side to side. Your quills lead them for you!`,void 0,4.5),d(4,`bobber`,14,`grid`,{rows:2,spacing:.17}),d(1.5,`zipper`,4,`line`,{spacing:.4}),d(3.5,`splitter`,1,`single`,{x:-.35}),f(.5,`Splitters break into smaller balloons. Keep popping!`,void 0,4.5),d(3,`splitter`,1,`single`,{x:.4}),d(2.5,`bobber`,14,`stream`,{move:`path`,path:v,pathDur:10,interval:.26}),d(3.5,`bobber`,16,`grid`,{rows:2,spacing:.15}),d(.2,`popper`,3,`line`,{spacing:.5}),f(.6,`Poppers explode and pop the balloons around them!`,void 0,4.5),d(4,`golden`,1,`single`,{enter:`left`,z:-.6}),f(.3,`A Golden Balloon! Pop it before it flies away!`,void 0,4),d(3,`zipper`,5,`vee`,{spacing:.3}),d(3,`bobber`,18,`grid`,{rows:2,spacing:.14,color:`rainbow`}),d(.3,`popper`,4,`line`,{spacing:.42}),d(3.5,`gift`,1,`single`,{enter:`right`,z:-.5}),d(1.5,`splitter`,2,`line`,{spacing:.9}),d(3.5,`bobber`,12,`stream`,{move:`path`,path:y,pathDur:9,interval:.26}),d(0,`bobber`,12,`stream`,{move:`path`,path:b,pathDur:9,interval:.26}),d(4.5,`zipper`,7,`random`),d(2.5,`nester`,7,`vee`),d(3,`bobber`,16,`random`,{speed:.18}),d(2.5,`splitter`,3,`line`,{spacing:.6}),d(3,`bobber`,14,`stream`,{move:`path`,path:x,pathDur:9,interval:.25,color:`rainbow`}),d(2,`popper`,3,`line`,{spacing:.5}),d(.2,`bobber`,14,`grid`,{rows:2,spacing:.15}),m(1),p(1,`Final wave!`,``,`warn`),d(1.2,`splitter`,3,`line`,{spacing:.6}),d(1.5,`bobber`,18,`grid`,{rows:3,color:`rainbow`,spacing:.16}),d(.3,`popper`,3,`line`,{spacing:.45}),d(2,`zipper`,6,`line`,{spacing:.32}),d(2,`nester`,8,`vee`,{spacing:.2}),m(0)]},{id:`1-3`,num:`1-3`,name:`Sheep Shenanigans`,type:`rescue`,blurb:`Lifter balloons are carrying away the sheep! Pop the Lifters and the sheep float down safely.`,music:`meadow`,seed:13,clearBonus:100,stars:[{kind:`clear`},{kind:`rescuePct`,pct:.7},{kind:`rescuePct`,pct:1}],events:[p(.4,`1-3  Sheep Shenanigans`,`Rescue mission`),h(1.5,-.3,.25),f(.8,`Lifters are carrying off a sheep! Pop them to set it free!`,void 0,5),d(3,`bobber`,10,`vee`,{spacing:.18}),h(2.5,.45,.2),d(1,`bobber`,12,`grid`,{rows:2,spacing:.17}),h(3,-.55,.3),h(.4,.55,.35),d(1.5,`zipper`,4,`line`,{spacing:.4}),d(3,`pup`,2,`line`,{spacing:.8}),f(.5,`Balloon Pups chase you! Pop them before they bump into you.`,void 0,5),d(3.5,`bobber`,14,`stream`,{move:`path`,path:x,pathDur:9,interval:.27,color:`rainbow`}),h(1.5,0,.3,4),d(2,`nester`,7,`vee`),h(2.5,-.6,.2),h(.6,.6,.25),d(.6,`pup`,3,`line`,{spacing:.6}),d(3,`gift`,1,`single`,{enter:`left`,z:-.5,powerup:`bubble`}),d(1,`bobber`,16,`random`,{speed:.16}),h(2.5,-.3,.3),h(.5,.3,.3),d(1.5,`popper`,3,`line`,{spacing:.5}),d(.3,`bobber`,14,`grid`,{rows:2,spacing:.15}),h(3,-.5,.25,4),d(1,`zipper`,5,`vee`,{spacing:.3}),h(2,.5,.3,4),d(1,`pup`,3,`line`,{spacing:.6}),d(2.5,`bobber`,14,`stream`,{move:`path`,path:b,pathDur:9,interval:.25}),m(2),p(1,`The barn!`,`Save the whole barn!`,`warn`),g(1.5,0,.3,8),d(2.5,`bobber`,12,`vee`,{spacing:.17}),d(3,`pup`,3,`line`,{spacing:.7}),d(3,`bobber`,14,`grid`,{rows:2,spacing:.16}),d(2.5,`zipper`,4,`line`,{spacing:.4}),m(0)]},{id:`1-4`,num:`1-4`,name:`Duck Pond`,type:`boss`,blurb:`Rubber Duckies paddle over the pond, and their boss is waiting. Rumor says a Golden Balloon hides here too.`,music:`meadow`,seed:14,clearBonus:150,stars:[{kind:`clear`},{kind:`golden`},{kind:`hearts`,n:3}],events:[p(.4,`1-4  Duck Pond`,`Quack quack...`),d(1.5,`duckling`,12,`stream`,{move:`path`,path:S,pathDur:9,interval:.28}),d(3.5,`duckling`,12,`stream`,{move:`path`,path:C,pathDur:9,interval:.28}),d(3.5,`bobber`,12,`vee`,{color:`rainbow`,spacing:.17}),d(2.5,`duck`,1,`single`,{z:-.55,hold:6}),f(1,`Rubber Duckies are tough, and they hurt to touch. Keep firing!`,void 0,5),d(4,`bobber`,14,`grid`,{rows:2,spacing:.16}),d(3.5,`golden`,1,`single`,{enter:`right`,z:-.7}),d(1.5,`duckling`,14,`stream`,{move:`path`,path:y,pathDur:9,interval:.25}),d(3.5,`duck`,2,`line`,{spacing:.9,z:-.6,hold:6}),d(3.5,`zipper`,5,`line`,{spacing:.35}),d(2.5,`gift`,1,`single`,{enter:`left`,z:-.4,powerup:`heart`}),d(1.5,`splitter`,2,`line`,{spacing:.8}),d(3.5,`duckling`,14,`stream`,{move:`path`,path:b,pathDur:9,interval:.25}),d(1,`popper`,3,`line`,{spacing:.5}),d(.2,`bobber`,14,`grid`,{rows:2,spacing:.15}),d(3.5,`duck`,1,`single`,{z:-.5,hold:5}),d(1,`bobber`,12,`random`,{speed:.17}),m(1),d(1,`gift`,1,`single`,{enter:`right`,z:-.5,powerup:`frenzy`}),p(2,`DUKE QUACKERS`,`Lord of the Pond`,`boss`),{t:1.5,type:`boss`,boss:`duke`},m(.5)]},{id:`1-5`,num:`1-5`,name:`Orchard Siege`,type:`defend`,blurb:`Balloons are coming from every side to steal the apples. Defend the orchard!`,music:`meadow`,seed:15,clearBonus:150,breezeMul:1.5,breezeLabel:`Orchard`,stars:[{kind:`clear`},{kind:`breeze`,pct:.6},{kind:`breeze`,pct:.9}],events:[p(.4,`1-5  Orchard Siege`,`Defend the orchard!`),f(1.2,`Every balloon that gets past you steals apples. Stop them all!`,void 0,5),d(1.5,`bobber`,12,`vee`,{spacing:.17}),d(3,`bobber`,7,`line`,{enter:`left`,z:-.6}),d(2,`bobber`,7,`line`,{enter:`right`,z:-.5}),d(2.5,`nester`,8,`grid`,{rows:2,spacing:.25}),d(2.5,`zipper`,5,`line`,{spacing:.35}),d(2.5,`pup`,3,`line`,{spacing:.6}),d(2.5,`bobber`,16,`stream`,{move:`path`,path:_,pathDur:9,interval:.24,color:`rainbow`}),d(1.5,`bobber`,16,`stream`,{move:`path`,path:v,pathDur:9,interval:.24,color:`rainbow`}),d(3.5,`splitter`,2,`line`,{spacing:.7}),d(1.5,`popper`,4,`line`,{spacing:.42}),d(.2,`bobber`,16,`grid`,{rows:2,spacing:.14}),d(3.5,`gift`,1,`single`,{enter:`right`,z:-.55,powerup:`slowmo`}),d(.8,`bobber`,9,`line`,{enter:`left`,z:-.4}),d(.4,`bobber`,9,`line`,{enter:`right`,z:-.7}),d(2.5,`duck`,1,`single`,{z:-.6,hold:5}),d(1.5,`zipper`,7,`random`),d(2.5,`nester`,9,`vee`,{spacing:.2}),d(2.5,`bobber`,18,`random`,{speed:.19}),d(2.5,`pup`,4,`line`,{spacing:.45}),d(2,`bobber`,14,`stream`,{move:`path`,path:y,pathDur:9,interval:.24}),d(0,`bobber`,14,`stream`,{move:`path`,path:b,pathDur:9,interval:.24}),m(1,25),p(1,`Here comes the big push!`,``,`warn`),d(1.2,`bobber`,21,`grid`,{rows:3,spacing:.14,color:`rainbow`}),d(.2,`popper`,3,`line`,{spacing:.5}),d(2.5,`pup`,4,`line`,{spacing:.45}),d(1.5,`splitter`,3,`line`,{spacing:.6}),d(2.5,`bobber`,11,`line`,{enter:`left`,z:-.45}),d(0,`bobber`,11,`line`,{enter:`right`,z:-.65}),d(2.5,`gift`,1,`single`,{enter:`left`,z:-.5,powerup:`popbomb`}),d(1,`zipper`,7,`vee`,{spacing:.28}),d(2.5,`nester`,12,`grid`,{rows:2,spacing:.18}),d(2,`duck`,2,`line`,{spacing:.9,z:-.6,hold:4}),d(2,`bobber`,20,`random`,{speed:.2}),m(0)]},{id:`1-B`,num:`1-★`,name:`Golden Hour`,type:`bonus`,blurb:`A secret sky full of Golden Balloons! Nothing can hurt you here. Pop as many as you can in 60 seconds.`,music:`bonus`,seed:16,clearBonus:0,noFail:!0,duration:60,stars:[{kind:`pops`,n:180},{kind:`goldens`,n:5},{kind:`goldens`,n:10}],events:[p(.3,`Golden Hour`,`Bonus stage. 60 seconds!`),d(1,`bobber`,14,`stream`,{move:`path`,path:_,pathDur:8,interval:.22,color:`rainbow`}),d(1,`gift`,1,`single`,{enter:`left`,z:-.6,powerup:`golden`}),d(2,`bobber`,14,`stream`,{move:`path`,path:v,pathDur:8,interval:.22,color:`rainbow`}),d(2,`golden`,1,`single`,{enter:`right`,z:-.65}),d(2,`bobber`,16,`grid`,{rows:2,spacing:.15,color:`rainbow`}),d(3,`golden`,2,`line`,{enter:`left`,z:-.5,spacing:.5}),d(1.5,`popper`,4,`line`,{spacing:.4}),d(.2,`bobber`,18,`grid`,{rows:3,spacing:.15}),d(3,`gift`,1,`single`,{enter:`right`,z:-.5,powerup:`frenzy`}),d(1.5,`bobber`,14,`stream`,{move:`path`,path:y,pathDur:8,interval:.2,color:`rainbow`}),d(0,`bobber`,14,`stream`,{move:`path`,path:b,pathDur:8,interval:.2,color:`rainbow`}),d(3,`golden`,1,`single`,{enter:`left`,z:-.75}),d(2,`splitter`,3,`line`,{spacing:.6}),d(3,`golden`,2,`line`,{enter:`right`,z:-.45,spacing:.5}),d(1,`bobber`,20,`grid`,{rows:4,spacing:.15,color:`rainbow`}),d(.2,`popper`,4,`line`,{spacing:.4}),d(4,`gift`,1,`single`,{enter:`left`,z:-.5,powerup:`golden`}),d(1,`golden`,2,`line`,{enter:`right`,z:-.6,spacing:.4}),d(2,`bobber`,16,`stream`,{move:`path`,path:x,pathDur:8,interval:.2,color:`rainbow`}),d(3,`golden`,2,`line`,{enter:`left`,z:-.55,spacing:.5}),d(2,`bobber`,20,`grid`,{rows:4,spacing:.15,color:`rainbow`}),d(3,`golden`,2,`line`,{enter:`right`,z:-.7,spacing:.35}),d(2,`bobber`,18,`random`),d(3,`golden`,2,`line`,{enter:`left`,z:-.5,spacing:.5})]},{id:`1-6`,num:`1-6`,name:`Big Bobbina`,type:`boss`,blurb:`King Blowhard sent his biggest balloon. Pop Big Bobbina layer by layer to free the Breezelands!`,music:`boss`,seed:17,clearBonus:250,stars:[{kind:`clear`},{kind:`hearts`,n:3},{kind:`bossTime`,sec:100}],events:[p(.4,`1-6  Big Bobbina`,`Something huge is coming...`),d(1.5,`bobber`,14,`vee`,{color:`rainbow`,spacing:.16}),d(3,`nester`,7,`line`,{spacing:.27}),d(2.5,`zipper`,5,`line`,{spacing:.35}),d(2.5,`gift`,1,`single`,{enter:`left`,z:-.5,powerup:`bubble`}),d(1,`bobber`,16,`grid`,{rows:2,spacing:.15}),d(.2,`popper`,3,`line`,{spacing:.5}),d(3,`pup`,3,`line`,{spacing:.6}),d(1.5,`bobber`,14,`stream`,{move:`path`,path:_,pathDur:9,interval:.24,color:`rainbow`}),m(1,25),p(1.5,`BIG BOBBINA`,`Queen of the Inflatable Empire`,`boss`),{t:1.5,type:`boss`,boss:`bobbina`},m(.5)]}];function T(e){return w.find(t=>t.id===e)}var E=[{id:`1-1`,requires:null,x:.28,y:.9},{id:`1-2`,requires:`1-1`,x:.68,y:.78},{id:`1-3`,requires:`1-2`,x:.36,y:.64},{id:`1-4`,requires:`1-3`,x:.7,y:.5},{id:`1-5`,requires:`1-4`,x:.32,y:.36},{id:`1-B`,requires:null,requiresGolden:`1-4`,x:.84,y:.27},{id:`1-6`,requires:`1-5`,x:.55,y:.14}];function D(...e){return e.map(e=>e.map(([e,t,n])=>({s:e,n:t,l:n})))}var O=[60,64,67],k=[55,59,62],A=[57,60,64],j=[53,57,60],ee=[50,53,57],M=[46,50,53],te=[52,56,59],ne={meadow:{bpm:126,chords:[O,k,A,j,O,k,j,k],bass:[0,3,-6,8,11,-14],lead:D([[0,76,2],[2,79,2],[4,84,4],[8,83,2],[10,79,2],[12,76,4]],[[0,74,2],[2,79,2],[4,83,4],[8,81,2],[10,79,2],[12,74,4]],[[0,72,2],[2,76,2],[4,81,4],[8,79,2],[10,76,2],[12,72,4]],[[0,77,2],[2,81,2],[4,84,2],[6,81,2],[8,79,6]],[[0,76,2],[2,79,2],[4,84,2],[6,88,4],[10,86,2],[12,84,2],[14,79,2]],[[0,83,2],[2,86,2],[4,91,4],[8,89,2],[10,86,2],[12,83,4]],[[0,81,2],[2,84,2],[4,89,4],[8,88,2],[10,84,2],[12,81,4]],[[0,79,4],[4,83,4],[8,86,4],[12,91,4]]),arp:`eighths`,drums:{kick:[0,8,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],openHat:[14]},leadWave:`square`,leadGain:.07,arpGain:.05,bassGain:.16},menu:{bpm:96,chords:[j,ee,M,O,j,ee,M,O],bass:[0,8,-12],lead:D([[0,77,6],[8,81,4],[12,84,4]],[[0,81,8],[8,77,8]],[[0,74,6],[8,77,4],[12,81,4]],[[0,79,12]],[[0,84,6],[8,81,4],[12,77,4]],[[0,81,8],[8,86,8]],[[0,82,6],[8,81,4],[12,77,4]],[[0,76,8],[8,79,8]]),arp:`sixteenths`,drums:{kick:[0],snare:[],hat:[4,12]},leadWave:`triangle`,leadGain:.06,arpGain:.035,bassGain:.13},boss:{bpm:142,chords:[A,j,k,te,A,j,k,te],bass:[0,2,4,6,8,10,12,14],lead:D([[0,81,2],[2,84,2],[4,88,2],[6,84,2],[8,81,2],[10,76,2],[12,81,2],[14,83,2]],[[0,84,4],[4,81,2],[6,77,2],[8,81,4],[12,84,4]],[[0,83,2],[2,86,2],[4,91,2],[6,86,2],[8,83,2],[10,79,2],[12,83,2],[14,86,2]],[[0,80,4],[4,83,4],[8,88,8]],[[0,81,2],[2,84,2],[4,88,2],[6,93,2],[8,91,2],[10,88,2],[12,84,2],[14,88,2]],[[0,89,4],[4,88,2],[6,84,2],[8,81,4],[12,77,4]],[[0,79,2],[2,83,2],[4,86,2],[6,91,2],[8,89,2],[10,86,2],[12,83,2],[14,79,2]],[[0,80,4],[4,76,4],[8,80,4],[12,83,4]]),arp:`none`,drums:{kick:[0,4,8,12],snare:[4,12],hat:[2,6,10,14],openHat:[14]},leadWave:`sawtooth`,leadGain:.045,arpGain:0,bassGain:.17},bonus:{bpm:152,chords:[O,j,k,O,A,j,k,k].map(e=>e.map(e=>e+2)),bass:[0,4,8,12,-6,-14],lead:D([[0,86,2],[2,88,2],[4,90,2],[6,93,6],[12,90,4]],[[0,91,4],[4,90,2],[6,88,2],[8,86,8]],[[0,88,2],[2,90,2],[4,93,4],[8,95,4],[12,93,4]],[[0,90,8],[8,86,8]],[[0,83,2],[2,86,2],[4,90,2],[6,95,6],[12,93,4]],[[0,91,4],[4,90,4],[8,88,4],[12,86,4]],[[0,88,4],[4,90,4],[8,93,4],[12,97,4]],[[0,98,8],[8,93,8]]),arp:`sixteenths`,drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14]},leadWave:`square`,leadGain:.06,arpGain:.04,bassGain:.15}};function N(e){return 440*2**((e-69)/12)}var P=new class{constructor(){this.ctx=null,this.lastPop=0,this.pendingPops=0,this.lastShoot=0,this.lastTick=0,this.musicVol=.55,this.sfxVol=.85,this.song=null,this.songName=`none`,this.step=0,this.bar=0,this.nextTime=0,this.timer=null,this.suspendedByGame=!1}get ready(){return!!this.ctx&&this.ctx.state===`running`}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:`interactive`});let t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=12,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,this.master=this.ctx.createGain(),this.master.gain.value=.9,this.sfx=this.ctx.createGain(),this.music=this.ctx.createGain(),this.sfx.connect(this.master),this.music.connect(this.master),this.master.connect(t),t.connect(this.ctx.destination),this.applyVolumes();let n=Math.floor(+this.ctx.sampleRate);this.noise=this.ctx.createBuffer(1,n,this.ctx.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1}this.ctx.state!==`running`&&this.ctx.resume()}catch{this.ctx=null}}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.applyVolumes()}applyVolumes(){this.ctx&&(this.music.gain.value=this.musicVol*this.musicVol*.9,this.sfx.gain.value=this.sfxVol*this.sfxVol)}suspend(){this.ctx&&this.ctx.state===`running`&&(this.suspendedByGame=!0,this.ctx.suspend())}resume(){this.ctx&&this.suspendedByGame&&(this.suspendedByGame=!1,this.ctx.resume())}now(){return this.ctx?this.ctx.currentTime:0}env(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(n,2e-4),t+r),e.gain.exponentialRampToValueAtTime(1e-4,t+r+i)}osc(e,t,n,r,i,a,o,s=.002){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=e,l.frequency.setValueAtTime(t,r),n!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(n,20),r+i),this.env(u,r,a,s,i),l.connect(u),u.connect(o),l.start(r),l.stop(r+s+i+.02)}noiseBurst(e,t,n,r,i,a,o,s){let c=this.ctx,l=c.createBufferSource();l.buffer=this.noise;let u=c.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(i,e),s&&u.frequency.exponentialRampToValueAtTime(s,e+t),u.Q.value=a;let d=c.createGain();this.env(d,e,n,.002,t),l.connect(u),u.connect(d),d.connect(o);let f=Math.random()*.5;l.start(e,f,t+.05)}pop(e=1,t=1,n=!1){if(!this.ready)return;let r=this.now();if(r-this.lastPop<.022){this.pendingPops++;return}let i=Math.min(this.pendingPops,6);this.pendingPops=0,this.lastPop=r;let a=Math.max(.5,e),o=t*(.92+Math.random()*.16),s=Math.min(1.3,.75+i*.08);this.noiseBurst(r,.045+.03*a,.7*s,`bandpass`,2600*o/Math.sqrt(a),.8,this.sfx),this.osc(`triangle`,1500*o/Math.sqrt(a),380*o/a,r,.035,.28*s,this.sfx),(a>.9||n)&&this.osc(`sine`,210/a,55,r,.1+.04*a,.55*Math.min(1.4,a*.8),this.sfx),n&&this.noiseBurst(r,.25,.5,`lowpass`,900,.7,this.sfx,200)}shoot(){if(!this.ready)return;let e=this.now();e-this.lastShoot<.07||(this.lastShoot=e,this.noiseBurst(e,.018,.06,`highpass`,3500,.7,this.sfx),this.osc(`sine`,1900,900,e,.03,.025,this.sfx))}rail(){if(!this.ready)return;let e=this.now();this.osc(`sawtooth`,2400,180,e,.22,.12,this.sfx),this.noiseBurst(e,.2,.25,`bandpass`,4e3,1.5,this.sfx,600)}tick(){if(!this.ready)return;let e=this.now();e-this.lastTick<.05||(this.lastTick=e,this.osc(`sine`,2400+Math.random()*600,2600,e,.025,.035,this.sfx))}hit(){if(!this.ready)return;let e=this.now();this.osc(`square`,420,90,e,.22,.2,this.sfx),this.noiseBurst(e,.18,.5,`lowpass`,1400,.8,this.sfx,200)}shieldPop(){if(!this.ready)return;let e=this.now();this.osc(`sine`,900,1800,e,.12,.22,this.sfx),this.noiseBurst(e,.12,.3,`highpass`,2500,.8,this.sfx)}dash(){if(!this.ready)return;let e=this.now();this.noiseBurst(e,.2,.35,`bandpass`,500,1.2,this.sfx,2600)}special(){if(!this.ready)return;let e=this.now();this.osc(`sawtooth`,220,880,e,.35,.15,this.sfx),[72,76,79,84,88].forEach((t,n)=>this.osc(`triangle`,N(t),N(t),e+n*.05,.18,.12,this.sfx)),this.noiseBurst(e,.4,.3,`bandpass`,800,1,this.sfx,4e3)}powerup(){if(!this.ready)return;let e=this.now();[67,72,76,79,84].forEach((t,n)=>this.osc(`square`,N(t),N(t),e+n*.055,.12,.07,this.sfx))}explosion(e=1){if(!this.ready)return;let t=this.now();this.noiseBurst(t,.25+.15*e,.6,`lowpass`,1600,.7,this.sfx,120),this.osc(`sine`,140,40,t,.25+.1*e,.6,this.sfx)}golden(){if(!this.ready)return;let e=this.now();[84,88,91,96,100].forEach((t,n)=>this.osc(`triangle`,N(t),N(t),e+n*.06,.3,.1,this.sfx)),[96,100,103].forEach((t,n)=>this.osc(`sine`,N(t),N(t),e+.35+n*.03,.6,.06,this.sfx))}click(){if(!this.ready)return;let e=this.now();this.osc(`sine`,880,660,e,.05,.08,this.sfx)}buy(){if(!this.ready)return;let e=this.now();[76,79,84,88].forEach((t,n)=>this.osc(`triangle`,N(t),N(t),e+n*.06,.2,.12,this.sfx)),this.noiseBurst(e+.2,.3,.12,`highpass`,6e3,.5,this.sfx)}deny(){if(!this.ready)return;let e=this.now();this.osc(`square`,200,150,e,.12,.06,this.sfx),this.osc(`square`,150,110,e+.12,.14,.06,this.sfx)}star(e){if(!this.ready)return;let t=this.now(),n=[79,84,88][e]??88;this.osc(`triangle`,N(n),N(n),t,.35,.16,this.sfx),this.osc(`sine`,N(n+12),N(n+12),t+.02,.4,.06,this.sfx)}warn(){if(!this.ready)return;let e=this.now();for(let t=0;t<3;t++)this.osc(`square`,520,520,e+t*.22,.12,.05,this.sfx)}victory(){if(!this.ready)return;let e=this.now(),t=[72,76,79,84,79,84,88];t.forEach((n,r)=>this.osc(`square`,N(n),N(n),e+r*.09,r===t.length-1?.6:.12,.07,this.sfx)),[60,64,67].forEach(t=>this.osc(`triangle`,N(t),N(t),e+.63,.7,.08,this.sfx))}fail(){if(!this.ready)return;let e=this.now();[67,64,60,55].forEach((t,n)=>this.osc(`triangle`,N(t),N(t)*.98,e+n*.16,.3,.12,this.sfx))}bossLayer(){if(!this.ready)return;let e=this.now();this.osc(`sine`,120,30,e,.7,.9,this.sfx),this.noiseBurst(e,.6,.9,`lowpass`,2500,.6,this.sfx,100),this.noiseBurst(e,.08,.6,`bandpass`,2400,.8,this.sfx)}quack(){if(!this.ready)return;let e=this.now(),t=this.ctx,n=t.createOscillator();n.type=`sawtooth`,n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(300,e+.18);let r=t.createBiquadFilter();r.type=`bandpass`,r.frequency.value=1100,r.Q.value=3;let i=t.createGain();this.env(i,e,.25,.01,.2),n.connect(r),r.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+.25)}playSong(e){e!==this.songName&&(this.songName=e,e===`none`?this.song=null:(this.song=ne[e],this.step=0,this.bar=0,this.ctx&&(this.nextTime=this.ctx.currentTime+.08),this.timer===null&&(this.timer=window.setInterval(()=>this.schedule(),30))))}schedule(){if(!this.ctx||!this.song||this.ctx.state!==`running`)return;let e=this.song,t=60/e.bpm/4;for(this.nextTime<this.ctx.currentTime-.2&&(this.nextTime=this.ctx.currentTime+.05);this.nextTime<this.ctx.currentTime+.12;)this.playStep(e,this.bar,this.step,this.nextTime,t),this.step++,this.step>=16&&(this.step=0,this.bar=(this.bar+1)%e.chords.length),this.nextTime+=t}note(e,t,n,r,i,a=0){let o=this.ctx,s=o.createOscillator();s.type=r,s.frequency.value=N(t);let c=o.createGain();if(c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(i,e+.008),c.gain.setValueAtTime(i,e+Math.max(.01,n-.04)),c.gain.exponentialRampToValueAtTime(1e-4,e+n+.05),a>0){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,s.connect(e),e.connect(c)}else s.connect(c);c.connect(this.music),s.start(e),s.stop(e+n+.08)}playStep(e,t,n,r,i){let a=e.chords[t];for(let t of e.bass)if(Math.abs(t)===n){let n=a[0]-12-(a[0]>52?12:0),o=t<0?n+7:n;this.note(r,o,i*1.6,`triangle`,e.bassGain,0)}if(e.arp!==`none`){let t=e.arp===`eighths`?2:1;if(n%t===0){let o=[a[0],a[1],a[2],a[0]+12],s=[0,1,2,3,2,1,0,1],c=o[s[n/t%s.length]]+12;this.note(r,c,i*t*.9,`sine`,e.arpGain,0)}}let o=e.lead[t%e.lead.length];for(let t of o)t.s===n&&this.note(r,t.n,t.l*i*.92,e.leadWave,e.leadGain,e.leadWave===`square`||e.leadWave===`sawtooth`?2600:0);let s=e.drums;s.kick.includes(n)&&this.osc(`sine`,150,42,r,.14,.55,this.music),s.snare.includes(n)&&(this.noiseBurst(r,.11,.22,`bandpass`,1900,.9,this.music),this.osc(`triangle`,190,140,r,.06,.12,this.music)),s.hat.includes(n)&&this.noiseBurst(r,s.openHat?.includes(n)?.12:.03,n%4==0?.08:.05,`highpass`,7500,.7,this.music)}},re=new class{constructor(){this.dragDX=0,this.dragDY=0,this.dragging=!1,this.dragId=null,this.lastX=0,this.lastY=0,this.keys=new Set,this.mouseX=0,this.mouseY=0,this.mouseAim=!1,this.dashQ=!1,this.specialQ=!1,this.pauseQ=!1,this.lastDevice=`touch`,this.gpX=0,this.gpY=0,this.gpAimX=0,this.gpAimY=0,this.gpPrev=[],this.enabled=!1,this.onAnyInput=null}attach(e){e.addEventListener(`pointerdown`,t=>{if(this.onAnyInput?.(),t.pointerType===`mouse`){if(this.lastDevice=`mouse`,t.button!==0){t.button===2&&(this.specialQ=!0);return}}else this.lastDevice=`touch`,this.mouseAim=!1;if(this.dragId===null){this.dragId=t.pointerId,this.lastX=t.clientX,this.lastY=t.clientY,this.dragging=!0;try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()}}),e.addEventListener(`pointermove`,e=>{e.pointerId===this.dragId?(this.enabled&&(this.dragDX+=e.clientX-this.lastX,this.dragDY+=e.clientY-this.lastY),this.lastX=e.clientX,this.lastY=e.clientY,e.preventDefault()):e.pointerType===`mouse`&&(this.mouseX=e.clientX,this.mouseY=e.clientY,this.mouseAim=!0,this.lastDevice=`mouse`)});let t=e=>{e.pointerId===this.dragId&&(this.dragId=null,this.dragging=!1,e.pointerType===`mouse`&&(this.mouseX=e.clientX,this.mouseY=e.clientY))};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`lostpointercapture`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||(this.onAnyInput?.(),this.lastDevice=`keyboard`,e.repeat||((e.code===`Space`||e.code===`ShiftLeft`||e.code===`ShiftRight`||e.code===`KeyK`)&&(this.dashQ=!0),(e.code===`KeyE`||e.code===`KeyJ`||e.code===`Enter`)&&(this.specialQ=!0),(e.code===`Escape`||e.code===`KeyP`)&&(this.pauseQ=!0)),this.keys.add(e.code),this.enabled&&[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.dragId=null,this.dragging=!1})}consumeDrag(){let e=[this.dragDX,this.dragDY];return this.dragDX=0,this.dragDY=0,e}clear(){this.dragDX=0,this.dragDY=0,this.dashQ=!1,this.specialQ=!1,this.pauseQ=!1}axis(){let e=0,t=0;(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e+=1),(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&--t,(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&(t+=1),e+=this.gpX,t+=this.gpY;let n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),[e,t]}pressDash(){this.dashQ=!0}pressSpecial(){this.specialQ=!0}pressPause(){this.pauseQ=!0}takeDash(){let e=this.dashQ;return this.dashQ=!1,e}takeSpecial(){let e=this.specialQ;return this.specialQ=!1,e}takePause(){let e=this.pauseQ;return this.pauseQ=!1,e}pollGamepad(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n&&n.connected){t=n;break}if(!t){this.gpX=this.gpY=0;return}let n=e=>Math.abs(e)<.18?0:e;this.gpX=n(t.axes[0]??0),this.gpY=n(t.axes[1]??0),this.gpAimX=n(t.axes[2]??0),this.gpAimY=n(t.axes[3]??0);let r=e=>!!t.buttons[e]?.pressed,i=e=>r(e)&&!this.gpPrev[e];(this.gpX||this.gpY||t.buttons.some(e=>e.pressed))&&(this.lastDevice=`gamepad`,this.mouseAim=!1),(i(0)||i(5))&&(this.dashQ=!0),(i(3)||i(1)||i(7)||i(6)||i(4))&&(this.specialQ=!0),i(9)&&(this.pauseQ=!0),this.gpPrev=t.buttons.map(e=>e.pressed)}},ie=()=>typeof window<`u`&&(window.matchMedia?.(`(pointer: coarse)`).matches||`ontouchstart`in window);function ae(e,t){if(!t)return;let n=navigator.userActivation;if(!n||n.hasBeenActive)try{navigator.vibrate?.(e)}catch{}}var F=Math.PI*2,oe=Math.PI/180;function I(e,t,n){return e<t?t:e>n?n:e}function se(e,t,n){return e+(t-e)*n}function ce(e,t,n,r){return se(e,t,1-Math.exp(-n*r))}function le(e,t,n){return e<t?Math.min(e+n,t):Math.max(e-n,t)}function ue(e){return-(Math.cos(Math.PI*e)-1)/2}function de(e){for(;e>Math.PI;)e-=F;for(;e<-Math.PI;)e+=F;return e}function fe(e,t,n,r,i,a){let o=n-e,s=r-t,c=o*o+s*s,l=0;c>1e-9&&(l=I(((i-e)*o+(a-t)*s)/c,0,1));let u=e+o*l-i,d=t+s*l-a;return u*u+d*d}var pe=class{constructor(e=1){this.s=e>>>0||1}seed(e){this.s=e>>>0||1}next(){let e=this.s=this.s+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}},L=new pe((Date.now()^0x9e3779b9)>>>0),me=[`t1`,`t2`,`a3`,`a4`,`a5`,`b3`,`b4`,`b5`];function he(e){let t={t1:[100,0],t2:[250,0],a3:[600,0],a4:[1500,0],a5:[3500,1],b3:[600,0],b4:[1500,0],b5:[3500,1]},n={};for(let[r,i,a]of e)n[r]={id:r,name:i,desc:a,cost:t[r][0],pins:t[r][1]};return n}var ge={quill:{id:`quill`,slot:`main`,name:`Quill Blaster`,type:`sharp`,blurb:`Fast, reliable quills that fly toward your target.`,color:`#ffcf70`,pathA:{name:`Fanfire`,desc:`Wide spreads that cover the whole sky.`},pathB:{name:`Railquill`,desc:`Piercing speed that punches through lines and armor.`},nodes:he([[`t1`,`Quick Quills`,`+25% fire rate.`],[`t2`,`Barbed Tips`,`Quills pop 1 more balloon before stopping.`],[`a3`,`Triple Fan`,`Fire 3 quills in a fan.`],[`a4`,`Five-Way`,`Fire 5 quills in a wide fan, a little faster.`],[`a5`,`Porcupine Rain`,`LEGENDARY: every quill bursts into 3 more when it pops a balloon.`],[`b3`,`Supersonic`,`Quills fly twice as fast and pop 3 more balloons.`],[`b4`,`Tungsten Tips`,`Double damage, and armor no longer slows your quills.`],[`b5`,`Hyper Rail`,`LEGENDARY: every 6th shot is a rail that pierces across the whole screen.`]])},needle:{id:`needle`,slot:`pod`,name:`Needle Pod`,type:`sharp`,blurb:`A wing pod that aims needles at nearby balloons all by itself.`,color:`#8fe3ff`,pathA:{name:`Gatling`,desc:`More needles, faster and faster.`},pathB:{name:`Sniper`,desc:`Picks off the toughest targets with huge hits.`},nodes:he([[`t1`,`Quick Load`,`+30% fire rate.`],[`t2`,`Long Needles`,`Needles pop 1 more balloon.`],[`a3`,`Twin Needles`,`Fires 2 needles at once.`],[`a4`,`Spin-Up`,`Fires faster and faster while shooting.`],[`a5`,`Needle Storm`,`LEGENDARY: a storm of needles, 30 per second.`],[`b3`,`Marksman`,`Aims at the toughest balloon. 3x damage.`],[`b4`,`Crit Tips`,`25% chance to land a 3x critical hit.`],[`b5`,`Deadeye`,`LEGENDARY: 10x damage to heavies and bosses.`]])},frost:{id:`frost`,slot:`pod`,name:`Frost Pod`,type:`frost`,blurb:`Sprays freezing mist that slows balloons down.`,color:`#bdf0ff`,pathA:{name:`Deep Freeze`,desc:`Freeze balloons solid, then shatter them.`},pathB:{name:`Blizzard`,desc:`Slow down the whole sky.`},nodes:he([[`t1`,`Long Spray`,`A longer frost cone.`],[`t2`,`Flash Chill`,`Chills balloons twice as fast.`],[`a3`,`Freeze Solid`,`Chilled balloons freeze solid and take +50% damage.`],[`a4`,`Shatter`,`Frozen balloons shatter when popped, hitting balloons nearby.`],[`a5`,`Absolute Zero`,`LEGENDARY: shards freeze other balloons, setting off chain reactions.`],[`b3`,`Cold Aura`,`Balloons near you are slowed.`],[`b4`,`Ice Wind`,`The aura also slows enemy shots.`],[`b5`,`Whiteout`,`LEGENDARY: everything on screen moves 40% slower.`]])},missile:{id:`missile`,slot:`backpack`,name:`Missile Rack`,type:`blast`,blurb:`A backpack that fires homing missiles every few seconds.`,color:`#ff9a62`,pathA:{name:`Swarm Rack`,desc:`Lots and lots of little missiles.`},pathB:{name:`Heavy Payload`,desc:`Fewer, much bigger booms.`},nodes:he([[`t1`,`Extra Missile`,`+1 missile per salvo.`],[`t2`,`Fast Reload`,`Salvos come every 3 seconds.`],[`a3`,`Double Salvo`,`Twice as many mini-missiles.`],[`a4`,`Cluster Tips`,`Missiles split in two when they hit.`],[`a5`,`Micro-Missile Hive`,`LEGENDARY: 24 mini-missiles per salvo.`],[`b3`,`Big Missile`,`One huge missile with a big blast.`],[`b4`,`Heavy Blast`,`+50% blast damage and size.`],[`b5`,`Pop Nuke`,`LEGENDARY: a blast across the whole screen every 15 seconds.`]])}},_e={main:`Main Weapon`,podL:`Left Wing Pod`,podR:`Right Wing Pod`,backpack:`Backpack`};function ve(e,t){if(e[t])return!1;switch(t){case`t1`:return!0;case`t2`:return!!e.t1;case`a3`:case`b3`:return!!e.t2;case`a4`:return!!e.a3;case`a5`:return!!e.a4;case`b4`:return!!e.b3;case`b5`:return!!e.b4}}function ye(e){return e[0]===`a`?`A`:e[0]===`b`?`B`:null}var be=[0xff4d6d,0xff8c42,0xffd23f,4054167,5032432,8088831,0xff6fd8],R={bobber:{name:`Bobber`,hp:1,r:.78,scale:.92,value:1,breeze:1.5},nester:{name:`Nester`,hp:1,r:1.02,scale:.78,value:2,breeze:2},zipper:{name:`Zipper`,hp:2,r:.72,scale:1,value:2,breeze:1.5},splitter:{name:`Splitter`,hp:4,r:1.35,scale:1.55,value:1,breeze:4},popper:{name:`Popper`,hp:2,r:.84,scale:.98,value:2,breeze:1.5},gift:{name:`Gift Balloon`,hp:3,r:.88,scale:.95,value:3,breeze:0,flee:!0},golden:{name:`Golden Balloon`,hp:10,r:.85,scale:.98,value:40,breeze:0,flee:!0},pup:{name:`Balloon Pup`,hp:5,r:1.05,scale:1,value:8,breeze:5,contact:!0},duck:{name:`Rubber Ducky`,hp:22,r:1.55,scale:1.6,value:25,breeze:8,contact:!0,heavy:!0,resist:{sharp:.6}},lifter:{name:`Lifter`,hp:1,r:.74,scale:.86,value:2,breeze:0},duckling:{name:`Duckling`,hp:1,r:.66,scale:.75,value:1,breeze:1},dummy:{name:`Practice Dummy`,hp:999999,r:.95,scale:1.1,value:0,breeze:0}},xe=[{hp:1,r:.74,scale:.86,breeze:1.5},{hp:2,r:1.02,scale:1.18,breeze:2.5},{hp:4,r:1.35,scale:1.55,breeze:4}],Se=0xa66cff,Ce=0xffb703,z=0xffc93c,we=0xffe14d,B=class{constructor(e,t,n){this.make=e,this.cap=n,this.items=[],this.free=[];for(let n=0;n<t;n++)this.free.push(e())}get count(){return this.items.length}spawn(){if(this.items.length>=this.cap)return null;let e=this.free.pop()??this.make();return e.alive=!0,this.items.push(e),e}compact(){let e=this.items,t=0;for(let n=0;n<e.length;n++){let r=e[n];r.alive?e[t++]=r:this.free.push(r)}e.length=t}clear(){for(let e of this.items)e.alive=!1,this.free.push(e);this.items.length=0}},Te=1.2;function Ee(e){let t={};if(!e)return t;let n=e.nodes;return n.t1&&(t.t1=!0),n.t2&&(t.t2=!0),e.path===`A`?(n.a3&&(t.a3=!0),n.a4&&(t.a4=!0),n.a5&&(t.a5=!0)):(n.b3&&(t.b3=!0),n.b4&&(t.b4=!0),n.b5&&(t.b5=!0)),t}function et(e){let t=5.2,n=1,r=0,i=30,a=1,o=0;return e.t1&&(t*=1.25),e.t2&&(o+=1),e.a3&&(n=3,r=.2),e.a4&&(n=5,r=.17,t*=1.15),e.b3&&(i*=2,o+=3),e.b4&&(a*=2),{interval:1/t,count:n,spread:r,speed:i,dmg:a,pierce:o,life:31/i,split:!!e.a5,ignoreResist:!!e.b4,railEvery:e.b5?6:0}}function tt(e){let t=2.5;return e.t1&&(t*=1.3),e.a5&&(t=30),{interval:1/t,twin:!!e.a3,spinUp:!!e.a4&&!e.a5,storm:!!e.a5,dmg:e.b3?3:1,pierce:+!!e.t2,crit:e.b4?.25:0,critMul:3,heavyMul:e.b5?10:1,tough:!!e.b3,reachK:e.b3?1:.75,speed:e.b3?44:34}}function nt(e){return{range:e.t1?8.5:6.5,half:.42,chill:e.t2?1.7:.85,dps:.8,freezeSolid:!!e.a3,shatter:!!e.a4,absZero:!!e.a5,aura:!!e.b3,iceWind:!!e.b4,whiteout:!!e.b5}}function rt(e){let t={interval:4,count:2,mini:!1,cluster:!1,big:!1,blast:2.2,blastDmg:2,heavyMul:1,nuke:!1};return e.t1&&(t.count+=1),e.t2&&(t.interval=3),e.a3&&(t.count*=2,t.mini=!0,t.blast=1.6,t.blastDmg=1.6),e.a4&&(t.cluster=!0),e.a5&&(t.count=24),e.b3&&(t.count=1,t.big=!0,t.blast=3.8,t.blastDmg=7,t.heavyMul=1.5),e.b4&&(t.blast*=1.5,t.blastDmg*=1.5),e.b5&&(t.nuke=!0),t}var it=class{constructor(e){this.w=e,this.quill=et({}),this.pods=[],this.missile=null,this.firing=!0,this.quillT=0,this.shotCount=0,this.missileT=2,this.nukeT=15,this.stormT=0,this.stormAng=0,this.frozenBonus=!1,this.shatter=!1,this.absZero=!1,this.iceWind=!1,this.whiteout=!1,this.aura=!1,this.quillFireT=0,this.missileFireT=9,this.railSrc={id:0,alive:!1,kind:`quill`,x:0,z:0,px:0,pz:0,vx:0,vz:0,r:.4,dmg:4,pierce:99,life:1,maxLife:1,dtype:`sharp`,hits:[],split:!1,ignoreResist:!0,crit:0,critMul:1,heavyMul:1,target:-1,turn:0,blast:0,blastDmg:0,splitOnHit:0,freezeOnHit:!1,big:!1,tref:null,tboss:!1,quiet:!1}}quillSpeed(){return this.quill.speed*this.w.speedScale}configure(e,t){this.quill=et(Ee(t.quill)),this.pods=[];let n=(e,n)=>{if(!e||!t[e]?.owned||e!==`needle`&&e!==`frost`)return;let r=Ee(t[e]);this.pods.push({side:n,fam:e,needle:e===`needle`?tt(r):null,frost:e===`frost`?nt(r):null,t:0,spin:0,aim:0,active:!1,fireT:9,range:0})};n(e.podL,-1),e.podR!==e.podL&&n(e.podR,1),this.missile=e.backpack===`missile`&&t.missile?.owned?rt(Ee(t.missile)):null;let r=this.pods.find(e=>e.frost)?.frost??null;this.frozenBonus=!!r?.freezeSolid,this.shatter=!!r?.shatter,this.absZero=!!r?.absZero,this.aura=!!r?.aura,this.iceWind=!!r?.iceWind,this.whiteout=!!r?.whiteout}resetTimers(){this.quillT=.3,this.shotCount=0,this.missileT=2.5,this.nukeT=15,this.stormT=0;for(let e of this.pods)e.t=0,e.spin=0,e.active=!1}podPos(e){let t=this.w.hero;return[t.x+e.side*Te,t.z+.15]}update(e){let t=this.w,n=t.hero;if(this.quillFireT+=e,this.missileFireT+=e,!this.firing||!t.heroActive){for(let e of this.pods)e.active=!1;return}let r=t.pw.frenzy>0?2:1;for(this.quillT-=e*r,this.quillT<-this.quill.interval&&(this.quillT=0);this.quillT<=0;)this.quillT+=this.quill.interval,this.fireQuill();for(let t of this.pods)t.fireT+=e,t.needle?this.updateNeedle(t,t.needle,e,r):t.frost&&this.updateFrost(t,t.frost,e);let i=this.missile;if(i&&(this.missileT-=e*r,this.missileT<=0&&(this.anyTarget()?(this.missileT=i.interval,this.fireSalvo(i)):this.missileT=.2),i.nuke&&(this.nukeT-=e,this.nukeT<=0&&this.anyTarget()))){this.nukeT=15;let e=t.bounds;t.blastNow(0,e.zMid,Math.max(e.halfW,e.halfD)*1.6,10,3),t.label(`POP NUKE!`,n.x,n.z-3,`#ffb36b`)}if(n.specialT>0)for(this.stormT-=e;this.stormT<=0;){this.stormT+=1/44;for(let e=0;e<2;e++){let r=this.stormAng+e*Math.PI,i=22*t.speedScale,a=t.spawnShot(`storm`,n.x+Math.sin(r)*.8,n.z-Math.cos(r)*.8,Math.sin(r)*i,-Math.cos(r)*i,1.25);a&&(a.dmg=2*this.quill.dmg,a.pierce=2,a.r=.3)}this.stormAng+=.31}}anyTarget(){let e=this.w;if(e.boss&&e.boss.hittable())return!0;for(let t of e.balloons.items)if(t.alive&&t.rise<=0&&t.kind!==`dummy`&&t.z>e.bounds.zTop-1)return!0;return!1}fireQuill(){let e=this.w,t=e.hero,n=this.quill,r=e.pw.giant>0,i=this.quillSpeed(),a=e.reach()/i;this.shotCount++,this.quillFireT=0;let o=n.count;for(let s=0;s<o;s++){let c=t.aim+(s-(o-1)/2)*n.spread,l=Math.sin(c),u=-Math.cos(c),d=e.spawnShot(`quill`,t.x+l*.9,t.z+u*.9,l*i,u*i,a);if(!d)break;d.dmg=n.dmg*(r?2:1),d.pierce=n.pierce+ +!!r,d.r=r?.55:.24,d.big=r,d.split=n.split,d.ignoreResist=n.ignoreResist}if(n.railEvery>0&&this.shotCount%n.railEvery===0){let r=e.depth()*1.3,i=Math.sin(t.aim),a=-Math.cos(t.aim),o=this.railSrc;o.ignoreResist=!0,o.heavyMul=1,o.crit=0,o.freezeOnHit=!1,e.railHit(t.x+i*.8,t.z+a*.8,t.x+i*r,t.z+a*r,.45,4*n.dmg,o)}e.emit({type:`shoot`,kind:`quill`})}updateNeedle(e,t,n,r){let i=this.w,[a,o]=this.podPos(e),s=i.reach()*t.reachK,c=t.speed*i.speedScale,l=i.findTarget(a,o,s,t.tough?`tough`:`near`),u=0,d=0,f=0,p=0;if(l)u=l.x,d=l.z,f=(l.x-l.px)*60,p=(l.z-l.pz)*60;else if(i.boss&&i.boss.hittable()&&Math.hypot(i.boss.x-a,i.boss.z-o)<s+i.boss.r)u=i.boss.x,d=i.boss.z,f=(i.boss.x-i.boss.px)*60,p=(i.boss.z-i.boss.pz)*60;else{e.spin=0,e.active=!1,e.t=Math.max(e.t,0),e.aim*=.9;return}e.active=!0;let m=Math.hypot(u-a,d-o)/c,h=Math.atan2(u+f*m-a,-(d+p*m-o));e.aim=h,e.spin=Math.min(3,e.spin+n);let g=t.spinUp?1+e.spin/3:1;e.t-=n*r*g;let _=0;for(;e.t<=0&&_++<4;){e.t+=t.interval,e.fireT=0;let n=t.twin?2:1;for(let e=0;e<n;e++){let r=n===2?e===0?-.2:.2:0,l=h+(t.storm?i.rng.range(-.07,.07):0),u=Math.cos(l)*r,d=Math.sin(l)*r,f=i.spawnShot(`needle`,a+u,o+d,Math.sin(l)*c,-Math.cos(l)*c,(s+2)/c);if(!f)break;f.dmg=t.dmg,f.pierce=t.pierce,f.crit=t.crit,f.critMul=t.critMul,f.heavyMul=t.heavyMul,f.r=.2}i.emit({type:`shoot`,kind:`needle`})}e.t<-t.interval&&(e.t=0)}updateFrost(e,t,n){let r=this.w,i=r.hero,[a,o]=this.podPos(e);if(e.aim=i.aim,e.active=!0,e.range=t.range*Math.min(1.5,r.speedScale),r.coneEffect(a,o,i.aim,e.range,t.half,t.chill,t.dps,n,t.freezeSolid),t.aura){let e=5.5,t=r.queryRect(i.x-e-2,i.z-e-2,i.x+e+2,i.z+e+2);for(let n=0;n<t;n++){let t=r.cand[n];t.alive&&(t.x-i.x)**2+(t.z-i.z)**2<e*e&&(t.slow=.15)}}}fireSalvo(e){let t=this.w,n=t.hero;this.missileFireT=0;let r=e.count,i=r>8?2.6:r>3?1.6:1;for(let a=0;a<r;a++){let o=(r===1?0:a/(r-1)-.5)*i,s=(e.mini?11:9)*t.speedScale,c=t.spawnShot(`missile`,n.x+Math.sin(o)*.4,n.z+.35,Math.sin(o)*s,-Math.cos(o)*s,3.4);if(!c)break;c.turn=e.mini?7:e.big?3.6:5,c.blast=e.blast,c.blastDmg=e.blastDmg,c.heavyMul=e.heavyMul,c.splitOnHit=e.cluster?2:0,c.big=e.big,c.r=e.big?.55:e.mini?.25:.32,c.dtype=`blast`;let l=t.findTarget(c.x,c.z,30*t.speedScale,e.big?`tough`:`near`,!0);l?(c.tref=l,l.missileLock++):t.boss&&t.boss.hittable()&&(c.tboss=!0)}t.emit({type:`shoot`,kind:`missile`})}rainSplit(e,t){let n=this.w,r=Math.atan2(e.vx,-e.vz);for(let i=-1;i<=1;i++){let a=r+i*.55,o=n.spawnShot(`mini`,t.x,t.z,Math.sin(a)*24,-Math.cos(a)*24,.55);if(!o)break;o.dmg=e.dmg,o.pierce=0,o.r=.2,o.hits.push(t.id),o.ignoreResist=e.ignoreResist}}clusterSplit(e){let t=this.w;for(let n=0;n<e.splitOnHit;n++){let n=t.rng.range(0,F),r=t.spawnShot(`missile`,e.x,e.z,Math.sin(n)*8,-Math.cos(n)*8,1.6);if(!r)break;r.turn=7,r.blast=1.3,r.blastDmg=1,r.r=.22,r.dtype=`blast`,r.splitOnHit=0}}shatterShards(e){let t=this.w;t.emit({type:`shatter`,x:e.x,z:e.z});for(let n=0;n<6;n++){let r=n/6*F+t.rng.range(0,.5),i=t.spawnShot(`shard`,e.x,e.z,Math.sin(r)*16,-Math.cos(r)*16,.4);if(!i)break;i.dmg=1,i.r=.25,i.hits.push(e.id),i.freezeOnHit=this.absZero}}bristle(){let e=this.w,t=e.hero;for(let n=0;n<16;n++){let r=n/16*F,i=e.spawnShot(`quill`,t.x,t.z,Math.sin(r)*20,-Math.cos(r)*20,.9);if(!i)break;i.dmg=1,i.pierce=1}}},at=[0,15,40,80,150,250,400,600],ot=2.5,st=.42,ct=1.1,lt=.16,ut={frenzy:6,giant:8,slowmo:5,golden:10},dt=2.5,ft=1.7,pt=.56,mt=[`frenzy`,`bubble`,`heart`,`popbomb`,`giant`,`slowmo`,`golden`];function ht(){return{id:0,alive:!1,kind:`bobber`,nx:0,nz:0,nvx:0,nvz:0,x:0,z:0,px:0,pz:0,r:1,scale:1,hp:1,maxHp:1,shell:0,tier:0,color:0xffffff,age:0,flash:0,rise:0,riseDur:1,move:`drift`,t:0,sx:0,sz:0,a:0,b:0,c:0,d:0,path:null,state:0,stateT:0,heading:0,value:1,breeze:1,contact:!1,flee:!1,group:0,slow:0,chill:0,frozen:0,stamp:0,wob:0,hitDir:0,powerup:null,missileLock:0,counts:!0,y:0}}function gt(){return{id:0,alive:!1,kind:`quill`,x:0,z:0,px:0,pz:0,vx:0,vz:0,r:.2,dmg:1,pierce:0,life:1,maxLife:1,dtype:`sharp`,hits:[],split:!1,ignoreResist:!1,crit:0,critMul:1,heavyMul:1,target:-1,turn:0,blast:0,blastDmg:0,splitOnHit:0,freezeOnHit:!1,big:!1,tref:null,tboss:!1,quiet:!1}}function _t(){return{alive:!1,kind:`gumball`,x:0,z:0,px:0,pz:0,vx:0,vz:0,r:.4,life:1,grow:0,age:0}}function vt(){return{alive:!1,kind:`frenzy`,x:0,z:0,px:0,pz:0,vx:0,vz:0,age:0}}function yt(){return{alive:!1,id:0,group:0,kind:`sheep`,x:0,z:0,px:0,pz:0,falling:0,lost:!1,y:0}}function bt(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}function xt(){return{total:0,popped:0,escaped:0,hits:0,goldens:0,pins:0,rescued:0,cargoTotal:0,cargoLost:0,breezeMin:100,maxCombo:0,confetti:0,bossStart:-1,bossTime:0,time:0}}var St=class{constructor(){this.x=0,this.z=0,this.px=0,this.pz=0,this.tx=0,this.tz=0,this.vx=0,this.vz=0,this.hearts=4,this.maxHearts=4,this.iframes=0,this.dashT=0,this.dashCd=0,this.dashDX=0,this.dashDZ=-1,this.special=0,this.specialT=0,this.bubble=!1,this.aim=0,this.tilt=0,this.hurtT=9,this.specialReadyShown=!1}reset(e,t,n){this.x=this.px=this.tx=e,this.z=this.pz=this.tz=t,this.vx=this.vz=0,this.hearts=this.maxHearts=n,this.iframes=0,this.dashT=0,this.dashCd=0,this.special=0,this.specialT=0,this.bubble=!1,this.aim=0,this.tilt=0,this.hurtT=9}},Ct=class{constructor(){this.bounds={halfW:8,zTop:-21,zBottom:5,zMid:-8,halfD:13,visHalfWTop:12,visHalfWBottom:8},this.rng=new pe(1),this.time=0,this.balloons=new B(ht,160,420),this.shots=new B(gt,300,1100),this.eshots=new B(_t,64,320),this.pickups=new B(vt,8,40),this.cargo=new B(yt,8,48),this.groups=new Map,this.events=[],this.hero=new St,this.control={dragX:0,dragZ:0,ax:0,az:0,dash:!1,special:!1,aimMode:`auto`,aimX:0,aimZ:0},this.boss=null,this.breeze=100,this.breezeMul=1,this.noFail=!1,this.speedScale=1,this.combo=0,this.comboLevel=0,this.comboT=0,this.confetti=0,this.pw={frenzy:0,giant:0,slowmo:0,golden:0},this.goldenGivesPin=!1,this.stats=xt(),this.failed=``,this.heroActive=!0,this.aimTarget=null,this.aimBoss=!1,this.retargetT=0,this.blasts=[],this.nextId=1,this.nextGroup=1,this.gx0=0,this.gz0=0,this.gcols=1,this.grows=1,this.cellCount=new Int32Array(1),this.cellStart=new Int32Array(2),this.cellItems=new Int32Array(512),this.cand=[],this.blastSrc=gt(),this.weapons=new it(this)}toX(e){return e*this.bounds.halfW}toZ(e){return this.bounds.zMid+e*this.bounds.halfD}toNX(e){return e/this.bounds.halfW}toNZ(e){return(e-this.bounds.zMid)/this.bounds.halfD}setBounds(e){this.bounds=e,this.speedScale=I((e.zBottom-e.zTop)/27,.85,2.2);for(let e of this.balloons.items)e.x=e.px=this.toX(e.nx),e.z=e.pz=this.toZ(e.nz);let t=this.hero;t.tx=t.x=I(t.x,-e.halfW+.7,e.halfW-.7),t.tz=t.z=I(t.z,this.heroMinZ(),this.heroMaxZ())}heroMinZ(){return this.bounds.heroZMin??this.bounds.zTop+(this.bounds.zBottom-this.bounds.zTop)*.28}heroMaxZ(){return this.bounds.heroZMax??this.bounds.zBottom-1.1}heroStartZ(){return this.bounds.heroZStart??this.bounds.zBottom-4}depth(){return this.bounds.zBottom-this.bounds.zTop}reach(){return this.depth()*pt}reset(e,t){this.rng.seed(e),this.time=0,this.balloons.clear(),this.shots.clear(),this.eshots.clear(),this.pickups.clear(),this.cargo.clear(),this.groups.clear(),this.blasts.length=0,this.events.length=0,this.boss=null,this.breeze=100,this.breezeMul=1,this.noFail=!1,this.combo=0,this.comboLevel=0,this.comboT=0,this.confetti=0,this.pw.frenzy=this.pw.giant=this.pw.slowmo=this.pw.golden=0,this.stats=xt(),this.failed=``,this.aimTarget=null,this.aimBoss=!1,this.hero.reset(0,this.heroStartZ(),t),this.weapons.resetTimers();let n=this.control;n.dragX=n.dragZ=n.ax=n.az=0,n.dash=n.special=!1}emit(e){this.events.length<600&&this.events.push(e)}label(e,t,n,r=`#ffffff`){this.emit({type:`label`,text:e,x:t,z:n,color:r})}spawnBalloon(e,t,n,r={}){let i=this.balloons.spawn();if(!i)return null;let a=R[e];if(i.id=this.nextId++,i.kind=e,i.nx=i.sx=t,i.nz=i.sz=n,i.nvx=r.nvx??0,i.nvz=r.nvz??0,i.x=i.px=this.toX(t),i.z=i.pz=this.toZ(n),i.tier=r.tier??0,i.r=a.r,i.scale=a.scale,i.hp=i.maxHp=r.hp??a.hp,i.breeze=a.breeze,i.value=r.value??a.value,e===`splitter`){let e=I(i.tier,0,2),t=xe[e];i.tier=e,i.r=t.r,i.scale=t.scale,i.hp=i.maxHp=r.hp??t.hp,i.breeze=t.breeze}return i.shell=+(e===`nester`),i.color=r.color??this.defaultColor(e),i.age=0,i.flash=0,i.rise=i.riseDur=r.rise??0,i.move=r.move??`drift`,i.t=0,i.a=r.a??0,i.b=r.b??0,i.c=r.c??0,i.d=r.d??0,i.path=r.path??null,i.state=r.state??0,i.stateT=r.stateT??0,i.heading=0,i.contact=!!a.contact,i.flee=!!a.flee,i.group=r.group??0,i.slow=0,i.chill=0,i.frozen=0,i.stamp=0,i.wob=0,i.hitDir=0,i.powerup=r.powerup??null,i.missileLock=0,i.y=i.rise>0?-9:0,i.counts=r.counts??(e!==`gift`&&e!==`golden`&&e!==`lifter`&&e!==`dummy`),i.move===`path`&&i.path&&i.path.length>=4&&(i.nx=i.sx=i.path[0],i.nz=i.sz=i.path[1],i.a=r.pathDur??8,i.x=i.px=this.toX(i.nx),i.z=i.pz=this.toZ(i.nz)),i.counts&&this.stats.total++,i}defaultColor(e){switch(e){case`splitter`:return Se;case`popper`:return Ce;case`golden`:return z;case`duckling`:case`duck`:return we;case`gift`:return 0xff5c8a;case`pup`:return 0xff8fb8;case`lifter`:return this.rng.pick(be);case`zipper`:return this.rng.pick([5032432,4054167,8088831]);case`nester`:return this.rng.pick([0xff4d6d,0xff8c42,8088831,4054167]);case`dummy`:return 0xd9c7a3;default:return this.rng.pick(be)}}spawnShot(e,t,n,r,i,a){let o=this.shots.spawn();return o?(o.id=this.nextId++,o.kind=e,o.x=o.px=t,o.z=o.pz=n,o.vx=r,o.vz=i,o.r=.22,o.dmg=1,o.pierce=0,o.life=o.maxLife=a,o.dtype=`sharp`,o.hits.length=0,o.split=!1,o.ignoreResist=!1,o.crit=0,o.critMul=1,o.heavyMul=1,o.target=-1,o.turn=0,o.blast=0,o.blastDmg=0,o.splitOnHit=0,o.freezeOnHit=!1,o.big=!1,o.tref=null,o.tboss=!1,o.quiet=!1,o):null}spawnEnemyShot(e,t,n,r,i,a,o=6,s=0){let c=this.eshots.spawn();return c?(c.kind=e,c.x=c.px=t,c.z=c.pz=n,c.vx=r*this.speedScale,c.vz=i*this.speedScale,c.r=a,c.life=o,c.grow=s,c.age=0,c):null}spawnPickup(e,t,n){let r=this.pickups.spawn();r&&(r.kind=e,r.x=r.px=t,r.z=r.pz=n,r.vx=this.rng.range(-1,1),r.vz=-2.5,r.age=0)}randomPowerup(){let e=this.hero,t=[`frenzy`,`frenzy`,`bubble`,`popbomb`,`giant`,`slowmo`,`golden`];return e.hearts<e.maxHearts&&t.push(`heart`,`heart`),e.bubble&&t.splice(t.indexOf(`bubble`),1),this.rng.pick(t)}spawnLifterGroup(e,t,n,r,i=1.3){let a=this.cargo.spawn();if(!a)return;let o=this.nextGroup++,s=this.toX(t),c=this.toZ(n);a.id=o,a.group=o,a.kind=e,a.x=a.px=s,a.z=a.pz=c,a.falling=0,a.lost=!1,a.y=-9;let l={id:o,x0:s,x:s,z:c,speed:i,sway:e===`barn`?.6:1.1,t:this.rng.range(0,6),rise:1.4,cargo:a,members:0,kind:e};this.groups.set(o,l);let u=e===`barn`;for(let e=0;e<r;e++){let t=e/r*Math.PI*2+.3,n=u?1.9+e%2*.6:r===1?0:.75,i=Math.cos(t)*n,a=Math.sin(t)*n*.7-(u?.6:.4);this.spawnBalloon(`lifter`,this.toNX(s+i),this.toNZ(c+a),{move:`group`,group:o,a:i,b:a,c:this.rng.range(0,6),rise:1.4})&&l.members++}this.stats.cargoTotal++}addBlast(e,t,n,r,i=0,a=`blast`,o=1,s=!1,c=!1){this.blasts.length>120||this.blasts.push({x:e,z:t,r:n,dmg:r,dtype:a,delay:i,heavyMul:o,freeze:s,big:c})}step(e){this.time+=e,this.stats.time+=e,this.updateTimers(e),this.heroActive&&this.updateHero(e),this.updateAim(e),this.updateGroups(e),this.updateBalloons(e),this.buildGrid(),this.weapons.update(e),this.updateShots(e),this.updateBlasts(e),this.boss&&(this.boss.update(this,e),this.boss.gone&&(this.boss=null)),this.updateEnemyShots(e),this.updatePickups(e),this.updateCargo(e),this.heroActive&&this.heroContacts(),this.balloons.compact(),this.shots.compact(),this.eshots.compact(),this.pickups.compact(),this.cargo.compact(),this.breeze<this.stats.breezeMin&&(this.stats.breezeMin=this.breeze),!this.noFail&&this.heroActive&&!this.failed&&this.breeze<=0&&(this.breeze=0,this.failed=`breeze`)}globalSlow(){return(this.pw.slowmo>0?.4:1)*(this.weapons.whiteout?.6:1)}updateTimers(e){let t=this.pw;t.frenzy>0&&(t.frenzy=Math.max(0,t.frenzy-e)),t.giant>0&&(t.giant=Math.max(0,t.giant-e)),t.slowmo>0&&(t.slowmo=Math.max(0,t.slowmo-e)),t.golden>0&&(t.golden=Math.max(0,t.golden-e)),this.combo>0&&(this.comboT-=e,this.comboT<=0&&(this.combo=0,this.comboLevel>0&&(this.comboLevel=0,this.emit({type:`combo`,level:0}))))}updateHero(e){let t=this.hero,n=this.control,r=this.bounds;t.px=t.x,t.pz=t.z,t.hurtT+=e,t.iframes>0&&(t.iframes-=e),t.dashCd>0&&(t.dashCd-=e),t.specialT>0&&(t.specialT-=e,t.specialT<=0&&(t.specialT=0));let i=-r.halfW+.7,a=r.halfW-.7,o=this.heroMinZ(),s=this.heroMaxZ();if(t.tx=I(t.tx+n.dragX+n.ax*15*e,i,a),t.tz=I(t.tz+n.dragZ+n.az*15*e,o,s),n.dragX=0,n.dragZ=0,t.dashT>0){t.dashT-=e;let n=5.2/lt;t.x=I(t.x+t.dashDX*n*e,i,a),t.z=I(t.z+t.dashDZ*n*e,o,s),t.tx=t.x,t.tz=t.z}else t.x=ce(t.x,t.tx,26,e),t.z=ce(t.z,t.tz,26,e);t.vx=(t.x-t.px)/e,t.vz=(t.z-t.pz)/e,t.tilt=ce(t.tilt,I(-t.vx*.035,-.6,.6),10,e),n.dash&&(n.dash=!1,t.dashCd<=0&&this.startDash()),n.special&&(n.special=!1,t.special>=1&&t.specialT<=0&&this.startSpecial())}startDash(){let e=this.hero,t=this.control,n=0,r=0,i=Math.hypot(e.vx,e.vz);Math.hypot(t.ax,t.az)>.2?(n=t.ax,r=t.az):i>1.5?(n=e.vx,r=e.vz):r=-1;let a=Math.hypot(n,r)||1;e.dashDX=n/a,e.dashDZ=r/a,e.dashT=lt,e.dashCd=ct,e.iframes=Math.max(e.iframes,.34),this.emit({type:`dash`,x:e.x,z:e.z})}startSpecial(){let e=this.hero;e.special=0,e.specialT=3,e.iframes=Math.max(e.iframes,3.3),e.specialReadyShown=!1;for(let e of this.eshots.items)e.alive&&(e.alive=!1,this.emit({type:`shatter`,x:e.x,z:e.z}));this.emit({type:`special`,x:e.x,z:e.z})}addSpecial(e){let t=this.hero;t.specialT>0||(t.special=Math.min(1,t.special+e))}updateAim(e){let t=this.hero,n=this.control,r=0;if(n.aimMode===`point`)r=Math.atan2(n.aimX-t.x,-(n.aimZ-t.z)),this.aimTarget=null,this.aimBoss=!1;else if(n.aimMode===`dir`)r=Math.atan2(n.aimX,-n.aimZ),this.aimTarget=null,this.aimBoss=!1;else{this.retargetT-=e;let n=this.aimTarget,i=this.aimBoss?!!this.boss&&this.boss.hittable():!!n&&n.alive&&n.rise<=0;(this.retargetT<=0||!i)&&(this.retargetT=.12,this.pickTarget());let a=this.weapons.quillSpeed();if(this.aimBoss&&this.boss){let n=this.boss,i=Math.hypot(n.x-t.x,n.z-t.z)/a,o=n.x+(n.x-n.px)/e*i*.6,s=n.z+(n.z-n.pz)/e*i*.6;r=Math.atan2(o-t.x,-(s-t.z))}else if(this.aimTarget){let n=this.aimTarget,i=Math.hypot(n.x-t.x,n.z-t.z)/a,o=n.x+(n.x-n.px)/e*i,s=n.z+(n.z-n.pz)/e*i;r=Math.atan2(o-t.x,-(s-t.z))}else r=0;r=I(r,-1.35,1.35)}let i=de(r-t.aim),a=13*e;t.aim+=I(i,-a,a)}pickTarget(){let e=this.hero,t=Math.cos(1.22),n=null,r=1/0,i=this.aimTarget;for(let a of this.balloons.items){if(!a.alive||a.rise>0||a.kind===`dummy`)continue;let o=a.x-e.x,s=a.z-e.z,c=Math.hypot(o,s);if(c>this.reach()*1.08||c>2.2&&-s/c<t||a.z<this.bounds.zTop-1.5)continue;let l=c*.55-this.toNZ(a.z)*7;a.contact&&(l-=5),(a.kind===`gift`||a.kind===`golden`)&&(l-=6),a.kind===`lifter`&&(l-=3),a===i&&(l-=2.5),l<r&&(r=l,n=a)}this.aimTarget=n,this.aimBoss=!1;let a=this.boss;if(a&&a.hittable()){let i=a.x-e.x,o=a.z-e.z,s=Math.hypot(i,o);if(s<this.reach()*1.08+a.r&&(s<3||-o/s>=t-.1)){let e=s*.55-this.toNZ(a.z)*7+3.5;(!n||e<r)&&(this.aimTarget=null,this.aimBoss=!0)}}}findTarget(e,t,n,r=`near`,i=!1){let a=null,o=1/0,s=n*n;for(let n of this.balloons.items){if(!n.alive||n.rise>0||n.kind===`dummy`||n.z<this.bounds.zTop-1)continue;let c=(n.x-e)*(n.x-e)+(n.z-t)*(n.z-t);if(c>s)continue;let l=r===`tough`?-(n.hp+n.shell)*100+Math.sqrt(c):Math.sqrt(c)-this.toNZ(n.z)*3;i&&(l+=n.missileLock*8),l<o&&(o=l,a=n)}return a}updateGroups(e){let t=this.globalSlow();for(let n of this.groups.values()){if(n.rise>0){n.rise-=e,n.cargo.y=-9*Math.max(0,n.rise/1.4)**2;continue}n.cargo.y=0,n.t+=e*t,n.z-=n.speed*e*t,n.x=n.x0+Math.sin(n.t*.7)*n.sway;let r=n.cargo;if(r.px=r.x,r.pz=r.z,r.x=n.x,r.z=n.z,n.z<this.bounds.zTop-3.5){for(let e of this.balloons.items)e.alive&&e.group===n.id&&(e.alive=!1);r.lost=!0,r.alive=!1,this.groups.delete(n.id),this.stats.cargoLost++,this.heroActive&&!this.noFail&&(this.breeze=Math.max(0,this.breeze-(n.kind===`barn`?15:4)*this.breezeMul)),this.emit({type:`cargoLost`})}}}balloonSlow(e,t){if(e.frozen>0)return 0;let n=t*(1-.55*e.chill);return e.slow>0&&(n*=.55),n}updateBalloons(e){let t=this.globalSlow();this.hero;let n=this.bounds;for(let r of this.balloons.items){if(!r.alive)continue;if(r.px=r.x,r.pz=r.z,r.age+=e,r.flash>0&&(r.flash-=e),r.wob>.001&&(r.wob*=Math.exp(-7*e)),r.slow>0&&(r.slow-=e),r.frozen>0?(r.frozen-=e,r.frozen<=0&&(r.frozen=0,r.chill=.4)):r.chill>0&&(r.chill=Math.max(0,r.chill-.3*e)),r.rise>0){r.rise-=e;let t=Math.max(0,r.rise/r.riseDur);if(r.y=-9*t*t,r.move!==`group`){r.x=this.toX(r.nx),r.z=this.toZ(r.nz);continue}}else r.y=0;let i=e*this.balloonSlow(r,t);switch(r.t+=i,r.move){case`drift`:r.nx=r.sx+r.nvx*r.t+r.a*Math.sin(r.t*r.b+r.c),r.nz=r.sz+r.nvz*r.t;break;case`path`:this.movePath(r);break;case`zip`:this.moveZip(r,i);break;case`hover`:this.moveHover(r,i);break;case`flee`:r.nx=r.sx+r.nvx*r.t,r.nz=r.sz+r.nvz*r.t+r.a*Math.sin(r.t*r.b+r.c);break;case`chase`:this.moveChase(r,i,e);break;case`free`:r.nx+=r.nvx*i,r.nz+=r.nvz*i,r.nvx*=Math.exp(-1.8*i),r.nvz=le(r.nvz,r.a,.9*i);break;case`ring`:{r.c+=r.b*i,r.a+=r.d*i;let e=this.toX(r.sx),t=this.toZ(r.sz);r.state===1&&this.boss&&(e=this.boss.x,t=this.boss.z),r.x=e+Math.cos(r.c)*r.a,r.z=t+Math.sin(r.c)*r.a*.85,r.nx=this.toNX(r.x),r.nz=this.toNZ(r.z);break}case`group`:{let e=this.groups.get(r.group);e?(r.x=e.x+r.a+Math.sin(r.age*1.4+r.c)*.12,r.z=e.z+r.b+Math.cos(r.age*1.1+r.c)*.08,r.nx=this.toNX(r.x),r.nz=this.toNZ(r.z)):(r.move=`free`,r.nvx=0,r.nvz=-.25,r.a=-.25)}}r.move!==`ring`&&r.move!==`group`&&r.move!==`chase`&&(r.x=this.toX(r.nx),r.z=this.toZ(r.nz)),r.flee||r.move===`ring`?r.age>1.5&&(r.nx<-1.45||r.nx>1.45||r.nz>1.3||r.nz<-1.7)&&(r.alive=!1):r.kind===`lifter`?r.nz<-2.2&&(r.alive=!1):r.z>n.zBottom+r.r+.4||r.nx<-1.8||r.nx>1.8?this.escape(r):r.nz<-3.5&&(r.alive=!1)}}movePath(e){let t=e.path,n=t.length/2,r=e.a,i=e.t/r*(n-1);if(i>=n-1){let i=r/(n-1),a=(t[(n-1)*2]-t[(n-2)*2])/i,o=(t[(n-1)*2+1]-t[(n-2)*2+1])/i;e.move=`drift`,e.sx=t[(n-1)*2],e.sz=t[(n-1)*2+1],e.nvx=a,e.nvz=Math.max(o,.08),e.a=0,e.t=0,e.nx=e.sx,e.nz=e.sz;return}let a=Math.floor(i),o=i-a,s=Math.max(0,a-1),c=Math.min(n-1,a+1),l=Math.min(n-1,a+2);e.nx=bt(t[s*2],t[a*2],t[c*2],t[l*2],o),e.nz=bt(t[s*2+1],t[a*2+1],t[c*2+1],t[l*2+1],o)}moveZip(e,t){if(e.state===0){if(e.stateT-=t,e.nz+=.02*t,e.nx=e.a+Math.sin(e.t*11)*.006,e.stateT<=0){e.state=1,e.stateT=.42,e.a=e.nx,e.b=e.nz;let t=e.nx>0?-1:1;e.c=I(e.nx+t*this.rng.range(.4,.85),-.88,.88),e.d=e.nz<-.95?-.8:e.nz+this.rng.range(.13,.24)}}else{e.stateT-=t;let n=ue(1-Math.max(0,e.stateT)/.42);e.nx=se(e.a,e.c,n),e.nz=se(e.b,e.d,n),e.heading=Math.atan2(e.c-e.a,e.d-e.b),e.stateT<=0&&(e.state=0,e.stateT=this.rng.range(.35,.75),e.a=e.nx,e.b=e.nz)}}moveHover(e,t){if(e.state===0){let n=e.c-e.nx,r=e.d-e.nz,i=Math.hypot(n,r),a=.32*t;i<=a?(e.nx=e.c,e.nz=e.d,e.state=1,e.stateT=e.a):(e.nx+=n/i*a,e.nz+=r/i*a)}else e.b=le(e.b,.22,.12*t),e.nx=e.c+Math.sin(e.t*.9)*e.b,e.state===1?(e.nz=e.d+Math.sin(e.t*1.7)*.025,e.stateT-=t,e.stateT<=0&&(e.state=2)):(e.d+=(e.nvz||.1)*t,e.nz=e.d)}moveChase(e,t,n){let r=this.hero;if(e.state===0)e.nz+=.3*t,e.nx=e.sx+Math.sin(e.t*2.2)*.05,e.x=this.toX(e.nx),e.z=this.toZ(e.nz),e.nz>=e.d&&(e.state=1,e.stateT=e.a);else{if(e.state===1&&this.heroActive){let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a)||1,s=3.1*(t/n||0);e.x+=i/o*s*n+Math.sin(e.t*5)*.02,e.z+=a/o*s*n,e.heading=Math.atan2(i,a),e.stateT-=t,e.stateT<=0&&(e.state=2)}else e.z+=2.6*t,e.x+=Math.sin(e.t*2)*.01;e.nx=this.toNX(e.x),e.nz=this.toNZ(e.z)}}escape(e){if(e.alive=!1,!this.heroActive)return;this.stats.escaped++;let t=e.breeze*this.breezeMul;!this.noFail&&t>0&&(this.breeze=Math.max(0,this.breeze-t),this.emit({type:`escape`,x:e.x,kind:e.kind,drain:t}))}damage(e,t,n,r,i=!1){if(!e.alive||e.rise>0)return!1;let a=R[e.kind];if(e.kind===`dummy`)return e.flash=.09,e.wob=1,!1;let o=1,s=!!r&&r.ignoreResist,c=a.resist?.[n];c!==void 0&&!s&&(o*=c),a.heavy&&r&&(o*=r.heavyMul),e.frozen>0&&this.weapons.frozenBonus&&(o*=1.5);let l=!1;r&&r.crit>0&&this.rng.next()<r.crit&&(o*=r.critMul,l=!0);let u=t*o;if(i||(e.flash=.09,e.wob=Math.min(1.4,e.wob+.8)),e.shell>0){let t=Math.min(e.shell,u);e.shell-=t,u-=t,e.shell<=1e-4&&(e.shell=0,e.r*=.74,this.emit({type:`shell`,x:e.x,z:e.z,size:e.scale}))}return u>0&&(e.hp-=u),e.hp<=1e-4?(this.pop(e),!0):(i||this.emit({type:`hitBalloon`,x:e.x,z:e.z,resisted:o<.99,crit:l}),r&&r.freezeOnHit&&this.freeze(e),!1)}freeze(e){!e.alive||e.frozen>0||wt(e).heavy||(e.frozen=2.2,e.chill=1,this.emit({type:`freeze`,x:e.x,z:e.z}))}pop(e){if(!e.alive)return;e.alive=!1,R[e.kind],e.counts&&this.stats.popped++,this.combo++,this.comboT=ot;let t=this.comboLevel;for(;t<at.length-1&&this.combo>=at[t+1];)t++;t!==this.comboLevel&&(this.comboLevel=t,this.emit({type:`combo`,level:t})),this.combo>this.stats.maxCombo&&(this.stats.maxCombo=this.combo);let n=(t+1)*(this.pw.golden>0?2:1),r=e.value*n;switch(this.heroActive&&(this.confetti+=r,this.stats.confetti+=r,this.noFail||(this.breeze=Math.min(100,this.breeze+.15)),this.addSpecial(.02+.004*Math.min(e.value,25))),this.emit({type:`pop`,x:e.x,z:e.z,color:e.color,size:e.scale,kind:e.kind,combo:t,value:r}),e.kind){case`splitter`:if(e.tier>0)for(let t=0;t<2;t++){let n=t===0?-1:1;this.spawnBalloon(`splitter`,e.nx+n*.03,e.nz,{tier:e.tier-1,move:`free`,nvx:n*this.rng.range(.32,.45),nvz:this.rng.range(-.25,-.1),a:.13,color:e.color})}break;case`popper`:this.addBlast(e.x,e.z,2.9,2,.1,`blast`,1,!1,!1);break;case`gift`:this.spawnPickup(e.powerup??this.randomPowerup(),e.x,e.z);break;case`golden`:{this.stats.goldens++;let t=!1;this.goldenGivesPin&&this.stats.pins===0&&this.heroActive&&(t=!0,this.stats.pins++),this.emit({type:`golden`,x:e.x,z:e.z,pin:t});break}case`duck`:for(let t=0;t<3;t++)this.spawnBalloon(`duckling`,e.nx+(t-1)*.05,e.nz,{move:`free`,nvx:(t-1)*.4+this.rng.range(-.05,.05),nvz:this.rng.range(-.3,-.15),a:.2});break;case`lifter`:{let t=this.groups.get(e.group);t&&(t.members--,t.members<=0&&this.releaseCargo(t))}}e.frozen>0&&this.weapons.shatter&&this.weapons.shatterShards(e)}releaseCargo(e){let t=e.cargo;t.falling=1e-4,this.groups.delete(e.id)}updateCargo(e){for(let t of this.cargo.items)if(t.alive&&t.falling>0&&(t.px=t.x,t.pz=t.z,t.falling+=e,t.z+=1.6*e,t.y=-t.falling*1.8,t.falling>1.3)){t.alive=!1,this.stats.rescued++;let e=t.kind===`barn`?120:10,n=this.pw.golden>0?2:1;this.heroActive&&(this.confetti+=e*n,this.stats.confetti+=e*n,this.breeze=Math.min(100,this.breeze+(t.kind===`barn`?10:2))),this.emit({type:`rescue`,x:t.x,z:t.z}),this.label(t.kind===`barn`?`BARN SAVED! +`+e*n:`SAVED! +`+e*n,t.x,t.z,`#b8ff8a`)}}updateShots(e){let t=this.bounds;this.globalSlow();for(let n of this.shots.items)n.alive&&(n.px=n.x,n.pz=n.z,n.life-=e,n.life<=0?(n.blast>0&&this.missileBlast(n),n.alive=!1):(n.turn>0&&this.steer(n,e),n.x+=n.vx*e,n.z+=n.vz*e,n.x<-t.halfW-5||n.x>t.halfW+5||n.z<t.zTop-7||n.z>t.zBottom+5?n.alive=!1:this.collideShot(n)))}steer(e,t){let n=0,r=0,i=!1;if(e.tboss&&this.boss&&this.boss.hittable())n=this.boss.x,r=this.boss.z,i=!0;else if(e.tref&&e.tref.alive&&e.tref.rise<=0)n=e.tref.x,r=e.tref.z,i=!0;else{e.tref&&(e.tref.missileLock=Math.max(0,e.tref.missileLock-1)),e.tref=null,e.tboss=!1;let t=this.findTarget(e.x,e.z,22*this.speedScale,`near`,!0);t?(e.tref=t,t.missileLock++):this.boss&&this.boss.hittable()&&(e.tboss=!0)}let a=Math.hypot(e.vx,e.vz),o=Math.min((e.kind===`missile`?26:30)*this.speedScale,a+22*this.speedScale*t),s=Math.atan2(e.vx,e.vz);if(i){let i=de(Math.atan2(n-e.x,r-e.z)-s),a=e.turn*t;s+=I(i,-a,a)}e.vx=Math.sin(s)*o,e.vz=Math.cos(s)*o}collideShot(e){let t=e.r+ft,n=Math.min(e.px,e.x)-t,r=Math.max(e.px,e.x)+t,i=Math.min(e.pz,e.z)-t,a=Math.max(e.pz,e.z)+t,o=this.queryRect(n,i,r,a),s=this.cand;for(let t=0;t<o;t++){let n=s[t];if(!n.alive||n.rise>0||e.hits.length&&e.hits.includes(n.id))continue;let r=n.r+e.r;if(!(fe(e.px,e.pz,e.x,e.z,n.x,n.z)>r*r)){if(e.hits.push(n.id),e.blast>0){this.missileBlast(e),e.alive=!1;return}if(n.hitDir=Math.atan2(e.vx,e.vz),this.damage(n,e.dmg,e.dtype,e)&&e.split&&this.weapons.rainSplit(e,n),--e.pierce<0){e.alive=!1;return}}}let c=this.boss;if(c&&c.hittable()){let t=c.r+e.r;fe(e.px,e.pz,e.x,e.z,c.x,c.z)<=t*t&&(e.blast>0?this.missileBlast(e):(c.damage(this,e.dmg*e.heavyMul*(e.crit>0&&this.rng.next()<e.crit?e.critMul:1),e.dtype,e.ignoreResist),this.emit({type:`hitBalloon`,x:e.x,z:e.z,resisted:!1,crit:!1})),e.alive=!1)}}missileBlast(e){this.addBlast(e.x,e.z,e.blast,e.blastDmg,0,`blast`,e.heavyMul,!1,e.big),e.splitOnHit>0&&this.weapons.clusterSplit(e)}updateBlasts(e){if(!this.blasts.length)return;let t=this.blasts;this.blasts=[];for(let n of t)n.delay-=e,n.delay>0?this.blasts.push(n):this.detonate(n)}detonate(e){this.emit({type:`explosion`,x:e.x,z:e.z,r:e.r});let t=this.queryRect(e.x-e.r-ft,e.z-e.r-ft,e.x+e.r+ft,e.z+e.r+ft),n=this.blastSrc;n.heavyMul=e.heavyMul,n.ignoreResist=!1,n.crit=0,n.freezeOnHit=e.freeze;for(let r=0;r<t;r++){let t=this.cand[r];if(!t.alive||t.rise>0)continue;let i=e.r+t.r*.6,a=t.x-e.x,o=t.z-e.z;a*a+o*o>i*i||(t.hitDir=Math.atan2(a,o),this.damage(t,e.dmg,e.dtype,n))}let r=this.boss;if(r&&r.hittable()){let t=e.r+r.r,n=r.x-e.x,i=r.z-e.z;n*n+i*i<=t*t&&r.damage(this,e.dmg*e.heavyMul,e.dtype,!1)}}blastNow(e,t,n,r,i=1){this.detonate({x:e,z:t,r:n,dmg:r,dtype:`blast`,delay:0,heavyMul:i,freeze:!1,big:!0})}railHit(e,t,n,r,i,a,o){let s=this.queryRect(Math.min(e,n)-i-ft,Math.min(t,r)-i-ft,Math.max(e,n)+i+ft,Math.max(t,r)+i+ft);for(let c=0;c<s;c++){let s=this.cand[c];if(!s.alive||s.rise>0)continue;let l=s.r+i;fe(e,t,n,r,s.x,s.z)<=l*l&&this.damage(s,a,`sharp`,o)}let c=this.boss;if(c&&c.hittable()){let s=c.r+i;fe(e,t,n,r,c.x,c.z)<=s*s&&c.damage(this,a*o.heavyMul,`sharp`,!0)}this.emit({type:`rail`,x0:e,z0:t,x1:n,z1:r})}coneEffect(e,t,n,r,i,a,o,s,c){let l=this.queryRect(e-r-ft,t-r-ft,e+r+ft,t+r+ft),u=Math.sin(n),d=-Math.cos(n),f=Math.cos(i);for(let n=0;n<l;n++){let i=this.cand[n];if(!i.alive||i.rise>0)continue;let l=i.x-e,p=i.z-t,m=Math.hypot(l,p);m>r+i.r||m>1&&(l*u+p*d)/m<f||(i.frozen<=0&&(i.chill=Math.min(1,i.chill+a*s),c&&i.chill>=1&&this.freeze(i)),this.damage(i,o*s,`frost`,null,!0))}let p=this.boss;if(p&&p.hittable()){let n=p.x-e,i=p.z-t,a=Math.hypot(n,i);a<r+p.r&&(a<1||(n*u+i*d)/a>=f-.15)&&p.damage(this,o*s,`frost`,!1,!0)}}updateEnemyShots(e){let t=this.globalSlow(),n=this.hero,r=this.bounds,i=this.weapons.iceWind;for(let a of this.eshots.items){if(!a.alive)continue;a.px=a.x,a.pz=a.z,a.age+=e;let o=t;if(i&&(a.x-n.x)**2+(a.z-n.z)**2<36&&(o*=.5),a.x+=a.vx*e*o,a.z+=a.vz*e*o,a.grow&&(a.r+=a.grow*e*o),a.life-=e,a.life<=0||a.x<-r.halfW-8||a.x>r.halfW+8||a.z>r.zBottom+6||a.z<r.zTop-10){a.alive=!1;continue}if(!this.heroActive)continue;let s=n.x-a.x,c=n.z-a.z,l=Math.hypot(s,c);a.kind===`ring`?a.age>.25&&Math.abs(l-a.r)<.74&&this.hurtHero():l<a.r+.42&&this.hurtHero()&&(a.alive=!1)}}updatePickups(e){let t=this.hero;for(let n of this.pickups.items){if(!n.alive)continue;n.px=n.x,n.pz=n.z,n.age+=e;let r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i);if(this.heroActive&&a<5){let t=22*(1-a/5)+6;n.vx=ce(n.vx,r/(a||1)*t,6,e),n.vz=ce(n.vz,i/(a||1)*t,6,e)}else n.vx=ce(n.vx,Math.sin(n.age*1.7)*.8,2,e),n.vz=ce(n.vz,2.2,1.5,e);n.x+=n.vx*e,n.z+=n.vz*e,this.heroActive&&a<1.35?(n.alive=!1,this.applyPowerup(n.kind,n.x,n.z)):(n.z>this.bounds.zBottom+1.5||n.age>14)&&(n.alive=!1)}}applyPowerup(e,t,n){let r=this.hero;switch(e){case`frenzy`:this.pw.frenzy=ut.frenzy;break;case`giant`:this.pw.giant=ut.giant;break;case`slowmo`:this.pw.slowmo=ut.slowmo;break;case`golden`:this.pw.golden=ut.golden;break;case`bubble`:r.bubble=!0;break;case`heart`:r.hearts<r.maxHearts?r.hearts++:(this.confetti+=50,this.stats.confetti+=50,this.label(`+50`,r.x,r.z-1,`#ffe17a`));break;case`popbomb`:this.blastNow(r.x,r.z-3,12,8,2)}this.emit({type:`powerup`,kind:e,x:t,z:n})}heroContacts(){let e=this.hero;for(let t of this.balloons.items){if(!t.alive||!t.contact||t.rise>0)continue;let n=t.r*.8+st,r=t.x-e.x,i=t.z-e.z;r*r+i*i>n*n||this.hurtHero()&&t.kind!==`duck`&&this.damage(t,99,`sharp`)}let t=this.boss;if(t&&t.contact&&!t.defeated&&!t.entering){let n=t.r*.82+st,r=t.x-e.x,i=t.z-e.z;r*r+i*i<n*n&&this.hurtHero()}}hurtHero(){let e=this.hero;if(!this.heroActive||e.iframes>0||e.dashT>0||e.specialT>0)return!1;if(e.bubble)return e.bubble=!1,e.iframes=1,this.emit({type:`heroHit`,x:e.x,z:e.z,shield:!0}),!0;e.hurtT=0,this.stats.hits++,e.iframes=1.3,this.noFail?e.hearts=Math.max(1,e.hearts-1):e.hearts--;let t=Math.max(0,this.comboLevel-2);return this.combo=at[t],t!==this.comboLevel&&(this.comboLevel=t,this.emit({type:`combo`,level:t})),this.weapons.bristle(),this.emit({type:`heroHit`,x:e.x,z:e.z,shield:!1}),e.hearts<=0&&!this.noFail&&!this.failed&&(e.hearts=0,this.failed=`hearts`),!0}buildGrid(){let e=this.bounds;this.gx0=-e.halfW-8,this.gz0=e.zTop-12;let t=Math.max(1,Math.ceil((e.halfW*2+16)/dt)),n=Math.max(1,Math.ceil((e.zBottom-e.zTop+20)/dt));this.gcols=t,this.grows=n;let r=t*n;this.cellCount.length<r&&(this.cellCount=new Int32Array(r),this.cellStart=new Int32Array(r+1));let i=this.cellCount;i.fill(0,0,r);let a=this.balloons.items,o=a.length;this.cellItems.length<o&&(this.cellItems=new Int32Array(o*2));for(let e=0;e<o;e++){let r=a[e];if(r.stamp=-1,!r.alive)continue;let o=I(Math.floor((r.x-this.gx0)/dt),0,t-1),s=I(Math.floor((r.z-this.gz0)/dt),0,n-1)*t+o;r.stamp=s,i[s]++}let s=this.cellStart;s[0]=0;for(let e=0;e<r;e++)s[e+1]=s[e]+i[e];for(let e=0;e<r;e++)i[e]=s[e];for(let e=0;e<o;e++){let t=a[e].stamp;t>=0&&(this.cellItems[i[t]++]=e)}}queryRect(e,t,n,r){let i=this.gcols,a=this.grows,o=I(Math.floor((e-this.gx0)/dt),0,i-1),s=I(Math.floor((n-this.gx0)/dt),0,i-1),c=I(Math.floor((t-this.gz0)/dt),0,a-1),l=I(Math.floor((r-this.gz0)/dt),0,a-1),u=this.balloons.items,d=this.cellStart,f=this.cand,p=0;for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=e*i+t;for(let e=d[n],t=d[n+1];e<t;e++){let t=u[this.cellItems[e]];t&&(f[p++]=t)}}return p}activeEnemies(){let e=0;for(let t of this.balloons.items)t.alive&&!t.flee&&t.kind!==`dummy`&&e++;return e+this.groups.size}timedPowerups(){return mt}};function wt(e){return R[e.kind]}function Tt(e,t){let n=t.stats;if(!t.cleared&&e.kind!==`pops`&&e.kind!==`goldens`)return!1;switch(e.kind){case`clear`:return t.cleared;case`popPct`:return n.total>0&&n.popped/n.total>=e.pct-1e-6;case`noHits`:return n.hits===0;case`golden`:return n.goldens>0;case`rescuePct`:return n.cargoTotal>0?n.rescued/n.cargoTotal>=e.pct-1e-6:!0;case`breeze`:return n.breezeMin/100>=e.pct-1e-6;case`bossTime`:return n.bossTime>0&&n.bossTime<=e.sec;case`hearts`:return t.hearts>=e.n;case`pops`:return t.cleared&&n.popped>=e.n;case`goldens`:return t.cleared&&n.goldens>=e.n}}function Et(e,t){let n=e.stages[t];return n||(n={cleared:!1,stars:[!1,!1,!1],bestPct:0,golden:!1,plays:0},e.stages[t]=n),n}function en(e){let t=0;for(let n of w){let r=e.stages[n.id];r&&(t+=r.stars.filter(Boolean).length)}return t}var tn=w.length*3;function nn(e,t){let n=E.find(e=>e.id===t);return n?n.requiresGolden?!!e.stages[n.requiresGolden]?.golden:!n.requires||!!e.stages[n.requires]?.cleared:!1}function rn(e){for(let t of E)if(!t.requiresGolden&&nn(e,t.id)&&!e.stages[t.id]?.cleared)return t.id;return`1-6`}function an(e,t){return t===`main`?!0:t===`podL`?!!e.flags.podL:t===`podR`?!!e.flags.podR:!!e.flags.backpack}function on(e){return e===`podL`?`Clear 1-3 to unlock`:e===`podR`?`Clear 1-5 to unlock`:e===`backpack`?`Beat Big Bobbina (1-6) to unlock`:``}function sn(e,t){let n=e.gear[t];n?n.owned=!0:e.gear[t]={owned:!0,nodes:{},path:`A`}}function cn(e,t){let n=[];return t===`1-2`&&!e.flags.workshop&&(e.flags.workshop=!0,n.push({title:`Workshop open!`,text:`Spend confetti on upgrades for your Quill Blaster.`})),t===`1-3`&&!e.flags.podL&&(e.flags.podL=!0,sn(e,`needle`),!e.loadout.podL&&e.loadout.podR!==`needle`&&(e.loadout.podL=`needle`),n.push({title:`New gear: `+ge.needle.name,text:`A wing pod that shoots needles on its own. It is on your left wing.`})),t===`1-5`&&!e.flags.podR&&(e.flags.podR=!0,sn(e,`frost`),!e.loadout.podR&&e.loadout.podL!==`frost`&&(e.loadout.podR=`frost`),n.push({title:`New gear: `+ge.frost.name,text:`Sprays freezing mist that slows balloons. It is on your right wing.`})),t===`1-6`&&!e.flags.backpack&&(e.flags.backpack=!0,sn(e,`missile`),e.loadout.backpack||(e.loadout.backpack=`missile`),n.push({title:`New gear: `+ge.missile.name,text:`Homing missiles fire from your backpack every few seconds.`}),n.push({title:`World 1 complete!`,text:`Sunset Canyon is coming in the next update.`})),n}function ln(e,t){let n=t===`main`?`main`:t===`backpack`?`backpack`:`pod`;return Object.keys(ge).filter(t=>ge[t].slot===n&&e.gear[t]?.owned)}function un(e,t,n){let r=e.loadout;if(t===`main`){n&&(r.main=n);return}if(t===`backpack`){r.backpack=n;return}let i=t===`podL`?`podR`:`podL`;n&&r[i]===n&&(r[i]=r[t]),r[t]=n}var dn,fn,pn,mn,hn,gn,_n,vn,yn,bn=1e3,xn=1001,Sn=1002,Cn=1003,wn=1004,Tn=1005,En=1006,er=1007,tr=1008,nr=1009,rr=1010,ir=1011,ar=1012,or=1013,sr=1014,cr=1015,lr=1016,ur=1017,dr=1018,fr=1020,pr=35902,mr=35899,hr=1021,gr=1022,_r=1023,vr=1026,yr=1027,br=1028,xr=1029,Sr=1030,Cr=1031,wr=1033,Tr=33776,Er=33777,ei=33778,ti=33779,ni=35840,ri=35841,ii=35842,ai=35843,oi=36196,si=37492,ci=37496,li=37488,ui=37489,di=37490,fi=37491,pi=37808,mi=37809,hi=37810,gi=37811,_i=37812,vi=37813,yi=37814,bi=37815,xi=37816,Si=37817,Ci=37818,wi=37819,Ti=37820,Ei=37821,ea=36492,ta=36494,na=36495,ra=36283,ia=36284,aa=36285,oa=36286,sa=2300,ca=2301,la=2302,ua=2303,da=2400,fa=2401,pa=2402,ma=3200,ha=`srgb`,ga=`srgb-linear`,_a=`linear`,va=`srgb`,ya=7680,ba=35044,xa=35048,Sa=2e3;function Ca(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wa(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ta(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ea(){let e=Ta(`canvas`);return e.style.display=`block`,e}var eo={};function to(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function no(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=no(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=no(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ro(...e){let t=e.join(` `);t in eo||(eo[t]=!0,V(...e))}function io(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ao={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},oo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},so=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),co=Math.PI/180,lo=180/Math.PI;function uo(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(so[e&255]+so[e>>8&255]+so[e>>16&255]+so[e>>24&255]+`-`+so[t&255]+so[t>>8&255]+`-`+so[t>>16&15|64]+so[t>>24&255]+`-`+so[n&63|128]+so[n>>8&255]+`-`+so[n>>16&255]+so[n>>24&255]+so[r&255]+so[r>>8&255]+so[r>>16&255]+so[r>>24&255]).toLowerCase()}function fo(e,t,n){return Math.max(t,Math.min(n,e))}function po(e,t){return(e%t+t)%t}function mo(e,t,n){return(1-n)*e+n*t}function ho(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function go(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _o(e,t){if(t.constructor===Float32Array)return e;let n=go(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vo(e,t){if(t.constructor===Float32Array)return e;let n=go(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}_n=Symbol.iterator;var U=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[_n](){yield this.x,yield this.y}};dn=U,dn.prototype.isVector2=!0;var yo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};vn=Symbol.iterator;var W=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this.z=fo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this.z=fo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[vn](){yield this.x,yield this.y,yield this.z}};fn=W,fn.prototype.isVector3=!0;var bo=new W,xo=new yo,G=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ro(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(So.makeScale(e,t)),this}rotate(e){return ro(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return ro(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pn=G,pn.prototype.isMatrix3=!0;var So=new G,Co=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),To=function(){let e={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Eo(e.r),e.g=Eo(e.g),e.b=Eo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=es(e.r),e.g=es(e.g),e.b=es(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_a:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ga]:{primaries:t,whitePoint:r,transfer:_a,toXYZ:Co,fromXYZ:wo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ha},outputColorSpaceConfig:{drawingBufferColorSpace:ha}},[ha]:{primaries:t,whitePoint:r,transfer:va,toXYZ:Co,fromXYZ:wo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ha}}}),e}();function Eo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function es(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ts,ns=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=Ta(`canvas`)),ts.width=e.width,ts.height=e.height;let t=ts.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ta(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Eo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Eo(t[e]/255)*255):t[e]=Eo(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rs=0,is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(as(r[t].image)):e.push(as(r[t]))}else e=as(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function as(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ns.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var os=0,ss=new W,cs=class e extends oo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xn,i=xn,a=En,o=tr,s=_r,c=nr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=uo(),this.name=``,this.source=new is(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x-=Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Sn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y-=Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Sn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cs.DEFAULT_IMAGE=null,cs.DEFAULT_MAPPING=300,cs.DEFAULT_ANISOTROPY=1,yn=Symbol.iterator;var ls=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this.z=fo(this.z,e.z,t.z),this.w=fo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this.z=fo(this.z,e,t),this.w=fo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[yn](){yield this.x,yield this.y,yield this.z,yield this.w}};mn=ls,mn.prototype.isVector4=!0;var us=class extends oo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ls(0,0,e,t),this.scissorTest=!1,this.viewport=new ls(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new is(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ds=class extends us{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fs=class extends cs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ps=class extends cs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ms=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),i=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_s,e,vs)}lookAt(e,t,n){let r=this.elements;return xs.subVectors(e,t),xs.lengthSq()===0&&(xs.z=1),xs.normalize(),ys.crossVectors(n,xs),ys.lengthSq()===0&&(Math.abs(n.z)===1?xs.x+=1e-4:xs.z+=1e-4,xs.normalize(),ys.crossVectors(n,xs)),ys.normalize(),bs.crossVectors(xs,ys),r[0]=ys.x,r[4]=bs.x,r[8]=xs.x,r[1]=ys.y,r[5]=bs.y,r[9]=xs.y,r[2]=ys.z,r[6]=bs.z,r[10]=xs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(r[0],r[1],r[2]).length(),o=hs.set(r[4],r[5],r[6]).length(),s=hs.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gs.copy(this);let c=1/a,l=1/o,u=1/s;return gs.elements[0]*=c,gs.elements[1]*=c,gs.elements[2]*=c,gs.elements[4]*=l,gs.elements[5]*=l,gs.elements[6]*=l,gs.elements[8]*=u,gs.elements[9]*=u,gs.elements[10]*=u,t.setFromRotationMatrix(gs),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Sa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Sa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hn=ms,hn.prototype.isMatrix4=!0;var hs=new W,gs=new ms,_s=new W(0,0,0),vs=new W(1,1,1),ys=new W,bs=new W,xs=new W,Ss=new ms,Cs=new yo,ws=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ss.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ss,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cs.setFromEuler(this),this.setFromQuaternion(Cs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ws.DEFAULT_ORDER=`XYZ`;var Ts=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Es=0,ec=new W,tc=new yo,nc=new ms,rc=new W,ic=new W,ac=new W,oc=new yo,sc=new W(1,0,0),cc=new W(0,1,0),lc=new W(0,0,1),uc={type:`added`},dc={type:`removed`},fc={type:`childadded`,child:null},pc={type:`childremoved`,child:null},mc=class e extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Es++}),this.uuid=uo(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ws,r=new yo,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ms},normalMatrix:{value:new G}}),this.matrix=new ms,this.matrixWorld=new ms,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.multiply(tc),this}rotateOnWorldAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.premultiply(tc),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(cc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(cc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nc.lookAt(ic,rc,this.up):nc.lookAt(rc,ic,this.up),this.quaternion.setFromRotationMatrix(nc),r&&(nc.extractRotation(r.matrixWorld),tc.setFromRotationMatrix(nc),this.quaternion.premultiply(tc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dc),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nc.multiply(e.parent.matrixWorld)),e.applyMatrix4(nc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,ac),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,oc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};mc.DEFAULT_UP=new W(0,1,0),mc.DEFAULT_MATRIX_AUTO_UPDATE=!0,mc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hc=class extends mc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gc={type:`move`},_c=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yc={h:0,s:0,l:0},bc={h:0,s:0,l:0};function xc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ha){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,To.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=To.workingColorSpace){return this.r=e,this.g=t,this.b=n,To.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=To.workingColorSpace){if(e=po(e,1),t=fo(t,0,1),n=fo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xc(i,r,e+1/3),this.g=xc(i,r,e),this.b=xc(i,r,e-1/3)}return To.colorSpaceToWorking(this,r),this}setStyle(e,t=ha){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ha){let n=vc[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ha){return To.workingToColorSpace(Sc.copy(this),e),Math.round(fo(Sc.r*255,0,255))*65536+Math.round(fo(Sc.g*255,0,255))*256+Math.round(fo(Sc.b*255,0,255))}getHexString(e=ha){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=To.workingColorSpace){To.workingToColorSpace(Sc.copy(this),t);let n=Sc.r,r=Sc.g,i=Sc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=To.workingColorSpace){return To.workingToColorSpace(Sc.copy(this),t),e.r=Sc.r,e.g=Sc.g,e.b=Sc.b,e}getStyle(e=ha){To.workingToColorSpace(Sc.copy(this),e);let t=Sc.r,n=Sc.g,r=Sc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yc),this.setHSL(yc.h+e,yc.s+t,yc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yc),e.getHSL(bc);let n=mo(yc.h,bc.h,t),r=mo(yc.s,bc.s,t),i=mo(yc.l,bc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sc=new K;K.NAMES=vc;var Cc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wc=class extends mc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tc=new W,Ec=new W,el=new W,tl=new W,nl=new W,rl=new W,il=new W,al=new W,ol=new W,sl=new W,cl=new ls,ll=new ls,ul=new ls,dl=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Tc.subVectors(e,t),r.cross(Tc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Tc.subVectors(r,t),Ec.subVectors(n,t),el.subVectors(e,t);let a=Tc.dot(Tc),o=Tc.dot(Ec),s=Tc.dot(el),c=Ec.dot(Ec),l=Ec.dot(el),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tl)!==null&&tl.x>=0&&tl.y>=0&&tl.x+tl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tl.x),s.addScaledVector(a,tl.y),s.addScaledVector(o,tl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cl.setScalar(0),ll.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cl,i.x),a.addScaledVector(ll,i.y),a.addScaledVector(ul,i.z),a}static isFrontFacing(e,t,n,r){return Tc.subVectors(n,t),Ec.subVectors(e,t),Tc.cross(Ec).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tc.subVectors(this.c,this.b),Ec.subVectors(this.a,this.b),Tc.cross(Ec).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nl.subVectors(r,n),rl.subVectors(i,n),al.subVectors(e,n);let s=nl.dot(al),c=rl.dot(al);if(s<=0&&c<=0)return t.copy(n);ol.subVectors(e,r);let l=nl.dot(ol),u=rl.dot(ol);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nl,a);sl.subVectors(e,i);let f=nl.dot(sl),p=rl.dot(sl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return il.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(il,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nl,a).addScaledVector(rl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fl=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ml.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ml.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ml.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ml):ml.fromBufferAttribute(r,t),ml.applyMatrix4(e.matrixWorld),this.expandByPoint(ml);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ml),ml.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),Cl.subVectors(this.max,Sl),gl.subVectors(e.a,Sl),_l.subVectors(e.b,Sl),vl.subVectors(e.c,Sl),yl.subVectors(_l,gl),bl.subVectors(vl,_l),xl.subVectors(gl,vl);let t=[0,-yl.z,yl.y,0,-bl.z,bl.y,0,-xl.z,xl.y,yl.z,0,-yl.x,bl.z,0,-bl.x,xl.z,0,-xl.x,-yl.y,yl.x,0,-bl.y,bl.x,0,-xl.y,xl.x,0];return!El(t,gl,_l,vl,Cl)||(t=[1,0,0,0,1,0,0,0,1],!El(t,gl,_l,vl,Cl))?!1:(wl.crossVectors(yl,bl),t=[wl.x,wl.y,wl.z],El(t,gl,_l,vl,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ml).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ml).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pl=[new W,new W,new W,new W,new W,new W,new W,new W],ml=new W,hl=new fl,gl=new W,_l=new W,vl=new W,yl=new W,bl=new W,xl=new W,Sl=new W,Cl=new W,wl=new W,Tl=new W;function El(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tl.fromArray(e,a);let o=i.x*Math.abs(Tl.x)+i.y*Math.abs(Tl.y)+i.z*Math.abs(Tl.z),s=t.dot(Tl),c=n.dot(Tl),l=r.dot(Tl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eu=new W,tu=new U,nu=0,ru=class extends oo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=cr,this.version=0,this._normalizationScale=e===void 0?void 0:go(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tu.fromBufferAttribute(this,t),tu.applyMatrix3(e),this.setXY(t,tu.x,tu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyMatrix3(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyMatrix4(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyNormalMatrix(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.transformDirection(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_o(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vo(e,this.array):Math.round(e*t)}},iu=class extends ru{constructor(e,t,n){super(new Uint16Array(e),t,n)}},au=class extends ru{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ou=class extends ru{constructor(e,t,n){super(new Float32Array(e),t,n)}},su=new fl,cu=new W,lu=new W,uu=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?su.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cu.subVectors(e,this.center);let t=cu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cu.copy(e.center).add(lu)),this.expandByPoint(cu.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},du=0,fu=new ms,pu=new mc,mu=new W,hu=new fl,gu=new fl,_u=new W,vu=class e extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=uo(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ca(e)?au:iu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fu.makeRotationFromQuaternion(e),this.applyMatrix4(fu),this}rotateX(e){return fu.makeRotationX(e),this.applyMatrix4(fu),this}rotateY(e){return fu.makeRotationY(e),this.applyMatrix4(fu),this}rotateZ(e){return fu.makeRotationZ(e),this.applyMatrix4(fu),this}translate(e,t,n){return fu.makeTranslation(e,t,n),this.applyMatrix4(fu),this}scale(e,t,n){return fu.makeScale(e,t,n),this.applyMatrix4(fu),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mu).negate(),this.translate(mu.x,mu.y,mu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ou(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hu.setFromBufferAttribute(n),this.morphTargetsRelative?(_u.addVectors(this.boundingBox.min,hu.min),this.boundingBox.expandByPoint(_u),_u.addVectors(this.boundingBox.max,hu.max),this.boundingBox.expandByPoint(_u)):(this.boundingBox.expandByPoint(hu.min),this.boundingBox.expandByPoint(hu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(hu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gu.setFromBufferAttribute(n),this.morphTargetsRelative?(_u.addVectors(hu.min,gu.min),hu.expandByPoint(_u),_u.addVectors(hu.max,gu.max),hu.expandByPoint(_u)):(hu.expandByPoint(gu.min),hu.expandByPoint(gu.max))}hu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_u.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_u));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_u.fromBufferAttribute(a,t),o&&(mu.fromBufferAttribute(e,t),_u.add(mu)),r=Math.max(r,n.distanceToSquared(_u))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ru(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ru(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_u.fromBufferAttribute(e,t),_u.normalize(),e.setXYZ(t,_u.x,_u.y,_u.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ru(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=uo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=uo()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xu=new W,Su=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:go(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xu.fromBufferAttribute(this,t),xu.applyMatrix4(e),this.setXYZ(t,xu.x,xu.y,xu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xu.fromBufferAttribute(this,t),xu.applyNormalMatrix(e),this.setXYZ(t,xu.x,xu.y,xu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xu.fromBufferAttribute(this,t),xu.transformDirection(e),this.setXYZ(t,xu.x,xu.y,xu.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){to(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ru(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_o(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vo(e,this.data.array):Math.round(e*t)}},Cu=new W,wu=new W,Tu=new G,Eu=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cu.subVectors(n,t).cross(wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tu.getNormalMatrix(e),r=this.coplanarPoint(Cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ed=0,td=class extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=uo(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nd=class extends td{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rd,id=new W,ad=new W,od=new W,sd=new U,cd=new U,ld=new ms,ud=new W,dd=new W,fd=new W,pd=new U,md=new U,hd=new U,gd=class extends mc{constructor(e=new nd){if(super(),this.isSprite=!0,this.type=`Sprite`,rd===void 0){rd=new vu;let e=new yu(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rd.setIndex([0,1,2,0,2,3]),rd.setAttribute(`position`,new Su(e,3,0,!1)),rd.setAttribute(`uv`,new Su(e,2,3,!1))}this.geometry=rd,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ad.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),od.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ad.multiplyScalar(-od.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_d(ud.set(-.5,-.5,0),od,a,ad,r,i),_d(dd.set(.5,-.5,0),od,a,ad,r,i),_d(fd.set(.5,.5,0),od,a,ad,r,i),pd.set(0,0),md.set(1,0),hd.set(1,1);let o=e.ray.intersectTriangle(ud,dd,fd,!1,id);if(o===null&&(_d(dd.set(-.5,.5,0),od,a,ad,r,i),md.set(0,1),(o=e.ray.intersectTriangle(ud,fd,dd,!1,id))===null))return;let s=e.ray.origin.distanceTo(id);s<e.near||s>e.far||t.push({distance:s,point:id.clone(),uv:dl.getInterpolation(id,ud,dd,fd,pd,md,hd,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function _d(e,t,n,r,i,a){sd.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cd.copy(sd):(cd.x=a*sd.x-i*sd.y,cd.y=i*sd.x+a*sd.y),e.copy(t),e.x+=cd.x,e.y+=cd.y,e.applyMatrix4(ld)}var vd=new W,yd=new W,bd=new W,xd=new W,Sd=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vd.copy(this.origin).addScaledVector(this.direction,t),vd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yd.copy(e).add(t).multiplyScalar(.5),bd.copy(t).sub(e).normalize(),xd.copy(this.origin).sub(yd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bd),o=xd.dot(this.direction),s=-xd.dot(bd),c=xd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yd).addScaledVector(bd,d),f}intersectSphere(e,t){if(e.radius<0)return null;vd.subVectors(e.center,this.origin);let n=vd.dot(this.direction),r=vd.dot(vd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,P=T-te*D,re=E-ne*D,ie=O-te*A,ae=k-ne*A,F=j-te*M,oe=ee-ne*M,I=F*ae-oe*ie,se=P*oe-re*F,ce=ie*re-ae*P;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=N*(I*D+se*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cd=class extends td{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wd=new ms,Td=new Sd,Ed=new uu,ef=new W,tf=new W,nf=new W,rf=new W,af=new W,of=new W,sf=new W,cf=new W,q=class extends mc{constructor(e=new vu,t=new Cd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){of.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(af.fromBufferAttribute(s,e),a?of.addScaledVector(af,r):of.addScaledVector(af.sub(t),r))}t.add(of)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ed.copy(n.boundingSphere),Ed.applyMatrix4(i),Td.copy(e.ray).recast(e.near),Ed.containsPoint(Td.origin)===!1&&(Td.intersectSphere(Ed,ef)===null||Td.origin.distanceToSquared(ef)>(e.far-e.near)**2)||(wd.copy(i).invert(),Td.copy(e.ray).applyMatrix4(wd),(n.boundingBox===null||Td.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Td)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lf(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cf.copy(s),cf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cf);return c<n.near||c>n.far?null:{distance:c,point:cf.clone(),object:e}}function uf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,tf),e.getVertexPosition(c,nf),e.getVertexPosition(l,rf);let u=lf(e,t,n,r,tf,nf,rf,sf);if(u){let e=new W;dl.getBarycoord(sf,tf,nf,rf,e),i&&(u.uv=dl.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=dl.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=dl.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};dl.getNormal(tf,nf,rf,t.normal),u.face=t,u.barycoord=e}return u}var df=class extends cs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Cn,l=Cn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=class extends ru{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pf=new ms,mf=new ms,hf=[],gf=new fl,_f=new ms,vf=new q,yf=new uu,bf=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ff(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pf),gf.copy(e.boundingBox).applyMatrix4(pf),this.boundingBox.union(gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pf),yf.copy(e.boundingSphere).applyMatrix4(pf),this.boundingSphere.union(yf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vf.geometry=this.geometry,vf.material=this.material,vf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(n),e.ray.intersectsSphere(yf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pf),mf.multiplyMatrices(n,pf),vf.matrixWorld=mf,vf.raycast(e,hf);for(let e=0,n=hf.length;e<n;e++){let n=hf[e];n.instanceId=i,n.object=this,t.push(n)}hf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new df(new Float32Array(r*this.count),r,this.count,br,cr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xf=new uu,Sf=new U(.5,.5),Cf=new W,wf=class{constructor(e=new Eu,t=new Eu,n=new Eu,r=new Eu,i=new Eu,a=new Eu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xf)}intersectsSprite(e){return xf.center.set(0,0,0),xf.radius=.7071067811865476+Sf.distanceTo(e.center),xf.applyMatrix4(e.matrixWorld),this.intersectsSphere(xf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cf.x=r.normal.x>0?e.max.x:e.min.x,Cf.y=r.normal.y>0?e.max.y:e.min.y,Cf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new ms,Ef=class e{constructor(){this.coordinateSystem=Sa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wf),n[e].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ep=class extends cs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tp=class extends cs{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},np=class extends cs{constructor(e,t,n=sr,r,i,a,o=Cn,s=Cn,c,l=vr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rp=class extends np{constructor(e,t=sr,n=301,r,i,a=Cn,o=Cn,s,c=vr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ip=class extends cs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ap=class e extends vu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ou(c,3)),this.setAttribute(`normal`,new ou(l,3)),this.setAttribute(`uv`,new ou(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},op=class e extends vu{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ou(o,3)),this.setAttribute(`normal`,new ou(s,3)),this.setAttribute(`uv`,new ou(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sp=class e extends vu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ou(a,3)),this.setAttribute(`normal`,new ou(o,3)),this.setAttribute(`uv`,new ou(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cp=class e extends vu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ou(u,3)),this.setAttribute(`normal`,new ou(d,3)),this.setAttribute(`uv`,new ou(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lp=class e extends cp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},up=class e extends vu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ou(i,3)),this.setAttribute(`normal`,new ou(i.slice(),3)),this.setAttribute(`uv`,new ou(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},dp=class e extends up{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fp=class e extends vu{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fo(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ou(a,3)),this.setAttribute(`uv`,new ou(o,2)),this.setAttribute(`normal`,new ou(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pp=class e extends vu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ou(p,3)),this.setAttribute(`normal`,new ou(m,3)),this.setAttribute(`uv`,new ou(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=class e extends vu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ou(s,3)),this.setAttribute(`normal`,new ou(c,3)),this.setAttribute(`uv`,new ou(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hp=class e extends vu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ou(p,3)),this.setAttribute(`normal`,new ou(m,3)),this.setAttribute(`uv`,new ou(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gp=class e extends vu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ou(c,3)),this.setAttribute(`normal`,new ou(l,3)),this.setAttribute(`uv`,new ou(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_p=class e extends vu{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new W,d=new W,f=new W,p=new W,m=new W,h=new W,g=new W;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new ou(s,3)),this.setAttribute(`normal`,new ou(c,3)),this.setAttribute(`uv`,new ou(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function vp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bp(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yp(e){let t={};for(let n=0;n<e.length;n++){let r=vp(e[n]);for(let e in r)t[e]=r[e]}return t}function bp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:To.workingColorSpace}var Cp={clone:vp,merge:yp},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ep=class extends td{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vp(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ls().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ms().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},em=class extends Ep{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tm=class extends td{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new K(0xffffff),this.specular=new K(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nm=class extends td{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rm=class extends td{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},im=class extends td{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ma,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},am=class extends td{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function om(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lm=class extends cm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:da,endingEnd:da}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fa:i=e,o=2*t-n;break;case pa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fa:a=e,s=2*n-t;break;case pa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},um=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fm=class extends cm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hm(n,t,g,y,r);i[p]=pm(x,o,_,b,m)}return i}};function pm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=om(t,this.TimeBufferType),this.values=om(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:om(e.times,Array),values:om(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sm(e.settings)&&(n.settings={inTangents:om(e.settings.inTangents,Array),outTangents:om(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case ua:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sm(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sm(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wa(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===la,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _m(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gm.prototype.ValueTypeName=``,gm.prototype.TimeBufferType=Float32Array,gm.prototype.ValueBufferType=Float32Array,gm.prototype.DefaultInterpolation=ca;var ym=class extends gm{constructor(e,t,n){super(e,t,n)}};ym.prototype.ValueTypeName=`bool`,ym.prototype.ValueBufferType=Array,ym.prototype.DefaultInterpolation=sa,ym.prototype.InterpolantFactoryMethodLinear=void 0,ym.prototype.InterpolantFactoryMethodSmooth=void 0;var bm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`color`;var xm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};xm.prototype.ValueTypeName=`number`;var Sm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yo.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sm(this.times,this.values,this.getValueSize(),e)}};Cm.prototype.ValueTypeName=`quaternion`,Cm.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends gm{constructor(e,t,n){super(e,t,n)}};wm.prototype.ValueTypeName=`string`,wm.prototype.ValueBufferType=Array,wm.prototype.DefaultInterpolation=sa,wm.prototype.InterpolantFactoryMethodLinear=void 0,wm.prototype.InterpolantFactoryMethodSmooth=void 0;var Tm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};Tm.prototype.ValueTypeName=`vector`;var Em=class extends mc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eh=class extends Em{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new ms,nh=new W,rh=new W,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=nr,this.map=null,this.mapPass=null,this.matrix=new ms,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wf,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new ls(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new W,oh=new yo,sh=new W,ch=class extends mc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ms,this.projectionMatrix=new ms,this.projectionMatrixInverse=new ms,this.coordinateSystem=Sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lh=new W,uh=new U,dh=new U,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends ih{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hh=class extends Em{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mc.DEFAULT_UP),this.updateMatrix(),this.target=new mc,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gh=class extends vu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_h=-90,vh=1,yh=class extends mc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(_h,vh,e,t);r.layers=this.layers,this.add(r);let i=new fh(_h,vh,e,t);i.layers=this.layers,this.add(i);let a=new fh(_h,vh,e,t);a.layers=this.layers,this.add(a);let o=new fh(_h,vh,e,t);o.layers=this.layers,this.add(o);let s=new fh(_h,vh,e,t);s.layers=this.layers,this.add(s);let c=new fh(_h,vh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bh=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sh=`[^\\[\\]\\.:\\/]`,Ch=`((?:WC+[\\/:])*)`.replace(`WC`,Sh),wh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sh),Th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sh),Eh=RegExp(`^`+Ch+`([^\\[\\]:\\/]+)?`+wh+Th+`$`),eg=[`material`,`materials`,`bones`,`map`],tg=class{constructor(e,t,n){let r=n||ng.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ng=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xh,``)}static parseTrackName(e){let t=Eh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ng.Composite=tg,ng.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ng.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ng.prototype.GetterByBindingType=[ng.prototype._getValue_direct,ng.prototype._getValue_array,ng.prototype._getValue_arrayElement,ng.prototype._getValue_toArray],ng.prototype.SetterByBindingTypeAndVersioning=[[ng.prototype._setValue_direct,ng.prototype._setValue_direct_setNeedsUpdate,ng.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ng.prototype._setValue_array,ng.prototype._setValue_array_setNeedsUpdate,ng.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ng.prototype._setValue_arrayElement,ng.prototype._setValue_arrayElement_setNeedsUpdate,ng.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ng.prototype._setValue_fromArray,ng.prototype._setValue_fromArray_setNeedsUpdate,ng.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rg=class extends yu{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},ig=new ms,ag=class{constructor(e,t,n=0,r=1/0){this.ray=new Sd(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,t=!0,n=[]){return sg(e,this,n,t),n.sort(og),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)sg(e[r],this,n,t);return n.sort(og),n}};function og(e,t){return e.distance-t.distance}function sg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)sg(r[e],t,n,!0)}}gn=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},gn.prototype.isMatrix2=!0;function cg(e,t,n,r){let i=lg(r);switch(n){case hr:return e*t;case br:case xr:return e*t/i.components*i.byteLength;case Sr:case Cr:return e*t*2/i.components*i.byteLength;case gr:return e*t*3/i.components*i.byteLength;case _r:case wr:return e*t*4/i.components*i.byteLength;case Tr:case Er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ei:case ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ri:case ai:return Math.max(e,16)*Math.max(t,8)/4;case ni:case ii:return Math.max(e,8)*Math.max(t,8)/2;case oi:case si:case li:case ui:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ci:case di:case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _i:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ci:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ti:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ei:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ea:case ta:case na:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ra:case ia:return Math.ceil(e/4)*Math.ceil(t/4)*8;case aa:case oa:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lg(e){switch(e){case nr:case rr:return{byteLength:1,components:1};case ar:case ir:case lr:return{byteLength:2,components:1};case ur:case dr:return{byteLength:2,components:4};case sr:case or:case cr:return{byteLength:4,components:1};case pr:case mr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ug(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var fg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},pg={basic:{uniforms:yp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:fg.meshbasic_vert,fragmentShader:fg.meshbasic_frag},lambert:{uniforms:yp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:fg.meshlambert_vert,fragmentShader:fg.meshlambert_frag},phong:{uniforms:yp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fg.meshphong_vert,fragmentShader:fg.meshphong_frag},standard:{uniforms:yp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fg.meshphysical_vert,fragmentShader:fg.meshphysical_frag},toon:{uniforms:yp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:fg.meshtoon_vert,fragmentShader:fg.meshtoon_frag},matcap:{uniforms:yp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:fg.meshmatcap_vert,fragmentShader:fg.meshmatcap_frag},points:{uniforms:yp([J.points,J.fog]),vertexShader:fg.points_vert,fragmentShader:fg.points_frag},dashed:{uniforms:yp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fg.linedashed_vert,fragmentShader:fg.linedashed_frag},depth:{uniforms:yp([J.common,J.displacementmap]),vertexShader:fg.depth_vert,fragmentShader:fg.depth_frag},normal:{uniforms:yp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:fg.meshnormal_vert,fragmentShader:fg.meshnormal_frag},sprite:{uniforms:yp([J.sprite,J.fog]),vertexShader:fg.sprite_vert,fragmentShader:fg.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fg.background_vert,fragmentShader:fg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:fg.backgroundCube_vert,fragmentShader:fg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fg.cube_vert,fragmentShader:fg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fg.equirect_vert,fragmentShader:fg.equirect_frag},distance:{uniforms:yp([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fg.distance_vert,fragmentShader:fg.distance_frag},shadow:{uniforms:yp([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:fg.shadow_vert,fragmentShader:fg.shadow_frag}};pg.physical={uniforms:yp([pg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:fg.meshphysical_vert,fragmentShader:fg.meshphysical_frag};var mg={r:0,b:0,g:0},hg=new ms,gg=new G;gg.set(-1,0,0,0,1,0,0,0,1);function _g(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(mg,Sp(e)),n.buffers.color.setClear(mg.r,mg.g,mg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new ap(1,1,1),new Ep({name:`BackgroundCubeMaterial`,uniforms:vp(pg.backgroundCube.uniforms),vertexShader:pg.backgroundCube.vertexShader,fragmentShader:pg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gg),l.material.toneMapped=To.getTransfer(i.colorSpace)!==va,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new pp(2,2),new Ep({name:`BackgroundMaterial`,uniforms:vp(pg.background.uniforms),vertexShader:pg.background.vertexShader,fragmentShader:pg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=To.getTransfer(i.colorSpace)!==va,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function vg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function yg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eu,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sg=class extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ep(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ap(5,5,5),i=new Ep({name:`CubemapFromEquirect`,uniforms:vp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=En),new yh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cg=256,wg=3,Tg=20,Eg=256,e_=16,t_=3,n_=new W,r_=new K,i_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yh(1,10,null),this._boxMesh=new q(new ap(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r_));let h=new yh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cg,ho(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=a_(e,!1,!1),n=Math.log2(e)-wg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=a_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=d_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=c_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Eg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function a_(e,t,n){return new Sg(e,{minFilter:tr,generateMipmaps:t,type:lr,colorSpace:ga,depthBuffer:n})}function o_(e,t,n){return new Ep({name:e,uniforms:t,vertexShader:fg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function s_(){return o_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c_(){return o_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l_(){return o_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u_(){return o_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function d_(){return o_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new i_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ro(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?au:iu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function __(e,t,n){let r=new WeakMap,i=new ls;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fs(h,p,m,u);g.type=cr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b_(e,t,n,r,i,a){let o=new ds(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vu;u.setAttribute(`position`,new ou([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ou([0,2,0,0,2,0],2));let d=new em({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new ph(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ds(t,n,{type:lr,depthBuffer:!1,stencilBuffer:!1}),c=new ds(t,n,{type:lr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new np(t,n),a===!0&&(l.format=yr,l.type=fr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},To.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var x_=new cs,S_=new np(1,1),C_=new rp(1),w_=new fs,T_=new ps,E_=new ep,e1=[],t1=[],n1=new Float32Array(16),r1=new Float32Array(9),i1=new Float32Array(4);function a1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e1[i];if(a===void 0&&(a=new Float32Array(i),e1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c1(e,t){let n=t1[t];n===void 0&&(n=new Int32Array(t),t1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2fv(this.addr,t),s1(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o1(n,t))return;e.uniform3fv(this.addr,t),s1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4fv(this.addr,t),s1(n,t)}}function p1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;i1.set(r),e.uniformMatrix2fv(this.addr,!1,i1),s1(n,r)}}function m1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;r1.set(r),e.uniformMatrix3fv(this.addr,!1,r1),s1(n,r)}}function h1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;n1.set(r),e.uniformMatrix4fv(this.addr,!1,n1),s1(n,r)}}function g1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2iv(this.addr,t),s1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o1(n,t))return;e.uniform3iv(this.addr,t),s1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4iv(this.addr,t),s1(n,t)}}function b1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2uiv(this.addr,t),s1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o1(n,t))return;e.uniform3uiv(this.addr,t),s1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4uiv(this.addr,t),s1(n,t)}}function w1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w1(S_):x_,n.setTexture2D(t||a,i)}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T_,i)}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w1(C_):E_,n.setTextureCube(t||a,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w_,i)}function n0(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}function r0(e,t){e.uniform1fv(this.addr,t)}function i0(e,t){let n=a1(t,this.size,2);e.uniform2fv(this.addr,n)}function a0(e,t){let n=a1(t,this.size,3);e.uniform3fv(this.addr,n)}function o0(e,t){let n=a1(t,this.size,4);e.uniform4fv(this.addr,n)}function s0(e,t){let n=a1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c0(e,t){let n=a1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l0(e,t){let n=a1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u0(e,t){e.uniform1iv(this.addr,t)}function d0(e,t){e.uniform2iv(this.addr,t)}function f0(e,t){e.uniform3iv(this.addr,t)}function p0(e,t){e.uniform4iv(this.addr,t)}function m0(e,t){e.uniform1uiv(this.addr,t)}function h0(e,t){e.uniform2uiv(this.addr,t)}function g0(e,t){e.uniform3uiv(this.addr,t)}function _0(e,t){e.uniform4uiv(this.addr,t)}function v0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i),o;o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w1(S_):x_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i);o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T_,a[e])}function b0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i),o;o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w1(C_):E_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i);o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w_,a[e])}function S0(e){switch(e){case 5126:return r0;case 35664:return i0;case 35665:return a0;case 35666:return o0;case 35674:return s0;case 35675:return c0;case 35676:return l0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return h0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return x0}}var C0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n0(t.type)}},w0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},T0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E0=/(\w+)(\])?(\[|\.)?/g;function ev(e,t){e.seq.push(t),e.map[t.id]=t}function tv(e,t,n){let r=e.name,i=r.length;for(E0.lastIndex=0;;){let a=E0.exec(r),o=E0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ev(n,l===void 0?new C0(s,e,t):new w0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T0(s),ev(n,e)),n=e}}}var nv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var iv=37297,av=0;function ov(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var sv=new G;function cv(e){To._getMatrix(sv,To.workingColorSpace,e);let t=`mat3( ${sv.elements.map(e=>e.toFixed(4))} )`;switch(To.getTransfer(e)){case _a:return[t,`LinearTransferOETF`];case va:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function lv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ov(e.getShaderSource(t),r)}return i}var uv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dv=new W;function fv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mv(e){return e!==``}function hv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function vv(e){return e.replace(_v,yv)}function yv(e,t){let n=fg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vv(n)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xv(e){return e.replace(bv,Sv)}function Sv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Tv={302:`ENVMAP_MODE_REFRACTION`},Ev={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ey(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Tv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Ev[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mv).join(`
`),p=fv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mv).join(`
`)).length>0&&(g+=`
`)):(h=[Cv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mv).join(`
`),g=[Cv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fg.colorspace_pars_fragment,function(e,t){let n=cv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(To.getLuminanceCoefficients(dv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dv.x.toFixed(4)}, ${dv.y.toFixed(4)}, ${dv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mv).join(`
`)),o=vv(o),o=hv(o,n),o=gv(o,n),s=vv(s),s=hv(s,n),s=gv(s,n),o=xv(o),s=xv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rv(i,i.VERTEX_SHADER,v),x=rv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lv(i,b,`vertex`),n=lv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nv(i,m),w=pv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,iv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ty=0,ny=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ry(e),t.set(e,n)),n}},ry=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};function iy(e,t,n,r,i,a){let o=new Ts,s=new ny,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=pg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,P=!!x,re=P&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,L=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,R=fe&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=ge&&!!i.transmissionMap,et=ge&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:To.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:I,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:R,dispersion:pe,retroreflection:L,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:Te,transmission:ge,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&To.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&To.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=pg[t];n=Cp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ey(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ay(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function oy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||oy),r.length>1&&r.sort(t||sy),i.length>1&&i.sort(t||sy)}}}function ly(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cy,e.set(t,[i])):n>=r.length?(i=new cy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function dy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fy=0;function py(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function my(e){let t=new uy,n=dy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new ms,o=new ms;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(py);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hy(e){let t=new my(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hy(e),t.set(n,[a])):r>=i.length?(a=new hy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],by=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],xy=new ms,Sy=new W,Cy=new W;function wy(e,t,n){let r=new wf,i=new U,a=new U,o=new ls,s=new im,c=new am,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ep({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:_y,fragmentShader:vy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vu;m.setAttribute(`position`,new ru(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ds(i.x,i.y,{format:Sr,type:lr,minFilter:En,magFilter:En,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new np(i.x,i.y,cr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=vr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cn,d.map.depthTexture.magFilter=Cn}else l.isPointLight?(d.map=new Sg(i.x),d.map.depthTexture=new rp(i.x,sr)):(d.map=new ds(i.x,i.y),d.map.depthTexture=new np(i.x,i.y,sr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=vr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=En,d.map.depthTexture.magFilter=En):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cn,d.map.depthTexture.magFilter=Cn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sy.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sy),Cy.copy(e.position),Cy.add(yy[t]),e.up.copy(by[t]),e.lookAt(Cy),e.updateMatrixWorld(),n.makeTranslation(-Sy.x,-Sy.y,-Sy.z),xy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ds(i.x,i.y,{format:Sr,type:lr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ty(e,t){let n=new function(){let t=!1,n=new ls,r=null,i=new ls(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ao[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),P=new ls().fromArray(ne),re=new ls().fromArray(N);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),F(e.CULL_FACE),ce(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ey(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ta(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_a:To.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[bn]:e.REPEAT,[xn]:e.CLAMP_TO_EDGE,[Sn]:e.MIRRORED_REPEAT},ie={[Cn]:e.NEAREST,[wn]:e.NEAREST_MIPMAP_NEAREST,[Tn]:e.NEAREST_MIPMAP_LINEAR,[En]:e.LINEAR,[er]:e.LINEAR_MIPMAP_NEAREST,[tr]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=To.getPrimaries(To.workingColorSpace),r=o.colorSpace===``?null:To.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ge(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===yr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=cg(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=cg(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=_e(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=To.getPrimaries(To.workingColorSpace),r=o.colorSpace===``?null:To.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===yr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(To.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(L.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&L.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function e2(e,t){return{convert:function(n,r=``){let i,a=To.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ip(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ep({vertexShader:t2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new pp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i2=class extends oo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new fh;T.viewport=new ls;let E=new fh;E.viewport=new ls;let D=[T,E],O=new bh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?yr:vr,a=_.stencil?fr:sr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ds(d.textureWidth,d.textureHeight,{format:_r,type:nr,depthTexture:new np(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ds(f.framebufferWidth,f.framebufferHeight,{format:_r,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,P=new ug;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new ls,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ip,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},a2=new ms,o2=new G;o2.set(-1,0,0,0,1,0,0,0,1);function s2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function c2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u2=null;function d2(){return u2===null&&(u2=new df(l2,16,16,Sr,lr),u2.name=`DFG_LUT`,u2.minFilter=En,u2.magFilter=En,u2.wrapS=xn,u2.wrapT=xn,u2.generateMipmaps=!1,u2.needsUpdate=!0),u2}var f2=class{constructor(e={}){let{canvas:t=Ea(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=nr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([wr,Cr,xr]),g=new Set([nr,sr,ar,fr,ur,dr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ha;let j=0,ee=0,M=null,te=-1,ne=null,N=new ls,P=new ls,re=null,ie=new K(0),ae=0,F=t.width,oe=t.height,I=1,se=null,ce=null,le=new ls(0,0,F,oe),ue=new ls(0,0,F,oe),de=!1,fe=new wf,pe=new Ef,L=!1,me=!1,he=new ms,ge=new W,_e=new ls,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?I:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),H(`WebGLRenderer: `+e.message),e}function gt(){Se=new p_(R),Se.init(),pt=new e2(R,Se),Ce=new bg(R,Se,e,pt),z=new Ty(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new g_(R),B=new ay,Te=new Ey(R,Se,z,B,Ce,pt,we),Ee=new f_(T),et=new dg(R),mt=new vg(R,et),tt=new m_(R,et,we,mt),nt=new v_(R,tt,et,mt,we),ut=new __(R,Ce,Te),st=new xg(B),rt=new iy(T,Ee,Se,Ce,mt,st),it=new s2(T,B),at=new ly,ot=new gy(Se),lt=new _g(T,Ee,z,nt,p,s),ct=new wy(T,nt,Ce),ht=new c2(R,we,Ce,z),dt=new yg(R,Se,we),ft=new h_(R,Se,we),we.programs=rt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=at,T.shadowMap=ct,T.state=z,T.info=we}m!==1009&&(w=new b_(m,t.width,t.height,o,r,i));let _t=new i2(T,R);this.xr=_t,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(F,oe,!1))},this.getSize=function(e){return e.set(F,oe)},this.setSize=function(e,n,r=!0){_t.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.viewport(N.copy(le).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.scissor(P.copy(ue).multiplyScalar(be()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){z.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),lt.dispose(),at.dispose(),ot.dispose(),Te.dispose(),B.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()};function vt(e){e.preventDefault(),to(`WebGLRenderer: Context Lost.`),E=!0}function yt(){to(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),we.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial&&rt.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),L===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(L=st.init(this.clippingPlanes,me))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new ug;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(he,Sa,t.reversedDepth),me=this.localClippingEnabled,L=st.init(this.clippingPlanes,me),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(ye=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),L===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);ye&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),ye&&lt.render(e),tn(b,e,t)}M!==null&&ee===0&&(Te.updateMultisampleRenderTarget(M),Te.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),L===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),L===!0&&st.setGlobalState(T.clippingPlanes,n),r&&z.viewport(N.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ds(1,1,{generateMipmaps:!0,type:e?lr:nr,minFilter:tr,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:To.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),L===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:To.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(L===!0&&(me===!0||e!==ne)){let t=e===ne&&r.id===te;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Te),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Te));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=d2()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&fn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}nv.upload(R,ln(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nv.upload(R,ln(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function fn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),P.copy(e.scissor),re=e.scissorTest,z.viewport(N),z.scissor(P),z.setScissorTest(re),te=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),P.copy(e.scissor),re=e.scissorTest}else N.copy(le).multiplyScalar(I).floor(),P.copy(ue).multiplyScalar(I).floor(),re=de;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(N),z.scissor(P),z.setScissorTest(re),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}te=-1};function pn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{let e=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=pn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await io(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,z.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=To._getDrawingBufferColorSpace(e),t.unpackColorSpace=To._getUnpackColorSpace()}};function p2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ru(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function h2(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function g2(e,t=!0){let n=new tp(e);return t&&(n.colorSpace=ha),n.anisotropy=4,n.needsUpdate=!0,n}function _2(e){let[t,n]=h2(4,256),r=n.createLinearGradient(0,0,0,256);for(let[t,n]of e)r.addColorStop(t,n);n.fillStyle=r,n.fillRect(0,0,4,256);let i=g2(t);return i.anisotropy=1,i}var v2={happy:0,grumpy:1,zippy:2,worried:3,golden:4,gift:5,target:6,boss:7};function y2(){let[e,t]=h2(512,2048);t.clearRect(0,0,512,2048);for(let e=0;e<8;e++){let n=(7-e)*256;t.save(),t.beginPath(),t.rect(0,n,512,256),t.clip();let r=e=>256+e*81,i=e=>n+122.88-e*81,a=`#1c1830`,o=(e,n,o,s,c=0)=>{t.fillStyle=a,t.beginPath(),t.ellipse(r(e),i(n),o*81,s*81,0,0,Math.PI*2),t.fill(),t.fillStyle=`#ffffff`,t.beginPath(),t.ellipse(r(e+c-o*.3),i(n+s*.38),o*.42*81,s*.3*81,0,0,Math.PI*2),t.fill()},s=(e,n)=>{t.fillStyle=`rgba(255,150,170,0.55)`,t.beginPath(),t.ellipse(r(e),i(n),.13*81,.07*81,0,0,Math.PI*2),t.fill()},c=(e,n,o,s=!1)=>{t.strokeStyle=a,t.lineWidth=.065*81,t.lineCap=`round`,t.beginPath(),t.moveTo(r(-n),i(e)),t.quadraticCurveTo(r(0),i(e-o*2),r(n),i(e)),s&&(t.closePath(),t.fillStyle=a,t.fill(),t.fillStyle=`#ff6b8b`,t.beginPath(),t.ellipse(r(0),i(e-o*.75),n*.45*81,o*.45*81,0,0,Math.PI*2),t.fill()),t.stroke()},l=(e,n,o)=>{t.strokeStyle=a,t.lineWidth=.06*81,t.lineCap=`round`,t.beginPath(),t.moveTo(r(e-.11*Math.cos(o)),i(n-.11*Math.sin(o))),t.lineTo(r(e+.11*Math.cos(o)),i(n+.11*Math.sin(o))),t.stroke()},u=()=>{let e=t.createRadialGradient(r(-.45),i(.75),0,r(-.45),i(.75),.42*81);e.addColorStop(0,`rgba(255,255,255,0.55)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(r(-1),i(1.3),97.2,97.2)};switch(e){case v2.happy:u(),o(-.2,.12,.085,.12),o(.2,.12,.085,.12),s(-.36,-.06),s(.36,-.06),c(-.1,.14,.09,!0);break;case v2.grumpy:u(),o(-.19,.08,.075,.09),o(.19,.08,.075,.09),l(-.2,.25,-.35),l(.2,.25,.35),t.strokeStyle=a,t.lineWidth=.06*81,t.beginPath(),t.moveTo(r(-.1),i(-.15)),t.quadraticCurveTo(r(0),i(-.08),r(.1),i(-.15)),t.stroke();break;case v2.zippy:u(),t.strokeStyle=a,t.lineWidth=.065*81,t.lineCap=`round`,t.lineJoin=`round`,t.beginPath(),t.moveTo(r(-.28),i(.2)),t.lineTo(r(-.14),i(.12)),t.lineTo(r(-.28),i(.04)),t.moveTo(r(.28),i(.2)),t.lineTo(r(.14),i(.12)),t.lineTo(r(.28),i(.04)),t.stroke(),c(-.08,.13,.11,!0),t.strokeStyle=`rgba(255,255,255,0.6)`,t.lineWidth=4.05;for(let e=0;e<3;e++)t.beginPath(),t.moveTo(r(.75+e*.12),i(.25-e*.2)),t.lineTo(r(1.3+e*.12),i(.25-e*.2)),t.moveTo(r(-.75-e*.12),i(.25-e*.2)),t.lineTo(r(-1.3-e*.12),i(.25-e*.2)),t.stroke();break;case v2.worried:t.fillStyle=`rgba(255,255,255,0.8)`;for(let e=0;e<40;e++){let r=e*.6180339%1,i=.12+e*.37%.8,a=r*512,o=n+256*(1-i);Math.abs(a-256)<.55*81&&Math.abs(i-.52)<.25||(t.beginPath(),t.ellipse(a,o,8.1,8.1,0,0,Math.PI*2),t.fill())}o(-.18,.12,.1,.13,.02),o(.18,.12,.1,.13,-.02),l(-.2,.31,.4),l(.2,.31,-.4),t.strokeStyle=a,t.lineWidth=4.455,t.beginPath();for(let e=0;e<=12;e++){let n=-.14+e/12*.28,a=-.13+Math.sin(e*1.6)*.025;e===0?t.moveTo(r(n),i(a)):t.lineTo(r(n),i(a))}t.stroke();break;case v2.golden:{u();for(let e of[-1,1])t.fillStyle=a,t.beginPath(),t.ellipse(r(e*.19),i(.1),7.29,.07*81,0,0,Math.PI),t.fill(),t.strokeStyle=a,t.lineWidth=4.05,t.beginPath(),t.moveTo(r(e*.19-.11),i(.1)),t.lineTo(r(e*.19+.11),i(.1)),t.stroke();c(-.1,.16,.06),t.fillStyle=`rgba(255,255,255,0.95)`;let e=(e,n,r)=>{t.beginPath(),t.moveTo(e,n-r),t.quadraticCurveTo(e,n,e+r,n),t.quadraticCurveTo(e,n,e,n+r),t.quadraticCurveTo(e,n,e-r,n),t.quadraticCurveTo(e,n,e,n-r),t.fill()};for(let t=0;t<14;t++){let r=(t*.381966+.07)%1,i=.15+t*.29%.75,a=r*512;Math.abs(a-256)<40.5&&Math.abs(i-.52)<.25||e(a,n+256*(1-i),(.06+t%3*.03)*81)}break}case v2.gift:t.fillStyle=`rgba(255,240,170,0.95)`,t.fillRect(0,i(-.28)-.07*81,512,.14*81),t.fillRect(r(-.07),n,.14*81,256),t.fillStyle=`rgba(255,255,255,0.7)`;for(let e=0;e<6;e++){let n=(e+.5)/6*512;Math.abs(n-256)<48.6||(t.beginPath(),t.ellipse(n,i(.3),6.48,6.48,0,0,Math.PI*2),t.fill())}u(),o(-.24,.14,.075,.1),o(.24,.14,.075,.1),s(-.38,-.02),s(.38,-.02);break;case v2.target:for(let e=4;e>=1;e--)t.fillStyle=e%2?`rgba(230,60,60,0.95)`:`rgba(255,255,255,0.95)`,t.beginPath(),t.ellipse(r(0),i(0),e*.12*81,e*.12*81,0,0,Math.PI*2),t.fill();break;case v2.boss:u();for(let e of[-1,1]){t.fillStyle=`#ffffff`,t.beginPath(),t.ellipse(r(e*.26),i(.14),12.15,.17*81,0,0,Math.PI*2),t.fill(),t.fillStyle=a,t.beginPath(),t.ellipse(r(e*.24),i(.11),.085*81,8.91,0,0,Math.PI*2),t.fill(),t.fillStyle=`#ffffff`,t.beginPath(),t.ellipse(r(e*.21),i(.16),.03*81,.035*81,0,0,Math.PI*2),t.fill(),t.strokeStyle=a,t.lineWidth=6.075,t.lineCap=`round`,t.beginPath(),t.moveTo(r(e*.1),i(.3)),t.lineTo(r(e*.42),i(.4)),t.stroke(),t.lineWidth=3.24;for(let n=0;n<3;n++)t.beginPath(),t.moveTo(r(e*(.33+n*.05)),i(.27-n*.04)),t.lineTo(r(e*(.42+n*.07)),i(.33-n*.04)),t.stroke()}t.fillStyle=a,t.beginPath(),t.moveTo(r(-.3),i(-.12)),t.quadraticCurveTo(r(0),i(-.45),r(.3),i(-.12)),t.quadraticCurveTo(r(0),i(-.2),r(-.3),i(-.12)),t.fill(),t.fillStyle=`#ffffff`;for(let e=0;e<5;e++)t.fillRect(r(-.2+e*.08),i(-.15),.06*81,.06*81)}t.restore()}let n=g2(e);return n.wrapS=bn,n}function b2(){let[e,t]=h2(256,256),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.75)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),(n=t.createRadialGradient(192,64,38.4,192,64,64)).addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.55,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(128,0,128,128),t.save(),t.translate(64,192),(n=t.createRadialGradient(0,0,0,0,0,64)).addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.beginPath();let r=61.44,i=8.96;t.moveTo(0,-61.44),t.quadraticCurveTo(i,-8.96,r,0),t.quadraticCurveTo(i,i,0,r),t.quadraticCurveTo(-8.96,i,-61.44,0),t.quadraticCurveTo(-8.96,-8.96,0,-61.44),t.fill(),t.restore(),t.fillStyle=`#ffffff`,t.beginPath(),t.roundRect(136,136,112,112,14),t.fill();let a=g2(e,!1);return a.anisotropy=1,a}var x2={frenzy:`#ffb020`,bubble:`#4fd7ff`,heart:`#ff4f7a`,popbomb:`#6b5cff`,giant:`#ff7a3d`,slowmo:`#9d7bff`,golden:`#ffd23f`},S2={frenzy:`Frenzy!`,bubble:`Bubble Shield`,heart:`Extra Heart`,popbomb:`Pop Bomb!`,giant:`Giant Quills`,slowmo:`Slow-Mo`,golden:`Golden Hour`};function C2(e,t,n,r,i){e.save(),e.translate(n,r),e.scale(i/100,i/100),e.lineJoin=`round`,e.lineCap=`round`;let a=t=>{e.fillStyle=t,e.fill(),e.lineWidth=7,e.strokeStyle=`rgba(40,20,60,0.85)`,e.stroke()};switch(t){case`frenzy`:e.beginPath(),e.moveTo(8,-46),e.lineTo(-26,6),e.lineTo(-2,6),e.lineTo(-10,46),e.lineTo(28,-10),e.lineTo(4,-10),e.closePath(),a(`#ffd23f`);break;case`bubble`:e.beginPath(),e.arc(0,0,38,0,Math.PI*2),a(`rgba(120,230,255,0.9)`),e.beginPath(),e.arc(-12,-12,12,0,Math.PI*2),e.fillStyle=`#ffffff`,e.fill();break;case`heart`:e.beginPath(),e.moveTo(0,38),e.bezierCurveTo(-60,-6,-30,-52,0,-22),e.bezierCurveTo(30,-52,60,-6,0,38),a(`#ff4f7a`),e.beginPath(),e.ellipse(-16,-18,8,5,-.6,0,Math.PI*2),e.fillStyle=`rgba(255,255,255,0.8)`,e.fill();break;case`popbomb`:e.beginPath(),e.arc(-4,8,32,0,Math.PI*2),a(`#3b2f6b`),e.beginPath(),e.moveTo(14,-18),e.quadraticCurveTo(26,-38,40,-30),e.lineWidth=7,e.strokeStyle=`#7a5b3a`,e.stroke(),e.beginPath(),e.arc(42,-32,9,0,Math.PI*2),e.fillStyle=`#ffcf3f`,e.fill(),e.beginPath(),e.arc(-16,-4,8,0,Math.PI*2),e.fillStyle=`rgba(255,255,255,0.6)`,e.fill();break;case`giant`:e.beginPath(),e.moveTo(0,-48),e.lineTo(18,-10),e.lineTo(8,-10),e.lineTo(8,44),e.lineTo(-8,44),e.lineTo(-8,-10),e.lineTo(-18,-10),e.closePath(),a(`#ffb36b`);break;case`slowmo`:e.beginPath(),e.moveTo(-28,-40),e.lineTo(28,-40),e.lineTo(4,0),e.lineTo(28,40),e.lineTo(-28,40),e.lineTo(-4,0),e.closePath(),a(`#c8b6ff`),e.beginPath(),e.moveTo(-14,30),e.lineTo(14,30),e.lineTo(0,14),e.closePath(),e.fillStyle=`#ffd23f`,e.fill();break;case`golden`:e.beginPath(),e.arc(0,0,38,0,Math.PI*2),a(`#ffd23f`),e.beginPath();for(let t=0;t<10;t++){let n=t/10*Math.PI*2-Math.PI/2,r=t%2?10:24;t===0?e.moveTo(Math.cos(n)*r,Math.sin(n)*r):e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}e.closePath(),e.fillStyle=`#fff3b0`,e.fill()}e.restore()}function w2(){let e={};for(let t of[`frenzy`,`bubble`,`heart`,`popbomb`,`giant`,`slowmo`,`golden`]){let[n,r]=h2(128,128);C2(r,t,64,64,104),e[t]=g2(n)}return e}function T2(){let e=new df(new Uint8Array([90,90,90,255,170,170,170,255,235,235,235,255,255,255,255,255]),4,1,_r);return e.minFilter=Cn,e.magFilter=Cn,e.generateMipmaps=!1,e.needsUpdate=!0,e}function E2(){let[e,t]=h2(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),g2(e,!1)}function Y(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new K(t),a=new Float32Array(r*3);for(let e=0;e<r;e++)a[e*3]=i.r,a[e*3+1]=i.g,a[e*3+2]=i.b;return n.setAttribute(`color`,new ru(a,3)),n.attributes.uv||n.setAttribute(`uv`,new ru(new Float32Array(r*2),2)),n}function e4(e){let t=p2(e.map(e=>{let t=e.index?e.toNonIndexed():e;t.attributes.uv||t.setAttribute(`uv`,new ru(new Float32Array(t.attributes.position.count*2),2)),t.attributes.color||Y(t,0xffffff);for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&e!==`color`&&t.deleteAttribute(e);return t}),!1);if(!t)throw Error(`merge failed`);return t.computeBoundingSphere(),t}function X(e,t,n,r,i=0,a=0,o=0,s=1,c=s,l=s){let u=new ms().compose(new W(t,n,r),new yo().setFromEuler(new ws(i,a,o)),new W(s,c,l));return e.applyMatrix4(u),e}function t4(e=1,t=22,n=14){let r=[];for(let t=0;t<=n;t++){let i=t/n,a=i*Math.PI,o=-Math.cos(a)*1.1*e,s=Math.sin(a)*(.8+.2*Math.min(1,i/.55));t===0&&(s=.05),t===n&&(s=0),r.push(new U(s,o))}let i=new fp(r,t,Math.PI,Math.PI*2),a=X(new cp(.05,.13,.2,8),0,-1.1*e-.08,0),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setXY(e,.02,.01);let s=e4([i,a]);return s.deleteAttribute(`color`),s}function n4(){let e=[];for(let t=0;t<=18;t++){let n=t/18*Math.PI,r=-Math.cos(n)*1.55,i=Math.sin(n)**.45*.56;t===0&&(i=.05),t===18&&(i=0),e.push(new U(i,r))}let t=new fp(e,18,Math.PI,Math.PI*2),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=1-.18*Math.max(0,Math.cos(r*4.2));n.setXYZ(e,t*a,r,i*a)}t.computeVertexNormals();let r=X(new cp(.05,.12,.2,8),0,-1.63,0),i=r.attributes.uv;for(let e=0;e<i.count;e++)i.setXY(e,.02,.01);let a=e4([t,r]);return a.deleteAttribute(`color`),a}function r4(){let e=new ap(.035,.035,1,1,1,1);return e.translate(0,0,.5),e}function i4(e,t){let n=new tm({color:0xffffff,specular:6710886,shininess:70,map:t.face===!1?null:e,transparent:!!t.transparent,opacity:t.opacity??1,depthWrite:!t.transparent}),r=t.rim??.55,i={uFace:{value:0}};return n.userData.uniforms=i,n.onBeforeCompile=e=>{e.uniforms.uFace=i.uFace,e.vertexShader=t.instanced?`attribute float aFace;
`+e.vertexShader:`uniform float uFace;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
      vMapUv.y = (vMapUv.y + ${t.instanced?`aFace`:`uFace`}) / ${8 .toFixed(1)};
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef USE_MAP
      vec4 faceTex = texture2D( map, vMapUv );
      diffuseColor.rgb = mix( diffuseColor.rgb, faceTex.rgb, faceTex.a );
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float rimF = 1.0 - max( dot( normalize( vViewPosition ), normal ), 0.0 );
      outgoingLight += vec3( 1.0 ) * pow( rimF, 3.0 ) * ${r.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`balloon-${t.instanced}-${t.face!==!1}-${r}`,n}function a4(){let e=0xffd93b;return e4([Y(X(new hp(1,18,14),0,0,0,0,0,0,1.05,.82,1.15),e),Y(X(new hp(.62,16,12),0,.78,.45),e),Y(X(new hp(.3,12,8),0,.68,1.02,0,0,0,1.1,.45,.9),0xff8a1f),Y(X(new hp(.12,8,6),-.26,.95,.92),1841200),Y(X(new hp(.12,8,6),.26,.95,.92),1841200),Y(X(new hp(.045,6,4),-.23,1,1.02),0xffffff),Y(X(new hp(.045,6,4),.29,1,1.02),0xffffff),Y(X(new lp(.32,.55,10),0,.35,-1.05,-2.2,0,0),e),Y(X(new hp(.42,12,8),-.9,.12,-.05,0,0,0,.35,.6,.85),0xffc61f),Y(X(new hp(.42,12,8),.9,.12,-.05,0,0,0,.35,.6,.85),0xffc61f),Y(X(new cp(.04,.12,.2,8),0,-.88,0),e)])}function o4(){let e=0xffcf3a,t=[Y(new cp(.62,.55,.32,14,1,!0),e)];for(let n=0;n<6;n++){let r=n/6*Math.PI*2;t.push(Y(X(new lp(.13,.4,6),Math.sin(r)*.6,.32,Math.cos(r)*.6),e)),t.push(Y(X(new hp(.07,6,4),Math.sin(r)*.6,.55,Math.cos(r)*.6),n%2?0xff4d6d:5032432))}return e4(t)}function s4(){let e=0xffffff,t=(e,t)=>new op(e,t,4,10);return e4([Y(X(t(.34,.9),0,0,0,Math.PI/2,0,0),e),Y(X(t(.3,.35),0,.45,.62,.5,0,0),e),Y(X(new hp(.4,14,10),0,.78,.82),e),Y(X(t(.17,.3),0,.68,1.22,Math.PI/2,0,0),e),Y(X(new hp(.09,8,6),0,.72,1.48),1841200),Y(X(t(.15,.5),-.33,1.02,.7,.3,0,.6),e),Y(X(t(.15,.5),.33,1.02,.7,.3,0,-.6),e),Y(X(new hp(.075,8,6),-.17,.9,1.15),1841200),Y(X(new hp(.075,8,6),.17,.9,1.15),1841200),Y(X(t(.14,.5),-.25,-.45,.45),e),Y(X(t(.14,.5),.25,-.45,.45),e),Y(X(t(.14,.5),-.25,-.45,-.45),e),Y(X(t(.14,.5),.25,-.45,-.45),e),Y(X(t(.12,.45),0,.35,-.85,-.8,0,0),e)])}function c4(){let e=new pe(7),t=[];for(let n=0;n<9;n++){let r=n/9*Math.PI*2;t.push(Y(X(new dp(.42+e.range(0,.1),1),Math.cos(r)*.38,.1+e.range(-.08,.12),Math.sin(r)*.5),0xfbfbf5))}t.push(Y(X(new dp(.55,1),0,.3,0),0xffffff)),t.push(Y(X(new hp(.3,12,10),0,.25,.82,0,0,0,.85,1,1.1),2827315)),t.push(Y(X(new hp(.06,6,4),-.13,.36,1.08),0xffffff)),t.push(Y(X(new hp(.06,6,4),.13,.36,1.08),0xffffff)),t.push(Y(X(new hp(.13,8,6),-.3,.42,.72,0,0,0,1.4,.6,.8),2827315)),t.push(Y(X(new hp(.13,8,6),.3,.42,.72,0,0,0,1.4,.6,.8),2827315));for(let[e,n]of[[-.28,.32],[.28,.32],[-.28,-.32],[.28,-.32]])t.push(Y(X(new cp(.07,.07,.5,6),e,-.42,n),2827315));return e4(t)}function l4(){return e4([Y(X(new ap(2.4,1.6,2),0,0,0),0xd8433f),Y(X(new cp(1.55,1.55,2.1,3,1),0,1.1,0,Math.PI/2,0,Math.PI/2,1,1,.55),8006443),Y(X(new ap(.9,1.1,.06),0,-.25,1.02),0xf7efe6),Y(X(new ap(.8,.08,.08),0,-.25,1.06,0,0,.9),0xf7efe6),Y(X(new ap(.8,.08,.08),0,-.25,1.06,0,0,-.9),0xf7efe6),Y(X(new ap(.5,.4,.06),0,.85,1.02),0xf7efe6),Y(X(new ap(.35,.28,.08),0,.85,1.04),0xffd23f)])}function u4(){let e=[];for(let t=0;t<8;t++){let n=new hp(1,4,6,t/8*Math.PI*2,Math.PI*2/8,0,Math.PI/2);e.push(Y(n,t%2?0xffffff:0xff4d6d))}for(let t=0;t<4;t++){let n=t/4*Math.PI*2+.4,r=new W(Math.cos(n)*.95,.05,Math.sin(n)*.95),i=new W(0,-1.3,0),a=r.distanceTo(i),o=new cp(.02,.02,a,3);o.translate(0,-a/2,0);let s=new yo().setFromUnitVectors(new W(0,-1,0),i.clone().sub(r).normalize());o.applyQuaternion(s),o.translate(r.x,r.y,r.z),e.push(Y(o,4473924))}return e4(e)}function d4(){return e4([Y(new ap(.7,.6,.7),5951999),Y(new ap(.74,.64,.16),0xffe066),Y(new ap(.16,.64,.74),0xffe066),Y(X(new gp(.13,.05,6,10),-.12,.38,0,0,0,.5),0xffe066),Y(X(new gp(.13,.05,6,10),.12,.38,0,0,0,-.5),0xffe066)])}function f4(){return e4([Y(X(new lp(.075,.32,6),0,0,-.46,-Math.PI/2,0,0),3810328),Y(X(new cp(.06,.05,.6,6),0,0,0,Math.PI/2,0,0),0xfff1d6),Y(X(new lp(.11,.2,4),0,0,.36,-Math.PI/2,0,0),0xffffff)])}function p4(){return e4([Y(X(new op(.13,.5,3,8),0,0,0,Math.PI/2,0,0),0xff7a3d),Y(X(new lp(.13,.22,8),0,0,-.42,-Math.PI/2,0,0),0xffffff),Y(X(new ap(.5,.04,.16),0,0,.26),0xffd23f),Y(X(new ap(.04,.5,.16),0,0,.26),0xffd23f)])}function m4(e,t){let n=new nm({color:0xffffff,vertexColors:!0,gradientMap:e}),r=new Cd({color:2364966,side:1}),i=new hc,a=new hc;i.add(a);let o=0x9a6440,s=0xf2d2a9,c=e4([Y(X(new hp(.72,20,16),0,0,0,0,0,0,1,.92,1.08),o),Y(X(new hp(.5,16,12),0,.05,-.42,0,0,0,1,.95,.8),s),Y(X(new hp(.11,10,8),0,.06,-.86),2759202),Y(X(new hp(.09,8,6),-.2,.25,-.74),1841200),Y(X(new hp(.09,8,6),.2,.25,-.74),1841200),Y(X(new hp(.035,6,4),-.17,.29,-.82),0xffffff),Y(X(new hp(.035,6,4),.23,.29,-.82),0xffffff),Y(X(new hp(.16,10,8),-.42,.5,-.2),o),Y(X(new hp(.16,10,8),.42,.5,-.2),o),Y(X(new hp(.09,8,6),-.42,.52,-.3),0xffb3b3),Y(X(new hp(.09,8,6),.42,.52,-.3),0xffb3b3),Y(X(new hp(.2,10,8),-.3,-.62,-.18,0,0,0,1,.6,1.3),7226668),Y(X(new hp(.2,10,8),.3,-.62,-.18,0,0,0,1,.6,1.3),7226668)]),l=new pe(3),u=[],d=new W(0,1,0);for(let e=0;e<46;e++){let e=l.next(),t=l.next(),n=e*Math.PI*1.15-Math.PI*.575,r=.15+t*1.25,i=new W(Math.sin(n)*Math.sin(r),Math.cos(r),Math.cos(n)*Math.sin(r)+.35).normalize();if(i.z<-.1)continue;let a=.55+l.next()*.3,o=new yo().setFromUnitVectors(d,i),s=i.clone().multiplyScalar(.55),c=new lp(.075,a,5);c.translate(0,a/2,0);let f=new lp(.04,a*.35,5);f.translate(0,a*.86,0);let p=Y(c,0xfbe7c6),m=Y(f,3810328);for(let e of[p,m])e.applyQuaternion(o),e.translate(s.x,s.y,s.z),u.push(e)}let f=e4(u),p=new q(c,n),m=new q(f,n),h=new q(c,r);h.scale.setScalar(1.07);let g=new q(f,r);g.scale.setScalar(1.05),a.add(p,m,h,g);let _=e4([Y(X(new op(.16,.45,4,10),-.24,-.05,.62),0xff5a5f),Y(X(new op(.16,.45,4,10),.24,-.05,.62),0xff5a5f),Y(X(new ap(.5,.28,.12),0,.05,.55),0xf7efe6),Y(X(new cp(.13,.17,.14,10),-.24,-.42,.62),5066076),Y(X(new cp(.13,.17,.14,10),.24,-.42,.62),5066076)]),v=new q(_,n),y=new q(_,r);y.scale.setScalar(1.06),a.add(v,y);let b=new Cd({color:0xffb347,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),x=[];for(let e of[-.24,.24]){let t=new q(X(new lp(.13,.6,8),0,-.3,0,Math.PI,0,0),b);t.position.set(e,-.5,.62),a.add(t),x.push(t)}let S=new hc,C=e4([Y(X(new cp(.11,.13,.75,10),0,0,-.3,Math.PI/2,0,0),5999871),Y(X(new cp(.15,.15,.12,10),0,0,-.68,Math.PI/2,0,0),0xffd23f),Y(X(new ap(.16,.24,.22),0,-.14,.02),4021206),Y(X(new hp(.13,8,6),-.16,-.05,.05),s),Y(X(new hp(.13,8,6),.16,-.05,.05),s)]),w=new q(C,n),T=new q(C,r);T.scale.setScalar(1.08),S.add(w,T),S.position.set(0,-.1,-.55),i.add(S);let E=(e,t)=>e4([Y(X(new op(.17,.5,4,10),0,0,0,Math.PI/2,0,0),e),Y(X(new cp(.06,.08,.35,8),0,0,-.5,Math.PI/2,0,0),t),Y(X(new ap(.5,.05,.25),0,0,.12),0xffffff)]),D=()=>{let e=new hc,t=new q(E(5032432,2503501),n);t.name=`needle`;let i=new q(E(0xdff6ff,8379647),n);i.name=`frost`;let a=new q(t.geometry,r);a.scale.setScalar(1.08),a.name=`needle-o`;let o=new q(i.geometry,r);return o.scale.setScalar(1.08),o.name=`frost-o`,e.add(t,i,a,o),e.visible=!1,e},O=D();O.position.set(-.95,0,.15);let k=D();k.position.set(.95,0,.15),i.add(O,k);let A=new hc,j=e4([Y(X(new ap(.9,.36,.42),0,.42,.55),5925757),Y(X(new lp(.09,.2,8),-.28,.66,.55),0xff7a3d),Y(X(new lp(.09,.2,8),0,.66,.55),0xff7a3d),Y(X(new lp(.09,.2,8),.28,.66,.55),0xff7a3d)]);A.add(new q(j,n));let ee=new q(j,r);ee.scale.setScalar(1.06),A.add(ee),A.visible=!1,a.add(A);let M=new q(new hp(1.25,24,16),new tm({color:9431551,transparent:!0,opacity:.25,shininess:120,specular:0xffffff,depthWrite:!1}));M.visible=!1,i.add(M);let te=new q(new pp(2.6,2.6),new Cd({map:t,color:0xfff1c4,transparent:!0,opacity:.35,depthWrite:!1,blending:2}));return te.rotation.x=-Math.PI/2,te.position.y=-.7,i.add(te),{root:i,body:a,blaster:S,flames:x,bubble:M,pods:{left:O,right:k},backpack:A,outlineMat:r,toonMat:n}}function h4(e){let t=new pe(e),n=[],r=5+t.int(0,3);for(let e=0;e<r;e++){let e=t.range(.7,1.3);n.push(Y(X(new dp(e,1),t.range(-1.6,1.6),t.range(-.2,.5),t.range(-.8,.8),0,0,0,1,.75,1),0xffffff))}return e4(n)}function g4(e,t,n){let r=new pe(e),i=[],a=r.range(4.5,8),o=new lp(a,a*r.range(1.2,1.8),10,4);o.rotateX(Math.PI),o.translate(0,-a*.75,0);let s=o.attributes.position;for(let t=0;t<s.count;t++){let n=s.getX(t),r=s.getY(t),i=s.getZ(t),a=1+Math.sin(n*1.7+e)*.12+Math.cos(i*1.3+r)*.1;s.setXYZ(t,n*a,r,i*a)}o.computeVertexNormals(),i.push(Y(o,n.rock)),i.push(Y(X(new cp(a*1.02,a*.96,.7,12),0,-.25,0),n.dirt)),i.push(Y(X(new hp(a,14,6,0,Math.PI*2,0,.45),0,-a*Math.cos(.45)+.15,0),n.grass));let c=.15+a*(1-Math.cos(.45))*.6,l=[],u=new hc,d=r.int(2,6);for(let e=0;e<d;e++){let e=r.range(0,Math.PI*2),t=r.range(.3,.8)*a,o=Math.cos(e)*t,s=Math.sin(e)*t,l=r.range(1.2,2.2);if(i.push(Y(X(new cp(.15,.22,l,6),o,c+l/2,s),8016434)),r.chance(.5))i.push(Y(X(new lp(.9,2,7),o,c+l+.7,s),n.tree)),i.push(Y(X(new lp(.7,1.5,7),o,c+l+1.5,s),n.tree2));else if(i.push(Y(X(new dp(.95,1),o,c+l+.5,s),n.tree2)),n.fruit&&r.chance(.7))for(let e=0;e<4;e++){let e=r.range(0,Math.PI*2);i.push(Y(X(new hp(.14,6,4),o+Math.cos(e)*.8,c+l+.4+r.range(-.3,.4),s+Math.sin(e)*.8),n.fruit))}}let f=r.int(0,3);if(f===0||f===3){let e=r.range(-.3,.3)*a,n=r.range(-.3,.3)*a;i.push(Y(X(new cp(.55,.85,3.2,8),e,c+1.6,n),0xf3eadb)),i.push(Y(X(new lp(.75,1,8),e,c+3.7,n),0xb5483f));let o=new q(e4([Y(new ap(.35,2.6,.06),0xfdf6e3),Y(new ap(2.6,.35,.06),0xfdf6e3),Y(X(new cp(.16,.16,.2,8),0,0,0,Math.PI/2,0,0),7031610)]),t);o.position.set(e,c+3,n+.72),u.add(o),l.push(o)}if(f===1||f===3){let e=r.range(-.4,.4)*a,t=r.range(-.4,.4)*a;i.push(Y(X(new ap(1.6,1.1,1.3),e,c+.55,t),0xfff3e0)),i.push(Y(X(new cp(1.1,1.1,1.5,3),e,c+1.45,t,Math.PI/2,0,Math.PI/2,1,1,.55),n.roof)),i.push(Y(X(new ap(.35,.6,.05),e,c+.3,t+.66),8016434))}if(f===2){let e=c4();for(let t=0;t<3;t++){let t=r.range(0,Math.PI*2),n=r.range(.2,.6)*a,o=e.clone();X(o,Math.cos(t)*n,c+.45,Math.sin(t)*n,0,r.range(0,6),0,.8),i.push(o)}for(let e=0;e<8;e++){let t=e/8*Math.PI*2;i.push(Y(X(new ap(.12,.6,.12),Math.cos(t)*a*.85,c+.2,Math.sin(t)*a*.85),0xc89b6d))}}for(let e=0;e<10;e++){let e=r.range(0,Math.PI*2),t=r.range(.2,.9)*a;i.push(Y(X(new hp(.12,5,3),Math.cos(e)*t,c+.05,Math.sin(e)*t),r.pick(n.flowers)))}let p=new q(e4(i),t);return u.add(p),{group:u,blades:l,radius:a}}var _4={rock:0x9a8573,dirt:0x9b6b43,grass:8313175,tree:4173402,tree2:6079598,roof:0xe05a4f,flowers:[0xff6fae,0xffe066,0xffffff,0xb69cff]},v4={meadow:{sky:[[0,`#cdeeff`],[.45,`#8fd0f7`],[1,`#4c9fe0`]],fog:0xc6e9ff,fogNear:70,fogFar:230,hemiSky:0xeaf7ff,hemiGround:0x9c8466,hemiI:1.35,sun:0xfff3df,sunI:2,cloud:0xffffff,palette:_4},orchard:{sky:[[0,`#d8f2ff`],[.5,`#9ad7f5`],[1,`#5aa9de`]],fog:0xd2efff,fogNear:70,fogFar:230,hemiSky:0xf2fbff,hemiGround:0xa18866,hemiI:1.35,sun:0xfff1d6,sunI:2,cloud:0xffffff,palette:{..._4,grass:9428058,tree2:5226334,fruit:0xff3b3b,roof:0xc0573a}},bonus:{sky:[[0,`#ffe6b0`],[.5,`#ffb37e`],[1,`#ff7aa2`]],fog:0xffd8a8,fogNear:70,fogFar:230,hemiSky:0xfff0d8,hemiGround:0xb07a5a,hemiI:1.3,sun:0xffd08a,sunI:2.2,cloud:0xfff0e0,palette:{rock:0xa07a62,dirt:0x9b6b43,grass:0xf0c94a,tree:0xff9f43,tree2:0xffc75f,roof:0xd6336c,flowers:[0xffffff,0xffe066,0xff6fae]}},boss:{sky:[[0,`#e2c8ff`],[.5,`#9d80e6`],[1,`#4e3d9e`]],fog:0xd3b8f7,fogNear:70,fogFar:220,hemiSky:0xf1e6ff,hemiGround:7166602,hemiI:1.25,sun:0xffe6f0,sunI:1.9,cloud:0xf4ecff,palette:{rock:8155023,dirt:8018539,grass:7327610,tree:3972730,tree2:5814410,roof:9064406,flowers:[0xffffff,0xff9bd5,0xc8b6ff]}}},y4=9,b4=22,x4=150,S4=40,C4=class{constructor(e){this.cache=new Map,this.islands=[],this.cloudSlots=[],this.rng=new pe(99),this.skyTex=null,this.theme=`meadow`,this.m=new ms,this.q=new yo,this.e=new ws,this.v=new W,this.sc=new W,this.islandRoot=new hc,this.scene=e,this.hemi=new eh(0xffffff,8947848,1.3),this.sun=new hh(0xffffff,2),this.sun.position.set(-6,12,7),e.add(this.hemi,this.sun,this.sun.target),this.islandMat=new rm({vertexColors:!0});let t=new rm({color:0xf4f9ff,emissive:5927056,emissiveIntensity:.22,transparent:!0,opacity:.88});this.clouds=new bf(h4(5),t,b4),this.clouds.frustumCulled=!1,e.add(this.clouds,this.islandRoot),e.fog=new Cc(0xffffff,70,230)}islandsFor(e){let t=this.cache.get(e);if(!t){t=[];let n=v4[e].palette;for(let r=0;r<6;r++)t.push(g4(100+r*17+e.length*3,this.islandMat,n));this.cache.set(e,t)}return t}setTheme(e,t){this.theme=e;let n=v4[e];this.skyTex?.dispose(),this.skyTex=_2(n.sky),this.scene.background=this.skyTex;let r=this.scene.fog;r.color.setHex(n.fog),r.near=n.fogNear,r.far=n.fogFar,this.hemi.color.setHex(n.hemiSky),this.hemi.groundColor.setHex(n.hemiGround),this.hemi.intensity=n.hemiI,this.sun.color.setHex(n.sun),this.sun.intensity=n.sunI,this.clouds.material.color.setHex(n.cloud);for(let e of this.islands)this.islandRoot.remove(e.model.group);this.islands=[];let i=this.islandsFor(e);for(let e=0;e<y4;e++){let n=e<i.length?i[e]:{...i[e%i.length],group:i[e%i.length].group.clone()},r={model:n,x:0,y:0,z:0,rot:0,bobPhase:this.rng.range(0,6)};if(this.placeIsland(r,t+S4-(e+.5)/y4*190),this.islands.push(r),this.islandRoot.add(n.group),e>=i.length){let e=[];n.group.traverse(t=>{t!==n.group&&t.isMesh&&t.position.lengthSq()>0&&e.push(t)}),n.blades=e}}this.cloudSlots=[];for(let e=0;e<b4;e++){let n={x:0,y:0,z:0,s:1,r:0,vx:0};this.placeCloud(n,t+S4-e/b4*190),this.cloudSlots.push(n)}}placeIsland(e,t){e.x=(this.rng.chance(.5)?-1:1)*this.rng.range(8,46),e.y=this.rng.range(-46,-26),e.z=t,e.rot=this.rng.range(0,Math.PI*2)}placeCloud(e,t){e.x=this.rng.range(-55,55),e.y=this.rng.range(-40,-14),e.z=t,e.s=this.rng.range(1.2,2.6),e.r=this.rng.range(0,Math.PI*2),e.vx=this.rng.range(-.6,.6)}update(e,t,n){for(let r of this.islands){r.z>t+S4&&this.placeIsland(r,t-x4-this.rng.range(0,30));let i=r.model.group;i.position.set(r.x,r.y+Math.sin(n*.4+r.bobPhase)*.6,r.z),i.rotation.y=r.rot+Math.sin(n*.1+r.bobPhase)*.05;for(let t of r.model.blades)t.rotation.z+=e*1.6}for(let n=0;n<this.cloudSlots.length;n++){let r=this.cloudSlots[n];r.x+=r.vx*e,r.z>t+S4&&this.placeCloud(r,t-x4-this.rng.range(0,30)),this.e.set(0,r.r,0),this.q.setFromEuler(this.e),this.v.set(r.x,r.y,r.z),this.sc.set(r.s,r.s*.8,r.s),this.m.compose(this.v,this.q,this.sc),this.clouds.setMatrixAt(n,this.m)}this.clouds.count=this.cloudSlots.length,this.clouds.instanceMatrix.needsUpdate=!0}};function w4(e){return e===`1-5`?`orchard`:e===`1-B`?`bonus`:e===`1-6`?`boss`:`meadow`}var Z={confetti:0,shred:1,spark:2,ring:3,puff:4,star:5,flash:6,frost:7},T4=16,E4=`
attribute vec3 aPos0;
attribute vec3 aVel;
attribute float aT0;
attribute float aLife;
attribute vec3 aColor;
attribute float aSize;
attribute float aSpin;
attribute float aKind;
attribute float aSeed;
attribute float aDrag;
uniform float uTime;
uniform vec3 uHero;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float age = uTime - aT0;
  float u = age / max(aLife, 0.0001);
  if (aLife <= 0.0 || u < 0.0 || u > 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float k = max(aDrag, 0.0001);
  float f = (1.0 - exp(-k * age)) / k;
  vec3 p = aPos0 + aVel * f;
  int kind = int(aKind + 0.5);
  float size = aSize;
  float alpha = 1.0;
  float rot = aSpin * age + aSeed * 6.2832;
  vec2 sc = vec2(1.0);
  vec2 cell = vec2(0.0, 0.5);
  if (kind == 0) {
    p.y -= 1.5 * age * age;
    p.x += sin(age * 9.0 + aSeed * 20.0) * 0.12;
    float h = smoothstep(0.3, 1.0, u);
    h = h * h;
    p = mix(p, uHero, h);
    sc = vec2(1.0, 0.5 + 0.5 * abs(sin(age * 11.0 + aSeed * 10.0)));
    size *= 1.0 - 0.55 * h;
    cell = vec2(0.5, 0.0);
  } else if (kind == 1) {
    p.y -= 7.0 * age * age;
    alpha = 1.0 - smoothstep(0.55, 1.0, u);
    sc = vec2(1.0, 0.42);
    cell = vec2(0.5, 0.0);
  } else if (kind == 2) {
    alpha = 1.0 - u;
    size *= 1.0 - u * 0.6;
    cell = vec2(0.0, 0.0);
  } else if (kind == 3) {
    size *= 0.25 + u;
    alpha = 1.0 - u;
    rot = 0.0;
    cell = vec2(0.5, 0.5);
  } else if (kind == 4) {
    size *= 0.6 + u * 0.9;
    alpha = (1.0 - u) * 0.75;
  } else if (kind == 5) {
    alpha = sin(u * 3.1416);
    rot = aSeed * 6.2832 + age * 1.5;
    cell = vec2(0.0, 0.0);
  } else if (kind == 6) {
    size *= 0.5 + u * 0.9;
    alpha = (1.0 - u) * (1.0 - u);
  } else {
    size *= 0.4 + u * 1.3;
    alpha = (1.0 - u) * 0.55;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float c = cos(rot);
  float s = sin(rot);
  vec2 corner = position.xy * sc * size;
  mv.xy += vec2(c * corner.x - s * corner.y, s * corner.x + c * corner.y);
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
  vAlpha = alpha;
  vUv = cell + (position.xy + 0.5) * 0.5;
}
`,e3=`
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 t = texture2D(uAtlas, vUv);
  float a = t.a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor * t.rgb, a);
  #include <colorspace_fragment>
}
`,t3=class{constructor(e,t,n){this.head=0,this.dmin=1/0,this.dmax=-1,this.wrapped=!1,this.time=0,this.col=new K,this.max=e,this.data=new Float32Array(e*T4),this.buf=new rg(this.data,T4,1),this.buf.setUsage(xa);let r=new gh;r.setAttribute(`position`,new ou([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]);let i=(e,t,n)=>r.setAttribute(e,new Su(this.buf,t,n));i(`aPos0`,3,0),i(`aVel`,3,3),i(`aT0`,1,6),i(`aLife`,1,7),i(`aColor`,3,8),i(`aSize`,1,11),i(`aSpin`,1,12),i(`aKind`,1,13),i(`aSeed`,1,14),i(`aDrag`,1,15),r.instanceCount=e,this.uniforms={uTime:{value:0},uHero:{value:new W},uAtlas:{value:t}};let a=new Ep({vertexShader:E4,fragmentShader:e3,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:n?2:1});this.mesh=new q(r,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?20:10}emit(e,t,n,r,i,a,o,s,c,l,u=0,d=0){let f=this.head;this.head=(this.head+1)%this.max,this.head===0&&(this.wrapped=!0);let p=f*T4,m=this.data;this.col.setHex(s),m[p]=e,m[p+1]=t,m[p+2]=n,m[p+3]=r,m[p+4]=i,m[p+5]=a,m[p+6]=this.time,m[p+7]=o,m[p+8]=this.col.r,m[p+9]=this.col.g,m[p+10]=this.col.b,m[p+11]=c,m[p+12]=u,m[p+13]=l,m[p+14]=Math.random(),m[p+15]=d,f<this.dmin&&(this.dmin=f),f>this.dmax&&(this.dmax=f)}clear(){for(let e=0;e<this.max;e++)this.data[e*T4+7]=0;this.buf.clearUpdateRanges(),this.buf.needsUpdate=!0,this.dmin=1/0,this.dmax=-1,this.wrapped=!1}update(e,t,n,r){this.time=e,this.uniforms.uTime.value=e,this.uniforms.uHero.value.set(t,n,r),this.dmax>=0&&(this.buf.clearUpdateRanges(),this.wrapped?this.buf.addUpdateRange(0,this.max*T4):this.buf.addUpdateRange(this.dmin*T4,(this.dmax-this.dmin+1)*T4),this.buf.needsUpdate=!0,this.dmin=1/0,this.dmax=-1,this.wrapped=!1)}},n3=new Proxy({},{get:()=>()=>void 0}),r3=[0xff4d6d,0xffd23f,4054167,5032432,8088831,0xff8c42,0xff6fd8,0xffffff],i3=[`#ffffff`,`#ffffff`,`#b8ff8a`,`#8ff3ff`,`#ffe17a`,`#ffb36b`,`#ff8fd0`,`#d6a8ff`];function a3(e,t){let n=e>>16&255,r=e>>8&255,i=e&255;return Math.round(n+(255-n)*t)<<16|Math.round(r+(255-r)*t)<<8|Math.round(i+(255-i)*t)}var o3=class{get au(){return this.silent?n3:P}constructor(e,t,n,r,i){this.pn=e,this.pa=t,this.ent=n,this.labels=r,this.hooks=i,this.quality=1,this.silent=!1,this.labelBudget=3,this.popBudget=30}beginFrame(){this.labelBudget=3,this.popBudget=30}n(e){return Math.max(1,Math.round(e*this.quality))}burst(e,t,n,r,i,a,o,s,c,l,u=3,d=3,f=6){for(let p=0;p<i;p++){let i=L.range(0,F),p=a*L.range(.5,1.1),m=typeof s==`number`?s:s[L.int(0,s.length-1)];e.emit(t,n,r,Math.sin(i)*p,L.range(.4,1)*u,Math.cos(i)*p,o*L.range(.75,1.15),m,c*L.range(.7,1.2),l,L.range(-f,f),d)}}confetti(e,t,n){this.burst(this.pn,e,.5,t,this.n(n),6,1.2,r3,.42,Z.confetti,6,2.4,9)}handle(e,t){let n=this.pn,r=this.pa;switch(e.type){case`pop`:{let t=e.size;if(this.popBudget-->0){let i=e.kind===`duck`||e.kind===`splitter`&&t>1.3||e.kind===`golden`;this.burst(n,e.x,.3,e.z,this.n(i?14:7),7*t,.85,e.color,.5*t,Z.shred,4,3,10),r.emit(e.x,.3,e.z,0,0,0,.26,0xffffff,2.9*t,Z.ring),r.emit(e.x,.3,e.z,0,0,0,.12,a3(e.color,.5),2.4*t,Z.flash),this.confetti(e.x,e.z,Math.min(2+e.value,i?14:7)),e.kind===`golden`&&this.burst(r,e.x,.6,e.z,this.n(14),5,.9,0xffe17a,.9,Z.star,3,2,2)}let i=e.kind===`duck`||e.kind===`pup`||e.kind===`splitter`&&t>1.3;this.au.pop(t,.92+e.combo*.06+L.range(0,.12),i),e.value>=4&&this.labelBudget-->0&&this.labels.add(`+`+e.value,e.x,e.z,i3[Math.min(e.combo,i3.length-1)],e.value>=40,.9);break}case`shell`:this.burst(n,e.x,.3,e.z,this.n(8),6,.7,0xf4f0ff,.5*e.size,Z.shred,3,3,10),r.emit(e.x,.3,e.z,0,0,0,.22,0xffffff,3.2*e.size,Z.ring),this.au.pop(e.size*.8,1.3,!1);break;case`hitBalloon`:r.emit(e.x,.4,e.z,L.range(-1,1),1,L.range(-1,1),.16,e.crit?0xff6b6b:0xfff3c4,e.crit?1.3:.7,Z.spark,3),e.crit&&this.labelBudget-->0&&this.labels.add(`CRIT!`,e.x,e.z,`#ff7b7b`,!1,.6),e.resisted&&this.au.tick();break;case`escape`:this.burst(r,e.x,.2,t.bounds.zBottom,this.n(6),3,.5,0xff5470,.7,Z.spark,2),this.au.tick();break;case`shoot`:e.kind===`missile`?this.au.dash():this.au.shoot();break;case`rail`:this.ent.addRail(e.x0,e.z0,e.x1,e.z1);for(let t=0;t<this.n(10);t++){let t=L.next();r.emit(e.x0+(e.x1-e.x0)*t,.3,e.z0+(e.z1-e.z0)*t,L.range(-2,2),L.range(0,2),L.range(-2,2),.3,0x9ff3ff,.8,Z.spark)}this.au.rail();break;case`heroHit`:e.shield?(this.burst(r,e.x,.6,e.z,this.n(14),6,.5,9431551,.7,Z.spark,2),r.emit(e.x,.6,e.z,0,0,0,.35,9431551,5,Z.ring),this.au.shieldPop(),this.hooks.shake(.35)):(this.burst(r,e.x,.6,e.z,this.n(16),7,.5,[0xff5470,0xffd23f],.8,Z.spark,3),r.emit(e.x,.6,e.z,0,0,0,.4,0xff5470,6,Z.ring),r.emit(e.x,.5,e.z,0,0,0,.3,0xfff1d6,4,Z.ring),this.au.hit(),this.hooks.shake(.7),this.hooks.hitStop(90),this.hooks.vibrate(70));break;case`dash`:{let i=t.hero;for(let t=0;t<this.n(8);t++)n.emit(e.x+L.range(-.4,.4),.4,e.z+L.range(-.4,.4),-i.dashDX*L.range(2,6),L.range(0,1),-i.dashDZ*L.range(2,6),.45,0xffffff,1.1,Z.puff,0,3);r.emit(e.x,.4,e.z,0,0,0,.25,0xbff4ff,3,Z.ring),this.au.dash();break}case`special`:r.emit(e.x,.5,e.z,0,0,0,.6,0xffd36b,14,Z.ring),r.emit(e.x,.5,e.z,0,0,0,.25,0xffffff,7,Z.flash),this.burst(r,e.x,.8,e.z,this.n(24),9,.9,0xffe17a,.9,Z.star,4,2,2),this.labels.add(`QUILL STORM!`,e.x,e.z-2,`#ffe17a`,!0,1.2),this.au.special(),this.hooks.shake(.5),this.hooks.vibrate(40);break;case`explosion`:{let t=e.r;r.emit(e.x,.4,e.z,0,0,0,.18,0xfff0b0,t*2.8,Z.flash),r.emit(e.x,.4,e.z,0,0,0,.32,0xffa347,t*2.6,Z.ring),this.burst(n,e.x,.4,e.z,this.n(Math.min(14,4+t*2)),t*2.5,.7,[0xfff3e0,0xffd8a8,0xe8e0f0],t*.9,Z.puff,2,3,1),this.burst(r,e.x,.4,e.z,this.n(10),t*4,.4,0xffd36b,.6,Z.spark,3),this.au.explosion(Math.min(2.5,t/2.5)),this.hooks.shake(Math.min(.6,t*.06));break}case`powerup`:r.emit(e.x,.6,e.z,0,0,0,.4,parseInt(x2[e.kind].slice(1),16),5,Z.ring),this.burst(r,e.x,.8,e.z,this.n(12),5,.8,parseInt(x2[e.kind].slice(1),16),.8,Z.star,3,2,2),this.labels.add(S2[e.kind],t.hero.x,t.hero.z-1.5,x2[e.kind],!0,1.3),this.au.powerup(),this.hooks.vibrate(30);break;case`golden`:this.labels.add(e.pin?`GOLDEN PIN!`:`GOLDEN!`,e.x,e.z,`#ffe17a`,!0,1.5),this.confetti(e.x,e.z,18),this.au.golden(),this.hooks.hitStop(70),this.hooks.vibrate(40);break;case`combo`:e.level>0&&this.au.star(Math.min(2,Math.floor(e.level/3)));break;case`rescue`:this.burst(r,e.x,0,e.z,this.n(12),4,.9,0xb8ff8a,.8,Z.star,3,2,2),this.au.powerup();break;case`cargoLost`:this.au.deny();break;case`bossLayer`:this.burst(n,e.x,.5,e.z,this.n(40),12*e.size+4,1,r3,.8*e.size+.3,Z.shred,6,2.5,8),r.emit(e.x,.5,e.z,0,0,0,.5,0xffffff,12*e.size+4,Z.ring),r.emit(e.x,.5,e.z,0,0,0,.2,0xffffff,8*e.size+3,Z.flash),this.confetti(e.x,e.z,24),this.au.bossLayer(),this.hooks.shake(.8),this.hooks.hitStop(140),this.hooks.vibrate(90);break;case`bossDefeated`:this.burst(n,e.x,.5,e.z,this.n(80),16,1.2,r3,.9,Z.shred,7,2.2,8),this.burst(r,e.x,.5,e.z,this.n(30),12,1,0xffe17a,1.2,Z.star,5,2,2),r.emit(e.x,.5,e.z,0,0,0,.7,0xffffff,20,Z.ring),r.emit(e.x,.5,e.z,0,0,0,.3,0xffffff,14,Z.flash),this.confetti(e.x,e.z,40),this.au.bossLayer(),this.au.explosion(2.5),this.hooks.shake(1),this.hooks.hitStop(220),this.hooks.vibrate(160);break;case`bossShout`:e.kind===`quack`?this.au.quack():this.au.warn(),this.hooks.shake(.3);break;case`enemyShoot`:this.burst(n,e.x,.3,e.z,this.n(3),2,.35,0xffc2e0,.7,Z.puff,1,3,0);break;case`freeze`:this.burst(r,e.x,.4,e.z,this.n(5),2,.6,0xdff8ff,.6,Z.star,2,2,2);break;case`shatter`:this.burst(n,e.x,.4,e.z,this.n(8),7,.5,[0xe8fbff,0xbff0ff],.4,Z.shred,3,3,12),this.au.tick();break;case`synergy`:this.labels.add(e.name,e.x,e.z,`#8ff3ff`,!0,1.4);break;case`label`:this.labels.add(e.text,e.x,e.z,e.color,e.text.length>6,1.1)}}ambient(e,t){let n=this.pn,r=this.pa,i=e.hero;if(this.ent.hero.root.visible&&t%2==0){let e=this.ent.hero.root.position;r.emit(e.x+L.range(-.3,.3),e.y-.6,e.z+.9,L.range(-.5,.5),-1,2.5,.3,0xffb347,.5,Z.spark,0,2),i.dashT>0&&n.emit(e.x,e.y,e.z,0,0,0,.3,0xdff8ff,1.4,Z.puff),i.specialT>0&&r.emit(e.x+L.range(-1,1),e.y,e.z+L.range(-1,1),0,2,0,.5,0xffe17a,.7,Z.star)}if(t%3==0){let t=0;for(let r of e.shots.items)if(r.alive&&r.kind===`missile`){if(t++>40)break;n.emit(r.x,.4,r.z,0,.3,0,.35,0xf2ece6,r.big?1.1:.6,Z.puff,0,1)}}if(t%2==0)for(let t of e.weapons.pods){if(!t.frost||!t.active||!this.ent.hero.root.visible)continue;let e=i.x+t.side*Te,n=i.z+.15,a=t.aim+L.range(-.35,.35),o=(t.range||t.frost.range)*L.range(1.1,1.6);r.emit(e,.3,n,Math.sin(a)*o,0,-Math.cos(a)*o,.55,0xc8f4ff,.9,Z.frost,0,1.5)}if(t%6==0)for(let t of e.balloons.items)t.alive&&t.kind===`golden`&&r.emit(t.x+L.range(-.8,.8),L.range(-.5,.8),t.z+L.range(-.8,.8),0,.5,0,.6,0xffe17a,.7,Z.star)}},s3=-.95,c3=1.3,l3=[0xff3d8b,0xa155ff,0xff7a1a,2279423];function u3(e){switch(e){case`nester`:case`lifter`:return v2.grumpy;case`zipper`:return v2.zippy;case`popper`:return v2.worried;case`golden`:return v2.golden;case`gift`:return v2.gift;case`dummy`:return v2.target;default:return v2.happy}}var d3=class{constructor(e,t,n,r=!1,i){this.cap=n,this.n=0,this.face=null,r&&(this.face=new ff(new Float32Array(n),1),this.face.setUsage(xa),e.setAttribute(`aFace`,this.face)),this.mesh=new bf(e,t,n),this.mesh.instanceMatrix.setUsage(xa),this.mesh.instanceColor=new ff(new Float32Array(n*3),3),this.mesh.instanceColor.setUsage(xa),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh)}begin(){this.n=0}add(e,t,n=0){return this.n>=this.cap?!1:(this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n,t),this.face&&this.face.setX(this.n,n),this.n++,!0)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.face&&(this.face.needsUpdate=!0)}},f3=class{constructor(){this.root=new hc,this.heroPos=new W,this.barns=[],this.rings=[],this.pickups=[],this.frostCones=[],this.rails=[],this.loadout={podL:null,podR:null,backpack:!1},this.m=new ms,this.q=new yo,this.q2=new yo,this.e=new ws(0,0,0,`YXZ`),this.p=new W,this.s=new W,this.v=new W,this.v2=new W,this.c=new K,this.c2=new K,this.zAxis=new W(0,0,1),this.white=new K(0xffffff),this.ice=new K(0xbff0ff),this.atlas=y2(),this.glow=E2();let e=T2();this.puTex=w2();let t=this.root,n=i4(this.atlas,{instanced:!0});this.balloons=new d3(t4(),n,460,!0,t),this.zippers=new d3(n4(),n,120,!0,t),this.shells=new d3(t4(1,20,12),i4(null,{instanced:!0,transparent:!0,opacity:.38,face:!1,rim:.9}),220,!1,t),this.shells.mesh.renderOrder=5;let r=new tm({vertexColors:!0,shininess:60,specular:5592405});this.ducks=new d3(a4(),r,80,!1,t),this.pups=new d3(s4(),r,50,!1,t),this.boxes=new d3(d4(),new rm({vertexColors:!0}),24,!1,t),this.strings=new d3(r4(),new rm({color:0xffffff}),700,!1,t);let i=new Cd({vertexColors:!0});this.quills=new d3(f4(),i,1100,!1,t),this.missiles=new d3(p4(),new rm({vertexColors:!0,emissive:3346688}),160,!1,t),this.gumballs=new d3(new hp(1,14,10),new tm({color:0xffffff,shininess:110,specular:0xffffff,emissive:2228241}),340,!1,t),this.sheep=new d3(c4(),r,40,!1,t),this.chutes=new d3(u4(),new rm({vertexColors:!0,side:2}),40,!1,t);let a=l4();for(let e=0;e<2;e++){let e=new q(a,r);e.visible=!1,t.add(e),this.barns.push(e)}let o=new gp(1,.13,6,56);for(let e=0;e<8;e++){let e=new q(o,new Cd({color:0xff4d8b,transparent:!0,opacity:.9,depthWrite:!1}));e.rotation.x=Math.PI/2,e.visible=!1,t.add(e),this.rings.push(e)}let s=new hp(.85,18,12),c=new mp(.95,1.12,32);for(let e=0;e<10;e++){let e=new hc,n=new q(s,new tm({color:0xffffff,transparent:!0,opacity:.3,shininess:120,specular:0xffffff,depthWrite:!1})),r=new gd(new nd({map:this.puTex.frenzy,depthWrite:!1}));r.scale.set(1.25,1.25,1);let i=new q(c,new Cd({color:0xffffff,transparent:!0,opacity:.7,side:2,depthWrite:!1}));e.add(n,r,i),e.visible=!1,t.add(e),this.pickups.push({g:e,icon:r,ring:i})}this.dukeMat=new tm({vertexColors:!0,shininess:70,specular:6710886,emissive:0}),this.duke=new hc;let l=new q(a4(),this.dukeMat),u=new tm({vertexColors:!0,shininess:100,specular:0xffffff,emissive:3351040}),d=new q(o4(),u);d.position.set(0,1.35,.4),d.scale.setScalar(.8);let f=new q(new gp(.17,.035,6,20),new tm({color:0xffd23f,shininess:100}));f.position.set(.26,.95,.99),this.duke.add(l,d,f),this.duke.visible=!1,t.add(this.duke),this.bobbinaMat=i4(this.atlas,{instanced:!1,rim:.7}),this.bobbinaMat.userData.uniforms.uFace.value=v2.boss,this.bobbina=new hc,this.bobbinaBody=new q(t4(1,36,22),this.bobbinaMat);let p=new q(o4(),u);p.position.set(0,1,-.2),p.rotation.x=-.3,p.scale.setScalar(.6);let m=new q(new _p(.12,.06,32,6,2,3),new tm({color:0xff6fd8,shininess:80}));m.position.set(0,-1.15,0),m.scale.set(1.6,.8,.8),this.bobbina.add(this.bobbinaBody,p,m),this.bobbina.visible=!1,t.add(this.bobbina),this.telegraph=new q(new mp(.75,1,48),new Cd({color:0xff3355,transparent:!0,opacity:.8,depthWrite:!1,side:2})),this.telegraph.rotation.x=-Math.PI/2,this.telegraph.visible=!1,t.add(this.telegraph);for(let e=0;e<2;e++){let e=new q(new sp(1,20,Math.PI/2-.42,.84),new Cd({map:this.glow,color:0x9fe8ff,transparent:!0,opacity:.45,blending:2,depthWrite:!1,side:2}));e.rotation.order=`YXZ`,e.visible=!1,t.add(e),this.frostCones.push(e)}for(let e=0;e<4;e++){let e=new q(new pp(1,1),new Cd({map:this.glow,color:0x9ff3ff,transparent:!0,blending:2,depthWrite:!1,side:2}));e.rotation.order=`YXZ`,e.visible=!1,t.add(e),this.rails.push({mesh:e,t:0})}this.reticle=new q(new mp(.85,1,4,1),new Cd({color:0xffffff,transparent:!0,opacity:.55,depthWrite:!1,side:2})),this.reticle.rotation.x=-Math.PI/2,this.reticle.visible=!1,t.add(this.reticle),this.hero=m4(e,this.glow),t.add(this.hero.root)}setLoadout(e){this.loadout=e;let t=(e,t)=>{e.visible=!!t;for(let n of e.children)n.visible=!!t&&n.name.startsWith(t)};t(this.hero.pods.left,e.podL),t(this.hero.pods.right,e.podR),this.hero.backpack.visible=e.backpack}addRail(e,t,n,r){let i=this.rails.find(e=>e.t<=0)??this.rails[0];i.t=.28;let a=i.mesh,o=Math.hypot(n-e,r-t);a.position.set((e+n)/2,.3,(t+r)/2),a.rotation.set(-Math.PI/2,0,0),a.rotation.y=Math.atan2(n-e,r-t),a.scale.set(.9,o,1),a.visible=!0}sync(e,t,n,r,i){this.syncHero(e,t,n,r,i),this.syncBalloons(e,t,n),this.syncShots(e,t),this.syncEnemy(e,t,n),this.syncPickups(e,t,n),this.syncBoss(e,t,n),this.syncWeaponsFx(e,t,n,r)}lp(e,t,n){return e+(t-e)*n}syncHero(e,t,n,r,i){let a=e.hero,o=this.hero,s=this.lp(a.px,a.x,t),c=this.lp(a.pz,a.z,t),l=Math.sin(n*3.2)*.12;o.root.visible=i,o.root.position.set(s,.35+l,c),o.root.scale.setScalar(c3),this.heroPos.set(s,.6+l,c);let u=I(a.vz*-.02,-.35,.35);o.body.rotation.set(-.25+u,-a.aim*.45,a.tilt+Math.sin(n*2.1)*.04,`YXZ`),o.blaster.rotation.y=-a.aim,o.blaster.position.set(Math.sin(a.aim)*.55,-.1,-Math.cos(a.aim)*.55);let d=Math.max(0,1-e.weapons.quillFireT*12);o.blaster.position.x-=Math.sin(a.aim)*d*.12,o.blaster.position.z+=Math.cos(a.aim)*d*.12;let f=a.dashT>0?2.2:1+I(-a.vz*.05,0,.6);for(let e=0;e<o.flames.length;e++){let t=o.flames[e],r=.75+Math.sin(n*40+e*2)*.15+Math.random()*.15;t.scale.set(1,r*f,1)}let p=a.iframes>0&&a.hurtT<1.4&&a.specialT<=0&&Math.floor(n*16)%2==0;if(o.body.visible=!p,o.bubble.visible=a.bubble,a.bubble){let e=1+Math.sin(n*4)*.04;o.bubble.scale.setScalar(e)}let m=e.weapons.pods;for(let e of m){let t=e.side<0?o.pods.left:o.pods.right;t.rotation.y=-e.aim;let r=e.fam===`needle`?Math.max(0,1-e.fireT*14)*.12:0;t.position.z=.15+r,t.position.y=Math.sin(n*3+e.side)*.08}let h=o.backpack;h.visible&&(h.position.y=Math.max(0,1-e.weapons.missileFireT*4)*.15)}balloonColor(e,t){return t.setHex(e.color),e.frozen>0?t.lerp(this.ice,.65):e.chill>0&&t.lerp(this.ice,e.chill*.5),e.flash>0&&t.lerp(this.white,.6),e.rise>0&&t.multiplyScalar(.75+.25*(1-e.rise/e.riseDur)),t}syncBalloons(e,t,n){this.balloons.begin(),this.zippers.begin(),this.shells.begin(),this.ducks.begin(),this.pups.begin(),this.boxes.begin(),this.strings.begin(),this.sheep.begin(),this.chutes.begin();let r=new Map;for(let i of e.balloons.items){if(!i.alive)continue;R[i.kind];let a=this.lp(i.px,i.x,t),o=this.lp(i.pz,i.z,t),s=i.x-i.px,c=i.rise>0?i.rise/i.riseDur:0,l=Math.sin(n*2+i.id*1.7)*.15,u=i.y+l,d=i.scale*(1-c*.35),f=i.wob>.01?Math.sin(i.age*38)*i.wob*.12:0,p=Math.sin(n*1.3+i.id*.7)*.1-I(s*3,-.4,.4);if(this.balloonColor(i,this.c),i.kind===`duck`||i.kind===`duckling`){let e=I(s*4,-.5,.5);this.e.set(-.55,e,p*.6),this.q.setFromEuler(this.e),this.p.set(a,u,o);let t=i.kind===`duck`?1.25:.62;this.s.set(t*(1+f),t*(1-f),t*(1+f)),this.m.compose(this.p,this.q,this.s),this.c.setHex(0xffffff),i.flash>0&&this.c.setRGB(1.6,1.6,1.6),i.frozen>0&&this.c.copy(this.ice),this.ducks.add(this.m,this.c);continue}if(i.kind===`pup`){this.e.set(-.45,i.state===1?i.heading:0,p*.5),this.q.setFromEuler(this.e),this.p.set(a,u+Math.abs(Math.sin(n*9+i.id))*.25,o);let e=.95;this.s.set(e*(1+f),e*(1-f),e),this.m.compose(this.p,this.q,this.s),this.pups.add(this.m,this.c);continue}let m=i.kind===`zipper`;if(this.e.set(s3,0,p+(m?I(-Math.sin(i.heading)*.6,-.6,.6):0)),this.q.setFromEuler(this.e),this.p.set(a,u,o),m&&(d*=.78),this.s.set(d*(1+f),d*(1-f),d*(1+f)),this.m.compose(this.p,this.q,this.s),m?this.zippers.add(this.m,this.c,u3(i.kind)):this.balloons.add(this.m,this.c,u3(i.kind)),i.shell>0||i.frozen>0){let e=d*1.32;this.s.set(e,e,e),this.m.compose(this.p,this.q,this.s),i.frozen>0?this.c2.setHex(0xd8f6ff):(this.c2.setHex(i.color).lerp(this.white,.35),i.flash>0&&this.c2.lerp(this.white,.6)),this.shells.add(this.m,this.c2)}if(this.v.set(0,(m?-1.7:-1.22)*d,0).applyQuaternion(this.q).add(this.p),i.kind===`lifter`){let t=e.groups.get(i.group);t?(this.v2.set(t.x,t.cargo.y-1.1+(t.kind===`barn`?.6:0),t.z+.2),r.set(i.group,(r.get(i.group)??0)+1)):this.v2.set(this.v.x,this.v.y-1.2,this.v.z+1)}else{let e=Math.sin(n*2.4+i.id)*.15;this.v2.set(this.v.x+e-s*2,this.v.y-.7*d,this.v.z+1.15*d)}this.stringTo(this.v,this.v2),i.kind===`gift`&&(this.e.set(-.4,n*.8+i.id,0),this.q2.setFromEuler(this.e),this.s.set(1,1,1),this.m.compose(this.v2,this.q2,this.s),this.c2.setHex(0xffffff),this.boxes.add(this.m,this.c2))}let i=0;for(let e of this.barns)e.visible=!1;for(let r of e.cargo.items){if(!r.alive)continue;let e=this.lp(r.px,r.x,t),a=this.lp(r.pz,r.z,t),o=Math.sin(n*2.2+r.id)*.15;if(this.p.set(e,r.y-1.9,a+.4),r.kind===`barn`){let e=this.barns[i++];e&&(e.visible=!0,e.position.copy(this.p),e.position.y-=.6,e.rotation.set(-.45,0,o*.5),e.scale.setScalar(1.15))}else this.e.set(-.5,Math.sin(n*.7+r.id)*.4,o),this.q.setFromEuler(this.e),this.s.set(1,1,1),this.m.compose(this.p,this.q,this.s),this.c.setHex(0xffffff),this.sheep.add(this.m,this.c);if(r.falling>0){this.e.set(-.35,0,o*.5),this.q.setFromEuler(this.e),this.v.set(this.p.x,this.p.y+(r.kind===`barn`?2.6:1.7),this.p.z-.3);let e=Math.min(1,r.falling*3),t=(r.kind===`barn`?2:1.1)*e;this.s.set(t,t,t),this.m.compose(this.v,this.q,this.s),this.c.setHex(0xffffff),this.chutes.add(this.m,this.c)}}this.balloons.end(),this.zippers.end(),this.shells.end(),this.ducks.end(),this.pups.end(),this.boxes.end(),this.strings.end(),this.sheep.end(),this.chutes.end()}stringTo(e,t){this.v2.copy(t);let n=this.p.copy(t).sub(e),r=n.length();r<.01||(n.divideScalar(r),this.q2.setFromUnitVectors(this.zAxis,n),this.s.set(1,1,r),this.m.compose(e,this.q2,this.s),this.c2.setHex(0xf4f0f8),this.strings.add(this.m,this.c2))}syncShots(e,t){this.quills.begin(),this.missiles.begin();for(let n of e.shots.items){if(!n.alive)continue;let e=this.lp(n.px,n.x,t),r=this.lp(n.pz,n.z,t),i=-Math.atan2(n.vx,-n.vz);if(n.kind===`missile`){this.e.set(0,i,0),this.q.setFromEuler(this.e),this.p.set(e,.4,r);let t=n.big?2:n.r<.24?.75:1;this.s.set(t,t,t),this.m.compose(this.p,this.q,this.s),this.c.setHex(0xffffff),this.missiles.add(this.m,this.c);continue}let a=1;switch(n.kind){case`quill`:this.c.setHex(0xffffff),a=n.big?2.3:1;break;case`storm`:this.c.setHex(0xffd36b),a=1.2;break;case`mini`:this.c.setHex(0xffe9b8),a=.7;break;case`needle`:this.c.setHex(8381439),a=.8;break;case`shard`:this.c.setHex(0xbff4ff),a=.65}n.life<.09&&(a*=.3+n.life/.09*.7),this.e.set(0,i,0),this.q.setFromEuler(this.e),this.p.set(e,.3,r),this.s.set(a,a,n.kind===`needle`?a*1.4:a),this.m.compose(this.p,this.q,this.s),this.quills.add(this.m,this.c)}this.quills.end(),this.missiles.end()}syncEnemy(e,t,n){this.gumballs.begin();let r=0,i=0;for(let a of e.eshots.items){if(!a.alive)continue;let e=this.lp(a.px,a.x,t),o=this.lp(a.pz,a.z,t);if(a.kind===`ring`){let t=this.rings[r++];if(!t)continue;t.visible=!0,t.position.set(e,.2,o),t.scale.set(a.r,a.r,1+Math.sin(n*20)*.1),t.material.opacity=I(a.life*1.6,0,.9);continue}let s=1+Math.sin(n*14+i)*.08,c=(a.r+.08)*s;this.p.set(e,.3,o),this.q.identity(),this.s.set(c,c,c),this.m.compose(this.p,this.q,this.s),this.c.setHex(l3[i%l3.length]),this.gumballs.add(this.m,this.c),i++}for(let e=r;e<this.rings.length;e++)this.rings[e].visible=!1;this.gumballs.end()}syncPickups(e,t,n){let r=0;for(let i of e.pickups.items){if(!i.alive)continue;let e=this.pickups[r++];if(!e)break;e.g.visible=!0;let a=this.lp(i.px,i.x,t),o=this.lp(i.pz,i.z,t),s=Math.min(1,i.age*4);e.g.position.set(a,.8+Math.sin(n*3+r)*.2,o),e.g.scale.setScalar(s*(1+Math.sin(n*6)*.05));let c=e.icon.material;c.map!==this.puTex[i.kind]&&(c.map=this.puTex[i.kind],c.needsUpdate=!0),e.ring.rotation.set(-Math.PI/2+.3,0,n*2),e.g.visible=i.age<11||Math.floor(n*10)%2==0}for(;r<this.pickups.length;r++)this.pickups[r].g.visible=!1}syncBoss(e,t,n){let r=e.boss;if(this.duke.visible=!1,this.bobbina.visible=!1,this.telegraph.visible=!1,!r)return;let i=this.lp(r.px,r.x,t)+(r.shake>0?(Math.random()-.5)*.3*r.shake:0),a=this.lp(r.pz,r.z,t),o=r.defeated?1+Math.min(.35,r.deathT*.25):1,s=+(r.flash>0||r.invuln>0&&Math.floor(n*12)%2==0);if(r.kind===`duke`){let e=this.duke;e.visible=!0,e.position.set(i,r.y+Math.sin(n*2)*.25,a),e.rotation.set(-.5,0,r.tilt+Math.sin(n*1.7)*.06,`YXZ`),e.scale.setScalar(2.3*o),this.dukeMat.emissive.setRGB(s*.5+r.telegraph*.4,s*.5,s*.5)}else{let e=this.bobbina;e.visible=!0;let t=r;e.position.set(i,r.y+Math.sin(n*1.6)*.3,a),e.rotation.set(s3*.85,0,r.tilt+Math.sin(n*1.2)*.05,`YXZ`),e.scale.setScalar(r.r*1.08*o),this.bobbinaMat.color.setHex(t.color),this.bobbinaMat.emissive.setRGB(s*.45+r.telegraph*.3,s*.45,s*.45)}if(r.telegraph>0&&!r.defeated){let e=this.telegraph;e.visible=!0,e.position.set(r.tx,.15,r.tz);let t=(r.kind===`duke`?3:r.r+1)*(1.2-r.telegraph*.2);e.scale.set(t,t,t),e.material.opacity=.4+Math.abs(Math.sin(n*14))*.5}}syncWeaponsFx(e,t,n,r){let i=e.weapons.pods,a=0;for(let r of i){if(!r.frost||!r.active||!this.hero.root.visible)continue;let i=this.frostCones[a++];if(!i)break;let o=e.hero;i.visible=!0;let s=this.lp(o.px,o.x,t),c=this.lp(o.pz,o.z,t);i.position.set(s+r.side*Te,.25,c+.15),i.rotation.set(-Math.PI/2,-r.aim,0);let l=r.range||r.frost.range;i.scale.set(l,l,l),i.material.opacity=.3+Math.sin(n*9)*.06}for(;a<this.frostCones.length;a++)this.frostCones[a].visible=!1;for(let e of this.rails)e.t>0&&(e.t-=r,e.mesh.visible=e.t>0,e.mesh.material.opacity=I(e.t/.28,0,1),e.mesh.scale.x=.4+e.t/.28*.8);let o=e.aimTarget,s=e.boss;if(e.heroActive&&this.hero.root.visible&&e.control.aimMode===`auto`&&(o&&o.alive||e.aimBoss&&s)){let r=this.reticle,i,a,c;r.visible=!0,e.aimBoss&&s?(i=this.lp(s.px,s.x,t),a=this.lp(s.pz,s.z,t),c=s.r*1.15):(i=this.lp(o.px,o.x,t),a=this.lp(o.pz,o.z,t),c=o.r*1.35),r.position.set(i,-.3,a),r.rotation.set(-Math.PI/2,0,n*2);let l=1+Math.sin(n*8)*.06;r.scale.set(c*l,c*l,1)}else this.reticle.visible=!1}},p3=class{constructor(e,t,n=28){this.root=e,this.project=t,this.pool=[],this.tmp={x:0,y:0,ok:!1};for(let t=0;t<n;t++){let t=document.createElement(`div`);t.className=`flabel`,t.style.display=`none`,e.appendChild(t),this.pool.push({el:t,x:0,y:0,z:0,t:0,life:1,active:!1,big:!1})}}add(e,t,n,r=`#ffffff`,i=!1,a=1){let o=this.pool.find(e=>!e.active);o||(o=this.pool.reduce((e,t)=>e.t>t.t?e:t)),o.active=!0,o.x=t,o.y=1.2,o.z=n,o.t=0,o.life=a,o.big=i,o.el.textContent=e,o.el.style.color=r,o.el.classList.toggle(`big`,i),o.el.style.display=`block`}clear(){for(let e of this.pool)e.active=!1,e.el.style.display=`none`}update(e){for(let t of this.pool){if(!t.active)continue;if(t.t+=e,t.t>=t.life){t.active=!1,t.el.style.display=`none`;continue}if(this.project(t.x,t.y+t.t*2.2,t.z,this.tmp),!this.tmp.ok){t.el.style.display=`none`;continue}let n=t.t/t.life,r=n<.15?.6+n/.15*.6:1.2-Math.min(.2,(n-.15)*.5),i=n>.7?1-(n-.7)/.3:1;t.el.style.display=`block`,t.el.style.opacity=i.toFixed(2),t.el.style.transform=`translate(${this.tmp.x.toFixed(1)}px, ${this.tmp.y.toFixed(1)}px) translate(-50%, -50%) scale(${r.toFixed(2)})`}}},m3=62*oe,h3=8.8,g3=13,_3=class{constructor(e,t,n){this.scene=new wc,this.rig=new hc,this.play=new hc,this.camera=new fh(42,1,1,420),this.rigZ=0,this.flySpeed=8,this.cssW=1,this.cssH=1,this.onResize=null,this.topInsetFn=null,this.H=30,this.zc=16,this.half=.35,this.trauma=0,this.shakeScale=1,this.shakeT=0,this.setting=`auto`,this.level=2,this.fps=60,this.ema=16.7,this.slowT=0,this.fogNear=70,this.fogFar=230,this.tmpV=new W,this.ray=new ag,this.ndc=new U,this.lost=!1,this.sp={x:0,y:0,ok:!1},this.pp={x:0,z:0},this.canvas=e,this.touch=n;let r=window.devicePixelRatio||1;this.gl=new f2({canvas:e,antialias:r<2.5,alpha:!1,powerPreference:`high-performance`,stencil:!1}),this.gl.setClearColor(9425143,1),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1}),this.scene.add(this.rig),this.rig.add(this.camera,this.play),this.env=new C4(this.scene),this.ent=new f3,this.play.add(this.ent.root);let i=b2();this.pn=new t3(6e3,i,!1),this.pa=new t3(3e3,i,!0),this.play.add(this.pn.mesh,this.pa.mesh),this.labels=new p3(t,(e,t,n,r)=>this.project(e,t,n,r)),this.bounds={halfW:8,zTop:-21,zBottom:5,zMid:-8,halfD:13,visHalfWTop:12,visHalfWBottom:8};let a=navigator.hardwareConcurrency||4,o=navigator.deviceMemory??4;this.level=a<4||o<3?1:2,this.resize();let s=()=>this.resize();window.addEventListener(`resize`,s),window.visualViewport?.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,()=>setTimeout(s,120))}setQuality(e){this.setting=e,e===`low`?this.level=0:e===`medium`?this.level=1:e===`high`&&(this.level=2),this.applyPixelRatio()}applyPixelRatio(){let e=window.devicePixelRatio||1,t=this.level===2?2:this.level===1?1.5:1;this.gl.setPixelRatio(Math.min(e,t)),this.gl.setSize(this.cssW,this.cssH,!1)}fxQuality(){return this.level===2?1:this.level===1?.7:.45}resize(){let e=Math.max(1,Math.round(window.innerWidth)),t=Math.max(1,Math.round(window.innerHeight));this.cssW=e,this.cssH=t,this.applyPixelRatio(),this.fit(),this.onResize?.()}refit(){this.fit(),this.onResize?.()}fit(){let e=this.cssW/this.cssH,t=e<1,n=t?42:36,r=n/2*oe,i=m3,a=1/Math.tan(i-r)-1/Math.tan(i+r),o=Math.cos(r)/Math.sin(i+r)*Math.tan(r)*e,s=Math.max((t?34:30)/a,h3/o),c=s/Math.tan(i);this.H=s,this.zc=c,this.half=r,this.camera.fov=n,this.camera.aspect=e,this.camera.near=Math.max(1,s*.4),this.camera.far=s*2.2+260,this.camera.position.set(0,s,c),this.camera.rotation.set(-i,0,0),this.camera.updateProjectionMatrix();let l=e=>c-s/Math.tan(i-Math.atan(e*Math.tan(r))),u=t=>{let n=Math.atan(t*Math.tan(r));return s*Math.cos(n)/Math.sin(i-n)*Math.tan(r)*e},d=1-2*Math.min(this.cssH*.2,Math.max(0,this.topInsetFn?.()??0))/this.cssH,f=l(d),p=l(-1),m=Math.min(o*s-.6,g3);this.bounds={halfW:m,zTop:f,zBottom:p,zMid:(f+p)/2,halfD:(p-f)/2,visHalfWTop:u(d),visHalfWBottom:o*s,heroZMin:l(.15),heroZMax:l(this.touch?-.72:-.85),heroZStart:l(-.5)},this.applyFog()}applyFog(){let e=this.scene.fog;e&&(e.near=Math.max(this.fogNear,this.H*1.7),e.far=Math.max(this.fogFar,e.near+150))}setTheme(e){this.env.setTheme(e,this.rigZ);let t=this.scene.fog;this.fogNear=t.near,this.fogFar=t.far,this.applyFog()}project(e,t,n,r){let i=this.tmpV.set(e,t,n);return i.applyMatrix4(this.play.matrixWorld).project(this.camera),r.ok=i.z<1&&i.z>-1,r.x=(i.x*.5+.5)*this.cssW,r.y=(-i.y*.5+.5)*this.cssH,r}screenToPlane(e,t,n){this.ndc.set(e/this.cssW*2-1,-(t/this.cssH)*2+1),this.ray.setFromCamera(this.ndc,this.camera);let r=this.ray.ray.origin,i=this.ray.ray.direction;if(i.y>-1e-4)return!1;let a=-(r.y-this.rig.position.y)/i.y;return n.x=r.x+i.x*a-this.rig.position.x,n.z=r.z+i.z*a-this.rig.position.z,!0}dragToWorld(e,t,n,r,i){if(this.project(n,0,r,this.sp),!this.sp.ok||!this.screenToPlane(this.sp.x+e,this.sp.y+t,this.pp)){let n=this.bounds.visHalfWBottom*2/this.cssW;i.x=e*n,i.z=t*n}else i.x=this.pp.x-n,i.z=this.pp.z-r}addShake(e){this.trauma=Math.min(1,this.trauma+e*.55)}update(e,t,n){n&&(this.rigZ-=this.flySpeed*e),this.rig.position.z=this.rigZ,this.env.update(e,this.rigZ,t),this.trauma=Math.max(0,this.trauma-e*1.7),this.shakeT+=e;let r=this.trauma*this.trauma*this.shakeScale,i=this.shakeT*31,a=r*.9*(Math.sin(i*1.13)+Math.sin(i*2.37)*.5),o=r*.7*(Math.sin(i*1.71+1.3)+Math.sin(i*2.91)*.5);this.camera.position.set(a,this.H+o,this.zc),this.camera.rotation.set(-m3,0,r*.025*Math.sin(i*.93)),this.rig.updateMatrixWorld(!0)}render(e){this.lost||(this.trackPerformance(e),this.gl.render(this.scene,this.camera))}trackPerformance(e){e<=0||e>250||(this.ema+=(e-this.ema)*.05,this.fps=1e3/this.ema,this.setting===`auto`&&this.level!==0&&(this.ema>24?(this.slowT+=e/1e3,this.slowT>2.5&&(--this.level,this.slowT=0,this.ema=16.7,this.applyPixelRatio())):this.slowT=Math.max(0,this.slowT-e/2e3)))}get cameraHeight(){return this.H}clampToField(e){return I(e,-this.bounds.halfW,this.bounds.halfW)}},v3=class{constructor(){this.x=0,this.z=0,this.px=0,this.pz=0,this.y=0,this.r=2.5,this.scale=1,this.hp=100,this.maxHp=100,this.layer=0,this.layers=1,this.totalHp=100,this.lostHp=0,this.invuln=0,this.flash=0,this.t=0,this.state=0,this.stateT=0,this.entering=!0,this.defeated=!1,this.gone=!1,this.deathT=0,this.telegraph=0,this.contact=!0,this.resist={},this.color=0xffffff,this.tilt=0,this.shake=0,this.reward=200,this.enterT=0,this.homeZ=0,this.tx=0,this.tz=0}hittable(){return!this.entering&&!this.defeated&&this.invuln<=0}hpFrac(){return I(1-this.lostHp/this.totalHp,0,1)}damage(e,t,n,r,i=!1){if(!this.hittable())return;let a=this.resist[n],o=Math.min(t*(a!==void 0&&!r?a:1),Math.max(0,this.hp));this.hp-=o,this.lostHp+=o,i||(this.flash=.07),this.hp<=1e-4&&this.layerDown(e)}rehome(e){this.homeZ=e.zTop+(e.zBottom-e.zTop)*.3}start(e){let t=e.bounds;this.rehome(t),this.x=this.px=0,this.z=this.pz=t.zTop-7,this.entering=!0,this.enterT=0}update(e,t){if(this.px=this.x,this.pz=this.z,this.t+=t,this.flash>0&&(this.flash-=t),this.invuln>0&&(this.invuln-=t),this.shake=Math.max(0,this.shake-t*2),this.defeated){if(this.deathT+=t,this.shake=1,this.y=Math.sin(this.deathT*40)*.1,this.deathT>1.5&&!this.gone){this.gone=!0,e.emit({type:`bossDefeated`,x:this.x,z:this.z}),e.confetti+=this.reward,e.stats.confetti+=this.reward,e.label(`+`+this.reward,this.x,this.z,`#ffe17a`);for(let t of e.balloons.items)t.alive&&!t.flee&&t.kind!==`lifter`&&e.pop(t);for(let t of e.eshots.items)t.alive=!1}}else if(this.entering){this.enterT+=t;let n=I(this.enterT/2.6,0,1),r=1-(1-n)*(1-n);this.z=se(e.bounds.zTop-7,this.homeZ,r),this.x=Math.sin(this.enterT*1.3)*1.2*(1-n),n>=1&&(this.entering=!1,e.stats.bossStart=e.stats.time,e.emit({type:`bossShout`,x:this.x,z:this.z,kind:this.kind===`duke`?`quack`:`roar`}))}else this.fight(e,t)}die(e){this.defeated=!0,this.deathT=0,this.telegraph=0,e.stats.bossTime=e.stats.time-Math.max(0,e.stats.bossStart);for(let t of e.eshots.items)t.alive=!1}dropHelp(e){let t=e.hero,n=t.hearts<t.maxHearts?`heart`:t.bubble?`frenzy`:`bubble`;e.spawnPickup(n,this.x,this.z+this.r*.6)}aimAtHero(e,t,n){let r=e.hero;return Math.atan2(r.x-t,r.z-n)}fan(e,t,n,r,i,a,o,s=.38){for(let c=0;c<i;c++){let l=r+(c-(i-1)/2)*a;e.spawnEnemyShot(`gumball`,t,n,Math.sin(l)*o,Math.cos(l)*o,s,7)}e.emit({type:`enemyShoot`,x:t,z:n})}},y3=class extends v3{constructor(){super(),this.kind=`duke`,this.name=`Duke Quackers`,this.shootT=1.5,this.cycle=0,this.diveX=0,this.diveZ=0,this.drops=0,this.hp=this.maxHp=this.totalHp=270,this.r=2.5,this.scale=1,this.color=0xffd93b,this.resist={sharp:.85},this.reward=250}layerDown(e){this.hp=0,this.die(e)}fight(e,t){let n=e.bounds,r=this.hp/this.maxHp,i=r<.5,a=r<.28;switch((this.drops===0&&r<.62||this.drops===1&&r<.27)&&(this.drops++,this.dropHelp(e)),this.stateT-=t,this.state){case 0:{let r=Math.sin(this.t*(i?.8:.6))*n.halfW*.62;if(this.x=ce(this.x,r,2.5,t),this.z=ce(this.z,this.homeZ+Math.sin(this.t*1.4)*.6,3,t),this.tilt=ce(this.tilt,(r-this.x)*-.12,4,t),this.shootT-=t,this.shootT<=0){this.shootT=a?1.3:i?1.6:2;let t=this.aimAtHero(e,this.x,this.z+1.2);this.fan(e,this.x,this.z+1.4,t,a?5:3,.34,a?7:6)}this.stateT<=0&&(this.cycle++,i&&this.cycle%2==0?(this.state=2,this.stateT=.95,this.diveX=I(e.hero.x,-n.halfW+2,n.halfW-2),this.diveZ=I(e.hero.z-1,this.homeZ+4,n.zBottom-3),this.tx=this.diveX,this.tz=this.diveZ,e.emit({type:`bossShout`,x:this.x,z:this.z,kind:`quack`})):(this.state=1,this.stateT=1.4,e.emit({type:`bossShout`,x:this.x,z:this.z,kind:`quack`})));break}case 1:if(this.x=ce(this.x,0,1.5,t),this.stateT<=.7&&this.stateT+t>.7){let t=a?7:5;for(let n=0;n<t;n++){let r=I(e.toNX(this.x)+(n-(t-1)/2)*.28,-.9,.9);e.spawnBalloon(`duckling`,r,e.toNZ(this.z+1),{move:`free`,nvx:(n-(t-1)/2)*.16,nvz:.1,a:a?.42:.34,counts:!1})}}this.stateT<=0&&(this.state=0,this.stateT=a?4:5.5);break;case 2:this.telegraph=1-this.stateT/.95,this.shake=.6,this.x=ce(this.x,this.diveX,3,t),this.stateT<=0&&(this.state=3,this.stateT=.5,this.telegraph=0);break;case 3:{let n=1-this.stateT/.5;this.x=ce(this.x,this.diveX,8,t),this.z=se(this.z,this.diveZ,Math.min(1,n*n+.05)),this.stateT<=0&&(e.spawnEnemyShot(`ring`,this.x,this.z,0,0,1.2,.85,7.5),e.emit({type:`explosion`,x:this.x,z:this.z,r:3}),this.state=4,this.stateT=1.3);break}case 4:this.z=ce(this.z,this.homeZ,2.4,t),this.stateT<=0&&(this.state=0,this.stateT=a?3.5:4.5)}}},b3=[{hp:200,r:3,scale:1,color:0xff4d6d},{hp:165,r:2.45,scale:.82,color:8088831},{hp:140,r:1.95,scale:.66,color:4178431},{hp:65,r:1.05,scale:.38,color:0xffd23f}],x3=[`Bobber Storm`,`Bounce House`,`Gumball Swirl`,`The Tiny Core`],S3=class extends v3{constructor(){super(),this.kind=`bobbina`,this.name=`Big Bobbina`,this.shootT=2,this.spawnT=1,this.vx=4,this.vz=2.5,this.spiral=0,this.slamX=0,this.slamZ=0,this.fromX=0,this.fromZ=0,this.zipT=0,this.layers=b3.length,this.totalHp=b3.reduce((e,t)=>e+t.hp,0),this.setLayer(0),this.reward=400}layerName(){return x3[this.layer]??``}setLayer(e){let t=b3[e];this.layer=e,this.hp=this.maxHp=t.hp,this.r=t.r,this.scale=t.scale,this.color=t.color,this.state=0,this.stateT=2,this.shootT=1.5,this.spawnT=1}layerDown(e){if(this.layer>=this.layers-1)this.hp=0,this.die(e);else{e.emit({type:`bossLayer`,x:this.x,z:this.z,size:this.scale}),this.dropHelp(e),e.confetti+=40,e.stats.confetti+=40,e.label(`+40`,this.x,this.z,`#ffe17a`);for(let t of e.eshots.items)t.alive=!1;this.setLayer(this.layer+1),this.invuln=1.6,this.telegraph=0,e.emit({type:`banner`,text:x3[this.layer],sub:`Layer `+(this.layer+1)+` of `+this.layers,style:`boss`}),e.emit({type:`bossShout`,x:this.x,z:this.z,kind:`roar`})}}fight(e,t){switch(this.layer){case 0:this.layerStorm(e,t);break;case 1:this.layerBounce(e,t);break;case 2:this.layerSwirl(e,t);break;default:this.layerCore(e,t)}}layerStorm(e,t){let n=e.bounds;if(this.x=ce(this.x,Math.sin(this.t*.45)*n.halfW*.45,2,t),this.z=ce(this.z,this.homeZ+Math.sin(this.t*.9)*.8,2,t),this.spawnT-=t,this.spawnT<=0){this.spawnT=5;let t=e.rng.range(0,F);for(let n=0;n<10;n++)e.spawnBalloon(`bobber`,e.toNX(this.x),e.toNZ(this.z),{move:`ring`,state:1,a:this.r+.6,b:.9,c:t+n/10*F,d:1.35,color:be[n%be.length],counts:!1})}if(this.shootT-=t,this.shootT<=0){let t=this.hp/this.maxHp;this.shootT=t<.5?2.2:2.8;let n=t<.5?14:11,r=e.rng.range(0,F);for(let t=0;t<n;t++){let i=r+t/n*F;e.spawnEnemyShot(`gumball`,this.x+Math.sin(i)*this.r,this.z+Math.cos(i)*this.r,Math.sin(i)*5.6,Math.cos(i)*5.6,.4,7)}e.emit({type:`enemyShoot`,x:this.x,z:this.z})}}layerBounce(e,t){let n=e.bounds,r=-n.halfW+this.r,i=n.halfW-this.r,a=n.zTop+this.r+1,o=n.zTop+(n.zBottom-n.zTop)*.62;if(this.stateT-=t,this.state===0){let s=(this.hp/this.maxHp<.5?1.25:1)*e.speedScale;this.x+=this.vx*t*s,this.z+=this.vz*t*s,this.x<r?(this.x=r,this.vx=Math.abs(this.vx)):this.x>i&&(this.x=i,this.vx=-Math.abs(this.vx)),this.z<a?(this.z=a,this.vz=Math.abs(this.vz)):this.z>o&&(this.z=o,this.vz=-Math.abs(this.vz)),this.y=Math.abs(Math.sin(this.t*3.2))*1.2,this.shootT-=t,this.shootT<=0&&(this.shootT=2,this.fan(e,this.x,this.z,this.aimAtHero(e,this.x,this.z),3,.34,6.2)),this.stateT<=0&&(this.state=1,this.stateT=.85,this.slamX=I(e.hero.x,r,i),this.slamZ=I(e.hero.z,a,n.zBottom-2.5),this.tx=this.slamX,this.tz=this.slamZ,e.emit({type:`bossShout`,x:this.x,z:this.z,kind:`roar`}))}else if(this.state===1)this.telegraph=1-this.stateT/.85,this.y=ce(this.y,0,6,t),this.shake=.5,this.stateT<=0&&(this.state=2,this.stateT=.6,this.fromX=this.x,this.fromZ=this.z);else if(this.state===2){let t=1-Math.max(0,this.stateT)/.6;this.x=se(this.fromX,this.slamX,t),this.z=se(this.fromZ,this.slamZ,t),this.y=Math.sin(t*Math.PI)*6,this.stateT<=0&&(this.telegraph=0,this.y=0,e.spawnEnemyShot(`ring`,this.x,this.z,0,0,this.r*.8,.9,7),e.emit({type:`explosion`,x:this.x,z:this.z,r:3.5}),this.state=3,this.stateT=.9)}else if(this.stateT<=0){this.state=0,this.stateT=this.hp/this.maxHp<.5?2.6:3.4;let t=e.rng.range(-2.4,-.7)*(e.rng.chance(.5)?1:-1);this.vx=Math.sin(t)*5.5,this.vz=-Math.abs(Math.cos(t)*4)}}layerSwirl(e,t){let n=e.bounds;this.x=ce(this.x,Math.sin(this.t*.35)*n.halfW*.25,1.5,t),this.z=ce(this.z,this.homeZ+.5,2,t),this.y=ce(this.y,0,4,t),this.stateT-=t;let r=this.hp/this.maxHp;if(this.state===0){if(this.shootT-=t,this.shootT<=0){this.shootT=r<.5?.16:.2;let t=r<.5?3:2;for(let n=0;n<t;n++){let r=this.spiral+n/t*F;e.spawnEnemyShot(`gumball`,this.x+Math.sin(r)*this.r,this.z+Math.cos(r)*this.r,Math.sin(r)*5.3,Math.cos(r)*5.3,.36,7)}this.spiral+=.24}if(this.tilt=Math.sin(this.t*4)*.1,this.stateT<=0){this.state=1,this.stateT=1.6;for(let t=0;t<3;t++)e.spawnBalloon(`popper`,e.toNX(this.x)+(t-1)*.35,e.toNZ(this.z)+.1,{move:`drift`,nvz:.2,a:.05,b:2,counts:!1})}}else this.stateT<=0&&(this.state=0,this.stateT=3.2,this.spiral=e.rng.range(0,F))}layerCore(e,t){let n=e.bounds;this.zipT-=t,this.zipT<=0&&(this.zipT=e.rng.range(.7,1.2),this.slamX=e.rng.range(-n.halfW+1.5,n.halfW-1.5),this.slamZ=e.rng.range(n.zTop+2,n.zTop+(n.zBottom-n.zTop)*.55),e.rng.chance(.5)&&this.fan(e,this.x,this.z,this.aimAtHero(e,this.x,this.z),3,.28,7,.34)),this.x=ce(this.x,this.slamX,5,t),this.z=ce(this.z,this.slamZ,5,t),this.y=Math.sin(this.t*9)*.3}};function C3(e){return e===`duke`?new y3:new S3}function w3(e){switch(e){case`gift`:case`golden`:return`flee`;case`pup`:return`chase`;case`zipper`:return`zip`;case`duck`:return`hover`;default:return`drift`}}function T3(e){switch(e){case`gift`:return .27;case`golden`:return .42;case`duckling`:return .26;case`duck`:return .09;default:return .15}}var E3=class{constructor(e,t){this.idx=0,this.wait=0,this.t=0,this.pending=[],this.blocking=null,this.done=!1,this.elapsed=0,this.def=e,this.touch=t,this.scriptLen=Math.max(1,e.events.reduce((e,t)=>e+t.t,0)),this.wait=e.events.length?e.events[0].t:0}progress(){return this.def.duration?I(this.t/this.def.duration,0,1):this.done?1:I(this.elapsed/this.scriptLen,0,.99)}timeLeft(){return this.def.duration?Math.max(0,this.def.duration-this.t):0}update(e,t){if(this.done)return;this.t+=t;for(let n=this.pending.length-1;n>=0;n--){let r=this.pending[n];r.t-=t,r.t<=0&&(e.spawnBalloon(r.kind,r.nx,r.nz,r.opts),this.pending.splice(n,1))}if(this.def.duration&&this.t>=this.def.duration){this.done=!0;return}if(this.blocking){if(this.blocking.kind===`clear`){if(this.blocking.left-=t,e.activeEnemies()===0&&this.pending.length===0||this.blocking.left<=0)this.blocking=null;else return}else if(!e.boss)this.blocking=null;else return}let n=this.def.events;for(;this.idx<n.length&&!(this.wait>0&&(this.wait-=t,this.elapsed+=t,this.wait>0));){let t=n[this.idx++];if(this.fire(e,t),this.wait=this.idx<n.length?n[this.idx].t:0,this.blocking)break}this.idx>=n.length&&!this.blocking&&this.pending.length===0&&!this.def.duration&&e.activeEnemies()===0&&!e.boss&&(this.done=!0)}fire(e,t){switch(t.type){case`wave`:this.expand(e,t.spec);break;case`tip`:e.emit({type:`tip`,text:this.touch&&t.touch?t.touch:t.text,dur:t.dur??4.5});break;case`banner`:e.emit({type:`banner`,text:t.text,sub:t.sub??``,style:t.style??`stage`});break;case`lifter`:e.spawnLifterGroup(t.cargo,t.x,t.z,t.n,t.speed);break;case`waitClear`:this.blocking={kind:`clear`,left:t.max??45};break;case`boss`:{let n=C3(t.boss);n.start(e),e.boss=n,this.blocking={kind:`boss`}}}}expand(e,t){let n=e.rng,r=Math.max(1,t.count),i=t.enter??`top`,a=t.x??0,o=t.spacing??.22,s=t.move??w3(t.kind),c=t.speed??T3(t.kind),l=(r-1)/2;for(let u=0;u<r;u++){let d=0,f=0,p=0;switch(t.formation){case`line`:d=(u-l)*o;break;case`vee`:d=(u-l)*o,f=-Math.abs(u-l)*o*.55;break;case`grid`:{let e=t.rows??2,n=Math.ceil(r/e),i=Math.floor(u/n);d=(u%n-(n-1)/2)*o,f=-i*o*.8;break}case`column`:f=-u*o*.75;break;case`random`:d=n.range(-1,1)*(t.spread??.8),f=-n.range(0,.7);break;case`arc`:{let e=l>0?(u-l)/l:0;d=(u-l)*o,f=-(1-e*e)*.22;break}case`ring`:{let e=u/r*F;d=Math.cos(e)*o*1.4,f=Math.sin(e)*o*1.1;break}case`stream`:p=u*(t.interval??.35);break;case`cluster`:d=n.range(-1,1)*.15,f=n.range(-1,1)*.1}t.formation!==`stream`&&t.interval&&(p=u*t.interval);let m={move:s,color:t.color===`rainbow`?be[u%be.length]:typeof t.color==`number`?t.color:void 0,tier:t.tier??(t.kind===`splitter`?2:0),powerup:t.powerup??null},h=I(a+d,-.93,.93),g=-1.12+f;if(i===`below`)g=(t.z??-.35)+f*.7,m.rise=1.25+n.range(0,.25);else if(i===`left`||i===`right`){let e=i===`left`?-1:1;g=I((t.z??-.55)+d*.6,-.95,.4),h=e*(1.12+Math.abs(f)*.8)}switch(s){case`drift`:i===`left`||i===`right`?(m.nvx=(i===`left`?1:-1)*c*1.7,m.nvz=c*.3):m.nvz=i===`below`?c*.75:c,m.a=t.bob??.035,m.b=n.range(1.1,1.9),m.c=n.range(0,F);break;case`path`:t.path?(m.path=t.path.map((e,t)=>t%2==0?e+d:e+f),m.pathDur=t.pathDur??9):m.move=`drift`;break;case`zip`:m.a=h,m.b=g,m.state=0,m.stateT=.15+u*.12;break;case`hover`:m.a=t.hold??6,m.c=h,m.d=t.z??-.55,m.nvz=c,g=-1.25+f;break;case`flee`:{let e=i===`right`?1:i===`left`||n.chance(.5)?-1:1;h=e*1.18+e*Math.abs(d)/2,g=I((t.z??n.range(-.75,-.25))+f,-.95,.5),m.nvx=-e*c,m.nvz=.015,m.a=t.kind===`golden`?.13:.07,m.b=t.kind===`golden`?4.2:2.4,m.c=n.range(0,F);break}case`chase`:m.a=t.hold??8,m.d=t.z??-.45;break;case`free`:m.nvx=n.range(-.2,.2),m.nvz=c,m.a=c;break;case`still`:g=(t.z??-.4)+f}p>0?this.pending.push({t:p,kind:t.kind,nx:h,nz:g,opts:m}):e.spawnBalloon(t.kind,h,g,m)}}};function Q(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}function $(e,t,n){let r=document.createElement(e);return t&&(r.className=t),r.textContent=n,r}function e6(e,t,n,r){let i=Q(`button`,`btn `+t);i.type=`button`,r&&i.appendChild(r6(r)),e&&i.appendChild($(`span`,`lbl`,e));let a=0;return i.addEventListener(`click`,e=>{let t=performance.now();t-a<250||(a=t,P.unlock(),P.click(),n(e))}),i}var t6={heart:`<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 2.9 4.5 6.4 4.1c2.1-.2 3.9.9 5.6 3 1.7-2.1 3.5-3.2 5.6-3 3.5.4 5.5 4.1 4 7.6C19.5 16.4 12 21 12 21z"/>`,pause:`<rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/>`,play:`<path d="M7 4.2v15.6c0 .8.9 1.3 1.6.9l12.2-7.8c.6-.4.6-1.3 0-1.7L8.6 3.3C7.9 2.9 7 3.4 7 4.2z"/>`,gear:`<path d="M10.3 2h3.4l.5 2.6c.7.2 1.3.5 1.9.9l2.4-1.2 2.4 2.4-1.2 2.4c.4.6.7 1.2.9 1.9l2.6.5v3.4l-2.6.5c-.2.7-.5 1.3-.9 1.9l1.2 2.4-2.4 2.4-2.4-1.2c-.6.4-1.2.7-1.9.9l-.5 2.6h-3.4l-.5-2.6c-.7-.2-1.3-.5-1.9-.9l-2.4 1.2-2.4-2.4 1.2-2.4c-.4-.6-.7-1.2-.9-1.9L2 13.7v-3.4l2.6-.5c.2-.7.5-1.3.9-1.9L4.3 5.5l2.4-2.4 2.4 1.2c.6-.4 1.2-.7 1.9-.9L10.3 2zM12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>`,back:`<path d="M14.6 4.4a1.6 1.6 0 010 2.3L9.3 12l5.3 5.3a1.6 1.6 0 11-2.3 2.3l-6.4-6.4a1.6 1.6 0 010-2.3l6.4-6.5a1.6 1.6 0 012.3 0z"/>`,star:`<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z"/>`,confetti:`<rect x="3" y="5" width="6" height="4" rx="1" transform="rotate(-20 6 7)"/><rect x="14" y="3" width="6" height="4" rx="1" transform="rotate(25 17 5)"/><rect x="9" y="11" width="6" height="4" rx="1" transform="rotate(10 12 13)"/><rect x="3" y="16" width="6" height="4" rx="1" transform="rotate(30 6 18)"/><rect x="15" y="16" width="6" height="4" rx="1" transform="rotate(-25 18 18)"/>`,pin:`<circle cx="12" cy="8" r="5.5"/><path d="M10.6 12.5h2.8L12 22z"/>`,lock:`<path d="M7 10V7.5a5 5 0 0110 0V10h1a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2h1zm3 0h4V7.5a2 2 0 00-4 0V10z"/>`,wrench:`<path d="M21.2 6.3l-3.3 3.3-3-.5-.5-3 3.3-3.3a6 6 0 00-7.6 7.4L2.6 17.7a2.2 2.2 0 003.1 3.1l7.5-7.5a6 6 0 007.4-7.6z"/>`,full:`<path d="M3 9V4a1 1 0 011-1h5v3H6v3H3zm12-6h5a1 1 0 011 1v5h-3V6h-3V3zM3 15h3v3h3v3H4a1 1 0 01-1-1v-5zm15 0h3v5a1 1 0 01-1 1h-5v-3h3v-3z"/>`,dash:`<path d="M2 8.5h11.5a2.5 2.5 0 10-2.4-3.2l-2.6-.7A5.2 5.2 0 1113.5 11H2V8.5zm0 4.5h16.5a3.5 3.5 0 11-3.4 4.4l2.6-.7a.8.8 0 10.8-1H2V13z"/>`,burst:`<path d="M12 1.5l2 6.2 5.6-3.4-3.4 5.6 6.3 2.1-6.3 2 3.4 5.7-5.6-3.4-2 6.2-2-6.2-5.7 3.4 3.4-5.7-6.2-2 6.2-2.1-3.4-5.6 5.7 3.4z"/>`,check:`<path d="M9.2 18.6L3.4 12.8l2.3-2.3 3.5 3.5 9.1-9.1 2.3 2.3z"/>`,close:`<path d="M5.6 3.4L12 9.8l6.4-6.4 2.2 2.2-6.4 6.4 6.4 6.4-2.2 2.2-6.4-6.4-6.4 6.4-2.2-2.2 6.4-6.4-6.4-6.4z"/>`,retry:`<path d="M12 4a8 8 0 017.7 5.9l-2.9.8A5 5 0 1012 17a5 5 0 003.6-1.5l-2.1-2.1H20V20l-2.3-2.3A8 8 0 1112 4z"/>`,map:`<path d="M3 5.5l5.5-2 7 2.5 5.5-2v15l-5.5 2-7-2.5-5.5 2zM9.5 6v12.3l5 1.8V7.8z"/>`,copy:`<path d="M8 3h10a2 2 0 012 2v12h-3V6H8V3zM4 8h10a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V10a2 2 0 012-2z"/>`,trophy:`<path d="M6 2h12v2h3.5v3a4.5 4.5 0 01-4.6 4.5A6 6 0 0113.5 15v3H17v3H7v-3h3.5v-3a6 6 0 01-3.4-3.5A4.5 4.5 0 012.5 7V4H6V2zm0 4.2H4.6V7c0 1 .6 1.9 1.6 2.2A8 8 0 016 6.2zm12 0c0 1-.1 2-.2 3a2.3 2.3 0 001.6-2.2v-.8H18z"/>`};function n6(e,t=`ico`){return`<svg class="${t}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${t6[e]}</svg>`}function r6(e,t=`ico`){let n=document.createElement(`template`);return n.innerHTML=n6(e,t),n.content.firstChild}function i6(e){return Math.floor(e).toLocaleString(`en-US`)}function a6(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var o6=[`frenzy`,`giant`,`slowmo`,`golden`],s6=class{constructor(e,t){this.h=t,this.barEls=[],this.heartEls=[],this.puEls=new Map,this.keyHints=[],this.v={},this.bannerT=0,this.tipT=0,this.bossLagV=1,this.confShown=0,this.showFps=!1;let n=Q(`div`,`hud`);this.root=n,n.style.display=`none`;let r=Q(`div`,`hud-top`),i=Q(`div`,`hud-row`);this.heartsEl=Q(`div`,`hearts`);let a=Q(`div`,`hud-center`);this.prog=Q(`div`,`prog`),this.progFill=Q(`div`,`prog-fill`),this.progLabel=$(`div`,`prog-label`,``),this.prog.append(this.progFill,this.progLabel),this.boss=Q(`div`,`bossbar`),this.bossName=$(`div`,`boss-name`,``);let o=Q(`div`,`boss-track`);this.bossLag=Q(`div`,`boss-lag`),this.bossFill=Q(`div`,`boss-fill`),this.bossPips=Q(`div`,`boss-pips`),o.append(this.bossLag,this.bossFill,this.bossPips),this.boss.append(this.bossName,o),a.append(this.prog,this.boss);let s=Q(`button`,`hud-btn pause`);s.type=`button`,s.setAttribute(`aria-label`,`Pause`),s.innerHTML=n6(`pause`),s.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),t.pause()}),i.append(this.heartsEl,a,s);let c=Q(`div`,`hud-row2`);this.conf=Q(`div`,`conf`),this.conf.appendChild(r6(`confetti`)),this.confNum=$(`span`,``,`0`),this.conf.appendChild(this.confNum),this.breeze=Q(`div`,`breeze`),this.breezeLabel=$(`span`,`breeze-label`,`BREEZE`);let l=Q(`div`,`breeze-track`);this.breezeFill=Q(`div`,`breeze-fill`),l.appendChild(this.breezeFill),this.breeze.append(this.breezeLabel,l),this.timer=$(`div`,`timer`,``),c.append(this.conf,this.breeze,this.timer),this.barEls=[this.heartsEl,a,s,this.conf,this.breeze],this.pus=Q(`div`,`pus`),this.combo=Q(`div`,`combo`),this.comboX=$(`div`,`combo-x`,`x2`);let u=$(`div`,`combo-word`,`COMBO`),d=Q(`div`,`combo-track`);this.comboBar=Q(`div`,`combo-fill`),d.appendChild(this.comboBar),this.combo.append(this.comboX,u,d),r.append(i,c,this.pus,this.combo),this.banner=Q(`div`,`banner`),this.bannerText=$(`div`,`banner-text`,``),this.bannerSub=$(`div`,`banner-sub`,``),this.banner.append(this.bannerText,this.bannerSub),this.tipEl=Q(`div`,`tip`),this.hurtV=Q(`div`,`vig vig-hurt`),this.dangerV=Q(`div`,`vig vig-danger`),this.fpsEl=Q(`div`,`fps`);let f=Q(`div`,`hud-bottom`);this.dashBtn=this.actButton(`dash`,`DASH`,`dash`,`Space`,()=>t.dash()),this.specialBtn=this.actButton(`special`,`STORM`,`burst`,`E`,()=>t.special()),this.specialLbl=this.specialBtn.querySelector(`.act-lbl`),f.append(this.dashBtn,this.specialBtn),n.append(this.hurtV,this.dangerV,r,this.banner,this.tipEl,f,this.fpsEl),e.appendChild(n);for(let e of[...o6,`bubble`]){let t=Q(`div`,`pu`);t.style.setProperty(`--c`,x2[e]);let n=Q(`canvas`,`pu-ico`);n.width=n.height=64;let r=n.getContext(`2d`);r&&C2(r,e,32,32,26),t.appendChild(n),t.title=S2[e],t.style.display=`none`,this.pus.appendChild(t),this.puEls.set(e,t)}}actButton(e,t,n,r,i){let a=Q(`button`,`act `+e);a.type=`button`,a.setAttribute(`aria-label`,t);let o=Q(`div`,`act-ring`),s=Q(`div`,`act-face`);s.appendChild(r6(n)),s.appendChild($(`span`,`act-lbl`,t));let c=$(`span`,`act-key`,r);this.keyHints.push(c),a.append(o,s,c),a.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),a.classList.add(`down`),i()});let l=()=>a.classList.remove(`down`);return a.addEventListener(`pointerup`,l),a.addEventListener(`pointercancel`,l),a.addEventListener(`pointerleave`,l),a.addEventListener(`contextmenu`,e=>e.preventDefault()),a}show(e){this.root.style.display=e?``:`none`}topInset(){if(this.root.style.display===`none`)return 0;let e=this.root.getBoundingClientRect().top,t=e;for(let e of this.barEls){let n=e.getBoundingClientRect();n.height>0&&(t=Math.max(t,n.bottom))}return t-e+4}setup(e,t,n,r){this.v={},this.heartsEl.innerHTML=``,this.heartEls=[];for(let e=0;e<t;e++){let e=Q(`span`,`heart`,n6(`heart`));this.heartsEl.appendChild(e),this.heartEls.push(e)}this.progLabel.textContent=e.num,this.breezeLabel.textContent=(e.breezeLabel??`Breeze`).toUpperCase(),this.breeze.style.display=e.noFail?`none`:``,this.timer.style.display=e.duration?``:`none`,this.root.classList.toggle(`lefty`,r),this.root.classList.toggle(`touch`,n);for(let e of this.keyHints)e.style.display=n?`none`:``;this.banner.classList.remove(`on`),this.tipEl.classList.remove(`on`),this.hurtV.classList.remove(`on`),this.dangerV.classList.remove(`on`),this.bannerT=0,this.tipT=0,this.confShown=0,this.bossLagV=1,this.boss.classList.remove(`on`),this.prog.style.display=``,this.combo.classList.remove(`on`)}set(e,t){return this.v[e]!==t&&(this.v[e]=t,!0)}showBanner(e,t,n,r=2.4){this.bannerText.textContent=e,this.bannerSub.textContent=t,this.bannerSub.style.display=t?``:`none`,this.banner.className=`banner `+n,this.banner.offsetWidth,this.banner.classList.add(`on`),this.bannerT=r}showTip(e,t){this.tipEl.textContent=e,this.tipEl.classList.add(`on`),this.tipT=t}hurt(){this.hurtV.classList.remove(`on`),this.hurtV.offsetWidth,this.hurtV.classList.add(`on`)}heartAnim(e){let t=this.heartEls[e];t&&(t.classList.remove(`lost`),t.offsetWidth,t.classList.add(`lost`))}update(e,t,n,r){let i=e.hero;if(this.set(`hearts`,i.hearts))for(let e=0;e<this.heartEls.length;e++){let t=e<i.hearts,n=!this.heartEls[e].classList.contains(`off`);this.heartEls[e].classList.toggle(`off`,!t),n&&!t&&this.heartAnim(e)}this.heartsEl.classList.toggle(`shield`,i.bubble);let a=e.boss,o=!!a&&!a.gone;if(this.set(`bossOn`,o)&&(this.boss.classList.toggle(`on`,o),this.prog.style.display=o?`none`:``,a)){this.bossName.textContent=a.name.toUpperCase(),this.bossPips.innerHTML=``;for(let e=1;e<a.layers;e++){let t=Q(`i`,`pip`);t.style.left=(e*100/a.layers).toFixed(1)+`%`,this.bossPips.appendChild(t)}}if(a&&o){let e=a.hpFrac();if(this.set(`bossF`,Math.round(e*400))&&(this.bossFill.style.transform=`scaleX(${e.toFixed(4)})`),this.bossLagV=Math.max(e,this.bossLagV-n*.35),this.bossLagV<e&&(this.bossLagV=e),this.set(`bossL`,Math.round(this.bossLagV*400))&&(this.bossLag.style.transform=`scaleX(${this.bossLagV.toFixed(4)})`),a.kind===`bobbina`&&this.set(`bossLayer`,a.layer)){let e=a.layerName?.()??a.name;this.bossName.textContent=e.toUpperCase()}}else if(t){let e=t.progress();this.set(`prog`,Math.round(e*300))&&(this.progFill.style.transform=`scaleX(${e.toFixed(3)})`)}let s=e.stats.confetti;this.confShown=this.confShown<s?Math.min(s,this.confShown+Math.max(1,(s-this.confShown)*n*8)):s,this.set(`conf`,Math.floor(this.confShown))&&(this.confNum.textContent=i6(this.confShown));let c=e.breeze/100;if(this.set(`breeze`,Math.round(c*200))&&(this.breezeFill.style.transform=`scaleX(${c.toFixed(3)})`,this.breeze.classList.toggle(`low`,c<.3)),this.dangerV.classList.toggle(`on`,!e.noFail&&c<.25&&e.heroActive),t&&t.def.duration){let e=Math.ceil(t.timeLeft());this.set(`timer`,e)&&(this.timer.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,this.timer.classList.toggle(`low`,e<=10))}let l=e.comboLevel;if(this.set(`comboOn`,l>0)&&this.combo.classList.toggle(`on`,l>0),l>0){this.set(`comboLvl`,l)&&(this.comboX.textContent=`x`+(l+1),this.combo.dataset.lvl=String(l),this.combo.classList.remove(`bump`),this.combo.offsetWidth,this.combo.classList.add(`bump`));let t=Math.max(0,e.comboT/ot);this.set(`comboT`,Math.round(t*60))&&(this.comboBar.style.transform=`scaleX(${t.toFixed(3)})`)}for(let t of o6){let n=e.pw[t],r=this.puEls.get(t),i=n>0;if(this.set(`pu_`+t,i)&&(r.style.display=i?``:`none`),i){let e=n/ut[t];this.set(`puf_`+t,Math.round(e*40))&&(r.style.setProperty(`--f`,e.toFixed(3)),r.classList.toggle(`ending`,n<2))}}let u=this.puEls.get(`bubble`);this.set(`bubble`,i.bubble)&&(u.style.display=i.bubble?``:`none`);let d=Math.max(0,i.dashCd)/ct;this.set(`dash`,Math.round(d*40))&&(this.dashBtn.style.setProperty(`--cd`,d.toFixed(3)),this.dashBtn.classList.toggle(`cool`,d>0));let f=i.specialT>0?1:i.special;this.set(`sp`,Math.round(f*100))&&this.specialBtn.style.setProperty(`--p`,f.toFixed(3));let p=i.special>=1&&i.specialT<=0;this.set(`ready`,p)&&(this.specialBtn.classList.toggle(`ready`,p),this.specialLbl.textContent=p?`READY!`:`STORM`),this.set(`active`,i.specialT>0)&&this.specialBtn.classList.toggle(`active`,i.specialT>0),this.bannerT>0&&(this.bannerT-=n,this.bannerT<=0&&this.banner.classList.remove(`on`)),this.tipT>0&&(this.tipT-=n,this.tipT<=0&&this.tipEl.classList.remove(`on`)),this.showFps?this.set(`fps`,Math.round(r))&&(this.fpsEl.textContent=Math.round(r)+` fps`):this.set(`fps`,-1)&&(this.fpsEl.textContent=``)}};function c6(e){switch(e.kind){case`clear`:return`Clear the stage`;case`popPct`:return`Pop ${Math.round(e.pct*100)}% of the balloons`;case`noHits`:return`Don't get hit`;case`golden`:return`Pop the Golden Balloon`;case`rescuePct`:return e.pct>=1?`Rescue every animal`:`Rescue ${Math.round(e.pct*100)}% of the animals`;case`breeze`:return`Keep the orchard above ${Math.round(e.pct*100)}%`;case`bossTime`:return`Beat the boss in under ${e.sec}s`;case`hearts`:return`Finish with ${e.n}+ hearts`;case`pops`:return`Pop ${e.n} balloons`;case`goldens`:return`Pop ${e.n} Golden Balloons`}}var l6={sweep:`Sweep`,rescue:`Rescue`,defend:`Defend`,bonus:`Bonus`,boss:`Boss`},u6=class{constructor(e,t){this.h=t,this.current=`none`,this.settingsReturn=`title`,this.wsSlot=`main`,this.lastResult=null,this.pauseDef=null,this.toastT=0,this.root=Q(`div`,`screens`),this.overlay=Q(`div`,`overlay`),this.toastEl=Q(`div`,`toast`),this.overlay.appendChild(this.toastEl),e.append(this.root,this.overlay)}mount(e,t){a6(this.root),this.current=e,t?(this.root.appendChild(t),this.root.classList.add(`on`)):this.root.classList.remove(`on`)}hide(){this.mount(`none`,null)}toast(e,t=2200){this.toastEl.textContent=e,this.toastEl.classList.add(`on`);let n=++this.toastT;setTimeout(()=>{n===this.toastT&&this.toastEl.classList.remove(`on`)},t)}confirm(e,t,n,r=`Cancel`){return new Promise(i=>{let a=Q(`div`,`modal-back`),o=Q(`div`,`panel modal`);o.append($(`h2`,``,e),$(`p`,`modal-text`,t));let s=Q(`div`,`btn-row`),c=e=>{a.remove(),i(e)};s.append(e6(r,`ghost`,()=>c(!1)),e6(n,`pink`,()=>c(!0))),o.appendChild(s),a.appendChild(o),a.addEventListener(`pointerdown`,e=>{e.target===a&&c(!1)}),this.overlay.appendChild(a)})}wallet(){let e=u.data,t=Q(`div`,`wallet`),n=(e,t,n)=>{let r=Q(`div`,`chip `+n);return r.appendChild(r6(e)),r.appendChild($(`span`,``,t)),r};return t.append(n(`confetti`,i6(e.confetti),`c-conf`),n(`pin`,String(e.pins),`c-pin`),n(`star`,`${en(e)}/${tn}`,`c-star`)),t}topbar(e,t,n=!0){let r=Q(`div`,`topbar`);if(e){let t=e6(``,`round ghost back`,e,`back`);t.setAttribute(`aria-label`,`Back`),r.appendChild(t)}else r.appendChild(Q(`div`,`tb-spacer`));if(r.appendChild($(`div`,`tb-title`,t)),n){let e=e6(``,`round ghost`,()=>this.openSettings(this.current),`gear`);e.setAttribute(`aria-label`,`Settings`),r.appendChild(e)}else r.appendChild(Q(`div`,`tb-spacer`));return r}openTitle(){let e=Q(`div`,`scr title`),t=Q(`div`,`logo`),n=Q(`div`,`logo-word`),r=[`#ff4d6d`,`#ffd23f`,`#3ddc97`,`#4cc9f0`,`#7b6cff`,`#ff8c42`,`#ff6fd8`,`#ffd23f`];for(let e=0;e<8;e++){let t=$(`span`,`lt`,`POPSTORM`[e]);t.style.setProperty(`--c`,r[e]),t.style.animationDelay=(e*.11).toFixed(2)+`s`,n.appendChild(t)}t.append(n,$(`div`,`logo-sub`,`The sky is full of balloons. Pop them all!`));let i=Q(`div`,`title-btns`),a=e6(`PLAY`,`big yellow`,()=>this.openMap(),`play`),o=Q(`div`,`btn-row`);o.appendChild(e6(`Settings`,`blue`,()=>this.openSettings(`title`),`gear`)),this.h.canFullscreen()&&o.appendChild(e6(`Full screen`,`purple`,()=>this.h.fullscreen(),`full`)),i.append(a,o);let s=$(`div`,`title-foot`,this.h.isTouch()?`Drag anywhere to fly. Your quills fire by themselves!`:`Move with WASD, the arrow keys or by dragging. Your quills fire by themselves!`);e.append(t,i,s),this.mount(`title`,e)}openMap(){let e=u.data,t=Q(`div`,`scr map`);t.appendChild(this.topbar(()=>this.openTitle(),`World 1 · Meadow Isles`)),t.appendChild(this.wallet());let n=Q(`div`,`map-area`),r=`http://www.w3.org/2000/svg`,i=document.createElementNS(r,`svg`);i.setAttribute(`class`,`map-path`),i.setAttribute(`viewBox`,`0 0 100 100`),i.setAttribute(`preserveAspectRatio`,`none`);let a=E.filter(e=>!e.requiresGolden),o=``;a.forEach((e,t)=>{let n=e.x*100,r=e.y*100;if(t===0)o+=`M${n} ${r}`;else{let e=a[t-1],i=(e.x*100+n)/2;o+=` Q${i+(t%2?12:-12)} ${(e.y*100+r)/2} ${n} ${r}`}});let s=document.createElementNS(r,`path`);s.setAttribute(`d`,o),s.setAttribute(`vector-effect`,`non-scaling-stroke`),i.appendChild(s);let c=E.find(e=>e.requiresGolden),l=c?E.find(e=>e.id===c.requiresGolden):null;if(c&&l){let e=document.createElementNS(r,`path`);e.setAttribute(`d`,`M${l.x*100} ${l.y*100} L${c.x*100} ${c.y*100}`),e.setAttribute(`class`,`secret`),e.setAttribute(`vector-effect`,`non-scaling-stroke`),i.appendChild(e)}n.appendChild(i);let d=rn(e);for(let t of E){let r=T(t.id);if(!r)continue;let i=nn(e,t.id),a=e.stages[t.id],o=!!t.requiresGolden,s=Q(`button`,`node`);s.type=`button`,s.style.left=t.x*100+`%`,s.style.top=t.y*100+`%`,s.classList.toggle(`locked`,!i),s.classList.toggle(`cleared`,!!a?.cleared),s.classList.toggle(`next`,i&&t.id===d&&!a?.cleared),s.classList.toggle(`boss`,r.type===`boss`),s.classList.toggle(`bonus`,o);let c=Q(`div`,`isle`),l=Q(`div`,`nbadge`);i?l.appendChild($(`b`,``,r.num)):l.innerHTML=o?`<b>?</b>`:n6(`lock`);let u=Q(`div`,`nstars`);for(let e=0;e<3;e++)u.appendChild(Q(`i`,a?.stars[e]?`on`:``,n6(`star`)));s.append(c,l),i&&s.appendChild(u),s.appendChild($(`div`,`nname`,i?r.name:o?`???`:r.name)),s.addEventListener(`click`,()=>{P.unlock(),P.click(),i?this.openStageCard(r):(o?this.toast(`A secret stage! Maybe a Golden Balloon in 1-4 knows the way…`,3200):this.toast(`Clear ${t.requires} first!`),P.deny())}),n.appendChild(s)}t.appendChild(n);let f=Q(`div`,`map-bottom`);if(e.flags.workshop){let e=e6(`WORKSHOP`,`big green`,()=>this.openWorkshop(),`wrench`);this.canBuySomething()&&e.appendChild(Q(`i`,`dot`)),f.appendChild(e)}else{let e=e6(`WORKSHOP`,`big green disabled`,()=>{P.deny(),this.toast(`The Workshop opens after stage 1-2!`)},`lock`);f.appendChild(e)}t.appendChild(f),this.mount(`map`,t)}canBuySomething(){let e=u.data;for(let t of Object.keys(ge)){let n=e.gear[t];if(n?.owned)for(let r of me){let i=ge[t].nodes[r];if(ve(n.nodes,r)&&e.confetti>=i.cost&&e.pins>=i.pins)return!0}}return!1}openStageCard(e){let t=u.data,n=t.stages[e.id],r=Q(`div`,`modal-back sheet-back`),i=Q(`div`,`panel sheet`),a=Q(`div`,`sheet-head`);a.append($(`div`,`snum`,e.num),$(`div`,`sname`,e.name),$(`div`,`stype t-`+e.type,l6[e.type])),i.appendChild(a),i.appendChild($(`p`,`blurb`,e.blurb));let o=Q(`ul`,`goals`);e.stars.forEach((e,t)=>{let r=Q(`li`,n?.stars[t]?`got`:``);r.appendChild(r6(`star`)),r.appendChild($(`span`,``,c6(e))),o.appendChild(r)}),i.appendChild(o);let s=Q(`div`,`loadout`),c=t.loadout,l=[[`main`,c.main],[`podL`,c.podL],[`podR`,c.podR],[`backpack`,c.backpack]];for(let[e,n]of l){if(!an(t,e))continue;let r=Q(`div`,`lchip`);r.appendChild($(`small`,``,_e[e])),r.appendChild($(`b`,``,n?ge[n].name:`Empty`)),n&&r.style.setProperty(`--c`,ge[n].color),s.appendChild(r)}i.appendChild(s);let d=Q(`div`,`btn-row`),f=()=>r.remove();d.appendChild(e6(``,`round ghost`,f,`close`)),t.flags.workshop&&d.appendChild(e6(`Gear`,`green`,()=>{f(),this.openWorkshop()},`wrench`)),d.appendChild(e6(`PLAY`,`yellow big grow`,()=>{f(),this.h.play(e.id)},`play`)),i.appendChild(d),r.appendChild(i),r.addEventListener(`pointerdown`,e=>{e.target===r&&f()}),this.overlay.appendChild(r)}openWorkshop(e){e&&(this.wsSlot=e);let t=u.data,n=Q(`div`,`scr workshop`);n.appendChild(this.topbar(()=>this.openMap(),`Workshop`)),n.appendChild(this.wallet());let r=Q(`div`,`tabs`);for(let e of[`main`,`podL`,`podR`,`backpack`]){let n=an(t,e),i=Q(`button`,`tab`);i.type=`button`,i.classList.toggle(`on`,e===this.wsSlot),i.classList.toggle(`locked`,!n),n||i.appendChild(r6(`lock`)),i.appendChild($(`span`,``,_e[e].replace(` Wing Pod`,` Pod`).replace(`Main Weapon`,`Main`))),i.addEventListener(`click`,()=>{P.unlock(),P.click(),n?this.openWorkshop(e):(P.deny(),this.toast(on(e)))}),r.appendChild(i)}n.appendChild(r);let i=Q(`div`,`ws-body`),a=this.wsSlot,o=ln(t,a),s=t.loadout,c=a===`main`?s.main:a===`backpack`?s.backpack:s[a];if(a!==`main`){let e=Q(`div`,`fam-pick`),n=e6(`Empty`,`chip-btn`+(c?``:` on`),()=>{un(t,a,null),u.save(),this.openWorkshop()});e.appendChild(n);for(let n of o){let r=e6(ge[n].name,`chip-btn`+(c===n?` on`:``),()=>{un(t,a,n),u.save(),this.openWorkshop()});r.style.setProperty(`--c`,ge[n].color),e.appendChild(r)}i.appendChild(e)}let l=c??o[0]??null;l?i.appendChild(this.familyTree(l,c===l)):i.appendChild($(`p`,`empty`,`Nothing here yet.`)),n.appendChild(i),this.mount(`workshop`,n)}familyTree(e,t){let n=u.data,r=ge[e],i=n.gear[e],a=Q(`div`,`tree`),o=Q(`div`,`fam-card`);o.style.setProperty(`--c`,r.color),o.append($(`div`,`fam-name`,r.name),$(`div`,`fam-type`,r.type.toUpperCase()),$(`p`,`fam-blurb`,r.blurb)),t||o.appendChild($(`div`,`fam-note`,`Not equipped in this slot`)),a.appendChild(o);let s=t=>{let a=r.nodes[t],o=!!i.nodes[t],s=ve(i.nodes,t),c=n.confetti>=a.cost&&n.pins>=a.pins,l=ye(t),u=!l||i.path===l,d=Q(`button`,`tnode`);d.type=`button`,d.classList.toggle(`owned`,o),d.classList.toggle(`avail`,s),d.classList.toggle(`poor`,s&&!c),d.classList.toggle(`locked`,!o&&!s),d.classList.toggle(`idle`,o&&!u),d.classList.toggle(`legend`,t.endsWith(`5`));let f=t===`t1`?`T1`:t===`t2`?`T2`:`T`+t[1];d.appendChild($(`div`,`tn-tier`,f)),d.appendChild($(`div`,`tn-name`,a.name));let p=Q(`div`,`tn-cost`);return p.innerHTML=o?n6(`check`)+`<span>Owned</span>`:n6(`confetti`)+`<span>${i6(a.cost)}</span>`+(a.pins?n6(`pin`)+`<span>${a.pins}</span>`:``),d.appendChild(p),d.addEventListener(`click`,()=>{P.unlock(),P.click(),this.nodeSheet(e,t)}),d},c=Q(`div`,`tier-row`);c.append(s(`t1`),Q(`div`,`tarrow`),s(`t2`)),a.appendChild(c);let l=Q(`div`,`paths`);for(let e of[`A`,`B`]){let t=Q(`div`,`path`);t.classList.toggle(`on`,i.path===e);let n=e===`A`?r.pathA:r.pathB,a=Q(`div`,`path-head`);a.appendChild($(`b`,``,n.name)),a.appendChild($(`small`,``,n.desc));let o=e===`A`?i.nodes.a3:i.nodes.b3;i.path===e?a.appendChild($(`span`,`path-tag`,`IN USE`)):o&&a.appendChild(e6(`Use`,`mini blue`,()=>{i.path=e,u.save(),this.openWorkshop()})),t.appendChild(a);let c=e===`A`?[`a3`,`a4`,`a5`]:[`b3`,`b4`,`b5`];for(let e of c)t.appendChild(s(e));l.appendChild(t)}return a.appendChild(l),a.appendChild($(`p`,`tree-note`,`After T2, pick a path. You can buy both paths and switch for free.`)),a}nodeSheet(e,t){let n=u.data,r=ge[e],i=n.gear[e],a=r.nodes[t],o=!!i.nodes[t],s=ve(i.nodes,t),c=Q(`div`,`modal-back sheet-back`),l=Q(`div`,`panel sheet node-sheet`);l.style.setProperty(`--c`,r.color),l.appendChild($(`div`,`ns-fam`,r.name)),l.appendChild($(`h2`,t.endsWith(`5`)?`legend`:``,a.name)),l.appendChild($(`p`,`ns-desc`,a.desc));let d=()=>c.remove(),f=Q(`div`,`btn-row`);if(f.appendChild(e6(``,`round ghost`,d,`close`)),o){let e=ye(t);e&&i.path!==e?f.appendChild(e6(`Use this path`,`blue grow`,()=>{i.path=e,u.save(),d(),this.openWorkshop()})):f.appendChild($(`div`,`ns-owned`,`Owned and in use`))}else if(s){let e=n.confetti>=a.cost&&n.pins>=a.pins,r=e6(`Buy · ${i6(a.cost)}${a.pins?` + `+a.pins+` pin`:``}`,(e?`yellow`:`disabled`)+` grow`,()=>{if(n.confetti<a.cost||n.pins<a.pins){P.deny(),this.toast(a.pins&&n.pins<a.pins?`You need a Golden Pin! Pop Golden Balloons and earn 3 stars.`:`Not enough confetti yet. Replay stages to earn more!`,2800);return}n.confetti-=a.cost,n.pins-=a.pins,i.nodes[t]=!0;let e=ye(t);e&&(i.path=e),u.save(),P.buy(),d(),this.toast(a.name+` unlocked!`),this.openWorkshop()});f.appendChild(r)}else{let e=t===`t2`?`T1`:t[1]===`3`?`T2`:`T`+(Number(t[1])-1)+` on this path`;f.appendChild($(`div`,`ns-owned`,`Buy `+e+` first`))}l.appendChild(f),c.appendChild(l),c.addEventListener(`pointerdown`,e=>{e.target===c&&d()}),this.overlay.appendChild(c)}openResults(e){this.lastResult=e;let t=Q(`div`,`scr results`),n=Q(`div`,`panel res-card`),r=e.cleared?e.def.type===`bonus`?`TIME'S UP!`:`STAGE CLEAR!`:e.failReason===`breeze`?`OUT OF BREEZE!`:`OUT OF HEARTS!`;n.appendChild($(`div`,`res-title `+(e.cleared?`win`:`lose`),r)),n.appendChild($(`div`,`res-stage`,`${e.def.num} · ${e.def.name}`));let i=Q(`div`,`res-stars`);for(let t=0;t<3;t++){let n=Q(`div`,`rstar`+(e.starsNow[t]||e.starsBefore[t]?` on`:``)+(e.starsNow[t]&&!e.starsBefore[t]?` new`:``),n6(`star`));n.style.animationDelay=.35+t*.3+`s`,i.appendChild(n)}n.appendChild(i);let a=Q(`ul`,`goals small`);e.def.stars.forEach((t,n)=>{let r=Q(`li`,e.starsNow[n]||e.starsBefore[n]?`got`:``);r.appendChild(r6(e.starsNow[n]?`check`:e.starsBefore[n]?`star`:`close`)),r.appendChild($(`span`,``,c6(t))),a.appendChild(r)}),n.appendChild(a);let o=Q(`div`,`res-stats`),s=(e,t)=>{let n=Q(`div`,`rs`);n.append($(`b`,``,t),$(`small`,``,e)),o.appendChild(n)},c=e.total?Math.round(e.popped/e.total*100):0;s(`popped`,e.def.type===`bonus`?String(e.popped):`${c}%`),s(`best combo`,e.maxCombo>0?String(e.maxCombo):`0`),e.cargoTotal>0?s(`rescued`,`${e.rescued}/${e.cargoTotal}`):e.bossTime>0?s(`boss time`,`${Math.round(e.bossTime)}s`):s(`golden`,String(e.goldens)),n.appendChild(o);let l=Q(`div`,`res-rewards`),d=(e,t,n)=>{let r=Q(`div`,`rr`);r.appendChild($(`span`,``,e));let i=Q(`b`,``);i.appendChild(r6(n)),i.appendChild($(`span`,``,t)),r.appendChild(i),l.appendChild(r)};d(`Confetti popped`,`+`+i6(e.popConfetti),`confetti`),e.clearBonus>0&&d(e.firstClear?`First clear bonus (x2)`:`Clear bonus`,`+`+i6(e.clearBonus),`confetti`),e.pins>0&&d(`Golden Pins`,`+`+e.pins,`pin`),n.appendChild(l);for(let t of e.unlocks){let e=Q(`div`,`unlock`);e.appendChild($(`b`,``,t.title)),e.appendChild($(`span`,``,t.text)),n.appendChild(e)}let f=Q(`div`,`btn-row`);f.appendChild(e6(`Retry`,`blue`,()=>this.h.play(e.def.id),`retry`)),u.data.flags.workshop&&f.appendChild(e6(`Gear`,`green`,()=>this.openWorkshop(),`wrench`)),f.appendChild(e6(`Continue`,`yellow grow`,()=>this.openMap(),`map`)),n.appendChild(f),t.appendChild(n),this.mount(`results`,t),e.cleared&&e.starsNow.forEach((e,t)=>{e&&setTimeout(()=>P.star(t),350+t*300)})}openPause(e){this.pauseDef=e;let t=Q(`div`,`scr pause`),n=Q(`div`,`panel pause-card`);if(n.appendChild($(`h2`,``,`PAUSED`)),e){n.appendChild($(`div`,`res-stage`,`${e.num} · ${e.name}`));let t=u.data.stages[e.id],r=Q(`ul`,`goals small`);e.stars.forEach((e,n)=>{let i=Q(`li`,t?.stars[n]?`got`:``);i.appendChild(r6(`star`)),i.appendChild($(`span`,``,c6(e))),r.appendChild(i)}),n.appendChild(r)}let r=Q(`div`,`btn-col`);r.appendChild(e6(`Resume`,`yellow big`,()=>this.h.resume(),`play`)),r.appendChild(e6(`Restart`,`blue`,()=>this.h.restart(),`retry`)),r.appendChild(e6(`Settings`,`purple`,()=>this.openSettings(`pause`),`gear`)),r.appendChild(e6(`Quit to map`,`ghost`,()=>this.h.quitToMap(),`map`)),n.appendChild(r),t.appendChild(n),this.mount(`pause`,t)}openSettings(e){e!==`settings`&&(this.settingsReturn=e);let t=u.data.settings,n=Q(`div`,`scr settings`),r=Q(`div`,`panel set-card`);r.appendChild($(`h2`,``,`SETTINGS`));let i=()=>{u.save(),this.h.settingsChanged()},a=(e,t,n,r=0,a=1,o=.05,s=e=>Math.round(e*100)+`%`)=>{let c=Q(`label`,`set-row`),l=$(`span`,`set-val`,s(t())),u=Q(`span`,`set-lbl`);u.append($(`span`,``,e),l);let d=Q(`input`,`range`);return d.type=`range`,d.min=String(r),d.max=String(a),d.step=String(o),d.value=String(t()),d.addEventListener(`input`,()=>{n(Number(d.value)),l.textContent=s(Number(d.value)),i()}),c.append(u,d),c},o=(e,t,n)=>{let r=Q(`div`,`set-row tog`);r.appendChild($(`span`,`set-lbl`,e));let a=Q(`button`,`switch`+(t()?` on`:``));return a.type=`button`,a.setAttribute(`role`,`switch`),a.setAttribute(`aria-checked`,String(t())),a.setAttribute(`aria-label`,e),a.addEventListener(`click`,()=>{P.unlock(),P.click(),n(!t()),a.classList.toggle(`on`,t()),a.setAttribute(`aria-checked`,String(t())),i()}),r.appendChild(a),r};r.appendChild(a(`Music`,()=>t.music,e=>t.music=e)),r.appendChild(a(`Sound effects`,()=>t.sfx,e=>t.sfx=e)),r.appendChild(a(`Screen shake`,()=>t.shake,e=>t.shake=e)),r.appendChild(a(`Drag speed`,()=>t.sensitivity,e=>t.sensitivity=e,.5,2,.05,e=>e.toFixed(2)+`x`)),r.appendChild(o(`Vibration`,()=>t.vibrate,e=>t.vibrate=e)),r.appendChild(o(`Buttons on the other side`,()=>t.leftHanded,e=>t.leftHanded=e)),r.appendChild(o(`Show FPS`,()=>t.showFps,e=>t.showFps=e));let s=Q(`div`,`set-row seg-row`);s.appendChild($(`span`,`set-lbl`,`Graphics`));let c=Q(`div`,`seg`);for(let e of[`auto`,`low`,`medium`,`high`]){let n=Q(`button`,`seg-b`+(t.quality===e?` on`:``));n.type=`button`,n.textContent=e[0].toUpperCase()+e.slice(1),n.addEventListener(`click`,()=>{P.click(),t.quality=e;for(let e of Array.from(c.children))e.classList.toggle(`on`,e===n);i()}),c.appendChild(n)}s.appendChild(c),r.appendChild(s);let l=Q(`div`,`save-tools`);l.appendChild($(`div`,`set-sub`,`Your progress`)),l.appendChild($(`p`,`set-help`,`Progress saves on this device. Copy your save code to keep it safe or move it to another device.`));let d=Q(`div`,`btn-row wrap`);d.appendChild(e6(`Copy save code`,`blue`,()=>this.copySave(),`copy`)),d.appendChild(e6(`Load save code`,`blue`,()=>this.loadSave(),`retry`)),d.appendChild(e6(`Reset`,`pink`,async()=>{await this.confirm(`Reset progress?`,`This deletes all your stars, confetti and upgrades on this device. It cannot be undone.`,`Reset`)&&(u.reset(),this.h.saveReplaced(),this.toast(`Progress reset.`),this.openSettings(`settings`))})),l.appendChild(d),r.appendChild(l),r.appendChild(e6(`Done`,`yellow big`,()=>this.closeSettings(),`check`)),n.appendChild(r),this.mount(`settings`,n)}closeSettings(){switch(this.settingsReturn){case`pause`:this.openPause(this.pauseDef);break;case`map`:this.openMap();break;case`workshop`:this.openWorkshop();break;case`results`:this.lastResult?this.openResults(this.lastResult):this.openMap();break;default:this.openTitle()}}copySave(){let e=u.exportCode(),t=()=>this.toast(`Save code copied!`);try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(e).then(t,()=>this.showCode(e));return}}catch{}this.showCode(e)}showCode(e){let t=Q(`div`,`modal-back`),n=Q(`div`,`panel modal`);n.appendChild($(`h2`,``,`Your save code`)),n.appendChild($(`p`,`modal-text`,`Select it all and copy it somewhere safe.`));let r=Q(`textarea`,`code`);r.value=e,r.readOnly=!0,n.appendChild(r);let i=Q(`div`,`btn-row`);i.appendChild(e6(`Done`,`yellow`,()=>t.remove())),n.appendChild(i),t.appendChild(n),this.overlay.appendChild(t),setTimeout(()=>{r.focus(),r.select()},50)}loadSave(){let e=Q(`div`,`modal-back`),t=Q(`div`,`panel modal`);t.appendChild($(`h2`,``,`Load a save code`)),t.appendChild($(`p`,`modal-text`,`Paste a code that starts with POPSTORM1. It replaces the progress on this device.`));let n=Q(`textarea`,`code`);n.placeholder=`POPSTORM1:…`,t.appendChild(n);let r=Q(`div`,`btn-row`);r.appendChild(e6(`Cancel`,`ghost`,()=>e.remove())),r.appendChild(e6(`Load`,`yellow`,()=>{u.importCode(n.value)?(e.remove(),this.h.saveReplaced(),this.toast(`Save loaded!`),this.openSettings(`settings`)):(P.deny(),this.toast(`That code didn't work. Check that you copied all of it.`,3e3))})),t.appendChild(r),e.appendChild(t),this.overlay.appendChild(e)}},d6=1/60;function f6(e){let t=(t,n)=>!n||!t?null:(t===`needle`||t===`frost`)&&e.gear[t]?.owned?t:null;return{podL:t(e.loadout.podL,!!e.flags.podL),podR:t(e.loadout.podR,!!e.flags.podR),backpack:!!e.flags.backpack&&e.loadout.backpack===`missile`&&!!e.gear.missile?.owned}}var p6=class{constructor(e){this.w=new Ct,this.state=`menu`,this.runner=null,this.def=null,this.touch=ie(),this.acc=0,this.last=0,this.time=0,this.ptime=0,this.frame=0,this.hitStop=0,this.endT=0,this.endCleared=!1,this.attractT=0,this.slow=1,this.slowT=0,this.bot=!1,this.botSpeed=1,this.drag={x:0,z:0},this.wasPortrait=!0,this.theme=`meadow`,this.loop=e=>{requestAnimationFrame(this.loop);let t=this.last?e-this.last:16.7;this.last=e;let n=Math.min(Math.max(t,0)/1e3,.1);this.time+=n,this.frame++,re.pollGamepad(),re.takePause()&&(this.state===`play`?this.pause():this.state===`paused`&&this.ui.current===`pause`&&this.resume());let r=this.state===`paused`;this.state===`play`||this.state===`ending`?this.updatePlay(n):this.state===`menu`&&this.updateMenu(n),r||(this.ptime+=n*(this.slowT>0?Math.max(this.slow,.6):1));let i=Math.min(1,this.acc/d6);this.r.update(r?0:n,this.time,!r);let a=this.w.heroActive||this.state===`menu`;this.r.ent.sync(this.w,i,this.time,r?0:n,a),r||(this.fx.beginFrame(),this.fx.ambient(this.w,this.frame));let o=this.r.ent.heroPos;this.r.pn.update(this.ptime,o.x,o.y,o.z),this.r.pa.update(this.ptime,o.x,o.y,o.z),this.r.render(t),this.r.labels.update(r?0:n),this.state!==`menu`&&this.hud.update(this.w,this.runner,r?0:n,this.r.fps)};let t=e.querySelector(`canvas`),n=e.querySelector(`#touch`),r=e.querySelector(`#labels`);this.r=new _3(t,r,this.touch),this.wasPortrait=this.r.cssW<this.r.cssH,this.fx=new o3(this.r.pn,this.r.pa,this.r.ent,this.r.labels,{shake:e=>this.r.addShake(e),hitStop:e=>{this.hitStop=Math.max(this.hitStop,e)},vibrate:e=>ae(e,u.data.settings.vibrate)}),this.hud=new s6(e,{pause:()=>this.pause(),dash:()=>re.pressDash(),special:()=>re.pressSpecial()}),this.ui=new u6(e,{play:e=>this.startStage(e),resume:()=>this.resume(),restart:()=>{this.def&&this.startStage(this.def.id)},quitToMap:()=>this.toMenu(!0),settingsChanged:()=>this.applySettings(),saveReplaced:()=>{this.applySettings(),this.r.ent.setLoadout(f6(u.data))},fullscreen:()=>this.fullscreen(),canFullscreen:()=>!!document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1,isTouch:()=>this.touch}),re.attach(n),this.r.onResize=()=>this.onResize(),this.r.topInsetFn=()=>this.hud.topInset(),this.w.setBounds(this.r.bounds),this.w.heroActive=!1,this.w.reset(7,4),this.applySettings(),this.setTheme(`meadow`),this.r.ent.setLoadout(f6(u.data)),this.fx.silent=!0,u.onExternalLoad=()=>{this.applySettings(),this.r.ent.setLoadout(f6(u.data)),this.ui.current===`map`?this.ui.openMap():this.ui.current===`workshop`&&this.ui.openWorkshop()},document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.state===`play`&&this.pause(),P.suspend()):(P.resume(),this.last=0)}),window.addEventListener(`blur`,()=>{this.state===`play`&&!this.bot&&this.pause()});let i=()=>P.unlock();window.addEventListener(`pointerdown`,i,{passive:!0}),window.addEventListener(`keydown`,i),P.playSong(`menu`)}run(){let e=new URLSearchParams(location.search),t=e.get(`autoplay`);this.bot=e.get(`bot`)===`1`,this.botSpeed=Math.max(1,Math.min(8,Number(e.get(`speed`))||1)),e.get(`rich`)===`1`&&this.debugRich(),t&&T(t)?this.startStage(t):this.ui.openTitle(),requestAnimationFrame(this.loop)}debugRich(){let e=u.data;e.confetti=Math.max(e.confetti,2e4),e.pins=Math.max(e.pins,5),e.flags.workshop=e.flags.podL=e.flags.podR=e.flags.backpack=!0;for(let t of[`needle`,`frost`,`missile`])e.gear[t]||(e.gear[t]={owned:!0,nodes:{},path:`A`});e.loadout.podL||(e.loadout.podL=`needle`),e.loadout.podR||(e.loadout.podR=`frost`),e.loadout.backpack||(e.loadout.backpack=`missile`)}applySettings(){let e=u.data.settings;P.setVolumes(e.music,e.sfx),this.r.shakeScale=e.shake,this.r.setQuality(e.quality),this.fx.quality=this.r.fxQuality(),this.hud.showFps=e.showFps,this.hud.root.classList.toggle(`lefty`,e.leftHanded)}setTheme(e){this.theme=e,this.r.setTheme(e)}fullscreen(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:`hide`}).catch(()=>this.ui.toast(`Full screen isn't available here.`))}catch{this.ui.toast(`Full screen isn't available here.`)}}onResize(){let e=this.r.bounds;this.w.setBounds(e);let t=this.w.boss;t&&(t.rehome(e),t.x=Math.max(-e.halfW,Math.min(e.halfW,t.x)));let n=this.r.cssW<this.r.cssH;if(n!==this.wasPortrait){this.wasPortrait=n;for(let e of this.w.eshots.items)e.alive=!1;this.state===`play`&&!this.bot&&this.pause()}}startStage(e){let t=T(e);if(!t)return;this.def=t;let n=u.data,r=Et(n,e);r.plays++,u.save();let i=this.w;i.heroActive=!0,i.weapons.firing=!0,this.hud.setup(t,i.hero.maxHearts,this.touch,n.settings.leftHanded),this.hud.show(!0),this.r.refit(),i.setBounds(this.r.bounds),i.reset(t.seed,4),i.weapons.configure(n.loadout,n.gear),i.breezeMul=t.breezeMul??1,i.noFail=!!t.noFail,i.goldenGivesPin=!r.golden,this.runner=new E3(t,this.touch);let a=w4(e);a!==this.theme&&this.setTheme(a),this.r.pn.clear(),this.r.pa.clear(),this.r.labels.clear(),this.r.ent.setLoadout(f6(n)),this.fx.silent=!1,this.ui.hide(),this.state=`play`,this.acc=0,this.hitStop=0,this.slow=1,this.slowT=0,re.enabled=!0,re.clear(),P.playSong(t.music)}pause(){this.state===`play`&&(this.state=`paused`,re.enabled=!1,re.clear(),this.ui.openPause(this.def))}resume(){this.state===`paused`&&(this.ui.hide(),this.state=`play`,re.enabled=!0,re.clear(),this.last=0)}toMenu(e){this.state=`menu`,re.enabled=!1,this.hud.show(!1),this.r.refit(),this.w.heroActive=!1,this.w.reset(11,4),this.w.weapons.configure(u.data.loadout,u.data.gear),this.fx.silent=!0,this.r.labels.clear(),P.playSong(`menu`),e&&this.ui.openMap()}beginEnding(e){this.state=`ending`,this.endCleared=e,re.enabled=!1,re.clear();let t=this.w,n=t.hero;if(e){let e=this.def?.type===`bonus`;this.hud.showBanner(e?`TIME'S UP!`:`STAGE CLEAR!`,``,`clear`,3),n.iframes=99,this.endT=2.2,P.victory(),P.playSong(`none`),this.fx.confetti(n.x,n.z-3,40)}else{let e=t.failed===`breeze`;this.hud.showBanner(e?`OUT OF BREEZE!`:`OUT OF HEARTS!`,e?`Too many balloons got past you`:`Try a new loadout in the Workshop!`,`warn`,3),this.endT=2.4,this.slow=.45,this.slowT=1.6,P.fail(),P.playSong(`none`);for(let e=0;e<26;e++){let e=L.range(0,Math.PI*2),t=L.range(2,7);this.r.pn.emit(n.x,.6,n.z,Math.sin(e)*t,L.range(0,3),Math.cos(e)*t,.9,0xffffff,1.4,Z.puff,0,2.5)}t.heroActive=!1}}finish(){let e=this.def,t=this.w,n=t.stats,r=u.data,i=this.endCleared,a=Et(r,e.id),o=[a.stars[0],a.stars[1],a.stars[2]],s={cleared:i,stats:n,hearts:t.hero.hearts},c=e.stars.map(e=>Tt(e,s)),l=i&&!a.cleared,d=i?e.clearBonus*(l?2:1):0,f=n.pins;l&&e.type===`boss`&&(f+=1);let p=o.every(Boolean);for(let e=0;e<3;e++)c[e]&&(a.stars[e]=!0);!p&&a.stars.every(Boolean)&&(f+=1),i&&(a.cleared=!0),n.goldens>0&&(a.golden=!0),n.total>0&&(a.bestPct=Math.max(a.bestPct,n.popped/n.total));let m=Math.floor(n.confetti)+d;r.confetti+=m,r.totalConfetti+=m,r.totalPops+=n.popped,r.pins+=f;let h=l?cn(r,e.id):[];u.save();let g={def:e,cleared:i,failReason:i?``:t.failed||`hearts`,starsNow:c,starsBefore:o,popped:n.popped,total:n.total,maxCombo:n.maxCombo,goldens:n.goldens,rescued:n.rescued,cargoTotal:n.cargoTotal,popConfetti:Math.floor(n.confetti),clearBonus:d,firstClear:l,pins:f,unlocks:h,bossTime:n.bossTime};this.toMenu(!1),this.r.ent.setLoadout(f6(r)),this.ui.openResults(g),this.bot&&(window.__popstormResult=g)}updatePlay(e){let t=this.w,n=t.control,[r,i]=re.consumeDrag();if((r||i)&&this.state===`play`){let e=1.2*u.data.settings.sensitivity;this.r.dragToWorld(r*e,i*e,t.hero.tx,t.hero.tz,this.drag),n.dragX+=this.drag.x,n.dragZ+=this.drag.z}let[a,o]=re.axis();if(n.ax=this.state===`play`?a:0,n.az=this.state===`play`?o:0,re.takeDash()&&this.state===`play`&&(n.dash=!0),re.takeSpecial()&&this.state===`play`&&(n.special=!0),re.gpAimX||re.gpAimY?(n.aimMode=`dir`,n.aimX=re.gpAimX,n.aimZ=re.gpAimY):n.aimMode=`auto`,this.hitStop>0){this.hitStop-=e*1e3;return}this.slowT>0&&(this.slowT-=e,this.slowT<=0&&(this.slow=1)),this.acc+=e*this.slow*this.botSpeed;let s=0,c=6*this.botSpeed;for(;this.acc>=d6&&s<c;)if(this.acc-=d6,s++,this.bot&&this.state===`play`&&this.botControl(),this.state===`play`&&this.runner.update(t,d6),t.step(d6),this.drainEvents(),this.state===`play`)t.failed?this.beginEnding(!1):this.runner.done&&!t.boss&&this.beginEnding(!0);else if(this.state===`ending`&&(this.endT-=d6,this.endT<=0)){this.finish();return}s>=c&&(this.acc=0);let l=t.hero;this.state===`play`&&l.special>=1&&!l.specialReadyShown&&(l.specialReadyShown=!0,u.data.flags.tipSpecial||(u.data.flags.tipSpecial=!0,this.hud.showTip(this.touch?`Your Quill Storm is ready! Tap STORM!`:`Your Quill Storm is ready! Press E!`,4)))}drainEvents(){let e=this.w;for(let t of e.events)switch(this.fx.handle(t,e),t.type){case`banner`:this.hud.showBanner(t.text,t.sub,t.style);break;case`tip`:this.hud.showTip(t.text,t.dur);break;case`heroHit`:t.shield||this.hud.hurt();break;case`bossDefeated`:this.slow=.4,this.slowT=1.1}e.events.length=0}updateMenu(e){let t=this.w;this.acc+=e;let n=0;for(;this.acc>=d6&&n<4;){this.acc-=d6,n++;let e=t.hero;if(e.px=e.x,e.pz=e.z,e.x=Math.sin(this.time*.45)*t.bounds.halfW*.4,e.z=t.heroStartZ()+Math.sin(this.time*.7)*.8,e.tx=e.x,e.tz=e.z,e.vx=(e.x-e.px)/d6,e.vz=(e.z-e.pz)/d6,e.tilt+=(-e.vx*.035-e.tilt)*.1,this.attractT-=d6,this.attractT<=0&&t.balloons.count<12){this.attractT=L.range(.7,1.5);let e=L.chance(.12)?`nester`:L.chance(.08)?`gift`:`bobber`;t.spawnBalloon(e,L.range(-.8,.8),-1.15,{move:`drift`,nvz:.11,a:.06,b:1.3,c:L.range(0,6)})}t.step(d6);for(let e of t.events)e.type!==`banner`&&e.type!==`tip`&&this.fx.handle(e,t);t.events.length=0,t.breeze=100}n>=4&&(this.acc=0)}botControl(){let e=this.w,t=e.hero,n=e.control,r=0,i=-1e9;for(let t of e.balloons.items){if(!t.alive||t.rise>0)continue;let e=t.z+(t.contact?-6:0);e>i&&(i=e,r=t.x)}e.boss&&!e.boss.defeated&&(r=e.boss.x);let a=(r-t.x)*.08,o=(e.heroStartZ()-t.z)*.05,s=1e9,c=0,l=0;for(let n of e.eshots.items){if(!n.alive)continue;let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r);n.kind===`ring`&&(i=Math.abs(i-n.r)),i<s&&(s=i,c=e,l=r)}for(let n of e.balloons.items){if(!n.alive||!n.contact)continue;let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r)-n.r;i<s&&(s=i,c=e,l=r)}if(s<3.5){let e=Math.hypot(c,l)||1;a+=c/e*.35,o+=l/e*.25,s<1.4&&(n.dash=!0)}n.dragX=a,n.dragZ=o,t.special>=1&&(n.special=!0)}};async function m6(){await Promise.all([[`Fredoka`,e,`400`],[`Fredoka`,t,`600`],[`Fredoka`,n,`700`],[`Lilita One`,r,`400`]].map(async([e,t,n])=>{try{let r=new FontFace(e,`url(${t})`,{weight:n,display:`swap`});await r.load(),document.fonts.add(r)}catch{}}))}function h6(e){let t=document.getElementById(`boot`);if(!t)return;t.classList.add(`err`),t.innerHTML=``;let n=document.createElement(`b`);n.textContent=`Oops! The game hit a snag.`;let r=document.createElement(`p`);r.textContent=e;let i=document.createElement(`button`);i.className=`btn yellow`,i.textContent=`Reload`,i.addEventListener(`click`,()=>location.reload()),t.append(n,r,i),t.style.display=``}function g6(){try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}var _6=!1;function v6(e){if(!_6){_6=!0;try{u.load(e);let t=new p6(document.getElementById(`app`));t.run(),window.__popstorm=t,document.getElementById(`boot`)?.remove(),u.attachCloud()}catch(e){console.error(e),h6(e instanceof Error?e.message:String(e))}}}(async function(){if(window.addEventListener(`error`,e=>{_6||h6(e.message||`Unknown error`)}),!g6()){h6(`This game needs WebGL (3D graphics), which this browser has turned off. Try another browser or device.`);return}await Promise.race([m6(),new Promise(e=>setTimeout(e,2e3))]);let e=window.claude?.hot;e?.ready?e.ready(e=>v6(e)):v6(e?.data??{})})();
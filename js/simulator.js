(()=>{
const $=s=>document.querySelector(s),sim=$("#sim");if(!sim)return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const STEPS=[1,5,10,25,50,75,100],BAKE=1.5,FIX=4.25,ALARM_AFTER=.9;
const cv=$("#cv"),ctx=cv.getContext("2d"),stage=$("#stage"),sl=$("#slider");
const el={av:$("#mAv"),lat:$("#mLat"),dot:$("#aDot"),txt:$("#aTxt"),op:$("#oldP"),np:$("#newP"),nn:$("#nNew"),sv:$("#slV"),log:$("#slog")};
let S,col={},A={},W=0,H=0,dpr=1,parts=[],acc=0,raf=0,last=0,vis=false;
const set=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function reset(){S={live:0,target:0,idx:-1,good:-1,run:false,phase:"idle",bake:0,fault:false,fAge:0,fT:0,fired:false,aT:-9,t:0,av:99.99,lat:118,log:[]};parts=[];sl.value=0;log("Ready. Start small, watch the alarms.","dim");ui()}
function log(m,c){S.log.unshift({t:S.t,m,c});if(S.log.length>7)S.log.length=7;el.log.replaceChildren(...S.log.map(e=>{const li=document.createElement("li");li.className=e.c;li.textContent=`t+${e.t.toFixed(1)}s  ${e.m}`;return li}))}
function next(){S.idx=S.good+1;if(S.idx>=STEPS.length){S.run=false;S.phase="done";S.target=100;log("✔ Migration complete: 100% on the dedicated fleet, 0 orders dropped","good");return}S.target=STEPS[S.idx];S.phase="ramp";log(`Shifting ${S.target}% of traffic to the dedicated fleet`,"dim")}
function run(){if(S.run)return;if(S.good===STEPS.length-1){reset()}S.run=true;log("Starting migration in small steps, with bake time at each.","dim");next()}
function inject(){if(S.fault)return;S.fault=true;S.fAge=0;S.fT=0;S.fired=false;
 if(S.live<=.5)log("Fault injected. No traffic there yet, so there is no customer impact. That's why we start small.","warn");else log("Fault injected: 8% of new-fleet requests are failing","bad")}
function fire(){S.fired=true;S.aT=S.t;S.target=0;log("ALARM: new-fleet error rate above threshold","bad");log("Rolling back traffic to 0% automatically","warn");log("Failed requests were retried on the healthy fleet, so no orders were dropped","good")}
function fix(){S.fault=false;S.fired=false;log("Bad host replaced. Alarm cleared.","good");if(S.run)next()}
function tick(dt){
 S.t+=dt;S.live+=(S.target-S.live)*Math.min(1,dt*2.2);if(Math.abs(S.target-S.live)<.05)S.live=S.target;
 if(S.fault){S.fAge+=dt;if(S.fired&&S.live<=.5&&S.target>.5)S.fired=false;
  if(!S.fired&&S.live>.5){S.fT+=dt;if(S.fT>=ALARM_AFTER)fire()}else if(S.live<=.5)S.fT=0;
  if(S.fAge>=FIX)fix()}
 if(S.run&&!S.fault){
  if(S.phase==="ramp"&&Math.abs(S.live-S.target)<.5){S.phase="bake";S.bake=0}
  else if(S.phase==="bake"){S.bake+=dt;if(S.bake>=BAKE){log(`Baked ${S.target}%: alarms green`,"good");S.good=S.idx;next()}}}
 const bad=S.fault&&S.live>.5;
 S.av+=((bad?99.99-S.live/100*4:99.99)-S.av)*Math.min(1,dt*4);S.lat+=((bad?118+S.live*1.1:118)-S.lat)*Math.min(1,dt*4);
 const rate=RM?10:46;acc+=dt*rate;while(acc>=1){acc--;const nw=Math.random()<S.live/100;parts.push({r:nw?"n":"o",t:0,bad:nw&&bad&&Math.random()<.6})}
 ui()}
function ui(){
 set(el.av,S.av.toFixed(2)+"%");el.av.parentElement.classList.toggle("bad",S.av<99.95);set(el.lat,Math.round(S.lat)+" ms");
 const nw=Math.round(S.live);set(el.np,nw+"%");set(el.op,(100-nw)+"%");el.nn.classList.toggle("fault",S.fault&&S.live>.5);
 let st="g",tx="All green";if(S.fault&&S.fired){if(S.t-S.aT<.7){st="a";tx="ALARM"}else if(S.live>.5){st="w";tx="Rolling back"}else{st="a";tx="ALARM"}}
 el.dot.className="ad "+st;set(el.txt,tx);
 if(document.activeElement!==sl)sl.value=Math.round(S.target);set(el.sv,Math.round(S.target)+"%")}
function bez(p0,c,p2,t){const u=1-t;return[u*u*p0.x+2*u*t*c.x+t*t*p2.x,u*u*p0.y+2*u*t*c.y+t*t*p2.y]}
function route(k){const p0=A.cu,p2=A[k];return[p0,{x:(p0.x+p2.x)/2,y:p0.y},p2]}
function draw(dt){
 ctx.clearRect(0,0,W,H);if(!A.cu)return;const bad=S.fault&&S.live>.5,f=S.live/100;
 [["o",1-f,col.grey],["n",f,bad?col.err:col.teal]].forEach(([k,w,c])=>{const[p0,c1,p2]=route(k);ctx.beginPath();ctx.moveTo(p0.x,p0.y);ctx.quadraticCurveTo(c1.x,c1.y,p2.x,p2.y);ctx.lineWidth=1+4*w;ctx.globalAlpha=.15+.5*w;ctx.strokeStyle=c;ctx.stroke()});
 ctx.globalAlpha=1;
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];let x,y,c;
  if(p.r==="y"){p.u+=dt*1.5;if(p.u>=1){parts.splice(i,1);continue}x=p.x+(A.o.x-p.x)*p.u;y=p.y+(A.o.y-p.y)*p.u;c=col.orange}
  else{p.t+=dt*.55;if(p.t>=1){parts.splice(i,1);continue}const[p0,c1,p2]=route(p.r==="n"?"n":"o");[x,y]=bez(p0,c1,p2,p.t);c=p.r==="n"?(p.bad?col.err:col.teal):col.grey;
   if(p.bad&&p.t>.55){p.r="y";p.x=x;p.y=y;p.u=0}}
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,2.6,0,6.3);ctx.fill()}}
function size(){dpr=window.devicePixelRatio||1;W=stage.clientWidth;H=stage.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const s=stage.getBoundingClientRect(),q=(sel,side)=>{const r=$(sel).getBoundingClientRect();return{x:(side==="r"?r.right:r.left)-s.left,y:r.top+r.height/2-s.top}};
 A={cu:q(".sn.cu","r"),old:q(".sn.old","l"),n:q(".sn.nw","l")};A.o=A.old;A.new=A.n;draw(0)}
function colors(){const cs=getComputedStyle(sim),g=v=>cs.getPropertyValue(v).trim();col={grey:g("--text-faint")||"#6b7790",teal:g("--accent-3"),err:g("--err"),orange:g("--accent-2")}}
function loop(ts){if(!vis||document.hidden){raf=0;return}const dt=Math.min(.05,(ts-last)/1000);last=ts;tick(dt);draw(dt);raf=requestAnimationFrame(loop)}
function start(){if(!raf&&vis&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
$("#bRun").onclick=run;$("#bFault").onclick=inject;$("#bReset").onclick=reset;
sl.addEventListener("input",()=>{const v=+sl.value;if(S.run){S.run=false;S.phase="idle";log("Auto-run paused: manual control","dim")}if(Math.abs(v-S.target)>30)log("Big jump. Shift traffic in small steps so problems stay small.","warn");S.target=v});
addEventListener("themechange",()=>{colors();draw(0)});
new ResizeObserver(size).observe(stage);document.fonts&&document.fonts.ready.then(size);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;start()}).observe(sim);document.addEventListener("visibilitychange",start);
colors();reset();size();
})();

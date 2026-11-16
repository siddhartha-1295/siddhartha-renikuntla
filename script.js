// (()=>{
// const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
// const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement;
// $("#yr").textContent=new Date().getFullYear();
// // theme
// $("#theme").onclick=()=>{const l=root.classList.toggle("light");try{localStorage.setItem("sr-theme",l?"light":"dark")}catch(e){}dispatchEvent(new Event("themechange"))};
// // menu
// const mb=$("#burger"),mn=$("#menu"),cm=()=>{mn.classList.remove("open");mb.setAttribute("aria-expanded","false")};
// mb.onclick=()=>mb.setAttribute("aria-expanded",mn.classList.toggle("open"));
// $$("a",mn).forEach(a=>a.onclick=cm);addEventListener("keydown",e=>{if(e.key==="Escape")cm()});
// // scroll: progress bar, nav blur
// const bar=$("#bar"),nav=$("nav.top");let tk=false;
// addEventListener("scroll",()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const h=root.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;nav.classList.toggle("s",scrollY>20);tk=false})},{passive:true});
// // reveal + stagger
// const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}}),{threshold:.12});
// $$(".rv").forEach((el,i)=>{if(!el.style.getPropertyValue("--i"))el.style.setProperty("--i",i%4);ro.observe(el)});
// // active nav link
// const links=$$("#menu a:not(.pill)");
// new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe&&["about","journey","how","work"].forEach(id=>{new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+id))}),{rootMargin:"-45% 0px -50% 0px"}).observe($("#"+id))});
// // glow follows cursor
// const hero=$("#hero");if(!RM)hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--gx",e.clientX-r.left+"px");hero.style.setProperty("--gy",e.clientY-r.top+"px")});
// // stats count-up
// const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);const b=e.target,n=+b.dataset.n,d=+b.dataset.d||0,p=b.dataset.p||"",s=b.dataset.s||"";if(RM)return;const t0=performance.now();(function f(t){const k=Math.min((t-t0)/1200,1),v=n*(1-Math.pow(1-k,3));b.textContent=p+v.toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
// $$("[data-n]").forEach(b=>so.observe(b));
// // rotator
// const rot=$("#rot"),ph=["reliable systems at scale","Tier-1 APIs","zero-downtime migrations","AI agents for engineers","products customers love"],h1=rot.parentElement;
// function fit(){h1.style.minHeight="";const o=rot.textContent;let m=0;ph.forEach(p=>{rot.textContent=p;m=Math.max(m,h1.offsetHeight)});rot.textContent=o;h1.style.minHeight=m+"px"}
// fit();addEventListener("resize",fit);document.fonts&&document.fonts.ready.then(fit);
// if(!RM){let i=0,vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);setInterval(()=>{if(!vis||document.hidden)return;rot.classList.add("o");setTimeout(()=>{i=(i+1)%ph.length;rot.textContent=ph[i];rot.classList.remove("o")},350)},2800)}
// // timeline accordion
// $$(".ch .hd").forEach(b=>b.onclick=()=>{const c=b.closest(".ch"),o=c.classList.toggle("open");b.setAttribute("aria-expanded",o)});
// // tabs
// const tabs=$$(".tab");tabs.forEach((t,i)=>{t.onclick=()=>sel(i);t.onkeydown=e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const j=(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;sel(j);tabs[j].focus()}}});
// function sel(i){tabs.forEach((t,j)=>{t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=i!==j})}
// // work filter
// $$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("#cases>article").forEach(a=>a.hidden=b.dataset.f!=="all"&&a.dataset.cat!==b.dataset.f)});
// // copy email
// const cp=$("#copy");cp.onclick=()=>{const t=cp.dataset.email;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{}).finally(()=>{cp.textContent="Copied ✓";setTimeout(()=>cp.textContent=t+" · click to copy",1500)})};

// // dialog helper
// const SR=window.SR={openDialog(d,t){d._o=t||document.activeElement;d.showModal();document.body.style.overflow="hidden"},closeDialog(d){d.close()}};
// $$("dialog").forEach(d=>{d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-close]"))SR.closeDialog(d)});d.addEventListener("close",()=>{document.body.style.overflow="";d._o&&d._o.focus&&d._o.focus()})});
// $$("[data-open]").forEach(b=>b.onclick=e=>{e.preventDefault();SR.openDialog($("#"+b.dataset.open),b)});
// $("#full").addEventListener("click",()=>setTimeout(()=>$("#journey").scrollIntoView({behavior:RM?"auto":"smooth"}),50));
// // journey thread
// const tl=$(".tl"),cr=$("#cr"),chs=$$(".ch");let curI=-1,tk2=false;
// function thread(){const t=$(".tl-thread").getBoundingClientRect(),line=innerHeight*.45;
//  tl.style.setProperty("--thread",Math.max(0,Math.min(t.height,line-t.top))+"px");
//  let k=0;chs.forEach((c,i)=>{if(c.getBoundingClientRect().top<=line)k=i});
//  if(line<chs[0].getBoundingClientRect().top)k=-1;
//  if(k!==curI){curI=k;chs.forEach((c,i)=>c.classList.toggle("cur",i===k));if(k>=0){cr.textContent=chs[k].dataset.icon;cr.classList.remove("sw");void cr.offsetWidth;cr.classList.add("sw")}}}
// const tq=()=>{if(tk2)return;tk2=true;requestAnimationFrame(()=>{thread();tk2=false})};
// addEventListener("scroll",tq,{passive:true});addEventListener("resize",tq);
// $$(".ch .bd").forEach(b=>b.addEventListener("transitionend",tq));$$(".ch .hd").forEach(b=>b.addEventListener("click",()=>setTimeout(tq,450)));
// thread();

// // design docs
// $$("[data-doc]").forEach(b=>b.onclick=()=>{const t=$("#"+b.dataset.doc),body=$("#docBody");body.replaceChildren(t.content.cloneNode(true));$$("[data-goto]",body).forEach(g=>g.addEventListener("click",()=>setTimeout(()=>$("#"+g.dataset.goto).scrollIntoView({behavior:RM?"auto":"smooth",block:"center"}),50)));SR.openDialog($("#doc"),b)});
// })();
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement;
$("#yr").textContent=new Date().getFullYear();
// theme
$("#theme").onclick=()=>{const l=root.classList.toggle("light");try{localStorage.setItem("sr-theme",l?"light":"dark")}catch(e){}dispatchEvent(new Event("themechange"))};
// menu
const mb=$("#burger"),mn=$("#menu"),cm=()=>{mn.classList.remove("open");mb.setAttribute("aria-expanded","false")};
mb.onclick=()=>mb.setAttribute("aria-expanded",mn.classList.toggle("open"));
$$("a",mn).forEach(a=>a.onclick=cm);addEventListener("keydown",e=>{if(e.key==="Escape")cm()});
// scroll: progress bar, nav blur
const bar=$("#bar"),nav=$("nav.top");let tk=false;
addEventListener("scroll",()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const h=root.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;nav.classList.toggle("s",scrollY>20);tk=false})},{passive:true});
// reveal + stagger
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach((el,i)=>{if(!el.style.getPropertyValue("--i"))el.style.setProperty("--i",i%4);ro.observe(el)});
// active nav link
const links=$$("#menu a:not(.pill)");
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe&&["about","journey","how","work"].forEach(id=>{new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+id))}),{rootMargin:"-45% 0px -50% 0px"}).observe($("#"+id))});
// glow follows cursor
const hero=$("#hero");if(!RM)hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--gx",e.clientX-r.left+"px");hero.style.setProperty("--gy",e.clientY-r.top+"px")});
// stats count-up
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);const b=e.target,n=+b.dataset.n,d=+b.dataset.d||0,p=b.dataset.p||"",s=b.dataset.s||"";if(RM)return;const t0=performance.now();(function f(t){const k=Math.min((t-t0)/1200,1),v=n*(1-Math.pow(1-k,3));b.textContent=p+v.toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$("[data-n]").forEach(b=>so.observe(b));
// rotator
const rot=$("#rot"),ph=["reliable systems at scale","Tier-1 APIs","zero-downtime migrations","AI agents for engineers","products customers love"],h1=rot.parentElement;
function fit(){h1.style.minHeight="";const o=rot.textContent;let m=0;ph.forEach(p=>{rot.textContent=p;m=Math.max(m,h1.offsetHeight)});rot.textContent=o;h1.style.minHeight=m+"px"}
fit();addEventListener("resize",fit);document.fonts&&document.fonts.ready.then(fit);
if(!RM){let i=0,vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);setInterval(()=>{if(!vis||document.hidden)return;rot.classList.add("o");setTimeout(()=>{i=(i+1)%ph.length;rot.textContent=ph[i];rot.classList.remove("o")},350)},2800)}
// timeline accordion
$$(".ch .hd").forEach(b=>b.onclick=()=>{const c=b.closest(".ch"),o=c.classList.toggle("open");b.setAttribute("aria-expanded",o)});
// tabs
const tabs=$$(".tab");tabs.forEach((t,i)=>{t.onclick=()=>sel(i);t.onkeydown=e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const j=(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;sel(j);tabs[j].focus()}}});
function sel(i){tabs.forEach((t,j)=>{t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1;const pn=$("#"+t.getAttribute("aria-controls"));pn.hidden=i!==j;pn.style.display=i===j?"":"none"})}
sel(0);
// work filter
$$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("#cases>article").forEach(a=>a.hidden=b.dataset.f!=="all"&&a.dataset.cat!==b.dataset.f)});
// copy email
const cp=$("#copy");cp.onclick=()=>{const t=cp.dataset.email;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{}).finally(()=>{cp.textContent="Copied ✓";setTimeout(()=>cp.textContent=t+" · click to copy",1500)})};

// dialog helper
const SR=window.SR={openDialog(d,t){d._o=t||document.activeElement;d.showModal();document.body.style.overflow="hidden"},closeDialog(d){d.close()}};
$$("dialog").forEach(d=>{d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-close]"))SR.closeDialog(d)});d.addEventListener("close",()=>{document.body.style.overflow="";d._o&&d._o.focus&&d._o.focus()})});
$$("[data-open]").forEach(b=>b.onclick=e=>{e.preventDefault();SR.openDialog($("#"+b.dataset.open),b)});
$("#full").addEventListener("click",()=>setTimeout(()=>$("#journey").scrollIntoView({behavior:RM?"auto":"smooth"}),50));
// journey thread
const tl=$(".tl"),cr=$("#cr"),chs=$$(".ch");let curI=-1,tk2=false;
function thread(){const t=$(".tl-thread").getBoundingClientRect(),line=innerHeight*.45;
 tl.style.setProperty("--thread",Math.max(0,Math.min(t.height,line-t.top))+"px");
 let k=0;chs.forEach((c,i)=>{if(c.getBoundingClientRect().top<=line)k=i});
 if(line<chs[0].getBoundingClientRect().top)k=-1;
 if(k!==curI){curI=k;chs.forEach((c,i)=>c.classList.toggle("cur",i===k));if(k>=0){cr.textContent=chs[k].dataset.icon;cr.classList.remove("sw");void cr.offsetWidth;cr.classList.add("sw")}}}
const tq=()=>{if(tk2)return;tk2=true;requestAnimationFrame(()=>{thread();tk2=false})};
addEventListener("scroll",tq,{passive:true});addEventListener("resize",tq);
$$(".ch .bd").forEach(b=>b.addEventListener("transitionend",tq));$$(".ch .hd").forEach(b=>b.addEventListener("click",()=>setTimeout(tq,450)));
thread();

// design docs
$$("[data-doc]").forEach(b=>b.onclick=()=>{const t=$("#"+b.dataset.doc),body=$("#docBody");body.replaceChildren(t.content.cloneNode(true));$$("[data-goto]",body).forEach(g=>g.addEventListener("click",()=>setTimeout(()=>$("#"+g.dataset.goto).scrollIntoView({behavior:RM?"auto":"smooth",block:"center"}),50)));SR.openDialog($("#doc"),b)});
})();

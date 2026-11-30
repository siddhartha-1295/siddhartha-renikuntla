(()=>{
const $=s=>document.querySelector(s),d=$("#term"),out=$("#tout"),inp=$("#tin"),btn=$("#termBtn");if(!d)return;
const EMAIL=($("#copy")||{dataset:{}}).dataset.email||"you@example.com";
let hist=[],hi=0,welcomed=false;
const add=(l,cls)=>{const p=document.createElement("div");if(Array.isArray(l)){const a=document.createElement("a");a.href=l[1];a.textContent=l[0];a.target="_blank";a.rel="noopener";p.append(a)}else{p.textContent=l}if(cls)p.className=cls;out.append(p)};
const J=o=>JSON.stringify(o,null,2).split("\n");
const EXP=[{role:"Software Development Engineer",org:"Amazon (Cart)",period:"2025-present",highlights:["Tier-1 Cart APIs","Led fleet separation","0% order drop, 99.99% availability","AI skills, agents.md and steering files for on-call triage"]},{role:"Software Engineer",org:"Google (via Dematic)",period:"2024-2025",highlights:["Warehouse automation","99.5% uptime","7 min faster delivery"]},{role:"M.S. Computer Science",org:"Georgia State University",period:"2022-2024",highlights:["GPA 3.94","K-12 CS access research"]},{role:"Software Engineer Intern",org:"GNEISS.io",period:"Oct 2023-Jan 2024",highlights:["React and Spring Boot web app","5+ RESTful APIs"]},{role:"Java Full Stack Developer",org:"CVS Health (via Infosys)",period:"2020-2022",highlights:["Insurance processing systems","API latency 500ms to 300ms"]}];
const open=(id)=>{d.close();const t=$("#"+id);SR.openDialog(t,btn)};
const C={
 help:()=>["Commands: help, whoami, about, experience, impact, ai, skills, projects, contact, resume, tldr, demo, theme, clear, exit"],
 ai:()=>["AI in practice:","- agents.md: project context (tenets, rules, package knowledge)","- steering files: how an agent handles a kind of issue","- AI skills: reusable abilities, like on-call ticket triage","- spec-driven development for project tasks and code reviews","Estimated saving: ~150 min/week of repetitive on-call information gathering (~15 min x ~10 tickets)","Humans review and decide. Type demo for the migration simulator."],
 whoami:()=>["Siddhartha Renikuntla, Software Development Engineer at Amazon. I build reliable systems at scale."],
 about:()=>["2025-now  Amazon: Tier-1 Cart APIs","2024-2025 Google (via Dematic): warehouse automation","2022-2024 Georgia State: M.S. in Computer Science","2023-2024 GNEISS.io: software engineer intern","2020-2022 CVS Health (via Infosys): Java full stack"],
 experience:()=>J(EXP),
 impact:()=>["HTTP/1.1 200 OK","Content-Type: application/json",""].concat(J({availability:"99.99%",order_drop:"0%",business_supported:"$35M",api_speedup:"40% (500ms to 300ms)"})),
 skills:()=>["Languages: Java, JavaScript, TypeScript, Python, C++","Frameworks: Spring Boot, React, Angular, REST APIs","Cloud & data: AWS, Google Cloud, BigQuery, MySQL, MongoDB","AI & tooling: agents.md, steering files, AI skills, spec-driven development"],
 projects:()=>["Fleet separation (Amazon)","Pallet allocation (Google)",["ProFluencers demo","https://www.youtube.com/watch?v=2XrDH9Oxl1k"],["Enterprise Search","https://enterprise-search-2fde9.web.app/home"]],
 contact:()=>["Email: "+EMAIL,["LinkedIn","https://www.linkedin.com/in/siddhartha-renikuntla"]],
 resume:()=>[["Open resume (PDF)","assets/Siddhartha_Renikuntla_Resume.pdf"]],
 tldr:()=>{open("tldr")},demo:()=>{d.close();$("#sim").scrollIntoView({behavior:"smooth",block:"center"})},
 theme:()=>{$("#theme").click();return["Theme toggled."]},clear:()=>{out.replaceChildren()},exit:()=>{d.close()},
 pwd:()=>["/home/siddhartha/portfolio"],date:()=>[new Date().toString()],fun:()=>["It's not a bug. It's an undocumented migration step."],
 hire:()=>["Great call. Email: "+EMAIL],
};
const FILES={"experience.json":()=>J(EXP),"impact.json":C.impact,"readme.md":()=>["Hi! Try: help"]};
function run(raw){const line=raw.trim();if(!line)return;add("$ "+line,"d");hist.push(line);hi=hist.length;const[c,...a]=line.split(/\s+/),k=c.toLowerCase();let r;
 if(k==="cat"&&a[0]){const f=FILES[a[0].toLowerCase()];r=f?f():["cat: "+a[0]+": No such file"]}
 else if(k==="curl"&&a[0]==="/siddhartha/impact")r=C.impact();
 else if(k==="sudo"&&a.join(" ").toLowerCase()==="hire siddhartha")r=["[sudo] permission granted ✔","Email: "+EMAIL];
 else if(k==="echo")r=[a.join(" ")];
 else if(C[k]&&!["sudo","curl"].includes(k))r=C[k]();
 else r=["command not found - Type help"];
 (r||[]).forEach(l=>add(l));out.scrollTop=out.scrollHeight}
const VIS=["help","whoami","about","experience","impact","ai","skills","projects","contact","resume","tldr","demo","theme","clear","exit"];
inp.addEventListener("keydown",e=>{
 if(e.key==="`"){e.preventDefault();d.close();return}
 if(e.key==="Enter"){const v=inp.value;inp.value="";run(v)}
 else if(e.key==="ArrowUp"){e.preventDefault();if(hi>0)inp.value=hist[--hi]}
 else if(e.key==="ArrowDown"){e.preventDefault();hi=Math.min(hi+1,hist.length);inp.value=hist[hi]||""}
 else if(e.key==="Tab"){e.preventDefault();const m=VIS.filter(c=>c.startsWith(inp.value.toLowerCase()));if(m.length===1)inp.value=m[0]}});
function openT(){if(d.open)return;SR.openDialog(d,btn);if(!welcomed){welcomed=true;add("Welcome. Type 'help' to see commands.","c")}inp.focus()}
btn.onclick=openT;
addEventListener("keydown",e=>{if(e.key!=="`"||d.open)return;const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;e.preventDefault();openT()});
})();

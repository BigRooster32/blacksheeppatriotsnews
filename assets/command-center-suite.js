/* Black Sheep Patriot Media — Command Center controls */
(()=>{"use strict";
const boot=()=>{
 const home=document.getElementById("command-center-home");
 if(!home||home.dataset.bspmSuiteReady==="1")return;
 const welcome=home.querySelector(".command-welcome");
 const grid=home.querySelector(".command-preview-grid");
 if(!welcome||!grid)return;
 home.dataset.bspmSuiteReady="1";
 const ops=document.createElement("section");
 ops.className="bspm-opsbar";
 ops.setAttribute("aria-label","Network status and local clock");
 ops.innerHTML='<div class="bspm-opsbrand"><span class="bspm-opsdot" aria-hidden="true"></span><div><div class="bspm-opskicker">Independent newsroom • Ocean City, New Jersey</div><div class="bspm-opsname">BLACK SHEEP PATRIOT MEDIA NETWORK</div></div></div><div class="bspm-clock"><strong id="bspm-local-clock">--:--:--</strong><span id="bspm-local-date">Local time</span></div>';
 welcome.insertAdjacentElement("afterend",ops);
 const discovery=document.createElement("section");
 discovery.className="bspm-discovery";
 discovery.setAttribute("aria-label","Find a department");
 discovery.innerHTML='<div class="bspm-discovery-head"><div><h2>Find Your Desk</h2><p>Search the network or filter departments to get where you need to go.</p></div><label class="bspm-search"><span aria-hidden="true">⌕</span><input id="bspm-desk-search" type="search" placeholder="Search headlines, trackers, book, video…" autocomplete="off" aria-label="Search Command Center departments"></label></div><div class="bspm-filterrow" role="group" aria-label="Filter departments"><button class="bspm-filter" type="button" data-filter="all" aria-pressed="true">All Departments</button><button class="bspm-filter" type="button" data-filter="news" aria-pressed="false">News &amp; Research</button><button class="bspm-filter" type="button" data-filter="local" aria-pressed="false">Shore &amp; Community</button><button class="bspm-filter" type="button" data-filter="live" aria-pressed="false">Earth &amp; Live Data</button><button class="bspm-filter" type="button" data-filter="media" aria-pressed="false">Media &amp; Publishing</button><span class="bspm-results" id="bspm-result-count" aria-live="polite"></span></div><div class="bspm-empty" id="bspm-no-results">No departments match that search. Try a different keyword or choose All Departments.</div><div class="bspm-network-note"><span><strong>ONE NETWORK. MANY WINDOWS.</strong> Source-first reporting, original work, and local roots.</span><span>STURDY WE UP</span></div>';
 ops.insertAdjacentElement("afterend",discovery);
 const quick=document.createElement("nav");
 quick.className="bspm-quickbar";
 quick.setAttribute("aria-label","Featured shortcuts");
 quick.innerHTML='<a href="#news">◉ Top Headlines</a><a href="#earth">🌎 Earth Monitor</a><a href="#local">🌊 Shore Watch</a><a href="#banking">▤ Banking Investigation</a><a href="#celebration">🥂 New Year Celebration</a>';
 discovery.insertAdjacentElement("afterend",quick);
 const cards=[...grid.querySelectorAll("a.command-module")];
 const categories={
  "module-breaking":"news","module-media":"news","module-economy":"news",
  "module-earth":"live","module-rooster-si":"live",
  "module-local":"local","module-about":"local",
  "module-newyear":"media","module-book":"media","module-video":"media","module-newsletter":"media","module-sports":"media"
 };
 const normalize=v=>(v||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
 cards.forEach(card=>{
  const category=Object.keys(categories).find(cls=>card.classList.contains(cls));
  card.dataset.bspmCategory=category?categories[category]:"media";
  card.dataset.bspmSearch=normalize(card.innerText+" "+card.getAttribute("href"));
 });
 const search=discovery.querySelector("#bspm-desk-search");
 const buttons=[...discovery.querySelectorAll("[data-filter]")];
 let active="all";
 const update=()=>{
  const q=normalize(search.value);let count=0;
  cards.forEach(card=>{
   const matchCategory=active==="all"||card.dataset.bspmCategory===active;
   const matchQuery=!q||card.dataset.bspmSearch.includes(q);
   const show=matchCategory&&matchQuery;
   card.hidden=!show;if(show)count++;
  });
  discovery.querySelector("#bspm-result-count").textContent=count+" of "+cards.length+" workspaces";
  discovery.querySelector("#bspm-no-results").classList.toggle("is-visible",count===0);
 };
 buttons.forEach(button=>button.addEventListener("click",()=>{
  active=button.dataset.filter;
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  update();
 }));
 search.addEventListener("input",update);
 update();
 const clock=()=>{
  const now=new Date();
  const time=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",timeZone:"America/New_York",timeZoneName:"short"}).format(now);
  const date=new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"America/New_York"}).format(now);
  const t=document.getElementById("bspm-local-clock"),d=document.getElementById("bspm-local-date");
  if(t)t.textContent=time;if(d)d.textContent=date;
 };
 clock();window.setInterval(clock,1000);
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();

/* Command Center: individually designed rockets with distinct ignition and fireworks */
const rocketDesigns=[
 {name:"classic",shape:"polygon(50% 0%,64% 12%,75% 28%,79% 62%,100% 88%,70% 82%,50% 100%,30% 82%,0 88%,21% 62%,25% 28%,36% 12%)",colors:["#ffd36d","#fff2c0","#d96b2b"],accent:"#b97925",burst:"chrysanthemum"},
 {name:"comet",shape:"polygon(50% 0%,68% 18%,75% 48%,94% 75%,72% 78%,50% 100%,28% 78%,6% 75%,25% 48%,32% 18%)",colors:["#55d9ff","#d8fbff","#287fe8"],accent:"#167fa8",burst:"comet"},
 {name:"capsule",shape:"polygon(50% 0%,72% 13%,83% 35%,83% 73%,100% 91%,66% 84%,50% 100%,34% 84%,0 91%,17% 73%,17% 35%,28% 13%)",colors:["#76e3a1","#e1ffc0","#269b71"],accent:"#25875d",burst:"willow"},
 {name:"needle",shape:"polygon(50% 0%,59% 17%,64% 63%,100% 88%,65% 84%,50% 100%,35% 84%,0 88%,36% 63%,41% 17%)",colors:["#83caff","#fff0b0","#398bdf"],accent:"#2679b5",burst:"ring"},
 {name:"finned",shape:"polygon(50% 0%,66% 14%,72% 55%,100% 92%,65% 82%,50% 100%,35% 82%,0 92%,28% 55%,34% 14%)",colors:["#ff916b","#ffe18b","#df4c39"],accent:"#b74d30",burst:"double"},
 {name:"heavy",shape:"polygon(50% 0%,70% 11%,84% 31%,84% 70%,100% 88%,70% 82%,50% 100%,30% 82%,0 88%,16% 70%,16% 31%,30% 11%)",colors:["#e8ca77","#fff2c3","#8caedb"],accent:"#9a7839",burst:"goldrain"},
 {name:"storybook",shape:"polygon(50% 0%,73% 20%,78% 52%,100% 86%,69% 81%,50% 100%,31% 81%,0 86%,22% 52%,27% 20%)",colors:["#e6a8df","#ffe4f8","#9c7be8"],accent:"#9463bd",burst:"twinkle"},
 {name:"orbital",shape:"polygon(50% 0%,64% 9%,77% 26%,80% 62%,100% 89%,69% 82%,50% 100%,31% 82%,0 89%,20% 62%,23% 26%,36% 9%)",colors:["#78e4d1","#d6fff5","#659dff"],accent:"#298d91",burst:"orbit"},
 {name:"signal",shape:"polygon(50% 0%,61% 19%,67% 61%,100% 90%,66% 83%,50% 100%,34% 83%,0 90%,33% 61%,39% 19%)",colors:["#8dbbff","#e8f0ff","#ffd36d"],accent:"#547db8",burst:"star"},
 {name:"peony",shape:"polygon(50% 0%,69% 12%,81% 30%,83% 67%,100% 91%,70% 84%,50% 100%,30% 84%,0 91%,17% 67%,19% 30%,31% 12%)",colors:["#ff718d","#ffe08a","#70e5cf"],accent:"#c84d71",burst:"peony"},
 {name:"palm",shape:"polygon(50% 0%,62% 15%,69% 45%,100% 85%,68% 80%,50% 100%,32% 80%,0 85%,31% 45%,38% 15%)",colors:["#b99cff","#eee3ff","#f4c45f"],accent:"#8064bd",burst:"palm"},
 {name:"crossette",shape:"polygon(50% 0%,72% 18%,78% 44%,100% 88%,68% 82%,50% 100%,32% 82%,0 88%,22% 44%,28% 18%)",colors:["#ffd36d","#ff946f","#fff4d2"],accent:"#b87537",burst:"crossette"}
];
const rocketCss=document.createElement("style");
rocketCss.textContent=`
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{--rocket-a:#ffd36d;--rocket-b:#fff2c0;--rocket-c:#d96b2b;position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;box-sizing:border-box!important;min-height:292px!important;height:292px!important;padding:67px 22px 58px!important;margin:8px 4px 18px!important;overflow:visible!important;border:0!important;border-radius:0!important;clip-path:var(--rocket-shape)!important;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--rocket-a) 34%,transparent),transparent 58%),linear-gradient(110deg,rgba(255,255,255,.2),transparent 24%,rgba(255,255,255,.07) 52%,transparent 78%),linear-gradient(160deg,color-mix(in srgb,var(--rocket-accent) 88%,#fff 4%),#09182b 48%,color-mix(in srgb,var(--rocket-accent) 74%,#07101f))!important;box-shadow:none!important;filter:drop-shadow(0 10px 16px #000b) drop-shadow(0 0 9px color-mix(in srgb,var(--rocket-a) 28%,transparent))!important;transition:transform .28s ease,filter .28s ease!important;cursor:pointer!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:before{content:""!important;position:absolute!important;z-index:0!important;inset:5px 12% 17px!important;border:1px solid color-mix(in srgb,var(--rocket-b) 65%,transparent)!important;border-radius:48% 48% 24% 24% / 30% 30% 12% 12%!important;background:linear-gradient(90deg,rgba(255,255,255,.18),transparent 25%,rgba(255,255,255,.07) 55%,transparent 82%)!important;box-shadow:inset 0 0 24px rgba(255,255,255,.08),inset 0 0 42px color-mix(in srgb,var(--rocket-a) 15%,transparent)!important;pointer-events:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:after{content:""!important;position:absolute!important;z-index:1!important;left:35%!important;right:35%!important;bottom:0!important;height:58px!important;border-radius:50% 50% 45% 45%!important;background:radial-gradient(ellipse at 50% 0%,#fff 0%,var(--rocket-a) 18%,var(--rocket-c) 42%,transparent 75%)!important;filter:blur(5px)!important;opacity:.82!important;transform:scaleY(.9)!important;transform-origin:50% 0!important;pointer-events:none!important;animation:bspmRocketIdle .7s ease-in-out infinite alternate!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>span,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>small,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>b{position:relative!important;z-index:3!important;display:block!important;width:100%!important;text-align:center!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>span{font-size:9px!important;line-height:1.3!important;letter-spacing:1.45px!important;color:var(--rocket-b)!important;text-shadow:0 2px 7px #000!important;font-weight:900!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong{font-size:clamp(15px,1.45vw,19px)!important;line-height:1.12!important;margin:18px 0 9px!important;color:#fff!important;text-shadow:0 2px 8px #000!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>small{font-size:11px!important;line-height:1.42!important;color:#f1f5fb!important;text-shadow:0 2px 7px #000!important;flex:1!important;max-width:175px!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>b{font-size:8px!important;letter-spacing:1.05px!important;color:var(--rocket-b)!important;margin-top:10px!important;text-shadow:0 2px 7px #000!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module .bspm-firework-art,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module .bspm-firework-rocket{display:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:is(:hover,:focus-visible){transform:translateY(-7px) scale(1.035)!important;filter:drop-shadow(0 16px 22px #000c) drop-shadow(0 0 18px var(--rocket-a)) brightness(1.16)!important;outline:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:focus-visible{outline:2px solid var(--rocket-b)!important;outline-offset:5px!important}
#command-center-home .bspm-rocket-fuse{position:absolute;z-index:5;top:16%;left:50%;width:18px;height:22px;transform:translateX(-50%);border-top:2px solid #e8c28b;border-radius:50%;opacity:0}
#command-center-home .bspm-rocket-fuse:after{content:"";position:absolute;right:-5px;top:-7px;width:8px;height:8px;border-radius:50%;background:#ffb23d;box-shadow:0 0 8px 4px #ff9d32;opacity:0}
#command-center-home .bspm-rocket-burst{position:absolute;z-index:12;left:50%;top:45%;width:12px;height:12px;opacity:0;pointer-events:none}
#command-center-home .bspm-rocket-burst i{position:absolute;left:50%;top:50%;width:5px;height:5px;border-radius:50%;background:var(--particle);box-shadow:0 0 9px 3px var(--particle),0 0 20px var(--particle);opacity:0}
#command-center-home .command-module-grid>a.command-module.bspm-fuse-lit .bspm-rocket-fuse{opacity:1;animation:bspmFuseSpark .5s ease-in-out infinite alternate}
#command-center-home .command-module-grid>a.command-module.bspm-fuse-lit .bspm-rocket-fuse:after{opacity:1}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence{pointer-events:none!important;animation:bspmRocketLift .95s cubic-bezier(.16,.74,.22,1) .52s forwards!important}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence:after{animation:bspmRocketFlame .16s ease-in-out infinite alternate!important;opacity:1!important}
#command-center-home .bspm-rocket-burst.burst-chrysanthemum i{animation:bspmBurstRadial 1.15s cubic-bezier(.12,.62,.2,1) .98s forwards}
#command-center-home .bspm-rocket-burst.burst-comet i{animation:bspmBurstComet 1.2s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-willow i{animation:bspmBurstWillow 1.45s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-ring i{animation:bspmBurstRing 1.1s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-double i{animation:bspmBurstDouble 1.25s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-goldrain i{animation:bspmBurstRain 1.5s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-twinkle i{animation:bspmBurstTwinkle 1.2s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-orbit i{animation:bspmBurstOrbit 1.2s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-star i{animation:bspmBurstStar 1.1s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-peony i{animation:bspmBurstPeony 1.25s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-palm i{animation:bspmBurstPalm 1.45s ease-out .98s forwards}
#command-center-home .bspm-rocket-burst.burst-crossette i{animation:bspmBurstCross 1.2s ease-out .98s forwards}
@keyframes bspmRocketIdle{from{opacity:.65;transform:scaleY(.75)}to{opacity:1;transform:scaleY(1.2)}}
@keyframes bspmFuseSpark{from{filter:brightness(1)}to{filter:brightness(2.8) drop-shadow(0 0 7px #ffb23d)}}
@keyframes bspmRocketFlame{from{filter:blur(3px) brightness(1.2);transform:scaleY(1)}to{filter:blur(5px) brightness(2.2);transform:scaleY(1.8)}}
@keyframes bspmRocketLift{0%{transform:translateY(0) scale(1);opacity:1}18%{transform:translateY(10px) scale(1.04);opacity:1;filter:brightness(1.8)}100%{transform:translateY(-250px) scale(.42);opacity:0;filter:brightness(2.8) blur(5px)}}
@keyframes bspmBurstRadial{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.08)}}
@keyframes bspmBurstComet{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 35deg)) translateY(calc(var(--distance) * 1.5)) scale(.12)}}
@keyframes bspmBurstWillow{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 15deg)) translateY(calc(var(--distance) * 1.8)) scale(.2)}}
@keyframes bspmBurstRing{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.2)}}
@keyframes bspmBurstDouble{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}48%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(calc(var(--distance) * .55))}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 18deg)) translateY(var(--distance)) scale(.1)}}
@keyframes bspmBurstRain{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 12deg)) translateY(calc(var(--distance) * 1.65)) scale(.15)}}
@keyframes bspmBurstTwinkle{0%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(.1)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(0)}}
@keyframes bspmBurstOrbit{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 180deg)) translateY(var(--distance)) scale(.15)}}
@keyframes bspmBurstStar{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(1.5)}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.08)}}
@keyframes bspmBurstPeony{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) - 25deg)) translateY(calc(var(--distance) * 1.25)) scale(.05)}}
@keyframes bspmBurstPalm{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 28deg)) translateY(calc(var(--distance) * 1.9)) scale(.1)}}
@keyframes bspmBurstCross{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}45%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(calc(var(--distance) * .55))}100%{opacity:0;transform:translate(-50%,-50%) rotate(calc(var(--angle) + 90deg)) translateY(var(--distance)) scale(.08)}}
@media(max-width:980px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:280px!important;height:280px!important;padding:64px 19px 56px!important}}
@media(max-width:680px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:265px!important;height:265px!important;padding:61px 17px 52px!important;margin:6px 1px 14px!important}#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong{font-size:16px!important}}
@media(max-width:430px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:270px!important;height:270px!important;padding-left:22px!important;padding-right:22px!important}}
@media(prefers-reduced-motion:reduce){#command-center-home .command-module-grid>a.command-module:after{animation:none!important}#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence{animation:none!important;opacity:0!important}#command-center-home .bspm-rocket-burst i{animation:none!important}}
`;
document.head.appendChild(rocketCss);
const burstPatterns=["chrysanthemum","comet","willow","ring","double","goldrain","twinkle","orbit","star","peony","palm","crossette"];
const installRocketCards=()=>{
 const cards=[...document.querySelectorAll("#command-center-home .command-preview-launchpad .command-module-grid>a.command-module")];
 cards.forEach((card,index)=>{
  if(card.dataset.bspmRocketReady==="variety")return;
  card.dataset.bspmRocketReady="variety";
  const design=rocketDesigns[index%rocketDesigns.length];
  card.dataset.rocketDesign=design.name;
  card.style.setProperty("--rocket-shape",design.shape);
  card.style.setProperty("--rocket-a",design.colors[0]);
  card.style.setProperty("--rocket-b",design.colors[1]);
  card.style.setProperty("--rocket-c",design.colors[2]);
  card.style.setProperty("--rocket-accent",design.accent);
  const fuse=document.createElement("span");fuse.className="bspm-rocket-fuse";fuse.setAttribute("aria-hidden","true");card.appendChild(fuse);
  const burst=document.createElement("span");burst.className="bspm-rocket-burst burst-"+design.burst;burst.setAttribute("aria-hidden","true");
  for(let n=0;n<44;n++){const p=document.createElement("i");const angle=n*360/44+(index*11);const distance=55+(n%8)*13;p.style.setProperty("--angle",angle+"deg");p.style.setProperty("--distance",distance+"px");p.style.setProperty("--particle",design.colors[n%3]);burst.appendChild(p);}
  card.appendChild(burst);
  card.addEventListener("click",event=>{
   const href=card.getAttribute("href");
   if(!href||!href.startsWith("#")||event.defaultPrevented)return;
   event.preventDefault();event.stopImmediatePropagation();
   card.classList.remove("bspm-fuse-lit","bspm-rocket-sequence");
   burst.className="bspm-rocket-burst burst-"+design.burst;
   void card.offsetWidth;
   card.classList.add("bspm-fuse-lit");
   const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   window.setTimeout(()=>{card.classList.remove("bspm-fuse-lit");card.classList.add("bspm-rocket-sequence");},reduced?0:720);
   window.setTimeout(()=>{window.location.hash=href.slice(1);card.classList.remove("bspm-fuse-lit","bspm-rocket-sequence");},reduced?100:2750);
  },true);
 });
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installRocketCards,{once:true});else installRocketCards();
\n})();\n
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

/* Command Center: each entire launch card is the rocket */
const rocketThemes=[
 {c:["#ffd36d","#fff3c4","#e87932"],accent:"#b97925",shape:"GOLD CHRYSANTHEMUM"},
 {c:["#55d9ff","#c8f6ff","#287fe8"],accent:"#167fa8",shape:"OCEAN WAVE"},
 {c:["#76e3a1","#e1ffc0","#269b71"],accent:"#25875d",shape:"AURORA BURST"},
 {c:["#83caff","#fff0b0","#398bdf"],accent:"#2679b5",shape:"SHORE COMET"},
 {c:["#ff916b","#ffe18b","#df4c39"],accent:"#b74d30",shape:"CHAMPION STAR"},
 {c:["#e8ca77","#fff2c3","#8caedb"],accent:"#9a7839",shape:"GOLD VAULT BURST"},
 {c:["#e6a8df","#ffe4f8","#9c7be8"],accent:"#9463bd",shape:"STORYBOOK SPARK"},
 {c:["#78e4d1","#d6fff5","#659dff"],accent:"#298d91",shape:"CINEMA RING"},
 {c:["#8dbbff","#e8f0ff","#ffd36d"],accent:"#547db8",shape:"SIGNAL FLARE"},
 {c:["#ff718d","#ffe08a","#70e5cf"],accent:"#c84d71",shape:"CELEBRATION PEONY"},
 {c:["#b99cff","#eee3ff","#f4c45f"],accent:"#8064bd",shape:"PURPLE PALM"},
 {c:["#ffd36d","#ff946f","#fff4d2"],accent:"#b87537",shape:"CROSSETTE BURST"}
];
const rocketThemeFor=card=>{const x=(card.className||"")+" "+(card.getAttribute("href")||"");if(/banking|economy/.test(x))return rocketThemes[5];if(/earth|health/.test(x))return rocketThemes[2];if(/local/.test(x))return rocketThemes[3];if(/sports/.test(x))return rocketThemes[4];if(/book/.test(x))return rocketThemes[6];if(/video|media/.test(x))return rocketThemes[7];if(/newsletter/.test(x))return rocketThemes[8];if(/newyear|celebrat/.test(x))return rocketThemes[9];if(/politics/.test(x))return rocketThemes[10];if(/breaking/.test(x))return rocketThemes[0];return rocketThemes[11];};
const wholeRocketCss=document.createElement("style");
wholeRocketCss.textContent=
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;box-sizing:border-box!important;min-height:292px!important;height:292px!important;padding:66px 22px 58px!important;margin:8px 4px 18px!important;overflow:visible!important;border:0!important;border-radius:0!important;clip-path:polygon(50% 0%,65% 9%,78% 22%,85% 39%,85% 72%,100% 89%,71% 83%,50% 100%,29% 83%,0 89%,15% 72%,15% 39%,22% 22%,35% 9%)!important;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--rocket-a) 28%,transparent),transparent 57%),linear-gradient(110deg,rgba(255,255,255,.19),transparent 24%,rgba(255,255,255,.08) 51%,transparent 76%),linear-gradient(160deg,color-mix(in srgb,var(--rocket-accent) 88%,#fff 4%),#09182b 48%,color-mix(in srgb,var(--rocket-accent) 74%,#07101f))!important;box-shadow:none!important;filter:drop-shadow(0 10px 16px #000b) drop-shadow(0 0 9px color-mix(in srgb,var(--rocket-a) 28%,transparent))!important;transition:transform .28s ease,filter .28s ease!important;cursor:pointer!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:before{content:''!important;position:absolute!important;z-index:0!important;inset:5px 12% 17px!important;width:auto!important;border:1px solid color-mix(in srgb,var(--rocket-b) 60%,transparent)!important;border-radius:48% 48% 24% 24% / 30% 30% 12% 12%!important;background:linear-gradient(90deg,rgba(255,255,255,.16),transparent 25%,rgba(255,255,255,.07) 55%,transparent 82%)!important;box-shadow:inset 0 0 24px rgba(255,255,255,.08),inset 0 0 42px color-mix(in srgb,var(--rocket-a) 15%,transparent)!important;pointer-events:none!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:after{content:''!important;position:absolute!important;z-index:1!important;left:35%!important;right:35%!important;bottom:0!important;height:58px!important;border-radius:50% 50% 45% 45%!important;background:radial-gradient(ellipse at 50% 0%,#fff 0%,var(--rocket-a) 18%,var(--rocket-c) 42%,transparent 75%)!important;filter:blur(5px)!important;opacity:.82!important;transform:scaleY(.9)!important;transform-origin:50% 0!important;pointer-events:none!important;animation:bspmWholeRocketIdle .7s ease-in-out infinite alternate!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>span,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>small,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>b{position:relative!important;z-index:3!important;display:block!important;width:100%!important;text-align:center!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>span{font-size:9px!important;line-height:1.3!important;letter-spacing:1.45px!important;color:var(--rocket-b)!important;text-shadow:0 2px 7px #000!important;font-weight:900!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong{font-size:clamp(15px,1.45vw,19px)!important;line-height:1.12!important;margin:18px 0 9px!important;color:#fff!important;text-shadow:0 2px 8px #000!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>small{font-size:11px!important;line-height:1.42!important;color:#f1f5fb!important;text-shadow:0 2px 7px #000!important;flex:1!important;max-width:175px!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>b{font-size:8px!important;letter-spacing:1.05px!important;color:var(--rocket-b)!important;margin-top:10px!important;text-shadow:0 2px 7px #000!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module .bspm-firework-art,#command-center-home .command-preview-launchpad .command-module-grid>a.command-module .bspm-firework-rocket{display:none!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:is(:hover,:focus-visible){transform:translateY(-7px) scale(1.035)!important;filter:drop-shadow(0 16px 22px #000c) drop-shadow(0 0 18px var(--rocket-a)) brightness(1.16)!important;outline:none!important}"+
"#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:focus-visible{outline:2px solid var(--rocket-b)!important;outline-offset:5px!important}"+
"#command-center-home .bspm-rocket-burst{position:absolute!important;z-index:12!important;left:50%!important;top:46%!important;width:12px!important;height:12px!important;opacity:0!important;pointer-events:none!important}"+
"#command-center-home .bspm-rocket-burst i{position:absolute!important;left:50%!important;top:50%!important;width:6px!important;height:6px!important;border-radius:50%!important;background:var(--particle)!important;box-shadow:0 0 9px 3px var(--particle),0 0 20px var(--particle)!important;animation:bspmWholeRocketSpark 1s cubic-bezier(.12,.62,.2,1) 1.02s forwards!important}"+
"#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence{pointer-events:none!important;animation:bspmWholeRocketLaunch 1.08s cubic-bezier(.16,.74,.22,1) .2s forwards!important}"+
"#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence:after{animation:bspmWholeRocketFlame .22s ease-in-out infinite alternate!important;opacity:1!important}"+
"#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket-burst{animation:bspmWholeRocketFlash .45s ease-out 1.02s forwards!important}"+
"@keyframes bspmWholeRocketIdle{from{opacity:.68;transform:scaleY(.75)}to{opacity:1;transform:scaleY(1.2)}}"+
"@keyframes bspmWholeRocketFlame{from{filter:blur(3px) brightness(1.2);transform:scaleY(1)}to{filter:blur(5px) brightness(2);transform:scaleY(1.7)}}"+
"@keyframes bspmWholeRocketLaunch{0%{transform:translateY(0) scale(1);opacity:1;filter:brightness(1)}18%{transform:translateY(12px) scale(1.025);opacity:1;filter:brightness(1.6)}70%{transform:translateY(-180px) scale(.82);opacity:1;filter:brightness(1.8)}100%{transform:translateY(-285px) scale(.5);opacity:0;filter:brightness(2.8) blur(5px)}}"+
"@keyframes bspmWholeRocketFlash{0%{opacity:0;transform:scale(.1)}25%{opacity:1;transform:scale(1);box-shadow:0 0 0 25px color-mix(in srgb,var(--rocket-a) 35%,transparent),0 0 55px 28px var(--rocket-a)}100%{opacity:0;transform:scale(2.8);box-shadow:0 0 0 85px transparent}}"+
"@keyframes bspmWholeRocketSpark{0%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(1);opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.08);opacity:0}}"+
"@media(max-width:980px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:280px!important;height:280px!important;padding:64px 19px 56px!important}}"+
"@media(max-width:680px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:265px!important;height:265px!important;padding:61px 17px 52px!important;margin:6px 1px 14px!important}#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong{font-size:16px!important}}"+
"@media(max-width:430px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{min-height:270px!important;height:270px!important;padding-left:22px!important;padding-right:22px!important}}"+
"@media(prefers-reduced-motion:reduce){#command-center-home .command-module-grid>a.command-module:after{animation:none!important}#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence{animation:none!important;opacity:0!important}#command-center-home .bspm-rocket-burst i{animation:none!important}}";
document.head.appendChild(wholeRocketCss);
const installWholeRocketCards=()=>{
 const cards=[...document.querySelectorAll("#command-center-home .command-preview-launchpad .command-module-grid>a.command-module")];
 cards.forEach((card,index)=>{
  if(card.dataset.bspmRocketReady==="whole")return;
  card.dataset.bspmRocketReady="whole";
  const t=rocketThemeFor(card);
  card.style.setProperty("--rocket-a",t.c[0]);
  card.style.setProperty("--rocket-b",t.c[1]);
  card.style.setProperty("--rocket-c",t.c[2]);
  card.style.setProperty("--rocket-accent",t.accent);
  const burst=document.createElement("span");
  burst.className="bspm-rocket-burst";
  burst.setAttribute("aria-hidden","true");
  for(let n=0;n<28;n++){
   const p=document.createElement("i");
   p.style.setProperty("--angle",(n*360/28)+"deg");
   p.style.setProperty("--distance",(55+(n%6)*14)+"px");
   p.style.setProperty("--particle",t.c[n%t.c.length]);
   burst.appendChild(p);
  }
  card.appendChild(burst);
  card.addEventListener("click",event=>{
   const href=card.getAttribute("href");
   if(!href||!href.startsWith("#")||event.defaultPrevented)return;
   event.preventDefault();
   event.stopImmediatePropagation();
   card.classList.remove("bspm-rocket-sequence");
   void card.offsetWidth;
   card.classList.add("bspm-rocket-sequence");
   const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   window.setTimeout(()=>{
    window.location.hash=href.slice(1);
    card.classList.remove("bspm-rocket-sequence");
   },reduced?100:1580);
  },true);
 });
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installWholeRocketCards,{once:true});else installWholeRocketCards();

})();
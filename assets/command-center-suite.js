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

/* Command Center: always-visible illustrated rockets + themed launch */
const rocketThemes=[
{c:["#ffd36d","#fff3c4","#e87932"],shape:"GOLD CHRYSANTHEMUM",accent:"#b97925"},
{c:["#55d9ff","#c8f6ff","#287fe8"],shape:"OCEAN WAVE",accent:"#167fa8"},
{c:["#76e3a1","#e1ffc0","#269b71"],shape:"AURORA BURST",accent:"#25875d"},
{c:["#83caff","#fff0b0","#398bdf"],shape:"SHORE COMET",accent:"#2679b5"},
{c:["#ff916b","#ffe18b","#df4c39"],shape:"CHAMPION STAR",accent:"#b74d30"},
{c:["#e8ca77","#fff2c3","#8caedb"],shape:"GOLD VAULT BURST",accent:"#9a7839"},
{c:["#e6a8df","#ffe4f8","#9c7be8"],shape:"STORYBOOK SPARK",accent:"#9463bd"},
{c:["#78e4d1","#d6fff5","#659dff"],shape:"CINEMA RING",accent:"#298d91"},
{c:["#8dbbff","#e8f0ff","#ffd36d"],shape:"SIGNAL FLARE",accent:"#547db8"},
{c:["#ff718d","#ffe08a","#70e5cf"],shape:"CELEBRATION PEONY",accent:"#c84d71"},
{c:["#b99cff","#eee3ff","#f4c45f"],shape:"PURPLE PALM",accent:"#8064bd"},
{c:["#ffd36d","#ff946f","#fff4d2"],shape:"CROSSETTE BURST",accent:"#b87537"}];
const rocketThemeFor=card=>{const x=(card.className||"")+" "+(card.getAttribute("href")||"");if(/banking|economy/.test(x))return rocketThemes[5];if(/earth|health/.test(x))return rocketThemes[2];if(/local/.test(x))return rocketThemes[3];if(/sports/.test(x))return rocketThemes[4];if(/book/.test(x))return rocketThemes[6];if(/video|media/.test(x))return rocketThemes[7];if(/newsletter/.test(x))return rocketThemes[8];if(/newyear|celebrat/.test(x))return rocketThemes[9];if(/politics/.test(x))return rocketThemes[10];if(/breaking/.test(x))return rocketThemes[0];return rocketThemes[11];};
const rocketCss=document.createElement("style");
rocketCss.textContent=
"#command-center-home .command-module-grid>a.command-module{position:relative!important;isolation:isolate!important;overflow:hidden!important;padding-right:100px!important;--rocket-a:#ffd36d;--rocket-b:#fff3c4;--rocket-c:#e87932;--rocket-accent:#b97925}"+
"#command-center-home .command-module-grid>a.command-module:after{content:'';position:absolute;right:8px;top:10px;width:82px;height:116px;border-radius:42px 42px 18px 18px;background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--rocket-a) 22%,transparent),transparent 70%);border:1px solid color-mix(in srgb,var(--rocket-a) 34%,transparent);box-shadow:inset 0 0 18px color-mix(in srgb,var(--rocket-a) 12%,transparent),0 0 22px color-mix(in srgb,var(--rocket-a) 12%,transparent);pointer-events:none;z-index:1}"+
"#command-center-home .bspm-rocket-launcher{position:absolute!important;z-index:8!important;right:25px!important;top:15px!important;width:48px!important;height:108px!important;display:block!important;pointer-events:none!important;filter:drop-shadow(0 5px 9px #0009)}"+
"#command-center-home .bspm-rocket-launcher svg{display:block!important;width:100%!important;height:100%!important;overflow:visible!important}"+
"#command-center-home .bspm-rocket-launcher .rocket-flame{transform-origin:24px 78px;animation:bspmFlameFlicker .28s ease-in-out infinite alternate}"+
"#command-center-home .bspm-launch-pad{position:absolute!important;z-index:7!important;right:15px!important;top:108px!important;width:68px!important;height:17px!important;border-bottom:3px solid #9ba9b8!important;border-left:5px solid #69788a!important;border-right:5px solid #69788a!important;border-radius:0 0 7px 7px!important;opacity:.95!important;pointer-events:none!important}"+
"#command-center-home .bspm-launch-pad:before{content:'';position:absolute;left:8px;right:8px;top:-5px;height:5px;background:linear-gradient(90deg,#8796a8,#e4edf5,#8796a8);border-radius:5px}"+
"#command-center-home .bspm-rocket-caption{position:absolute!important;z-index:8!important;right:10px!important;top:130px!important;width:78px!important;text-align:center!important;font:900 7px/1.2 Arial,sans-serif!important;letter-spacing:.7px!important;color:var(--rocket-a)!important;text-shadow:0 1px 5px #000!important;pointer-events:none!important}"+
"#command-center-home .bspm-rocket-sequence .bspm-rocket-launcher{animation:bspmRocketLaunch 1.05s cubic-bezier(.18,.7,.22,1) .42s forwards}"+
"#command-center-home .bspm-rocket-sequence .rocket-flame{animation:bspmLaunchFlame .22s ease-in-out infinite alternate!important}"+
"#command-center-home .bspm-rocket-sequence .bspm-launch-pad{animation:bspmPadFlash .45s ease-out .1s 2}"+
"#command-center-home .bspm-rocket-sequence .bspm-rocket-caption{animation:bspmCaptionFlash .65s ease-out .2s forwards}"+
"#command-center-home .bspm-rocket-burst{position:absolute!important;z-index:15!important;right:40px!important;top:3px!important;width:14px!important;height:14px!important;opacity:0!important;pointer-events:none!important}"+
"#command-center-home .bspm-rocket-burst i{position:absolute;left:50%;top:50%;width:7px;height:7px;border-radius:50%;background:var(--particle);box-shadow:0 0 8px 2px var(--particle),0 0 18px var(--particle);animation:bspmBurstParticle 1s cubic-bezier(.12,.62,.2,1) 1.25s forwards}"+
"#command-center-home .bspm-rocket-sequence .bspm-rocket-burst{animation:bspmBurstFlash .5s ease-out 1.22s forwards}"+
"@keyframes bspmFlameFlicker{from{transform:scaleY(.75) scaleX(.9);opacity:.8}to{transform:scaleY(1.18) scaleX(1.08);opacity:1}}"+
"@keyframes bspmLaunchFlame{from{transform:scaleY(1);filter:brightness(1)}to{transform:scaleY(1.9);filter:brightness(1.8)}}"+
"@keyframes bspmRocketLaunch{0%{transform:translateY(0) rotate(0) scale(1);opacity:1}15%{transform:translateY(8px) rotate(-4deg) scale(1.08);opacity:1}100%{transform:translateY(-255px) rotate(8deg) scale(.72);opacity:0}}"+
"@keyframes bspmPadFlash{0%,100%{filter:brightness(1)}50%{filter:brightness(2.6);box-shadow:0 0 20px var(--rocket-a)}}"+
"@keyframes bspmCaptionFlash{0%,100%{opacity:1}50%{opacity:.25}}"+
"@keyframes bspmBurstFlash{0%{opacity:0;transform:scale(.1)}25%{opacity:1;transform:scale(1);box-shadow:0 0 0 24px color-mix(in srgb,var(--rocket-a) 30%,transparent),0 0 45px 22px var(--rocket-a)}100%{opacity:0;transform:scale(2.5);box-shadow:0 0 0 70px transparent}}"+
"@keyframes bspmBurstParticle{0%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(1);opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.1);opacity:0}}"+
"@media(max-width:560px){#command-center-home .command-module-grid>a.command-module{padding-right:92px!important}#command-center-home .bspm-rocket-launcher{right:21px!important}#command-center-home .bspm-launch-pad{right:11px!important}}"+
"@media(prefers-reduced-motion:reduce){#command-center-home .bspm-rocket-launcher .rocket-flame{animation:none!important}#command-center-home .bspm-rocket-sequence .bspm-rocket-launcher,#command-center-home .bspm-rocket-sequence .bspm-rocket-burst i{animation-duration:.01ms!important}}"+
"html{scroll-behavior:smooth}#command-center-home .bspm-rocket-sequence>*:not(.bspm-rocket-launcher):not(.bspm-launch-pad):not(.bspm-rocket-caption):not(.bspm-rocket-burst){animation:bspmCardDissolve .42s ease-in 1.34s forwards}@keyframes bspmCardDissolve{to{opacity:0;filter:blur(9px);transform:scale(.94);}}[id]:target{animation:bspmSectionArrival .75s cubic-bezier(.2,.75,.25,1) both}@keyframes bspmSectionArrival{0%{opacity:.35;filter:blur(8px);transform:translateY(18px)}100%{opacity:1;filter:blur(0);transform:translateY(0)}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}[id]:target{animation:none!important}#command-center-home .bspm-rocket-sequence>*{animation:none!important;opacity:1!important;filter:none!important;transform:none!important}}";
document.head.appendChild(rocketCss);
const installRocketLaunchers=()=>{
 const cards=[...document.querySelectorAll("#command-center-home .command-module-grid>a.command-module")];
 cards.forEach((card,index)=>{
  if(card.dataset.bspmRocketReady==="2")return;
  card.dataset.bspmRocketReady="2";const t=rocketThemeFor(card);
  card.style.setProperty("--rocket-a",t.c[0]);card.style.setProperty("--rocket-b",t.c[1]);card.style.setProperty("--rocket-c",t.c[2]);card.style.setProperty("--rocket-accent",t.accent);
  const launcher=document.createElement("span");launcher.className="bspm-rocket-launcher";launcher.setAttribute("aria-hidden","true");
  const metal="bspmRocketMetal"+index,flame="bspmRocketFlame"+index;
  launcher.innerHTML='<svg viewBox="0 0 48 112"><defs><linearGradient id="'+metal+'" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".38" stop-color="'+t.c[0]+'"/><stop offset="1" stop-color="'+t.accent+'"/></linearGradient><linearGradient id="'+flame+'" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffde8"/><stop offset=".4" stop-color="'+t.c[0]+'"/><stop offset="1" stop-color="'+t.c[2]+'" stop-opacity="0"/></linearGradient></defs><g class="rocket-body"><path d="M24 3C14 13 12 29 13 57L7 73l12-5 5 10 5-10 12 5-6-16C36 29 34 13 24 3Z" fill="url(#'+metal+')" stroke="#fff" stroke-width="1.5"/><path d="M24 10C18 20 17 34 18 47h12c1-13 0-27-6-37Z" fill="#fff" opacity=".22"/><circle cx="24" cy="42" r="7" fill="#0b2037" stroke="#f7fbff" stroke-width="2"/><circle cx="22" cy="40" r="2" fill="#fff"/><path d="M14 58 7 73l12-5 5 10V58M34 58l7 15-12-5-5 10V58" fill="'+t.accent+'" stroke="#fff" stroke-width="1"/><path class="rocket-flame" d="M18 72Q24 105 30 72L24 81Z" fill="url(#'+flame+')"/><path d="M24 78v20" stroke="#fff" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round"/></g></svg>';
  const pad=document.createElement("span");pad.className="bspm-launch-pad";pad.setAttribute("aria-hidden","true");
  const caption=document.createElement("span");caption.className="bspm-rocket-caption";caption.textContent="READY • "+t.shape;caption.setAttribute("aria-hidden","true");
  const burst=document.createElement("span");burst.className="bspm-rocket-burst";burst.setAttribute("aria-hidden","true");
  for(let n=0;n<24;n++){const p=document.createElement("i");p.style.setProperty("--angle",(n*15)+"deg");p.style.setProperty("--distance",(42+(n%5)*13)+"px");p.style.setProperty("--particle",t.c[n%t.c.length]);burst.appendChild(p);}
  card.append(launcher,pad,caption,burst);
  card.addEventListener("click",event=>{const href=card.getAttribute("href");if(!href||!href.startsWith("#")||event.defaultPrevented)return;event.preventDefault();event.stopImmediatePropagation();card.classList.remove("bspm-rocket-sequence");void card.offsetWidth;card.classList.add("bspm-rocket-sequence");const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.setTimeout(()=>{window.location.hash=href.slice(1);card.classList.remove("bspm-rocket-sequence");},reduced?120:1780);},true);
 });
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installRocketLaunchers,{once:true});else installRocketLaunchers();

})();
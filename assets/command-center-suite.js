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
})();
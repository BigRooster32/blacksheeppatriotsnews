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

/* Rocket ignition + launch + themed firework reveal */
const launchThemes=[
 {key:"gold",colors:["#ffd36d","#fff2b8","#f08a35"],shape:"golden chrysanthemum"},
 {key:"ocean",colors:["#55d9ff","#a8f1ff","#398dff"],shape:"ocean wave"},
 {key:"earth",colors:["#75e0a1","#d2ff9a","#3cbf91"],shape:"green aurora"},
 {key:"shore",colors:["#75c8ff","#f7df9a","#fff"],shape:"shoreline comet"},
 {key:"sports",colors:["#ff865f","#ffd36d","#fff"],shape:"champion starburst"},
 {key:"banking",colors:["#e7c46c","#fff0ae","#a6d4ff"],shape:"gold vault burst"},
 {key:"book",colors:["#e8a9d5","#ffe2f5","#ad91ff"],shape:"storybook sparkle"},
 {key:"video",colors:["#7de4d0","#c7fff4","#72aaff"],shape:"cinema ring"},
 {key:"newsletter",colors:["#8dbbff","#e4edff","#ffd36d"],shape:"signal flare"},
 {key:"celebrate",colors:["#ff6b88","#ffd36d","#76e4d0"],shape:"celebration peony"},
 {key:"politics",colors:["#b99cff","#e8dcff","#f4c45f"],shape:"purple palm"},
 {key:"default",colors:["#ffd36d","#ff8b65","#fff"],shape:"crossette"}
];
const themeFor=card=>{
 const cls=card.className||"";
 if(/banking|economy/.test(cls)||/banking/.test(card.href))return launchThemes[5];
 if(/earth|health/.test(cls))return launchThemes[2];
 if(/local/.test(cls))return launchThemes[3];
 if(/sports/.test(cls))return launchThemes[4];
 if(/book/.test(cls))return launchThemes[6];
 if(/video|media/.test(cls))return launchThemes[7];
 if(/newsletter/.test(cls))return launchThemes[8];
 if(/newyear|celebrat/.test(cls)||/celebration|newyear/.test(card.href))return launchThemes[9];
 if(/politics/.test(cls))return launchThemes[10];
 if(/breaking/.test(cls))return launchThemes[0];
 return launchThemes[11];
};
const rocketStyle=document.createElement("style");
rocketStyle.textContent=`
#command-center-home .command-module-grid>a.command-module{--rocket-a:#ffd36d;--rocket-b:#fff2b8;--rocket-c:#f08a35}
#command-center-home .bspm-rocket-fuse{position:absolute;z-index:8;left:27px;bottom:19px;width:62px;height:3px;border-radius:9px;background:linear-gradient(90deg,#d18a3d,#fff0b0);transform-origin:left center;opacity:0;pointer-events:none}
#command-center-home .bspm-rocket-fuse:after{content:"";position:absolute;right:-5px;top:-5px;width:12px;height:12px;border-radius:50%;background:#fff4b4;box-shadow:0 0 8px 4px #ff9e42,0 0 20px 9px #ffcf68;animation:bspmFuseSpark .18s steps(2) infinite}
#command-center-home .bspm-rocket{position:absolute;z-index:12;left:50%;bottom:8px;width:44px;height:70px;opacity:0;transform:translate(-50%,30px) rotate(-8deg);pointer-events:none;filter:drop-shadow(0 0 8px var(--rocket-a))}
#command-center-home .bspm-rocket svg{width:100%;height:100%;overflow:visible}
#command-center-home .bspm-rocket-trail{position:absolute;left:50%;top:56px;width:10px;height:58px;transform:translateX(-50%);border-radius:50%;background:linear-gradient(180deg,var(--rocket-a),var(--rocket-c),transparent);filter:blur(5px);opacity:0}
#command-center-home .bspm-rocket-burst{position:absolute;z-index:14;left:50%;top:38%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-50%) scale(.1);opacity:0;pointer-events:none}
#command-center-home .bspm-rocket-burst i{position:absolute;left:50%;top:50%;width:7px;height:7px;border-radius:50%;background:var(--particle);box-shadow:0 0 10px var(--particle),0 0 22px var(--particle);animation:bspmRocketParticle 1.05s cubic-bezier(.12,.62,.2,1) forwards}
#command-center-home .bspm-rocket-label{position:absolute;z-index:13;left:50%;top:17%;transform:translate(-50%,8px);opacity:0;white-space:nowrap;text-align:center;font:900 10px/1.3 Arial,sans-serif;letter-spacing:2px;color:var(--rocket-a);text-shadow:0 0 14px var(--rocket-a);pointer-events:none}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket-fuse{opacity:1;animation:bspmFuseBurn .58s ease-out forwards}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket{opacity:1;animation:bspmRocketLift .9s cubic-bezier(.18,.7,.25,1) .55s forwards}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket-trail{opacity:.9;animation:bspmTrail .85s ease-out .58s forwards}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket-label{animation:bspmRocketLabel .85s ease-out .5s forwards}
#command-center-home .command-module-grid>a.command-module.bspm-rocket-sequence .bspm-rocket-burst{animation:bspmBurstFlash .45s ease-out 1.28s forwards}
@keyframes bspmFuseSpark{50%{transform:scale(.55);filter:brightness(1.7)}}
@keyframes bspmFuseBurn{0%{transform:scaleX(.05);opacity:1}100%{transform:scaleX(1);opacity:0}}
@keyframes bspmRocketLift{0%{transform:translate(-50%,30px) rotate(-8deg);opacity:1}22%{transform:translate(-50%,5px) rotate(0);opacity:1}100%{transform:translate(-50%,-260px) rotate(8deg);opacity:0}}
@keyframes bspmTrail{0%{opacity:0;transform:translateX(-50%) scaleY(.2)}35%{opacity:.95}100%{opacity:0;transform:translateX(-50%) scaleY(1.7)}}
@keyframes bspmRocketLabel{20%,75%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-12px)}}
@keyframes bspmBurstFlash{0%{opacity:0;transform:translate(-50%,-50%) scale(.1);box-shadow:0 0 0 0 var(--rocket-a)}35%{opacity:1;transform:translate(-50%,-50%) scale(1);box-shadow:0 0 0 26px color-mix(in srgb,var(--rocket-a) 25%,transparent),0 0 60px 35px var(--rocket-a)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.4);box-shadow:0 0 0 65px transparent}}
@keyframes bspmRocketParticle{0%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(1);opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--angle)) translateY(var(--distance)) scale(.12);opacity:0}}
@media(prefers-reduced-motion:reduce){#command-center-home .bspm-rocket-fuse,#command-center-home .bspm-rocket,#command-center-home .bspm-rocket-trail,#command-center-home .bspm-rocket-label,#command-center-home .bspm-rocket-burst i{animation-duration:.01ms!important}}
`;
document.head.appendChild(rocketStyle);
const installRocketCards=()=>{
 const cards=[...document.querySelectorAll("#command-center-home .command-module-grid>a.command-module")];
 cards.forEach(card=>{
  if(card.dataset.bspmRocketReady==="1")return;
  card.dataset.bspmRocketReady="1";
  const theme=themeFor(card);
  card.style.setProperty("--rocket-a",theme.colors[0]);card.style.setProperty("--rocket-b",theme.colors[1]);card.style.setProperty("--rocket-c",theme.colors[2]);
  const fuse=document.createElement("span");fuse.className="bspm-rocket-fuse";fuse.setAttribute("aria-hidden","true");
  const rocket=document.createElement("span");rocket.className="bspm-rocket";rocket.setAttribute("aria-hidden","true");
  rocket.innerHTML='<span class="bspm-rocket-trail"></span><svg viewBox="0 0 48 82"><path d="M24 3C12 17 11 34 13 53L4 66l13-3 7 15 7-15 13 3-9-13C37 34 36 17 24 3Z" fill="'+theme.colors[0]+'" stroke="#fff4d5" stroke-width="1.8"/><path d="M24 10c-6 10-7 22-6 31h12c1-9 0-21-6-31Z" fill="'+theme.colors[2]+'"/><circle cx="24" cy="45" r="5" fill="#10243c" stroke="#fff" stroke-width="1.6"/><path d="M19 63 24 81 29 63" fill="#fff0b0"/></svg>';
  const burst=document.createElement("span");burst.className="bspm-rocket-burst";burst.setAttribute("aria-hidden","true");
  const label=document.createElement("span");label.className="bspm-rocket-label";label.textContent=theme.shape.toUpperCase();label.setAttribute("aria-hidden","true");
  for(let n=0;n<18;n++){const p=document.createElement("i");const angle=n*20;p.style.setProperty("--angle",angle+"deg");p.style.setProperty("--distance",(48+(n%4)*17)+"px");p.style.setProperty("--particle",theme.colors[n%theme.colors.length]);burst.appendChild(p);}
  card.append(fuse,rocket,burst,label);
  card.addEventListener("click",event=>{
   const href=card.getAttribute("href");if(!href||!href.startsWith("#")||event.defaultPrevented)return;
   event.preventDefault();event.stopImmediatePropagation();
   card.classList.remove("bspm-rocket-sequence");void card.offsetWidth;card.classList.add("bspm-rocket-sequence");
   const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   window.setTimeout(()=>{window.location.hash=href.slice(1);card.classList.remove("bspm-rocket-sequence");},reduced?180:1850);
  },true);
 });
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installRocketCards,{once:true});else installRocketCards();

})();
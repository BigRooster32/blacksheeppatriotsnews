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

/* Command Center: real illustrated fireworks rockets and launch sequence */
const rocketThemes=[
{a:"#f5bd45",b:"#fff2c0",c:"#c83d32",burst:"gold",show:"THE TRUTH TAKES FLIGHT",motto:"HEADLINES • FACTS • ACCOUNTABILITY"},{a:"#35c7f4",b:"#e7fbff",c:"#2367c9",burst:"blue",show:"FOLLOW THE EVIDENCE",motto:"ASK QUESTIONS. FIND ANSWERS."},{a:"#53d69b",b:"#eaffd6",c:"#167d62",burst:"green",show:"WATCH THE WORLD",motto:"EARTH • DATA • DISCOVERY"},{a:"#ff765f",b:"#ffe0a0",c:"#a71e37",burst:"red",show:"THE SHORE IS OUR HOME",motto:"LOCAL ROOTS. BIG PICTURE."},{a:"#bd9aff",b:"#fff0ff",c:"#6946b4",burst:"violet",show:"GAME ON. LIGHTS UP.",motto:"THE SPORTS DESK IS LIVE"},{a:"#f8d46a",b:"#fff8d7",c:"#a96b25",burst:"gold",show:"KNOW THE SIGNALS",motto:"HEALTH • SCIENCE • AWARENESS"},{a:"#ff8fc5",b:"#fff0fa",c:"#8e4fc4",burst:"pink",show:"THE ROOSTER CODE",motto:"32 DOLLARS • ONE BIG IDEA"},{a:"#76e1d1",b:"#efffff",c:"#3479ad",burst:"blue",show:"ROLL THE CAMERAS",motto:"ORIGINAL STORIES. REAL PERSPECTIVE."},{a:"#dce8ff",b:"#fff",c:"#c52d43",burst:"red",show:"THE WEEKLY BRIEF",motto:"THE IMPORTANT STORIES, IN FOCUS"},{a:"#ff718d",b:"#fff1c7",c:"#41bfae",burst:"pink",show:"TURN UP THE CELEBRATION",motto:"GOOD ENERGY • BIG MOMENTS"},{a:"#b9a0ff",b:"#fff5d6",c:"#e6a94e",burst:"gold",show:"WELCOME TO THE SHORE",motto:"MAKE THIS NEW YEAR COUNT"},{a:"#ffd36d",b:"#fff",c:"#e66a42",burst:"white",show:"STURDY WE UP",motto:"BLACK SHEEP PATRIOT MEDIA"}
];
const rocketCss=document.createElement("style");
rocketCss.textContent=`
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;box-sizing:border-box!important;height:320px!important;min-height:320px!important;margin:10px 5px 18px!important;padding:142px 18px 18px!important;overflow:visible!important;clip-path:none!important;border:1px solid color-mix(in srgb,var(--rocket-a) 70%,white 10%)!important;border-radius:24px 24px 34px 34px!important;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--rocket-a) 20%,transparent),transparent 65%),linear-gradient(160deg,#172946,#070e1b 76%)!important;box-shadow:inset 0 0 22px #fff1,0 12px 25px #0009!important;filter:drop-shadow(0 0 8px color-mix(in srgb,var(--rocket-a) 30%,transparent))!important;transition:transform .25s,filter .25s!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:before{content:""!important;position:absolute!important;inset:0!important;border:0!important;border-radius:inherit!important;background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--rocket-a) 18%,transparent),transparent 60%)!important;pointer-events:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:after{content:""!important;position:absolute!important;left:50%!important;top:12px!important;bottom:auto!important;width:4px!important;height:0!important;transform:translateX(-50%)!important;border-radius:50%!important;background:linear-gradient(#fff,#ffe28a,#ff6a24,transparent)!important;filter:drop-shadow(0 0 8px #ff9d32)!important;opacity:0!important;pointer-events:none!important}
#command-center-home .bspm-real-rocket{position:absolute;z-index:2;left:50%;top:3px;width:190px;height:260px;max-width:82%;transform:translateX(-50%);overflow:visible;filter:drop-shadow(0 5px 7px #000b);pointer-events:none}
#command-center-home .bspm-real-rocket .rocket-shell{fill:var(--rocket-a);stroke:var(--rocket-b);stroke-width:3}
#command-center-home .bspm-real-rocket .rocket-nose,#command-center-home .bspm-real-rocket .rocket-fin{fill:var(--rocket-c);stroke:var(--rocket-b);stroke-width:3}
#command-center-home .bspm-real-rocket .rocket-window{fill:#10243c;stroke:var(--rocket-b);stroke-width:3}
#command-center-home .bspm-real-rocket .rocket-flame{transform-origin:110px 226px;animation:rocketIdle .3s ease-in-out infinite alternate;filter:drop-shadow(0 0 7px #ff8b26)}
#command-center-home .bspm-real-rocket .rocket-fuse{stroke:#f2d5a0;stroke-width:5;fill:none;stroke-linecap:round}
#command-center-home .bspm-real-rocket .rocket-spark{fill:#fff2a6;filter:drop-shadow(0 0 5px #ff9d32);animation:fuseBlink .22s ease-in-out infinite alternate}
#command-center-home .command-module-grid>a.command-module>span,#command-center-home .command-module-grid>a.command-module>strong,#command-center-home .command-module-grid>a.command-module>small,#command-center-home .command-module-grid>a.command-module>b{position:relative!important;z-index:4!important;display:block!important;width:100%!important;text-align:center!important}
#command-center-home .command-module-grid>a.command-module>span{font-size:9px!important;letter-spacing:1.4px!important;color:var(--rocket-b)!important;text-shadow:0 2px 8px #000!important}
#command-center-home .command-module-grid>a.command-module>strong{font-size:clamp(14px,1.4vw,18px)!important;line-height:1.12!important;margin:2px 0 7px!important;color:#fff!important;text-shadow:0 2px 8px #000!important}
#command-center-home .command-module-grid>a.command-module>small{font-size:10px!important;line-height:1.35!important;color:#eaf0fa!important;text-shadow:0 2px 8px #000!important;max-width:230px!important}
#command-center-home .command-module-grid>a.command-module>b{font-size:8px!important;letter-spacing:1px!important;color:var(--rocket-b)!important;margin-top:7px!important}
#command-center-home .command-module-grid>a.command-module:is(:hover,:focus-visible){transform:translateY(-5px) scale(1.025)!important;filter:drop-shadow(0 0 16px var(--rocket-a)) brightness(1.12)!important;outline:2px solid var(--rocket-b)!important;outline-offset:3px!important}
#command-center-home .bspm-launch-flash{position:absolute;z-index:10;inset:-20px;border-radius:30px;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 48%,#fff 0 2%,#ffeaa5 5%,#ff8b32 12%,transparent 44%)}
#command-center-home .bspm-firework-burst{position:absolute;z-index:12;left:50%;top:35px;width:10px;height:10px;pointer-events:none}
#command-center-home .bspm-firework-burst i{position:absolute;left:0;top:0;width:6px;height:6px;border-radius:50%;background:var(--p);box-shadow:0 0 8px 3px var(--p),0 0 20px var(--p);opacity:0}
#command-center-home .command-module-grid>a.command-module.bspm-ignite .bspm-real-rocket{animation:rocketIgnite .6s ease-in forwards}
#command-center-home .command-module-grid>a.command-module.bspm-ignite:after{height:58px!important;opacity:1!important;animation:fuseBurn .6s ease-out forwards}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-real-rocket{animation:rocketLaunch 1s cubic-bezier(.15,.72,.2,1) forwards}
#command-center-home .command-module-grid>a.command-module.bspm-launching .rocket-flame{animation:rocketBlast .12s ease-in-out infinite alternate}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-flash{animation:rocketFlash .34s ease-out forwards}
#command-center-home .bspm-firework-burst i{animation-play-state:paused!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-gold i{animation:burstGold 1.9s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-blue i{animation:burstBlue 1.85s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-green i{animation:burstGreen 2s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-red i{animation:burstRed 1.85s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-violet i{animation:burstViolet 1.95s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-pink i{animation:burstPink 1.85s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst.burst-white i{animation:burstWhite 1.9s cubic-bezier(.12,.72,.2,1) forwards!important;animation-delay:var(--delay,0s)!important;animation-play-state:running!important}
@keyframes rocketIdle{to{transform:scaleY(1.25);opacity:.72}}@keyframes fuseBlink{to{opacity:.2;transform:scale(.6)}}@keyframes rocketIgnite{to{filter:brightness(1.8) drop-shadow(0 0 12px #ffb32c)}}@keyframes fuseBurn{from{height:0}to{height:58px}}@keyframes rocketLaunch{0%{transform:translate(-50%,0) scale(1)}20%{transform:translate(-50%,12px) scale(1.04)}100%{transform:translate(-50%,-390px) scale(.55);opacity:0;filter:brightness(2.5)}}@keyframes rocketBlast{to{transform:scaleY(2.2);filter:brightness(2.5)}}@keyframes rocketFlash{0%{opacity:0}25%{opacity:1}100%{opacity:0;transform:scale(1.3)}}
@keyframes burstGold{0%{opacity:1;transform:rotate(var(--ang)) translateY(0)}100%{opacity:0;transform:rotate(var(--ang)) translateY(var(--dist)) scale(.1)}}@keyframes burstBlue{0%{opacity:1;transform:rotate(var(--ang)) translateY(0)}100%{opacity:0;transform:rotate(calc(var(--ang) + 45deg)) translateY(calc(var(--dist)*1.2)) scale(.1)}}@keyframes burstGreen{0%{opacity:1;transform:rotate(var(--ang)) translateY(0)}100%{opacity:0;transform:rotate(calc(var(--ang) - 35deg)) translateY(calc(var(--dist)*1.5)) scale(.15)}}@keyframes burstRed{0%{opacity:1;transform:rotate(var(--ang)) translateY(0)}100%{opacity:0;transform:rotate(var(--ang)) translateY(calc(var(--dist)*.8)) scale(.1)}}@keyframes burstViolet{0%{opacity:1;transform:rotate(var(--ang)) translateY(0) scale(1.4)}100%{opacity:0;transform:rotate(calc(var(--ang) + 150deg)) translateY(var(--dist)) scale(.1)}}@keyframes burstPink{0%{opacity:1;transform:rotate(var(--ang)) translateY(0)}100%{opacity:0;transform:rotate(calc(var(--ang) + 90deg)) translateY(var(--dist)) scale(.05)}}@keyframes burstWhite{0%{opacity:1}25%{opacity:.25}50%{opacity:1}100%{opacity:0;transform:rotate(var(--ang)) translateY(var(--dist)) scale(.1)}}

#command-center-home .command-module-grid>a.command-module{--title-glow:color-mix(in srgb,var(--rocket-a) 58%,#fff);cursor:pointer!important}
#command-center-home .command-module-grid>a.command-module>span{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:auto!important;max-width:95%!important;margin:0 auto 7px!important;padding:5px 11px!important;border:1px solid color-mix(in srgb,var(--rocket-b) 75%,transparent)!important;border-radius:999px!important;background:linear-gradient(100deg,#071326eF,#172b47eF)!important;color:var(--rocket-b)!important;font-size:9px!important;font-weight:950!important;letter-spacing:1.8px!important;text-shadow:0 0 12px var(--rocket-a)!important;box-shadow:0 0 15px color-mix(in srgb,var(--rocket-a) 30%,transparent),inset 0 1px #fff3!important}
#command-center-home .command-module-grid>a.command-module>strong{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif!important;font-size:clamp(17px,1.65vw,22px)!important;font-weight:1000!important;letter-spacing:.25px!important;line-height:1.08!important;margin:2px 0 8px!important;color:#fff!important;-webkit-text-stroke:.25px #fff!important;text-shadow:0 1px 0 #fff6,0 3px 0 #071326,0 5px 15px #000,0 0 18px var(--title-glow)!important;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--rocket-a) 28%,transparent))}
#command-center-home .command-module-grid>a.command-module>small{font-size:11px!important;font-weight:650!important;line-height:1.42!important;color:#f2f6ff!important;text-shadow:0 2px 5px #000,0 0 10px #000!important;max-width:245px!important}
#command-center-home .command-module-grid>a.command-module>b{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:auto!important;max-width:96%!important;margin:9px auto 0!important;padding:6px 12px!important;border:1px solid color-mix(in srgb,var(--rocket-a) 72%,white 12%)!important;border-radius:999px!important;background:linear-gradient(100deg,color-mix(in srgb,var(--rocket-c) 68%,#071326),color-mix(in srgb,var(--rocket-a) 40%,#071326))!important;color:#fff!important;font-size:9px!important;font-weight:950!important;letter-spacing:1.35px!important;text-shadow:0 1px 5px #000!important;box-shadow:0 0 16px color-mix(in srgb,var(--rocket-a) 24%,transparent),inset 0 1px #fff4!important}
#command-center-home .bspm-launch-status{position:absolute;z-index:15;left:50%;top:44%;transform:translate(-50%,-50%) scale(.8);display:block;width:max-content;max-width:88%;padding:10px 16px;border:1px solid #fff;border-radius:999px;background:linear-gradient(110deg,#541a25f5,#a8772bf5,#182c4cf5);color:#fff;font:950 11px/1.1 ui-sans-serif,system-ui,sans-serif;letter-spacing:1.8px;text-align:center;text-shadow:0 2px 6px #000,0 0 12px #fff8;box-shadow:0 0 24px var(--rocket-a),inset 0 1px #fff8;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s}
#command-center-home .command-module-grid>a.command-module.bspm-ignite .bspm-launch-status,#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-launch-status,#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-status{opacity:1;transform:translate(-50%,-50%) scale(1)}
#command-center-home .command-module-grid>a.command-module.bspm-ignite .bspm-launch-status{background:linear-gradient(110deg,#7a241e,#c77a22);animation:statusIgnite .55s ease-in-out infinite alternate}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-launch-status{background:linear-gradient(110deg,#173d70,#286b9b)}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-status{background:linear-gradient(110deg,#6a245d,#b47a25)}
@keyframes statusIgnite{to{box-shadow:0 0 34px #ffb32c,0 0 60px #ff6b27,inset 0 1px #fff;filter:brightness(1.25)}}
@media(max-width:680px){#command-center-home .command-module-grid>a.command-module>strong{font-size:18px!important}#command-center-home .bspm-launch-status{font-size:10px;letter-spacing:1.2px;padding:9px 12px}}
@media(prefers-reduced-motion:reduce){#command-center-home .bspm-launch-status{animation:none!important;transition:none!important}}

@media(max-width:680px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{height:300px!important;min-height:300px!important;padding-top:136px!important}}
@media(prefers-reduced-motion:reduce){#command-center-home .bspm-real-rocket,#command-center-home .rocket-flame{animation:none!important}#command-center-home .bspm-firework-burst i{animation:none!important}}
`;

rocketCss.textContent+=`
#command-center-home .command-module-grid>a.command-module{animation:rocketCardFloat 4.8s ease-in-out infinite;transition:transform .28s,box-shadow .28s,filter .28s!important}
#command-center-home .command-module-grid>a.command-module:nth-child(3n+2){animation-delay:-1.6s}
#command-center-home .command-module-grid>a.command-module:nth-child(3n){animation-delay:-3.1s}
#command-center-home .bspm-real-rocket{transform-origin:50% 80%;animation:rocketHover 2.8s ease-in-out infinite}
#command-center-home .bspm-real-rocket .rocket-spark{animation:fuseBlink .18s ease-in-out infinite alternate,rocketSparkGlow .8s ease-in-out infinite}
#command-center-home .bspm-smoke-trail{position:absolute;z-index:3;left:50%;top:190px;width:1px;height:1px;pointer-events:none}
#command-center-home .bspm-smoke-trail i{position:absolute;left:0;top:0;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#e8f1ffbb,#aebbd455 55%,transparent 72%);opacity:0;filter:blur(2px)}
#command-center-home .bspm-launch-ring{position:absolute;z-index:1;left:50%;top:38%;width:30px;height:30px;border:2px solid var(--rocket-b);border-radius:50%;transform:translate(-50%,-50%) scale(.1);opacity:0;pointer-events:none}
#command-center-home .command-module-grid>a.command-module.bspm-ignite{animation:rocketRumble .11s linear infinite!important;box-shadow:0 0 25px #ff8b2b,0 0 65px #ff5a27,inset 0 0 30px #ffb22b55!important}
#command-center-home .command-module-grid>a.command-module.bspm-ignite .bspm-real-rocket{animation:rocketCharge .55s ease-in-out infinite alternate!important}
#command-center-home .command-module-grid>a.command-module.bspm-ignite .bspm-smoke-trail i{animation:smokeGather .62s ease-out infinite}
#command-center-home .command-module-grid>a.command-module.bspm-launching{animation:launchPadFlash .42s ease-out 2!important}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-real-rocket{animation:rocketLaunchElite 1.25s cubic-bezier(.12,.75,.18,1) forwards!important}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-smoke-trail i{animation:smokeBlast 1s ease-out forwards}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-ring{animation:launchRing 1.1s ease-out forwards}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-firework-burst i{animation-duration:1.8s!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding{box-shadow:0 0 35px var(--rocket-a),0 0 90px color-mix(in srgb,var(--rocket-a) 65%,transparent),inset 0 0 45px #fff4!important}
#command-center-home .bspm-firework-burst i:nth-child(3n){width:4px;height:4px}
#command-center-home .bspm-firework-burst i:nth-child(5n){width:8px;height:8px}
#command-center-home .bspm-firework-burst{left:50%;top:26px;width:1px;height:1px;z-index:16}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-flash{animation:rocketFlash .62s ease-out forwards}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-status{animation:skyStatus .75s ease-out}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-real-rocket{filter:drop-shadow(0 0 18px #fff) drop-shadow(0 0 28px var(--rocket-a))}
#command-center-home .bspm-real-rocket .rocket-shell{filter:drop-shadow(0 0 3px #fff5)}
#command-center-home .bspm-real-rocket .rocket-fin{filter:drop-shadow(0 2px 2px #0008)}
#command-center-home .bspm-real-rocket .rocket-window{filter:drop-shadow(0 0 5px var(--rocket-b))}
@keyframes skyStatus{0%{transform:translate(-50%,-50%) scale(.7);filter:brightness(1)}35%{transform:translate(-50%,-50%) scale(1.12);filter:brightness(1.8)}100%{transform:translate(-50%,-50%) scale(1);filter:brightness(1)}}
@keyframes rocketCardFloat{0%,100%{translate:0 0}50%{translate:0 -4px}}
@keyframes rocketHover{0%,100%{translate:0 0;rotate:-.6deg}50%{translate:0 -5px;rotate:.6deg}}
@keyframes rocketSparkGlow{to{filter:drop-shadow(0 0 10px #fff) drop-shadow(0 0 14px #ff9d32);transform:scale(1.4)}}
@keyframes rocketRumble{0%{translate:0 0}25%{translate:-2px 1px}50%{translate:2px -1px}75%{translate:-1px -1px}100%{translate:1px 1px}}
@keyframes rocketCharge{from{transform:translateX(-50%) rotate(-2deg) scale(1)}to{transform:translateX(-50%) rotate(2deg) scale(1.035);filter:brightness(1.8) drop-shadow(0 0 22px #ff8d25)}}
@keyframes smokeGather{0%{opacity:0;transform:translate(-50%,18px) scale(.3)}55%{opacity:.65}100%{opacity:0;transform:translate(calc(-50% + var(--sx)),var(--sy)) scale(1.7)}}
@keyframes smokeBlast{0%{opacity:.8;transform:translate(-50%,0) scale(.5)}100%{opacity:0;transform:translate(calc(-50% + var(--sx)),var(--sy)) scale(3.2)}}
@keyframes launchPadFlash{0%,100%{filter:brightness(1)}40%{filter:brightness(1.65)}}
@keyframes rocketLaunchElite{0%{transform:translate(-50%,0) scale(1) rotate(0)}12%{transform:translate(-50%,18px) scale(1.08) rotate(-2deg)}30%{transform:translate(-50%,-30px) scale(1.02) rotate(1deg)}100%{transform:translate(-50%,-510px) scale(.36) rotate(3deg);opacity:0;filter:brightness(3) drop-shadow(0 0 35px #fff)}}
@keyframes launchRing{0%{opacity:.95;transform:translate(-50%,-50%) scale(.2)}100%{opacity:0;transform:translate(-50%,-50%) scale(17)}}
@media(prefers-reduced-motion:reduce){#command-center-home .command-module-grid>a.command-module,#command-center-home .bspm-real-rocket{animation:none!important}#command-center-home .bspm-smoke-trail i{display:none!important}}
`;
rocketCss.textContent+=`
#command-center-home .bspm-show-title{position:absolute;z-index:18;left:50%;top:49%;width:min(94%,390px);transform:translate(-50%,-50%) scale(.55);padding:17px 14px 14px;border:1px solid var(--rocket-b);border-radius:16px;background:linear-gradient(135deg,#071326f2,#142b49ed 55%,color-mix(in srgb,var(--rocket-c) 52%,#071326));box-shadow:0 0 0 4px #07132688,0 0 30px var(--rocket-a),inset 0 1px #fff8;text-align:center;opacity:0;pointer-events:none}
#command-center-home .bspm-show-title strong{display:block;color:#fff;font:1000 clamp(16px,2vw,23px)/1.05 ui-sans-serif,system-ui,sans-serif;letter-spacing:.6px;text-shadow:0 2px 0 #071326,0 0 15px var(--rocket-a)}
#command-center-home .bspm-show-title small{display:block;margin-top:8px;color:var(--rocket-b);font:900 9px/1.35 ui-sans-serif,system-ui,sans-serif;letter-spacing:1.5px}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-show-title{animation:showCardReveal 2.15s cubic-bezier(.16,.8,.18,1) forwards}
@keyframes showCardReveal{0%{opacity:0;transform:translate(-50%,-50%) scale(.45) rotate(-5deg);filter:blur(8px)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.08) rotate(1deg);filter:blur(0)}30%,78%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0)}100%{opacity:0;transform:translate(-50%,-58%) scale(1.12);filter:blur(3px)}}
`;

/* Whole-card rocket redesign: the card itself is the launch vehicle */
rocketCss.textContent+=`
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{
 position:relative!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;
 width:100%!important;height:430px!important;min-height:430px!important;margin:12px 0 22px!important;padding:190px 16px 74px!important;
 overflow:visible!important;clip-path:polygon(50% 0%,68% 10%,81% 23%,84% 73%,100% 100%,65% 91%,50% 100%,35% 91%,0 100%,16% 73%,19% 23%,32% 10%)!important;
 border:0!important;border-radius:0!important;
 background:
  linear-gradient(90deg,transparent 0 17%,#ffffff19 17.5%,transparent 19% 81%,#0007 82%,transparent 84%),
  linear-gradient(90deg,transparent 0 47%,#fff2 49%,#fff1 51%,transparent 54%),
  linear-gradient(180deg,var(--rocket-c) 0%,color-mix(in srgb,var(--rocket-c) 75%,var(--rocket-a)) 16%,var(--rocket-a) 23%,color-mix(in srgb,var(--rocket-a) 60%,#14243e) 78%,var(--rocket-c) 100%)!important;
 box-shadow:inset 0 0 0 5px #fff8,inset 0 0 0 10px #07132699,inset 12px 0 24px #fff2,inset -15px 0 24px #0007,0 16px 28px #000b!important;
 filter:drop-shadow(0 0 10px color-mix(in srgb,var(--rocket-a) 48%,transparent))!important;
 transform-origin:50% 85%;transition:filter .25s!important;animation:wholeRocketIdle 3.8s ease-in-out infinite!important;
}
#command-center-home .command-module-grid>a.command-module:before{
 content:""!important;position:absolute!important;inset:8px 10px 22px!important;clip-path:inherit!important;border:0!important;border-radius:0!important;pointer-events:none!important;
 background:linear-gradient(90deg,#fff3,transparent 18% 76%,#0005),linear-gradient(180deg,#fff2,transparent 20% 76%,#0005)!important;
 box-shadow:inset 0 0 0 2px #fff9!important;z-index:1!important
}
#command-center-home .command-module-grid>a.command-module:after{
 content:""!important;position:absolute!important;left:50%!important;top:auto!important;bottom:3px!important;width:34%!important;height:54px!important;
 transform:translateX(-50%)!important;opacity:.85!important;border-radius:0 0 50% 50%!important;
 background:radial-gradient(ellipse at 50% 0%,#fff 0 8%,#ffe88b 20%,#ff9b32 45%,#ed3e25 65%,transparent 78%)!important;
 filter:drop-shadow(0 0 14px #ff7b27)!important;pointer-events:none!important;animation:wholeRocketFlame .22s ease-in-out infinite alternate!important;z-index:2!important
}
#command-center-home .bspm-real-rocket{display:none!important}
#command-center-home .bspm-card-rocket-window{
 position:absolute;z-index:3;left:50%;top:31%;width:64px;height:64px;transform:translateX(-50%);
 border:7px solid #f8e4ae;border-radius:50%;
 background:radial-gradient(circle at 34% 28%,#fff 0 4%,#9be8ff 8%,#2378b5 35%,#071c38 72%);
 box-shadow:0 0 0 5px #13223b,0 0 0 8px #fff9,0 0 26px var(--rocket-b),inset 0 0 13px #fff9
}
#command-center-home .bspm-card-rocket-exhaust{position:absolute;z-index:2;left:50%;bottom:0;width:70%;height:72px;transform:translateX(-50%);pointer-events:none}
#command-center-home .bspm-card-rocket-exhaust i{position:absolute;left:50%;bottom:0;width:18px;height:66px;transform:translateX(-50%);border-radius:50% 50% 65% 65%;background:linear-gradient(180deg,#fff 0%,#fff2a3 20%,#ff9d31 56%,#ed4025 82%,transparent);filter:drop-shadow(0 0 9px #ff8c2a)}
#command-center-home .bspm-card-rocket-exhaust i:nth-child(2){width:11px;height:48px;left:38%;opacity:.85}
#command-center-home .bspm-card-rocket-exhaust i:nth-child(3){width:11px;height:48px;left:62%;opacity:.85}
#command-center-home .command-module-grid>a.command-module>span,
#command-center-home .command-module-grid>a.command-module>strong,
#command-center-home .command-module-grid>a.command-module>small,
#command-center-home .command-module-grid>a.command-module>b{z-index:5!important;position:relative!important;width:84%!important;text-align:center!important}
#command-center-home .command-module-grid>a.command-module>span{font-size:9px!important;letter-spacing:1.8px!important}
#command-center-home .command-module-grid>a.command-module>strong{font-size:clamp(15px,1.5vw,20px)!important;line-height:1.1!important;text-wrap:balance!important}
#command-center-home .command-module-grid>a.command-module>small{font-size:10px!important;line-height:1.3!important}
#command-center-home .command-module-grid>a.command-module>b{font-size:8px!important;letter-spacing:1.1px!important}
#command-center-home .command-module-grid>a.command-module:is(:hover,:focus-visible){transform:translateY(-7px) scale(1.025)!important;filter:drop-shadow(0 0 18px var(--rocket-a)) brightness(1.15)!important;outline:0!important}
#command-center-home .command-module-grid>a.command-module.bspm-ignite{animation:wholeRocketIgnition .12s linear infinite!important;filter:drop-shadow(0 0 22px #ff9d32) brightness(1.2)!important}
#command-center-home .command-module-grid>a.command-module.bspm-ignite:after{height:95px!important;opacity:1!important;filter:drop-shadow(0 0 24px #ffb23e)!important}
#command-center-home .command-module-grid>a.command-module.bspm-launching{animation:wholeRocketLaunch 1.4s cubic-bezier(.15,.72,.2,1) forwards!important;z-index:30!important}
#command-center-home .command-module-grid>a.command-module.bspm-launching:after{height:130px!important;filter:drop-shadow(0 0 30px #fff) drop-shadow(0 0 25px #ff7b27)!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding{animation:wholeRocketBurst .55s ease-out forwards!important;filter:brightness(2.2) drop-shadow(0 0 38px var(--rocket-a))!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding:after{opacity:0!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-card-rocket-window{animation:windowFlash .35s ease-out forwards}
#command-center-home .bspm-launch-status{top:57%!important;max-width:76%!important;font-size:10px!important;letter-spacing:1.1px!important}
#command-center-home .bspm-show-title{top:66%!important;width:78%!important;padding:10px 8px!important;border-radius:9px!important}
#command-center-home .bspm-show-title strong{font-size:clamp(13px,1.4vw,17px)!important}
#command-center-home .bspm-show-title small{font-size:8px!important}
#command-center-home .bspm-firework-burst{top:17%!important;z-index:22!important}
@keyframes wholeRocketIdle{0%,100%{translate:0 0;rotate:-.35deg}50%{translate:0 -5px;rotate:.35deg}}
@keyframes wholeRocketFlame{from{transform:translateX(-50%) scaleY(.78);opacity:.78}to{transform:translateX(-50%) scaleY(1.15);opacity:1}}
@keyframes wholeRocketIgnition{0%,100%{translate:0 0}25%{translate:-2px 1px}50%{translate:2px -1px}75%{translate:-1px -1px}}
@keyframes wholeRocketLaunch{0%{transform:translateY(0) scale(1);opacity:1}14%{transform:translateY(18px) scale(1.04)}100%{transform:translateY(-390px) scale(.48);opacity:.15;filter:brightness(2.8) drop-shadow(0 0 38px #fff)}}
@keyframes wholeRocketBurst{0%{transform:scale(.65);opacity:1}45%{transform:scale(1.08);opacity:1}100%{transform:scale(1.22);opacity:.35}}
@keyframes windowFlash{0%{filter:brightness(1)}50%{filter:brightness(3)}100%{filter:brightness(1.4)}}
@media(max-width:640px){
 #command-center-home .command-preview-launchpad .command-module-grid>a.command-module{height:390px!important;min-height:390px!important;padding:176px 12px 68px!important}
 #command-center-home .bspm-card-rocket-window{width:54px;height:54px;top:30%}
 #command-center-home .command-module-grid>a.command-module>span,#command-center-home .command-module-grid>a.command-module>strong,#command-center-home .command-module-grid>a.command-module>small,#command-center-home .command-module-grid>a.command-module>b{width:82%!important}
}
@media(prefers-reduced-motion:reduce){
 #command-center-home .command-preview-launchpad .command-module-grid>a.command-module,
 #command-center-home .command-module-grid>a.command-module:after{animation:none!important}
}
`;
rocketCss.textContent+="\n/* Whole-card firework rocket silhouette */\n#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;width:min(100%,246px)!important;height:392px!important;min-height:392px!important;margin:8px auto 20px!important;padding:176px 18px 34px!important;box-sizing:border-box!important;overflow:visible!important;clip-path:polygon(50% 0,77% 17%,77% 76%,100% 91%,73% 87%,65% 100%,35% 100%,27% 87%,0 91%,23% 76%,23% 17%)!important;border:0!important;border-radius:0!important;background:linear-gradient(90deg,transparent 0 23%,var(--rocket-c) 24% 28%,transparent 29% 71%,var(--rocket-c) 72% 76%,transparent 77%),linear-gradient(90deg,#07101f,var(--rocket-a) 28%,#fff1c8 50%,var(--rocket-a) 72%,#07101f)!important;filter:drop-shadow(0 12px 14px #000b) drop-shadow(0 0 10px var(--rocket-a))!important;z-index:1!important}\n#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:before{content:\"\"!important;position:absolute!important;inset:5px!important;z-index:0!important;clip-path:polygon(50% 0,75% 17%,75% 76%,94% 89%,71% 85%,64% 97%,36% 97%,29% 85%,6% 89%,25% 76%,25% 17%)!important;background:linear-gradient(90deg,transparent 47%,#fff8 50%,transparent 53%),linear-gradient(180deg,var(--rocket-b),#15233a 28%,#06101e 100%)!important;pointer-events:none!important}\n#command-center-home .command-preview-launchpad .command-module-grid>a.command-module:after{content:\"\"!important;position:absolute!important;left:50%!important;top:10%!important;width:2px!important;height:62%!important;transform:translateX(-50%)!important;background:linear-gradient(#fff9,transparent)!important;opacity:.6!important;pointer-events:none!important}\n#command-center-home .bspm-real-rocket{display:none!important}\n#command-center-home .bspm-card-rocket-window{position:absolute!important;z-index:4!important;top:43%!important;left:50%!important;transform:translate(-50%,-50%)!important;width:48px!important;height:48px!important;border:5px solid var(--rocket-b)!important;border-radius:50%!important;background:radial-gradient(circle at 30% 25%,#fff,#40bce9 35%,#071a34 80%)!important;box-shadow:0 0 0 4px #07101d,0 0 18px var(--rocket-a)!important}\n#command-center-home .bspm-card-rocket-fuse{position:absolute!important;z-index:5!important;top:4%!important;left:50%!important;width:54px!important;height:30px!important;border-top:3px dashed #f4d9a1!important;border-right:3px solid #f4d9a1!important;border-radius:0 18px 0 0!important;transform:rotate(-18deg)!important}\n#command-center-home .bspm-card-rocket-spark{position:absolute!important;z-index:6!important;top:2%!important;left:calc(50% + 25px)!important;width:11px!important;height:11px!important;border-radius:50%!important;background:#fff7bd!important;box-shadow:0 0 7px 4px #ffca4d,0 0 18px 8px #ff6c25!important;animation:bspmFuseSpark .25s steps(2,end) infinite!important}\n#command-center-home .bspm-card-rocket-exhaust{position:absolute!important;z-index:2!important;left:50%!important;bottom:1%!important;width:78px!important;height:72px!important;transform:translateX(-50%)!important;pointer-events:none!important}\n#command-center-home .bspm-card-rocket-exhaust i{position:absolute!important;left:50%!important;bottom:0!important;width:23px!important;height:66px!important;transform:translateX(-50%)!important;border-radius:50% 50% 70% 70%!important;background:linear-gradient(#fff,#fff1a2 20%,#ff9e2c 58%,#e93422 83%,transparent)!important;animation:bspmFlame .13s infinite alternate!important}\n#command-center-home .bspm-card-rocket-exhaust i:nth-child(2){width:13px!important;height:50px!important;left:29%!important}\n#command-center-home .bspm-card-rocket-exhaust i:nth-child(3){width:13px!important;height:50px!important;left:71%!important}\n#command-center-home .command-module-grid>a.command-module>span,#command-center-home .command-module-grid>a.command-module>strong,#command-center-home .command-module-grid>a.command-module>small,#command-center-home .command-module-grid>a.command-module>b{position:relative!important;z-index:7!important;display:block!important;width:84%!important;text-align:center!important;text-shadow:0 2px 8px #000,0 0 12px #000!important}\n#command-center-home .command-module-grid>a.command-module>strong{font-size:clamp(14px,1.4vw,18px)!important;color:#fff!important}\n#command-center-home .command-module-grid>a.command-module>small{font-size:10px!important;color:#f2f5fa!important}\n#command-center-home .bspm-show-title,#command-center-home .bspm-launch-status,#command-center-home .bspm-firework-burst{display:none!important}\n#command-center-home .command-module-grid>a.command-module.bspm-ignite{animation:bspmCardIgnite .12s linear infinite!important;filter:brightness(1.5) drop-shadow(0 0 25px #ffb13b)!important}\n#command-center-home .command-module-grid>a.command-module.bspm-launching{animation:bspmCardLift .7s ease-in forwards!important;z-index:80!important}\n#command-center-home .command-module-grid>a.command-module.bspm-exploding{animation:bspmCardFlash .3s ease-out forwards!important}\n@keyframes bspmFuseSpark{0%{transform:scale(.7);opacity:.7}100%{transform:scale(1.35);opacity:1}}\n@keyframes bspmFlame{from{transform:translateX(-50%) scaleY(.78);opacity:.8}to{transform:translateX(-50%) scaleY(1.2);opacity:1}}\n@keyframes bspmCardIgnite{0%,100%{translate:0 0}25%{translate:-2px 1px}50%{translate:2px -1px}75%{translate:-1px -1px}}\n@keyframes bspmCardLift{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-120px) scale(.75);opacity:.12}}\n@keyframes bspmCardFlash{0%{filter:brightness(1)}50%{filter:brightness(3)}100%{filter:brightness(1.2)}}\n@media(max-width:640px){#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{width:min(100%,230px)!important;height:365px!important;min-height:365px!important;padding:162px 14px 30px!important}}\n";rocketCss.textContent+="\n.bspm-launch-overlay{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,#14284b,#071326 50%,#020611);color:#fff;pointer-events:none;isolation:isolate}\n.bspm-launch-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 20%,#0009 100%)}\n.bspm-launch-count{position:absolute;top:12%;left:50%;transform:translateX(-50%);z-index:8;white-space:nowrap;color:#ffe4a1;font:900 12px system-ui,sans-serif;letter-spacing:.24em;text-shadow:0 0 16px #ff9d32}\n.bspm-launch-count b{margin-left:9px;font-size:clamp(30px,6vw,58px);color:#fff}\n.bspm-flight-rocket{position:absolute;z-index:4;width:76px;height:212px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 18px #ff9e32);transition:top 1.15s cubic-bezier(.18,.72,.22,1),left 1.15s ease,transform 1.15s ease,opacity .25s}\n.flight-body{position:absolute;left:19px;top:51px;width:38px;height:120px;border:2px solid #fff0c5;border-radius:45% 45% 24% 24%;background:linear-gradient(90deg,#09182e,#f4e2b6 43%,#bd8739 52%,#152744)}\n.flight-nose{position:absolute;left:19px;top:6px;width:38px;height:62px;background:linear-gradient(90deg,#8d2630,#f5d58d 55%,#9e2531);clip-path:polygon(50% 0,100% 100%,0 100%)}\n.flight-window{position:absolute;left:28px;top:92px;width:20px;height:20px;border:4px solid #ffe7a8;border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff,#3bc5ef 35%,#07335b 78%);box-shadow:0 0 18px #51d7ff}\n.flight-fin{position:absolute;top:135px;width:25px;height:57px;background:linear-gradient(135deg,#e4bd72,#9b2735);border:2px solid #ffe1a1}\n.flight-fin.left{left:0;clip-path:polygon(100% 0,100% 100%,0 100%,35% 28%)}\n.flight-fin.right{right:0;clip-path:polygon(0 0,100% 28%,100% 100%,0 100%)}\n.flight-flame{position:absolute;left:27px;top:166px;width:22px;height:48px;background:linear-gradient(#fff,#ffe68a 20%,#ff8a26 62%,#e52e22);clip-path:polygon(15% 0,85% 0,100% 45%,50% 100%,0 45%);filter:drop-shadow(0 0 12px #ff7625);animation:bspmFlame .12s infinite alternate}\n.flight-fuse{position:absolute;left:47px;top:16px;width:24px;height:23px;border-top:3px dashed #f8dfab;border-right:3px solid #f8dfab;border-radius:0 15px 0 0}\n.flight-spark{position:absolute;left:66px;top:10px;width:9px;height:9px;border-radius:50%;background:#fff8c5;box-shadow:0 0 8px 5px #ffbb44,0 0 24px 11px #ff6428;animation:bspmFuseSpark .18s infinite alternate}\n.bspm-flight-smoke{position:absolute;left:50%;top:67%;width:260px;height:190px;transform:translateX(-50%);opacity:0;background:radial-gradient(ellipse,#c7d0dc66,#75869c33 35%,transparent 70%);filter:blur(13px)}\n.is-launching .bspm-flight-smoke{opacity:1;animation:bspmSmokeLift .8s ease-out forwards}\n.is-launching .bspm-flight-rocket{left:50%!important;top:31%!important;transform:translate(-50%,-50%) scale(.62)}\n.is-launching .flight-flame{height:82px}\n.bspm-flight-burst{position:absolute;z-index:5;left:50%;top:33%;width:1px;height:1px}\n.bspm-flight-burst i{position:absolute;left:0;top:0;width:5px;height:5px;border-radius:50%;background:var(--particle);box-shadow:0 0 9px 2px var(--particle);opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0)}\n.is-bursting .bspm-flight-rocket{opacity:0;transform:translate(-50%,-50%) scale(.05)}\n.is-bursting .bspm-flight-burst i{animation:bspmRocketParticle 1.05s cubic-bezier(.1,.7,.2,1) var(--delay) forwards}\n.is-bursting .bspm-flight-burst:before,.is-bursting .bspm-flight-burst:after{content:\"\";position:absolute;left:0;top:0;width:12px;height:12px;border:2px solid #fff4c4;border-radius:50%;transform:translate(-50%,-50%);animation:bspmRocketShock .9s ease-out forwards}\n.is-bursting .bspm-flight-burst:after{animation-delay:.12s;border-color:#ffb43e}\n.bspm-flight-title{position:absolute;z-index:7;left:50%;top:33%;width:min(88vw,820px);transform:translate(-50%,-50%) scale(.2);opacity:0;text-align:center;padding:22px 18px;border:1px solid #f5d28b88;border-radius:20px;background:linear-gradient(110deg,#06142de8,#111b33e8,#32101be8);box-shadow:0 0 55px #f2b34d55,inset 0 0 28px #fff1}\n.bspm-flight-title strong{display:block;color:#fff4d5;font:900 clamp(22px,4vw,48px)/1.08 system-ui,sans-serif;letter-spacing:.045em;text-shadow:0 0 18px #ffbf58;overflow-wrap:anywhere}\n.bspm-flight-title small{display:block;margin-top:10px;color:#d8e7fb;font:800 clamp(10px,1.5vw,15px)/1.4 system-ui,sans-serif;letter-spacing:.16em}\n.is-bursting .bspm-flight-title{animation:bspmTitleBloom .8s cubic-bezier(.12,.8,.2,1) .15s forwards}\n.bspm-flight-brand{position:absolute;left:50%;bottom:5%;transform:translateX(-50%);white-space:nowrap;color:#b8c7dc;font:800 9px system-ui,sans-serif;letter-spacing:.18em}\n.bspm-flight-brand span{color:#f4c96e}\n@keyframes bspmRocketParticle{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(0) scale(.5)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(calc(-1 * var(--distance))) scale(.08)}}\n@keyframes bspmRocketShock{0%{opacity:1;scale:.1}100%{opacity:0;scale:25}}\n@keyframes bspmTitleBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.15)}60%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}\n@keyframes bspmSmokeLift{0%{transform:translate(-50%,0) scale(.5);opacity:0}45%{opacity:.85}100%{transform:translate(-50%,-45%) scale(1.5);opacity:0}}\n";rocketCss.textContent+="\n/* Keep decorative rocket parts out of the card text layout */\n#command-center-home .command-module-grid>a.command-module>.bspm-card-rocket-window{position:absolute!important;display:block!important;width:48px!important;height:48px!important;left:50%!important;top:43%!important;z-index:4!important}\n#command-center-home .command-module-grid>a.command-module>.bspm-card-rocket-fuse{position:absolute!important;display:block!important;width:54px!important;height:30px!important;left:50%!important;top:4%!important;z-index:5!important}\n#command-center-home .command-module-grid>a.command-module>.bspm-card-rocket-spark{position:absolute!important;display:block!important;width:11px!important;height:11px!important;left:calc(50% + 25px)!important;top:2%!important;z-index:6!important}\n#command-center-home .command-module-grid>a.command-module>.bspm-card-rocket-exhaust{position:absolute!important;display:block!important;width:78px!important;height:72px!important;left:50%!important;bottom:1%!important;top:auto!important;z-index:2!important}\n#command-center-home .command-module-grid>a.command-module>.bspm-smoke-trail,\n#command-center-home .command-module-grid>a.command-module>.bspm-launch-ring,\n#command-center-home .command-module-grid>a.command-module>.bspm-launch-flash,\n#command-center-home .command-module-grid>a.command-module>.bspm-firework-burst,\n#command-center-home .command-module-grid>a.command-module>.bspm-launch-status,\n#command-center-home .command-module-grid>a.command-module>.bspm-show-title{display:none!important}\n";rocketCss.textContent+="
/* Premium command-card ignition and liftoff upgrade */
#command-center-home .command-module-grid>a.command-module{transform-origin:50% 88%;will-change:transform,filter,opacity}
#command-center-home .command-module-grid>a.command-module.bspm-ignite{animation:bspmPremiumIgnite .72s cubic-bezier(.2,.8,.2,1) both!important;border-color:#fff0b0!important;box-shadow:0 0 0 2px #ffcf69aa,0 0 24px #ff8b32,0 0 58px #ff4e2b88,inset 0 0 34px #ffb43e55!important;filter:brightness(1.32) saturate(1.35)!important}
#command-center-home .command-module-grid>a.command-module.bspm-ignite:before{background:radial-gradient(ellipse at 50% 65%,#fff9d6aa 0,#ffb43e66 18%,transparent 62%)!important;animation:bspmCardCorePulse .18s ease-in-out infinite alternate}
#command-center-home .command-module-grid>a.command-module.bspm-launching{animation:bspmPremiumLiftoff .95s cubic-bezier(.12,.78,.18,1) forwards!important;pointer-events:none}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-real-rocket{animation:rocketLaunch 1s cubic-bezier(.15,.72,.2,1) forwards,rocketIgnite .25s ease-in-out infinite alternate!important}
#command-center-home .command-module-grid>a.command-module.bspm-launching .bspm-card-rocket-exhaust{opacity:1!important;transform:translateY(0) scale(1.5)!important;filter:blur(1px) drop-shadow(0 0 18px #ff8c2b)!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding{animation:bspmCardAfterglow .65s ease-out both!important}
#command-center-home .command-module-grid>a.command-module.bspm-exploding .bspm-launch-ring{animation:bspmCardRing .8s ease-out both!important}
.bspm-launch-overlay{background:radial-gradient(ellipse at 50% 36%,#1b3a61 0,#091a31 42%,#020611 100%)!important}
.bspm-launch-overlay:before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:repeating-linear-gradient(115deg,transparent 0 11%,#ffffff05 11.2% 11.35%,transparent 11.6% 22%),radial-gradient(ellipse at 50% 75%,#ff9c3420,transparent 50%);animation:bspmLaunchAtmosphere 2s ease-in-out infinite alternate}
.bspm-launch-count{top:9%!important;padding:11px 22px;border:1px solid #f6d38b88;border-radius:999px;background:#07172bd9;box-shadow:0 0 24px #f4b94b55,inset 0 1px #fff5;backdrop-filter:blur(12px)}
.bspm-flight-rocket{filter:drop-shadow(0 0 12px #ffb23e) drop-shadow(0 0 30px #ff572b)!important}
.is-launching .bspm-flight-rocket{top:27%!important;transform:translate(-50%,-50%) scale(.78) rotate(-4deg)!important}
.is-launching .bspm-flight-rocket:after{content:"";position:absolute;left:50%;top:78%;width:76px;height:170px;transform:translateX(-50%);background:linear-gradient(180deg,#fff9c9,#ffb33d99 25%,#ff5b2599 58%,transparent);filter:blur(14px);z-index:-1}
.bspm-flight-smoke{width:380px!important;height:260px!important;filter:blur(18px)!important;background:radial-gradient(ellipse,#e5edf088,#9eafc855 35%,#ff9d3222 52%,transparent 72%)!important}
.is-launching .bspm-flight-smoke{animation:bspmSmokeLift 1.05s ease-out forwards!important}
.bspm-flight-burst i{width:7px!important;height:7px!important;box-shadow:0 0 12px 3px var(--particle),0 0 26px var(--particle)!important}
.is-bursting .bspm-flight-burst i{animation-duration:1.55s!important}
.bspm-flight-title{top:32%!important;border-color:#ffe2a4!important;background:linear-gradient(110deg,#06142df5,#142c4df2,#3a1520f2)!important;box-shadow:0 0 28px #ffcb6577,0 0 90px #ff9f3355,inset 0 0 30px #fff2!important;backdrop-filter:blur(16px)}
.bspm-flight-title strong{font-weight:1000!important;letter-spacing:.065em!important;text-shadow:0 0 10px #fff,0 0 28px #ffbd4d,0 4px 22px #000!important}
.bspm-flight-brand{bottom:3%!important;color:#f5dca9!important;text-shadow:0 2px 8px #000,0 0 14px #e7a940}
@keyframes bspmPremiumIgnite{0%,100%{transform:translateY(0) rotate(0) scale(1)}15%{transform:translate(-3px,1px) rotate(-.7deg) scale(1.005)}30%{transform:translate(3px,-1px) rotate(.7deg) scale(1.012)}45%{transform:translate(-2px,0) rotate(-.4deg) scale(1.018)}60%{transform:translate(2px,-2px) rotate(.4deg) scale(1.025)}80%{transform:translateY(-5px) scale(1.035)}}
@keyframes bspmPremiumLiftoff{0%{transform:translateY(-5px) scale(1.035);opacity:1;filter:brightness(1.5)}24%{transform:translateY(10px) scale(1.02);opacity:1}100%{transform:translateY(-115px) scale(.88) rotate(-2deg);opacity:.12;filter:brightness(2.4) blur(2px)}}
@keyframes bspmCardAfterglow{0%{opacity:.12;filter:brightness(2.5)}100%{opacity:1;filter:brightness(1)}}
@keyframes bspmCardRing{0%{transform:scale(.2);opacity:1}100%{transform:scale(4.5);opacity:0}}
@keyframes bspmCardCorePulse{to{filter:brightness(1.9)}}
@keyframes bspmLaunchAtmosphere{to{opacity:.48;filter:hue-rotate(18deg)}}
@media(prefers-reduced-motion:reduce){#command-center-home .command-module-grid>a.command-module.bspm-ignite,#command-center-home .command-module-grid>a.command-module.bspm-launching{animation:none!important}}
";
document.head.appendChild(rocketCss);
const rocketRepairCss=document.createElement("style");rocketRepairCss.textContent="\n .command-nav{position:sticky!important;top:12px!important;z-index:10050!important;overflow-x:auto!important;overflow-y:visible!important}\n .command-nav a{min-width:112px!important;height:38px!important;clip-path:polygon(0 14%,76% 14%,100% 50%,76% 86%,0 86%,8% 50%)!important;border:1px solid #f4d58b!important;border-radius:0!important;background:linear-gradient(180deg,#fff1c6 0%,#bd873d 16%,#21466b 35%,#071326 72%,#a12d3c 88%,#f7d991 100%)!important;box-shadow:inset 0 1px #fff9,0 0 13px var(--glow,#eac16a)!important}\n .command-nav a:before{left:16px!important;width:9px!important;height:9px!important}\n .command-nav a:after{left:-7px!important;width:20px!important;height:6px!important}\n .bspm-mini-count{position:absolute;z-index:8;top:10%;left:50%;transform:translateX(-50%);padding:11px 20px;border:1px solid #f5d28b;border-radius:999px;background:#07172be8;color:#ffe7ad;font:950 12px system-ui;letter-spacing:.18em;white-space:nowrap;box-shadow:0 0 26px #ffae3d77}\n .bspm-mini-flight .bspm-mini-rocket{animation:none!important}\n .bspm-mini-flight .bspm-mini-burst i{animation-play-state:paused!important}\n .bspm-mini-flight:after{animation-play-state:paused!important}\n .bspm-mini-flight .bspm-mini-title{animation:none!important}\n .bspm-mini-flight.is-launching .bspm-mini-rocket{animation:miniRocketFly 1s cubic-bezier(.15,.72,.2,1) forwards!important}\n .bspm-mini-flight.is-bursting .bspm-mini-burst i{animation-play-state:running!important}\n .bspm-mini-flight.is-bursting:after{animation-play-state:running!important}\n .bspm-mini-flight.is-bursting .bspm-mini-title{animation:miniTitleBloom .8s ease-out .12s forwards!important}\n .command-nav a.mini-rocket-ignite{animation:miniRocketShake .08s linear infinite!important;filter:drop-shadow(0 0 22px #ff9d32) brightness(1.6)!important}\n .command-nav a.mini-rocket-ignite:before{animation:miniFuseSpark .12s steps(2,end) infinite!important}\n .command-nav a.mini-rocket-ignite:after{width:30px!important;height:10px!important;animation:miniFuseFlare .08s infinite alternate!important}\n #command-center-home .bspm-real-rocket{display:block!important;visibility:visible!important;opacity:1!important}\n .is-launching .bspm-flight-rocket{top:50%!important}\n .bspm-flight-burst{top:50%!important}\n .bspm-flight-title{top:50%!important}\n";document.head.appendChild(rocketRepairCss);

/* FINAL ROCKET VISIBILITY + PRESENTATION FIX — actual rocket artwork must be visible */
const bspmRocketFinalCss=document.createElement("style");
bspmRocketFinalCss.id="bspm-rocket-final-visibility";
bspmRocketFinalCss.textContent=`
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module{isolation:isolate!important;overflow:visible!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket{
 display:block!important;visibility:visible!important;opacity:1!important;position:absolute!important;
 left:50%!important;top:3%!important;width:82%!important;height:69%!important;max-width:205px!important;
 transform:translateX(-50%)!important;z-index:3!important;overflow:visible!important;pointer-events:none!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-shell{
 fill:var(--rocket-a,#244c78)!important;stroke:#fff0c4!important;stroke-width:3!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-nose{
 fill:var(--rocket-c,#b93645)!important;stroke:#ffe4a4!important;stroke-width:3!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-fin{
 fill:var(--rocket-c,#b93645)!important;stroke:#ffe4a4!important;stroke-width:3!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-window{
 fill:#38bce9!important;stroke:#fff0bd!important;stroke-width:7!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-fuse{
 fill:none!important;stroke:#ffe7ac!important;stroke-width:4!important;stroke-dasharray:6 4!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket .rocket-spark{
 fill:#fff7bd!important;filter:drop-shadow(0 0 7px #ffb52e)!important;
}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-card-rocket-window{display:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-card-rocket-fuse,
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-card-rocket-spark{display:none!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>span:not(.bspm-card-rocket-exhaust){z-index:8!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module>strong{margin-top:2px!important;text-shadow:0 2px 5px #000,0 0 14px #000!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module.bspm-ignite>.bspm-real-rocket{animation:rocketCharge .55s ease-in-out infinite alternate!important}
#command-center-home .command-preview-launchpad .command-module-grid>a.command-module.bspm-launching>.bspm-real-rocket{animation:rocketLaunchElite 1.25s cubic-bezier(.12,.75,.18,1) forwards!important}
@media(max-width:640px){
 #command-center-home .command-preview-launchpad .command-module-grid>a.command-module>.bspm-real-rocket{width:86%!important;height:67%!important;top:3%!important}
}
`;
document.head.appendChild(bspmRocketFinalCss);

const rocketModels=["<path class=\"rocket-fin\" d=\"M82 178 42 224 83 211Z\"/><path class=\"rocket-fin\" d=\"M138 178 178 224 137 211Z\"/><rect class=\"rocket-shell\" x=\"78\" y=\"77\" width=\"64\" height=\"151\" rx=\"24\"/><path class=\"rocket-nose\" d=\"M78 91 110 20 142 91Z\"/><path d=\"M86 119H134M84 190H136\" stroke=\"var(--rocket-b)\" stroke-width=\"3\" opacity=\".75\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"151\" r=\"17\"/>","<path class=\"rocket-fin\" d=\"M83 174 22 238 79 214Z\"/><path class=\"rocket-fin\" d=\"M137 174 198 238 141 214Z\"/><path class=\"rocket-shell\" d=\"M110 72Q80 85 87 218L110 236 133 218Q140 85 110 72Z\"/><path class=\"rocket-nose\" d=\"M87 92 110 8 133 92Z\"/><path d=\"M96 121H124M94 189H126\" stroke=\"var(--rocket-b)\" stroke-width=\"3\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"151\" r=\"14\"/>","<path class=\"rocket-fin\" d=\"M82 176 36 216 82 211Z\"/><path class=\"rocket-fin\" d=\"M138 176 184 216 138 211Z\"/><path class=\"rocket-shell\" d=\"M78 112Q78 74 110 70Q142 74 142 112V204Q142 229 110 236Q78 229 78 204Z\"/><path class=\"rocket-nose\" d=\"M78 117Q79 47 110 18Q141 47 142 117Z\"/><path d=\"M83 128H137M83 190H137\" stroke=\"var(--rocket-b)\" stroke-width=\"4\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"157\" r=\"19\"/>","<path class=\"rocket-fin\" d=\"M78 165 19 235 79 214Z\"/><path class=\"rocket-fin\" d=\"M142 165 201 235 141 214Z\"/><path class=\"rocket-shell\" d=\"M76 89Q110 70 144 89L137 226H83Z\"/><path class=\"rocket-nose\" d=\"M76 94 110 11 144 94Z\"/><path d=\"M84 119 136 119M82 190H138\" stroke=\"var(--rocket-b)\" stroke-width=\"3\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"151\" r=\"16\"/>","<path class=\"rocket-fin\" d=\"M76 171 27 225 78 211Z\"/><path class=\"rocket-fin\" d=\"M144 171 193 225 142 211Z\"/><rect class=\"rocket-shell\" x=\"73\" y=\"87\" width=\"74\" height=\"142\" rx=\"16\"/><path class=\"rocket-nose\" d=\"M73 93 110 25 147 93Z\"/><path d=\"M81 112H139M81 188H139\" stroke=\"var(--rocket-b)\" stroke-width=\"4\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"150\" r=\"18\"/><path d=\"M110 96V109\" stroke=\"var(--rocket-b)\" stroke-width=\"3\"/>","<path class=\"rocket-fin\" d=\"M80 168 20 230 82 212Z\"/><path class=\"rocket-fin\" d=\"M140 168 200 230 138 212Z\"/><path class=\"rocket-shell\" d=\"M78 83Q110 69 142 83L138 227H82Z\"/><path class=\"rocket-nose\" d=\"M78 88 110 16 142 88Z\"/><path d=\"M86 117H134M84 185H136\" stroke=\"var(--rocket-b)\" stroke-width=\"3\"/><circle class=\"rocket-window\" cx=\"110\" cy=\"149\" r=\"16\"/><path d=\"M91 205H129\" stroke=\"var(--rocket-b)\" stroke-width=\"3\"/>"];
const installRocketCards=()=>{
 const cards=[...document.querySelectorAll("#command-center-home .command-preview-launchpad .command-preview-grid>a.command-module")];
 cards.forEach((card,index)=>{
  if(card.dataset.bspmRocketReady==="real")return;card.dataset.bspmRocketReady="real";
  const d=rocketThemes[index%rocketThemes.length];["a","b","c"].forEach(k=>card.style.setProperty("--rocket-"+k,d[k]));
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 220 270");svg.setAttribute("class","bspm-real-rocket");svg.setAttribute("aria-hidden","true");
  svg.classList.add("rocket-model-"+(index%6));svg.innerHTML='<path d="M101 220 L110 263 L119 220" fill="#d7dce7" stroke="#fff" stroke-width="2"/>'+rocketModels[index%rocketModels.length]+'<circle cx="104" cy="145" r="5" fill="#fff" opacity=".65"/><path d="M110 28 Q153 14 166 2" class="rocket-fuse"/><circle class="rocket-spark" cx="167" cy="2" r="6"/><path d="M96 226H124" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g class="rocket-flame"><path d="M91 226 Q110 278 129 226 Q110 241 91 226Z" fill="#ff5b27"/><path d="M101 226 Q110 257 119 226 Q110 236 101 226Z" fill="#ffd85d"/><path d="M106 226 Q110 244 114 226Z" fill="#fff"/></g>';
  svg.hidden=false;card.prepend(svg);const rocketWindow=document.createElement("span");rocketWindow.className="bspm-card-rocket-window";rocketWindow.setAttribute("aria-hidden","true");card.append(rocketWindow);const exhaust=document.createElement("span");exhaust.className="bspm-card-rocket-exhaust";exhaust.setAttribute("aria-hidden","true");exhaust.innerHTML='<i></i><i></i><i></i>';card.append(exhaust);const smoke=document.createElement("span");smoke.className="bspm-smoke-trail";for(let m=0;m<12;m++){const puff=document.createElement("i");puff.style.setProperty("--sx",(Math.cos(m*2.4)*45)+"px");puff.style.setProperty("--sy",(45+m*9)+"px");puff.style.animationDelay=(m*.035)+"s";smoke.append(puff)}card.append(smoke);const ring=document.createElement("span");ring.className="bspm-launch-ring";card.append(ring);const status=document.createElement("span");status.className="bspm-launch-status";status.setAttribute("aria-live","polite");status.textContent="READY TO IGNITE";card.append(status);const flash=document.createElement("span");flash.className="bspm-launch-flash";card.append(flash);
  const burst=document.createElement("span");burst.className="bspm-firework-burst burst-"+d.burst;for(let n=0;n<84;n++){const p=document.createElement("i");const ring=n%3;const angle=n*360/28+index*17+(ring*5);p.style.setProperty("--ang",angle+"deg");p.style.setProperty("--dist",(ring===0?78:ring===1?118:158)+(n%5)*7+"px");p.style.setProperty("--p",[d.a,d.b,d.c,"#fff"][n%4]);p.style.setProperty("--delay",(ring*.11+(n%7)*.008)+"s");burst.append(p)}card.append(burst);const showTitle=document.createElement("span");showTitle.className="bspm-show-title";const showHeading=document.createElement("strong");showHeading.textContent=(card.querySelector("strong")?.textContent||d.show).trim();const showMotto=document.createElement("small");showMotto.textContent=d.motto;showTitle.append(showHeading,showMotto);card.append(showTitle);const cardFuse=document.createElement("span");cardFuse.className="bspm-card-rocket-fuse";cardFuse.setAttribute("aria-hidden","true");card.append(cardFuse);const fuseSpark=document.createElement("span");fuseSpark.className="bspm-card-rocket-spark";fuseSpark.setAttribute("aria-hidden","true");card.append(fuseSpark);
  card.addEventListener("click",event=>{
   const href=card.getAttribute("href");
   if(!href||!href.startsWith("#")||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||card.dataset.bspmBusy==="1")return;
   event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();card.dataset.bspmBusy="1";
   const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   const title=(card.querySelector("strong")?.textContent||d.show).trim();
   const rect=card.getBoundingClientRect();
   const overlay=document.createElement("div");overlay.className="bspm-mini-flight bspm-card-flight";overlay.setAttribute("role","status");overlay.setAttribute("aria-live","assertive");overlay.setAttribute("aria-label","Launching "+title);
   const rocket=document.createElement("div");rocket.className="bspm-mini-rocket";rocket.style.setProperty("--sx",(rect.left+rect.width/2)+"px");rocket.style.setProperty("--sy",(rect.top+rect.height/2)+"px");rocket.innerHTML="<i></i>";
   const count=document.createElement("div");count.className="bspm-mini-count";count.textContent="FUSE IGNITED • 3";
   const burst=document.createElement("div");burst.className="bspm-mini-burst";
   const colors=[d.a,d.b,d.c,"#fff","#7de6b3","#c4a1ff"];
   for(let i=0;i<168;i++){const p=document.createElement("i");p.style.setProperty("--a",i*2.142857+"deg");p.style.setProperty("--r",-(100+(i%8)*27)+"px");p.style.setProperty("--p",colors[i%colors.length]);p.style.setProperty("--d",(1+(i%12)*.014)+"s");burst.append(p)}
   const titlePanel=document.createElement("div");titlePanel.className="bspm-mini-title";
   const heading=document.createElement("strong");heading.textContent=title;
   const subtitle=document.createElement("small");subtitle.textContent="BLACK SHEEP PATRIOT MEDIA • STURDY WE UP";
   titlePanel.append(heading,subtitle);
   overlay.append(count,rocket,burst,titlePanel);document.body.append(overlay);
   card.classList.add("bspm-ignite");
   const times=reduced?{two:30,one:60,launch:90,burst:180,finish:650}:{two:420,one:840,launch:1080,burst:2050,finish:2950};
   window.setTimeout(()=>count.textContent="FUSE BURNING • 2",times.two);
   window.setTimeout(()=>count.textContent="IGNITION SEQUENCE • 1",times.one);
   window.setTimeout(()=>{card.classList.remove("bspm-ignite");overlay.classList.add("is-launching");count.textContent="LIFTOFF • FULL THRUST"},times.launch);
   window.setTimeout(()=>{overlay.classList.add("is-bursting");count.textContent="FIREWORKS • "+title.toUpperCase()},times.burst);
   window.setTimeout(()=>{overlay.remove();card.dataset.bspmBusy="0";window.location.hash=href.slice(1)},times.finish);
  },true);
 });
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installRocketCards,{once:true});else installRocketCards();

/* RESTORED ORIGINAL MINI ROCKET TABS — same small-tab flight and center-screen burst across every command nav */
const installMiniRocketTabs=()=>{
 const navs=[...document.querySelectorAll(".command-nav, .header .nav")];
 if(!navs.length)return;
 navs.forEach(nav=>nav.dataset.miniRockets="1");
 const css=document.createElement("style");
 css.id="bspm-original-mini-rocket-tabs";
 css.textContent=`
 .command-nav,.header .nav{position:sticky!important;top:0!important;z-index:10050!important;display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;gap:8px!important;overflow-x:auto!important;overflow-y:visible!important;padding:10px!important;border:1px solid #d9b76a88!important;border-radius:14px!important;background:linear-gradient(180deg,#061326f5,#081a2bf2)!important;backdrop-filter:blur(15px)!important}
 .command-nav a,.header .nav a{position:relative!important;isolation:isolate!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;min-width:112px!important;max-width:210px!important;height:38px!important;padding:0 13px 0 34px!important;clip-path:none!important;border:1px solid #d9b76a!important;border-radius:9px!important;background:linear-gradient(145deg,#142c4a 0%,#071326 72%,#341b2a 100%)!important;color:#fff!important;font-size:9px!important;font-weight:950!important;letter-spacing:.45px!important;text-shadow:0 2px 5px #000!important;box-shadow:inset 0 1px #ffffff20,0 3px 10px #0008!important;filter:drop-shadow(0 0 5px var(--glow,#eac16a))!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;transition:transform .2s ease,box-shadow .2s ease!important}
 .command-nav a:before,.header .nav a:before{content:"🚀";position:absolute;left:9px;top:50%;width:19px;height:19px;display:grid;place-items:center;transform:translateY(-50%) rotate(-38deg);font-size:15px;line-height:1;filter:drop-shadow(0 0 5px var(--glow,#eac16a))}
 .command-nav a:after,.header .nav a:after{content:"";position:absolute;left:5px;top:50%;width:10px;height:3px;transform:translateY(-50%);border-radius:50%;background:linear-gradient(90deg,transparent,#ff572b,#fff0a5);filter:drop-shadow(0 0 5px #ff9b32);animation:miniRocketIdle .25s infinite alternate}
 .command-nav a:hover,.header .nav a:hover,.command-nav a.active-tab,.header .nav a.active-tab{filter:drop-shadow(0 0 15px var(--glow)) brightness(1.3)!important;transform:translateY(-2px) scale(1.04)!important}
 .command-nav a.mini-rocket-ignite,.header .nav a.mini-rocket-ignite{animation:miniRocketShake .08s linear infinite!important;filter:drop-shadow(0 0 20px #ff9d32) brightness(1.5)!important}
 .bspm-mini-flight{position:fixed;inset:0;z-index:2147483646;pointer-events:none;background:radial-gradient(ellipse at center,#142c4d,#071326 60%,#02050c)}
 .bspm-mini-rocket{position:absolute;left:var(--sx);top:var(--sy);width:150px;height:48px;transform:translate(-50%,-50%);border:0;border-radius:0;background:linear-gradient(180deg,#fff4c9 0%,#c18b45 16%,#24517b 32%,#102641 70%,#a62d42 88%,#f6d68e 100%);clip-path:polygon(0 42%,12% 42%,20% 8%,77% 8%,100% 50%,77% 92%,20% 92%,12% 58%,0 58%,7% 50%);box-shadow:0 0 24px #ffb43e;filter:drop-shadow(0 0 12px #ffb43e);animation:miniRocketFly 1s cubic-bezier(.15,.72,.2,1) forwards}
 .bspm-mini-rocket:before{content:"";position:absolute;left:26%;top:23%;width:19px;height:19px;border:4px solid #ffe7aa;border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff,#3bc5ef 40%,#09203d);box-shadow:0 0 14px #55dfff}
 .bspm-mini-rocket:after{content:"";position:absolute;left:-42px;top:14px;width:52px;height:20px;background:linear-gradient(90deg,transparent,#ff4e26,#ffe8a0,#fff);clip-path:polygon(0 50%,100% 0,100% 100%);filter:drop-shadow(0 0 12px #ff8b29)}
 .bspm-mini-title{position:absolute;left:50%;top:50%;width:min(90vw,760px);transform:translate(-50%,-50%) scale(.2);opacity:0;padding:24px 18px;text-align:center;border:1px solid #f5d28b;border-radius:20px;background:linear-gradient(110deg,#06142df2,#142b49f2,#35101cf2);box-shadow:0 0 55px #f2b34d88,inset 0 0 25px #fff2;animation:miniTitleBloom .8s ease-out 1s forwards}
 .bspm-mini-title strong{display:block;color:#fff1d0;font:1000 clamp(23px,4vw,46px)/1.1 system-ui;text-shadow:0 0 18px #ffc45c}
 .bspm-mini-title small{display:block;margin-top:9px;color:#dce9fa;font:900 10px system-ui;letter-spacing:.18em}
 .bspm-mini-burst{position:absolute;left:50%;top:50%;width:1px;height:1px;z-index:3}
 .bspm-mini-burst i{position:absolute;width:6px;height:6px;border-radius:50%;background:var(--p);box-shadow:0 0 12px 3px var(--p);animation:miniParticle .95s ease-out var(--d) forwards}
 @keyframes miniRocketIdle{to{opacity:.35;transform:translateY(-50%) scaleX(.55)}}
 @keyframes miniRocketShake{0%,100%{translate:0 0}25%{translate:-2px 1px}50%{translate:2px -1px}75%{translate:-1px -1px}}
 @keyframes miniRocketFly{0%{left:var(--sx);top:var(--sy);transform:translate(-50%,-50%) scale(.55)}25%{transform:translate(-50%,-50%) rotate(-5deg) scale(1.1)}100%{left:50%;top:50%;transform:translate(-50%,-50%) scale(1.25);opacity:0}}
 @keyframes miniParticle{0%{opacity:1;transform:rotate(var(--a)) translateY(0)}100%{opacity:0;transform:rotate(var(--a)) translateY(var(--r)) scale(.08)}}
 @keyframes miniTitleBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}65%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
 @media(max-width:620px){.command-nav,.header .nav{top:0!important;gap:5px!important;padding:8px!important}.command-nav a,.header .nav a{min-width:100px!important;height:34px!important;font-size:8px!important}}
 `;
 css.textContent+=`
 /* 2027 REFINED ROCKET SYSTEM — upright, unmistakable rockets; never bullet silhouettes */
 .command-nav,.header .nav{gap:7px!important;padding:8px!important;border:1px solid #cba75e!important;border-radius:13px!important;background:linear-gradient(180deg,#071629f7,#0b1c30f5)!important;box-shadow:0 12px 30px #0008,inset 0 1px #ffffff18!important}
 .command-nav a,.header .nav a{height:42px!important;min-width:124px!important;padding:0 13px 0 38px!important;border:1px solid #b9934e!important;border-radius:8px 15px 8px 15px!important;background:linear-gradient(135deg,#183655,#09182b 68%,#351c2a)!important;box-shadow:inset 0 1px #ffffff20,0 5px 14px #0009!important;filter:none!important;letter-spacing:.55px!important;font-size:9px!important}
 .command-nav a:before,.header .nav a:before{content:"🚀"!important;left:10px!important;width:22px!important;height:22px!important;font-size:19px!important;transform:translateY(-50%) rotate(-42deg)!important;filter:drop-shadow(0 0 5px var(--glow))!important}
 .command-nav a:after,.header .nav a:after{content:none!important;display:none!important}
 .command-nav a:hover,.header .nav a:hover,.command-nav a.active-tab,.header .nav a.active-tab{transform:translateY(-2px)!important;border-color:#ffe1a0!important;box-shadow:0 0 0 1px #e8c87955,0 8px 22px #000b,0 0 17px #e8c87933!important;filter:none!important}
 .command-nav a.mini-rocket-ignite:before,.header .nav a.mini-rocket-ignite:before{animation:miniRocketShake .08s linear infinite!important}
 .bspm-mini-rocket{width:58px!important;height:138px!important;left:var(--sx)!important;top:var(--sy)!important;clip-path:polygon(50% 0,66% 18%,68% 66%,96% 84%,78% 86%,72% 100%,50% 90%,28% 100%,22% 86%,4% 84%,32% 66%,34% 18%)!important;border:2px solid #fff0c2!important;border-radius:45% 45% 22% 22%!important;background:linear-gradient(90deg,#8e2637 0 16%,#e9d7aa 17% 25%,#24547e 26% 74%,#e9d7aa 75% 83%,#8e2637 84%)!important;box-shadow:0 0 24px #ffc45c,0 0 55px #ff8c3b88!important;filter:drop-shadow(0 0 12px #ffb43e)!important}
 .bspm-mini-rocket:before{left:50%!important;top:29%!important;transform:translateX(-50%)!important;width:19px!important;height:19px!important;border:3px solid #fff0c2!important;border-radius:50%!important;background:radial-gradient(circle at 30% 25%,#fff,#54d9ff 42%,#0b2945)!important;box-shadow:0 0 15px #55dfff!important}
 .bspm-mini-rocket:after{content:""!important;left:50%!important;top:auto!important;bottom:-45px!important;transform:translateX(-50%)!important;width:28px!important;height:52px!important;clip-path:polygon(50% 0,78% 36%,100% 100%,50% 72%,0 100%,22% 36%)!important;background:linear-gradient(180deg,#fff7bd,#ffb52e 42%,#ff512b 78%,transparent)!important;filter:drop-shadow(0 0 13px #ff8b29)!important}
 @keyframes miniRocketFly{0%{left:var(--sx);top:var(--sy);transform:translate(-50%,-50%) scale(.42) rotate(-8deg);opacity:1}35%{transform:translate(-50%,-50%) scale(.9) rotate(0)}100%{left:50%;top:50%;transform:translate(-50%,-50%) scale(1.18);opacity:0}}
 @media(max-width:620px){.command-nav a,.header .nav a{min-width:112px!important;height:38px!important;font-size:8px!important}}
 `;
 /* Final editorial navigation and card system: no rocket silhouettes or bullet-shaped tabs. */
 css.textContent+=`
 .command-nav,.header .nav{position:sticky!important;top:0!important;z-index:10050!important;display:flex!important;flex-wrap:nowrap!important;gap:8px!important;padding:9px!important;border:1px solid #c9a45c!important;border-radius:15px!important;background:linear-gradient(110deg,#071629f7,#10233bf5,#241725f2)!important;box-shadow:0 12px 28px #0009,inset 0 1px #ffffff1c!important;backdrop-filter:blur(16px)!important}
 .command-nav a,.header .nav a{position:relative!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:118px!important;max-width:220px!important;height:40px!important;padding:0 14px!important;border:1px solid #a9874e!important;border-radius:9px!important;background:linear-gradient(145deg,#183653,#0b1b30 75%,#251b29)!important;color:#fff!important;font-size:9px!important;font-weight:900!important;letter-spacing:.55px!important;text-shadow:0 1px 4px #000!important;box-shadow:inset 0 1px #ffffff20,0 4px 12px #0008!important;filter:none!important;clip-path:none!important;white-space:nowrap!important;transition:transform .2s,border-color .2s,box-shadow .2s!important}
 .command-nav a:before,.header .nav a:before{content:"✦"!important;position:absolute!important;left:10px!important;top:50%!important;transform:translateY(-50%)!important;color:#f6d58d!important;font-size:12px!important;text-shadow:0 0 10px #f5c66a!important}
 .command-nav a{padding-left:28px!important}
 .command-nav a:after,.header .nav a:after{content:none!important;display:none!important}
 .command-nav a:hover,.header .nav a:hover,.command-nav a.active-tab,.header .nav a.active-tab{transform:translateY(-2px)!important;border-color:#ffe2a0!important;background:linear-gradient(120deg,#243e5c,#14263c 70%,#482331)!important;box-shadow:0 0 0 1px #e7c77a55,0 8px 20px #000a,0 0 18px #d6ad5b33!important;filter:none!important}
 .command-nav a.mini-rocket-ignite,.header .nav a.mini-rocket-ignite{animation:miniRocketShake .1s linear 3!important}
 .bspm-mini-rocket{left:var(--sx)!important;top:var(--sy)!important;width:8px!important;height:82px!important;border:0!important;border-radius:99px!important;clip-path:none!important;background:linear-gradient(180deg,transparent 0%,#fff8d6 18%,#f4c66b 42%,#ff8a3d 70%,transparent 100%)!important;box-shadow:0 0 16px #ffd477,0 0 34px #ff8b3d88!important;filter:blur(.4px)!important}
 .bspm-mini-rocket:before{content:""!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:22px!important;height:22px!important;border:1px solid #fff1c7!important;border-radius:50%!important;background:radial-gradient(circle,#fff 0 8%,#ffe08b 22%,#ff963e 48%,transparent 72%)!important;box-shadow:0 0 22px #ffb94c!important}
 .bspm-mini-rocket:after{content:none!important;display:none!important}
 #command-center-home .bspm-real-rocket,#command-center-home .bspm-card-rocket-window,#command-center-home .bspm-card-rocket-exhaust,#command-center-home .bspm-smoke-trail,#command-center-home .bspm-launch-ring{display:none!important}
 #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module{min-height:230px!important;overflow:hidden!important;border:1px solid #c5a45e!important;border-radius:18px!important;background:linear-gradient(145deg,rgba(17,40,66,.96),rgba(5,13,27,.97) 66%,rgba(55,25,35,.88))!important;box-shadow:0 12px 28px #0008,inset 0 1px #ffffff20!important;clip-path:none!important;filter:none!important;transform:none!important;transition:transform .22s,border-color .22s,box-shadow .22s!important}
 #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module:before{content:"✦  BSPM • FIELD DESK"!important;position:absolute!important;top:15px!important;left:17px!important;right:17px!important;width:auto!important;height:auto!important;clip-path:none!important;border:0!important;background:none!important;color:#e8c77e!important;font:800 9px/1.2 system-ui!important;letter-spacing:2px!important;text-align:left!important;opacity:.9!important}
 #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module:after{content:""!important;position:absolute!important;left:17px!important;top:auto!important;bottom:15px!important;width:42px!important;height:2px!important;transform:none!important;border:0!important;border-radius:3px!important;background:linear-gradient(90deg,#f4d58e,transparent)!important;filter:none!important;opacity:1!important}
 #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module:hover{transform:translateY(-4px)!important;border-color:#ffe2a0!important;box-shadow:0 18px 36px #000b,0 0 20px #d9b35a30!important}
 #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module>span,#command-center-home .command-preview-launchpad .command-preview-grid>a.command-module>strong,#command-center-home .command-preview-launchpad .command-preview-grid>a.command-module>small,#command-center-home .command-preview-launchpad .command-preview-grid>a.command-module>b{z-index:4!important;position:relative!important}
 @media(max-width:620px){.command-nav,.header .nav{gap:5px!important;padding:7px!important}.command-nav a,.header .nav a{min-width:104px!important;height:36px!important;font-size:8px!important}}
 `;
 document.head.append(css);
 const rocketMotionCss=document.createElement("style");
 rocketMotionCss.id="bspm-real-rocket-flight-motion";
 rocketMotionCss.textContent=`
 .bspm-mini-rocket{position:absolute!important;left:var(--sx)!important;top:var(--sy)!important;width:64px!important;height:142px!important;transform:translate(-50%,-50%)!important;clip-path:polygon(50% 0,68% 19%,68% 72%,96% 88%,73% 86%,64% 100%,36% 100%,27% 86%,4% 88%,32% 72%,32% 19%)!important;border:1px solid #fff0c2!important;border-radius:0!important;background:linear-gradient(90deg,#8f2637 0 15%,#f3d99d 16% 24%,#1c4b76 25% 75%,#f3d99d 76% 84%,#8f2637 85%)!important;box-shadow:0 0 20px #ffd477,0 0 42px #ff8b3d99!important;filter:drop-shadow(0 0 12px #ffb43e)!important;animation:none!important;opacity:1!important}
 .bspm-mini-rocket:before{content:""!important;position:absolute!important;left:50%!important;top:36%!important;width:19px!important;height:19px!important;transform:translateX(-50%)!important;border:4px solid #fff0c2!important;border-radius:50%!important;background:radial-gradient(circle at 30% 25%,#fff,#54d9ff 42%,#0b2945)!important;box-shadow:0 0 16px #55dfff!important}
 .bspm-mini-rocket:after{content:""!important;position:absolute!important;left:50%!important;top:auto!important;bottom:-36px!important;width:30px!important;height:48px!important;transform:translateX(-50%)!important;clip-path:polygon(25% 0,75% 0,100% 52%,50% 100%,0 52%)!important;background:linear-gradient(180deg,#fff9d4,#ffd45a 25%,#ff8b2c 66%,transparent)!important;filter:drop-shadow(0 0 12px #ff8b29)!important}
 .bspm-mini-rocket i{position:absolute!important;left:50%!important;bottom:-25px!important;width:14px!important;height:35px!important;transform:translateX(-50%)!important;border-radius:50%!important;background:linear-gradient(#fff,#fff1a1 28%,#ff6b25 78%,transparent)!important;filter:blur(2px)!important}
 .bspm-mini-flight.is-launching .bspm-mini-rocket{animation:miniRocketFly 1s cubic-bezier(.15,.72,.2,1) forwards!important}
 .bspm-mini-flight.is-bursting .bspm-mini-rocket{opacity:0!important;transform:translate(-50%,-50%) scale(.08)!important}
 .bspm-mini-flight.is-bursting .bspm-mini-burst i{animation-play-state:running!important}
 .bspm-mini-flight.is-bursting .bspm-mini-title{animation:miniTitleBloom .8s ease-out .12s forwards!important}
 .bspm-mini-flight .bspm-mini-burst i{animation-play-state:paused!important}
 .bspm-mini-flight .bspm-mini-title{animation:none!important;opacity:0!important}
 @keyframes miniRocketFly{0%{left:var(--sx);top:var(--sy);transform:translate(-50%,-50%) scale(.48) rotate(-5deg);opacity:1}28%{transform:translate(-50%,-50%) scale(.95) rotate(2deg)}72%{transform:translate(-50%,-50%) scale(1.08) rotate(-1deg)}100%{left:50%;top:50%;transform:translate(-50%,-50%) scale(1.12);opacity:1}}
 `;
 document.head.append(rocketMotionCss);
 const glows=["#ffd36d","#69d7ff","#ff7f9c","#79e2b4"];
 document.querySelectorAll(".command-nav a,.header .nav a").forEach((a,i)=>a.style.setProperty("--glow",glows[i%4]));
 document.addEventListener("click",e=>{
  const a=e.target.closest(".command-nav a,.header .nav a");
  if(!a)return;
  const href=a.getAttribute("href");
  if(!href||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.dataset.bspmRocketBusy==="1")return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();a.dataset.bspmRocketBusy="1";a.classList.add("mini-rocket-ignite");
  const r=a.getBoundingClientRect(),o=document.createElement("div");o.className="bspm-mini-flight";o.setAttribute("aria-hidden","true");
  const rocket=document.createElement("div");rocket.className="bspm-mini-rocket";rocket.style.setProperty("--sx",(r.left+r.width/2)+"px");rocket.style.setProperty("--sy",(r.top+r.height/2)+"px");rocket.innerHTML="<i></i>";
  const burst=document.createElement("div");burst.className="bspm-mini-burst";const colors=["#ffd36d","#69d7ff","#ff718d","#fff","#7de6b3"];
  for(let i=0;i<112;i++){const p=document.createElement("i");p.style.setProperty("--a",i*3.2+"deg");p.style.setProperty("--r",-(75+(i%6)*27)+"px");p.style.setProperty("--p",colors[i%colors.length]);p.style.setProperty("--d",(1+(i%8)*.018)+"s");burst.append(p)}
  const title=document.createElement("div");title.className="bspm-mini-title";const strong=document.createElement("strong");strong.textContent=(a.textContent||"Selected section").trim();const small=document.createElement("small");small.textContent="BLACK SHEEP PATRIOT MEDIA • STURDY WE UP";title.append(strong,small);
  o.append(rocket,burst,title);document.body.append(o);
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timings=reduced?{launch:30,burst:80,finish:180}:{launch:620,burst:1450,finish:2350};
  window.setTimeout(()=>{o.classList.add("is-launching");a.classList.remove("mini-rocket-ignite")},timings.launch);
  window.setTimeout(()=>o.classList.add("is-bursting"),timings.burst);
  window.setTimeout(()=>{o.remove();a.dataset.bspmRocketBusy="0";if(href.startsWith("#"))window.location.hash=href.slice(1);else window.location.href=href},timings.finish);
 },true);
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installMiniRocketTabs,{once:true});else installMiniRocketTabs();

/* Extend the same ignition-to-fireworks transition to internal cards below the Command Center. */
function installSectionCardFireworks(){
 const palette=["#ffd36d","#69d7ff","#ff718d","#7de6b3","#c4a1ff"];
 document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const card=event.target.closest("a.card[href^='#']");
  if(!card||card.dataset.bspmCardBusy==="1")return;
  const href=card.getAttribute("href");
  if(!href||href.length<2)return;
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
  card.dataset.bspmCardBusy="1";
  const rect=card.getBoundingClientRect(),title=(card.querySelector("h2,h3,strong")?.textContent||card.textContent||"Selected section").trim().replace(/\\s+/g," ").slice(0,100);
  const overlay=document.createElement("div");overlay.className="bspm-mini-flight bspm-card-flight";overlay.setAttribute("role","status");overlay.setAttribute("aria-live","polite");
  const rocket=document.createElement("div");rocket.className="bspm-mini-rocket";rocket.style.setProperty("--sx",(rect.left+rect.width/2)+"px");rocket.style.setProperty("--sy",(rect.top+rect.height/2)+"px");rocket.innerHTML="<i></i>";
  const burst=document.createElement("div");burst.className="bspm-mini-burst";
  for(let i=0;i<144;i++){const p=document.createElement("i");p.style.setProperty("--a",i*2.5+"deg");p.style.setProperty("--r",-(90+(i%7)*26)+"px");p.style.setProperty("--p",palette[i%palette.length]);p.style.setProperty("--d",(1+(i%10)*.016)+"s");burst.append(p)}
  const reveal=document.createElement("div");reveal.className="bspm-mini-title";const heading=document.createElement("strong");heading.textContent=title;const brand=document.createElement("small");brand.textContent="BLACK SHEEP PATRIOT MEDIA • STURDY WE UP";reveal.append(heading,brand);
  overlay.append(rocket,burst,reveal);document.body.append(overlay);
  card.classList.add("bspm-card-ignite");
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(()=>overlay.classList.add("is-launching"),reduced?20:620);
  window.setTimeout(()=>overlay.classList.add("is-bursting"),reduced?65:1450);
  window.setTimeout(()=>{overlay.remove();card.classList.remove("bspm-card-ignite");card.dataset.bspmCardBusy="0";window.location.hash=href.slice(1)},reduced?180:2350);
 },false);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installSectionCardFireworks,{once:true});else installSectionCardFireworks();

})();


/* BSPM CARD FIREWORKS — clean editorial cards; no arrows, rockets, bullets, or missile shapes. */
(()=>{
 "use strict";
 const style=document.createElement("style");
 style.id="bspm-card-fireworks-final";
 style.textContent=`
  .bspm-mini-flight,.bspm-mini-rocket,.bspm-real-rocket,.bspm-firework-rocket,
  .bspm-card-rocket-window,.bspm-card-rocket-fuse,.bspm-card-rocket-spark,
  .bspm-card-rocket-exhaust,.bspm-smoke-trail,.bspm-launch-ring{display:none!important}
  .command-nav a:before,.header .nav a:before{content:"✦"!important}
  .command-nav a:after,.header .nav a:after{content:none!important}
  #command-center-home .command-preview-grid>a.command-module{clip-path:none!important}
  .bspm-firework-screen{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;overflow:hidden}
  .bspm-firework-screen canvas{display:block;width:100%;height:100%}
  .bspm-firework-caption{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%) scale(.72);opacity:0;max-width:min(88vw,900px);padding:18px 28px;border:1px solid #f4d58e;border-radius:16px;background:linear-gradient(135deg,#071629ed,#182c48ed,#321d2bed);box-shadow:0 0 24px #ffd36d66,0 14px 48px #000b;color:#fff2cf;text-align:center;font:1000 clamp(20px,4vw,42px)/1.12 system-ui;letter-spacing:.035em;text-shadow:0 0 18px #ffd36d88}
  .bspm-firework-screen.show-caption .bspm-firework-caption{animation:bspmFireworkTitle .55s cubic-bezier(.15,.8,.2,1) forwards}
  @keyframes bspmFireworkTitle{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
  @media(prefers-reduced-motion:reduce){.bspm-firework-screen.show-caption .bspm-firework-caption{animation:none;opacity:1;transform:translate(-50%,-50%)}}
 `;
 document.head.append(style);
 const colors=["#ffd36d","#fff4cf","#63d8ff","#ff7194","#9af0c5","#c6a3ff","#ff9d55"];
 function launch(origin,title,href){
  const overlay=document.createElement("div");overlay.className="bspm-firework-screen";overlay.setAttribute("aria-hidden","true");
  const canvas=document.createElement("canvas"),caption=document.createElement("div");caption.className="bspm-firework-caption";caption.textContent=title;
  overlay.append(canvas,caption);document.body.append(overlay);
  const ctx=canvas.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2);
  let w=innerWidth,h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const rect=origin.getBoundingClientRect();const sx=rect.left+rect.width/2,sy=rect.top+rect.height/2;
  const particles=[];let frame=0;
  function burst(x,y,offset){
   const n=100;
   for(let i=0;i<n;i++){
    const a=Math.PI*2*i/n+(Math.random()-.5)*.035,s=2.1+Math.random()*5.2;
    particles.push({x,y,px:x,py:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:65+Math.random()*35,max:100,r:1+Math.random()*2.2,c:colors[(i+offset)%colors.length],g:.035,tw:Math.random()});
   }
  }
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced){burst(sx,sy,0);burst(w/2,h/2,2)}else{
   burst(sx,sy,0);
   setTimeout(()=>burst(w/2,h*.43,2),180);
   setTimeout(()=>burst(w/2,h*.43,4),480);
   setTimeout(()=>burst(w*.34,h*.36,1),700);
   setTimeout(()=>burst(w*.66,h*.36,3),880);
  }
  function draw(){
   ctx.clearRect(0,0,w,h);let alive=false;
   for(const p of particles){
    if(p.life<=0)continue;alive=true;p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.986;p.vy*=.986;p.life--;
    ctx.globalAlpha=Math.min(1,p.life/18);ctx.strokeStyle=p.c;ctx.fillStyle=p.c;ctx.lineWidth=1.4;ctx.shadowBlur=13;ctx.shadowColor=p.c;
    ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=1;ctx.shadowBlur=0;frame++;
   if(alive&&frame<150)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  setTimeout(()=>overlay.classList.add("show-caption"),reduced?0:560);
  setTimeout(()=>{
   overlay.remove();
   if(href.startsWith("#"))location.hash=href.slice(1);else location.assign(href);
  },reduced?220:1750);
 }
 document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest("#command-center-home .command-preview-grid>a.command-module, #command-center-home a.card[href^='#'], .command-nav a, .header .nav a");
  if(!link||link.dataset.bspmFireworkBusy==="1")return;
  const href=link.getAttribute("href");if(!href)return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  link.dataset.bspmFireworkBusy="1";
  const title=(link.querySelector("h2,h3,strong")?.textContent||link.textContent||"BSPM").replace(/\\s+/g," ").trim().slice(0,90);
  launch(link,title,href);
  setTimeout(()=>{link.dataset.bspmFireworkBusy="0"},2200);
 },true);
})();

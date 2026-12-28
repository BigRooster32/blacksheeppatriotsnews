(()=>{"use strict";
const palettes=[
 ["#ff5268","#ffd36d","#fff7df"],["#5ce1c0","#75d9ff","#ffffff"],["#65c8ff","#b5f2ff","#fff"],
 ["#f4c45f","#ff8e55","#fff1bd"],["#b99cff","#f7a7e8","#fff"],["#ff995c","#ffe17a","#fff"],
 ["#e7eaf4","#a8d9ff","#fff"],["#e7c46c","#ff9ed0","#fff"],["#8ee4d1","#b4f4ff","#fff"],
 ["#84b7ff","#c9dcff","#fff"],["#ff7777","#ffdc83","#fff"],["#a3b6d6","#e2edff","#fff"]
];
const patterns=["chrysanthemum","willow","ring","peony","heart","palm","strobe","dahlia","comet","crossette","double-ring","starburst"];
const ns="http://www.w3.org/2000/svg";
function artSvg(pattern,palette){
 const rays=[];
 const count=pattern==="willow"?10:pattern==="starburst"?16:12;
 for(let i=0;i<count;i++){
  const a=(Math.PI*2*i/count)-Math.PI/2, x1=50+Math.cos(a)*13,y1=50+Math.sin(a)*13,x2=50+Math.cos(a)*43,y2=50+Math.sin(a)*43;
  if(pattern==="willow") rays.push('<path d="M'+x1+' '+y1+' Q'+(50+Math.cos(a)*34+7)+' '+(50+Math.sin(a)*22)+' '+x2+' '+y2+'" />');
  else if(pattern==="heart") rays.push('<path d="M50 50 Q'+(50+Math.cos(a)*28)+' '+(50+Math.sin(a)*28)+' '+x2+' '+y2+'" />');
  else rays.push('<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" />');
 }
 let extra="";
 if(pattern==="double-ring"||pattern==="ring") extra='<circle cx="50" cy="50" r="28" fill="none" stroke="'+palette[1]+'" stroke-width="2" stroke-dasharray="'+(pattern==="ring"?"2 5":"1 3")+'"/>';
 if(pattern==="peony"||pattern==="starburst") extra+='<circle cx="50" cy="50" r="8" fill="'+palette[1]+'" opacity=".9"/>';
 if(pattern==="comet") extra+='<path d="M15 82 Q33 58 50 50" fill="none" stroke="'+palette[1]+'" stroke-width="5" stroke-linecap="round"/>';
 if(pattern==="crossette") extra+='<path d="M50 13v17 M50 70v17 M13 50h17 M70 50h17" stroke="'+palette[1]+'" stroke-width="5" stroke-linecap="round"/>';
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="'+palette[0]+'" stroke-width="2.8" stroke-linecap="round">'+rays.join("")+'</g>'+extra+'<circle cx="50" cy="50" r="5" fill="#fff7df" stroke="'+palette[2]+'" stroke-width="2"/></svg>';
}
function burst(canvas,palette,pattern){
 const ctx=canvas.getContext("2d");if(!ctx)return;
 const dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const cx=w*(pattern==="comet"?.35:.5),cy=h*.43,parts=[];
 const count=pattern==="strobe"?125:pattern==="heart"?110:92;
 for(let i=0;i<count;i++){
  const a=Math.PI*2*i/count;let speed=2.1+Math.random()*3.5;
  if(pattern==="ring"||pattern==="double-ring")speed=3.4+(i%2)*1.25;
  if(pattern==="willow")speed=1.7+Math.random()*2.5;
  if(pattern==="heart")speed=2.9*(1-Math.sin(a))*.72+1;
  if(pattern==="palm")speed=2+(i%6===0?3.3:0);
  if(pattern==="crossette")speed=2.6+(i%4===0?2:0);
  parts.push({x:cx,y:cy,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*35,size:1.2+Math.random()*2.5,color:palette[i%palette.length],gravity:pattern==="willow"?.065:.025,trail:["willow","comet","palm"].includes(pattern),twinkle:pattern==="strobe"});
 }
 let frame=0;
 function draw(){
  ctx.clearRect(0,0,w,h);let alive=false;
  for(const p of parts){if(p.life<=0)continue;alive=true;p.x+=p.vx;p.y+=p.vy;p.vy+=p.gravity;p.vx*=.987;p.vy*=.987;p.life--;
   ctx.globalAlpha=Math.min(1,p.life/15)*(p.twinkle&&frame%4<2?.25:1);ctx.fillStyle=p.color;ctx.shadowBlur=14;ctx.shadowColor=p.color;
   ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
   if(p.trail){ctx.globalAlpha*=.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.4,p.y-p.vy*2.4);ctx.strokeStyle=p.color;ctx.lineWidth=1.5;ctx.stroke();}
  }
  ctx.globalAlpha=1;ctx.shadowBlur=0;frame++;
  if(alive&&frame<100)requestAnimationFrame(draw);else canvas.classList.remove("is-burst");
 }
 canvas.classList.add("is-burst");requestAnimationFrame(draw);
}
function init(){
 const cards=[...document.querySelectorAll("#command-center-home .bspm-launch-grid>a.command-module")];
 cards.forEach((card,i)=>{
  if(card.dataset.fireworkReady)return;card.dataset.fireworkReady="1";
  const palette=palettes[i%palettes.length],pattern=patterns[i%patterns.length];
  card.style.setProperty("--tile-accent",palette[0]);card.dataset.firework=pattern;
  const art=document.createElement("span");art.className="bspm-firework-art";art.setAttribute("aria-hidden","true");art.innerHTML=artSvg(pattern,palette);card.prepend(art);
  const canvas=document.createElement("canvas");canvas.className="bspm-firework-burst";canvas.setAttribute("aria-hidden","true");card.append(canvas);
  const rocket=document.createElement("span");rocket.className="bspm-firework-rocket";rocket.setAttribute("aria-hidden","true");
  rocket.innerHTML='<svg viewBox="0 0 48 76" aria-hidden="true"><path d="M24 3C13 15 10 29 12 48l-8 12 13-3 7 13 7-13 13 3-8-12C38 29 35 15 24 3Z" fill="'+palette[1]+'" stroke="currentColor" stroke-width="2.2"/><path d="M24 8c-5 9-6 18-6 27h12c0-9-1-18-6-27Z" fill="'+palette[0]+'"/><circle cx="24" cy="39" r="5" fill="#10243c" stroke="currentColor" stroke-width="2"/><path d="M19 59 24 74 29 59" fill="#fff2c6"/></svg>';card.append(rocket);
  card.addEventListener("pointerenter",()=>card.classList.add("is-hovering"),{passive:true});
  card.addEventListener("pointerleave",()=>card.classList.remove("is-hovering"),{passive:true});
  card.addEventListener("focus",()=>card.classList.add("is-hovering"));
  card.addEventListener("blur",()=>card.classList.remove("is-hovering"));
  card.addEventListener("click",e=>{
   const href=card.getAttribute("href");if(!href||!href.startsWith("#"))return;
   e.preventDefault();
   card.classList.remove("is-igniting");void card.offsetWidth;card.classList.add("is-igniting");
   burst(canvas,palette,pattern);
   const wait=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?450:1350;
   window.setTimeout(()=>{window.location.hash=href.slice(1);card.classList.remove("is-igniting");},wait);
  },true);
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();

/* UNIVERSAL ROCKET CARDS — consistent rocket silhouette and center-screen launch for every card destination */
function installUniversalRocketCards(){
 const cardSelector=".card,.tier-card,.status-card,.daily-earth-card,.home-featured-video-card,.personal-video-card,.shore-guide-top-card,.ocean-city-christmas-archive-card,.banking-investigation-card,.command-module";
 const cards=[...document.querySelectorAll(cardSelector)];
 cards.forEach((card,i)=>{
  if(card.classList.contains("card-img"))return;
  card.classList.add("bspm-rocket-card");
  card.style.setProperty("--rocket-card-glow",["#f2c66d","#64d9ff","#ff819b","#7ce2b5","#bca0ff"][i%5]);
  if(!card.hasAttribute("data-bspm-rocket-card"))card.setAttribute("data-bspm-rocket-card","1");
 });
 if(document.getElementById("bspm-universal-rocket-card-style"))return;
 const style=document.createElement("style");style.id="bspm-universal-rocket-card-style";
 style.textContent=`
 .bspm-rocket-card{position:relative!important;isolation:isolate!important;overflow:visible!important;border:1px solid color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 70%,#fff)!important;border-radius:48px 48px 20px 20px!important;padding-top:34px!important;padding-bottom:30px!important;background-image:radial-gradient(circle at 50% 45px,#61d7ff 0 5px,#fff0c2 6px 8px,transparent 9px),linear-gradient(155deg,rgba(20,43,70,.98),rgba(5,15,32,.98) 58%,rgba(39,22,37,.98))!important;box-shadow:inset 0 1px 0 #ffffff35,inset 0 -12px 28px #0005,0 12px 28px #0007,0 0 18px color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 24%,transparent)!important;transition:transform .24s ease,filter .24s ease,box-shadow .24s ease!important}
 .bspm-rocket-card:before{content:"";position:absolute;z-index:0;left:50%;top:-19px;width:66px;height:48px;transform:translateX(-50%);clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(90deg,#9c2e42 0 20%,#f3d38f 21% 35%,#d8e5f2 36% 66%,#f3d38f 67% 80%,#9c2e42 81%);filter:drop-shadow(0 0 9px var(--rocket-card-glow,#e9c36e))}
 .bspm-rocket-card:after{content:"";position:absolute;z-index:0;left:8%;bottom:-12px;width:84%;height:39px;clip-path:polygon(0 0,29% 0,50% 100%,71% 0,100% 0,84% 72%,16% 72%);background:linear-gradient(90deg,#9d2e42,#e7bd67 24%,#e9edf5 50%,#e7bd67 76%,#9d2e42);filter:drop-shadow(0 5px 8px #0009)}
 .bspm-rocket-card>*{position:relative;z-index:1}
 .bspm-rocket-card:is(:hover,:focus-within){transform:translateY(-5px)!important;filter:brightness(1.12)!important;box-shadow:inset 0 1px 0 #ffffff55,0 18px 38px #0009,0 0 26px color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 55%,transparent)!important}
 .bspm-rocket-card>a,.bspm-rocket-card button{position:relative;z-index:2}
 .bspm-rocket-card.bspm-card-fuse{animation:bspmRocketCardRumble .1s linear infinite!important;filter:brightness(1.32) drop-shadow(0 0 18px #ff9d32)!important;box-shadow:0 0 0 2px #ffe2a0,0 0 30px #ff9d32,0 0 65px #ff572b!important}
 .bspm-card-launch-overlay{position:fixed;inset:0;z-index:2147483647;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,#1b3b60 0,#0a1a32 48%,#02050d 100%);animation:bspmCardSkyIn .22s ease-out both}
 .bspm-card-launch-status{position:absolute;top:9%;left:50%;transform:translateX(-50%);padding:10px 18px;border:1px solid #f4d28c;border-radius:999px;background:#07172bed;color:#ffe7ad;font:950 11px/1.2 system-ui;letter-spacing:.16em;text-align:center;white-space:nowrap;box-shadow:0 0 28px #ffae3d88}
 .bspm-card-launch-rocket{position:absolute;left:var(--start-x);top:var(--start-y);width:132px;height:190px;transform:translate(-50%,-50%) scale(.38);filter:drop-shadow(0 0 18px #ffbd55);opacity:0}
 .bspm-card-launch-rocket svg{width:100%;height:100%;overflow:visible}
 .bspm-card-launch-rocket .body{fill:url(#bspmCardMetal);stroke:#fff0c4;stroke-width:3}
 .bspm-card-launch-rocket .fin{fill:#a72f43;stroke:#ffe4a4;stroke-width:3}
 .bspm-card-launch-rocket .window{fill:#42c9f2;stroke:#fff0c4;stroke-width:7}
 .bspm-card-launch-rocket .flame{fill:#ff8a28;stroke:#ffe9a8;stroke-width:2;filter:drop-shadow(0 0 9px #ff9a2d)}
 .bspm-card-launch-rocket .flame-core{fill:#fff5c7}
 .bspm-card-launch-burst{position:absolute;left:50%;top:50%;width:1px;height:1px}
 .bspm-card-launch-burst i{position:absolute;left:0;top:0;width:7px;height:7px;border-radius:50%;background:var(--particle);box-shadow:0 0 12px 3px var(--particle),0 0 28px var(--particle);opacity:0}
 .bspm-card-launch-title{position:absolute;left:50%;top:50%;width:min(90vw,780px);padding:25px 20px;transform:translate(-50%,-50%) scale(.15);opacity:0;text-align:center;border:1px solid #f5d28b;border-radius:22px;background:linear-gradient(110deg,#06142df5,#142b49f5,#35101cf5);box-shadow:0 0 65px #f2b34d99,inset 0 0 25px #fff2}
 .bspm-card-launch-title strong{display:block;color:#fff1d0;font:1000 clamp(23px,4.5vw,48px)/1.12 system-ui;text-shadow:0 0 18px #ffc45c,0 2px 5px #000}
 .bspm-card-launch-title small{display:block;margin-top:10px;color:#dce9fa;font:900 10px/1.4 system-ui;letter-spacing:.18em}
 .bspm-card-launch-overlay.is-launching .bspm-card-launch-rocket{animation:bspmCardRocketFlight 1.12s cubic-bezier(.15,.72,.2,1) forwards}
 .bspm-card-launch-overlay.is-bursting .bspm-card-launch-burst i{animation:bspmCardParticle 1.35s cubic-bezier(.12,.7,.2,1) var(--delay) both}
 .bspm-card-launch-overlay.is-bursting:after{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;border:3px solid #fff0c4;border-radius:50%;transform:translate(-50%,-50%);animation:bspmCardShockwave 1s ease-out both}
 .bspm-card-launch-overlay.is-bursting .bspm-card-launch-title{animation:bspmCardTitleBloom .8s cubic-bezier(.2,.8,.2,1) .12s forwards}
 @keyframes bspmRocketCardRumble{0%,100%{translate:0 0}25%{translate:-2px 1px}50%{translate:2px -1px}75%{translate:-1px -1px}}
 @keyframes bspmCardSkyIn{from{opacity:0}to{opacity:1}}
 @keyframes bspmCardRocketFlight{0%{opacity:1;left:var(--start-x);top:var(--start-y);transform:translate(-50%,-50%) rotate(-8deg) scale(.38)}22%{opacity:1;transform:translate(-50%,-50%) rotate(0) scale(.78)}100%{opacity:0;left:50%;top:50%;transform:translate(-50%,-50%) rotate(4deg) scale(1.28)}}
 @keyframes bspmCardParticle{0%{opacity:1;transform:rotate(var(--angle)) translateY(0) scale(.45)}20%{opacity:1;transform:rotate(var(--angle)) translateY(calc(var(--radius)*.25)) scale(1.35)}100%{opacity:0;transform:rotate(var(--angle)) translateY(var(--radius)) scale(.08)}}
 @keyframes bspmCardShockwave{0%{opacity:1;width:10px;height:10px}100%{opacity:0;width:min(90vw,900px);height:min(90vw,900px)}}
 @keyframes bspmCardTitleBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.15)}65%{opacity:1;transform:translate(-50%,-50%) scale(1.07)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
 @media(max-width:640px){.bspm-rocket-card{border-radius:34px 34px 16px 16px!important;padding-top:30px!important;padding-bottom:27px!important}.bspm-rocket-card:before{width:52px;height:38px;top:-15px}.bspm-rocket-card:after{height:30px}}
 @media(prefers-reduced-motion:reduce){.bspm-rocket-card,.bspm-card-launch-overlay *{animation-duration:.01ms!important;transition:none!important}}
 `;
 document.head.append(style);
 document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest("a[href]");
  if(!link||link.target==="_blank"||link.hasAttribute("download"))return;
  const card=link.matches(cardSelector)?link:link.closest(cardSelector);
  if(!card||card.classList.contains("command-nav")||card.closest(".command-nav,.header .nav")||card.dataset.bspmUniversalBusy==="1")return;
  const href=link.getAttribute("href");
  if(!href||href==="#"||/^(mailto:|tel:|javascript:)/i.test(href))return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  card.dataset.bspmUniversalBusy="1";card.classList.add("bspm-card-fuse");
  const rect=card.getBoundingClientRect();
  const title=(card.querySelector("h1,h2,h3,h4,strong")?.textContent||link.getAttribute("aria-label")||link.textContent||"Selected destination").trim().replace(/\s+/g," ").slice(0,110);
  const overlay=document.createElement("div");overlay.className="bspm-card-launch-overlay";overlay.setAttribute("role","status");overlay.setAttribute("aria-live","assertive");
  const status=document.createElement("div");status.className="bspm-card-launch-status";status.textContent="FUSE IGNITED • PREPARING LIFTOFF";
  const rocket=document.createElement("div");rocket.className="bspm-card-launch-rocket";rocket.style.setProperty("--start-x",(rect.left+rect.width/2)+"px");rocket.style.setProperty("--start-y",(rect.top+rect.height/2)+"px");
  rocket.innerHTML='<svg viewBox="0 0 120 180" aria-hidden="true"><defs><linearGradient id="bspmCardMetal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff4d0"/><stop offset=".28" stop-color="#c18b42"/><stop offset=".53" stop-color="#214b72"/><stop offset=".78" stop-color="#0a172b"/><stop offset="1" stop-color="#a72e42"/></linearGradient></defs><path class="flame" d="M45 128Q60 177 75 128Z"/><path class="flame-core" d="M54 128Q60 157 66 128Z"/><path class="fin" d="M39 103 12 145 43 132Z"/><path class="fin" d="M81 103 108 145 77 132Z"/><path class="body" d="M60 8Q24 40 37 125L60 145 83 125Q96 40 60 8Z"/><path class="fin" d="M37 83 20 111 39 106Z"/><path class="fin" d="M83 83 100 111 81 106Z"/><circle class="window" cx="60" cy="76" r="13"/><circle cx="56" cy="72" r="4" fill="#fff" opacity=".7"/></svg>';
  const burst=document.createElement("div");burst.className="bspm-card-launch-burst";
  const colors=["#ffd36d","#69d7ff","#ff718d","#fff","#7de6b3","#c4a1ff","#ff9b4a"];
  for(let i=0;i<168;i++){const p=document.createElement("i");p.style.setProperty("--angle",(i*2.142857)+"deg");p.style.setProperty("--radius",-(100+(i%8)*25)+"px");p.style.setProperty("--particle",colors[i%colors.length]);p.style.setProperty("--delay",(i%9)*.014+"s");burst.append(p)}
  const reveal=document.createElement("div");reveal.className="bspm-card-launch-title";const heading=document.createElement("strong");heading.textContent=title;const brand=document.createElement("small");brand.textContent="BLACK SHEEP PATRIOT MEDIA • STURDY WE UP";reveal.append(heading,brand);
  overlay.append(status,rocket,burst,reveal);document.body.append(overlay);
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t=reduced?{launch:30,burst:70,finish:240}:{launch:480,burst:1620,finish:2700};
  window.setTimeout(()=>status.textContent="IGNITION SEQUENCE • 3 • 2 • 1",reduced?10:180);
  window.setTimeout(()=>{card.classList.remove("bspm-card-fuse");overlay.classList.add("is-launching");status.textContent="LIFTOFF • FULL THRUST"},t.launch);
  window.setTimeout(()=>{overlay.classList.add("is-bursting");status.textContent="FIREWORKS • "+title.toUpperCase()},t.burst);
  window.setTimeout(()=>{
   overlay.remove();card.dataset.bspmUniversalBusy="0";
   if(href.startsWith("#"))window.location.hash=href.slice(1);else window.location.assign(link.href);
  },t.finish);
 },true);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installUniversalRocketCards,{once:true});else installUniversalRocketCards();

})();
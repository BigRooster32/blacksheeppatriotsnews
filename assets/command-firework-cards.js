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
 const glows=["#ffd36d","#69d7ff","#ff819b","#7ce2b5","#bca0ff"];
 cards.forEach((card,i)=>{
  if(card.classList.contains("card-img"))return;
  card.classList.add("bspm-rocket-card");
  card.style.setProperty("--rocket-card-glow",glows[i%glows.length]);
 });
 if(!document.getElementById("bspm-universal-rocket-card-style")){
  const style=document.createElement("style");style.id="bspm-universal-rocket-card-style";
  style.textContent=`
   .bspm-rocket-card{position:relative!important;isolation:isolate!important;overflow:visible!important;border:1px solid color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 70%,#fff)!important;border-radius:46px 46px 22px 22px!important;padding-top:38px!important;padding-bottom:34px!important;background-image:radial-gradient(circle at 50% 47px,#61d7ff 0 5px,#fff0c2 6px 9px,transparent 10px),linear-gradient(155deg,rgba(20,43,70,.98),rgba(5,15,32,.98) 58%,rgba(39,22,37,.98))!important;box-shadow:inset 0 1px 0 #ffffff35,inset 0 -12px 28px #0005,0 12px 28px #0007,0 0 18px color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 24%,transparent)!important;transition:transform .24s ease,filter .24s ease,box-shadow .24s ease!important}
   .bspm-rocket-card:before{content:"";position:absolute;z-index:0;left:50%;top:-20px;width:70px;height:52px;transform:translateX(-50%);clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(90deg,#9c2e42 0 20%,#f3d38f 21% 35%,#d8e5f2 36% 66%,#f3d38f 67% 80%,#9c2e42 81%);filter:drop-shadow(0 0 9px var(--rocket-card-glow,#e9c36e))}
   .bspm-rocket-card:after{content:"";position:absolute;z-index:0;left:7%;bottom:-14px;width:86%;height:42px;clip-path:polygon(0 0,29% 0,50% 100%,71% 0,100% 0,84% 72%,16% 72%);background:linear-gradient(90deg,#9d2e42,#e7bd67 24%,#e9edf5 50%,#e7bd67 76%,#9d2e42);filter:drop-shadow(0 5px 8px #0009)}
   .bspm-rocket-card>*{position:relative;z-index:1}
   .bspm-rocket-card:is(:hover,:focus-within){transform:translateY(-5px)!important;filter:brightness(1.12)!important;box-shadow:inset 0 1px 0 #ffffff55,0 18px 38px #0009,0 0 26px color-mix(in srgb,var(--rocket-card-glow,#e9c36e) 55%,transparent)!important}
   .bspm-rocket-card>a,.bspm-rocket-card button{position:relative;z-index:2}
   #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module.bspm-rocket-card{overflow:visible!important;border-radius:46px 46px 22px 22px!important;padding-top:38px!important;padding-bottom:34px!important}
   #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module.bspm-rocket-card:before{top:-20px!important}
   #command-center-home .command-preview-launchpad .command-preview-grid>a.command-module.bspm-rocket-card:after{bottom:-14px!important}
   .bspm-rocket-card.bspm-card-fuse{animation:miniRocketShake .08s linear infinite!important;filter:brightness(1.35) drop-shadow(0 0 18px #ff9d32)!important;box-shadow:0 0 0 2px #ffe2a0,0 0 30px #ff9d32,0 0 65px #ff572b!important}
   @media(max-width:640px){.bspm-rocket-card{border-radius:34px 34px 18px 18px!important;padding-top:32px!important;padding-bottom:29px!important}.bspm-rocket-card:before{width:54px;height:40px;top:-16px}.bspm-rocket-card:after{height:32px}}
   @media(prefers-reduced-motion:reduce){.bspm-rocket-card{transition:none!important}}
  `;
  document.head.append(style);
 }
 document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const target=event.target instanceof Element?event.target:null;
  if(!target)return;
  const link=target.closest("a[href]");
  if(!link||link.target==="_blank"||link.hasAttribute("download"))return;
  /* Protect the small sticky navigation: it owns its original launch sequence. */
  if(link.closest(".command-nav,.header .nav"))return;
  const card=link.matches(cardSelector)?link:link.closest(cardSelector);
  if(!card||card.dataset.bspmUniversalBusy==="1")return;
  const href=link.getAttribute("href");
  if(!href||href==="#"||/^(mailto:|tel:|javascript:)/i.test(href))return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  card.dataset.bspmUniversalBusy="1";card.classList.add("bspm-card-fuse");
  const rect=card.getBoundingClientRect(),title=(card.querySelector("h1,h2,h3,h4,strong")?.textContent||link.getAttribute("aria-label")||link.textContent||"Selected destination").trim().replace(/\\s+/g," ").slice(0,110);
  const overlay=document.createElement("div");overlay.className="bspm-mini-flight";overlay.setAttribute("role","status");overlay.setAttribute("aria-live","assertive");
  const rocket=document.createElement("div");rocket.className="bspm-mini-rocket";rocket.style.setProperty("--sx",(rect.left+rect.width/2)+"px");rocket.style.setProperty("--sy",(rect.top+rect.height/2)+"px");rocket.innerHTML="<i></i>";
  const burst=document.createElement("div");burst.className="bspm-mini-burst";
  const colors=["#ffd36d","#69d7ff","#ff718d","#fff","#7de6b3","#c4a1ff"];
  for(let i=0;i<112;i++){const p=document.createElement("i");p.style.setProperty("--a",i*3.2+"deg");p.style.setProperty("--r",-(75+(i%6)*27)+"px");p.style.setProperty("--p",colors[i%colors.length]);p.style.setProperty("--d",(1+(i%8)*.018)+"s");burst.append(p)}
  const reveal=document.createElement("div");reveal.className="bspm-mini-title";const heading=document.createElement("strong");heading.textContent=title;const brand=document.createElement("small");brand.textContent="BLACK SHEEP PATRIOT MEDIA • STURDY WE UP";reveal.append(heading,brand);
  overlay.append(rocket,burst,reveal);document.body.append(overlay);
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(()=>{overlay.remove();card.classList.remove("bspm-card-fuse");card.dataset.bspmUniversalBusy="0";if(href.startsWith("#"))window.location.hash=href.slice(1);else window.location.assign(link.href)},reduced?120:2200);
 },true);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installUniversalRocketCards,{once:true});else installUniversalRocketCards();

})();
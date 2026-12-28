(()=>{"use strict";
const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const palettes=[
 ["#ff5b65","#ffd36d","#fff7df"],["#5ce1c0","#75d9ff","#ffffff"],["#65c8ff","#b5f2ff","#fff"],
 ["#f4c45f","#ff8e55","#fff1bd"],["#b99cff","#f7a7e8","#fff"],["#ff995c","#ffe17a","#fff"],
 ["#e7eaf4","#a8d9ff","#fff"],["#e7c46c","#ff9ed0","#fff"],["#8ee4d1","#b4f4ff","#fff"],
 ["#84b7ff","#c9dcff","#fff"],["#ff7777","#ffdc83","#fff"],["#a3b6d6","#e2edff","#fff"],["#d8b28a","#f6d69a","#fff"]
];
const patterns=["chrysanthemum","willow","ring","peony","heart","palm","strobe","dahlia","comet","willow","crossette","ring","peony"];
function burst(canvas,palette,pattern){
 const ctx=canvas.getContext("2d"); if(!ctx)return;
 const dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
 const cx=w*.5,cy=h*.43,parts=[];
 const count=pattern==="strobe"?95:pattern==="heart"?105:78;
 for(let i=0;i<count;i++){
  let a=Math.PI*2*i/count, speed=pattern==="willow"?2+Math.random()*2.4:pattern==="ring"?3.6:2.1+Math.random()*3.2;
  if(pattern==="heart"){const t=a;speed=3.1*(1-Math.sin(t));}
  if(pattern==="palm")speed=2.2+(i%7===0?2.5:0);
  parts.push({x:cx,y:cy,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:45+Math.random()*35,max:80,size:1.2+Math.random()*2.2,color:palette[i%palette.length],gravity:pattern==="willow"?.055:.018,trail:pattern==="comet"||pattern==="willow"});
 }
 let frame=0;
 function draw(){
  ctx.clearRect(0,0,w,h);let alive=false;
  for(const p of parts){if(p.life<=0)continue;alive=true;p.x+=p.vx;p.y+=p.vy;p.vy+=p.gravity;p.vx*=.986;p.vy*=.986;p.life--;
   ctx.globalAlpha=Math.min(1,p.life/13);ctx.fillStyle=p.color;ctx.shadowBlur=12;ctx.shadowColor=p.color;
   ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
   if(p.trail){ctx.globalAlpha*=.35;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2,p.y-p.vy*2);ctx.strokeStyle=p.color;ctx.lineWidth=1.5;ctx.stroke();}
  }
  ctx.globalAlpha=1;ctx.shadowBlur=0;frame++;if(alive&&frame<100)requestAnimationFrame(draw);
  else canvas.classList.remove("is-burst");
 }
 canvas.classList.add("is-burst");requestAnimationFrame(draw);
}
function init(){
 const cards=[...document.querySelectorAll("#command-center-home .command-module-grid>a.command-module, #command-center-home>a.command-module")];
 cards.forEach((card,i)=>{
  if(card.dataset.fireworkReady)return;card.dataset.fireworkReady="1";
  const palette=palettes[i%palettes.length],pattern=patterns[i%patterns.length];
  card.dataset.firework=pattern;
  const art=document.createElement("span");art.className="bspm-firework-art";art.setAttribute("aria-hidden","true");
  art.innerHTML='<svg viewBox="0 0 100 100" focusable="false"><path class="fw-stem" d="M50 91 Q48 72 50 54"/><path class="fw-rays" d="M50 52 L50 9 M50 52 L78 18 M50 52 L92 48 M50 52 L78 80 M50 52 L50 94 M50 52 L20 80 M50 52 L8 48 M50 52 L22 18 M50 52 L35 12 M50 52 L65 12 M50 52 L88 65 M50 52 L12 65"/><circle cx="50" cy="52" r="5" class="fw-core"/></svg>';
  card.prepend(art);
  const canvas=document.createElement("canvas");canvas.className="bspm-firework-burst";canvas.setAttribute("aria-hidden","true");card.append(canvas);
  const rocket=document.createElement("span");rocket.className="bspm-firework-rocket";rocket.setAttribute("aria-hidden","true");rocket.innerHTML='<svg viewBox="0 0 48 76" aria-hidden="true"><path d="M24 3C13 15 10 29 12 48l-8 12 13-3 7 13 7-13 13 3-8-12C38 29 35 15 24 3Z" fill="#fff2c6" stroke="currentColor" stroke-width="2.2"/><path d="M24 8c-5 9-6 18-6 27h12c0-9-1-18-6-27Z" fill="currentColor"/><circle cx="24" cy="39" r="5" fill="#10243c" stroke="currentColor" stroke-width="2"/><path d="M19 59 24 74 29 59" fill="#ff9b4a"/></svg>';card.append(rocket);
  card.addEventListener("pointerenter",()=>card.classList.add("is-hovering"),{passive:true});
  card.addEventListener("pointerleave",()=>card.classList.remove("is-hovering"),{passive:true});
  card.addEventListener("focus",()=>card.classList.add("is-hovering"));
  card.addEventListener("blur",()=>card.classList.remove("is-hovering"));
  card.addEventListener("click",e=>{
   if(reduce)return;
   const href=card.getAttribute("href");if(!href||!href.startsWith("#"))return;
   e.preventDefault();e.stopImmediatePropagation();
   card.classList.remove("is-igniting");void card.offsetWidth;card.classList.add("is-igniting");
   burst(canvas,palette,pattern);
   window.setTimeout(()=>{window.location.hash=href.slice(1);card.classList.remove("is-igniting");},1050);
  },true);
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
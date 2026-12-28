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

})();

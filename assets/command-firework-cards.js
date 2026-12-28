(()=>{"use strict";
const STYLE_ID="bspm-real-fireworks-style";
if(document.getElementById(STYLE_ID))return;
const style=document.createElement("style");style.id=STYLE_ID;
style.textContent=`
.bspm-click-fireworks{position:fixed;inset:0;z-index:2147483647;pointer-events:none;overflow:hidden}
.bspm-click-fireworks canvas{position:absolute;inset:0;width:100%;height:100%}
.bspm-click-fireworks strong{position:absolute;left:50%;top:70%;transform:translate(-50%,12px) scale(.94);max-width:90vw;padding:12px 22px;border:1px solid #f2d58e;border-radius:999px;background:linear-gradient(135deg,#08172bF2,#1b3150F2);box-shadow:0 0 12px #f8d88788,0 0 34px #f8d88744;color:#fff1c9;text-align:center;font:900 clamp(14px,2.7vw,25px)/1.2 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:0;animation:bspmFireworkTitle .42s ease-out .72s forwards}
@keyframes bspmFireworkTitle{to{opacity:1;transform:translate(-50%,0) scale(1)}}
.bspm-firework-launchpad .bspm-launchpad-nav a{cursor:pointer}
.bspm-firework-launchpad .bspm-launchpad-nav a:focus-visible{outline:2px solid #ffe6a4!important;outline-offset:4px!important}
@media(prefers-reduced-motion:reduce){.bspm-click-fireworks strong{animation-duration:.01ms!important;animation-delay:0ms!important}}
`;
document.head.append(style);
document.addEventListener("click",event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const link=event.target.closest(".bspm-firework-launchpad .bspm-launchpad-nav a");
 if(!link||link.dataset.bspmBusy==="1")return;
 const href=link.getAttribute("href");if(!href)return;
 event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();link.dataset.bspmBusy="1";
 const rect=link.getBoundingClientRect(),sx=rect.left+rect.width/2,sy=rect.top+rect.height/2,tx=innerWidth/2,ty=innerHeight*.43;
 const layer=document.createElement("div");layer.className="bspm-click-fireworks";
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
 const title=document.createElement("strong");title.textContent=(link.textContent||"BSPM").replace(/\\s+/g," ").trim();
 layer.append(canvas,title);document.body.append(layer);
 const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.scale(dpr,dpr);
 const colors=["#ffe49a","#fff8dc","#f6bd55","#68d9ff","#ff7ba8","#8ce7b6","#ffffff"];
 let particles=[],start=performance.now(),burstAt=430,done=false;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function burst(x,y,count,boost){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,sp=(1.3+Math.random()*5.3)*boost;particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:55+Math.random()*35,max:90,r:1.1+Math.random()*2.5,c:colors[Math.floor(Math.random()*colors.length)],tw:Math.random()*.8+.2});}}
 function frame(now){const t=now-start;ctx.clearRect(0,0,innerWidth,innerHeight);
 if(t<burstAt){const q=Math.min(1,t/burstAt),x=sx+(tx-sx)*q,y=sy+(ty-sy)*q;ctx.save();ctx.globalCompositeOperation="lighter";const g=ctx.createRadialGradient(x,y,0,x,y,18);g.addColorStop(0,"#fff");g.addColorStop(.2,"#ffe49a");g.addColorStop(1,"#ffb33d00");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,18,0,Math.PI*2);ctx.fill();ctx.restore();}
 if(t>=burstAt&&!done){done=true;burst(tx,ty,100,1);burst(tx-52,ty+30,52,.72);burst(tx+55,ty+24,52,.72);}
 ctx.save();ctx.globalCompositeOperation="lighter";
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.986;p.vy=p.vy*.986+.045;p.life--;if(p.life<=0){particles.splice(i,1);continue;}const alpha=Math.min(1,p.life/24);ctx.globalAlpha=alpha;ctx.fillStyle=p.c;ctx.shadowColor=p.c;ctx.shadowBlur=12*p.tw;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
 ctx.restore();
 if((t<burstAt+1600&&(!reduced||t<burstAt+250))||particles.length){requestAnimationFrame(frame);}else{layer.remove();link.dataset.bspmBusy="0";if(href.startsWith("#"))location.hash=href.slice(1);else location.assign(href);}
 }
 requestAnimationFrame(frame);
},true);
})();
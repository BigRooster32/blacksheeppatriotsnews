/* BSPM 2027 page-wide rocket and fireworks show. Audio starts only after a visitor presses Launch, as browsers require a gesture. */
(() => {
  const boot = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...document.querySelectorAll("#command-center-home .command-module-grid > a.command-module")];
    const nav = document.querySelector(".newyear-celebration-nav");
    if (nav && !nav.querySelector(".bspm-nav-rocket")) {
      nav.querySelectorAll("a").forEach((a,i) => {
        const mark=document.createElement("span");
        mark.className="bspm-nav-rocket";
        mark.setAttribute("aria-hidden","true");
        mark.textContent=["🚀","🎆","✨","🌎","🌊","💫","⚡","🏆","🎇","📚","⭐","✉","🎆"][i]||"🚀";
        a.prepend(mark);
      });
    }
    const colors=["#ffe7a0","#ffb85c","#ff789c","#77caff","#d6a5ff","#8df0cf","#ffffff"];
    const attachCanvas = (host,full=false) => {
      if(host.querySelector(":scope > canvas.bspm-fireworks-layer"))return;
      const canvas=document.createElement("canvas");
      canvas.className="bspm-fireworks-layer";
      canvas.setAttribute("aria-hidden","true");
      host.prepend(canvas);
      const ctx=canvas.getContext("2d");
      let w=0,h=0,raf=0,last=0,rockets=[],sparks=[],active=true;
      const resize=()=>{const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);w=r.width;h=r.height;canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));ctx.setTransform(d,0,0,d,0,0)};
      const launch=()=>{const x=w*(.12+Math.random()*.76),target=h*(.12+Math.random()*.56),color=colors[Math.floor(Math.random()*colors.length)];rockets.push({x,y:h+5,target,vy:-(3.4+Math.random()*2.5),color,trail:[]})};
      const explode=(x,y,color)=>{const count=34+Math.floor(Math.random()*30);for(let i=0;i<count;i++){const a=Math.PI*2*i/count,v=1+Math.random()*3.4;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:40+Math.random()*35,max:75,color:Math.random()<.18?"#fff":color,size:.8+Math.random()*1.8})}};
      const frame=t=>{if(!active||reduce)return;raf=requestAnimationFrame(frame);const dt=Math.min(2,(t-(last||t))/16.67);last=t;if(t-(host._lastLaunch||0)>(full?520:850)){host._lastLaunch=t;launch();if(full&&Math.random()<.55)launch()}
        ctx.clearRect(0,0,w,h);
        for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.trail.push({x:r.x,y:r.y});if(r.trail.length>12)r.trail.shift();r.y+=r.vy*dt;r.vy+=.035*dt;r.trail.forEach((p,j)=>{ctx.globalAlpha=(j/r.trail.length)*.8;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(p.x,p.y,1.2+j*.04,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;ctx.fillStyle="#fff";ctx.shadowColor=r.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(r.x,r.y,2,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;if(r.y<=r.target||r.vy>-.1){explode(r.x,r.y,r.color);rockets.splice(i,1)}}
        for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.985;p.vy=p.vy*.985+.025*dt;p.life-=dt;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=8;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.life<=0)sparks.splice(i,1)}
        ctx.globalAlpha=1;ctx.shadowBlur=0;
      };
      const io=new IntersectionObserver(entries=>{const visible=entries.some(e=>e.isIntersecting);if(visible&&!active){active=true;if(!reduce)raf=requestAnimationFrame(frame)}else if(!visible&&active){active=false;cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h)}});
      resize();window.addEventListener("resize",resize,{passive:true});io.observe(host);if(!reduce)raf=requestAnimationFrame(frame);
      host._bspmShow={launch:()=>{for(let i=0;i<3;i++)setTimeout(launch,i*180)}};
    };
    cards.forEach((card,i)=>{
      card.style.setProperty("--rocket-card-hue",String(i%7));
      if(!card.querySelector(".bspm-card-rocket")){const rocket=document.createElement("span");rocket.className="bspm-card-rocket";rocket.setAttribute("aria-hidden","true");rocket.textContent="🚀";card.prepend(rocket)}
      attachCanvas(card);
    });
    const hero=document.querySelector("#new-year-2027");
    if(hero)attachCanvas(hero,true);
    const launchBtn=document.querySelector("#new-year-2027 [data-start]");
    if(launchBtn)launchBtn.addEventListener("click",()=>{cards.forEach(c=>c._bspmShow?.launch());hero?._bspmShow?.launch()});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
(() => {
 const canvas=document.getElementById("newyearFireworksCanvas");
 if(!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const ctx=canvas.getContext("2d");if(!ctx)return;
 let w=0,h=0,last=0,bursts=[],sparks=[],running=true,raf=0;
 const resize=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));ctx.setTransform(d,0,0,d,0,0);};
 const colors=["#ffe6a1","#ffbd62","#f58db8","#80c8ff","#d9b4ff","#ffffff"];
 const launch=()=>{const x=w*(.12+Math.random()*.76),y=h*(.08+Math.random()*.42),color=colors[Math.floor(Math.random()*colors.length)],n=45+Math.floor(Math.random()*42);for(let i=0;i<n;i++){const a=Math.PI*2*i/n,v=1.1+Math.random()*3.5;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:55+Math.random()*35,max:90,color,size:.8+Math.random()*1.7});}bursts.push({x,y,r:0,life:26,color});};
 const frame=t=>{if(!running)return;raf=requestAnimationFrame(frame);if(t-last>850){last=t;if(Math.random()<.88)launch();}ctx.clearRect(0,0,w,h);
  for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.r+=2.5;b.life--;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.strokeStyle=b.color;ctx.globalAlpha=Math.max(0,b.life/26)*.45;ctx.lineWidth=1.2;ctx.stroke();if(b.life<=0)bursts.splice(i,1);}
  for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.025;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.life<=0)sparks.splice(i,1);}
  ctx.globalAlpha=1;ctx.shadowBlur=0;
 };
 const io=new IntersectionObserver(entries=>{const visible=entries.some(e=>e.isIntersecting);if(visible&&!running){running=true;raf=requestAnimationFrame(frame);}else if(!visible&&running){running=false;cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);}});
 resize();window.addEventListener("resize",resize,{passive:true});io.observe(canvas);requestAnimationFrame(frame);
})();
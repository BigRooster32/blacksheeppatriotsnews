/* BSPM 2027: unmistakable full-screen fireworks, animated rocket directory cards, and original musical fanfare. */
(() => {
  const boot = () => {
    if (window.__bspm2027ShowInstalled) return;
    window.__bspm2027ShowInstalled = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = document.createElement("style");
    style.textContent = `
      #bspm-2027-fireworks-screen{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:9998!important;display:block!important;pointer-events:none!important;opacity:.88!important}
      #command-center-home .command-module-grid>a.command-module{position:relative!important;isolation:isolate!important;overflow:hidden!important}
      #command-center-home .command-module-grid>a.command-module .bspm-card-fireworks{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:1!important;pointer-events:none!important;opacity:.95!important}
      #command-center-home .command-module-grid>a.command-module .bspm-rocket-mark{position:absolute!important;z-index:5!important;right:17px!important;top:14px!important;font:normal 29px/1 Arial!important;filter:drop-shadow(0 0 8px #ffd477) drop-shadow(0 0 14px #ff9a52)!important;animation:bspmRocketRise 2.2s ease-in-out infinite!important;pointer-events:none!important}
      #command-center-home .command-module-grid>a.command-module>*:not(canvas):not(.bspm-rocket-mark){position:relative!important;z-index:3!important}
      #command-center-home .command-module-grid>a.command-module .newyear-fireworks-canvas{display:none!important}
      .command-nav a .bspm-tab-rocket{display:inline-block!important;margin-right:6px!important;font-size:14px!important;filter:drop-shadow(0 0 6px #ffcf72)!important;animation:bspmRocketRise 2.6s ease-in-out infinite!important}
      @keyframes bspmRocketRise{0%,100%{transform:translateY(2px) rotate(-12deg)}50%{transform:translateY(-7px) rotate(10deg)}}
      @media(prefers-reduced-motion:reduce){#bspm-2027-fireworks-screen{opacity:.6!important}.bspm-rocket-mark,.bspm-tab-rocket{animation:none!important}}
    `;
    document.head.appendChild(style);
    // Replace the old gift-card silhouette with a clear, premium rocket profile.
    const rocketDesign = document.createElement("style");
    rocketDesign.textContent = `
      #command-center-home .command-module-grid>a.command-module{
        clip-path:polygon(50% 0%,88% 12%,100% 78%,77% 100%,50% 92%,23% 100%,0 78%,12% 12%)!important;
        min-height:232px!important;padding:48px 22px 42px!important;
        border:0!important;border-radius:0!important;
        background:radial-gradient(ellipse at 50% 13%,rgba(255,226,166,.24),transparent 28%),linear-gradient(155deg,rgba(35,58,105,.98),rgba(5,14,34,.99) 66%,rgba(42,18,46,.98))!important;
        filter:drop-shadow(0 0 7px rgba(255,194,99,.35)) drop-shadow(0 13px 15px rgba(0,0,0,.34))!important;
        text-align:center!important;justify-content:center!important;
      }
      #command-center-home .command-module-grid>a.command-module:before{
        content:""!important;display:block!important;position:absolute!important;
        top:13px!important;left:50%!important;transform:translateX(-50%)!important;
        width:44px!important;height:44px!important;border-radius:50%!important;
        background:radial-gradient(circle,#fff7d9 0 7%,#ffc45f 9% 18%,rgba(255,133,69,.38) 34%,transparent 70%)!important;
        box-shadow:0 0 22px rgba(255,190,91,.7)!important;z-index:2!important;
      }
      #command-center-home .command-module-grid>a.command-module:after{
        content:""!important;display:block!important;position:absolute!important;
        left:50%!important;bottom:10px!important;transform:translateX(-50%)!important;
        width:46px!important;height:34px!important;
        background:linear-gradient(180deg,rgba(255,243,194,.95),rgba(255,151,65,.82) 45%,rgba(255,74,64,.12) 100%)!important;
        clip-path:polygon(28% 0,72% 0,100% 100%,50% 72%,0 100%)!important;
        filter:drop-shadow(0 0 8px rgba(255,153,74,.7))!important;z-index:2!important;
      }
      #command-center-home .command-module-grid>a.command-module>span,
      #command-center-home .command-module-grid>a.command-module>strong,
      #command-center-home .command-module-grid>a.command-module>small,
      #command-center-home .command-module-grid>a.command-module>b{
        position:relative!important;z-index:4!important;text-align:center!important;
      }
      #command-center-home .command-module-grid>a.command-module>strong{font-size:clamp(15px,1.35vw,19px)!important;line-height:1.2!important}
      #command-center-home .command-module-grid>a.command-module>small{max-width:230px!important;margin-inline:auto!important;line-height:1.4!important}
      .command-nav a{
        clip-path:polygon(0 14%,80% 14%,100% 50%,80% 86%,0 86%,7% 50%)!important;
        border:0!important;border-radius:0!important;padding:11px 17px 11px 20px!important;
        background:linear-gradient(105deg,rgba(26,43,79,.98),rgba(8,16,37,.98) 68%,rgba(83,34,42,.96))!important;
        color:#fff2d1!important;filter:drop-shadow(0 0 5px rgba(255,195,99,.22))!important;
        font-weight:800!important;letter-spacing:.25px!important;
      }
      .command-nav a.active-tab{background:linear-gradient(105deg,#8f1823,#e6b95d 55%,#174c88)!important;color:#fff!important}
      .command-nav a .bspm-tab-rocket{font-size:15px!important;margin-right:5px!important}
      @media(max-width:760px){
        #command-center-home .command-module-grid>a.command-module{min-height:205px!important;padding:42px 16px 37px!important}
        .command-nav a{padding:9px 13px 9px 15px!important;font-size:10px!important}
      }
    `;
    document.head.appendChild(rocketDesign);

    const canvas=document.createElement("canvas");
    canvas.id="bspm-2027-fireworks-screen";
    canvas.setAttribute("aria-hidden","true");
    document.body.appendChild(canvas);
    const ctx=canvas.getContext("2d");
    let w=0,h=0,last=0,nextLaunch=0,raf=0;
    const rockets=[],sparks=[];
    const colors=["#fff2bd","#ffc45f","#ff6e91","#7ed4ff","#d6a4ff","#8cf0c5","#ffffff","#ff875b"];
    const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));ctx.setTransform(d,0,0,d,0,0)};
    function launch(x){fireworkLaunchSfx();const px=x??w*(.08+Math.random()*.84);rockets.push({x:px,y:h+10,target:h*(.12+Math.random()*.52),vx:(Math.random()-.5)*.7,vy:-(5+Math.random()*3.2),color:colors[Math.floor(Math.random()*colors.length)],tail:[]})}
    function explode(x,y,color){fireworkBurstSfx();const n=75+Math.floor(Math.random()*65),angle=Math.random()*Math.PI*2;for(let i=0;i<n;i++){const a=angle+Math.PI*2*i/n+(Math.random()-.5)*.08,spd=1.5+Math.random()*4.1;sparks.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life:1,decay:.008+Math.random()*.009,size:.8+Math.random()*2.1,color:Math.random()<.2?"#fff":color,gravity:.035+Math.random()*.025})}for(let i=0;i<18;i++)sparks.push({x,y,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,life:1,decay:.02+Math.random()*.025,size:1+Math.random()*2.2,color:"#fff",gravity:.025})}
    function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(2,(t-(last||t))/16.67);last=t;ctx.clearRect(0,0,w,h);if(t>nextLaunch){launch();if(Math.random()<.58)setTimeout(()=>launch(),120);nextLaunch=t+(reduced?1500:560+Math.random()*620)}
      for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.tail.push({x:r.x,y:r.y});if(r.tail.length>14)r.tail.shift();r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=.045*dt;r.tail.forEach((p,j)=>{ctx.globalAlpha=(j/r.tail.length)*.78;ctx.fillStyle=r.color;ctx.shadowColor=r.color;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(p.x,p.y,1.2+j*.055,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;ctx.fillStyle="#fff";ctx.shadowColor=r.color;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(r.x,r.y,2.7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;if(r.y<=r.target||r.vy>-.1){explode(r.x,r.y,r.color);rockets.splice(i,1)}}
      for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.988;p.vy=p.vy*.988+p.gravity*dt;p.life-=p.decay*dt;if(p.life<=0){sparks.splice(i,1);continue}ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
      ctx.globalAlpha=1;ctx.shadowBlur=0;
    }
    resize();addEventListener("resize",resize,{passive:true});raf=requestAnimationFrame(frame);

    const cards=[...document.querySelectorAll("#command-center-home .command-module-grid>a.command-module")];
    cards.forEach((card,i)=>{if(!card.querySelector(".bspm-rocket-mark")){const mark=document.createElement("span");mark.className="bspm-rocket-mark";mark.setAttribute("aria-hidden","true");mark.textContent=["🚀","🎆","🚀","✨","🎇","🚀"][i%6];card.appendChild(mark)}if(!card.querySelector(".bspm-card-fireworks")){const c=document.createElement("canvas");c.className="bspm-card-fireworks";c.setAttribute("aria-hidden","true");card.prepend(c);const g=c.getContext("2d");let cw=0,ch=0,cl=0,ct=0,cr=[],cs=[];const rs=()=>{const d=Math.min(devicePixelRatio||1,1.2),r=card.getBoundingClientRect();cw=r.width;ch=r.height;c.width=Math.max(1,cw*d);c.height=Math.max(1,ch*d);g.setTransform(d,0,0,d,0,0)};const b=(x,y,col)=>{for(let k=0;k<34;k++){const a=Math.PI*2*k/34,v=1+Math.random()*2.7;cs.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,col})}};const tick=t=>{if(!card.isConnected)return;cl=requestAnimationFrame(tick);if(!ct)ct=t;g.clearRect(0,0,cw,ch);if(t-ct>(reduced?2200:950+Math.random()*650)){ct=t;cr.push({x:cw*(.2+Math.random()*.6),y:ch+2,ty:ch*(.18+Math.random()*.35),vy:-2.8-Math.random()*1.6,col:colors[(i+Math.floor(Math.random()*colors.length))%colors.length]})}for(let k=cr.length-1;k>=0;k--){const p=cr[k];p.y+=p.vy;if(p.y<p.ty){b(p.x,p.y,p.col);cr.splice(k,1)}else{g.fillStyle=p.col;g.shadowBlur=9;g.shadowColor=p.col;g.fillRect(p.x,p.y,2,4)}}for(let k=cs.length-1;k>=0;k--){const p=cs[k];p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.life-=.025;if(p.life<=0){cs.splice(k,1);continue}g.globalAlpha=p.life;g.fillStyle=p.col;g.shadowBlur=5;g.shadowColor=p.col;g.fillRect(p.x,p.y,2,2)}g.globalAlpha=1;g.shadowBlur=0};new ResizeObserver(rs).observe(card);rs();cl=requestAnimationFrame(tick)}});
    const nav=document.querySelector(".command-nav");
    if(nav)nav.querySelectorAll("a").forEach((a,i)=>{if(!a.querySelector(".bspm-tab-rocket")){const mark=document.createElement("span");mark.className="bspm-tab-rocket";mark.setAttribute("aria-hidden","true");mark.textContent=["🚀","🎆","✨","🌎","🚀","⚡","🎇"][i%7];a.prepend(mark)}});

    // Browser audio policy requires a direct visitor gesture. This is an original celebratory melody,
    // separate from the licensed Spotify playlist embedded in the soundtrack panel.
    let ac=null,musicTimer=null,musicStep=0,musicOn=false,sfxOn=false,lastBurstSfx=0;
    const melody=[523.25,659.25,783.99,1046.5,987.77,783.99,659.25,783.99,880,1046.5,1318.51,1174.66,1046.5,880,783.99,659.25];
    const chords=[[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[174.61,220,261.63]];
    function fireworkLaunchSfx(){if(!sfxOn||!ac||ac.state!=="running")return;const now=ac.currentTime;const length=.42,buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*length),ac.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++){const t=i/data.length;data[i]=(Math.random()*2-1)*Math.pow(1-t,2)*.45}const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();src.buffer=buffer;filter.type="bandpass";filter.frequency.setValueAtTime(520,now);filter.frequency.exponentialRampToValueAtTime(1500,now+length);filter.Q.value=.7;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.08);gain.gain.exponentialRampToValueAtTime(.0001,now+length);src.connect(filter).connect(gain).connect(ac.destination);src.start(now);src.stop(now+length)}
    function fireworkBurstSfx(){if(!sfxOn||!ac||ac.state!=="running")return;const now=ac.currentTime;if(now-lastBurstSfx<.16)return;lastBurstSfx=now;const duration=.72,buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*duration),ac.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++){const t=i/data.length;const crackle=(Math.random()<.11?1.8:.45);data[i]=(Math.random()*2-1)*Math.pow(1-t,1.35)*crackle}const src=ac.createBufferSource(),low=ac.createBiquadFilter(),high=ac.createBiquadFilter(),gain=ac.createGain();src.buffer=buffer;low.type="lowpass";low.frequency.value=3400;high.type="highpass";high.frequency.value=180;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.2,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);src.connect(high).connect(low).connect(gain).connect(ac.destination);src.start(now);src.stop(now+duration);for(let i=0;i<4;i++){const t=now+.035+i*.075,o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(105+Math.random()*95,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.085,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.15);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.16)}}
    function note(freq,start,duration,volume,wave="sine"){const o=ac.createOscillator(),gain=ac.createGain(),filter=ac.createBiquadFilter();o.type=wave;o.frequency.setValueAtTime(freq,start);filter.type="lowpass";filter.frequency.value=2200;gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.035);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(filter).connect(gain).connect(ac.destination);o.start(start);o.stop(start+duration+.04)}
    function musicBeat(){if(!musicOn||!ac)return;const now=ac.currentTime;const n=melody[musicStep%melody.length];note(n,now,.34,.07,"triangle");if(musicStep%4===0)chords[Math.floor(musicStep/4)%4].forEach(f=>note(f,now,.85,.022,"sine"));if(musicStep%2===0)note(n/2,now,.22,.025,"sine");musicStep++;musicTimer=setTimeout(musicBeat,340)}
    async function startShow(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC){console.warn("Web Audio is unavailable in this browser");return}ac=ac||new AC();if(ac.state!=="running")await ac.resume();if(ac.state!=="running"){console.warn("BSPM audio context did not enter running state");return}sfxOn=true;if(!musicOn){musicOn=true;musicBeat()}const now=ac.currentTime;note(783.99,now,.42,.12,"triangle");note(1046.5,now+.12,.52,.10,"triangle");note(1318.51,now+.24,.68,.09,"triangle");for(let i=0;i<6;i++)setTimeout(()=>launch(w*(.12+.15*i)),i*180);const btn=document.querySelector("#bspm-launch-2027-show");if(btn)btn.textContent="2027 MUSIC + FIREWORKS PLAYING";}catch(e){console.warn("BSPM audio could not start",e)}}
    document.addEventListener("click",e=>{if(e.target.closest("#new-year-2027 [data-start],#bspm-launch-2027-show"))startShow()});
    window.addEventListener("bspm:newyear-launch",startShow);
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
/* BSPM New Year 2027 Celebration — cinematic fireworks, animated rooster couple overlay, and firework SFX. */
(() => {
  const init = () => {
    const host = document.getElementById('new-year-2027');
    if (!host || host.querySelector('.bspm-ny-celebration')) return;
    const style = document.createElement('style');
    style.textContent = `
      .bspm-ny-celebration{position:relative;isolation:isolate;overflow:hidden;margin:18px 0 26px;padding:clamp(22px,4vw,48px);border:1px solid rgba(244,211,139,.72);border-radius:26px;background:radial-gradient(ellipse at 50% 0%,#263b69 0%,#111b35 38%,#070b16 78%);box-shadow:0 22px 70px #0009;color:#fff;text-align:center}
      .bspm-ny-video-stage{position:fixed!important;right:clamp(12px,2vw,28px);bottom:clamp(72px,9vh,110px);width:min(360px,34vw);aspect-ratio:16/9;height:auto;z-index:99980!important;overflow:hidden;pointer-events:none;background:#050b1c;border:2px solid rgba(245,211,132,.9);border-radius:16px;box-shadow:0 12px 42px #000b,0 0 22px #e5b95c55;animation:bspmNyFloat 8s ease-in-out infinite alternate;}@keyframes bspmNyFloat{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(-9px,-13px,0)}100%{transform:translate3d(5px,-4px,0)}}
      .bspm-ny-video-stage video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.1s ease}.bspm-ny-couple-overlay{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 8px #0008)}
      .bspm-ny-video-stage video.is-active{opacity:.56}
      .bspm-ny-video-stage:after{content:"";position:absolute;inset:0;border-radius:14px;background:linear-gradient(180deg,rgba(3,8,22,.10),transparent 40%,rgba(3,8,22,.20))}@media(max-width:640px){.bspm-ny-video-stage{right:10px;bottom:70px;width:min(220px,43vw);border-radius:11px}}
      .bspm-ny-celebration canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}.bspm-ny-celebration>:not(canvas):not(.bspm-ny-video-stage){position:relative;z-index:2}
      .bspm-ny-mascots{display:block;width:min(100%,650px);height:auto;margin:20px auto 14px;border:1px solid rgba(255,226,168,.8);border-radius:18px;box-shadow:0 18px 42px rgba(0,0,0,.5),0 0 24px rgba(245,205,122,.22)}
      .bspm-ny-eyebrow{font:900 11px/1.4 Arial,sans-serif;letter-spacing:.24em;color:#f5d98c;text-transform:uppercase}
      .bspm-ny-title{margin:10px 0 8px;font:900 clamp(2.5rem,8vw,6.5rem)/.98 Arial,sans-serif;letter-spacing:.04em;color:#ffe7a8;text-shadow:0 4px 24px #d99b32aa,0 2px 5px #000}
      .bspm-ny-sub{max-width:760px;margin:0 auto 22px;color:#edf2ff;font:500 clamp(14px,2vw,19px)/1.6 Arial,sans-serif}
      .bspm-ny-count{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:650px;margin:22px auto}
      .bspm-ny-unit{padding:12px 6px;border:1px solid #f4d58a77;border-radius:14px;background:#071020b8;backdrop-filter:blur(8px)}
      .bspm-ny-unit strong{display:block;font:900 clamp(24px,5vw,42px)/1 Arial,sans-serif;color:#fff}
      .bspm-ny-unit span{display:block;margin-top:7px;font:800 10px Arial,sans-serif;letter-spacing:.16em;color:#e8d7ad}
      .bspm-ny-actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:20px 0}
      .bspm-ny-actions button{border:1px solid #f8dfa0;border-radius:999px;padding:13px 20px;background:linear-gradient(135deg,#f6dfa0,#bb8434);color:#17120a;font:900 12px Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 24px #0007}
      .bspm-ny-actions button.secondary{background:#0b1830d9;color:#ffe7ad}
      .bspm-ny-actions button[data-flyby]{border-color:#8fc9f5;background:linear-gradient(135deg,#244d79,#101d38);color:#eff8ff}
      .bspm-ny-actions button:focus-visible{outline:3px solid #fff;outline-offset:4px}
      .bspm-ny-pillars{margin:20px auto 10px;font:900 clamp(14px,2.2vw,20px) Arial,sans-serif;letter-spacing:.13em;color:#f9df9e}
      .bspm-ny-lyrics{max-width:760px;margin:24px auto 0;padding:18px;border:1px solid #ffffff30;border-radius:18px;background:#050b18b8;text-align:left}
      .bspm-ny-lyrics h3{margin:0 0 8px;color:#ffe7ad;font:900 16px Arial,sans-serif}
      .bspm-ny-lyrics p{margin:7px 0;color:#e8edf8;font:500 14px/1.65 Arial,sans-serif}
      .bspm-ny-note{margin:14px auto 0;max-width:760px;color:#cbd5e7;font:500 11px/1.6 Arial,sans-serif}
      @media(max-width:520px){.bspm-ny-count{gap:6px}.bspm-ny-unit{padding:10px 3px}.bspm-ny-unit span{font-size:8px;letter-spacing:.1em}.bspm-ny-actions button{width:100%;max-width:290px}}
      @media(prefers-reduced-motion:reduce){.bspm-ny-celebration *{scroll-behavior:auto!important}.bspm-ny-video-stage video{display:none!important}}
    `;
    document.head.appendChild(style);
    const panel = document.createElement('section');
    panel.className = 'bspm-ny-celebration';
    panel.setAttribute('aria-label','New Year 2027 celebration');
    panel.innerHTML = `
      <div class="bspm-ny-video-stage" aria-hidden="true">
        <video data-ny-video="opening" muted playsinline autoplay preload="auto" poster="assets/new-year-2027-celebration.svg?v=6">
          <source src="https://pikaso.cdnpk.net/private/production/6501380833/2d9563e9-192c-4c62-9aee-ca6dce9be7f7-0.mp4?token=exp=1798588800~hmac=0459c3072002ed1677a55af26b92c4612b76260059a4568d45584d08be2ddc5f" type="video/mp4">
        </video>
        <video data-ny-video="finale" muted playsinline preload="metadata" poster="assets/new-year-2027-celebration.svg?v=6">
          <source src="https://pikaso.cdnpk.net/private/production/6501381060/469442e5-6b84-4f16-91b7-ed48dd0784dc-0.mp4?token=exp=1798588800~hmac=be7466618875445e24225b513c55ce4285a4fd1097342b009afa5baa356a5154" type="video/mp4">
        </video>
        <img class="bspm-ny-couple-overlay" src="assets/new-year-2027-couple-overlay.svg?v=1" alt="" aria-hidden="true"/>
      </div>
      <canvas aria-hidden="true"></canvas>
      <div class="bspm-ny-eyebrow">Black Sheep Patriot Media presents</div>
      <h2 class="bspm-ny-title">HELLO 2027</h2>
      <p class="bspm-ny-sub">A new year. A fresh beginning. A world with more peace, more love, lasting prosperity, and balance.</p>
      <img class="bspm-ny-mascots" src="assets/new-year-2027-celebration.svg?v=6" alt="The Black Sheep Patriot Media rooster and hen celebrating beneath fireworks over the city skyline" loading="lazy" decoding="async"/>
      <div class="bspm-ny-count" aria-label="Countdown to January 1, 2027">
        <div class="bspm-ny-unit"><strong data-unit="days">--</strong><span>DAYS</span></div>
        <div class="bspm-ny-unit"><strong data-unit="hours">--</strong><span>HOURS</span></div>
        <div class="bspm-ny-unit"><strong data-unit="minutes">--</strong><span>MINUTES</span></div>
        <div class="bspm-ny-unit"><strong data-unit="seconds">--</strong><span>SECONDS</span></div>
      </div>
      <div class="bspm-ny-actions">
        <button type="button" data-start>Launch celebration + sound</button>
        <button type="button" class="secondary" data-flyby>Play the 2027 sky show</button>
        <button type="button" class="secondary" data-mute aria-pressed="false">Sound: on</button>
      </div>
      <div class="bspm-ny-pillars">PEACE&nbsp; • &nbsp;LOVE&nbsp; • &nbsp;WEALTH&nbsp; • &nbsp;BALANCE</div>
      <div class="bspm-ny-lyrics">
        <h3>2027 — A World of Peace, Love &amp; Possibility</h3>
        <p><strong>HER:</strong> Let the old year fade into the night; let every heart find a little more light.</p>
        <p><strong>HIM:</strong> Let every dream have room to grow; let kindness be the wealth we know.</p>
        <p><strong>BOTH:</strong> Happy New Year, raise your eyes; peace and love beneath these skies. Strong in spirit, rich in grace; balance and hope in every place.</p>
      </div>
      <p class="bspm-ny-note">Firework visuals and original synthesized celebration sound are generated on this page. The male/female duet lyrics are an original draft; a sung studio recording has not yet been added.</p>
    `;
    host.prepend(panel);
    // Keep the floating player at document level so the section's overflow/isolation cannot clip it or trap its z-index.
    const floatingStage = panel.querySelector('.bspm-ny-video-stage');
    if (floatingStage) document.body.appendChild(floatingStage);

    // Alternate cinematic fireworks footage beneath the animated rooster-and-hen overlay; the site canvas adds live sparks.
    const skyClips = [...panel.querySelectorAll('[data-ny-video]')];
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && skyClips.length === 2) {
      const playSkyClip = index => {
        skyClips.forEach((clip, i) => {
          clip.classList.toggle('is-active', i === index);
          if (i !== index) { try { clip.pause(); } catch (_) {} }
        });
        const activeClip = skyClips[index];
        try { activeClip.currentTime = 0; } catch (_) {}
        const playAttempt = activeClip.play();
        if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
      };
      skyClips[0].addEventListener('ended', () => playSkyClip(1));
      skyClips[1].addEventListener('ended', () => playSkyClip(0));
      skyClips.forEach(clip => clip.addEventListener('error', () => {
        if (skyClips.every(item => item.error || item.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) {
          panel.classList.add('bspm-ny-video-unavailable');
        }
      }));
      playSkyClip(0);
    }

    const canvas = panel.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w=0,h=0,raf=0,active=true,muted=false,audio=null,last=0,next=0;
    const rockets=[],particles=[];
    const resize=()=>{const r=panel.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.7);w=r.width;h=r.height;canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));ctx.setTransform(d,0,0,d,0,0)};
    const colors=['#ffe6a1','#ffbd62','#f58db8','#80c8ff','#d9b4ff','#ffffff','#8cf0d0'];
    function audioContext(){if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(AC)audio=new AC()}if(audio&&audio.state==='suspended')audio.resume();return audio}
    function noiseBurst(ac,when,duration,volume,filterType,frequency,q=0.7){
      const length=Math.max(1,Math.floor(ac.sampleRate*duration));
      const buffer=ac.createBuffer(1,length,ac.sampleRate),data=buffer.getChannelData(0);
      // Randomized broadband air; no oscillator, pitch sweep, or synthetic tonal whistle.
      for(let i=0;i<length;i++){
        const t=i/length;
        const fade=Math.pow(Math.max(0,1-t),1.55);
        data[i]=(Math.random()*2-1)*fade*(.65+.35*Math.random());
      }
      const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
      source.buffer=buffer;filter.type=filterType;filter.frequency.setValueAtTime(frequency,when);filter.Q.value=q;
      gain.gain.setValueAtTime(.0001,when);
      gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+.004);
      gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
      source.connect(filter).connect(gain).connect(ac.destination);source.start(when);source.stop(when+duration+.025);
    }
    function launchSound(){
      if(muted)return;const ac=audioContext();if(!ac)return;const now=ac.currentTime;
      // A short, airy fuse/rocket rush. Entirely filtered noise — deliberately no laser-like pitch.
      noiseBurst(ac,now,.72,.055,'bandpass',1450,.35);
      noiseBurst(ac,now+.08,.48,.025,'highpass',3100,.25);
    }
    function boom(x,y){
      if(muted)return;const ac=audioContext();if(!ac)return;const now=ac.currentTime;
      // Firework report: sharp broadband crack, deep thudding body, then irregular burning crackle.
      noiseBurst(ac,now,.72,.29,'lowpass',1450,.35);
      noiseBurst(ac,now,.16,.22,'highpass',4200,.25);
      noiseBurst(ac,now+.012,.44,.20,'lowpass',360,.45);
      for(let k=0;k<18;k++){
        const delay=.045+k*.035+Math.random()*.09;
        noiseBurst(ac,now+delay,.035+Math.random()*.09,.018+Math.random()*.032,'bandpass',700+Math.random()*2500,.55);
      }
      noiseBurst(ac,now+.19,.58,.065,'lowpass',700,.35);
      noiseBurst(ac,now+.39,.72,.028,'lowpass',430,.3);
    }
    function burst(x,y){
      const n=72+Math.floor(Math.random()*48),color=colors[Math.floor(Math.random()*colors.length)],style=Math.floor(Math.random()*3);
      for(let i=0;i<n;i++){
        const a=Math.PI*2*i/n+(Math.random()-.5)*.045;
        const v=style===0?1.3+Math.random()*3.8:style===1?2.2+Math.random()*1.5:1+Math.random()*2.7;
        const vx=Math.cos(a)*v,vy=Math.sin(a)*v;
        particles.push({x,y,vx,vy,life:1,decay:style===2?.006+Math.random()*.006:.01+Math.random()*.01,size:.9+Math.random()*2.1,color:Math.random()<.16?'#fff':color});
      }
      boom(x,y);
    }
    function launch(){const x=w*(.08+Math.random()*.84);launchSound();rockets.push({x,y:h+5,target:h*(.12+Math.random()*.45),vy:-(4+Math.random()*2),color:colors[Math.floor(Math.random()*colors.length)],trail:[]})}
    function frame(t){
      if(!active||reduce)return;
      raf=requestAnimationFrame(frame);if(!last)last=t;const dt=Math.min(2,(t-last)/16.67);last=t;
      ctx.clearRect(0,0,w,h);
      if(t>next){launch();if(Math.random()<.4)launch();next=t+480+Math.random()*650}
      for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.trail.push({x:r.x,y:r.y});if(r.trail.length>10)r.trail.shift();r.y+=r.vy*dt;r.vy+=.035*dt;r.trail.forEach((p,j)=>{ctx.globalAlpha=j/r.trail.length*.65;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;ctx.shadowBlur=15;ctx.shadowColor=r.color;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r.x,r.y,2.4,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;if(r.y<=r.target||r.vy>-.2){burst(r.x,r.y);rockets.splice(i,1)}}
      for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.992;p.vy=p.vy*.992+.035*dt;p.life-=p.decay*dt;if(p.life<=0){particles.splice(i,1);continue}ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
      ctx.globalAlpha=1;ctx.shadowBlur=0;
    }
    const start=panel.querySelector('[data-start]');
    start.addEventListener('click',()=>{active=true;audioContext();if(!raf&&!reduce){resize();raf=requestAnimationFrame(frame)}start.textContent='Celebration running';});
    panel.querySelector('[data-flyby]').addEventListener('click',()=>{window.dispatchEvent(new Event('bspm:newyear-flyby'));});
    panel.querySelector('[data-mute]').addEventListener('click',e=>{muted=!muted;e.currentTarget.textContent=muted?'Sound: off':'Sound: on';e.currentTarget.setAttribute('aria-pressed',String(muted));if(!muted)audioContext()});
    const target=new Date('2027-01-01T00:00:00-05:00').getTime();
    const tick=()=>{let ms=Math.max(0,target-Date.now());const vals={days:Math.floor(ms/86400000),hours:Math.floor(ms%86400000/3600000),minutes:Math.floor(ms%3600000/60000),seconds:Math.floor(ms%60000/1000)};Object.entries(vals).forEach(([k,v])=>{const el=panel.querySelector('[data-unit="'+k+'"]');if(el)el.textContent=String(v).padStart(2,'0')})};
    tick();setInterval(tick,1000);resize();window.addEventListener('resize',resize,{passive:true});
    if(!reduce)raf=requestAnimationFrame(frame);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
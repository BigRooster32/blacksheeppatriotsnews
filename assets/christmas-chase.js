/* Black Sheep Patriot Media — cinematic Christmas chase overlay.
   Uses one zero-cost 5-second rendered clip plus lightweight local snowfall.
   Decorative only: pointer-events stay disabled; reduced-motion users are respected. */
(() => {
  "use strict";
  const VIDEO_SRC = "https://pikaso.cdnpk.net/private/production/6423023082/9693ebb8-df80-492e-8592-3b509fb78d7a-0.mp4?token=exp=1797811200~hmac=2114fa773de8d6bdaefce72810871256b668bfa2973924a5d71ba0afbdf88c63";
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (REDUCED) return;

  const addStyles = () => {
    if (document.getElementById("bspm-holiday-chase-style")) return;
    const style = document.createElement("style");
    style.id = "bspm-holiday-chase-style";
    style.textContent = `
      #bspm-holiday-chase, #bspm-holiday-snow, #bspm-holiday-frame {
        position:fixed; inset:0; width:100vw; height:100vh;
        pointer-events:none; overflow:hidden;
      }
      #bspm-holiday-snow { z-index:9995; opacity:.78; }
      #bspm-holiday-frame {
        z-index:9997; inset:12px; width:auto; height:auto; border-radius:14px;
        border:1px solid rgba(224,245,255,.34);
        box-shadow:inset 0 0 22px rgba(145,210,255,.08), 0 0 18px rgba(145,210,255,.10);
      }
      #bspm-holiday-frame::before {
        content:""; position:absolute; inset:0; border-radius:14px;
        background:
          linear-gradient(90deg,#d7f4ff 0 2px,transparent 2px) left top/34px 2px no-repeat,
          linear-gradient(180deg,#d7f4ff 0 2px,transparent 2px) left top/2px 34px no-repeat,
          linear-gradient(270deg,#d7f4ff 0 2px,transparent 2px) right top/34px 2px no-repeat,
          linear-gradient(180deg,#d7f4ff 0 2px,transparent 2px) right top/2px 34px no-repeat,
          linear-gradient(90deg,#d7f4ff 0 2px,transparent 2px) left bottom/34px 2px no-repeat,
          linear-gradient(0deg,#d7f4ff 0 2px,transparent 2px) left bottom/2px 34px no-repeat,
          linear-gradient(270deg,#d7f4ff 0 2px,transparent 2px) right bottom/34px 2px no-repeat,
          linear-gradient(0deg,#d7f4ff 0 2px,transparent 2px) right bottom/2px 34px no-repeat;
        filter:drop-shadow(0 0 5px rgba(210,242,255,.55));
      }
      #bspm-holiday-chase { z-index:9996; opacity:0; transition:opacity .45s ease; }
      #bspm-holiday-chase.is-playing { opacity:1; }
      #bspm-holiday-chase video {
        position:absolute; left:50%; top:50%;
        width:min(78vw,1100px); max-height:72vh; height:auto; aspect-ratio:16/9;
        object-fit:contain; display:block; border:0; border-radius:0;
        box-shadow:none; background:transparent; mix-blend-mode:screen;
        transform:translate(-50%,-50%);
        animation:bspmHolidayOrbit 5.04s cubic-bezier(.35,.02,.25,1) both;
      }
      @keyframes bspmHolidayOrbit {
        0% { transform:translate(-50%,-50%) translate(-36vw,-30vh) scale(.62); }
        24% { transform:translate(-50%,-50%) translate(34vw,-30vh) scale(.62); }
        49% { transform:translate(-50%,-50%) translate(34vw,27vh) scale(.62); }
        74% { transform:translate(-50%,-50%) translate(-34vw,27vh) scale(.62); }
        100% { transform:translate(-50%,-50%) scale(.82); }
      }
      @media(max-width:700px) {
        #bspm-holiday-frame { inset:8px; border-radius:10px; }
        #bspm-holiday-chase video { width:96vw; max-height:54vh; }
        @keyframes bspmHolidayOrbit {
          0% { transform:translate(-50%,-50%) translate(-12vw,-28vh) scale(.62); }
          24% { transform:translate(-50%,-50%) translate(12vw,-28vh) scale(.62); }
          49% { transform:translate(-50%,-50%) translate(12vw,25vh) scale(.62); }
          74% { transform:translate(-50%,-50%) translate(-12vw,25vh) scale(.62); }
          100% { transform:translate(-50%,-50%) scale(.92); }
        }
      }
      @media(prefers-reduced-motion:reduce) {
        #bspm-holiday-chase, #bspm-holiday-snow, #bspm-holiday-frame { display:none!important; }
      }
    `;
    document.head.appendChild(style);
  };

  const mount = () => {
    if (document.getElementById("bspm-holiday-chase")) return;
    addStyles();

    const snow = document.createElement("canvas");
    snow.id = "bspm-holiday-snow";
    snow.setAttribute("aria-hidden", "true");
    document.body.appendChild(snow);
    const ctx = snow.getContext("2d");
    let width = 0, height = 0, flakes = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth; height = window.innerHeight;
      snow.width = Math.round(width * dpr); snow.height = Math.round(height * dpr);
      snow.style.width = width + "px"; snow.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({length: Math.min(100, Math.max(42, Math.round(width / 13)))}, () => ({
        x: Math.random() * width, y: Math.random() * height,
        r: .7 + Math.random() * 2.2, v: .45 + Math.random() * 1.55,
        drift: (Math.random() - .5) * .55, alpha: .3 + Math.random() * .6
      }));
    };
    const drawSnow = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath(); ctx.fillStyle = "rgba(239,249,255," + f.alpha + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
        f.y += f.v; f.x += f.drift + Math.sin(f.y * .012) * .22;
        if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
        if (f.x < -5) f.x = width + 5;
        if (f.x > width + 5) f.x = -5;
      }
      window.requestAnimationFrame(drawSnow);
    };
    resize();
    window.addEventListener("resize", resize, {passive:true});
    drawSnow();

    const frame = document.createElement("div");
    frame.id = "bspm-holiday-frame";
    frame.setAttribute("aria-hidden", "true");
    document.body.appendChild(frame);

    const layer = document.createElement("div");
    layer.id = "bspm-holiday-chase";
    layer.setAttribute("aria-hidden", "true");
    const video = document.createElement("video");
    video.src = VIDEO_SRC;
    video.muted = true;
    video.autoplay = false;
    video.playsInline = true;
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.setAttribute("aria-hidden", "true");
    layer.appendChild(video);
    document.body.appendChild(layer);

    let replayTimer = 0;
    const playClip = () => {
      if (document.hidden) { replayTimer = window.setTimeout(playClip, 5000); return; }
      layer.classList.add("is-playing");
      video.currentTime = 0;
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => layer.classList.remove("is-playing"));
      }
    };
    video.addEventListener("ended", () => {
      layer.classList.remove("is-playing");
      replayTimer = window.setTimeout(playClip, 38000);
    });
    video.addEventListener("error", () => layer.classList.remove("is-playing"));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { video.pause(); layer.classList.remove("is-playing"); }
    });
    playClip();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, {once:true});
  } else {
    mount();
  }
})();
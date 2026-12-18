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
      #bspm-holiday-chase, #bspm-holiday-snow {
        position:fixed; inset:0; width:100vw; height:100vh;
        pointer-events:none; overflow:hidden;
      }
      #bspm-holiday-snow { z-index:9995; opacity:.78; }
      #bspm-holiday-chase { z-index:9996; opacity:0; transition:opacity .35s ease; }
      #bspm-holiday-chase.is-playing { opacity:1; }
      #bspm-holiday-chase video {
        position:fixed; left:0; top:0;
        width:26px; height:26px; max-width:26px; max-height:26px;
        object-fit:contain; display:block;
        border:0; border-radius:0; outline:0; box-shadow:none;
        background:transparent; mix-blend-mode:screen;
        animation:bspmHolidayChaseRun 22s linear infinite;
        filter:drop-shadow(0 2px 3px rgba(0,0,0,.32));
        will-change:transform;
      }
      @keyframes bspmHolidayChaseRun {
        0%   { transform:translate3d(-32px, 10vh, 0) rotate(-8deg); }
        17%  { transform:translate3d(calc(100vw + 12px), 10vh, 0) rotate(5deg); }
        20%  { transform:translate3d(calc(100vw - 26px), 10vh, 0) rotate(80deg); }
        37%  { transform:translate3d(calc(100vw - 26px), 78vh, 0) rotate(92deg); }
        40%  { transform:translate3d(calc(100vw - 26px), 78vh, 0) rotate(175deg); }
        57%  { transform:translate3d(-32px, 78vh, 0) rotate(185deg); }
        60%  { transform:translate3d(-32px, 78vh, 0) rotate(265deg); }
        77%  { transform:translate3d(-32px, 10vh, 0) rotate(275deg); }
        82%  { transform:translate3d(18vw, 42vh, 0) rotate(350deg) scale(1.08); }
        91%  { transform:translate3d(78vw, 54vh, 0) rotate(370deg) scale(.94); }
        100% { transform:translate3d(-32px, 10vh, 0) rotate(352deg); }
      }
      @media(prefers-reduced-motion:reduce) {
        #bspm-holiday-chase, #bspm-holiday-snow { display:none!important; }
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

    const layer = document.createElement("div");
    layer.id = "bspm-holiday-chase";
    layer.setAttribute("aria-hidden", "true");
    const video = document.createElement("video");
    video.src = VIDEO_SRC;
    video.muted = true;
    video.autoplay = false;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.setAttribute("aria-hidden", "true");
    layer.appendChild(video);
    document.body.appendChild(layer);

    const startPlayback = () => {
      if (document.hidden) return;
      layer.classList.add("is-playing");
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => layer.classList.remove("is-playing"));
      }
    };
    video.addEventListener("error", () => layer.classList.remove("is-playing"));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        video.pause();
        layer.classList.remove("is-playing");
      } else {
        startPlayback();
      }
    });
    startPlayback();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, {once:true});
  } else {
    mount();
  }
})();
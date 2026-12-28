/* Black Sheep Patriot Media — New Year 2027 cinematic rooster & hen video flyby.
   The hosted source clip is a temporary New Year delivery asset; replace with a repo-hosted copy after launch. */
(() => {
  "use strict";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = () => {
    // Remove the retired one-pass seasonal fly-through so only the current bouncing New Year video remains.
    document.querySelectorAll("#generated-seasonal-legacy-chase").forEach(node => node.remove());
    if (document.getElementById("bspm-newyear-flyby")) return;
    const style = document.createElement("style");
    style.id = "bspm-newyear-flyby-style";
    style.textContent = `
      #bspm-newyear-flyby{position:fixed;inset:0;z-index:9995;pointer-events:none;overflow:hidden;display:block}
      #bspm-newyear-flyby .ny-flyby-card{position:absolute;left:0;top:0;width:min(38vw,490px);min-width:300px;aspect-ratio:16/9;overflow:hidden;border:2px solid #f5d68e;border-radius:20px;background:#071329;box-shadow:0 18px 55px #000b,0 0 32px #f6c66b66;animation:${reduced ? "none" : "nyRoosterBounce 25s linear infinite alternate"};will-change:transform}
      #bspm-newyear-flyby video{display:block;width:100%;height:100%;object-fit:cover}
      #bspm-newyear-flyby .ny-video-title{position:absolute;left:0;right:0;top:5%;text-align:center;padding:4px 8px 8px;background:linear-gradient(#020817bb,transparent);pointer-events:none;text-shadow:0 2px 8px #000,0 0 16px #e8b95d}
      #bspm-newyear-flyby .ny-video-title strong{display:block;font:900 clamp(15px,2.1vw,27px)/1.1 Georgia,serif;letter-spacing:.09em;color:#ffe8ad}
      #bspm-newyear-flyby .ny-video-title span{display:block;margin-top:4px;font:800 clamp(8px,.85vw,11px)/1.2 Arial,sans-serif;letter-spacing:.16em;color:#fff2cf}
      #bspm-newyear-flyby .ny-flyby-card:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 22%,rgba(255,255,255,.15) 48%,transparent 65%);background-size:220% 100%;animation:nyFlybySheen 4s ease-in-out infinite}
      #bspm-newyear-flyby .ny-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;padding:12px 19px;border:1px solid #ffe5a5;border-radius:999px;background:linear-gradient(110deg,#8c1e2d,#183e68);color:#fff1c9;font:900 11px Arial,sans-serif;letter-spacing:1.2px;box-shadow:0 0 24px #f5d68e88;cursor:pointer;pointer-events:auto}#bspm-newyear-flyby .ny-play[hidden]{display:none}#bspm-newyear-flyby .ny-status{position:absolute;left:10px;bottom:8px;z-index:3;padding:5px 8px;border-radius:7px;background:#061326d9;color:#ffe8ad;font:800 9px Arial,sans-serif;letter-spacing:.7px;pointer-events:none}#bspm-newyear-flyby .ny-close{position:absolute;top:7px;right:7px;width:30px;height:30px;border:1px solid #ffe5a5;border-radius:50%;background:#071329dd;color:#fff;font-size:20px;line-height:1;cursor:pointer;pointer-events:auto;z-index:2}
      @keyframes nyRoosterBounce{
        0%{transform:translate(2vw,9vh) rotate(-2deg)}
        25%{transform:translate(calc(100vw - min(38vw,490px) - 2vw),17vh) rotate(2deg)}
        50%{transform:translate(calc(100vw - min(38vw,490px) - 2vw),calc(100vh - min(21.4vw,276px) - 4vh)) rotate(-1deg)}
        75%{transform:translate(2vw,calc(100vh - min(21.4vw,276px) - 4vh)) rotate(2deg)}
        100%{transform:translate(2vw,9vh) rotate(-2deg)}
      }
      @keyframes nyFlybySheen{0%,45%{background-position:140% 0}85%,100%{background-position:-140% 0}}
      @media(max-width:700px){
        #bspm-newyear-flyby .ny-flyby-card{width:74vw;min-width:0}
        @keyframes nyRoosterBounce{
          0%{transform:translate(3vw,10vh) rotate(-2deg)}
          25%{transform:translate(23vw,10vh) rotate(2deg)}
          50%{transform:translate(23vw,calc(100vh - 74vw*.5625 - 13vh)) rotate(-1deg)}
          75%{transform:translate(3vw,calc(100vh - 74vw*.5625 - 13vh)) rotate(2deg)}
          100%{transform:translate(3vw,10vh) rotate(-2deg)}
        }
      }
      @media(prefers-reduced-motion:reduce){#bspm-newyear-flyby{display:none!important}}
    `;
    document.head.appendChild(style);
    document.querySelectorAll("#generated-seasonal-legacy-chase").forEach(node => node.remove());
    const layer=document.createElement("div");
    layer.id="bspm-newyear-flyby";
    const card=document.createElement("div");card.className="ny-flyby-card";
    const video=document.createElement("video");
    video.src="https://pikaso.cdnpk.net/private/production/6501493684/a390a37f-f187-48be-9e30-2634dd8dc791-0.mp4?token=exp=1798848000~hmac=cad71aedfea8ca7b23264f626643d5d3713286f49fa617bf253fe5c1fc5a3f50";
    video.poster="assets/new-year-2027-celebration.svg?v=6";video.autoplay=true;video.muted=true;video.loop=true;video.playsInline=true;video.controls=true;video.preload="metadata";
    video.setAttribute("aria-label","Black Sheep Patriot Media New Year 2027 rooster and hen boardwalk celebration");
    const title=document.createElement("div");title.className="ny-video-title";
    title.innerHTML="<strong>HAPPY NEW YEAR 2027</strong><span>FROM BLACK SHEEP PATRIOT MEDIA • STURDY WE UP</span>";
    const playButton=document.createElement("button");playButton.className="ny-play";playButton.type="button";playButton.textContent="▶ PLAY NEW YEAR FILM";
    const status=document.createElement("div");status.className="ny-status";status.textContent="NEW YEAR 2027 • READY";
    const close=document.createElement("button");close.className="ny-close";close.type="button";close.textContent="×";
    close.setAttribute("aria-label","Close floating New Year celebration video");
    close.addEventListener("click",()=>{layer.remove();});
    const play=()=>video.play().then(()=>{playButton.hidden=true;status.textContent="NOW PLAYING • HAPPY NEW YEAR 2027";}).catch(()=>{playButton.hidden=false;status.textContent="PRESS PLAY TO START THE CELEBRATION";});
    playButton.addEventListener("click",play);
    video.addEventListener("playing",()=>{playButton.hidden=true;status.textContent="NOW PLAYING • HAPPY NEW YEAR 2027";});
    video.addEventListener("pause",()=>{if(!video.ended){playButton.hidden=false;status.textContent="VIDEO PAUSED • PRESS PLAY";}});
    video.addEventListener("error",()=>{playButton.hidden=false;playButton.textContent="VIDEO UNAVAILABLE";status.textContent="TEMPORARY FILM LINK UNAVAILABLE • USE THE 2027 CELEBRATION ARTWORK";});
    card.append(video,title,playButton,status,close);layer.appendChild(card);document.body.appendChild(layer);
    play();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&video.paused)play();});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
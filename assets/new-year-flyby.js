/* Black Sheep Patriot Media — New Year 2027 animated rooster fly-by.
   Uses the site's original animated SVG artwork; no remote media host or paid API. */
(() => {
  "use strict";
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  const mount = () => {
    if (document.getElementById("bspm-newyear-flyby")) return;
    const style = document.createElement("style");
    style.id = "bspm-newyear-flyby-style";
    style.textContent = `
      #bspm-newyear-flyby{position:fixed;inset:0;z-index:9995;pointer-events:none;overflow:hidden;display:none}
      #bspm-newyear-flyby.is-flying{display:block}
      #bspm-newyear-flyby .ny-flyby-card{position:absolute;left:0;top:0;width:min(42vw,560px);min-width:310px;aspect-ratio:16/9;overflow:hidden;border:2px solid #f5d68e;border-radius:22px;background:#071329;box-shadow:0 18px 55px #000b,0 0 34px #f6c66b55;transform:translate(-70vw,75vh) rotate(-8deg);animation:nyRoosterFlight 13s cubic-bezier(.35,.05,.55,.95) both}
      #bspm-newyear-flyby img{display:block;width:100%;height:100%;object-fit:cover}
      #bspm-newyear-flyby .ny-flyby-caption{position:absolute;left:0;right:0;bottom:0;padding:15px 18px 14px;text-align:center;background:linear-gradient(transparent,rgba(3,8,20,.96) 28%);color:#fff}
      #bspm-newyear-flyby .ny-flyby-caption strong{display:block;font:900 clamp(18px,2.4vw,29px)/1.1 Arial,sans-serif;letter-spacing:.12em;color:#ffe7a8;text-shadow:0 2px 12px #000}
      #bspm-newyear-flyby .ny-flyby-caption span{display:block;margin-top:6px;font:800 9px/1.4 Arial,sans-serif;letter-spacing:.2em;color:#e4efff}
      #bspm-newyear-flyby .ny-flyby-card:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 22%,rgba(255,255,255,.16) 48%,transparent 65%);background-size:220% 100%;animation:nyFlybySheen 4s ease-in-out infinite}
      @keyframes nyFlybySheen{0%,45%{background-position:140% 0}85%,100%{background-position:-140% 0}}
      #bspm-newyear-flyby .ny-trail{position:absolute;inset:-35%;background:repeating-conic-gradient(from 0deg at 50% 50%,transparent 0 7deg,#ffe39a66 7.4deg 7.8deg,transparent 8.2deg 15deg);mask-image:radial-gradient(ellipse,black 0,transparent 64%);animation:nyTrailSpin 8s linear infinite;pointer-events:none}
      #bspm-newyear-flyby .ny-close{position:absolute;top:8px;right:8px;width:34px;height:34px;border:1px solid #ffe5a5;border-radius:50%;background:#071329dd;color:#fff;font-size:21px;line-height:1;cursor:pointer;pointer-events:auto}
      @keyframes nyRoosterFlight{
       0%{transform:translate(-70vw,75vh) rotate(-9deg) scale(.62);opacity:0}
       9%{opacity:1}
       26%{transform:translate(8vw,42vh) rotate(5deg) scale(.88)}
       49%{transform:translate(38vw,16vh) rotate(-4deg) scale(1)}
       72%{transform:translate(58vw,35vh) rotate(7deg) scale(.9)}
       91%{opacity:1}
       100%{transform:translate(120vw,-55vh) rotate(14deg) scale(.62);opacity:0}
      }
      @keyframes nyTrailSpin{to{transform:rotate(360deg)}}
      @media(max-width:700px){#bspm-newyear-flyby .ny-flyby-card{width:82vw;min-width:0;animation-name:nyRoosterFlightMobile}
       @keyframes nyRoosterFlightMobile{0%{transform:translate(-95vw,72vh) rotate(-8deg) scale(.55);opacity:0}10%{opacity:1}35%{transform:translate(8vw,32vh) rotate(4deg) scale(.85)}65%{transform:translate(12vw,16vh) rotate(-3deg) scale(.92)}90%{opacity:1}100%{transform:translate(110vw,-48vh) rotate(10deg) scale(.55);opacity:0}}}
      @media(prefers-reduced-motion:reduce){#bspm-newyear-flyby{display:none!important}}
    `;
    document.head.appendChild(style);
    const layer=document.createElement("div");
    layer.id="bspm-newyear-flyby";
    layer.setAttribute("aria-hidden","true");
    const card=document.createElement("div");card.className="ny-flyby-card";
    const img=document.createElement("img");img.src="assets/new-year-2027-celebration.svg?v=3";img.alt="";img.decoding="async";
    const trail=document.createElement("div");trail.className="ny-trail";
    const caption=document.createElement("div");caption.className="ny-flyby-caption";caption.innerHTML="<strong>HAPPY NEW YEAR 2027</strong><span>PEACE • LOVE • WEALTH • BALANCE</span>";
    const close=document.createElement("button");close.className="ny-close";close.type="button";close.textContent="×";close.setAttribute("aria-label","Dismiss New Year celebration animation");
    close.addEventListener("click",()=>{layer.classList.remove("is-flying");clearInterval(timer);});
    card.append(img,trail,caption,close);layer.appendChild(card);document.body.appendChild(layer);
    let timer;
    const fly=()=>{if(document.hidden)return;layer.classList.remove("is-flying");void card.offsetWidth;layer.classList.add("is-flying");window.setTimeout(()=>layer.classList.remove("is-flying"),13100);};
    window.addEventListener("bspm:newyear-flyby",fly);
    window.setTimeout(()=>{fly();timer=window.setInterval(fly,52000);},3200);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)layer.classList.remove("is-flying");});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
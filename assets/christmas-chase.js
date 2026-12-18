/* Black Sheep Patriot Media — local-only Christmas Chase overlay.
   All animation artwork is served from this repository. No paid API, remote video,
   temporary token, or third-party media host is required. */
(() => {
  "use strict";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const mount = () => {
    if (document.getElementById("bspm-holiday-chase")) return;
    const style = document.createElement("style");
    style.id = "bspm-holiday-chase-style";
    style.textContent = `
      #bspm-holiday-chase {
        position:fixed!important; inset:0!important; width:100vw!important; height:100vh!important;
        z-index:9996!important; pointer-events:none!important; overflow:hidden!important;
      }
      #bspm-holiday-chase img {
        display:block!important; position:absolute!important; inset:0!important;
        width:100%!important; height:100%!important; max-width:none!important;
        object-fit:fill!important; border:0!important; border-radius:0!important;
        box-shadow:none!important;
      }
      @media(prefers-reduced-motion:reduce) {
        #bspm-holiday-chase { display:none!important; }
      }`;
    document.head.appendChild(style);
    const layer = document.createElement("div");
    layer.id = "bspm-holiday-chase";
    layer.setAttribute("aria-hidden", "true");
    const image = document.createElement("img");
    image.src = "assets/christmas-chase-animation.svg?v=2";
    image.alt = "";
    image.decoding = "async";
    image.loading = "eager";
    layer.appendChild(image);
    document.body.appendChild(layer);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once:true });
  } else {
    mount();
  }
})();
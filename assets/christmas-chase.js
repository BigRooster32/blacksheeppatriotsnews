/* Black Sheep Patriot Media — Christmas chase overlay.
   Decorative only: no click interception, no external requests, reduced-motion safe. */
(() => {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const mount = () => {
    if (document.getElementById("bspm-christmas-chase")) return;
    const frame = document.createElement("div");
    frame.id = "bspm-christmas-chase";
    frame.setAttribute("aria-hidden", "true");
    Object.assign(frame.style, {
      position: "fixed", inset: "0", width: "100vw", height: "100vh",
      zIndex: "9996", pointerEvents: "none", overflow: "hidden",
      contain: "layout paint style"
    });
    const art = document.createElement("img");
    art.src = "assets/christmas-chase-animation.svg";
    art.alt = "";
    art.draggable = false;
    Object.assign(art.style, {
      display: "block", position: "absolute", inset: "0", width: "100%",
      height: "100%", maxWidth: "none", objectFit: "fill", margin: "0",
      padding: "0", border: "0", borderRadius: "0", boxShadow: "none"
    });
    frame.appendChild(art);
    document.body.appendChild(frame);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
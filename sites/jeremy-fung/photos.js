/* archive photo layer — graceful degradation + parallax */
(function () {
  "use strict";

  var REDUCE = false;
  try { REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* --- skyline plate --- */
  var img = document.getElementById("stripImg");
  if (img) {
    function hide() { img.classList.add("is-hidden"); }
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();

    if (!REDUCE) {
      var ticking = false;
      function move() {
        ticking = false;
        var r = img.getBoundingClientRect();
        if (r.bottom < -160 || r.top > window.innerHeight + 160) return;
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / Math.max(1, window.innerHeight);
        p = Math.max(-1.2, Math.min(1.2, p));
        img.style.transform = "translate3d(0," + (p * -12).toFixed(2) + "px,0) scale(1.07)";
      }
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(move);
      }, { passive: true });
      window.addEventListener("resize", move);
      move();
    }
  }

  /* --- ID portrait --- */
  var av = document.getElementById("idAvatar");
  var card = document.getElementById("idCard");
  if (av) {
    function ok() {
      av.classList.add("loaded");
      if (card) card.classList.add("has-photo");
    }
    if (av.complete && av.naturalWidth > 0) ok();
    av.addEventListener("load", ok);
    av.addEventListener("error", function () {
      if (card) card.classList.remove("has-photo");
      av.remove();
    });
  }
})();

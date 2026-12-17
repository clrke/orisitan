/* Is it a… Or…: small progressive enhancements only. */
(function () {
  "use strict";
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  var v = document.querySelector("video[data-demo]");
  if (v && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.removeAttribute("autoplay");
    v.pause();
  }
})();

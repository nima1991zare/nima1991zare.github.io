/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* The selected identity is the dark particle site. Keep the attribute and
   theme-color in sync; no light-mode switch is exposed to visitors. */
(function () {
  "use strict";

  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');

  root.setAttribute("data-theme", "dark");
  root.style.colorScheme = "dark";
  if (meta) meta.setAttribute("content", "#050810");

  window.NIMA_THEME = {
    get: function () { return "dark"; },
    set: function () { /* dark is the only production theme */ },
    sync: function () { /* kept for callers */ }
  };
})();

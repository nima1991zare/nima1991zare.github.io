/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Map page scroll to the particle formation phase — the original live-site
   feel: one formation per screen of scroll, advancing linearly across the
   whole document (0 → 8) with no stalls between sections.
   Single-screen pages pin a phase with data-particle-phase on <body>. */
(function () {
  "use strict";

  var canvas = document.getElementById("morph-canvas");
  if (!canvas) return;

  var body = document.body;
  var fixedAttr = body.getAttribute("data-particle-phase");
  var fixedPhase = (fixedAttr === null || fixedAttr === "") ? null : parseFloat(fixedAttr);
  if (fixedPhase !== null && isNaN(fixedPhase)) fixedPhase = null;

  var LAST_PHASE = 8;             // 0 nebula · 1 helix · 2 grid · 3 network
                                  // 4 invader · 5 globe · 6 orbits · 7 lattice · 8 vortex
  var ticking = false;
  var lastPhase = -1;

  function setPhase(p) {
    if (!window.MORPH || isNaN(p)) return;
    p = Math.max(0, Math.min(LAST_PHASE, p));
    if (Math.abs(p - lastPhase) < 0.001) return;
    lastPhase = p;
    window.MORPH.setPhase(p);
  }

  function update() {
    if (!window.MORPH) return;
    if (fixedPhase !== null) { setPhase(fixedPhase); return; }
    var max = document.documentElement.scrollHeight - window.innerHeight;
    setPhase(max > 0 ? (window.scrollY / max) * LAST_PHASE : 0);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  function refresh() {
    lastPhase = -1;
    update();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", refresh, { passive: true });
  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("load", refresh);
})();

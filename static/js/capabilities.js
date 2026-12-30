/* Built by Nima Zare - https://nimabuild.podu.dev/ */
(function () {
  "use strict";

  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;

  document.querySelectorAll("[data-en][data-fa]").forEach(function (node) {
    node.textContent = en ? node.getAttribute("data-en") : node.getAttribute("data-fa");
  });

  var year = document.getElementById("cap-year");
  if (year) year.textContent = new Date().getFullYear();

  var topbar = document.getElementById("cap-topbar");
  function onScroll() {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

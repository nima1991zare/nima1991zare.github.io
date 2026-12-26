/* Built by Nima Zare - https://nimabuild.podu.dev/ */
(function () {
  "use strict";

  var root = document.documentElement;
  var lang = (root.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  var isFa = lang === "fa";

  function $(id) { return document.getElementById(id); }

  document.querySelectorAll("[data-fa]").forEach(function (node) {
    if (isFa) node.textContent = node.getAttribute("data-fa");
  });
  document.querySelectorAll("option[data-fa]").forEach(function (node) {
    if (isFa) node.textContent = node.getAttribute("data-fa");
  });
  document.querySelectorAll("[data-fa-aria]").forEach(function (node) {
    if (isFa) node.setAttribute("aria-label", node.getAttribute("data-fa-aria"));
  });
  document.querySelectorAll("[data-legal-route]").forEach(function (node) {
    node.href = (isFa ? "" : "/en") + node.getAttribute("data-legal-route");
  });
  document.querySelectorAll("[data-home-link]").forEach(function (a) {
    a.href = (isFa ? "/" : "/en") + "#work";
  });
  document.querySelectorAll("[data-home-root]").forEach(function (a) {
    a.href = isFa ? "/" : "/en";
  });
  var langLink = $("start-lang");
  if (langLink) {
    langLink.href = isFa ? "/en/start" : "/start";
  }
  var resumeEn = $("start-resume-en");
  var resumeFa = $("start-resume-fa");
  if (resumeEn) resumeEn.href = "/static/docs/Nima-Zare-Resume-EN-2026.pdf";
  if (resumeFa) resumeFa.href = "/static/docs/Nima-Zare-Resume-FA-2026.pdf";

  var topbar = $("start-topbar");
  function onScroll() { if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  var year = $("start-year");
  if (year) year.textContent = new Date().getFullYear();
})();

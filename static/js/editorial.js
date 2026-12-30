/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Editorial pages: language switching, route-aware navigation and work filters. */
(function () {
  "use strict";

  var html = document.documentElement;
  var lang = (html.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  var prefix = lang === "en" ? "/en" : "";
  var ROUTES = {
    home: "/",
    work: "/work",
    about: "/about",
    services: "/capabilities",
    research: "/essays/marl-fl-serverless-iot",
    essays: "/essays",
    process: "/process",
    contact: "/#order",
    start: "/start",
    privacy: "/privacy",
    terms: "/terms",
    refunds: "/refund-policy",
    cookies: "/cookie-policy",
    deletion: "/data-deletion",
    licenses: "/licenses"
  };

  function route(name) {
    var value = ROUTES[name] || "/";
    if (!prefix) return value;
    if (value === "/") return "/en";
    if (value.indexOf("/#") === 0) return "/en#" + value.slice(2);
    return "/en" + value;
  }

  function swapText() {
    document.querySelectorAll("[data-en][data-fa]").forEach(function (node) {
      if (node.tagName === "IMG" || node.tagName === "INPUT" || node.tagName === "TEXTAREA") return;
      var value = node.getAttribute("data-" + lang);
      if (value) node.textContent = value;
    });
  }

  function setLinks() {
    document.querySelectorAll("[data-route]").forEach(function (a) {
      a.setAttribute("href", route(a.getAttribute("data-route")));
    });
    document.querySelectorAll("[data-resume-link]").forEach(function (a) {
      a.setAttribute("href", lang === "en"
        ? "/static/docs/Nima-Zare-Resume-EN-2026.pdf"
        : "/static/docs/Nima-Zare-Resume-FA-2026.pdf");
    });
    var langSwitch = document.querySelector(".cap-lang");
    if (langSwitch) {
      var path = location.pathname.replace(/\/+$/, "") || "/";
      var target;
      if (path === "/en") target = "/";
      else if (path.indexOf("/en/") === 0) target = path.slice(3) || "/";
      else target = path === "/" ? "/en" : "/en" + path;
      langSwitch.setAttribute("href", target);
      langSwitch.setAttribute("hreflang", lang === "en" ? "fa" : "en");
      langSwitch.textContent = "EN / فا";
    }
  }

  function initFilters() {
    var toolbar = document.getElementById("work-filters");
    var grid = document.getElementById("work-grid");
    if (!toolbar || !grid) return;
    var buttons = Array.prototype.slice.call(toolbar.querySelectorAll("button[data-category]"));
    function activate(button) {
      var key = button.getAttribute("data-category");
      buttons.forEach(function (b) {
        var on = b === button;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      grid.querySelectorAll(".ed-card").forEach(function (card) {
        card.hidden = key !== "all" && card.getAttribute("data-category") !== key;
      });
    }
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activate(button);
      });
    });
    // Deep link a category from the homepage stats (e.g. /work?category=apps).
    var requested = "";
    try {
      requested = new URLSearchParams(window.location.search).get("category") || "";
    } catch (e) { requested = ""; }
    if (requested) {
      var initial = buttons.filter(function (b) {
        return b.getAttribute("data-category") === requested;
      })[0];
      if (initial) activate(initial);
    }
  }

  function updateYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll(".ed-year").forEach(function (node) { node.textContent = year; });
  }

  function initTopbar() {
    var topbar = document.getElementById("cap-topbar");
    if (!topbar) return;
    function onScroll() { topbar.classList.toggle("scrolled", window.scrollY > 10); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  swapText();
  setLinks();
  updateYear();
  initTopbar();
  initFilters();

  // Keep the plain server-rendered links in sync if the language changes
  // without a page load (for example through bfcache).
  window.addEventListener("pageshow", function () {
    setLinks();
  });
})();

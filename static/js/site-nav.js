/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Shared header behaviour: route-aware links, active state, language switch
   and an accessible mobile drawer for every `cap-topbar` page. The homepage
   keeps its own full-screen menu handled by app.js. */
(function () {
  "use strict";

  var html = document.documentElement;
  var header = document.querySelector(".cap-topbar");
  if (!header) return;

  var lang = (html.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  var prefix = lang === "en" ? "/en" : "";
  var path = (location.pathname || "/").replace(/\/+$/, "") || "/";
  var barePath = path.indexOf("/en/") === 0 ? path.slice(3) : (path === "/en" ? "/" : path);

  var ROUTES = {
    home: "/",
    work: "/work",
    about: "/about",
    services: "/capabilities",
    capabilities: "/capabilities",
    process: "/process",
    essays: "/essays",
    research: "/essays/marl-fl-serverless-iot",
    contact: "/#order",
    start: "/start"
  };

  function route(name) {
    var value = ROUTES[name] || "/";
    if (!prefix) return value;
    if (value === "/") return "/en";
    if (value.indexOf("/#") === 0) return "/en#" + value.slice(2);
    return "/en" + value;
  }

  function applyHeaderLanguage() {
    header.querySelectorAll("[data-en][data-fa]").forEach(function (node) {
      if (node.tagName === "IMG" || node.tagName === "INPUT" || node.tagName === "TEXTAREA") return;
      var value = node.getAttribute("data-" + lang);
      if (value) node.textContent = value;
    });
  }

  function applyLinks() {
    header.querySelectorAll("[data-route]").forEach(function (a) {
      a.setAttribute("href", route(a.getAttribute("data-route")));
    });
    header.querySelectorAll("[data-resume-link]").forEach(function (a) {
      a.setAttribute("href", lang === "en"
        ? "/static/docs/Nima-Zare-Resume-EN-2026.pdf"
        : "/static/docs/Nima-Zare-Resume-FA-2026.pdf");
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
    var langSwitch = header.querySelector(".cap-lang");
    if (langSwitch) {
      var target;
      if (path === "/en") target = "/";
      else if (path.indexOf("/en/") === 0) target = path.slice(3) || "/";
      else target = path === "/" ? "/en" : "/en" + path;
      langSwitch.setAttribute("href", target);
      langSwitch.setAttribute("hreflang", lang === "en" ? "fa" : "en");
      langSwitch.textContent = "EN / فا";
    }
    var active = barePath === "/" ? "home"
      : barePath.indexOf("/p/") === 0 ? "work"
      : barePath === "/essays" || barePath.indexOf("/essays/") === 0 ? "essays"
      : barePath.replace(/^\//, "");
    header.querySelectorAll(".cap-nav a[data-route]").forEach(function (a) {
      var key = a.getAttribute("data-route");
      var isActive = key === active ||
        (key === "services" && active === "capabilities") ||
        (key === "contact" && active === "contact");
      a.classList.toggle("on", isActive);
      if (isActive) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  var actions = header.querySelector(".cap-actions");
  var nav = header.querySelector(".cap-nav");
  if (actions && nav) {
    // Mobile CTA at the bottom of the drawer.
    if (!nav.querySelector(".mnav-cta")) {
      var cta = document.createElement("a");
      cta.className = "mnav-cta";
      cta.setAttribute("data-route", "start");
      cta.setAttribute("href", route("start"));
      cta.innerHTML = "<span>" + (lang === "en" ? "Start a project" : "شروع پروژه") + "</span>";
      nav.appendChild(cta);
    }
    // Hamburger toggle (hidden on desktop via CSS).
    var toggle = actions.querySelector(".mnav-toggle");
    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "mnav-toggle";
      toggle.setAttribute("aria-label", lang === "en" ? "Open menu" : "باز کردن منو");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "site-mobile-nav");
      toggle.innerHTML = "<span></span><span></span>";
      actions.appendChild(toggle);
    }
    nav.id = nav.id || "site-mobile-nav";

    function setOpen(open, returnFocus) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open
        ? (lang === "en" ? "Close menu" : "بستن منو")
        : (lang === "en" ? "Open menu" : "باز کردن منو"));
      document.body.classList.toggle("mnav-open", open);
      if (open) {
        var first = nav.querySelector("a");
        if (first) setTimeout(function () { first.focus(); }, 150);
      } else if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setOpen(false, true);
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && header.classList.contains("nav-open")) setOpen(false);
    });
  }

  applyHeaderLanguage();
  applyLinks();

  // Match the scroll state used by the editorial/capabilities pages.
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

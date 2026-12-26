/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Privacy choices banner.
   - No cookies and no third-party scripts.
   - "Necessary only" is always as easy as "Allow analytics".
   - Only after "Allow analytics" may app.js post a visit count.
   - The choice is stored in localStorage under nima_consent. */
(function () {
  "use strict";

  var KEY = "nima_consent";
  var root = document.documentElement;
  var banner = null;
  var lastTrigger = null;

  function currentLang() {
    return (root.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  }

  function dict() {
    return (window.I18N && window.I18N[currentLang()]) ||
      (window.I18N && window.I18N.en) || {};
  }

  function t(key, fallback) {
    var value = dict()[key];
    return value == null ? (fallback || key) : value;
  }

  function prefix() {
    return currentLang() === "en" ? "/en" : "";
  }

  function stored() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "analytics" || value === "necessary" ? value : "";
    } catch (e) {
      return "";
    }
  }

  function store(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* storage disabled */ }
  }

  function emit(value) {
    var detail = { analytics: value === "analytics", choice: value };
    try {
      window.dispatchEvent(new CustomEvent("nima:consent", { detail: detail }));
    } catch (e) {
      try {
        var event = document.createEvent("CustomEvent");
        event.initCustomEvent("nima:consent", false, false, detail);
        window.dispatchEvent(event);
      } catch (e2) { /* old browser */ }
    }
  }

  function build() {
    if (banner) return banner;
    banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.id = "nima-cookie-banner";
    banner.hidden = true;
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-labelledby", "nima-cookie-title");

    var card = document.createElement("div");
    card.className = "cookie-card";

    var copy = document.createElement("div");
    copy.className = "cookie-copy";

    var title = document.createElement("p");
    title.className = "cookie-title";
    title.id = "nima-cookie-title";

    var text = document.createElement("p");
    text.className = "cookie-text";

    var links = document.createElement("div");
    links.className = "cookie-links";

    var cookieLink = document.createElement("a");
    cookieLink.className = "cookie-link-cookie";

    var privacyLink = document.createElement("a");
    privacyLink.className = "cookie-link-privacy";

    links.appendChild(cookieLink);
    links.appendChild(privacyLink);
    copy.appendChild(title);
    copy.appendChild(text);
    copy.appendChild(links);

    var actions = document.createElement("div");
    actions.className = "cookie-actions";

    var accept = document.createElement("button");
    accept.type = "button";
    accept.className = "cookie-btn primary";
    accept.id = "nima-consent-accept";
    accept.addEventListener("click", function () { setChoice("analytics"); });

    var necessary = document.createElement("button");
    necessary.type = "button";
    necessary.className = "cookie-btn";
    necessary.id = "nima-consent-necessary";
    necessary.addEventListener("click", function () { setChoice("necessary"); });

    actions.appendChild(accept);
    actions.appendChild(necessary);
    card.appendChild(copy);
    card.appendChild(actions);
    banner.appendChild(card);
    document.body.appendChild(banner);
    refresh();
    return banner;
  }

  function refresh() {
    if (!banner) return;
    var lang = currentLang();
    banner.setAttribute("aria-label", t("consent.region", "Cookie and privacy choices"));
    banner.querySelector(".cookie-title").textContent = t("consent.title", "Your privacy choices");
    banner.querySelector(".cookie-text").textContent = t("consent.body", "");
    var cookieLink = banner.querySelector(".cookie-link-cookie");
    cookieLink.textContent = t("consent.cookieLink", "Cookie Policy");
    cookieLink.href = prefix() + "/cookie-policy";
    var privacyLink = banner.querySelector(".cookie-link-privacy");
    privacyLink.textContent = t("consent.privacyLink", "Privacy Policy");
    privacyLink.href = prefix() + "/privacy";
    banner.querySelector("#nima-consent-accept").textContent = t("consent.accept", "Allow analytics");
    banner.querySelector("#nima-consent-necessary").textContent = t("consent.necessary", "Necessary only");
    banner.setAttribute("lang", lang);
  }

  function show(trigger) {
    if (!document.body) return;
    build();
    refresh();
    banner.hidden = false;
    if (trigger) {
      lastTrigger = trigger;
      var first = banner.querySelector("#nima-consent-accept");
      if (first) first.focus();
    }
  }

  function hide() {
    if (banner) banner.hidden = true;
    if (lastTrigger && lastTrigger.focus) {
      try { lastTrigger.focus(); } catch (e) { /* ignore */ }
    }
    lastTrigger = null;
  }

  function setChoice(value) {
    var previous = stored();
    store(value);
    if (value !== "analytics") {
      try { sessionStorage.removeItem("nima_visit_ts"); } catch (e) { /* ignore */ }
    }
    hide();
    if (previous !== value || value === "analytics") emit(value);
  }

  function init() {
    if (!stored()) show(null);
    document.addEventListener("click", function (event) {
      var target = event.target;
      var trigger = target && target.closest ? target.closest("[data-consent-open]") : null;
      if (!trigger) return;
      event.preventDefault();
      show(trigger);
    });
    if (window.MutationObserver) {
      new MutationObserver(function () { refresh(); }).observe(root, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }
    window.addEventListener("storage", function (event) {
      if (event.key === KEY) emit(stored());
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.NimaConsent = {
    key: KEY,
    get: stored,
    hasAnalytics: function () { return stored() === "analytics"; },
    open: function () { show(document.activeElement); },
    choose: setChoice
  };
})();

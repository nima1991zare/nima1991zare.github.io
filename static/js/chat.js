/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Bottom-right bilingual support chat.
   Uses /api/chat when the FastAPI backend is reachable (PythonAnywhere) and
   falls back to the same-origin /static/chat-data.json snapshot on GitHub
   Pages, so visitors in Iran still get a working assistant. */
(function () {
  "use strict";
  if (window.__nimaChatLoaded) return;
  window.__nimaChatLoaded = true;

  var API_BASE = "";
  var meta = document.querySelector('meta[name="nima-api-base"]');
  if (meta) API_BASE = (meta.getAttribute("content") || "").replace(/\/+$/, "");
  var DEFAULT_BASE = "https://nimabuild.podu.dev";
  var STATIC_SITE = !!document.querySelector('meta[name="nima-mode"][content="static"]');
  // PythonAnywhere answers 451 for Iranian IPs. On the static Podu export,
  // skip the dead direct host and answer instantly from chat-data.json; once
  // an Iran-friendly relay (Cloudflare Worker) is configured, use the server.
  function apiUsable() {
    if (!API_BASE) return true;
    if (STATIC_SITE && /pythonanywhere\.com/i.test(API_BASE)) return false;
    return true;
  }
  var LANG_KEY = "nima_chat_lang";

  var STR = {
    en: {
      support: "Support",
      title: "Nima Assistant",
      subtitle: "Online \u00b7 usually replies instantly",
      open: "Open support chat",
      close: "Close chat",
      placeholder: "Ask about projects, products or prices\u2026",
      send: "Send",
      language: "Switch chat language",
      greeting: "Hi! I'm Nima's assistant. Ask about projects, products, prices, demos and GitHub links \u2014 or how to order.",
      welcomeLink: "Website",
      quickProjects: "Projects",
      quickServices: "Services",
      quickPrices: "Prices",
      quickOrder: "Start a project",
      quickContact: "Contact",
      error: "Could not send \u2014 please try again or use the project form.",
      typing: "Typing\u2026"
    },
    fa: {
      support: "\u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc",
      title: "\u062f\u0633\u062a\u06cc\u0627\u0631 \u0646\u06cc\u0645\u0627",
      subtitle: "\u0622\u0646\u0644\u0627\u06cc\u0646 \u00b7 \u0645\u0639\u0645\u0648\u0644\u0627\u064b \u0641\u0648\u0631\u06cc \u067e\u0627\u0633\u062e \u0645\u06cc\u200c\u062f\u0647\u062f",
      open: "\u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u06af\u0641\u062a\u06af\u0648\u06cc \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc",
      close: "\u0628\u0633\u062a\u0646 \u06af\u0641\u062a\u06af\u0648",
      placeholder: "\u062f\u0631\u0628\u0627\u0631\u0647 \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u060c \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u06cc\u0627 \u0642\u06cc\u0645\u062a\u200c\u0647\u0627 \u0628\u067e\u0631\u0633\u06cc\u062f\u2026",
      send: "\u0627\u0631\u0633\u0627\u0644",
      language: "\u062a\u063a\u06cc\u06cc\u0631 \u0632\u0628\u0627\u0646 \u06af\u0641\u062a\u06af\u0648",
      greeting: "\u0633\u0644\u0627\u0645! \u0645\u0646 \u062f\u0633\u062a\u06cc\u0627\u0631 \u0633\u0627\u06cc\u062a \u0646\u06cc\u0645\u0627 \u0647\u0633\u062a\u0645. \u062f\u0631\u0628\u0627\u0631\u0647 \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u060c \u0645\u062d\u0635\u0648\u0644\u0627\u062a\u060c \u0642\u06cc\u0645\u062a\u200c\u0647\u0627\u060c \u062f\u0645\u0648\u0647\u0627 \u0648 \u0644\u06cc\u0646\u06a9 \u06af\u06cc\u062a\u200c\u0647\u0627\u0628 \u0628\u067e\u0631\u0633\u06cc\u062f \u2014 \u06cc\u0627 \u0628\u0631\u0627\u06cc \u062b\u0628\u062a \u0633\u0641\u0627\u0631\u0634 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc\u06cc \u0628\u06af\u06cc\u0631\u06cc\u062f.",
      welcomeLink: "\u0648\u0628\u200c\u0633\u0627\u06cc\u062a",
      quickProjects: "\u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627",
      quickServices: "\u062e\u062f\u0645\u0627\u062a",
      quickPrices: "\u0642\u06cc\u0645\u062a\u200c\u0647\u0627",
      quickOrder: "\u0634\u0631\u0648\u0639 \u067e\u0631\u0648\u0698\u0647",
      quickContact: "\u062a\u0645\u0627\u0633",
      error: "\u0627\u0631\u0633\u0627\u0644 \u0646\u0634\u062f \u2014 \u062f\u0648\u0628\u0627\u0631\u0647 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0627\u0632 \u0641\u0631\u0645 \u067e\u0631\u0648\u0698\u0647 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646\u06cc\u062f.",
      typing: "\u062f\u0631 \u062d\u0627\u0644 \u0646\u0648\u0634\u062a\u0646\u2026"
    }
  };

  var I18N_KEY = {
    support: "chat.support", title: "chat.title", subtitle: "chat.subtitle",
    open: "chat.open", close: "chat.close", placeholder: "chat.placeholder",
    send: "chat.send", language: "chat.language", greeting: "chat.greeting",
    welcomeLink: "chat.welcomeLink", quickProjects: "chat.quick.projects",
    quickServices: "chat.quick.services",
    quickPrices: "chat.quick.prices", quickOrder: "chat.quick.order",
    quickContact: "chat.quick.contact", error: "chat.error", typing: "chat.typing"
  };

  var pageLang = (document.documentElement.lang || "").toLowerCase();
  var lang = pageLang.indexOf("en") === 0 ? "en" : "fa";
  var manualLang = false;
  var busy = false;
  var userMessages = 0;
  var opened = false;
  var chatDataPromise = null;
  var chatData = null;

  function t(key) {
    var i18nKey = I18N_KEY[key];
    if (window.I18N && window.I18N[lang] && i18nKey && window.I18N[lang][i18nKey]) {
      return window.I18N[lang][i18nKey];
    }
    return (STR[lang] && STR[lang][key]) || STR.en[key] || key;
  }

  function el(tag, cls, attrs) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  var SVG_HEADSET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13v-1a8 8 0 0116 0v1"/><path d="M4 13h2.5v5H5a1 1 0 01-1-1v-4zm16 0h-2.5v5H19a1 1 0 001-1v-4z"/><path d="M17.5 18c0 1.4-1.6 2.5-3.5 2.5"/></svg>';
  var SVG_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>';

  var root, panel, launch, launchLabel, body, quick, form, input, sendBtn, langBtn, titleEl, subEl;

  function baseUrl() {
    if (chatData && chatData.base) return String(chatData.base).replace(/\/+$/, "");
    return DEFAULT_BASE;
  }

  function pathUrl(base, p) {
    base = base || baseUrl();
    return base + (lang === "en" ? "/en" : "") + p;
  }

  function build() {
    root = el("div", "nima-chat");
    root.id = "nima-chat";
    root.dir = lang === "fa" ? "rtl" : "ltr";

    panel = el("div", "nc-panel", {
      id: "nc-panel", role: "dialog", "aria-modal": "false",
      "aria-labelledby": "nc-title", hidden: ""
    });
    var head = el("div", "nc-head");
    var avatar = el("div", "nc-avatar");
    avatar.innerHTML = SVG_HEADSET;
    var info = el("div", "nc-head-info");
    titleEl = el("div", "nc-title");
    titleEl.id = "nc-title";
    subEl = el("div", "nc-sub");
    info.appendChild(titleEl);
    info.appendChild(subEl);
    langBtn = el("button", "nc-icon-btn nc-lang", { type: "button", id: "nc-lang" });
    var closeBtn = el("button", "nc-icon-btn nc-close", { type: "button", "aria-label": "Close" });
    closeBtn.textContent = "\u00d7";
    head.appendChild(avatar);
    head.appendChild(info);
    head.appendChild(langBtn);
    head.appendChild(closeBtn);

    body = el("div", "nc-body", {
      id: "nc-body", role: "log", "aria-live": "polite", "aria-relevant": "additions text"
    });
    quick = el("div", "nc-quick", { role: "group" });
    form = el("form", "nc-form");
    input = el("textarea", "nc-input", {
      id: "nc-input", rows: "1", maxlength: "1200", autocomplete: "off",
      autocapitalize: "sentences", enterkeyhint: "send", "aria-label": "Message"
    });
    sendBtn = el("button", "nc-send", { type: "submit", "aria-label": "Send" });
    sendBtn.innerHTML = SVG_SEND;
    form.appendChild(input);
    form.appendChild(sendBtn);

    panel.appendChild(head);
    panel.appendChild(body);
    panel.appendChild(quick);
    panel.appendChild(form);

    launch = el("button", "nc-launch", {
      type: "button", id: "nc-launch", "aria-expanded": "false", "aria-controls": "nc-panel"
    });
    var icon = el("span", "nc-launch-icon");
    icon.innerHTML = SVG_HEADSET + '<span class="nc-online-dot" aria-hidden="true"></span>';
    launchLabel = el("span", "nc-launch-label");
    launch.appendChild(icon);
    launch.appendChild(launchLabel);

    root.appendChild(panel);
    root.appendChild(launch);
    document.body.appendChild(root);

    launch.addEventListener("click", toggle);
    closeBtn.addEventListener("click", close);
    langBtn.addEventListener("click", function () {
      manualLang = true;
      setLang(lang === "fa" ? "en" : "fa");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sendMessage(input.value);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });
    input.addEventListener("input", autoGrow);
    input.addEventListener("focus", scheduleViewportSync);
    input.addEventListener("blur", function () {
      setTimeout(syncMobileViewport, 260);
    });
    window.addEventListener("resize", scheduleViewportSync);
    window.addEventListener("orientationchange", scheduleViewportSync);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncMobileViewport);
      window.visualViewport.addEventListener("scroll", syncMobileViewport);
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && opened) close();
    });
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (manualLang) return;
        var pl = (document.documentElement.lang || "").toLowerCase();
        var next = pl.indexOf("en") === 0 ? "en" : "fa";
        if (next !== lang) setLang(next);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    applyLabels();
  }

  function applyLabels() {
    if (!root) return;
    root.dir = lang === "fa" ? "rtl" : "ltr";
    launchLabel.textContent = t("support");
    launch.setAttribute("aria-label", t("open"));
    titleEl.textContent = t("title");
    subEl.textContent = t("subtitle");
    langBtn.textContent = lang === "fa" ? "EN" : "\u0641\u0627";
    langBtn.setAttribute("aria-label", t("language"));
    langBtn.title = t("language");
    input.placeholder = t("placeholder");
    input.setAttribute("aria-label", t("placeholder"));
    sendBtn.setAttribute("aria-label", t("send"));
    var closeBtn = panel.querySelector(".nc-close");
    if (closeBtn) closeBtn.setAttribute("aria-label", t("close"));
    renderQuick();
  }

  function setLang(next) {
    if (next !== "fa" && next !== "en") return;
    lang = next;
    applyLabels();
    if (opened && userMessages === 0) {
      body.innerHTML = "";
      showGreeting();
    }
  }

  function autoGrow() {
    input.style.height = "auto";
    input.style.height = Math.min(108, Math.max(42, input.scrollHeight)) + "px";
  }

  function scrollBottom() { body.scrollTop = body.scrollHeight; }

  function linkify(node, text) {
    var parts = String(text || "").split(/(https?:\/\/[^\s<]+)/g);
    parts.forEach(function (part) {
      if (!part) return;
      if (/^https?:\/\//.test(part)) {
        var a = el("a", "", { href: part, target: "_blank", rel: "noopener noreferrer" });
        a.textContent = part;
        node.appendChild(a);
      } else {
        node.appendChild(document.createTextNode(part));
      }
    });
  }

  function addMessage(role, text, links) {
    var msg = el("div", "nc-msg " + role);
    linkify(msg, text);
    if (links && links.length) {
      var wrap = el("div", "nc-links");
      links.slice(0, 6).forEach(function (link) {
        if (!link || !/^https?:\/\//.test(link.url || "")) return;
        var a = el("a", "nc-link", { href: link.url, target: "_blank", rel: "noopener noreferrer" });
        a.textContent = link.label || link.url;
        wrap.appendChild(a);
      });
      if (wrap.children.length) msg.appendChild(wrap);
    }
    body.appendChild(msg);
    scrollBottom();
    return msg;
  }

  function showTyping() {
    var typing = el("div", "nc-typing", { "aria-label": t("typing") });
    typing.appendChild(el("span"));
    typing.appendChild(el("span"));
    typing.appendChild(el("span"));
    body.appendChild(typing);
    scrollBottom();
    return typing;
  }

  function showGreeting() {
    var base = baseUrl();
    addMessage("bot", t("greeting") + "\n\n\ud83c\udf10 " + base + "/", [
      { label: t("welcomeLink"), url: base + "/" },
      { label: t("quickOrder"), url: pathUrl(base, "/start") }
    ]);
  }

  var QUICK = [
    { key: "quickProjects", msg: { en: "Projects", fa: "\u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627" } },
    { key: "quickPrices", msg: { en: "Prices", fa: "\u0642\u06cc\u0645\u062a\u200c\u0647\u0627" } },
    { key: "quickOrder", msg: { en: "Start a project", fa: "\u0634\u0631\u0648\u0639 \u067e\u0631\u0648\u0698\u0647" } },
    { key: "quickContact", msg: { en: "Contact", fa: "\u062a\u0645\u0627\u0633" } }
  ];

  function renderQuick() {
    if (!quick) return;
    quick.innerHTML = "";
    QUICK.forEach(function (q) {
      var btn = el("button", "nc-chip", { type: "button" });
      btn.textContent = t(q.key);
      btn.addEventListener("click", function () { sendMessage(q.msg[lang] || q.msg.en); });
      quick.appendChild(btn);
    });
  }

  function isPhoneLayout() {
    if (window.matchMedia) {
      return window.matchMedia("(max-width: 600px)").matches ||
        window.matchMedia("(pointer: coarse)").matches;
    }
    return window.innerWidth <= 600;
  }

  var viewportBase = 0;

  function clearKeyboardLayout() {
    if (!root) return;
    root.classList.remove("nc-keyboard");
    root.style.removeProperty("--nc-kb");
    root.style.removeProperty("--nc-vh");
  }

  function syncMobileViewport() {
    if (!root) return;
    if (!opened || !isPhoneLayout()) {
      clearKeyboardLayout();
      return;
    }
    var vv = window.visualViewport;
    if (!vv) {
      clearKeyboardLayout();
      return;
    }
    // iOS keeps the layout viewport and shrinks only the visual viewport;
    // Android may shrink both. Track the keyboard-free baseline so the panel
    // lifts above the keyboard and never gets taller than the visible area.
    var current = Math.max(window.innerHeight || 0, vv.height || 0);
    var keyboardMode = root.classList.contains("nc-keyboard");
    if (!keyboardMode && document.activeElement !== input) {
      viewportBase = current;
    } else if (viewportBase < current) {
      viewportBase = current;
    }
    var hiddenBottom = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    var shrunk = viewportBase - vv.height;
    if (hiddenBottom <= 120 && shrunk <= 120) {
      clearKeyboardLayout();
      return;
    }
    var kb = hiddenBottom > 120 ? hiddenBottom : 0;
    root.style.setProperty("--nc-kb", Math.round(kb) + "px");
    root.style.setProperty("--nc-vh", Math.round(vv.height) + "px");
    root.classList.add("nc-keyboard");
    scrollBottom();
  }

  function scheduleViewportSync() {
    syncMobileViewport();
    setTimeout(syncMobileViewport, 120);
    setTimeout(syncMobileViewport, 420);
  }

  function open() {
    if (opened) return;
    opened = true;
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add("open"); });
    launch.setAttribute("aria-expanded", "true");
    if (!body.children.length) showGreeting();
    // Do not force the soft keyboard open on phones (it covers the greeting
    // and triggers iOS focus zoom); desktop still focuses the input.
    if (!isPhoneLayout()) setTimeout(function () { input.focus(); }, 120);
    scheduleViewportSync();
    // Warm the local fallback data in parallel with the greeting.
    loadChatData().catch(function () {});
  }

  function close() {
    if (!opened) return;
    opened = false;
    panel.classList.remove("open");
    launch.setAttribute("aria-expanded", "false");
    if (document.activeElement === input) input.blur();
    clearKeyboardLayout();
    if (!isPhoneLayout()) launch.focus();
    setTimeout(function () { if (!opened) panel.hidden = true; }, 220);
  }

  function toggle() { opened ? close() : open(); }

  function loadChatData() {
    if (chatData) return Promise.resolve(chatData);
    if (chatDataPromise) return chatDataPromise;
    chatDataPromise = fetch("/static/chat-data.json?v=4", { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("chat-data"); return r.json(); })
      .then(function (d) { chatData = d; return d; })
      .catch(function () {
        chatData = { base: DEFAULT_BASE, settings: {}, services: [], faqs: [], categories: {}, products: {} };
        return chatData;
      });
    return chatDataPromise;
  }

  function askServer(message) {
    if (!apiUsable()) return Promise.reject(new Error("local-only"));
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4500) : null;
    return fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message, lang: lang }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || !d.ok || !d.reply) throw new Error("bad response");
      return { reply: d.reply, links: d.links || [], source: "server" };
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  function detectTextLang(raw) {
    var s = String(raw || "");
    if (/[\u0600-\u06FF]/.test(s)) return "fa";
    if (/[A-Za-z]{2,}/.test(s)) return "en";
    return "";
  }

  function sendMessage(raw) {
    var text = String(raw || "").trim();
    if (!text || busy) return;
    // Reply in the language the visitor wrote, even on an English page.
    var detected = detectTextLang(text);
    if (detected && detected !== lang) setLang(detected);
    input.value = "";
    autoGrow();
    userMessages++;
    addMessage("user", text);
    busy = true;
    sendBtn.disabled = true;
    var typing = showTyping();
    askServer(text).catch(function () {
      return loadChatData().then(function (data) {
        return localAnswer(text, data || {});
      });
    }).then(function (res) {
      if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
      addMessage("bot", res.reply, res.links || []);
    }).catch(function () {
      if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
      addMessage("bot", t("error"), [{ label: t("welcomeLink"), url: baseUrl() + "/" },
        { label: t("quickOrder"), url: pathUrl(baseUrl(), "/start") }]);
    }).then(function () {
      busy = false;
      sendBtn.disabled = false;
      input.focus();
    });
  }

  /* ---------------- local fallback (offline / Iran) ---------------- */
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[\u200c\u200d]/g, " ")
      .replace(/\u064a/g, "\u06cc").replace(/\u0643/g, "\u06a9")
      .replace(/_/g, " ")
      .replace(/[^\w\u0600-\u06ff]+/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  function compact(s) { return norm(s).replace(/ /g, ""); }
  function hasAny(text, words) {
    for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) !== -1) return true;
    return false;
  }
  function money(price, currency) {
    if (!price) return "";
    var n = Math.round(Number(price));
    var num = n.toLocaleString("en-US");
    if (currency === "IRT") return lang === "fa" ? num + " \u062a\u0648\u0645\u0627\u0646" : num + " Toman";
    return num + " " + (currency || "");
  }
  var GROUPS = ["apps", "websites", "games", "bots", "agents", "automations", "opensource"];
  var CAT_NAMES = {
    apps: { en: "Apps", fa: "\u0627\u067e\u0644\u06cc\u06a9\u06cc\u0634\u0646\u200c\u0647\u0627" },
    websites: { en: "Websites", fa: "\u0648\u0628\u200c\u0633\u0627\u06cc\u062a\u200c\u0647\u0627" },
    games: { en: "Games", fa: "\u0628\u0627\u0632\u06cc\u200c\u0647\u0627" },
    bots: { en: "Telegram bots", fa: "\u0631\u0628\u0627\u062a\u200c\u0647\u0627\u06cc \u062a\u0644\u06af\u0631\u0627\u0645" },
    agents: { en: "AI agents", fa: "\u0639\u0627\u0645\u0644\u200c\u0647\u0627\u06cc \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06cc" },
    automations: { en: "Automations", fa: "\u0627\u062a\u0648\u0645\u0627\u0633\u06cc\u0648\u0646\u200c\u0647\u0627" },
    opensource: { en: "Open source", fa: "\u0645\u062a\u0646\u200c\u0628\u0627\u0632" }
  };
  function catName(kind, data) {
    var c = data && data.categories && data.categories[kind] && data.categories[kind][lang];
    return c || (CAT_NAMES[kind] && CAT_NAMES[kind][lang]) || kind;
  }
  function prodTitle(it) { return lang === "fa" ? (it.title_fa || it.title_en || "") : (it.title_en || it.title_fa || ""); }
  function prodDesc(it) { return lang === "fa" ? (it.desc_fa || it.desc_en || "") : (it.desc_en || it.desc_fa || ""); }
  function pUrl(base, kind, id) { return base + (lang === "en" ? "/en" : "") + "/p/" + kind + "/" + id; }
  function pPath(base, p) { return base + (lang === "en" ? "/en" : "") + p; }
  function productsOf(data, kind) {
    return (data && data.products && Array.isArray(data.products[kind])) ? data.products[kind] : [];
  }

  function localWelcome(data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var text = lang === "fa"
      ? "\u0633\u0644\u0627\u0645! \u0645\u0646 \u062f\u0633\u062a\u06cc\u0627\u0631 \u0633\u0627\u06cc\u062a \u0646\u06cc\u0645\u0627 \u0647\u0633\u062a\u0645.\n\ud83c\udf10 \u0648\u0628\u200c\u0633\u0627\u06cc\u062a: " + base + "/\n\n\u062f\u0631\u0628\u0627\u0631\u0647 \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u060c \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u0622\u0645\u0627\u062f\u0647\u060c \u0642\u06cc\u0645\u062a\u200c\u0647\u0627\u060c \u062f\u0645\u0648\u0647\u0627\u060c \u0644\u06cc\u0646\u06a9 \u06af\u06cc\u062a\u200c\u0647\u0627\u0628 \u06cc\u0627 \u062b\u0628\u062a \u0633\u0641\u0627\u0631\u0634 \u0628\u067e\u0631\u0633\u06cc\u062f."
      : "Hi! I'm the assistant for Nima's website.\n\ud83c\udf10 Website: " + base + "/\n\nAsk me about projects, ready-made products, prices, demos, GitHub links or ordering.";
    return { reply: text, links: [
      { label: t("welcomeLink"), url: base + "/" },
      { label: t("quickOrder"), url: pPath(base, "/start") }
    ] };
  }

  function pricesSummary(data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var lines = [lang === "fa"
      ? "\u0642\u06cc\u0645\u062a \u067e\u0627\u06cc\u0647 \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u0622\u0645\u0627\u062f\u0647 (\u062a\u0648\u0645\u0627\u0646):"
      : "Ready-made product prices (Toman):"];
    GROUPS.forEach(function (kind) {
      var items = productsOf(data, kind);
      if (!items.length) return;
      var name = catName(kind, data);
      if (kind === "opensource") {
        lines.push("\u2022 " + name + ": " + (lang === "fa" ? "\u0631\u0627\u06cc\u06af\u0627\u0646 \u0648 \u0645\u062a\u0646\u200c\u0628\u0627\u0632" : "free & open source"));
        return;
      }
      var prices = items.map(function (i) { return Number(i.price || 0); }).filter(function (n) { return n > 0; });
      var rng = prices.length
        ? (Math.min.apply(null, prices).toLocaleString("en-US") + (lang === "fa" ? " \u062a\u0627 " : "\u2013") + Math.max.apply(null, prices).toLocaleString("en-US"))
        : "\u2014";
      lines.push("\u2022 " + name + " (" + items.length + "): " + rng);
    });
    var pricing = (data && Array.isArray(data.service_pricing)) ? data.service_pricing : [];
    if (pricing.length) {
      lines.push("");
      lines.push(lang === "fa"
        ? "\ud83d\udca1 \u062a\u062e\u0645\u06cc\u0646 \u0627\u0642\u062a\u0635\u0627\u062f\u06cc \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u06cc \u0627\u062e\u062a\u0635\u0627\u0635\u06cc (\u062a\u0648\u0645\u0627\u0646):"
        : "\ud83d\udca1 Budget-friendly custom project starting ranges (Toman):");
      pricing.forEach(function (item) {
        var title = lang === "fa" ? item.title_fa : item.title_en;
        var sep = lang === "fa" ? " \u062a\u0627 " : "\u2013";
        lines.push("\u2022 " + title + ": " + Number(item.min).toLocaleString("en-US") +
          sep + Number(item.max).toLocaleString("en-US"));
      });
    }
    lines.push("");
    lines.push(lang === "fa"
      ? "\u0642\u06cc\u0645\u062a \u0647\u0631 \u0645\u062d\u0635\u0648\u0644 \u062f\u0631 \u0635\u0641\u062d\u0647 \u0622\u0646 \u0627\u0633\u062a. \u0645\u0634\u0627\u0648\u0631 \u067e\u0631\u0648\u0698\u0647 ۵ \u0633\u0648\u0627\u0644 \u06a9\u0648\u062a\u0627\u0647 \u0645\u06cc\u200c\u067e\u0631\u0633\u062f \u0648 \u062a\u062e\u0645\u06cc\u0646 \u0645\u06cc\u200c\u062f\u0647\u062f:"
      : "Exact prices are on each product page. The Project Brief Agent asks 5 short questions and estimates:");
    lines.push(pPath(base, "/start"));
    return { reply: lines.join("\n"), links: [
      { label: t("quickOrder"), url: pPath(base, "/start") },
      { label: "Work", url: pPath(base, "/work") }
    ] };
  }

  function catalog(kind, data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var items = productsOf(data, kind);
    if (!items.length) {
      var msg = kind === "agents"
        ? (lang === "fa" ? "\u0647\u0646\u0648\u0632 \u0639\u0627\u0645\u0644 \u0622\u0645\u0627\u062f\u0647\u200c\u0627\u06cc \u062b\u0628\u062a \u0646\u0634\u062f\u0647\u060c \u0627\u0645\u0627 \u0646\u06cc\u0645\u0627 \u0639\u0627\u0645\u0644 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06cc \u0627\u062e\u062a\u0635\u0627\u0635\u06cc \u0645\u06cc\u200c\u0633\u0627\u0632\u062f." : "No ready-made AI agent is listed yet, but Nima builds custom AI agents.")
        : kind === "automations"
        ? (lang === "fa" ? "\u0647\u0646\u0648\u0632 \u0627\u062a\u0648\u0645\u0627\u0633\u06cc\u0648\u0646 \u0622\u0645\u0627\u062f\u0647\u200c\u0627\u06cc \u062b\u0628\u062a \u0646\u0634\u062f\u0647\u060c \u0627\u0645\u0627 \u0646\u06cc\u0645\u0627 \u0627\u062a\u0648\u0645\u0627\u0633\u06cc\u0648\u0646 \u062c\u0631\u06cc\u0627\u0646 \u06a9\u0627\u0631 \u0627\u062e\u062a\u0635\u0627\u0635\u06cc \u0645\u06cc\u200c\u0633\u0627\u0632\u062f." : "No ready-made automation is listed yet, but Nima builds custom workflow automations.")
        : (lang === "fa" ? "\u0641\u0639\u0644\u0627\u064b \u0645\u0648\u0631\u062f\u06cc \u062f\u0631 \u0627\u06cc\u0646 \u062f\u0633\u062a\u0647 \u0646\u06cc\u0633\u062a." : "Nothing in this category yet.");
      return { reply: msg + "\n" + pPath(base, kind === "agents" || kind === "automations" ? "/agents-automation" : "/work"),
        links: [{ label: t("welcomeLink"), url: base + "/" }] };
    }
    var lines = [catName(kind, data) + ":"];
    items.forEach(function (it) {
      var price = kind === "opensource"
        ? (lang === "fa" ? "\u0631\u0627\u06cc\u06af\u0627\u0646 \u00b7 \u0645\u062a\u0646\u200c\u0628\u0627\u0632" : "Free \u00b7 open source")
        : money(it.price, it.currency);
      lines.push("\u2022 " + prodTitle(it) + (price ? " \u2014 " + price : ""));
      lines.push("  " + pUrl(base, kind, it.id));
    });
    var reply = lines.join("\n");
    if (reply.length > 3800) reply = reply.slice(0, 3800) + "\u2026";
    return { reply: reply, links: [
      { label: "Work", url: pPath(base, "/work") },
      { label: t("quickOrder"), url: pPath(base, "/start") }
    ] };
  }

  function productCard(kind, item, data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var url = pUrl(base, kind, item.id);
    var price = kind === "opensource"
      ? (lang === "fa" ? "\u0631\u0627\u06cc\u06af\u0627\u0646 \u00b7 \u0645\u062a\u0646\u200c\u0628\u0627\u0632" : "Free \u00b7 open source")
      : money(item.price, item.currency);
    var desc = prodDesc(item);
    if (desc.length > 420) desc = desc.slice(0, 417).replace(/\s+\S*$/, "") + "\u2026";
    var lines = [prodTitle(item)];
    if (price) lines.push((lang === "fa" ? "\u0642\u06cc\u0645\u062a: " : "Price: ") + price);
    if (desc) { lines.push(""); lines.push(desc); }
    if (item.tech) { lines.push(""); lines.push((lang === "fa" ? "\u062a\u06a9\u0646\u0648\u0644\u0648\u0698\u06cc: " : "Tech: ") + item.tech); }
    lines.push("");
    lines.push(url);
    var links = [{ label: t("welcomeLink"), url: url }];
    if (item.url && /^https?:\/\//.test(item.url)) {
      lines.push(item.url);
      links.push({ label: "GitHub", url: item.url });
    }
    links.push({ label: t("quickOrder"), url: pPath(base, "/start") });
    return { reply: lines.join("\n"), links: links };
  }

  function findProduct(raw, data) {
    var tn = norm(raw);
    var tc = compact(raw);
    var best = null;
    GROUPS.forEach(function (kind) {
      productsOf(data, kind).forEach(function (item) {
        [item.title_en, item.title_fa].forEach(function (title) {
          if (!title) return;
          var n = norm(title);
          var c = compact(title);
          if (c.length < 3) return;
          var score = 0;
          if (tc.indexOf(c) !== -1) score = c.length + 20;
          else if (n.length >= 4 && tn.indexOf(n) !== -1) score = n.length + 10;
          if (score && (!best || score > best.score)) best = { score: score, kind: kind, item: item };
        });
      });
    });
    return best;
  }

  function servicesText(data) {
    var list = (data && Array.isArray(data.services)) ? data.services : [];
    if (!list.length) return localWelcome(data);
    var base = (data && data.base) || DEFAULT_BASE;
    var lines = [lang === "fa" ? "\u062e\u062f\u0645\u0627\u062a \u0646\u06cc\u0645\u0627:" : "Nima's services:"];
    list.forEach(function (s) {
      var row = s[lang] || s.en || {};
      if (row.title) lines.push("\u2022 " + row.title + (row.tagline ? " \u2014 " + row.tagline : ""));
    });
    lines.push("");
    lines.push(pPath(base, "/capabilities"));
    return { reply: lines.join("\n"), links: [
      { label: "Services", url: pPath(base, "/capabilities") },
      { label: t("quickOrder"), url: pPath(base, "/start") }
    ] };
  }

  function handoffLinks(data) {
    var h = (data && data.handoff) || {};
    var s = (data && data.settings) || {};
    var wa = h.whatsapp || s.whatsapp || "https://wa.me/989176057349";
    var tg = h.telegram || s.telegram || "https://t.me/nima1991_bot";
    return [
      { label: "WhatsApp", url: wa },
      { label: "Telegram", url: tg }
    ];
  }

  function handoffText(data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var s = (data && data.settings) || {};
    var links = handoffLinks(data);
    var email = (data && data.email) || s.email || "nima1991zare@gmail.com";
    var text = lang === "fa"
      ? "👤 برای ادامه با خود نیما در ارتباط باشید:\n• واتس‌اپ: " + links[0].url +
        "\n• تلگرام: " + links[1].url + "\n• ایمیل: " + email +
        "\n\nبرای تخمین فوری قیمت و ثبت بریف: " + pPath(base, "/start")
      : "👤 To talk to Nima directly:\n• WhatsApp: " + links[0].url +
        "\n• Telegram: " + links[1].url + "\n• Email: " + email +
        "\n\nFor an instant estimate and to save a brief: " + pPath(base, "/start");
    return { reply: text, links: links.concat([{ label: t("quickOrder"), url: pPath(base, "/start") }]) };
  }

  function contactText(data) {
    var base = (data && data.base) || DEFAULT_BASE;
    var s = (data && data.settings) || {};
    var links = handoffLinks(data);
    var rows = ["\ud83c\udf10 " + base + "/"];
    var email = (data && data.email) || s.email || "nima1991zare@gmail.com";
    rows.push("\u2709\ufe0f " + email);
    if (s.phone) rows.push("\ud83d\udcde " + s.phone);
    rows.push("WhatsApp: " + links[0].url);
    rows.push("Telegram: " + links[1].url);
    ["instagram", "github"].forEach(function (k) {
      if (s[k] && /^https?:\/\//.test(s[k])) rows.push(k + ": " + s[k]);
    });
    rows.push(pPath(base, "/start"));
    var head = lang === "fa"
      ? "\ud83d\udcec \u0631\u0627\u0647\u200c\u0647\u0627\u06cc \u062a\u0645\u0627\u0633 \u0648 \u062b\u0628\u062a \u0633\u0641\u0627\u0631\u0634:"
      : "\ud83d\udcec Contact and project brief:";
    var tail = lang === "fa"
      ? "\u0645\u0634\u0627\u0648\u0631 \u067e\u0631\u0648\u0698\u0647 ۵ \u0633\u0648\u0627\u0644 \u06a9\u0648\u062a\u0627\u0647 \u0645\u06cc\u200c\u067e\u0631\u0633\u062f \u0648 \u062a\u062e\u0645\u06cc\u0646 \u0641\u0648\u0631\u06cc \u0642\u06cc\u0645\u062a \u0645\u06cc\u200c\u062f\u0647\u062f."
      : "The Project Brief Agent asks 5 short questions and gives an instant estimate.";
    return { reply: head + "\n" + rows.join("\n") + "\n\n" + tail, links: links.concat([
      { label: t("quickOrder"), url: pPath(base, "/start") },
      { label: t("welcomeLink"), url: base + "/" }
    ]) };
  }

  function faqAnswer(raw, data) {
    var tokens = norm(raw).split(" ").filter(function (x) { return x.length >= 3; });
    if (!tokens.length) return "";
    var best = 0, bestText = "";
    var faqs = (data && Array.isArray(data.faqs)) ? data.faqs : [];
    faqs.forEach(function (item) {
      var row = item[lang] || item.en || {};
      var hay = norm((row.q || "") + " " + (row.a || ""));
      if (!hay) return;
      var score = 0, strong = false;
      tokens.forEach(function (tok) {
        if (hay.indexOf(tok) !== -1) { score++; if (tok.length >= 5) strong = true; }
      });
      if (strong && score >= 2 && score > best) { best = score; bestText = row.a || ""; }
    });
    return bestText;
  }

  function localAnswer(raw, data) {
    data = data || {};
    var base = (data.base || DEFAULT_BASE).replace(/\/+$/, "");
    var tN = norm(raw);
    var cmd = tN.split(" ")[0] || "";
    if (["/start", "start", "/help", "help", "\u0634\u0631\u0648\u0639", "\u0631\u0627\u0647\u0646\u0645\u0627"].indexOf(cmd) !== -1) {
      return localWelcome(data);
    }
    var found = findProduct(raw, data);
    if (found) return productCard(found.kind, found.item, data);

    if (hasAny(tN, ["/price", "/prices", "price", "prices", "cost", "quote", "how much",
      "\u0642\u06cc\u0645\u062a", "\u0647\u0632\u06cc\u0646\u0647", "\u062a\u0639\u0631\u0641\u0647", "\u0686\u0642\u062f\u0631", "\u0686\u0646\u062f"])) {
      return pricesSummary(data);
    }
    if (hasAny(tN, ["/products", "product", "products", "catalog", "shop", "store products",
      "\u0645\u062d\u0635\u0648\u0644\u0627\u062a", "\u0645\u062d\u0635\u0648\u0644", "\u06a9\u0627\u062a\u0627\u0644\u0648\u06af", "\u0641\u0631\u0648\u0634\u06af\u0627\u0647"])) {
      if (hasAny(tN, ["website", "websites", "\u0633\u0627\u06cc\u062a", "\u0648\u0628\u0633\u0627\u06cc\u062a", "\u0641\u0631\u0648\u0634\u06af\u0627\u0647 \u0627\u06cc\u0646\u062a\u0631\u0646\u062a\u06cc"])) return catalog("websites", data);
      if (hasAny(tN, ["game", "games", "\u0628\u0627\u0632\u06cc"])) return catalog("games", data);
      if (hasAny(tN, ["bot", "bots", "\u0631\u0628\u0627\u062a"])) return catalog("bots", data);
      return pricesSummary(data);
    }
    if (hasAny(tN, ["/services", "service", "services", "what do you do", "what can you do",
      "\u062e\u062f\u0645\u0627\u062a", "\u0686\u0647 \u06a9\u0627\u0631\u06cc", "\u0686\u0647 \u062e\u062f\u0645\u0627\u062a"])) {
      return servicesText(data);
    }
    if (hasAny(tN, ["/availability", "availability", "available", "are you available", "free time",
      "busy", "capacity", "accepting", "when can you start", "when can you start",
      "\u067e\u0630\u06cc\u0631\u0634 \u067e\u0631\u0648\u0698\u0647", "\u0622\u0632\u0627\u062f", "\u0648\u0642\u062a \u062f\u0627\u0631\u06cc\u062f", "\u0638\u0631\u0641\u06cc\u062a", "\u062f\u0631 \u062f\u0633\u062a\u0631\u0633", "\u0634\u0631\u0648\u0639 \u06a9\u0627\u0631", "\u06a9\u06cc \u0634\u0631\u0648\u0639"])) {
      var alinks = handoffLinks(data);
      var areply = lang === "fa"
        ? "\u2705 \u0646\u06cc\u0645\u0627 \u0628\u0631\u0627\u06cc \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u06cc \u0645\u0646\u062a\u062e\u0628 \u062f\u0631 \u062f\u0633\u062a\u0631\u0633 \u0627\u0633\u062a \u2014 \u062f\u0648\u0631\u06a9\u0627\u0631\u06cc \u0627\u0632 \u0634\u06cc\u0631\u0627\u0632\u060c \u0627\u06cc\u0631\u0627\u0646\u060c \u0628\u0647 \u0641\u0627\u0631\u0633\u06cc \u0648 \u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.\n\n\u0628\u0631\u0627\u06cc \u0628\u0631\u0631\u0633\u06cc \u0633\u0631\u06cc\u0639 \u0632\u0645\u0627\u0646\u200c\u0628\u0646\u062f\u06cc\u060c \u0628\u0631\u06cc\u0641 \u06a9\u0648\u062a\u0627\u0647 \u0631\u0627 \u067e\u0631 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u062f\u0631 \u0648\u0627\u062a\u0633\u200c\u0627\u067e/\u062a\u0644\u06af\u0631\u0627\u0645 \u067e\u06cc\u0627\u0645 \u0628\u062f\u0647\u06cc\u062f."
        : "\u2705 Nima is available for select projects \u2014 remote from Shiraz, Iran, in Persian and English.\n\nShare your brief for a quick timeline check, or message on WhatsApp/Telegram.";
      return { reply: areply, links: alinks.concat([{ label: t("quickOrder"), url: pPath(base, "/start") }]) };
    }
    if (hasAny(tN, ["/support", "support", "human", "operator", "talk to nima", "live chat",
      "real person", "call nima", "handoff",
      "\u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc", "\u0627\u067e\u0631\u0627\u062a\u0648\u0631", "\u062a\u0645\u0627\u0633 \u0628\u0627 \u0646\u06cc\u0645\u0627",
      "\u06af\u0641\u062a\u06af\u0648 \u0628\u0627 \u0646\u06cc\u0645\u0627", "\u0622\u062f\u0645 \u0648\u0627\u0642\u0639\u06cc", "\u0645\u0634\u0627\u0648\u0631", "\u0645\u0634\u0627\u0648\u0631\u0647"])) {
      return handoffText(data);
    }
    if (hasAny(tN, ["/contact", "contact", "email", "phone", "whatsapp", "instagram", "telegram", "github",
      "\u062a\u0645\u0627\u0633", "\u0627\u0631\u062a\u0628\u0627\u0637", "\u0634\u0645\u0627\u0631\u0647", "\u0627\u06cc\u0645\u06cc\u0644", "\u0648\u0627\u062a\u0633\u0627\u067e", "\u0627\u06cc\u0646\u0633\u062a\u0627\u06af\u0631\u0627\u0645", "\u062a\u0644\u06af\u0631\u0627\u0645"])) {
      return contactText(data);
    }
    if (hasAny(tN, ["/resume", "resume", "cv", "\u0631\u0632\u0648\u0645\u0647"])) {
      var faPdf = base + "/static/docs/Nima-Zare-Resume-FA-2026.pdf";
      var enPdf = base + "/static/docs/Nima-Zare-Resume-EN-2026.pdf";
      return { reply: "\ud83d\udcc4 " + faPdf + "\n\ud83d\udcc4 " + enPdf,
        links: [{ label: "Resume PDF", url: lang === "fa" ? faPdf : enPdf },
                { label: "Resume EN", url: enPdf }] };
    }
    if (hasAny(tN, ["/research", "research", "paper", "thesis", "marl", "iot",
      "\u067e\u0698\u0648\u0647\u0634", "\u0645\u0642\u0627\u0644\u0647", "\u062a\u062d\u0642\u06cc\u0642", "\u067e\u0627\u06cc\u0627\u0646 \u0646\u0627\u0645\u0647"])) {
      var rurl = pPath(base, "/essays/marl-fl-serverless-iot");
      return { reply: (lang === "fa"
        ? "\ud83d\udcda \u0645\u0642\u0627\u0644\u0647 \u067e\u0698\u0648\u0647\u0634\u06cc \u0646\u06cc\u0645\u0627 \u062f\u0631\u0628\u0627\u0631\u0647 \u06cc\u0627\u062f\u06af\u06cc\u0631\u06cc \u062a\u0642\u0648\u06cc\u062a\u06cc \u0686\u0646\u062f\u0639\u0627\u0645\u0644\u0647\u060c \u06cc\u0627\u062f\u06af\u06cc\u0631\u06cc \u0641\u062f\u0631\u0627\u0644 \u0648 IoT \u0628\u062f\u0648\u0646 \u0633\u0631\u0648\u0631:\n"
          : "\ud83d\udcda Nima's research paper on multi-agent reinforcement learning, federated learning and serverless IoT:\n") + rurl,
        links: [{ label: "Research", url: rurl }] };
    }
    if (hasAny(tN, ["/about", "about", "who is nima", "who are you", "experience", "bio",
      "\u062f\u0631\u0628\u0627\u0631\u0647", "\u06a9\u06cc \u0647\u0633\u062a\u06cc", "\u0646\u06cc\u0645\u0627 \u06a9\u06cc\u0633\u062a", "\u0633\u0627\u0628\u0642\u0647"])) {
      var about = (lang === "fa" ? data.settings && data.settings.about_fa : data.settings && data.settings.about_en) || "";
      about = about.replace(/\s+/g, " ").trim();
      if (about.length > 650) about = about.slice(0, 647).replace(/\s+\S*$/, "") + "\u2026";
      var aurl = pPath(base, "/about");
      return { reply: (about ? about + "\n\n" : "") + aurl, links: [{ label: "About", url: aurl }] };
    }
    if (hasAny(tN, ["portfolio", "work archive", "projects", "showcase", "sample",
      "\u0646\u0645\u0648\u0646\u0647 \u06a9\u0627\u0631", "\u0646\u0645\u0648\u0646\u0647\u200c\u06a9\u0627\u0631", "\u06a9\u0627\u0631\u0647\u0627", "\u067e\u0631\u0648\u0698\u0647 \u0647\u0627", "\u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627"])) {
      var wurl = pPath(base, "/work");
      return { reply: (lang === "fa"
        ? "\ud83c\udfec \u0646\u0645\u0648\u0646\u0647\u200c\u06a9\u0627\u0631\u0647\u0627 \u0648 \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u0641\u0639\u0627\u0644 \u0631\u0627 \u0627\u06cc\u0646\u062c\u0627 \u0628\u0628\u06cc\u0646\u06cc\u062f \u2014 \u0647\u0645\u0647 \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u0642\u06cc\u0645\u062a \u0648 \u0644\u06cc\u0646\u06a9 \u06af\u06cc\u062a\u200c\u0647\u0627\u0628 \u062f\u0627\u0631\u0646\u062f:\n"
        : "\ud83c\udfec See every active build and product \u2014 each paid product has a price and a public GitHub link:\n") + wurl,
        links: [{ label: "Work", url: wurl }] };
    }
    if (hasAny(tN, ["/order", "order", "hire", "start a project", "need a website", "need an app", "need a project",
      "\u0633\u0641\u0627\u0631\u0634", "\u0634\u0631\u0648\u0639 \u067e\u0631\u0648\u0698\u0647", "\u0645\u06cc\u062e\u0648\u0627\u0645", "\u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u0645", "\u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u0645"])) {
      var ourl = pPath(base, "/start");
      return { reply: lang === "fa"
        ? "\ud83d\ude80 \u0628\u0631\u0627\u06cc \u0634\u0631\u0648\u0639 \u067e\u0631\u0648\u0698\u0647\u060c \u0641\u0631\u0645 \u06a9\u0648\u062a\u0627\u0647 \u00ab\u0634\u0631\u0648\u0639 \u067e\u0631\u0648\u0698\u0647\u00bb \u0631\u0627 \u067e\u0631 \u06a9\u0646\u06cc\u062f:\n" + ourl + "\n\n\u0646\u0648\u0639 \u067e\u0631\u0648\u0698\u0647\u060c \u0647\u062f\u0641 \u06a9\u0633\u0628\u200c\u0648\u06a9\u0627\u0631 \u0648 \u0632\u0645\u0627\u0646 \u062f\u0644\u062e\u0648\u0627\u0647 \u0631\u0627 \u0628\u0646\u0648\u06cc\u0633\u06cc\u062f \u062a\u0627 \u0642\u06cc\u0645\u062a \u0648 \u0632\u0645\u0627\u0646\u200c\u0628\u0646\u062f\u06cc \u062b\u0627\u0628\u062a \u0628\u06af\u06cc\u0631\u06cc\u062f."
        : "\ud83d\ude80 To start a project, use the Project Brief Agent (5 short questions + instant estimate):\n" + ourl + "\n\nTell me the project type, business goal and deadline for a fixed scope, price and timeline.",
        links: handoffLinks(data).concat([{ label: t("quickOrder"), url: ourl }]) };
    }
    if (hasAny(tN, ["bot", "bots", "telegram", "\u0631\u0628\u0627\u062a", "\u062a\u0644\u06af\u0631\u0627\u0645"])) {
      return catalog("bots", data);
    }
    if (hasAny(tN, ["excel", "spreadsheet", "power query", "sheet", "dashboard",
      "\u0627\u06a9\u0633\u0644", "\u0635\u0641\u062d\u0647 \u06af\u0633\u062a\u0631\u062f\u0647", "\u067e\u0627\u0648\u0631 \u06a9\u0648\u0626\u0631\u06cc"])) return servicesText(data);
    if (hasAny(tN, ["website", "websites", "web design", "online store", "landing",
      "\u0633\u0627\u06cc\u062a", "\u0648\u0628\u0633\u0627\u06cc\u062a", "\u0648\u0628\u200c\u0633\u0627\u06cc\u062a", "\u0641\u0631\u0648\u0634\u06af\u0627\u0647", "\u0637\u0631\u0627\u062d\u06cc \u0633\u0627\u06cc\u062a"])) {
      if (hasAny(tN, ["\u0642\u06cc\u0645\u062a", "price", "cost", "\u0647\u0632\u06cc\u0646\u0647", "\u0686\u0642\u062f\u0631"])) return catalog("websites", data);
      return servicesText(data);
    }
    if (hasAny(tN, ["app", "application", "web app", "software", "saas",
      "\u0627\u067e", "\u0627\u067e\u0644\u06cc\u06a9\u06cc\u0634\u0646", "\u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631", "\u0646\u0631\u0645\u200c\u0627\u0641\u0632\u0627\u0631", "\u062f\u0627\u0634\u0628\u0648\u0631\u062f"])) return servicesText(data);
    if (hasAny(tN, ["system", "inventory", "pos", "invoice", "crm", "erp",
      "\u0633\u06cc\u0633\u062a\u0645", "\u0627\u0646\u0628\u0627\u0631", "\u0635\u0646\u062f\u0648\u0642", "\u0641\u0627\u06a9\u062a\u0648\u0631", "\u062d\u0633\u0627\u0628\u062f\u0627\u0631\u06cc"])) return servicesText(data);
    if (hasAny(tN, ["game", "games", "unity", "godot", "\u0628\u0627\u0632\u06cc"])) return catalog("games", data);
    if (hasAny(tN, ["hi", "hello", "hey", "salam", "\u0633\u0644\u0627\u0645", "\u062f\u0631\u0648\u062f", "\u0648\u0642\u062a \u0628\u062e\u06cc\u0631", "\u0635\u0628\u062d \u0628\u062e\u06cc\u0631"])) {
      return localWelcome(data);
    }
    var faq = faqAnswer(raw, data);
    if (faq) {
      return { reply: faq + "\n\n" + pPath(base, "/capabilities"), links: [
        { label: "Services", url: pPath(base, "/capabilities") },
        { label: t("welcomeLink"), url: base + "/" }
      ] };
    }
    var text = lang === "fa"
      ? "\u0645\u062a\u0648\u062c\u0647 \u0646\u0634\u062f\u0645 \u062f\u0642\u06cc\u0642\u0627\u064b \u0645\u0646\u0638\u0648\u0631\u062a\u0648\u0646 \u0686\u06cc\u0647\u060c \u0648\u0644\u06cc \u0645\u06cc\u200c\u062a\u0648\u0646\u0645 \u062f\u0631\u0628\u0627\u0631\u0647 \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u060c \u0645\u062d\u0635\u0648\u0644\u0627\u062a \u0622\u0645\u0627\u062f\u0647\u060c \u0642\u06cc\u0645\u062a\u200c\u0647\u0627\u060c \u062f\u0645\u0648\u0647\u0627 \u0648 \u062b\u0628\u062a \u0633\u0641\u0627\u0631\u0634 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc\u06cc \u06a9\u0646\u0645.\n\n\ud83c\udf10 \u0648\u0628\u200c\u0633\u0627\u06cc\u062a: " + base + "/\n\ud83d\ude80 \u062b\u0628\u062a \u0633\u0641\u0627\u0631\u0634: " + pPath(base, "/start")
      : "I didn't quite catch that, but I can help with Nima's projects, ready-made products, prices, demos and ordering.\n\n\ud83c\udf10 Website: " + base + "/\n\ud83d\ude80 Start a project: " + pPath(base, "/start");
    return { reply: text, links: handoffLinks(data).concat([
      { label: t("quickOrder"), url: pPath(base, "/start") }
    ]) };
  }

  function init() {
    if (!document.body) { document.addEventListener("DOMContentLoaded", init); return; }
    if (document.getElementById("nima-chat")) return;
    build();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

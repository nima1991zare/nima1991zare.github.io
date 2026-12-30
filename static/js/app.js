/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* NIMA — bento portfolio: content, language, filters, motion, contact */
(function () {
  "use strict";

  var LANG_KEY = "nima_lang";
  var savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch (e) { /* storage disabled */ }
  var pathLang = /^\/en\/?$/.test(location.pathname) ? "en" : null;

  /* Set this only to a verified number. When it is not a positive number the
     years block stays hidden instead of shipping a guessed metric. */
  var YEARS_BUILDING = null;

  var state = {
    // Persian is the default; /en and a visitor's explicit choice are remembered
    lang: pathLang || ((savedLang === "fa" || savedLang === "en") ? savedLang : "fa"),
    filter: "all",
    workShown: 6,
    content: null
  };

  /* The GitHub Pages export injects nima-mode=static. Forms then hand the
     prepared brief to WhatsApp/email instead of calling the FastAPI backend. */
  function staticMeta(name) {
    var node = document.querySelector('meta[name="' + name + '"]');
    return node ? (node.getAttribute("content") || "") : "";
  }
  var STATIC_SITE = staticMeta("nima-mode") === "static";

  function staticContact(kind) {
    if (kind === "email") {
      return staticMeta("nima-static-email") ||
        (state.content && state.content.settings && state.content.settings.email) || "";
    }
    var raw = staticMeta("nima-static-whatsapp") ||
      (state.content && state.content.settings && state.content.settings.whatsapp) || "";
    var digits = raw.replace(/\D/g, "");
    return digits ? "https://wa.me/" + digits : "";
  }

  function openStaticContact(href) {
    if (!href) return;
    var a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  var reduceMotion = false;
  var finePointer = false;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    finePointer = window.matchMedia("(pointer: fine)").matches;
  } catch (e) { /* ignore */ }

  var revealAllowed = true;

  function el(id) { return document.getElementById(id); }

  function t(key) {
    var dict = (window.I18N && window.I18N[state.lang]) || (window.I18N && window.I18N.en) || {};
    var fallback = (window.I18N && window.I18N.en) || {};
    return dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function isLink(u) {
    if (typeof u !== "string" || !/^https?:\/\//i.test(u)) return false;
    try { return !!new URL(u).hostname; } catch (e) { return false; }
  }

  function isDemo(u) {
    return typeof u === "string" &&
      (/^https?:\/\//i.test(u) || u.indexOf("/static/") === 0);
  }

  function phoneDigits(value) {
    var raw = String(value || "");
    var wa = raw.match(/wa\.me\/(\d+)/i);
    if (wa) raw = wa[1];
    return raw.replace(/\D/g, "");
  }

  function internationalDigits(value) {
    var d = phoneDigits(value);
    if (!d) return "";
    if (d.charAt(0) === "0") d = "98" + d.slice(1);
    return d;
  }

  function displayPhone(value) {
    var d = phoneDigits(value);
    if (!d) return "";
    if (d.indexOf("98") === 0 && d.length >= 12) d = "0" + d.slice(2);
    var match = d.match(/^(\d{4})(\d{3})(\d{4})$/);
    return match ? match[1] + " " + match[2] + " " + match[3] : value;
  }

  function pick(item, field) {
    var v = state.lang === "fa" ? item[field + "_fa"] : item[field + "_en"];
    return v || item[field + "_en"] || "";
  }

  function fmtPrice(price, currency) {
    if (!price || price <= 0) return "";
    var locale = state.lang === "fa" ? "fa-IR" : "en-US";
    if (currency === "IRT") { // Toman — not an ISO code, format manually
      var n = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(price);
      return state.lang === "fa" ? n + " تومان" : n + " Toman";
    }
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency", currency: currency || "USD", maximumFractionDigits: 0
      }).format(price);
    } catch (e) { return price + " " + (currency || ""); }
  }

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function clip(s, max) {
    s = String(s == null ? "" : s);
    if (s.length <= max) return s;
    return s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }

  function mediaMarkup(item) {
    if (item.image) {
      return '<img src="' + esc(item.image) + '" alt="' + esc(pick(item, "title")) +
        '" loading="lazy" width="800" height="500">';
    }
    return '<span class="ph" aria-hidden="true">&lt;/&gt;</span>';
  }

  function techMarkup(value) {
    if (!value) return "";
    return '<div class="wc-tech">' + String(value).split(/[·,]/).map(function (x) {
      x = x.trim();
      return x ? "<span>" + esc(x) + "</span>" : "";
    }).join("") + "</div>";
  }

  /* --------------------------------------------------------------- language */

  function applyLang(render) {
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (node) {
      node.placeholder = t(node.getAttribute("data-i18n-ph"));
    });

    document.querySelectorAll(".lang-opt").forEach(function (node) {
      node.classList.toggle("on", node.getAttribute("data-lang") === state.lang);
    });

    document.querySelectorAll("[data-capabilities-link]").forEach(function (node) {
      var old = node.getAttribute("href") || "";
      var hash = old.indexOf("#") >= 0 ? old.slice(old.indexOf("#")) : "";
      node.href = (state.lang === "en" ? "/en/capabilities" : "/capabilities") + hash;
    });

    document.querySelectorAll("[data-page-link]").forEach(function (node) {
      var page = node.getAttribute("data-page-link");
      var routes = { work: "/work", workApps: "/work?category=apps#all-work", about: "/about", research: "/essays/marl-fl-serverless-iot", essays: "/essays", process: "/process", start: "/start" };
      var path = routes[page] || "/";
      node.href = state.lang === "en" ? "/en" + path : path;
    });

    document.querySelectorAll("[data-start-link]").forEach(function (node) {
      node.href = state.lang === "en" ? "/en/start" : "/start";
    });

    document.querySelectorAll("[data-legal-route]").forEach(function (node) {
      var route = node.getAttribute("data-legal-route") || "";
      node.href = (state.lang === "en" ? "/en" : "") + route;
    });

    document.querySelectorAll("[data-resume-link]").forEach(function (node) {
      node.href = state.lang === "en"
        ? "/static/docs/Nima-Zare-Resume-EN-2026.pdf"
        : "/static/docs/Nima-Zare-Resume-FA-2026.pdf";
    });

    var langBtn = el("lang-switch");
    if (langBtn) {
      langBtn.setAttribute("aria-label", state.lang === "fa"
        ? "تغییر زبان — فا / EN"
        : "Switch language — EN / فا");
    }
    if (window.NIMA_BRIEF) window.NIMA_BRIEF.setLang(state.lang);

    document.title = state.lang === "fa"
      ? "نیما زارع — سایت، اپلیکیشن، اتوماسیون و سیستم"
      : "Nima Zare — Websites, Apps, Automation & Systems";

    if (window.NIMA_THEME && window.NIMA_THEME.sync) window.NIMA_THEME.sync();
    if (render !== false && state.content) renderContent();
  }

  var langSwitch = el("lang-switch");
  if (langSwitch) {
    langSwitch.addEventListener("click", function () {
      state.lang = state.lang === "en" ? "fa" : "en";
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) { /* storage disabled */ }
      if (location.pathname === "/" || location.pathname === "/en") {
        try {
          history.replaceState(null, "", state.lang === "en" ? "/en" : "/");
        } catch (e) { /* ignore */ }
      }
      applyLang();
    });
  }

  /* --------------------------------------------------------------- menu */

  var menu = el("mobile-menu");
  var menuToggle = el("menu-toggle");
  var menuClose = el("mobile-close");

  function setMenu(open, returnFocus) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("menu-open", open);
    if (open && menuClose) setTimeout(function () { menuClose.focus(); }, 120);
    else if (returnFocus) menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", function () { setMenu(true); });
  if (menuClose) menuClose.addEventListener("click", function () { setMenu(false, true); });
  if (menu) {
    menu.querySelectorAll("[data-menu-close]").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.classList.contains("open")) {
      setMenu(false, true);
    }
  });

  /* --------------------------------------------------------------- content */

  function categories(content) {
    var out = [
      { key: "apps", items: content.apps || [] },
      { key: "websites", items: content.websites || [] },
      { key: "games", items: content.games || [] },
      { key: "bots", items: content.bots || [] }
    ];
    if ((content.agents || []).length) out.push({ key: "agents", items: content.agents });
    if ((content.automations || []).length) out.push({ key: "automations", items: content.automations });
    out.push({ key: "opensource", items: content.opensource || [] });
    return out;
  }

  function linkFor(cat, item) {
    // Every project owns a product page; demos open from inside that page
    // (and from the card's secondary action) instead of replacing it.
    var prefix = state.lang === "en" ? "/en" : "";
    return { href: prefix + "/p/" + cat + "/" + item.id, target: "" };
  }

  function demoActions(cat, item, primaryHref) {
    var out = [];
    if (isDemo(item.demo_url) && item.demo_url !== primaryHref) {
      out.push({ href: item.demo_url, label: t("apps.demo"), cls: "btn-ghost wc-demo", target: "_blank" });
    }
    if (isLink(item.url)) {
      var isSource = /github\.com/i.test(item.url) || cat === "bots" || cat === "opensource";
      var label = isSource
        ? (cat === "opensource" ? t("os.source") : t("bots.source"))
        : t("web.visit");
      out.push({
        href: item.url,
        label: label,
        cls: isSource ? "btn-ghost wc-source" : "btn-ghost",
        target: "_blank"
      });
    }
    if (cat !== "opensource" && !(cat === "websites" && item.demo_only)) {
      var buy = !!item.buyable;
      var buyLabel = buy
        ? (cat === "websites" ? t("web.order") : t("apps.buy"))
        : t("web.order");
      var orderService = cat === "websites" ? "web"
        : (cat === "bots" || cat === "agents" || cat === "automations") ? "automation"
        : cat === "apps" || cat === "games" ? "app"
        : "web";
      out.push({
        href: "#order",
        label: buyLabel,
        cls: "btn-primary",
        orderService: orderService,
        orderSubject: pick(item, "title")
      });
    }
    return out;
  }

  function buttonMarkup(action) {
    var target = action.target ? ' target="_blank" rel="noopener"' : "";
    var subject = action.subject ? ' data-subject="' + esc(action.subject) + '"' : "";
    var order = action.orderSubject
      ? ' data-order-subject="' + esc(action.orderSubject) +
        '" data-order-service="' + esc(action.orderService || "") + '"'
      : "";
    return '<a class="btn ' + action.cls + '" href="' + esc(action.href) + '"' +
      target + subject + order + ">" + esc(action.label) + "</a>";
  }

  function renderFacts(content) {
    var cats = categories(content);
    var essays = content.essays || [];
    var catalogueTotal = cats.reduce(function (sum, c) { return sum + c.items.length; }, 0);
    var total = catalogueTotal + essays.length;
    var buyable = (content.apps || []).filter(function (a) { return a.buyable; }).length;

    var yearsBlock = el("fact-years-block");
    var yearsValue = el("fact-years");
    if (yearsBlock) {
      if (typeof YEARS_BUILDING === "number" && isFinite(YEARS_BUILDING) && YEARS_BUILDING > 0) {
        yearsBlock.hidden = false;
        if (yearsValue) yearsValue.textContent = YEARS_BUILDING + "+";
      } else {
        yearsBlock.hidden = true;
      }
    }

    if (el("fact-projects")) el("fact-projects").textContent = catalogueTotal;
    if (el("fact-apps")) el("fact-apps").textContent = buyable;
    if (el("fact-essays")) el("fact-essays").textContent = essays.length;
    if (el("stat-total")) el("stat-total").textContent = total;

    var counts = el("stat-counts");
    if (counts) {
      var essayHref = (state.lang === "en" ? "/en" : "") + "/essays";
      var rows = cats.map(function (cat) {
        return '<span class="sc"><span>' + esc(t("work.filter." + cat.key)) +
          "</span><b>" + pad(cat.items.length) + "</b></span>";
      });
      if (essays.length) {
        rows.push('<a class="sc" href="' + essayHref + '"><span>' + esc(t("stats.essays")) +
          "</span><b>" + pad(essays.length) + "</b></a>");
      }
      counts.innerHTML = rows.join("");
    }

    var chart = document.querySelector(".stat-chart");
    if (chart) {
      var max = 1;
      cats.forEach(function (c) { if (c.items.length > max) max = c.items.length; });
      var bars = cats.map(function (c) { return c.items.length; });
      while (bars.length < 8) bars.push(bars[bars.length % Math.max(cats.length, 1)] || 1);
      chart.innerHTML = bars.slice(0, 8).map(function (n, i) {
        var h = Math.max(14, Math.round((n / max) * 92));
        return '<i style="--h:' + h + '%;--n:' + i + '"></i>';
      }).join("");
    }
  }

  function renderFeatured(content) {
    var card = el("featured-card");
    var candidates = [];
    categories(content).forEach(function (cat) {
      cat.items.forEach(function (item) {
        candidates.push({ cat: cat.key, item: item });
      });
    });

    /* Flagship open-source projects (RiffleDB + rudis) are chosen explicitly
       by the content API; older APIs/content fall back to the newest build. */
    var flagships = candidates.filter(function (c) { return Number(c.item.flagship) === 1; });
    flagships.sort(function (a, b) { return Number(b.item.id) - Number(a.item.id); });

    var chosen = null;
    var item = null;
    if (flagships.length) {
      chosen = flagships[0];
      item = chosen.item;
    } else {
      candidates.forEach(function (candidate) {
        if (!chosen || Number(candidate.item.id) > Number(chosen.item.id)) chosen = candidate;
      });
    }
    if (!chosen) {
      if (card) card.hidden = true;
      return;
    }

    var link = linkFor(chosen.cat, chosen.item);

    if (card) card.hidden = false;
    var image = el("featured-image");
    if (image) {
      image.src = item.image || "/static/icons/og-image.png";
      image.alt = flagships.length
        ? flagships.map(function (c) { return pick(c.item, "title"); }).join(" / ")
        : pick(item, "title");
    }
    if (flagships.length) {
      if (el("featured-type")) el("featured-type").textContent = t("bento.flagshipType");
      if (el("featured-title")) {
        el("featured-title").textContent = flagships.map(function (c) {
          return pick(c.item, "title");
        }).join(" / ");
      }
      if (el("featured-desc")) el("featured-desc").textContent = t("bento.flagshipDesc");
      var actions = el("featured-actions");
      if (actions) {
        actions.innerHTML = flagships.map(function (c) {
          var href = linkFor(c.cat, c.item).href;
          return '<a class="featured-cta" href="' + esc(href) + '">' +
            esc(pick(c.item, "title")) + ' <span>↗</span></a>';
        }).join("");
      }
    } else {
      if (el("featured-type")) el("featured-type").textContent = t("work.type." + chosen.cat);
      if (el("featured-title")) el("featured-title").textContent = pick(item, "title");
      if (el("featured-desc")) el("featured-desc").textContent = clip(pick(item, "desc"), 185);
      var fallbackActions = el("featured-actions");
      if (fallbackActions) {
        fallbackActions.innerHTML = '<a class="featured-cta" href="' + esc(link.href) + '">' +
          esc(t("work.view")) + ' <span>↗</span></a>';
      }
    }
  }

  function renderFilters(content) {
    var holder = el("work-filters");
    if (!holder) return;
    var cats = categories(content);
    var total = cats.reduce(function (sum, c) { return sum + c.items.length; }, 0);

    if (state.filter !== "all" && !cats.some(function (c) {
      return c.key === state.filter && c.items.length;
    })) {
      state.filter = "all";
    }

    var chips = [{ key: "all", count: total }].concat(cats.filter(function (c) {
      return c.items.length > 0;
    }).map(function (c) {
      return { key: c.key, count: c.items.length };
    }));

    holder.innerHTML = chips.map(function (chip) {
      var on = chip.key === state.filter ? " on" : "";
      return '<button class="filter-chip' + on + '" type="button" data-filter="' +
        chip.key + '" aria-pressed="' + (chip.key === state.filter) + '">' +
        esc(t("work.filter." + chip.key)) + "<b>" + pad(chip.count) + "</b></button>";
    }).join("");
  }

  function renderWork(content) {
    var holder = el("work-grid");
    if (!holder) return;
    var cats = categories(content);
    var items = [];

    cats.forEach(function (cat) {
      if (state.filter !== "all" && state.filter !== cat.key) return;
      cat.items.forEach(function (item) {
        items.push({ cat: cat.key, item: item });
      });
    });

    if (!items.length) {
      holder.innerHTML = '<p class="work-empty">' + esc(t("work.empty")) + "</p>";
      var emptyMore = el("work-more");
      if (emptyMore) emptyMore.innerHTML = "";
      return;
    }

    var total = items.length;
    var shown = Math.min(total, state.workShown);
    var visible = items.slice(0, shown);

    holder.innerHTML = visible.map(function (entry, index) {
      var cat = entry.cat;
      var item = entry.item;
      var link = linkFor(cat, item);
      var actions = demoActions(cat, item, link.href);
      var price = fmtPrice(item.price, item.currency);
      var target = link.target ? ' target="_blank" rel="noopener"' : "";

      return '<article class="work-card reveal" style="--i:' + Math.min(index, 8) + '">' +
        '<a class="wc-media" href="' + esc(link.href) + '"' + target + '>' +
          mediaMarkup(item) +
          '<span class="wc-type">' + esc(t("work.type." + cat)) + "</span>" +
          '<span class="wc-index">' + pad(index + 1) + "</span>" +
        "</a>" +
        '<div class="wc-body">' +
          '<h3 class="wc-title"><a href="' + esc(link.href) + '"' + target + ">" +
            esc(pick(item, "title")) + "</a></h3>" +
          '<span class="wc-dev">' + esc(t("work.by")) + "</span>" +
          '<p class="wc-desc">' + esc(pick(item, "desc")) + "</p>" +
          techMarkup(item.tech) +
          '<div class="wc-foot">' +
            (price ? '<span class="wc-price">' + esc(price) + "</span>" : "") +
            actions.map(buttonMarkup).join("") +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    var more = el("work-more");
    if (more) {
      if (total > 6) {
        if (shown < total) {
          more.innerHTML = '<button class="btn btn-outline" type="button" data-work-more="more">' +
            esc(t("work.more")) + " <span>↓</span></button>";
        } else {
          more.innerHTML = '<button class="btn btn-ghost" type="button" data-work-more="less">' +
            esc(t("work.less")) + " <span>↑</span></button>";
        }
      } else {
        more.innerHTML = "";
      }
    }

    observeReveals();
    if (window.dispatchEvent) window.dispatchEvent(new Event("resize"));
  }

  function renderBrands(content) {
    var holder = el("brands-row");
    if (!holder) return;
    var brands = content.brands || [];
    var section = document.querySelector(".brands-section");

    if (!brands.length) {
      if (section) section.hidden = true;
      return;
    }
    if (section) section.hidden = false;

    var group = brands.map(function (brand) {
      var inner = (brand.logo
        ? '<img src="' + esc(brand.logo) + '" alt="" loading="lazy" width="160" height="60">'
        : "") + "<span>" + esc(brand.name) + "</span>";
      var linked = isLink(brand.url) ||
        (typeof brand.url === "string" && brand.url.indexOf("/static/") === 0);
      return linked
        ? '<a class="brand" href="' + esc(brand.url) + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<span class="brand">' + inner + "</span>";
    }).join("");

    holder.innerHTML =
      '<div class="brand-track">' +
        '<div class="brand-group">' + group + "</div>" +
        '<div class="brand-group" aria-hidden="true">' + group + "</div>" +
      "</div>";

    var clone = holder.querySelectorAll(".brand-group")[1];
    if (clone) {
      clone.querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; });
    }
  }

  function channelList(settings) {
    var channels = [];
    var waDigits = internationalDigits(settings.whatsapp);
    var phoneDigitsValue = internationalDigits(settings.phone) || waDigits;
    if (phoneDigitsValue) {
      channels.push([
        "v2.chPhone",
        displayPhone(phoneDigitsValue),
        "tel:+" + phoneDigitsValue
      ]);
    }
    if (settings.email) {
      channels.push(["v2.chEmail", settings.email, "mailto:" + settings.email]);
    }
    if (waDigits) {
      channels.push([
        "v2.chWhatsapp",
        displayPhone(waDigits),
        "https://wa.me/" + waDigits
      ]);
    }
    if (isLink(settings.telegram)) {
      var tg = String(settings.telegram)
        .replace(/^https?:\/\/(?:www\.)?(?:t(?:elegram)?\.me)\//i, "")
        .replace(/\/+$/, "");
      if (tg && tg.charAt(0) !== "@") tg = "@" + tg;
      channels.push(["v2.chTelegram", tg || "telegram", settings.telegram]);
    }
    if (isLink(settings.instagram)) {
      channels.push([
        "v2.chInstagram",
        "@" + settings.instagram
          .replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "")
          .replace(/\/+$/, "").replace(/^@/, ""),
        settings.instagram
      ]);
    }
    if (isLink(settings.github)) {
      var gh = String(settings.github)
        .replace(/^https?:\/\/(?:www\.)?github\.com\//i, "")
        .replace(/\/+$/, "").replace(/^@/, "");
      channels.push(["v2.chGithub", gh ? "@" + gh : "GitHub", settings.github]);
    }
    if (isLink(settings.linkedin)) {
      var li = String(settings.linkedin)
        .replace(/^https?:\/\/(?:www\.)?linkedin\.com\/(?:in\/)?/i, "")
        .replace(/\/+$/, "").replace(/^@/, "");
      channels.push(["v2.chLinkedin", li ? "@" + li : "LinkedIn", settings.linkedin]);
    }
    return channels;
  }

  function renderChannels(content) {
    var holder = el("channels");
    if (!holder) return;
    var channels = channelList(content.settings);
    holder.innerHTML = channels.map(function (channel) {
      var external = channel[2].indexOf("http") === 0;
      return '<a href="' + esc(channel[2]) + '"' +
        (external ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<span class="ch-label">' + esc(t(channel[0])) + "</span>" +
        '<span class="ch-value" dir="ltr">' + esc(channel[1]) + "</span></a>";
    }).join("");
  }

  function renderContactCard(content) {
    var settings = content.settings;
    var email = el("strip-email");
    if (email) {
      if (settings.email) {
        email.hidden = false;
        email.textContent = settings.email;
        email.href = "mailto:" + settings.email;
      } else {
        email.hidden = true;
      }
    }

    var socials = el("strip-socials");
    if (!socials) return;
    var links = [];
    if (isLink(settings.telegram)) links.push(["v2.chTelegram", settings.telegram]);
    if (isLink(settings.github)) links.push(["v2.chGithub", settings.github]);
    if (isLink(settings.linkedin)) links.push(["v2.chLinkedin", settings.linkedin]);
    if (isLink(settings.instagram)) links.push(["v2.chInstagram", settings.instagram]);
    if (isLink(settings.whatsapp)) links.push(["v2.chWhatsapp", settings.whatsapp]);
    socials.innerHTML = links.map(function (link) {
      return '<a href="' + esc(link[1]) + '" target="_blank" rel="noopener">' +
        esc(t(link[0])) + "<span>↗</span></a>";
    }).join("");
    socials.hidden = !links.length;
  }

  function renderFooterContact(content) {
    var holder = el("footer-contact");
    if (!holder) return;
    var settings = content.settings || {};
    var waDigits = internationalDigits(settings.whatsapp);
    var phoneDigitsValue = internationalDigits(settings.phone) || waDigits;
    var waLink = isLink(settings.whatsapp)
      ? settings.whatsapp
      : (waDigits ? "https://wa.me/" + waDigits : "");
    var phoneLink = phoneDigitsValue ? "tel:+" + phoneDigitsValue : "";

    var wa = el("footer-whatsapp");
    if (wa) {
      wa.hidden = !waLink;
      if (waLink) wa.href = waLink;
    }
    var phone = el("footer-phone");
    if (phone) {
      phone.hidden = !phoneLink;
      if (phoneLink) {
        phone.href = phoneLink;
        phone.textContent = displayPhone(phoneDigitsValue);
      }
    }
    holder.hidden = !(waLink || phoneLink);
  }

  function applyStagger() {
    var groups = [
      document.querySelectorAll(".bento > .reveal"),
      document.querySelectorAll(".about-side .reveal"),
      document.querySelectorAll(".about-copy .reveal"),
      document.querySelectorAll(".contact-grid > .reveal"),
      document.querySelectorAll(".section-head.reveal"),
      document.querySelectorAll(".hero-facts > div, .hero-facts > a")
    ];
    groups.forEach(function (nodes) {
      Array.prototype.forEach.call(nodes, function (node, index) {
        node.style.setProperty("--i", String(Math.min(index, 8)));
      });
    });
  }

  function renderContent() {
    var content = state.content;
    if (!content) return;

    var aboutKey = state.lang === "fa" ? "about_fa" : "about_en";
    var about = el("about-body");
    if (about) about.textContent = content.settings[aboutKey] || content.settings.about_en || "";

    renderFacts(content);
    renderFeatured(content);
    renderFilters(content);
    renderWork(content);
    renderBrands(content);
    renderChannels(content);
    renderDirectContact(content);
    renderContactCard(content);
    renderFooterContact(content);
    applyStagger();
    observeReveals();
  }

  function setFilter(key) {
    state.filter = key || "all";
    state.workShown = 6;
    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      var on = chip.getAttribute("data-filter") === state.filter;
      chip.classList.toggle("on", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (state.content) renderWork(state.content);
  }

  /* --------------------------------------------------------------- intro + cursor + tilt */

  function initTilt() {
    if (reduceMotion || !finePointer) return;
    var card = null;
    var frame = 0;
    var x = 0, y = 0;

    function reset() {
      if (card) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
      }
      card = null;
    }

    function paint() {
      frame = 0;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
      var py = Math.min(1, Math.max(0, (y - rect.top) / rect.height));
      card.style.setProperty("--rx", ((0.5 - py) * 4).toFixed(2) + "deg");
      card.style.setProperty("--ry", ((px - 0.5) * 4).toFixed(2) + "deg");
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    }

    document.addEventListener("pointermove", function (event) {
      var next = event.target.closest ? event.target.closest(".bento-card, .work-card") : null;
      if (!next) { reset(); return; }
      if (next !== card) { reset(); card = next; }
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });

    document.addEventListener("pointerout", function (event) {
      if (card && !card.contains(event.relatedTarget)) reset();
    }, { passive: true });

    window.addEventListener("blur", reset);
  }

  function initHeroParallax() {
    var scene = el("orbit-scene");
    if (!scene) return;
    var tx = 0;
    var ty = 0;

    function paint() {
      scene.style.setProperty("--tilt-x", tx.toFixed(2) + "deg");
      scene.style.setProperty("--tilt-y", ty.toFixed(2) + "deg");
    }

    function move() {
      if (reduceMotion || window.innerWidth <= 1080) {
        scene.style.setProperty("--oy", "0px");
        return;
      }
      var y = Math.min(64, Math.max(0, window.scrollY * 0.045));
      scene.style.setProperty("--oy", y.toFixed(1) + "px");
    }

    if (!reduceMotion && finePointer) {
      window.addEventListener("pointermove", function (event) {
        if (window.innerWidth <= 1080) return;
        var nx = event.clientX / window.innerWidth - 0.5;
        var ny = event.clientY / window.innerHeight - 0.5;
        tx = -ny * 7;
        ty = nx * 9;
        paint();
      }, { passive: true });
    }

    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move, { passive: true });
    move();
  }

  /* --------------------------------------------------------------- reveals */

  var revealIO = null;

  function observeReveals() {
    if (!revealAllowed) return;
    var nodes = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("in"); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    nodes.forEach(function (node) { revealIO.observe(node); });
  }

  /* --------------------------------------------------------------- scroll */

  var topbar = el("topbar");
  var progress = el("progress");
  var ticking = false;
  var processCopies = null;
  var processScenes = null;
  var processRail = null;
  var processCurrent = -1;
  var railLinks = null;

  function updateRail() {
    if (!railLinks) {
      railLinks = Array.prototype.slice.call(document.querySelectorAll("#section-rail a[href^='#']"));
    }
    if (!railLinks.length) return;
    var probe = window.scrollY + Math.min(window.innerHeight * 0.22, 140);
    var active = railLinks[0];
    for (var i = 0; i < railLinks.length; i++) {
      var target = el(railLinks[i].getAttribute("href").slice(1));
      if (!target) continue;
      var top = target.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) active = railLinks[i];
    }
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
      active = railLinks[railLinks.length - 1];
    }
    railLinks.forEach(function (a) { a.classList.toggle("on", a === active); });
  }

  function updateProcess() {
    var story = el("process-story");
    if (!story) return;
    if (!processCopies) {
      processCopies = Array.prototype.slice.call(document.querySelectorAll("[data-pcopy]"));
      processScenes = Array.prototype.slice.call(document.querySelectorAll("[data-pscene]"));
      processRail = Array.prototype.slice.call(document.querySelectorAll(".process-rail i"));
    }
    var rect = story.getBoundingClientRect();
    var total = story.offsetHeight - window.innerHeight;
    var p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : (rect.top < 0 ? 1 : 0);
    var index = Math.min(4, Math.floor(p * 5.01));
    if (index === processCurrent) return;
    processCurrent = index;
    processCopies.forEach(function (node, i) { node.classList.toggle("on", i === index); });
    processScenes.forEach(function (node, i) { node.classList.toggle("on", i === index); });
    processRail.forEach(function (node, i) { node.classList.toggle("on", i <= index); });
    var now = el("process-current");
    if (now) now.textContent = ("0" + (index + 1)).slice(-2);
    var watermark = el("process-watermark");
    if (watermark) watermark.textContent = ("0" + (index + 1)).slice(-2);

    var urls = ["project-brief", "design-preview", "localhost:8000", "test-preview", "your-domain.com"];
    var envs = ["BRIEF", "DESIGN", "BUILD", "TEST", "LIVE"];
    var url = el("process-url");
    if (url) url.textContent = urls[index];
    var env = el("process-env");
    if (env) {
      env.textContent = envs[index];
      env.classList.toggle("live", index === 4);
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 12);
      if (progress) {
        var doc = document.documentElement;
        var total = doc.scrollHeight - window.innerHeight;
        progress.style.width = (total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0) + "%";
      }
      updateProcess();
      updateRail();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  function scrollToTarget(target) {
    if (!target) return;
    if (target.id === "top") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    var offset = topbar ? topbar.offsetHeight + 10 : 0;
    var top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* --------------------------------------------------------------- order prefill */

  function setOrderService(service) {
    document.querySelectorAll(".order-service").forEach(function (btn) {
      var on = !!service && btn.getAttribute("data-service") === service;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function prefillOrder(service, subject) {
    setOrderService(service);
    var title = el("f-subject");
    if (title && subject) title.value = subject;
    var err = el("order-error");
    if (err) err.textContent = "";
  }

  document.addEventListener("click", function (e) {
    // A project card is a single destination: clicking its body should open
    // the product page, not do nothing. Links and action buttons win.
    var workCard = e.target.closest ? e.target.closest(".work-card") : null;
    if (workCard && !e.target.closest("a, button") &&
        !(window.getSelection && String(window.getSelection()).length)) {
      var workLink = workCard.querySelector(".wc-title a");
      if (workLink) {
        window.location.assign(workLink.href);
        return;
      }
    }

    var serviceBtn = e.target.closest ? e.target.closest(".order-service") : null;
    if (serviceBtn) {
      e.preventDefault();
      setOrderService(serviceBtn.getAttribute("data-service"));
      var serviceError = el("order-error");
      if (serviceError) serviceError.textContent = "";
      var serviceSuccess = el("order-success");
      if (serviceSuccess) serviceSuccess.hidden = true;
      return;
    }

    var orderLink = e.target.closest ? e.target.closest("[data-order-subject]") : null;
    if (orderLink) {
      prefillOrder(orderLink.getAttribute("data-order-service"),
                   orderLink.getAttribute("data-order-subject"));
    }

    var subjectLink = e.target.closest ? e.target.closest("[data-subject]") : null;
    if (subjectLink) {
      var subject = el("f-subject");
      if (subject) {
        subject.value = subjectLink.getAttribute("data-subject") || "";
        subject.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }

    var more = e.target.closest ? e.target.closest("[data-work-more]") : null;
    if (more) {
      e.preventDefault();
      state.workShown = more.getAttribute("data-work-more") === "less"
        ? 6
        : state.workShown + 6;
      if (state.content) renderWork(state.content);
      observeReveals();
      return;
    }

    var chip = e.target.closest ? e.target.closest("[data-filter]") : null;
    if (chip) {
      e.preventDefault();
      setFilter(chip.getAttribute("data-filter"));
      return;
    }

    var categoryLink = e.target.closest ? e.target.closest("[data-filter-link]") : null;
    if (categoryLink) {
      setFilter(categoryLink.getAttribute("data-filter-link"));
    }

    var anchor = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!anchor) return;
    var id = anchor.getAttribute("href").slice(1);
    var target = id && el(id);
    if (!target) return;

    e.preventDefault();
    if (menu && menu.classList.contains("open")) setMenu(false);
    requestAnimationFrame(function () { scrollToTarget(target); });
    if (history.pushState) history.pushState(null, "", "#" + id);
  });

  /* --------------------------------------------------------------- spotlight */

  // The ambient glow stays anchored at the top centre (the CSS default).
  // Letting it follow the pointer often left the background glow stranded
  // near an edge of the page, which read as a misplaced background.
  var spotlight = el("spotlight");
  if (spotlight) {
    try {
      spotlight.style.removeProperty("--mx");
      spotlight.style.removeProperty("--my");
    } catch (e) { /* ignore */ }
  }

  /* --------------------------------------------------------------- contact form */

  var form = el("contact-form");
  var statusEl = el("form-status");
  var submitBtn = el("form-submit");
  var successEl = el("order-success");

  function contactApiBase() {
    return staticMeta("nima-api-base").replace(/\/+$/, "");
  }

  function contactEndpoint() {
    var base = contactApiBase();
    return base ? base + "/api/contact" : "/api/contact";
  }

  function resetContactForm() {
    if (form) form.reset();
    var name = el("f-name");
    var email = el("f-email");
    var message = el("f-message");
    [name, email, message].forEach(function (node) {
      if (node) node.classList.remove("err");
    });
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.className = "form-status";
    }
  }

  function showContactSuccess() {
    if (successEl) {
      successEl.hidden = false;
      successEl.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest"
      });
    }
    resetContactForm();
    if (statusEl) {
      statusEl.textContent = t("contact.savedNote");
      statusEl.className = "form-status ok";
    }
  }

  function showStaticFallback(summary, emailValue) {
    var waBase = staticContact("whatsapp");
    var waLink = waBase ? waBase + "?text=" + encodeURIComponent(summary) : "";
    var mail = staticContact("email") || emailValue;
    openStaticContact(waLink);
    if (!statusEl) return;
    statusEl.textContent = "";
    statusEl.className = "form-status ok";
    statusEl.appendChild(document.createTextNode(t("contact.staticNote") + " "));
    if (waLink) {
      var wa = document.createElement("a");
      wa.href = waLink;
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.textContent = t("contact.staticWa");
      statusEl.appendChild(wa);
      if (mail) statusEl.appendChild(document.createTextNode(" " + t("form.staticOr") + " "));
    }
    if (mail) {
      var mailLink = document.createElement("a");
      mailLink.href = "mailto:" + mail +
        "?subject=" + encodeURIComponent(t("contact.mailSubject")) +
        "&body=" + encodeURIComponent(summary);
      mailLink.textContent = mail;
      statusEl.appendChild(mailLink);
    }
  }

  function postContact(endpoint, payload) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 5000) : null;
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (response) {
      if (timer) clearTimeout(timer);
      if (!response.ok) throw new Error("send failed");
      return response.json();
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  if (form) {
    form.addEventListener("input", function (e) {
      if (successEl) successEl.hidden = true;
      if (e.target && (e.target.id === "f-email" || e.target.id === "f-name")) {
        e.target.classList.remove("err");
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = el("f-name");
      var message = el("f-message");
      var email = el("f-email");
      var phone = el("f-phone");
      var consent = el("f-consent");
      var age = el("f-age");
      var nameValue = name ? name.value.trim() : "";
      var messageValue = message ? message.value.trim() : "";
      var emailValue = email ? email.value.trim() : "";
      var phoneValue = phone ? phone.value.trim() : "";

      if (name) name.classList.toggle("err", !nameValue);
      if (message) message.classList.toggle("err", !messageValue);
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.className = "form-status";
      }
      if (successEl) successEl.hidden = true;

      if (!nameValue) {
        if (statusEl) { statusEl.textContent = t("form.required"); statusEl.className = "form-status bad"; }
        return;
      }
      if (!messageValue) {
        if (statusEl) { statusEl.textContent = t("contact.needMessage"); statusEl.className = "form-status bad"; }
        return;
      }
      if (!emailValue && !phoneValue) {
        if (statusEl) { statusEl.textContent = t("order.needContact"); statusEl.className = "form-status bad"; }
        return;
      }
      if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        if (email) email.classList.add("err");
        if (statusEl) { statusEl.textContent = t("order.badEmail"); statusEl.className = "form-status bad"; }
        return;
      }
      if (!consent || !consent.checked) {
        if (statusEl) { statusEl.textContent = t("form.consentRequired"); statusEl.className = "form-status bad"; }
        return;
      }
      if (!age || !age.checked) {
        if (statusEl) { statusEl.textContent = t("form.ageRequired"); statusEl.className = "form-status bad"; }
        return;
      }

      var summary = [
        "Contact message",
        "Name: " + nameValue,
        emailValue ? "Email: " + emailValue : "",
        phoneValue ? "Phone: " + phoneValue : "",
        "Privacy consent: yes",
        "Age 18+: yes",
        "",
        messageValue
      ].filter(Boolean).join("\n");

      if (window.NIMA_STANDALONE) {
        if (statusEl) {
          statusEl.textContent = state.lang === "fa"
            ? "??? ???? HTML ????? ???. ???? ????: nima1991zare@gmail.com"
            : "This is the standalone HTML preview. Contact: nima1991zare@gmail.com";
          statusEl.className = "form-status ok";
        }
        return;
      }

      var label = submitBtn ? submitBtn.querySelector("[data-i18n]") : null;
      if (submitBtn) submitBtn.disabled = true;
      if (label) label.textContent = t("form.sending");

      var apiBase = contactApiBase();
      var relayBlocked = STATIC_SITE && /pythonanywhere\.com/i.test(apiBase);
      var request = relayBlocked
        ? Promise.reject(new Error("direct-host-blocked"))
        : postContact(contactEndpoint(), {
            name: nameValue,
            email: emailValue,
            phone: phoneValue,
            subject: "Website contact",
            message: summary,
            consent: true,
            age_confirmed: true
          });
      request
        .then(function () {
          showContactSuccess();
        })
        .catch(function () {
          if (STATIC_SITE || contactApiBase()) {
            showStaticFallback(summary, emailValue);
          } else if (statusEl) {
            statusEl.textContent = t("form.bad");
            statusEl.className = "form-status bad";
          }
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (label) label.textContent = t("contact.send");
        });
    });
  }

  function renderDirectContact(content) {
    var settings = content.settings || {};
    var waDigits = internationalDigits(settings.whatsapp);
    var wa = el("contact-whatsapp");
    if (wa) {
      var waHref = isLink(settings.whatsapp)
        ? settings.whatsapp
        : (waDigits ? "https://wa.me/" + waDigits : "");
      wa.hidden = !waHref;
      if (waHref) wa.href = waHref;
    }
    var email = el("contact-email");
    if (email) {
      email.hidden = !settings.email;
      if (settings.email) email.href = "mailto:" + settings.email;
    }
    var telegram = el("contact-telegram");
    if (telegram) {
      var tgHref = isLink(settings.telegram) ? settings.telegram : "https://t.me/nima1991_bot";
      telegram.hidden = false;
      telegram.href = tgHref;
    }
  }

  /* --------------------------------------------------------------- content load */

  initTilt();
  initHeroParallax();

  function hydrate(data) {
    state.content = data;
    renderContent();
    applyLang(false);
    observeReveals();
    onScroll();
    if (location.hash && location.hash.length > 1) {
      var target = el(location.hash.slice(1));
      if (target) {
        requestAnimationFrame(function () { scrollToTarget(target); });
      }
    }
  }

  (function loadContent() {
    var inline = el("content-data");
    if (inline) {
      try {
        hydrate(JSON.parse(inline.textContent));
        return;
      } catch (e) { /* fall through to fetch */ }
    }
    fetch("/api/content")
      .then(function (response) { return response.json(); })
      .then(hydrate)
      .catch(function () {});
  })();

  applyLang(false);
  observeReveals();

  if (el("year")) el("year").textContent = new Date().getFullYear();

  /* --------------------------------------------------------------- visit tracking */

  if (!window.NIMA_STANDALONE && !STATIC_SITE) try {
    var VISIT_KEY = "nima_visit_ts";
    // Nima's own visits were the bulk of the numbers, which made the analytics
    // useless for the one thing they are for. Logging into the admin panel sets
    // this flag on the same origin, so his browser stops counting itself.
    // ?track=1 in the URL clears it, for checking the counter still works.
    if (/[?&]track=1(&|$)/.test(location.search)) {
      try { localStorage.removeItem("nima_notrack"); } catch (e) { /* ignore */ }
    }
    var trackVisit = function () {
      try {
        // Analytics is opt-in: nothing is sent until the visitor chooses
        // "Allow analytics" in the privacy banner.
        if (!window.NimaConsent || !window.NimaConsent.hasAnalytics()) return;
        if (localStorage.getItem("nima_notrack") === "1") return;
        var last = Number(sessionStorage.getItem(VISIT_KEY) || 0);
        if (Date.now() - last <= 30 * 60 * 1000) return;
        sessionStorage.setItem(VISIT_KEY, String(Date.now()));
        fetch("/api/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            path: location.pathname,
            lang: state.lang,
            consent: true
          })
        }).catch(function () {});
      } catch (e) { /* storage disabled */ }
    };
    window.addEventListener("nima:consent", function (event) {
      if (event && event.detail && event.detail.analytics) {
        trackVisit();
      } else {
        try { sessionStorage.removeItem(VISIT_KEY); } catch (e) { /* ignore */ }
      }
    });
    trackVisit();
  } catch (e) { /* ignore */ }

  /* --------------------------------------------------------------- PWA */

  if (!window.NIMA_STANDALONE && "serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
        .then(function (registration) { return registration.update(); })
        .catch(function () {});
    });
  }
})();

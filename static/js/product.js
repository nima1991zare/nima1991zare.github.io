/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Product detail page — bilingual, buyer-facing, with a real demo and source card. */
(function () {
  "use strict";

  /* Repositories that are actually public under the owner account. Anything
     outside this list must never be presented as an open-source product. */
  var PUBLIC_REPOS = [
    "nimabuild/smart-notebook",
    "nimabuild/shirazyar",
    "nimabuild/amazon_dashboard",
    "nimabuild/kelimeh",
    "nimabuild/telegram-downloader-bot",
    "nimabuild/channel-autopilot",
    "nimabuild/telegram-paid-channel-subscription-bot-with-usdt-auto-payment",
    "nimabuild/instagram-dm-order-automation",
    "nimabuild/rudis",
    "nimabuild/riffledb",
    "nimabuild/calories-counter",
    "nimabuild/style-app-",
    "nimabuild/todo_liat-java",
    "nimabuild/trade-man-panel",
    "nimabuild/crypto-trade-panel",
    "nimabuild/ravaal",
    "nimabuild/draw-runner-game",
    "nimabuild/sound-dash-game",
    "nimabuild/shadow-runner",
    "nimabuild/cosmetics-website",
    "nimabuild/kava-market",
    "nimabuild/motive-studio",
    "nimabuild/serein-coffee",
    "nimabuild/rova-coffee",
    "nimabuild/kv-freight"
  ];

  var P;
  try {
    P = JSON.parse(document.getElementById("product-data").textContent);
  } catch (e) { return; }

  var LANG_KEY = "nima_lang";
  var saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* storage disabled */ }
  var pathLang = /^\/en\/p\//.test(location.pathname) ? "en" : null;
  var lang = pathLang || ((saved === "fa" || saved === "en") ? saved : "fa");

  var EXTRA = {
    en: {
      "pd.brand": "Product studio",
      "pd.preview": "Preview",
      "pd.noteMedia": "Real interface. Real data. No mockups after the first wireframe.",
      "pd.trustSource": "Full source included",
      "pd.trustPublic": "Public source on GitHub",
      "pd.trustOnRequest": "Source available on request",
      "pd.trustSetup": "Setup notes, not guesswork",
      "pd.trustCustom": "One design pass",
      "pd.whyKicker": "Why it exists",
      "pd.whyTitle.apps": "A product you can ship, not a prototype.",
      "pd.whyTitle.websites": "A storefront built to sell, not just to scroll.",
      "pd.whyTitle.games": "A complete game loop, ready to publish.",
      "pd.whyTitle.bots": "Automation that removes the manual work.",
      "pd.whyTitle.agents": "An AI agent that owns one real workflow.",
      "pd.whyTitle.automations": "Connected workflows that run without you.",
      "pd.whyTitle.opensource": "Infrastructure you can read, run and extend.",
      "pd.bestFor": "Best for",
      "pd.demoKicker": "Live demo",
      "pd.demoTitle.apps": "Try the product before you buy it.",
      "pd.demoTitle.websites": "The demo is the pitch.",
      "pd.demoTitle.games": "Play it in the browser.",
      "pd.demoTitle.bots": "See the flow before you deploy it.",
      "pd.demoTitle.agents": "Watch the agent work before you commission it.",
      "pd.demoTitle.automations": "See the workflow that removes the busywork.",
      "pd.demoTitle.opensource": "Run the demo, then read the source.",
      "pd.previewKicker": "Product preview",
      "pd.noDemoTitle": "The product, up close.",
      "pd.openDemo": "Open full demo",
      "pd.launchDemo": "Launch interactive demo",
      "pd.launchHint": "Loads right here, no new tab.",
      "pd.loadingDemo": "Loading the demo…",
      "pd.noDemo": "Interactive demo available on request.",
      "pd.askDemo": "Ask for a walkthrough",
      "pd.includesKicker": "What you get",
      "pd.includes.apps": "A working app, not a zip of screenshots.",
      "pd.includes.websites": "The whole storefront, ready to restyle.",
      "pd.includes.case": "A process film you can rebuild for your own product.",
      "pd.includes.games": "The complete game, ready to build.",
      "pd.includes.bots": "A bot you can deploy and maintain.",
      "pd.includes.agents": "A working agent with tools, prompts and logs.",
      "pd.includes.automations": "A tested automation with retries and alerts.",
      "pd.includes.opensource": "A repository you can read and extend.",
      "pd.includesNote.buy": "The paid package adds brand adaptation, deployment and handover notes on top of the public repository.",
      "pd.includesNote.open": "Everything is in the public repository: code, setup notes and tests. Issues and pull requests are welcome.",
      "pd.includesNote.order": "This is a project enquiry, not a template download. We scope the adaptation, then I build and hand over the source.",
      "pd.includesNote.case": "This is a case study. The full scroll architecture and its code can be built for your own product.",
      "pd.sourceKicker": "Source",
      "pd.publicRepo": "Public repository",
      "pd.sourceMeta": "Documented, tested, and maintained in the open.",
      "pd.viewRepo": "View repository",
      "pd.relatedKicker": "Keep looking",
      "pd.relatedTitle": "More from the archive.",
      "pd.viewCase": "View project",
      "pd.readCase": "Read the case study",
      "pd.ctaKicker": "Make it yours",
      "pd.ctaTitle": "Want this, adapted to your brand?",
      "pd.ctaBody": "Send the product name and what should change. I will reply with scope, timeline and a fixed price — not a discovery call.",
      "pd.startProject": "Start a project",
      "pd.backWork": "Back to all work",
      "pd.footer": "Designed, built and shipped by one person.",
      "pd.developer": "Built by Nima Zare — Full-Stack Developer",
      "pd.flagship": "Flagship",
      "pd.top": "Back to top",
      "pd.services": "Services",
      "pd.resume": "Resume",
      "pd.back": "← All work",
      "pd.price.free": "Free · Open source",
      "pd.price.caseStudy": "Case study",
      "pd.price.request": "Price on request",
      "pd.price.enquiry": "Project enquiry",
      "pd.avail.buy": "Available for purchase",
      "pd.avail.open": "Maintained in public",
      "pd.avail.demo": "Live demo",
      "pd.avail.request": "Available on request",
      "pd.buy": "Buy the source",
      "pd.order": "Order this build",
      "pd.viewSource": "View source",
      "pd.viewDemo": "Open demo",
      "pd.visitLive": "Visit live site",
      "pd.requestCustom": "Request a custom version",
      "pd.type.apps": "Application",
      "pd.type.bots": "Telegram bot",
      "pd.type.games": "Game",
      "pd.type.agents": "AI agent",
      "pd.type.automations": "Automation",
      "pd.type.opensource": "Open source",
      "pd.type.websites": "Website",
      "pd.inc.apps.buy1": "Complete Flutter/Java source with project files",
      "pd.inc.apps.buy2": "Local database schema and seed data",
      "pd.inc.apps.buy3": "Build, signing and release notes",
      "pd.inc.apps.buy4": "One design adaptation pass before delivery",
      "pd.inc.apps.open1": "Full public source on GitHub",
      "pd.inc.apps.open2": "Setup and build instructions",
      "pd.inc.apps.open3": "Database and architecture notes",
      "pd.inc.apps.open4": "Issues answered, pull requests reviewed",
      "pd.inc.web1": "Complete hand-coded HTML / CSS / JavaScript",
      "pd.inc.web2": "Responsive layouts for 390, 768 and 1440",
      "pd.inc.web3": "RTL structure and the full copy deck",
      "pd.inc.web4": "One revision round on the visual system",
      "pd.inc.game1": "Complete project and source files",
      "pd.inc.game2": "Art, audio and configuration where included",
      "pd.inc.game3": "Build/export instructions for the target platform",
      "pd.inc.game4": "One customization pass on the loop or visual theme",
      "pd.inc.bot1": "Bot source with admin commands",
      "pd.inc.bot2": "Database schema and migration notes",
      "pd.inc.bot3": "Deployment guide for a fresh server",
      "pd.inc.bot4": "One configuration pass for your channel or store",
      "pd.inc.os1": "Full repository with history",
      "pd.inc.os2": "README, integration tests and benchmarks",
      "pd.inc.os3": "Architecture notes and extension points",
      "pd.inc.os4": "Issues and pull requests reviewed",
      "pd.inc.case1": "The complete scroll architecture",
      "pd.inc.case2": "Browser mockups and stage choreography",
      "pd.inc.case3": "The same code, adapted to your content",
      "pd.inc.case4": "A walkthrough of how it was built"
    },
    fa: {
      "pd.brand": "استودیوی محصول",
      "pd.preview": "پیش‌نمایش",
      "pd.noteMedia": "رابط واقعی. داده واقعی. بعد از اولین وایرفریم، هیچ ماکاپی در کار نیست.",
      "pd.trustSource": "سورس کامل همراه است",
      "pd.trustPublic": "سورس عمومی در گیت‌هاب",
      "pd.trustOnRequest": "سورس با درخواست",
      "pd.trustSetup": "راهنمای راه‌اندازی، نه حدس",
      "pd.trustCustom": "یک بازطراحی هدیه",
      "pd.whyKicker": "چرا ساخته شده",
      "pd.whyTitle.apps": "یک محصول آماده انتشار، نه یک نمونه اولیه.",
      "pd.whyTitle.websites": "یک فروشگاه که می‌فروشد، نه فقط اسکرول می‌شود.",
      "pd.whyTitle.games": "یک حلقه بازی کامل، آماده انتشار.",
      "pd.whyTitle.bots": "اتوماسیونی که کار دستی را حذف می‌کند.",
      "pd.whyTitle.agents": "عامل هوش مصنوعی که یک جریان کار واقعی را اداره می‌کند.",
      "pd.whyTitle.automations": "جریان‌های کار متصل که بدون شما اجرا می‌شوند.",
      "pd.whyTitle.opensource": "زیرساختی که می‌شود خواند، اجرا کرد و توسعه داد.",
      "pd.bestFor": "مناسب برای",
      "pd.demoKicker": "دموی زنده",
      "pd.demoTitle.apps": "قبل از خرید، محصول را امتحان کنید.",
      "pd.demoTitle.websites": "دمو، خودِ معرفی است.",
      "pd.demoTitle.games": "همین‌جا در مرورگر بازی کنید.",
      "pd.demoTitle.bots": "قبل از استقرار، جریان کار را ببینید.",
      "pd.demoTitle.agents": "قبل از سفارش، کار عامل را ببینید.",
      "pd.demoTitle.automations": "جریان کاری که کارهای تکراری را حذف می‌کند.",
      "pd.demoTitle.opensource": "دمو را اجرا کنید، بعد سورس را بخوانید.",
      "pd.previewKicker": "پیش‌نمایش محصول",
      "pd.noDemoTitle": "محصول، از نزدیک.",
      "pd.openDemo": "دموی کامل",
      "pd.launchDemo": "اجرای دموی تعاملی",
      "pd.launchHint": "همین‌جا باز می‌شود، بدون تب جدید.",
      "pd.loadingDemo": "دمو در حال بارگذاری…",
      "pd.noDemo": "دموی تعاملی با درخواست ارائه می‌شود.",
      "pd.askDemo": "درخواست نمایش",
      "pd.includesKicker": "چه چیزی دریافت می‌کنید",
      "pd.includes.apps": "یک اپ کارآمد، نه یک فایل زیپ از اسکرین‌شات.",
      "pd.includes.websites": "تمام فروشگاه، آماده بازطراحی.",
      "pd.includes.case": "یک فیلم فرایند که برای محصول خودتان بازسازی می‌شود.",
      "pd.includes.games": "بازی کامل، آماده بیلد.",
      "pd.includes.bots": "رباتی که می‌شود مستقر و نگهداری کرد.",
      "pd.includes.agents": "یک عامل کارآمد همراه ابزارها، پرامپت‌ها و لاگ‌ها.",
      "pd.includes.automations": "یک اتوماسیون تست‌شده همراه تلاش مجدد و هشدار.",
      "pd.includes.opensource": "مخزنی که می‌شود خواند و توسعه داد.",
      "pd.includesNote.buy": "بسته خرید علاوه بر مخزن عمومی، شامل تطبیق با برند، استقرار و راهنمای تحویل است.",
      "pd.includesNote.open": "همه‌چیز در مخزن عمومی است: کد، راهنمای راه‌اندازی و تست‌ها. ایشو و پول‌ریکوئست پذیرفته می‌شود.",
      "pd.includesNote.order": "این یک درخواست پروژه است، نه دانلود قالب. دامنه تغییرات را مشخص می‌کنیم، بعد می‌سازم و سورس را تحویل می‌دهم.",
      "pd.includesNote.case": "این یک مطالعه موردی است. معماری کامل اسکرول و کدش برای محصول شما ساخته می‌شود.",
      "pd.sourceKicker": "سورس",
      "pd.publicRepo": "مخزن عمومی",
      "pd.sourceMeta": "مستندشده، تست‌شده و به‌صورت باز نگهداری می‌شود.",
      "pd.viewRepo": "مشاهده مخزن",
      "pd.relatedKicker": "ادامه بده",
      "pd.relatedTitle": "بیشتر از آرشیو.",
      "pd.viewCase": "مشاهده پروژه",
      "pd.readCase": "خواندن مطالعه موردی",
      "pd.ctaKicker": "مال خودتان کنید",
      "pd.ctaTitle": "این را برای برند خودتان می‌خواهید؟",
      "pd.ctaBody": "نام محصول و تغییرات موردنظر را بفرستید. با دامنه کار، زمان‌بندی و قیمت قطعی پاسخ می‌دهم — نه یک جلسه کشف.",
      "pd.startProject": "شروع پروژه",
      "pd.backWork": "بازگشت به همه کارها",
      "pd.footer": "طراحی، ساخت و انتشار توسط یک نفر.",
      "pd.developer": "ساختهٔ نیما زارع — توسعه‌دهنده فول‌استک",
      "pd.flagship": "پرچم‌دار",
      "pd.top": "بازگشت به بالا",
      "pd.services": "خدمات",
      "pd.resume": "رزومه",
      "pd.back": "→ همه کارها",
      "pd.price.free": "رایگان · متن‌باز",
      "pd.price.caseStudy": "مطالعه موردی",
      "pd.price.request": "قیمت با درخواست",
      "pd.price.enquiry": "درخواست پروژه",
      "pd.avail.buy": "آماده خرید",
      "pd.avail.open": "نگهداری در فضای باز",
      "pd.avail.demo": "دموی زنده",
      "pd.avail.request": "با درخواست",
      "pd.buy": "خرید سورس",
      "pd.order": "سفارش ساخت مشابه",
      "pd.viewSource": "مشاهده سورس",
      "pd.viewDemo": "مشاهده دمو",
      "pd.visitLive": "مشاهده سایت",
      "pd.requestCustom": "درخواست نسخه اختصاصی",
      "pd.type.apps": "اپلیکیشن",
      "pd.type.bots": "ربات تلگرام",
      "pd.type.games": "بازی",
      "pd.type.agents": "عامل هوش مصنوعی",
      "pd.type.automations": "اتوماسیون",
      "pd.type.opensource": "متن‌باز",
      "pd.type.websites": "وب‌سایت",
      "pd.inc.apps.buy1": "سورس کامل فلاتر/جاوا همراه فایل‌های پروژه",
      "pd.inc.apps.buy2": "ساختار پایگاه‌داده محلی و داده اولیه",
      "pd.inc.apps.buy3": "راهنمای بیلد، امضا و انتشار",
      "pd.inc.apps.buy4": "یک بازطراحی ظاهری پیش از تحویل",
      "pd.inc.apps.open1": "سورس کامل و عمومی در گیت‌هاب",
      "pd.inc.apps.open2": "راهنمای نصب و بیلد",
      "pd.inc.apps.open3": "توضیح پایگاه‌داده و معماری",
      "pd.inc.apps.open4": "پاسخ به ایشوها و بازبینی پول‌ریکوئست",
      "pd.inc.web1": "کد کامل HTML / CSS / JavaScript",
      "pd.inc.web2": "چیدمان واکنش‌گرا برای ۳۹۰، ۷۶۸ و ۱۴۴۰",
      "pd.inc.web3": "ساختار راست‌چین و متن کامل",
      "pd.inc.web4": "یک دور بازبینی سیستم بصری",
      "pd.inc.game1": "پروژه و فایل‌های سورس کامل",
      "pd.inc.game2": "گرافیک، صدا و تنظیمات در صورت وجود",
      "pd.inc.game3": "راهنمای بیلد و خروجی برای پلتفرم هدف",
      "pd.inc.game4": "یک بازطراحی حلقه بازی یا تم بصری",
      "pd.inc.bot1": "سورس ربات همراه دستورات مدیریت",
      "pd.inc.bot2": "ساختار پایگاه‌داده و راهنمای مهاجرت",
      "pd.inc.bot3": "راهنمای استقرار روی سرور تازه",
      "pd.inc.bot4": "یک تنظیم اختصاصی برای کانال یا فروشگاه شما",
      "pd.inc.os1": "مخزن کامل با تاریخچه",
      "pd.inc.os2": "README، تست‌های یکپارچه و بنچمارک",
      "pd.inc.os3": "توضیح معماری و نقاط توسعه",
      "pd.inc.os4": "بازبینی ایشوها و پول‌ریکوئست‌ها",
      "pd.inc.case1": "معماری کامل اسکرول",
      "pd.inc.case2": "ماکاپ‌های مرورگر و کرئوگرافی مراحل",
      "pd.inc.case3": "همان کد، سازگار با محتوای شما",
      "pd.inc.case4": "توضیح کامل روند ساخت"
    }
  };

  Object.assign(window.I18N.en, EXTRA.en);
  Object.assign(window.I18N.fa, EXTRA.fa);

  function t(key) {
    var d = window.I18N[lang] || window.I18N.en;
    return d[key] !== undefined ? d[key] : (window.I18N.en[key] || key);
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }
  function clip(s, max) {
    s = String(s == null ? "" : s);
    return s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }

  function fmtPrice(price, currency) {
    if (!price || price <= 0) return "";
    var locale = lang === "fa" ? "fa-IR" : "en-US";
    if (currency === "IRT") {
      var n = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(price);
      return lang === "fa" ? n + " تومان" : n + " Toman";
    }
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency", currency: currency || "USD", maximumFractionDigits: 0
      }).format(price);
    } catch (e) { return price + " " + (currency || ""); }
  }

  function isHttp(u) { return typeof u === "string" && /^https?:\/\//i.test(u); }
  function isDemo(u) { return isHttp(u) || (typeof u === "string" && u.indexOf("/static/") === 0); }

  function repoFromUrl(u) {
    if (!isHttp(u)) return null;
    try {
      var url = new URL(u);
      if (!/^(www\.)?github\.com$/i.test(url.hostname)) return null;
      var parts = url.pathname.replace(/^\/+|\/+$/g, "").split("/");
      if (parts.length < 2) return null;
      return { owner: parts[0], name: parts[1].replace(/\.git$/i, ""), label: parts[0] + "/" + parts[1].replace(/\.git$/i, "") };
    } catch (e) { return null; }
  }

  function trustedRepo(repo) {
    return !!repo && PUBLIC_REPOS.indexOf(repo.label.toLowerCase()) !== -1;
  }

  function repoUrl() {
    var repo = repoFromUrl(P.repo_url || "");
    return trustedRepo(repo) ? (P.repo_url || "") : "";
  }

  function sourceUrl() {
    return repoUrl();
  }

  function liveUrl() {
    return isHttp(P.url) && !repoFromUrl(P.url) ? P.url : "";
  }

  function homeHref() { return lang === "en" ? "/en" : "/"; }

  function contactHref() {
    var subject = encodeURIComponent(P.title_en + " — " + t("pd.type." + P.type));
    return (lang === "en" ? "/en/start" : "/start") + "?subject=" + subject;
  }

  function demoHref(p) {
    var item = p || P;
    var href = isDemo(item.demo_url) ? item.demo_url : "";
    if (href.indexOf("/static/demos/") === 0 && href.indexOf("/index.html") > 0) {
      href = href.slice(0, -"index.html".length);
    }
    return href;
  }

  function demoLabel(p) {
    var href = demoHref(p);
    if (!href) return "";
    try {
      var url = new URL(href, location.origin);
      if (url.pathname.indexOf("/static/demos/") === 0) {
        var slug = url.pathname.slice("/static/demos/".length).split("/")[0];
        return "demo-preview/" + slug;
      }
      return url.hostname.replace(/^www\./, "") + (url.pathname !== "/" ? url.pathname : "");
    } catch (e) { return ""; }
  }

  function benefitsFallback() {
    var d = pick("desc");
    var parts = d.split(/[.!?]\s+/).filter(Boolean).slice(0, 3);
    if (parts.length < 3) {
      parts.push(t("pd.trustSource"), t("pd.trustSetup"));
    }
    return parts;
  }

  function pick(field) {
    var v = lang === "fa" ? P[field + "_fa"] : P[field + "_en"];
    return v || P[field + "_en"] || "";
  }

  function copy() {
    var c = (P.copy && P.copy[lang]) || (P.copy && P.copy.en) || {};
    return {
      tagline: c.tagline || "",
      benefits: Array.isArray(c.benefits) && c.benefits.length ? c.benefits : benefitsFallback(),
      best_for: c.best_for || ""
    };
  }

  function priceText() {
    if (P.type === "opensource" && sourceUrl()) return t("pd.price.free");
    if (P.price > 0) return fmtPrice(P.price, P.currency);
    if (P.demo_only) return t("pd.price.caseStudy");
    if (sourceUrl()) return t("pd.price.free");
    if (P.buyable) return t("pd.price.request");
    return t("pd.price.enquiry");
  }

  function availabilityText() {
    if (P.price > 0 || P.buyable) return t("pd.avail.buy");
    if (sourceUrl()) return t("pd.avail.open");
    if (demoHref()) return t("pd.avail.demo");
    return t("pd.avail.request");
  }

  function includeList() {
    if (P.type === "websites") {
      return P.demo_only
        ? [t("pd.inc.case1"), t("pd.inc.case2"), t("pd.inc.case3"), t("pd.inc.case4")]
        : [t("pd.inc.web1"), t("pd.inc.web2"), t("pd.inc.web3"), t("pd.inc.web4")];
    }
    if (P.type === "apps") {
      if (P.buyable || P.price > 0) {
        return [t("pd.inc.apps.buy1"), t("pd.inc.apps.buy2"), t("pd.inc.apps.buy3"), t("pd.inc.apps.buy4")];
      }
      if (sourceUrl()) {
        return [t("pd.inc.apps.open1"), t("pd.inc.apps.open2"), t("pd.inc.apps.open3"), t("pd.inc.apps.open4")];
      }
      return [t("pd.trustOnRequest"), t("pd.trustSetup")];
    }
    if (P.type === "games") {
      return [t("pd.inc.game1"), t("pd.inc.game2"), t("pd.inc.game3"), t("pd.inc.game4")];
    }
    if (P.type === "agents" || P.type === "automations") {
      return [t("pd.inc.bot1"), t("pd.inc.bot2"), t("pd.inc.bot3"), t("pd.inc.bot4")];
    }
    if (P.type === "bots") {
      return [t("pd.inc.bot1"), t("pd.inc.bot2"), t("pd.inc.bot3"), t("pd.inc.bot4")];
    }
    return sourceUrl()
      ? [t("pd.inc.os1"), t("pd.inc.os2"), t("pd.inc.os3"), t("pd.inc.os4")]
      : [t("pd.trustOnRequest"), t("pd.trustSetup")];
  }

  function includesNote() {
    if (P.type === "websites" && P.demo_only) return t("pd.includesNote.case");
    if (P.type !== "opensource" && (P.buyable || P.price > 0)) return t("pd.includesNote.buy");
    if (sourceUrl()) return t("pd.includesNote.open");
    return t("pd.includesNote.order");
  }

  function actionsMarkup() {
    var out = [];
    var demo = demoHref();
    var source = sourceUrl();
    var live = liveUrl();
    var caseStudy = P.case_study || "";
    var buyable = !!P.buyable && P.type !== "opensource";

    function add(href, label, cls, icon) {
      var newTab = /^https?:/i.test(href) || href.indexOf("/static/demos/") === 0;
      out.push(
        '<a class="pd-btn ' + cls + '" href="' + esc(href) + '"' +
        (newTab ? ' target="_blank" rel="noopener"' : "") + ">" +
        "<span>" + esc(label) + "</span>" +
        (icon ? '<span class="pd-btn-arrow" aria-hidden="true">' + icon + "</span>" : "") +
        "</a>"
      );
    }

    if (P.type === "opensource") {
      if (source) add(source, t("pd.viewSource"), "pd-btn-primary", "↗");
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-ghost", "↗");
      if (!source) add(contactHref(), t("pd.requestCustom"), "pd-btn-primary", "↗");
      return out.join("");
    }

    if (P.type === "websites") {
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-primary", "↗");
      if (caseStudy) add(caseStudy, t("pd.readCase"), "pd-btn-ghost", "›");
      if (source) add(source, t("pd.viewSource"), "pd-btn-ghost", "↗");
      if (live) add(live, t("pd.visitLive"), "pd-btn-ghost", "↗");
      add(contactHref(), t("pd.order"), "pd-btn-ghost", "↗");
      return out.join("");
    }

    if (P.type === "bots") {
      if (source) add(source, t("pd.viewSource"), "pd-btn-primary", "↗");
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-ghost", "↗");
      if (caseStudy) add(caseStudy, t("pd.readCase"), "pd-btn-ghost", "›");
      if (P.buyable || P.price > 0) add(contactHref(), t("pd.buy"), "pd-btn-primary", "↗");
      else add(contactHref(), t("pd.requestCustom"), "pd-btn-quiet", "");
      return out.join("");
    }

    if (buyable) {
      add(contactHref(), t("pd.buy"), "pd-btn-primary", "↗");
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-ghost", "↗");
      if (source) add(source, t("pd.viewSource"), "pd-btn-ghost", "↗");
    } else if (source) {
      add(source, t("pd.viewSource"), "pd-btn-primary", "↗");
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-ghost", "↗");
      add(contactHref(), t("pd.requestCustom"), "pd-btn-quiet", "");
    } else {
      add(contactHref(), P.type === "games" ? t("pd.order") : t("pd.requestCustom"), "pd-btn-primary", "↗");
      if (demo) add(demo, t("pd.viewDemo"), "pd-btn-ghost", "↗");
    }
    if (caseStudy) add(caseStudy, t("pd.readCase"), "pd-btn-ghost", "›");
    return out.join("");
  }

  function relatedMarkup() {
    var items = P.related || [];
    if (!items.length) return "";
    return items.map(function (r) {
      var title = lang === "fa" ? (r.title_fa || r.title_en) : r.title_en;
      var desc = lang === "fa" ? (r.desc_fa || r.desc_en) : r.desc_en;
      var href = homeHref() + "/p/" + P.type + "/" + r.id;
      var img = r.image || "/static/icons/og-image.png";
      return '<a class="pd-related-card" href="' + esc(href) + '">' +
        '<span class="pd-related-media"><img src="' + esc(img) + '" alt="' + esc(title) +
        '" loading="lazy" width="640" height="400"></span>' +
        '<span class="pd-related-body">' +
          '<span class="pd-related-type">' + esc(t("pd.type." + P.type)) + "</span>" +
          "<b>" + esc(title) + "</b>" +
          "<p>" + esc(clip(desc, 92)) + "</p>" +
          '<span class="pd-related-cta"><span>' + esc(t("pd.viewCase")) + "</span><span>↗</span></span>" +
        "</span>" +
        "</a>";
    }).join("");
  }

  var demoLoaded = false;

  function render() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "fa" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-opt").forEach(function (node) {
      node.classList.toggle("on", node.getAttribute("data-lang") === lang);
    });

    var title = pick("title");
    var desc = pick("desc");
    var c = copy();
    var demo = demoHref();
    var source = sourceUrl();
    var demoKind = P.demo_kind === "live" ? "live" : "prototype";
    var typeLabel = (P.type === "opensource" && !source)
      ? t("pd.type.project")
      : t("pd.type." + P.type);
    if (P.flagship) typeLabel += " · " + t("pd.flagship");

    document.title = title + " — " + (title.length <= 63 ? "Nima Zare" : "Nima");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", clip(desc, 158));

    document.querySelectorAll(".pd-brand").forEach(function (a) { a.href = homeHref(); });
    var devHref = (lang === "en" ? "/en" : "") + "/about";
    document.querySelectorAll(".pd-dev-link").forEach(function (a) { a.href = devHref; });
    var back = el("pd-back");
    if (back) {
      back.href = homeHref();
      back.textContent = t("pd.back");
    }
    var langBtn = el("lang-switch");
    if (langBtn) {
      langBtn.setAttribute("aria-label", lang === "fa"
        ? "تغییر زبان — فا / EN"
        : "Switch language — EN / فا");
    }

    el("pd-badge").textContent = typeLabel;
    el("pd-title").textContent = title;
    el("pd-tagline").textContent = c.tagline;
    el("pd-tagline").hidden = !c.tagline;
    el("pd-desc").textContent = desc;
    el("pd-price").textContent = priceText();
    el("pd-availability").textContent = availabilityText();

    var note = el("pd-media-note-text");
    if (note) {
      note.textContent = t("pd.noteMedia." + demoKind);
      if (note.parentNode) note.parentNode.hidden = !demo;
    }
    var demoKindBadge = el("pd-demo-kind");
    if (demoKindBadge && demoKindBadge.lastElementChild) {
      demoKindBadge.lastElementChild.textContent = t("pd.demoKind." + demoKind);
    }

    var trust = el("pd-trust");
    if (trust) {
      var sourceLabel = source ? t("pd.trustPublic") : t("pd.trustOnRequest");
      trust.innerHTML =
        "<div><b>01</b><span>" + esc(sourceLabel) + "</span></div>" +
        "<div><b>02</b><span>" + esc(t("pd.trustSetup")) + "</span></div>" +
        "<div><b>03</b><span>" + esc(t("pd.trustCustom")) + "</span></div>";
    }

    el("pd-actions").innerHTML = actionsMarkup();

    var mediaUrl = el("pd-media-url");
    if (mediaUrl) {
      mediaUrl.textContent = demo
        ? demoLabel()
        : (source ? repoFromUrl(source).label : "project-preview/" + P.type + "/" + P.id);
    }
    var caption = el("pd-media-caption");
    if (caption) caption.textContent = typeLabel + " · " + (P.tech || "").split("·")[0].trim();
    var code = el("pd-media-code");
    if (code) {
      code.textContent = P.demo_only
        ? "CASE STUDY"
        : ((P.buyable || P.price > 0) ? "FOR SALE" : "SHIPPED");
    }

    var mediaScreen = el("pd-media-screen");
    if (mediaScreen) {
      mediaScreen.innerHTML = P.image
        ? '<img src="' + esc(P.image) + '" alt="' + esc(title) + '" width="1200" height="675">'
        : '<img src="/static/icons/og-image.png" alt="" width="1200" height="675">';
    }

    /* why */
    var why = el("pd-why");
    if (why) {
      why.hidden = !c.benefits.length && !c.best_for;
      var whyKey = (P.type === "opensource" && !source) ? "pd.whyTitle.project" : "pd.whyTitle." + P.type;
      el("pd-why-title").textContent = t(whyKey);
      el("pd-benefits").innerHTML = c.benefits.map(function (b, i) {
        return "<li><b>" + ("0" + (i + 1)).slice(-2) + "</b><span>" + esc(b) + "</span></li>";
      }).join("");
      el("pd-best-for").textContent = c.best_for;
      el("pd-best-for").parentNode.hidden = !c.best_for;
    }

    /* demo */
    var demoSection = el("pd-demo");
    var demoTitle = el("pd-demo-title");
    if (demoTitle) {
      demoTitle.textContent = demo
        ? t(P.type === "opensource" && !source ? "pd.demoTitle.project" : "pd.demoTitle." + P.type)
        : t("pd.noDemoTitle");
    }
    var demoKicker = el("pd-demo-kicker");
    if (demoKicker) {
      demoKicker.textContent = demo
        ? t(demoKind === "live" ? "pd.demoKicker" : "pd.prototypeKicker")
        : t("pd.previewKicker");
    }
    if (demoSection) demoSection.classList.toggle("no-demo", !demo);
    var demoOpen = el("pd-demo-open");
    if (demoOpen) {
      demoOpen.hidden = !demo;
      if (demo) demoOpen.href = demo;
    }
    var demoShell = el("pd-demo-shell");
    var demoStage = el("pd-demo-stage");
    var poster = el("pd-demo-poster");
    if (poster) {
      poster.src = P.image || "/static/icons/og-image.png";
      poster.alt = title;
      poster.width = 1200;
      poster.height = 675;
    }
    var demoBar = document.querySelector(".pd-demo-bar");
    if (demoBar) demoBar.hidden = !demo;
    var play = el("pd-demo-play");
    var empty = el("pd-demo-empty");
    if (play) play.hidden = !demo;
    if (empty) empty.hidden = !!demo;
    if (demoShell) demoShell.classList.toggle("no-demo", !demo);
    if (demo) {
      el("pd-demo-url").textContent = demoLabel();
      if (!demoLoaded && demoStage && !demoStage.querySelector("iframe")) {
        // Keep the poster until the visitor asks for the interactive version.
        demoStage.classList.remove("playing");
      }
    } else {
      demoSection.classList.add("is-empty");
    }

    /* includes */
    el("pd-includes-title").textContent = P.demo_only
      ? t("pd.includes.case")
      : (P.type === "opensource" && !source ? t("pd.includes.project") : t("pd.includes." + P.type));
    el("pd-includes-note").textContent = includesNote();
    el("pd-includes").innerHTML = includeList().map(function (x, i) {
      return "<li><b>" + ("0" + (i + 1)).slice(-2) + "</b><span>" + esc(x) + "</span></li>";
    }).join("");

    /* source */
    var sourceSection = el("pd-source");
    var sourceLink = el("pd-source-link");
    var sourceFallback = el("pd-source-fallback");
    var repo = repoFromUrl(P.repo_url || "");
    var trusted = trustedRepo(repo);
    if (sourceSection) sourceSection.hidden = false;
    if (trusted) {
      if (sourceLink) {
        sourceLink.hidden = false;
        sourceLink.href = source;
        sourceLink.setAttribute("aria-label", t("pd.viewRepo") + ": " + repo.label);
      }
      if (sourceFallback) sourceFallback.hidden = true;
      el("pd-source-repo").textContent = repo.label;
      el("pd-source-meta").textContent = t("pd.sourceMeta");
    } else {
      if (sourceLink) {
        sourceLink.hidden = true;
        sourceLink.removeAttribute("href");
      }
      if (sourceFallback) sourceFallback.hidden = false;
    }

    /* related */
    var relatedSection = el("pd-related");
    var relatedGrid = el("pd-related-grid");
    if (relatedGrid) {
      var markup = relatedMarkup();
      relatedGrid.innerHTML = markup;
      relatedSection.hidden = !markup;
    }

    /* cta */
    var primary = el("pd-cta-primary");
    if (primary) {
      primary.href = contactHref();
      primary.querySelector("[data-i18n]").textContent = t("pd.startProject");
    }
    var secondary = el("pd-cta-secondary");
    if (secondary) secondary.href = homeHref();

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var val = t(key);
      if (val !== key) node.textContent = val;
    });

    var servicesLink = el("pd-services-link");
    if (servicesLink) servicesLink.href = homeHref() + "/capabilities";
    var resumeLink = el("pd-resume-link");
    if (resumeLink) {
      resumeLink.href = lang === "en"
        ? "/static/docs/Nima-Zare-Resume-EN-2026.pdf"
        : "/static/docs/Nima-Zare-Resume-FA-2026.pdf";
    }
    document.querySelectorAll("[data-legal-route]").forEach(function (node) {
      var route = node.getAttribute("data-legal-route") || "";
      node.href = (lang === "en" ? "/en" : "") + route;
    });
    if (window.NIMA_THEME && window.NIMA_THEME.sync) window.NIMA_THEME.sync();
    if (el("year")) el("year").textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------- interactions */

  var playBtn = el("pd-demo-play");
  if (playBtn) {
    playBtn.addEventListener("click", function () {
      var demo = demoHref();
      var stage = el("pd-demo-stage");
      if (!demo || !stage) return;
      var iframe = document.createElement("iframe");
      iframe.src = demo;
      iframe.title = pick("title") + " — interactive demo";
      iframe.loading = "eager";
      iframe.allow = "fullscreen; autoplay; clipboard-write; camera; microphone";
      iframe.addEventListener("load", function () {
        stage.classList.add("playing");
        demoLoaded = true;
        var loader = el("pd-demo-loading");
        if (loader) loader.hidden = true;
      });
      stage.appendChild(iframe);
      playBtn.hidden = true;
      var loading = el("pd-demo-loading");
      if (loading) loading.hidden = false;
    });
  }

  var langBtn = el("lang-switch");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      lang = lang === "en" ? "fa" : "en";
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
      var m = location.pathname.match(/^(?:\/en)?(\/p\/[^/]+\/\d+)$/);
      if (m) {
        try {
          history.replaceState(null, "", (lang === "en" ? "/en" : "") + m[1]);
        } catch (e) { /* ignore */ }
      }
      render();
    });
  }

  var topbar = el("pd-topbar");
  var progress = el("pd-progress");
  function onScroll() {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 12);
    if (progress) {
      var total = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* pointer tilt on the product cover + a soft light that follows the cursor */
  var media = el("pd-media");
  var glow = el("pd-cursor-glow");
  var reduce = false, fine = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fine = window.matchMedia("(pointer: fine)").matches;
  } catch (e) { /* ignore */ }
  if (glow && fine && !reduce) {
    document.addEventListener("pointermove", function (event) {
      glow.style.setProperty("--mx", event.clientX + "px");
      glow.style.setProperty("--my", event.clientY + "px");
      glow.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      glow.style.opacity = "0";
    }, { passive: true });
  }
  if (media && fine && !reduce) {
    media.addEventListener("pointermove", function (event) {
      var r = media.getBoundingClientRect();
      var px = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width));
      var py = Math.min(1, Math.max(0, (event.clientY - r.top) / r.height));
      media.style.setProperty("--rx", ((0.5 - py) * 3.2).toFixed(2) + "deg");
      media.style.setProperty("--ry", ((px - 0.5) * 3.2).toFixed(2) + "deg");
    }, { passive: true });
    media.addEventListener("pointerleave", function () {
      media.style.setProperty("--rx", "0deg");
      media.style.setProperty("--ry", "0deg");
    });
  }

  /* reveal sections */
  var reveals = document.querySelectorAll(".pd-reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    reveals.forEach(function (node) { io.observe(node); });
  } else {
    reveals.forEach(function (node) { node.classList.add("in"); });
  }

  render();
})();

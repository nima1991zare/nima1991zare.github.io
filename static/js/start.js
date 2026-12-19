(function () {
  "use strict";

  var root = document.documentElement;
  var lang = (root.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  var isFa = lang === "fa";
  var form = document.getElementById("start-form");
  var current = 1;
  var selectedService = "";

  function $(id) { return document.getElementById(id); }
  function meta(name) {
    var node = document.querySelector('meta[name="' + name + '"]');
    return node ? (node.getAttribute("content") || "") : "";
  }
  var STATIC_SITE = meta("nima-mode") === "static";

  document.querySelectorAll("[data-fa]").forEach(function (node) {
    if (isFa) node.textContent = node.getAttribute("data-fa");
  });
  document.querySelectorAll("option[data-fa]").forEach(function (node) {
    if (isFa) node.textContent = node.getAttribute("data-fa");
  });

  document.querySelectorAll("[data-home-link]").forEach(function (a) {
    a.href = (isFa ? "/" : "/en") + "#work";
  });
  document.querySelectorAll("[data-home-root]").forEach(function (a) {
    a.href = isFa ? "/" : "/en";
  });
  var langLink = $("start-lang");
  if (langLink) {
    // Keep the visible order conventional in both directions.
    langLink.href = isFa ? "/en/start" : "/start";
    langLink.innerHTML = isFa ? "<span>EN</span> / <span>فا</span>" : "<span>EN</span> / <span>فا</span>";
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

  try {
    var subject = new URLSearchParams(location.search).get("subject");
    if (subject) {
      var title = $("s-title");
      var desc = $("s-desc");
      if (title) title.value = subject;
      if (desc) desc.value = (isFa ? "درخواست درباره " : "Enquiry about ") + subject + ".";
    }
  } catch (e) { /* ignore */ }

  function serviceLabel(value) {
    var labels = {
      web: isFa ? "سایت و فروشگاه" : "Website / store",
      app: isFa ? "وب‌اپ و داشبورد" : "Web app / dashboard",
      system: isFa ? "سیستم شرکت" : "Company system",
      automation: isFa ? "اتوماسیون و ربات" : "Automation / bot",
      excel: isFa ? "اکسل و داده" : "Excel / data",
      academic: isFa ? "پروژه دانشگاهی" : "University project"
    };
    return labels[value] || value;
  }

  document.querySelectorAll(".service-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".service-pick").forEach(function (b) { b.classList.remove("on"); });
      btn.classList.add("on");
      selectedService = btn.getAttribute("data-value");
      var err = $("step-error");
      if (err) err.textContent = "";
    });
  });

  function show(step) {
    current = step;
    document.querySelectorAll(".start-step").forEach(function (s) {
      s.classList.toggle("on", Number(s.getAttribute("data-step")) === step);
    });
    document.querySelectorAll("[data-meter]").forEach(function (m) {
      m.classList.toggle("on", Number(m.getAttribute("data-meter")) <= step);
    });
    var back = $("start-back");
    var next = $("start-next");
    var submit = $("start-submit");
    if (back) back.hidden = step === 1;
    if (next) next.hidden = step === 4;
    if (submit) submit.hidden = step !== 4;
    if (step === 4) summary();
  }

  function summary() {
    var title = ($("s-title") && $("s-title").value.trim()) || (isFa ? "بدون عنوان" : "Untitled");
    var desc = ($("s-desc") && $("s-desc").value.trim()) || "—";
    var budget = $("s-budget") ? $("s-budget").value : "";
    var timeline = $("s-timeline") ? $("s-timeline").value : "";
    var name = ($("s-name") && $("s-name").value.trim()) || "—";
    var email = ($("s-email") && $("s-email").value.trim()) || "—";
    var phone = ($("s-phone") && $("s-phone").value.trim()) || "—";
    var pref = $("s-pref") ? $("s-pref").value : "";
    var rows = [
      [isFa ? "خدمت" : "Service", serviceLabel(selectedService)],
      [isFa ? "پروژه" : "Project", title],
      [isFa ? "توضیح" : "Brief", desc],
      [isFa ? "بودجه" : "Budget", budget || "—"],
      [isFa ? "زمان‌بندی" : "Timeline", timeline || "—"],
      [isFa ? "نام" : "Name", name],
      [isFa ? "ایمیل" : "Email", email],
      [isFa ? "تماس" : "Phone", phone],
      [isFa ? "پاسخ" : "Reply via", pref]
    ];
    var box = $("start-summary");
    if (box) {
      box.innerHTML = rows.map(function (r) {
        return "<div><span>" + r[0] + "</span><b dir=\"auto\">" + String(r[1]).replace(/[<>&]/g, function (c) {
          return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c];
        }) + "</b></div>";
      }).join("");
    }
  }

  $("start-next").addEventListener("click", function () {
    if (current === 1 && !selectedService) {
      var e1 = $("step-error");
      if (e1) e1.textContent = isFa ? "یک گزینه را انتخاب کنید." : "Choose one option.";
      return;
    }
    if (current === 2 && (!$("s-desc").value.trim() || $("s-desc").value.trim().length < 10)) {
      var e2 = $("step-error-2");
      if (e2) e2.textContent = isFa ? "حداقل یک توضیح کوتاه بنویسید." : "Add a short description.";
      return;
    }
    if (current === 3) {
      var name = $("s-name").value.trim();
      var email = $("s-email").value.trim();
      var phone = $("s-phone").value.trim();
      var e3 = $("step-error-3");
      if (!name || (!email && !phone)) {
        if (e3) e3.textContent = isFa ? "نام و یک راه ارتباطی لازم است." : "Name and one contact method are required.";
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (e3) e3.textContent = isFa ? "ایمیل معتبر نیست." : "That email address looks invalid.";
        return;
      }
      if (e3) e3.textContent = "";
    }
    show(Math.min(4, current + 1));
  });

  $("start-back").addEventListener("click", function () { show(Math.max(1, current - 1)); });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (current !== 4) return;
    var submit = $("start-submit");
    var subject = "Project request — " + serviceLabel(selectedService) + " — " + (($("s-title") && $("s-title").value.trim()) || "new brief");
    var body = [
      "Service: " + serviceLabel(selectedService),
      "Project: " + (($("s-title") && $("s-title").value.trim()) || "—"),
      "Brief: " + (($("s-desc") && $("s-desc").value.trim()) || "—"),
      "Budget: " + (($("s-budget") && $("s-budget").value) || "—"),
      "Timeline: " + (($("s-timeline") && $("s-timeline").value) || "—"),
      "Reply via: " + (($("s-pref") && $("s-pref").value) || "—")
    ].join("\n");
    if (STATIC_SITE) {
      var digits = meta("nima-static-whatsapp").replace(/\D/g, "");
      var mail = meta("nima-static-email");
      var contact = [
        "Name: " + $("s-name").value.trim(),
        $("s-email").value.trim() ? "Email: " + $("s-email").value.trim() : "",
        $("s-phone").value.trim() ? "Phone: " + $("s-phone").value.trim() : ""
      ].filter(Boolean).join("\n");
      var full = subject + "\n\n" + body + "\n" + contact;
      var waHref = digits ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(full) : "";
      if (waHref) {
        var trigger = document.createElement("a");
        trigger.href = waHref;
        trigger.target = "_blank";
        trigger.rel = "noopener";
        trigger.style.display = "none";
        document.body.appendChild(trigger);
        trigger.click();
        document.body.removeChild(trigger);
      }
      var note = $("step-error-4");
      if (note) {
        note.textContent = "";
        note.appendChild(document.createTextNode(isFa
          ? "این نسخه استاتیک گیت‌هاب است و فرم خودکار ارسال نمی‌شود. خلاصه درخواست در واتس‌اپ باز شد؛ اگر باز نشد: "
          : "Static GitHub Pages copy — the form can't send by itself. Your brief opened in WhatsApp; if nothing opened: "));
        if (waHref) {
          var waAnchor = document.createElement("a");
          waAnchor.href = waHref;
          waAnchor.target = "_blank";
          waAnchor.rel = "noopener";
          waAnchor.textContent = isFa ? "باز کردن واتس‌اپ" : "Open WhatsApp";
          note.appendChild(waAnchor);
          if (mail) note.appendChild(document.createTextNode(isFa ? " یا ایمیل به " : " or email "));
        }
        if (mail) {
          var mailAnchor = document.createElement("a");
          mailAnchor.href = "mailto:" + mail + "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(full);
          mailAnchor.textContent = mail;
          note.appendChild(mailAnchor);
        }
      }
      return;
    }
    if (submit) submit.disabled = true;
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: $("s-name").value.trim(),
        email: $("s-email").value.trim(),
        phone: $("s-phone").value.trim(),
        subject: subject,
        message: body
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("send failed");
      var success = $("start-success");
      if (success) success.hidden = false;
      var nav = $("start-nav");
      if (nav) nav.hidden = true;
      var summaryBox = $("start-summary");
      if (summaryBox) summaryBox.hidden = true;
      var step = document.querySelector('.start-step[data-step="4"]');
      if (step) {
        var h2 = step.querySelector("h2");
        var kicker = step.querySelector(".step-kicker");
        if (h2) h2.hidden = true;
        if (kicker) kicker.hidden = true;
      }
      if (submit) submit.hidden = true;
    }).catch(function () {
      var e4 = $("step-error-4");
      if (e4) e4.textContent = isFa
        ? "ارسال نشد. لطفاً مستقیم ایمیل بزنید: nima1991zare@gmail.com"
        : "Could not send. Please email directly: nima1991zare@gmail.com";
      if (submit) submit.disabled = false;
    });
  });

  show(1);
})();

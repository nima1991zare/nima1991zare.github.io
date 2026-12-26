/* Built by Nima Zare - https://nimabuild.podu.dev/ */
/* Project Brief Agent (مشاور پروژه)
   Five short questions, an instant budget-friendly estimate from the published
   service tracks, then the brief is saved to the studio inbox + Telegram.
   On the static GitHub Pages copy (where the FastAPI backend may be blocked),
   it falls back to WhatsApp / Telegram / email with the prepared brief. */
(function () {
  "use strict";

  var SERVICES = ["web", "app", "system", "automation", "excel", "academic"];
  var SCOPES = ["starter", "standard", "complex"];
  var ADDONS = ["admin", "payment", "auth", "bilingual", "integration", "ai"];
  var TIMELINES = ["asap", "2-4w", "1-2m", "flexible"];

  /* Keep these numbers aligned with app/brief_agent.py */
  var PRICING = {
    web: { min: 4900000, max: 9900000 },
    app: { min: 4900000, max: 12900000 },
    system: { min: 9900000, max: 22900000 },
    automation: { min: 4900000, max: 11900000 },
    excel: { min: 1900000, max: 4900000 },
    academic: { min: 1500000, max: 4900000 }
  };
  var SCOPE_FACTOR = { starter: 1.0, standard: 1.45, complex: 2.0 };
  var ADDON_PRICE = {
    admin: 1900000, payment: 1500000, auth: 1900000,
    bilingual: 900000, integration: 1500000, ai: 2900000
  };
  var DEFAULT_WHATSAPP = "https://wa.me/989176057349";
  var DEFAULT_TELEGRAM = "https://t.me/nima1991_bot";
  var DEFAULT_EMAIL = "nima1991zare@gmail.com";
  var TOTAL_STEPS = 5;

  function detectLang() {
    return (document.documentElement.lang || "fa").toLowerCase().indexOf("en") === 0 ? "en" : "fa";
  }

  function makeAgent(mount) {
    var lang = detectLang();
    var step = 1;
    var state = {
      service: "", scope: "", title: "", description: "",
      addons: [], timeline: "flexible",
      name: "", email: "", phone: "",
      result: null, mode: "", busy: false, status: ""
    };
    var consentSource = mount.querySelector(".ba-consent-source");
    var consentNodes = consentSource ? Array.prototype.slice.call(consentSource.children) : [];
    if (consentSource && consentSource.parentNode) consentSource.parentNode.removeChild(consentSource);

    function tr(key, vars) {
      var dict = (window.I18N && window.I18N[lang]) || {};
      var val = dict[key];
      if (!val) {
        var en = (window.I18N && window.I18N.en) || {};
        val = en[key] || key;
      }
      return String(val).replace(/\{(\w+)\}/g, function (_, k) {
        return vars && vars[k] != null ? vars[k] : "";
      });
    }

    function esc(value) {
      return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

    function serviceLabel(key) { return tr("brief.service." + key); }
    function scopeLabel(key) { return tr("brief.scope." + key); }
    function addonLabel(key) { return tr("brief.addon." + key); }
    function timelineLabel(key) { return tr("brief.timeline." + key); }

    function estimate() {
      if (!state.service || !PRICING[state.service]) return null;
      var base = PRICING[state.service];
      var factor = SCOPE_FACTOR[state.scope || "starter"] || 1;
      var extra = 0;
      state.addons.forEach(function (k) { extra += ADDON_PRICE[k] || 0; });
      var low = Math.floor((base.min * factor + extra) / 100000) * 100000;
      var high = Math.ceil((base.max * factor + extra) / 100000) * 100000;
      if (high < low) high = low;
      var sep = lang === "fa" ? " تا " : "–";
      return {
        min: low, max: high,
        label: low.toLocaleString("en-US") + sep + high.toLocaleString("en-US") +
          (lang === "fa" ? " تومان" : " Toman")
      };
    }

    function siteSetting(key, fallback) {
      var inline = document.getElementById("content-data");
      if (inline) {
        try {
          var data = JSON.parse(inline.textContent || "{}");
          if (data.settings && data.settings[key]) return data.settings[key];
        } catch (e) { /* ignore */ }
      }
      var meta = document.querySelector('meta[name="nima-static-' + key + '"]');
      if (meta && meta.getAttribute("content")) return meta.getAttribute("content");
      return fallback;
    }

    function handoffUrls() {
      var wa = siteSetting("whatsapp", DEFAULT_WHATSAPP) || DEFAULT_WHATSAPP;
      if (/^\+?\d+$/.test(wa)) wa = "https://wa.me/" + wa.replace(/\D/g, "");
      if (!/^https?:\/\//.test(wa)) wa = DEFAULT_WHATSAPP;
      return { whatsapp: wa, telegram: DEFAULT_TELEGRAM, email: siteSetting("email", DEFAULT_EMAIL) || DEFAULT_EMAIL };
    }

    function briefText(est) {
      var rows = [
        "Project Brief — NIMA",
        tr("brief.service") + ": " + serviceLabel(state.service),
        tr("brief.scope") + ": " + scopeLabel(state.scope || "starter"),
        state.title ? "Project: " + state.title : "",
        "Description: " + state.description,
        tr("brief.addons") + ": " + (state.addons.length ? state.addons.map(addonLabel).join("، ") : tr("brief.none")),
        tr("brief.timeline") + ": " + timelineLabel(state.timeline),
        tr("brief.estimateRange") + ": " + (est ? est.label : "—"),
        "Name: " + state.name,
        "Email: " + (state.email || "—"),
        "Phone: " + (state.phone || "—")
      ];
      return rows.filter(Boolean).join("\n");
    }

    function setLang(next) {
      if (next !== "fa" && next !== "en") return;
      if (next === lang) return;
      lang = next;
      render();
    }

    function readInputs() {
      var title = mount.querySelector('[data-ba-field="title"]');
      var desc = mount.querySelector('[data-ba-field="description"]');
      var name = mount.querySelector('[data-ba-field="name"]');
      var email = mount.querySelector('[data-ba-field="email"]');
      var phone = mount.querySelector('[data-ba-field="phone"]');
      if (title) state.title = title.value;
      if (desc) state.description = desc.value;
      if (name) state.name = name.value;
      if (email) state.email = email.value;
      if (phone) state.phone = phone.value;
    }

    function setStatus(message) {
      state.status = message || "";
      var node = mount.querySelector(".ba-status");
      if (node) {
        node.textContent = state.status;
        node.classList.toggle("bad", !!state.status);
      }
    }

    function paint() {
      var est = estimate();
      var stepLabel = mount.querySelector("[data-ba='step']");
      if (stepLabel) stepLabel.textContent = tr("brief.step", { n: step });
      var estVal = mount.querySelector("[data-ba='estValue']");
      var estBox = mount.querySelector(".ba-estimate");
      if (estVal) {
        estVal.textContent = est ? est.label : tr("brief.estimateEmpty");
        estBox.classList.toggle("empty", !est);
      }
      mount.querySelectorAll(".ba-progress span").forEach(function (dot, i) {
        dot.classList.toggle("on", i + 1 <= step);
        dot.classList.toggle("done", i + 1 < step);
      });
      mount.querySelectorAll(".ba-step").forEach(function (node) {
        node.classList.toggle("on", Number(node.getAttribute("data-ba-step")) === step && !state.mode);
      });
      mount.querySelectorAll("[data-service]").forEach(function (btn) {
        btn.classList.toggle("on", btn.getAttribute("data-service") === state.service);
        btn.setAttribute("aria-pressed", btn.getAttribute("data-service") === state.service ? "true" : "false");
      });
      mount.querySelectorAll("[data-scope]").forEach(function (btn) {
        btn.classList.toggle("on", btn.getAttribute("data-scope") === state.scope);
        btn.setAttribute("aria-pressed", btn.getAttribute("data-scope") === state.scope ? "true" : "false");
      });
      mount.querySelectorAll("[data-addon]").forEach(function (btn) {
        var on = state.addons.indexOf(btn.getAttribute("data-addon")) !== -1;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      mount.querySelectorAll("[data-addon]").forEach(function (btn) {
        var on = state.addons.indexOf(btn.getAttribute("data-addon")) !== -1;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      mount.querySelectorAll("[data-timeline]").forEach(function (btn) {
        btn.classList.toggle("on", btn.getAttribute("data-timeline") === state.timeline);
        btn.setAttribute("aria-pressed", btn.getAttribute("data-timeline") === state.timeline ? "true" : "false");
      });
      var back = mount.querySelector("[data-ba-back]");
      var next = mount.querySelector("[data-ba-next]");
      var submit = mount.querySelector("[data-ba-submit]");
      if (back) back.hidden = state.mode || step === 1;
      if (next) next.hidden = state.mode || step === TOTAL_STEPS;
      if (submit) submit.hidden = state.mode || step !== TOTAL_STEPS;
      if (submit) submit.disabled = state.busy;
      if (next) next.disabled = state.busy;
      var formWrap = mount.querySelector(".ba-form-wrap");
      var result = mount.querySelector(".ba-result");
      if (formWrap) formWrap.hidden = !!state.mode;
      if (result) result.hidden = !state.mode;
      if (state.mode) renderResult(result, est);
      // summary on step 5
      var summary = mount.querySelector(".ba-summary");
      if (summary) summary.innerHTML = summaryHtml(est);
      // consent labels language
      consentNodes.forEach(function (node) {
        node.querySelectorAll("[data-en][data-fa]").forEach(function (el) {
          var value = el.getAttribute("data-" + lang);
          if (value) el.textContent = value;
        });
      });
      var status = mount.querySelector(".ba-status");
      if (status) {
        status.textContent = state.status || "";
        status.classList.toggle("bad", !!state.status);
      }
    }

    function summaryHtml(est) {
      var rows = [
        [tr("brief.service"), serviceLabel(state.service)],
        [tr("brief.scope"), scopeLabel(state.scope || "starter")],
        [tr("brief.addons"), state.addons.length ? state.addons.map(addonLabel).join(" · ") : tr("brief.none")],
        [tr("brief.timeline"), timelineLabel(state.timeline)],
        [tr("brief.estimateRange"), est ? est.label : "—"]
      ];
      return rows.map(function (r) {
        return '<div class="ba-sum-row"><span>' + esc(r[0]) + '</span><b dir="auto">' + esc(r[1]) + "</b></div>";
      }).join("");
    }

    function renderResult(node, est) {
      if (!node) return;
      var ok = state.mode === "success";
      var resultLabel = "";
      if (state.result) {
        resultLabel = state.result.label ||
          (lang === "fa" ? state.result.label_fa : state.result.label_en) || "";
      }
      if (!resultLabel && est) resultLabel = est.label;
      var range = resultLabel || "—";
      var wa = handoffUrls();
      var text = briefText(est);
      var subject = "Project brief — " + serviceLabel(state.service) + (state.title ? " — " + state.title : "");
      var waHref = wa.whatsapp + (wa.whatsapp.indexOf("?") >= 0 ? "&" : "?") + "text=" + encodeURIComponent(text);
      var mailHref = "mailto:" + wa.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      node.innerHTML =
        '<div class="ba-result-icon">' + (ok ? "✓" : "↗") + "</div>" +
        '<h3>' + esc(ok ? tr("brief.successTitle") : tr("brief.handoffTitle")) + "</h3>" +
        '<p class="ba-result-lead">' + esc(ok ? tr("brief.successText") : tr("brief.handoffNote")) + "</p>" +
        '<div class="ba-result-range"><span>' + esc(tr("brief.estimateRange")) + "</span><b dir=\"auto\">" + esc(range) + "</b></div>" +
        '<div class="ba-result-actions">' +
          '<a class="ba-btn ba-primary" href="' + esc(waHref) + '" target="_blank" rel="noopener">' + esc(tr("brief.openWhatsapp")) + " ↗</a>" +
          '<a class="ba-btn" href="' + esc(wa.telegram) + '" target="_blank" rel="noopener">' + esc(tr("brief.openTelegram")) + " ↗</a>" +
          '<a class="ba-btn" href="' + esc(mailHref) + '">' + esc(tr("brief.emailBrief")) + "</a>" +
          '<button type="button" class="ba-btn ba-copy" data-ba-copy>' + esc(tr("brief.copyBrief")) + "</button>" +
          '<button type="button" class="ba-btn ba-again" data-ba-again>' + esc(tr("brief.again")) + "</button>" +
        "</div>";
      var copy = node.querySelector("[data-ba-copy]");
      if (copy) {
        copy.addEventListener("click", function () {
          var done = function () { copy.textContent = tr("brief.copied"); };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(function () {});
          } else {
            var ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
            document.body.removeChild(ta);
          }
        });
      }
      var again = node.querySelector("[data-ba-again]");
      if (again) {
        again.addEventListener("click", function () {
          state = { service: "", scope: "", title: "", description: "", addons: [], timeline: "flexible",
            name: "", email: "", phone: "", result: null, mode: "", busy: false, status: "" };
          step = 1;
          consentNodes.forEach(function (n) {
            n.querySelectorAll("input[type=checkbox]").forEach(function (c) { c.checked = false; });
          });
          render();
        });
      }
    }

    function validateStep() {
      if (step === 1 && !state.service) return tr("brief.reqService");
      if (step === 2 && !state.scope) return tr("brief.reqScope");
      if (step === 3 && state.description.trim().length < 10) return tr("brief.reqDesc");
      if (step === 5) {
        if (!state.name.trim()) return tr("brief.reqName");
        if (!state.email.trim() && !state.phone.trim()) return tr("brief.reqContact");
        if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) return tr("brief.badEmail");
        var consent = mount.querySelector('.ba-consent-source input[type="checkbox"], .ba-step input[id$="-consent"], .ba-step input[id="f-consent"], .ba-step input[id="s-consent"]');
        var age = mount.querySelector('.ba-step input[id$="-age"], .ba-step input[id="f-age"], .ba-step input[id="s-age"]');
        if (consent && !consent.checked) return tr("brief.noConsent");
        if (age && !age.checked) return tr("brief.noAge");
      }
      return "";
    }

    function go(nextStep) {
      readInputs();
      if (nextStep > step) {
        var err = validateStep();
        if (err) { setStatus(err); return; }
      }
      step = Math.max(1, Math.min(TOTAL_STEPS, nextStep));
      setStatus("");
      paint();
      var top = mount.getBoundingClientRect();
      if (top.top < 0 || top.top > window.innerHeight * 0.75) {
        mount.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function payload() {
      readInputs();
      var consent = mount.querySelector('.ba-step input[id$="-consent"], .ba-step input[id="f-consent"], .ba-step input[id="s-consent"]');
      var age = mount.querySelector('.ba-step input[id$="-age"], .ba-step input[id="f-age"], .ba-step input[id="s-age"]');
      return {
        service: state.service,
        scope: state.scope || "starter",
        title: state.title.trim(),
        description: state.description.trim(),
        addons: state.addons.slice(),
        timeline: state.timeline,
        lang: lang,
        name: state.name.trim(),
        email: state.email.trim(),
        phone: state.phone.trim(),
        consent: !!(consent && consent.checked),
        age_confirmed: !!(age && age.checked)
      };
    }

    function submit() {
      readInputs();
      var err = validateStep();
      if (err) { setStatus(err); return; }
      var data = payload();
      var est = estimate();
      var meta = document.querySelector('meta[name="nima-api-base"]');
      var apiBase = meta ? (meta.getAttribute("content") || "").replace(/\/+$/, "") : "";
      var staticSite = !!document.querySelector('meta[name="nima-mode"][content="static"]');
      var blocked = staticSite && /pythonanywhere\.com/i.test(apiBase);
      state.busy = true;
      setStatus(tr("brief.submitting"));
      paint();
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6500) : null;
      if (blocked) {
        // Direct PA is blocked from Iran; show the WhatsApp/Telegram/email
        // handoff immediately instead of making the visitor wait for a timeout.
        if (timer) clearTimeout(timer);
        state.busy = false;
        state.mode = "fallback";
        state.result = est;
        state.status = "";
        paint();
        return;
      }
      fetch(apiBase + "/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }).then(function (res) {
        if (!res || !res.ok) throw new Error("bad response");
        state.busy = false;
        state.mode = "success";
        state.result = res.estimate || est;
        state.status = "";
        paint();
      }).catch(function () {
        if (timer) clearTimeout(timer);
        state.busy = false;
        state.mode = "fallback";
        state.result = est;
        state.status = "";
        paint();
      });
    }

    function render() {
      if (!mount) return;
      readInputs();
      function svcButtons() {
        return SERVICES.map(function (key) {
          return '<button type="button" class="ba-option ba-service" data-service="' + key + '">' +
            '<b>' + esc(serviceLabel(key)) + '</b><span>' + esc(tr("brief.service." + key + "D")) + "</span></button>";
        }).join("");
      }
      function scopeButtons() {
        return SCOPES.map(function (key) {
          return '<button type="button" class="ba-option ba-scope" data-scope="' + key + '">' +
            '<b>' + esc(scopeLabel(key)) + '</b><span>' + esc(tr("brief.scope." + key + "D")) + "</span></button>";
        }).join("");
      }
      function addonButtons() {
        return ADDONS.map(function (key) {
          return '<button type="button" class="ba-chip" data-addon="' + key + '">' + esc(addonLabel(key)) + "</button>";
        }).join("");
      }
      function timelineButtons() {
        return TIMELINES.map(function (key) {
          return '<button type="button" class="ba-chip" data-timeline="' + key + '">' + esc(timelineLabel(key)) + "</button>";
        }).join("");
      }
      mount.innerHTML =
        '<div class="ba-top"><span class="ba-badge">NIMA · ' + esc(tr("brief.badge")) + '</span>' +
          '<span class="ba-step-label" data-ba="step"></span></div>' +
        '<div class="ba-progress" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>' +
        '<div class="ba-form-wrap">' +
          '<div class="ba-estimate empty"><div><span class="ba-est-label">' + esc(tr("brief.estimateLabel")) + '</span>' +
            '<span class="ba-est-note">' + esc(tr("brief.estimateNote")) + '</span></div>' +
            '<strong data-ba="estValue"></strong></div>' +
          '<div class="ba-body">' +
            '<section class="ba-step" data-ba-step="1">' +
              '<p class="ba-kicker">' + esc(tr("brief.q1Kicker")) + '</p>' +
              '<h2>' + esc(tr("brief.q1Title")) + '</h2>' +
              '<p class="ba-hint">' + esc(tr("brief.q1Hint")) + '</p>' +
              '<div class="ba-options ba-services">' + svcButtons() + '</div>' +
            '</section>' +
            '<section class="ba-step" data-ba-step="2">' +
              '<p class="ba-kicker">' + esc(tr("brief.q2Kicker")) + '</p>' +
              '<h2>' + esc(tr("brief.q2Title")) + '</h2>' +
              '<p class="ba-hint">' + esc(tr("brief.q2Hint")) + '</p>' +
              '<div class="ba-options ba-scopes">' + scopeButtons() + '</div>' +
            '</section>' +
            '<section class="ba-step" data-ba-step="3">' +
              '<p class="ba-kicker">' + esc(tr("brief.q3Kicker")) + '</p>' +
              '<h2>' + esc(tr("brief.q3Title")) + '</h2>' +
              '<p class="ba-hint">' + esc(tr("brief.q3Hint")) + '</p>' +
              '<label class="ba-field"><span>' + esc(tr("brief.titleLabel")) + '</span>' +
                '<input data-ba-field="title" type="text" maxlength="140" placeholder="' + esc(tr("brief.titlePh")) + '" value="' + esc(state.title) + '"></label>' +
              '<label class="ba-field"><span>' + esc(tr("brief.descLabel")) + '</span>' +
                '<textarea data-ba-field="description" rows="4" maxlength="3000" placeholder="' + esc(tr("brief.descPh")) + '">' + esc(state.description) + '</textarea></label>' +
            '</section>' +
            '<section class="ba-step" data-ba-step="4">' +
              '<p class="ba-kicker">' + esc(tr("brief.q4Kicker")) + '</p>' +
              '<h2>' + esc(tr("brief.q4Title")) + '</h2>' +
              '<p class="ba-hint">' + esc(tr("brief.q4Hint")) + '</p>' +
              '<div class="ba-chips">' + addonButtons() + '</div>' +
              '<p class="ba-field-label">' + esc(tr("brief.timelineLabel")) + '</p>' +
              '<div class="ba-chips">' + timelineButtons() + '</div>' +
            '</section>' +
            '<section class="ba-step" data-ba-step="5">' +
              '<p class="ba-kicker">' + esc(tr("brief.q5Kicker")) + '</p>' +
              '<h2>' + esc(tr("brief.q5Title")) + '</h2>' +
              '<p class="ba-hint">' + esc(tr("brief.q5Hint")) + '</p>' +
              '<div class="ba-summary"></div>' +
              '<label class="ba-field"><span>' + esc(tr("brief.nameLabel")) + '</span>' +
                '<input data-ba-field="name" type="text" maxlength="120" autocomplete="name" value="' + esc(state.name) + '"></label>' +
              '<div class="ba-row">' +
                '<label class="ba-field"><span>' + esc(tr("brief.emailLabel")) + '</span>' +
                  '<input data-ba-field="email" type="email" maxlength="200" dir="ltr" autocomplete="email" value="' + esc(state.email) + '"></label>' +
                '<label class="ba-field"><span>' + esc(tr("brief.phoneLabel")) + '</span>' +
                  '<input data-ba-field="phone" type="tel" maxlength="40" dir="ltr" autocomplete="tel" value="' + esc(state.phone) + '"></label>' +
              '</div>' +
              '<p class="ba-hint ba-contact-hint">' + esc(tr("brief.contactHint")) + '</p>' +
              '<div class="ba-consent"></div>' +
              '<p class="ba-note">' + esc(tr("brief.sendNote")) + '</p>' +
            '</section>' +
          '</div>' +
          '<div class="ba-nav">' +
            '<button type="button" class="ba-btn ba-back" data-ba-back></button>' +
            '<button type="button" class="ba-btn ba-primary ba-next" data-ba-next></button>' +
            '<button type="button" class="ba-btn ba-primary ba-submit" data-ba-submit></button>' +
          '</div>' +
          '<div class="ba-status" role="status" aria-live="polite"></div>' +
        '</div>' +
        '<div class="ba-result" hidden></div>';

      var back = mount.querySelector("[data-ba-back]");
      var next = mount.querySelector("[data-ba-next]");
      var submitBtn = mount.querySelector("[data-ba-submit]");
      if (back) back.textContent = "← " + tr("brief.back");
      if (next) next.textContent = tr("brief.next") + " →";
      if (submitBtn) submitBtn.textContent = tr("brief.submit") + " ↗";
      var consentBox = mount.querySelector(".ba-consent");
      if (consentBox) consentNodes.forEach(function (node) { consentBox.appendChild(node); });
      if (step === 5) {
        // summary is painted in paint()
      }
      paint();
    }

    mount.addEventListener("click", function (event) {
      var target = event.target.closest("button");
      if (!target || !mount.contains(target) || state.busy) return;
      if (target.hasAttribute("data-service")) {
        state.service = target.getAttribute("data-service");
        setStatus("");
        paint();
      } else if (target.hasAttribute("data-scope")) {
        state.scope = target.getAttribute("data-scope");
        setStatus("");
        paint();
      } else if (target.hasAttribute("data-addon")) {
        var key = target.getAttribute("data-addon");
        var idx = state.addons.indexOf(key);
        if (idx >= 0) state.addons.splice(idx, 1); else state.addons.push(key);
        setStatus("");
        paint();
      } else if (target.hasAttribute("data-timeline")) {
        state.timeline = target.getAttribute("data-timeline");
        paint();
      } else if (target.hasAttribute("data-ba-back")) {
        go(step - 1);
      } else if (target.hasAttribute("data-ba-next")) {
        go(step + 1);
      } else if (target.hasAttribute("data-ba-submit")) {
        submit();
      }
    });
    mount.addEventListener("input", function (event) {
      var field = event.target && event.target.getAttribute && event.target.getAttribute("data-ba-field");
      if (field) state[field] = event.target.value;
      if (state.status) setStatus("");
    });

    // Keep mount API accessible for language switches on the single-page home.
    if (!mount.__ba) {
      mount.__ba = { setLang: setLang };
      if (!window.NIMA_BRIEF) {
        window.NIMA_BRIEF = {
          setLang: function (next) {
            document.querySelectorAll("[data-brief-agent]").forEach(function (m) {
              if (m.__ba) m.__ba.setLang(next);
            });
          }
        };
      }
    }
    render();
  }

  function init() {
    document.querySelectorAll("[data-brief-agent]").forEach(function (mount) {
      if (!mount.__ba) makeAgent(mount);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

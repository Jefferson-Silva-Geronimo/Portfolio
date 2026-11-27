/* =========================================================
   Preferências do visitante: tema, idioma e acessibilidade.
   Salvas no navegador (localStorage) apenas por conveniência;
   o site funciona normalmente se o armazenamento estiver bloqueado.
   ========================================================= */

(function () {
  var JSG = window.JSG;
  var root = document.documentElement;
  var KEY = "jsg-prefs";
  var systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  var prefs = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (e) { /* armazenamento indisponível: ignora */ }
  }

  function set(key, value) {
    if (value === null || value === undefined || value === false) delete prefs[key];
    else prefs[key] = value;
    save();
  }

  /* ---------- Tema ---------- */

  function activeTheme() {
    if (prefs.theme === "light" || prefs.theme === "dark") return prefs.theme;
    return systemDark && !systemDark.matches ? "light" : "dark";
  }

  function renderTheme() {
    var theme = activeTheme();
    root.setAttribute("data-active-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-label", JSG.i18n.t(theme === "dark" ? "themeToLight" : "themeToDark"));
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(function (m) { m.setAttribute("content", theme === "dark" ? "#0c0a09" : "#faf7f5"); });
  }

  function toggleTheme() {
    var next = activeTheme() === "dark" ? "light" : "dark";
    prefs.theme = next;
    save();
    root.setAttribute("data-theme", next);
    renderTheme();
  }

  if (systemDark) {
    var onSystemChange = function () { if (!prefs.theme) renderTheme(); };
    if (systemDark.addEventListener) systemDark.addEventListener("change", onSystemChange);
    else if (systemDark.addListener) systemDark.addListener(onSystemChange);
  }

  /* ---------- Idioma ---------- */

  /* ?lang=en no endereço permite compartilhar o link já em inglês */
  function urlLang() {
    try {
      var value = new URLSearchParams(window.location.search).get("lang");
      return value === "en" || value === "pt" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function initialLang() {
    return urlLang() || (prefs.lang === "en" ? "en" : "pt");
  }

  function toggleLang() {
    var next = JSG.i18n.lang === "en" ? "pt" : "en";
    set("lang", next === "en" ? "en" : null);
    JSG.i18n.apply(next);
  }

  /* ---------- Acessibilidade ---------- */

  function renderA11y() {
    var size = prefs.textSize || "normal";
    if (size === "normal") root.removeAttribute("data-text-size");
    else root.setAttribute("data-text-size", size);

    document.querySelectorAll("[data-text-size]").forEach(function (btn) {
      if (btn === root) return;
      btn.setAttribute("aria-checked", String(btn.getAttribute("data-text-size") === size));
      btn.tabIndex = btn.getAttribute("data-text-size") === size ? 0 : -1;
    });

    if (prefs.reduceMotion) root.setAttribute("data-reduce-motion", "true");
    else root.removeAttribute("data-reduce-motion");

    if (prefs.underlineLinks) root.setAttribute("data-underline-links", "true");
    else root.removeAttribute("data-underline-links");

    var motion = document.getElementById("pref-motion");
    var links = document.getElementById("pref-links");
    if (motion) motion.checked = !!prefs.reduceMotion;
    if (links) links.checked = !!prefs.underlineLinks;
  }

  function initA11yPanel() {
    var toggle = document.getElementById("a11y-toggle");
    var panel = document.getElementById("a11y-panel");
    if (!toggle || !panel) return;

    function open() {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      var checked = panel.querySelector('[aria-checked="true"]');
      if (checked) checked.focus();
    }

    function close(returnFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (panel.hidden) open();
      else close(false);
    });

    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) close(false);
    });

    panel.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        close(true);
      }
    });

    panel.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== toggle) close(false);
    });

    /* Grupo de rádio do tamanho do texto, com navegação por setas */
    var radios = Array.prototype.slice.call(panel.querySelectorAll('[role="radio"]'));
    radios.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        set("textSize", btn.getAttribute("data-text-size") === "normal" ? null : btn.getAttribute("data-text-size"));
        renderA11y();
      });
      btn.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var next = radios[(i + dir + radios.length) % radios.length];
        next.click();
        next.focus();
      });
    });

    document.getElementById("pref-motion").addEventListener("change", function (e) {
      set("reduceMotion", e.target.checked);
      renderA11y();
    });

    document.getElementById("pref-links").addEventListener("change", function (e) {
      set("underlineLinks", e.target.checked);
      renderA11y();
    });

    document.getElementById("pref-reset").addEventListener("click", function () {
      delete prefs.textSize;
      delete prefs.reduceMotion;
      delete prefs.underlineLinks;
      save();
      renderA11y();
      if (JSG.toast) JSG.toast(JSG.i18n.t("prefsReset"));
    });
  }

  JSG.prefs = {
    init: function () {
      JSG.i18n.apply(initialLang());
      renderTheme();
      renderA11y();
      initA11yPanel();

      document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
      document.getElementById("lang-toggle").addEventListener("click", toggleLang);
      document.addEventListener("jsg:lang", renderTheme);
    },
    reducedMotion: function () {
      return !!prefs.reduceMotion || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  };
})();

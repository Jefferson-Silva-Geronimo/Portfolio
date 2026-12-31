/* =========================================================
   Inicialização e interações gerais da página
   ========================================================= */

(function () {
  var JSG = window.JSG;

  /* ---------- Toast ---------- */

  var toastTimer;
  JSG.toast = function (message) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2800);
  };

  /* ---------- Header e menu mobile ---------- */

  function initHeader() {
    var header = document.querySelector(".site-header");
    var nav = document.getElementById("site-nav");
    var btn = document.getElementById("menu-toggle");
    var mobile = window.matchMedia("(max-width: 960px)");

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function setMenu(open, returnFocus) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", JSG.i18n.t(open ? "menuClose" : "menuOpen"));
      nav.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
      document.body.classList.toggle("no-scroll", open);
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    }

    btn.addEventListener("click", function () {
      setMenu(btn.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && mobile.matches) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") setMenu(false, true);
    });

    var onMq = function () { if (!mobile.matches) setMenu(false); };
    if (mobile.addEventListener) mobile.addEventListener("change", onMq);
    else if (mobile.addListener) mobile.addListener(onMq);

    document.addEventListener("jsg:lang", function () {
      btn.setAttribute("aria-label", JSG.i18n.t(btn.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen"));
    });
    btn.setAttribute("aria-label", JSG.i18n.t("menuOpen"));

    // Link "pular para os projetos" leva também o foco para a seção
    document.querySelector(".skip-link").addEventListener("click", function () {
      setTimeout(function () { document.getElementById("projetos").focus({ preventScroll: true }); }, 0);
    });
  }

  /* ---------- Destaque da seção atual no menu ---------- */

  function initActiveSection() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll(".nav-list a").forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) {
          if (id === entry.target.id) links[id].setAttribute("aria-current", "true");
          else links[id].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(links).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    var hero = document.getElementById("inicio");
    if (hero) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          Object.keys(links).forEach(function (id) { links[id].removeAttribute("aria-current"); });
        }
      }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
    }
  }

  /* ---------- Revelar ao rolar ---------- */

  function initReveal() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || JSG.prefs.reducedMotion()) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Progresso do curso ---------- */

  function initCourseProgress() {
    var bar = document.getElementById("course-progress");
    var label = document.getElementById("course-progress-label");
    if (!bar) return;

    var start = new Date(2025, 1, 1).getTime();   // fev/2025
    var end = new Date(2027, 6, 31).getTime();    // jul/2027
    var pct = Math.round(Math.min(Math.max((Date.now() - start) / (end - start), 0), 1) * 100);

    function render() {
      var text = JSG.i18n.t("progress", { p: pct });
      bar.setAttribute("aria-valuenow", String(pct));
      bar.setAttribute("aria-valuetext", text);
      if (label) label.textContent = text;
    }

    render();
    requestAnimationFrame(function () {
      bar.style.setProperty("--progress", pct + "%");
    });
    document.addEventListener("jsg:lang", render);
  }

  /* ---------- Início ---------- */

  function init() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    JSG.prefs.init();
    JSG.hero.init();
    JSG.projectsUI.init();
    JSG.contactUI.init();
    initHeader();
    initActiveSection();
    initReveal();
    initCourseProgress();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

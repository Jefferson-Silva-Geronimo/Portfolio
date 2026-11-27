/* =========================================================
   Projetos: destaque, grade com filtros, extras e modal de detalhes
   ========================================================= */

(function () {
  var JSG = window.JSG;
  var activeFilter = "all";
  var lastTrigger = null;
  var openProjectId = null;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(id) {
    return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  /* Capas em áreas com proporção variável usam "meet" para não cortar a ilustração */
  function fullCover(id) {
    return JSG.cover(id).replace("xMidYMid slice", "xMidYMid meet");
  }

  function metricValue(m) {
    return JSG.i18n.lang === "en" && m.valueEn ? m.valueEn : m.value;
  }

  function chips(list, limit) {
    var items = limit ? list.slice(0, limit) : list;
    var html = items.map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("");
    if (limit && list.length > limit) html += '<li class="chip">+' + (list.length - limit) + "</li>";
    return html;
  }

  /* ---------- Destaque ---------- */

  function renderFeatured() {
    var slot = document.getElementById("featured-project");
    var p = JSG.projects.filter(function (x) { return x.featured; })[0];
    if (!slot || !p) return;
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    var stats = p.metrics.slice(0, 4).map(function (m) {
      return "<div><dt>" + esc(pick(m)) + "</dt><dd>" + esc(metricValue(m)) + "</dd></div>";
    }).join("");

    slot.innerHTML =
      '<article class="featured reveal is-visible" aria-labelledby="featured-title">' +
        '<div class="featured-cover cover">' + fullCover(p.id) + "</div>" +
        '<div class="featured-body">' +
          '<p class="featured-label">★ ' + esc(t("featured")) + "</p>" +
          '<p class="pc-type">' + esc(pick(p.type)) + "</p>" +
          '<h3 class="featured-title" id="featured-title">' + esc(pick(p.title)) + "</h3>" +
          '<p class="featured-desc">' + esc(pick(p.short)) + "</p>" +
          '<dl class="featured-stats">' + stats + "</dl>" +
          '<ul class="chips">' + chips(p.tech, 8) + "</ul>" +
          '<div class="featured-actions">' +
            '<button type="button" class="btn btn-primary" data-open-project="' + p.id + '">' + esc(t("caseStudy")) + icon("i-arrow") + "</button>" +
            '<a class="btn btn-secondary" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + icon("i-github") + "<span>" + esc(t("code")) + '</span><span class="sr-only">' + esc(t("newTab")) + "</span></a>" +
          "</div>" +
        "</div>" +
      "</article>";
  }

  /* ---------- Grade ---------- */

  function renderGrid() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    grid.innerHTML = JSG.projects.filter(function (p) { return !p.featured; }).map(function (p) {
      var title = pick(p.title);
      return (
        '<li class="project-card" data-categories="' + p.categories.join(" ") + '">' +
          '<div class="pc-cover cover">' + JSG.cover(p.id) + "</div>" +
          '<div class="pc-body">' +
            '<p class="pc-type">' + esc(pick(p.type)) + "</p>" +
            '<h3 class="pc-title"><button type="button" class="pc-open" data-open-project="' + p.id + '" aria-label="' + esc(t("openDetails", { t: title })) + '">' + esc(title) + "</button></h3>" +
            '<p class="pc-desc">' + esc(pick(p.short)) + "</p>" +
            '<ul class="chips" aria-label="Stack">' + chips(p.tech, 5) + "</ul>" +
            '<div class="pc-foot">' +
              '<span class="pc-more" aria-hidden="true">' + esc(t("details")) + icon("i-arrow") + "</span>" +
              '<a class="pc-gh" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + icon("i-github") + "<span>" + esc(t("repo")) + '</span><span class="sr-only"> ' + esc(title) + " " + esc(t("newTab")) + "</span></a>" +
            "</div>" +
          "</div>" +
        "</li>"
      );
    }).join("");

    applyFilter(activeFilter, false);
  }

  function renderExtras() {
    var list = document.getElementById("extras-list");
    if (!list) return;
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    list.innerHTML = JSG.extras.map(function (x) {
      return (
        '<li class="extra">' +
          '<div class="extra-cover cover" aria-hidden="true">' + JSG.cover(x.id) + "</div>" +
          '<div class="extra-body"><h4>' + esc(pick(x.title)) + "</h4><p>" + esc(pick(x.short)) + "</p></div>" +
          '<a class="pc-gh" href="' + x.github + '" target="_blank" rel="noopener noreferrer">' + icon("i-github") + '<span class="sr-only">' + esc(t("repo")) + " " + esc(pick(x.title)) + " " + esc(t("newTab")) + "</span></a>" +
        "</li>"
      );
    }).join("");
  }

  /* ---------- Filtros ---------- */

  function applyFilter(filter, announce) {
    activeFilter = filter;
    var cards = document.querySelectorAll("#projects-grid .project-card");
    var visible = 0;

    cards.forEach(function (card) {
      var show = filter === "all" || card.getAttribute("data-categories").split(" ").indexOf(filter) !== -1;
      card.hidden = !show;
      if (show) visible++;
    });

    // O projeto em destaque também conta quando se encaixa no filtro
    var featured = JSG.projects.filter(function (p) { return p.featured; })[0];
    var featuredSlot = document.getElementById("featured-project");
    if (featured && featuredSlot) {
      var showFeatured = filter === "all" || featured.categories.indexOf(filter) !== -1;
      featuredSlot.hidden = !showFeatured;
      if (showFeatured) visible++;
    }

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === filter));
    });

    if (announce) {
      var status = document.getElementById("filter-status");
      if (status) status.textContent = visible === 1 ? JSG.i18n.t("filterStatusOne") : JSG.i18n.t("filterStatus", { n: visible });
    }
  }

  /* ---------- Modal ---------- */

  var dialog;

  function fillDialog(p) {
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    document.getElementById("pd-cover").innerHTML = fullCover(p.id);
    document.getElementById("pd-cover").className = "pd-cover cover";
    document.getElementById("pd-type").textContent = pick(p.type);
    document.getElementById("pd-title").textContent = pick(p.title);
    document.getElementById("pd-desc").textContent = pick(p.description);
    document.getElementById("pd-problem").textContent = pick(p.problem);

    document.getElementById("pd-metrics").innerHTML = (p.metrics || []).map(function (m) {
      return "<div><dt>" + esc(pick(m)) + "</dt><dd>" + esc(metricValue(m)) + "</dd></div>";
    }).join("");

    document.getElementById("pd-highlights").innerHTML = pick(p.highlights).map(function (h) {
      return "<li>" + esc(h) + "</li>";
    }).join("");

    document.getElementById("pd-tech").innerHTML = chips(p.tech);

    document.getElementById("pd-actions").innerHTML =
      '<a class="btn btn-primary" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + icon("i-github") + "<span>" + esc(t("code")) + "</span>" + icon("i-external") + '<span class="sr-only">' + esc(t("newTab")) + "</span></a>";
  }

  function openDialog(id, trigger) {
    var p = JSG.projects.filter(function (x) { return x.id === id; })[0];
    if (!p || !dialog) return;
    lastTrigger = trigger || document.activeElement;
    openProjectId = id;
    fillDialog(p);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("no-scroll");
    dialog.querySelector(".pd-inner").scrollTop = 0;
    document.getElementById("pd-close").focus();
  }

  function closeDialog() {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function initDialog() {
    dialog = document.getElementById("project-dialog");
    if (!dialog) return;

    document.getElementById("pd-close").addEventListener("click", closeDialog);

    // Clique no fundo (fora do conteúdo) fecha o modal
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
      openProjectId = null;
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });
  }

  /* ---------- Inicialização ---------- */

  function renderAll() {
    renderFeatured();
    renderGrid();
    renderExtras();
    if (openProjectId) {
      var p = JSG.projects.filter(function (x) { return x.id === openProjectId; })[0];
      if (p) fillDialog(p);
    }
  }

  JSG.projectsUI = {
    init: function () {
      initDialog();
      renderAll();

      document.addEventListener("click", function (e) {
        var opener = e.target.closest("[data-open-project]");
        if (opener) openDialog(opener.getAttribute("data-open-project"), opener);
      });

      document.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.getAttribute("data-filter"), true);
        });
      });

      document.addEventListener("jsg:lang", function () {
        var focusedId = document.activeElement && document.activeElement.getAttribute("data-open-project");
        renderAll();
        if (focusedId) {
          var again = document.querySelector('.pc-open[data-open-project="' + focusedId + '"]');
          if (again) again.focus();
        }
      });
    }
  };
})();

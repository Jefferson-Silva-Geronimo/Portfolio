/* =========================================================
   Projetos: contratos por área, filtros, extras e janelas
   de detalhes e de tela ampliada
   ========================================================= */

(function () {
  var JSG = window.JSG = window.JSG || {};
  var GROUPS = ["data", "engineering"];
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

  function byId(id) {
    return JSG.projects.filter(function (p) { return p.id === id; })[0];
  }

  function metricValue(m) {
    return JSG.i18n.lang === "en" && m.valueEn ? m.valueEn : m.value;
  }

  function listItems(items) {
    return items.map(function (text) { return "<li>" + esc(text) + "</li>"; }).join("");
  }

  /* ---------- Lado direito dos contratos largos ---------- */

  function renderChart(chart) {
    var pick = JSG.i18n.pick;
    var max = chart.rows[0][1];
    var rows = chart.rows.map(function (row, i) {
      var width = Math.round(row[1] / max * 100);
      return '<li class="chart-row' + (i < chart.highlight ? " is-high" : "") + '"><span>' + esc(row[0]) + '</span><i style="--w:' + width + '%" aria-hidden="true"></i><span>US$ ' + row[1] + "</span></li>";
    }).join("");
    return '<figure><figcaption class="aside-title">' + esc(pick(chart.caption)) + '</figcaption><ul class="chart">' + rows + '</ul><p class="source">' + esc(pick(chart.total)) + "</p></figure>";
  }

  function renderList(list) {
    var pick = JSG.i18n.pick;
    return '<div><p class="aside-title">' + esc(pick(list.caption)) + '</p><ul class="bullets">' + listItems(pick(list.items)) + "</ul></div>";
  }

  function renderShots(shots) {
    var pick = JSG.i18n.pick;
    var items = shots.items.map(function (s) {
      var label = esc(pick(s));
      return '<button type="button" data-shot="' + s.src + '" aria-label="' + esc(JSG.i18n.t("enlarge", { t: pick(s) })) + '"><img src="' + s.src + '" alt="' + label + '" width="' + s.width + '" height="' + s.height + '" loading="lazy"></button>';
    }).join("");
    return '<figure><div class="shots">' + items + '</div><figcaption class="source">' + esc(pick(shots.caption)) + "</figcaption></figure>";
  }

  function renderAside(p) {
    if (p.chart) return renderChart(p.chart);
    if (p.list) return renderList(p.list);
    if (p.shots) return renderShots(p.shots);
    return "";
  }

  /* ---------- Contratos ---------- */

  function renderContract(p) {
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;
    var title = pick(p.title);

    function row(label, value, css) {
      return "<dt>" + esc(t(label)) + "</dt><dd" + (css ? ' class="' + css + '"' : "") + ">" + esc(value) + "</dd>";
    }

    return (
      '<li class="contract' + (p.wide ? " contract--wide" : "") + '" data-categories="' + p.categories.join(" ") + '">' +
        "<article>" +
          '<p class="contract-bar"><span>' + esc(pick(p.type)) + "</span><span>" + esc(pick(p.status)) + "</span></p>" +
          '<div class="contract-in">' +
            "<div>" +
              '<h4 class="contract-title">' + esc(title) + "</h4>" +
              '<dl class="terms">' +
                row("problem", pick(p.brief)) +
                row("work", pick(p.work)) +
                row("tools", (p.toolsShort || p.tech).join(", "), "mono") +
                row("result", pick(p.result)) +
              "</dl>" +
              '<p class="source">' + esc(pick(p.source)) + "</p>" +
              '<div class="contract-actions">' +
                '<button type="button" class="btn" data-open-project="' + p.id + '">' + esc(t("details")) + '<span class="sr-only">: ' + esc(title) + "</span></button>" +
                '<a class="btn" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + esc(t("github")) + '<span class="sr-only">: ' + esc(title) + " " + esc(t("newTab")) + "</span></a>" +
              "</div>" +
            "</div>" +
            renderAside(p) +
          "</div>" +
        "</article>" +
      "</li>"
    );
  }

  function renderGroups() {
    GROUPS.forEach(function (group) {
      var list = document.getElementById("projects-" + group);
      if (!list) return;
      list.innerHTML = JSG.projects.filter(function (p) { return p.group === group; }).map(renderContract).join("");
    });
    applyFilter(activeFilter, false);
  }

  function renderExtras() {
    var list = document.getElementById("extras-list");
    if (!list) return;
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    list.innerHTML = JSG.extras.map(function (x) {
      return '<li><a href="' + x.github + '" target="_blank" rel="noopener noreferrer">' + esc(pick(x.title)) + '<span class="sr-only"> ' + esc(t("newTab")) + "</span></a> <span>" + esc(pick(x.short)) + "</span></li>";
    }).join("");
  }

  /* ---------- Filtros ---------- */

  function applyFilter(filter, announce) {
    activeFilter = filter;
    var total = 0;

    GROUPS.forEach(function (group) {
      var list = document.getElementById("projects-" + group);
      if (!list) return;
      var visible = 0;
      list.querySelectorAll(".contract").forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-categories").split(" ").indexOf(filter) !== -1;
        card.hidden = !show;
        if (show) visible++;
      });
      list.closest(".project-group").hidden = !visible;
      total += visible;
    });

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === filter));
    });

    if (announce) {
      var status = document.getElementById("filter-status");
      if (status) status.textContent = total === 1 ? JSG.i18n.t("filterStatusOne") : JSG.i18n.t("filterStatus", { n: total });
    }
  }

  /* ---------- Janelas ---------- */

  function show(dialog, trigger) {
    lastTrigger = trigger || document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("no-scroll");
  }

  function hide(dialog) {
    if (!dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function initDialog(dialog, closeBtn, onClose) {
    closeBtn.addEventListener("click", function () { hide(dialog); });

    // Clique no fundo (fora do conteúdo) fecha a janela
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) hide(dialog);
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
      if (onClose) onClose();
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });
  }

  function fillProject(p) {
    var t = JSG.i18n.t;
    var pick = JSG.i18n.pick;

    document.getElementById("pd-type").textContent = pick(p.type);
    document.getElementById("pd-status").textContent = pick(p.status);
    document.getElementById("pd-title").textContent = pick(p.title);
    document.getElementById("pd-desc").textContent = pick(p.description);
    document.getElementById("pd-problem").textContent = pick(p.problem);
    document.getElementById("pd-source").textContent = pick(p.source);

    document.getElementById("pd-metrics").innerHTML = p.metrics.map(function (m) {
      return "<div><dt>" + esc(pick(m)) + "</dt><dd>" + esc(metricValue(m)) + "</dd></div>";
    }).join("");

    document.getElementById("pd-highlights").innerHTML = listItems(pick(p.highlights));
    document.getElementById("pd-tech").textContent = p.tech.join(", ");

    document.getElementById("pd-actions").innerHTML =
      '<a class="btn" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + esc(t("github")) + '<span class="sr-only"> ' + esc(t("newTab")) + "</span></a>";
  }

  function openProject(id, trigger) {
    var p = byId(id);
    var dialog = document.getElementById("project-dialog");
    if (!p || !dialog) return;
    openProjectId = id;
    fillProject(p);
    show(dialog, trigger);
    dialog.querySelector(".pd-inner").scrollTop = 0;
    document.getElementById("pd-close").focus();
  }

  function openShot(trigger) {
    var thumb = trigger.querySelector("img");
    var img = document.getElementById("shot-img");
    img.src = thumb.getAttribute("src");
    img.alt = thumb.alt;
    img.width = thumb.width;
    img.height = thumb.height;
    show(document.getElementById("shot-dialog"), trigger);
  }

  /* ---------- Inicialização ---------- */

  function renderAll() {
    renderGroups();
    renderExtras();
    if (openProjectId) fillProject(byId(openProjectId));

    // Projetos prontos: troca a lista simples do HTML pela versão completa
    // (o "if" cobre quem ainda tem uma versão anterior da página no cache)
    var fallback = document.getElementById("projects-fallback");
    if (fallback) fallback.hidden = true;
    document.querySelectorAll(".filters, .extras").forEach(function (el) { el.hidden = false; });
  }

  JSG.projectsUI = {
    init: function () {
      initDialog(document.getElementById("project-dialog"), document.getElementById("pd-close"), function () { openProjectId = null; });
      initDialog(document.getElementById("shot-dialog"), document.getElementById("shot-close"));
      renderAll();

      document.addEventListener("click", function (e) {
        var opener = e.target.closest("[data-open-project]");
        if (opener) openProject(opener.getAttribute("data-open-project"), opener);
        var shot = e.target.closest("[data-shot]");
        if (shot) openShot(shot);
      });

      document.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.getAttribute("data-filter"), true);
        });
      });

      document.addEventListener("jsg:lang", renderAll);
    }
  };
})();

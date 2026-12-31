/* =========================================================
   Capas ilustradas dos projetos (SVG inline).
   As cores vêm de classes CSS (.c-*), então acompanham o tema.
   ========================================================= */

(function () {
  var JSG = window.JSG;

  function svg(body, viewBox) {
    return '<svg viewBox="' + (viewBox || "0 0 400 225") + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  function text(x, y, value, cls, anchor) {
    return '<text x="' + x + '" y="' + y + '" class="' + (cls || "c-text") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + value + "</text>";
  }

  /* Organização de Recursos: agenda sem conflitos + anel de cobertura */
  function reservas() {
    var cells = "";
    var filled = { "0,0": "c-accent", "2,0": "c-accent-soft", "1,1": "c-accent-2", "3,1": "c-accent", "0,2": "c-accent-soft", "4,2": "c-accent", "2,3": "c-accent", "3,3": "c-accent-soft", "4,0": "c-accent-soft" };
    for (var row = 0; row < 4; row++) {
      for (var col = 0; col < 5; col++) {
        var cls = filled[col + "," + row] || "c-muted";
        cells += '<rect class="' + cls + '" x="' + (50 + col * 39) + '" y="' + (78 + row * 28) + '" width="33" height="22" rx="5"' + (cls === "c-muted" ? ' opacity="0.7"' : "") + "/>";
      }
    }
    var circ = 2 * Math.PI * 26;
    return svg(
      '<rect class="c-panel" x="36" y="34" width="214" height="162" rx="14"/>' +
      '<path class="c-panel-2" d="M36 48a14 14 0 0 1 14-14h186a14 14 0 0 1 14 14v18H36z"/>' +
      '<circle class="c-accent" cx="54" cy="50" r="5"/>' +
      '<rect class="c-muted" x="66" y="46" width="64" height="8" rx="4"/>' +
      '<rect class="c-muted" x="196" y="46" width="40" height="8" rx="4"/>' +
      cells +
      '<rect class="c-panel" x="266" y="48" width="104" height="134" rx="14"/>' +
      '<circle cx="318" cy="98" r="26" fill="none" stroke-width="7" class="c-line" style="stroke-width:7"/>' +
      '<circle cx="318" cy="98" r="26" fill="none" stroke-width="7" stroke-linecap="round" class="c-stroke-accent" style="stroke-width:7" stroke-dasharray="' + (circ * 0.97).toFixed(1) + " " + circ.toFixed(1) + '" transform="rotate(-90 318 98)"/>' +
      text(318, 103, "97%", "c-text-strong", "middle") +
      text(318, 148, "1.500+", "c-text-strong", "middle") +
      text(318, 164, "tests", "c-text", "middle") +
      '<circle class="c-ok" cx="362" cy="52" r="11"/>' +
      '<path d="m356.5 52 3.8 3.8 6.6-7" fill="none" stroke="#030305" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  }

  /* Microsserviços: gateway, discovery e serviços com circuit breaker */
  function microsservicos() {
    function box(x, y, w, h, label, accent) {
      return '<rect class="' + (accent ? "c-accent" : "c-panel") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' +
        (accent
          ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle" fill="#030305" style="font-family:var(--font-mono);font-size:11px;font-weight:500">' + label + "</text>"
          : text(x + w / 2, y + h / 2 + 4, label, "c-text", "middle"));
    }
    return svg(
      '<path class="c-line" d="M200 66v22M118 112h40M200 66 C 200 80, 120 80, 90 92M200 66 C 200 80, 300 70, 316 72M200 66 C 230 90, 300 120, 316 140" stroke-dasharray="3 5"/>' +
      '<path class="c-flow" d="M112 112 C 180 112, 220 80, 286 80"/>' +
      '<path class="c-flow" d="M112 112 C 180 112, 220 150, 286 150"/>' +
      '<path class="c-flow" d="M328 100 V 130"/>' +
      box(158, 30, 84, 36, "eureka") +
      box(28, 92, 84, 40, "gateway", true) +
      box(286, 60, 88, 40, "pedidos") +
      box(286, 130, 88, 40, "pagamentos") +
      '<circle class="c-accent-soft" cx="350" cy="115" r="11"/>' +
      '<path d="M352 108l-5 8h5l-3 7" fill="none" class="c-stroke-accent" style="stroke-width:1.8"/>' +
      '<rect class="c-muted" x="300" y="184" width="60" height="16" rx="8"/>' +
      text(330, 196, "MySQL", "c-text", "middle") +
      '<path class="c-line" d="M330 170v14" stroke-dasharray="3 4"/>' +
      text(70, 152, "client →", "c-text", "middle")
    );
  }

  /* AutoManager: painel administrativo com KPIs, tabela e cadeado JWT */
  function automanager() {
    var rows = "";
    for (var i = 0; i < 4; i++) {
      var y = 118 + i * 18;
      rows += '<rect class="c-muted" x="128" y="' + y + '" width="70" height="8" rx="4"/>' +
        '<rect class="c-muted" x="212" y="' + y + '" width="46" height="8" rx="4" opacity="0.7"/>' +
        '<rect class="' + (i === 1 ? "c-accent-2" : "c-accent") + '" x="286" y="' + (y - 1) + '" width="' + (i % 2 ? 34 : 48) + '" height="10" rx="5" opacity="' + (i === 1 ? 1 : 0.85) + '"/>';
    }
    return svg(
      '<rect class="c-panel" x="28" y="26" width="76" height="174" rx="12"/>' +
      '<rect class="c-accent" x="40" y="40" width="22" height="22" rx="6"/>' +
      '<rect class="c-accent-soft" x="38" y="76" width="56" height="16" rx="6"/>' +
      '<rect class="c-muted" x="44" y="102" width="44" height="7" rx="3.5"/>' +
      '<rect class="c-muted" x="44" y="120" width="38" height="7" rx="3.5"/>' +
      '<rect class="c-muted" x="44" y="138" width="46" height="7" rx="3.5"/>' +
      '<rect class="c-panel" x="114" y="26" width="258" height="174" rx="12"/>' +
      '<rect class="c-accent-soft" x="128" y="40" width="70" height="52" rx="10"/>' +
      '<rect class="c-panel-2" x="206" y="40" width="70" height="52" rx="10"/>' +
      '<rect class="c-panel-2" x="284" y="40" width="74" height="52" rx="10"/>' +
      text(138, 76, "24", "c-text-strong") +
      text(138, 56, "vendas", "c-text") +
      text(216, 76, "58", "c-text-strong") +
      text(216, 56, "estoque", "c-text") +
      // carro estilizado
      '<path class="c-stroke-accent" style="stroke-width:2" d="M294 76h46l-5-10a5 5 0 0 0-4.5-3H306a5 5 0 0 0-4.4 2.6z"/>' +
      '<circle class="c-accent" cx="304" cy="78" r="4"/><circle class="c-accent" cx="331" cy="78" r="4"/>' +
      rows +
      '<rect class="c-accent" x="334" y="10" width="40" height="34" rx="9"/>' +
      '<path d="M347 24v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#030305" stroke-width="2.2"/>' +
      '<rect x="343" y="24" width="22" height="14" rx="3" fill="#030305"/>' +
      '<text x="354" y="34.5" text-anchor="middle" fill="#fcee0a" style="font-family:var(--font-mono);font-size:7px;font-weight:700">JWT</text>'
    );
  }

  /* Automação: CSV -> engrenagem -> planilha */
  function automacao() {
    var sheet = "";
    for (var r = 0; r < 5; r++) {
      for (var c = 0; c < 3; c++) {
        var cls = r === 0 ? "c-accent" : "c-muted";
        sheet += '<rect class="' + cls + '" x="' + (286 + c * 28) + '" y="' + (70 + r * 20) + '" width="24" height="14" rx="3"' + (r > 0 && (r + c) % 3 === 0 ? ' opacity="0.55"' : "") + "/>";
      }
    }
    return svg(
      '<path class="c-panel" d="M40 52h52l22 22v96a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V60a8 8 0 0 1 8-8z"/>' +
      '<path class="c-panel-2" d="M92 52v14a8 8 0 0 0 8 8h14z"/>' +
      '<rect class="c-accent-2" x="44" y="94" width="46" height="20" rx="5"/>' +
      '<text x="67" y="108" text-anchor="middle" fill="#030305" style="font-family:var(--font-mono);font-size:10px;font-weight:600">CSV</text>' +
      '<rect class="c-muted" x="44" y="126" width="56" height="6" rx="3"/>' +
      '<rect class="c-muted" x="44" y="140" width="44" height="6" rx="3"/>' +
      '<rect class="c-muted" x="44" y="154" width="52" height="6" rx="3"/>' +
      '<path class="c-flow" d="M124 114h38"/>' +
      '<circle cx="200" cy="114" r="27" fill="none" class="c-stroke-accent" style="stroke-width:10;stroke-linecap:butt" stroke-dasharray="7.07 7.07"/>' +
      '<circle cx="200" cy="114" r="21" class="c-accent"/>' +
      '<circle cx="200" cy="114" r="8" class="c-panel"/>' +
      text(200, 166, "pandas", "c-text", "middle") +
      '<path class="c-flow" d="M238 114h34"/>' +
      '<rect class="c-panel" x="276" y="44" width="104" height="138" rx="12"/>' +
      sheet +
      '<rect class="c-ok" x="300" y="174" width="56" height="18" rx="9"/>' +
      '<text x="328" y="186.5" text-anchor="middle" fill="#030305" style="font-family:var(--font-mono);font-size:9.5px;font-weight:700">XLSX</text>'
    );
  }

  /* Superstore: barras + linha de tendência */
  function superstore() {
    var heights = [58, 84, 70, 110, 92, 128, 104, 140];
    var bars = "";
    var points = [];
    heights.forEach(function (h, i) {
      var x = 70 + i * 38;
      bars += '<rect class="' + (i === 7 ? "c-accent-2" : i % 2 ? "c-accent" : "c-accent-soft") + '" x="' + x + '" y="' + (190 - h) + '" width="24" height="' + h + '" rx="5"/>';
      points.push([x + 12, 190 - h - 16]);
    });
    var d = points.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(" ");
    var dots = points.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" class="c-panel" style="stroke:var(--accent);stroke-width:2"/>'; }).join("");
    return svg(
      '<path class="c-line" d="M56 30v160h320"/>' +
      '<path class="c-line" d="M56 150h320M56 110h320M56 70h320" stroke-dasharray="2 6" opacity="0.7"/>' +
      bars +
      '<path class="c-stroke-accent" d="' + d + '"/>' +
      dots +
      '<rect class="c-panel" x="76" y="22" width="116" height="30" rx="8"/>' +
      '<circle class="c-accent" cx="92" cy="37" r="5"/>' +
      text(104, 41, "sales / month", "c-text")
    );
  }

  /* Extras */
  function crud() {
    var methods = [["GET", "c-ok"], ["POST", "c-accent"], ["PUT", "c-accent-soft"], ["DEL", "c-accent-2"]];
    var out = '<rect class="c-panel" x="20" y="14" width="160" height="92" rx="10"/>';
    methods.forEach(function (m, i) {
      var y = 24 + i * 19;
      out += '<rect class="' + m[1] + '" x="30" y="' + y + '" width="30" height="13" rx="4"/>' +
        '<rect class="c-muted" x="68" y="' + (y + 3) + '" width="' + (90 - i * 10) + '" height="7" rx="3.5"/>';
    });
    return svg(out, "0 0 200 120");
  }

  function todolist() {
    var out = '<rect class="c-panel" x="30" y="14" width="140" height="92" rx="10"/>';
    for (var i = 0; i < 3; i++) {
      var y = 30 + i * 24;
      var done = i < 2;
      out += '<rect class="' + (done ? "c-accent" : "c-muted") + '" x="44" y="' + y + '" width="14" height="14" rx="4"/>' +
        (done ? '<path d="m47.5 ' + (y + 7) + ' 2.6 2.6 4.6-5" fill="none" stroke="#030305" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : "") +
        '<rect class="c-muted" x="66" y="' + (y + 4) + '" width="' + (84 - i * 14) + '" height="7" rx="3.5"' + (done ? ' opacity="0.55"' : "") + "/>";
    }
    return svg(out, "0 0 200 120");
  }

  JSG.covers = {
    "organizacao-recursos": reservas,
    "microsservicos": microsservicos,
    "automanager": automanager,
    "automacao-relatorios": automacao,
    "superstore": superstore,
    "crud-veiculos": crud,
    "todolist": todolist
  };

  JSG.cover = function (id) {
    var fn = JSG.covers[id];
    return fn ? fn() : svg("");
  };
})();

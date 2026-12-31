/* =========================================================
   Topo: chuva em canvas, cabos e varredura, com botão de pausa.
   Começa desligado quando o sistema ou o visitante pede menos
   movimento, e para sozinho quando o topo sai da tela.
   ========================================================= */

(function () {
  var JSG = window.JSG = window.JSG || {};

  JSG.hero = {
    init: function () {
      var hero = document.querySelector(".hero");
      var canvas = hero && hero.querySelector(".rain");
      var btn = document.getElementById("hero-pause");
      var ctx = canvas && canvas.getContext("2d");
      if (!ctx || !btn) return;

      var width = 0;
      var height = 0;
      var drops = [];
      var raf = 0;
      var last = 0;
      var on = !JSG.prefs.reducedMotion();
      var visible = true;

      function makeDrop() {
        var z = Math.random();
        return {
          x: Math.random() * (width + 160),
          y: Math.random() * height,
          length: 10 + z * 22,
          speed: 480 + z * 620,
          alpha: 0.12 + z * 0.3,
          color: Math.random() < 0.08 ? "#02d7f2" : Math.random() < 0.05 ? "#ff2a6d" : "#b9c4d6"
        };
      }

      function draw(dt) {
        ctx.clearRect(0, 0, width, height);
        ctx.lineWidth = 1.2;
        drops.forEach(function (d) {
          d.y += d.speed * dt;
          d.x -= d.speed * dt * 0.16;
          if (d.y > height) {
            d.y = -d.length;
            d.x = Math.random() * (width + 160);
          }
          ctx.globalAlpha = d.alpha;
          ctx.strokeStyle = d.color;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.length * 0.16, d.y + d.length);
          ctx.stroke();
        });
      }

      function resize() {
        if (hero.clientWidth === width && hero.clientHeight === height) return;
        var ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = hero.clientWidth;
        height = hero.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        drops = Array.from({ length: Math.min(240, Math.round(width * height / 4200)) }, makeDrop);
        if (on) draw(0);
      }

      function tick(now) {
        draw(Math.min((now - last) / 1000, 0.05));
        last = now;
        raf = requestAnimationFrame(tick);
      }

      function sync() {
        var running = on && visible && !document.hidden;
        cancelAnimationFrame(raf);
        if (running) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
        hero.classList.toggle("is-on", on);
        hero.classList.toggle("is-running", running);
        btn.textContent = JSG.i18n.t(on ? "motionPause" : "motionPlay");
      }

      btn.hidden = false;
      btn.addEventListener("click", function () {
        on = !on;
        sync();
      });

      function followPreference() {
        on = !JSG.prefs.reducedMotion();
        if (!on) ctx.clearRect(0, 0, width, height);
        sync();
      }

      document.addEventListener("jsg:motion", followPreference);
      document.addEventListener("jsg:lang", sync);
      document.addEventListener("visibilitychange", sync);

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          sync();
        }).observe(hero);
      }

      if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
      else window.addEventListener("resize", resize);

      resize();
      sync();

      /* Falha rápida de sinal na foto, uma vez, ao carregar */
      if (on) {
        var link = hero.querySelector(".link");
        setTimeout(function () {
          link.classList.add("is-hit");
          setTimeout(function () { link.classList.remove("is-hit"); }, 600);
        }, 900);
      }
    }
  };
})();

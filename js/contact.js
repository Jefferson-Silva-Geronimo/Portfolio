/* =========================================================
   Contato: links de e-mail/WhatsApp montados em tempo de execução,
   botão de copiar e formulário que abre o cliente de e-mail (mailto).
   Nada é enviado para servidores; funciona no GitHub Pages.
   ========================================================= */

(function () {
  var JSG = window.JSG = window.JSG || {};

  function mailto(subject, body) {
    return "mailto:" + JSG.contact.mail() +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  function updateLinks() {
    var t = JSG.i18n.t;
    var mail = JSG.contact.mail();

    document.querySelectorAll("[data-mail]").forEach(function (a) {
      a.setAttribute("href", mailto(t("mailDefaultSubject"), t("mailDefaultBody")));
    });

    document.querySelectorAll(".js-mail-text").forEach(function (el) {
      el.textContent = mail;
    });

    document.querySelectorAll(".js-whats").forEach(function (a) {
      a.setAttribute("href", "https://wa.me/" + JSG.contact.phone() + "?text=" + encodeURIComponent(t("whatsText")));
    });
  }

  function copyEmail() {
    var mail = JSG.contact.mail();
    var t = JSG.i18n.t;

    function fallback() {
      try {
        var area = document.createElement("textarea");
        area.value = mail;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        JSG.toast(ok ? t("copied") : t("copyFail", { e: mail }));
      } catch (e) {
        JSG.toast(t("copyFail", { e: mail }));
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(mail).then(function () {
        JSG.toast(t("copied"));
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- Formulário ---------- */

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var fields = {
      name: document.getElementById("f-name"),
      company: document.getElementById("f-company"),
      subject: document.getElementById("f-subject"),
      message: document.getElementById("f-message")
    };
    var counter = document.getElementById("f-message-count");
    var status = document.getElementById("form-status");
    var touched = false;

    function setError(input, message) {
      var err = document.getElementById(input.id + "-err");
      if (message) {
        input.setAttribute("aria-invalid", "true");
        err.textContent = message;
        err.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        err.textContent = "";
        err.hidden = true;
      }
    }

    function validate() {
      var t = JSG.i18n.t;
      var errors = [];

      var nameOk = fields.name.value.trim().length >= 2;
      setError(fields.name, nameOk ? "" : t("nameReq"));
      if (!nameOk) errors.push(fields.name);

      var subjectOk = !!fields.subject.value;
      setError(fields.subject, subjectOk ? "" : t("subjectReq"));
      if (!subjectOk) errors.push(fields.subject);

      var msgOk = fields.message.value.trim().length >= 10;
      setError(fields.message, msgOk ? "" : t("msgReq"));
      if (!msgOk) errors.push(fields.message);

      return errors;
    }

    fields.message.addEventListener("input", function () {
      counter.textContent = fields.message.value.length + "/" + fields.message.maxLength;
    });

    // Depois da primeira tentativa, revalida enquanto a pessoa corrige
    [fields.name, fields.subject, fields.message].forEach(function (input) {
      input.addEventListener(input.tagName === "SELECT" ? "change" : "input", function () {
        if (touched) validate();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      touched = true;
      var t = JSG.i18n.t;
      var errors = validate();

      if (errors.length) {
        status.style.color = "var(--danger)";
        status.textContent = t("formFix");
        errors[0].focus();
        return;
      }

      var subjects = t("subjects");
      var name = fields.name.value.trim();
      var company = fields.company.value.trim();
      var subject = subjects[fields.subject.value] + " | " + name + (company ? " (" + company + ")" : "");
      var body =
        t("mailGreeting") + "\n\n" +
        fields.message.value.trim() + "\n\n" +
        "—\n" + name + (company ? "\n" + t("companyLabel") + ": " + company : "") +
        "\n\n" + t("mailSign");

      status.style.color = "";
      status.textContent = t("formOk");
      window.location.href = mailto(subject, body);
    });

    document.addEventListener("jsg:lang", function () {
      if (touched) validate();
      status.textContent = "";
    });
  }

  JSG.contactUI = {
    init: function () {
      updateLinks();
      initForm();

      var copyBtn = document.getElementById("copy-email");
      if (copyBtn) {
        copyBtn.hidden = false;
        copyBtn.addEventListener("click", copyEmail);
      }

      document.addEventListener("jsg:lang", updateLinks);
    }
  };
})();

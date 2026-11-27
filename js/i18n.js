/* =========================================================
   Internacionalização (PT-BR / EN)
   O HTML já vem em português; os textos originais são guardados
   na primeira troca e restaurados ao voltar para PT.
   ========================================================= */

(function () {
  var JSG = window.JSG;

  var en = {
    "skip": "Skip to content",
    "brand.label": "Jefferson Silva Geronimo, back to top",
    "nav.label": "Main navigation",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "lang.switch": "Mudar para português",
    "lang.code": "PT",
    "a11y.open": "Accessibility options",
    "a11y.title": "Accessibility",
    "a11y.textSize": "Text size",
    "a11y.motion": "Reduce motion",
    "a11y.links": "Underline links",
    "a11y.reset": "Reset to defaults",

    "hero.status": "Open to Junior Back-end and Java Internship roles",
    "hero.hello": "Hi, I'm",
    "hero.role": "Back-end Developer",
    "hero.lead": "I build reliable APIs and back-end systems with automated tests, continuous integration and quality treated as part of the code, not as a final step.",
    "hero.ctaProjects": "See projects",
    "cv.download": "Download résumé",
    "cv.pt": ", in Portuguese (PDF)",
    "cv.en": ", in English (PDF)",
    "hero.profiles": "Professional profiles",
    "newTab": "(opens in a new tab)",
    "hero.photoAlt": "Photo of Jefferson Silva Geronimo, smiling, wearing glasses and a dark t-shirt",
    "hero.terminalLabel": "Sample build output with all tests passing",
    "metrics.label": "Key numbers from my main project",
    "metrics.tests": "automated tests",
    "metrics.coverage": "code coverage",
    "metrics.bugs": "bugs and vulnerabilities on SonarCloud",
    "metrics.projects": "complete projects published",

    "about.kicker": "About me",
    "about.title": "Back end with a quality mindset",
    "about.p1": "I'm a back-end developer currently studying <strong>Systems Analysis and Development at Senac-SP</strong>, focused on <strong>Java and Spring Boot</strong>: REST APIs, microservices, Spring Security with JWT, JPA/Hibernate and PostgreSQL and MySQL databases.",
    "about.p2": "I apply <strong>TDD and BDD</strong> from day one. In my most complete project I reached over 1,500 automated tests, 97% code coverage and a CI pipeline with GitHub Actions and Docker, backed by quality documentation (test plan, traceability matrix and ADRs).",
    "about.p3": "Today, at <strong>Vivo (Telefônica Brasil)</strong>, I build Python automations and internal tools to clean and analyze sales data, reducing my team's manual work. I'm looking for a role as a <strong>Junior Back-end Developer</strong> or a <strong>Java Development Internship</strong>.",
    "about.factsLabel": "Quick facts",
    "about.goalLabel": "Looking for",
    "about.goal": "Junior Back-end or Java Internship",
    "about.nowLabel": "Currently at",
    "about.eduLabel": "Education",
    "about.edu": "Systems Analysis & Dev. · Senac-SP · 2025–2027",
    "about.langLabel": "Languages",
    "about.langs": "Portuguese (native) · English B2",
    "about.locLabel": "Location",

    "principles.label": "How I work",
    "principles.q.title": "Quality from the start",
    "principles.q.text": "TDD and BDD drive the code, with unit, integration (Testcontainers) and end-to-end (Playwright) tests.",
    "principles.a.title": "Clear architecture",
    "principles.a.text": "Layered APIs, OpenAPI contracts, decisions recorded as ADRs and a system view using the C4 model.",
    "principles.d.title": "Continuous delivery",
    "principles.d.text": "Docker, GitHub Actions pipelines, SonarCloud analysis and Conventional Commits for a readable history.",

    "projects.kicker": "Projects",
    "projects.title": "What I've built",
    "projects.sub": "From a full stack system with over 1,500 tests to data automations used day to day. Click a project to see the details.",
    "projects.filterLabel": "Filter projects by area",
    "projects.filter.all": "All",
    "projects.filter.backend": "Back end",
    "projects.filter.fullstack": "Full Stack",
    "projects.filter.data": "Data & Automation",
    "projects.listLabel": "Project list",
    "projects.extrasTitle": "Other study projects",

    "exp.kicker": "Experience",
    "exp.title": "Work experience",
    "exp.current": "Current",
    "exp.vivo.role": "B2B Sales Department",
    "exp.vivo.date": "Apr 2026 – Present",
    "exp.vivo.1": "On my own initiative, built <strong>Python (Pandas) automations</strong> to clean, consolidate and report on sales data, cutting repetitive manual work for the team.",
    "exp.vivo.2": "Created an <strong>internal application</strong> to consolidate and analyze sales data (offers, opportunities, sales and visits), validated with real operational data.",
    "exp.vivo.3": "Update, clean and analyze datasets; build pivot tables, charts and presentations that support the department's decisions.",
    "exp.vivo.4": "Support the sales team with administrative processes and data extraction for daily operations.",
    "exp.tools": "Tools used",
    "exp.rs.role": "Administrative Assistant",
    "exp.rs.date": "Nov 2020 – May 2021",
    "exp.rs.1": "Issued invoices and created orders for picking goods and preparing shipments, keeping the operational flow running.",
    "exp.rs.2": "Served customers and sales representatives and supported internal operational requests.",

    "skills.kicker": "Skills",
    "skills.title": "Stack and tools",
    "skills.sub": "Technologies I use in my projects.",
    "skills.legend": "= main focus",
    "skills.backend": "Back end",
    "skills.micro": "Microservices",
    "skills.db": "Databases",
    "skills.modeling": "Data modeling",
    "skills.qa": "Testing and quality",
    "skills.langs": "Languages",
    "skills.data": "Data and automation",
    "skills.excel": "Excel (pivot tables)",
    "skills.front": "Front end and mobile",
    "skills.practices": "Practices",
    "skills.c4": "C4 model",
    "skills.testPlan": "Test plan",
    "skills.rtm": "Traceability matrix",

    "edu.kicker": "Education",
    "edu.title": "Education and certifications",
    "edu.degreeType": "Associate degree (technology)",
    "edu.degree": "Systems Analysis and Development",
    "edu.date": "Feb 2025 – Jul 2027 (expected)",
    "edu.progress": "Course progress",
    "edu.desc": "Object-oriented programming, databases, software engineering and quality, web and mobile development, and agile methodologies.",
    "edu.certs": "Certifications",
    "edu.udemy": "Hands-on Technical Support",
    "edu.moreCourses": "Other complementary courses (10)",
    "edu.algorithms": "Algorithms",
    "edu.programming": "Programming",

    "contact.kicker": "Contact",
    "contact.title": "Let's talk?",
    "contact.lead": "I'm available for Junior Back-end and Java Internship roles. If my profile fits your team, reach out through any of the channels below.",
    "contact.email": "Email",
    "contact.copy": "Copy email",
    "contact.whatsHint": "Chat on WhatsApp",

    "form.title": "Send a message",
    "form.note": "This form opens your email app with the message ready to send. No data is stored on this site.",
    "form.name": "Name",
    "form.company": "Company",
    "form.optional": "(optional)",
    "form.subject": "Subject",
    "form.choose": "Select…",
    "form.opt.job": "Job opportunity",
    "form.opt.intern": "Internship opportunity",
    "form.opt.project": "Project or partnership",
    "form.opt.other": "Something else",
    "form.message": "Message",
    "form.required": "Required fields",
    "form.submit": "Open in email",

    "footer.role": "Back-end Developer · Java · Spring Boot",
    "footer.github": "GitHub (opens in a new tab)",
    "footer.linkedin": "LinkedIn (opens in a new tab)",
    "footer.top": "Back to top ↑",
    "footer.made": "Handcrafted with HTML, CSS and JavaScript.",

    "dialog.close": "Close details",
    "dialog.problem": "The problem",
    "dialog.highlights": "What I did",
    "dialog.stack": "Tech stack"
  };

  /* Textos usados pelos scripts (não estão no HTML) */
  var ui = {
    pt: {
      docTitle: "Jefferson Silva Geronimo | Desenvolvedor Back-end Java",
      metaDesc: "Portfólio de Jefferson Silva Geronimo, desenvolvedor back-end Java e Spring Boot: APIs REST, microsserviços, testes automatizados, Docker e CI/CD.",
      themeToLight: "Ativar tema claro",
      themeToDark: "Ativar tema escuro",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      details: "Ver detalhes",
      caseStudy: "Ver estudo de caso",
      code: "Código no GitHub",
      repo: "Repositório",
      featured: "Projeto em destaque",
      openDetails: "Ver detalhes do projeto {t}",
      newTab: "(abre em nova aba)",
      filterStatus: "{n} projetos exibidos",
      filterStatusOne: "1 projeto exibido",
      copied: "E-mail copiado!",
      copyFail: "Não foi possível copiar. O e-mail é {e}",
      progress: "{p}% do curso concluído",
      prefsReset: "Preferências restauradas",
      nameReq: "Informe seu nome.",
      subjectReq: "Selecione um assunto.",
      msgReq: "Escreva uma mensagem com pelo menos 10 caracteres.",
      formFix: "Revise os campos destacados.",
      formOk: "Abrindo seu aplicativo de e-mail…",
      subjects: { job: "Oportunidade de emprego", intern: "Oportunidade de estágio", project: "Projeto ou parceria", other: "Contato pelo portfólio" },
      mailGreeting: "Olá, Jefferson!",
      mailSign: "Mensagem enviada pelo formulário do portfólio.",
      companyLabel: "Empresa",
      mailDefaultSubject: "Contato pelo portfólio",
      mailDefaultBody: "Olá, Jefferson! Vi seu portfólio e gostaria de conversar.",
      whatsText: "Olá, Jefferson! Vi seu portfólio e gostaria de conversar."
    },
    en: {
      docTitle: "Jefferson Silva Geronimo | Back-end Java Developer",
      metaDesc: "Portfolio of Jefferson Silva Geronimo, Java and Spring Boot back-end developer: REST APIs, microservices, automated testing, Docker and CI/CD.",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      details: "View details",
      caseStudy: "Read case study",
      code: "Code on GitHub",
      repo: "Repository",
      featured: "Featured project",
      openDetails: "View details for {t}",
      newTab: "(opens in a new tab)",
      filterStatus: "{n} projects shown",
      filterStatusOne: "1 project shown",
      copied: "Email copied!",
      copyFail: "Could not copy. The email is {e}",
      progress: "{p}% of the program completed",
      prefsReset: "Preferences reset",
      nameReq: "Please enter your name.",
      subjectReq: "Please choose a subject.",
      msgReq: "Please write a message with at least 10 characters.",
      formFix: "Please review the highlighted fields.",
      formOk: "Opening your email app…",
      subjects: { job: "Job opportunity", intern: "Internship opportunity", project: "Project or partnership", other: "Contact from portfolio" },
      mailGreeting: "Hi Jefferson,",
      mailSign: "Sent from the portfolio contact form.",
      companyLabel: "Company",
      mailDefaultSubject: "Contact from portfolio",
      mailDefaultBody: "Hi Jefferson, I saw your portfolio and would like to talk.",
      whatsText: "Hi Jefferson! I saw your portfolio and would like to talk."
    }
  };

  var original = new WeakMap();
  var current = "pt";

  function remember(el, kind, value) {
    var store = original.get(el) || {};
    if (!(kind in store)) store[kind] = value;
    original.set(el, store);
    return store[kind];
  }

  function apply(lang) {
    current = lang === "en" ? "en" : "pt";
    var isEn = current === "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var pt = remember(el, "text", el.textContent);
      el.textContent = isEn && en[key] != null ? en[key] : pt;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var pt = remember(el, "html", el.innerHTML);
      el.innerHTML = isEn && en[key] != null ? en[key] : pt;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = parts[1].trim();
        var pt = remember(el, "attr:" + attr, el.getAttribute(attr));
        el.setAttribute(attr, isEn && en[key] != null ? en[key] : pt);
      });
    });

    document.documentElement.setAttribute("lang", isEn ? "en" : "pt-BR");
    document.title = t("docTitle");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("metaDesc"));

    document.dispatchEvent(new CustomEvent("jsg:lang", { detail: { lang: current } }));
  }

  function t(key, vars) {
    var str = ui[current][key];
    if (str == null) str = ui.pt[key];
    if (typeof str === "string" && vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.split("{" + k + "}").join(vars[k]);
      });
    }
    return str;
  }

  /* Escolhe o texto no idioma atual em objetos { pt, en } */
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[current] != null ? obj[current] : obj.pt;
  }

  JSG.i18n = {
    apply: apply,
    t: t,
    pick: pick,
    get lang() { return current; }
  };
})();

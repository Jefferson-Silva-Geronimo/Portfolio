/* =========================================================
   Internacionalização (PT-BR / EN)
   O HTML já vem em português; os textos originais são guardados
   na primeira troca e restaurados ao voltar para PT.
   ========================================================= */

(function () {
  var JSG = window.JSG = window.JSG || {};

  var en = {
    "skip": "Skip to projects",
    "brand.label": "Jefferson Geronimo, back to top",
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

    "hero.role": "Junior Data Analyst",
    "hero.lead": "Intern in Vivo's B2B sales department, in São Paulo. Python, SQL, Excel and Power BI.",
    "hero.ctaProjects": "See projects",
    "hero.profiles": "Profiles and résumé",
    "hero.photoAlt": "Photo of Jefferson Geronimo, smiling, wearing glasses and a dark t-shirt",
    "cv.download": "Download résumé",
    "cv.main": "Résumé (PDF)",
    "cv.mainHref": "assets/resume-jefferson-silva-en.pdf",
    "cv.other": "Résumé in Portuguese",
    "cv.otherHref": "assets/curriculo-jefferson-silva.pdf",
    "cv.pt": ", in Portuguese (PDF)",
    "cv.en": ", in English (PDF)",
    "newTab": "(opens in a new tab)",

    "about.title": "About",
    "about.p1": "I'm an intern in Vivo's B2B sales department, where I clean and analyze datasets and prepare reports and presentations that support the department's decisions. On my own initiative, I built Python automations to cut down the team's repetitive tasks.",
    "about.p2": "I'm studying Systems Analysis and Development at Senac-SP and looking for a Junior Data Analyst position. I also develop in Java and TypeScript, which helps me build the tool when it doesn't exist yet.",
    "about.factsLabel": "Quick facts",
    "about.goalLabel": "Goal",
    "about.goal": "Junior Data Analyst",
    "about.nowLabel": "Currently at",
    "about.eduLabel": "Education",
    "about.edu": "Systems Analysis and Development, Senac-SP, 2025 to 2027",
    "about.langLabel": "Languages",
    "about.langs": "Portuguese (native), English B2",
    "about.locLabel": "Location",

    "principles.label": "How I work",
    "principles.q.title": "Quality from the start",
    "principles.q.text": "TDD and BDD drive the code, with unit, integration (Testcontainers) and end-to-end (Playwright) tests.",
    "principles.a.title": "Clear architecture",
    "principles.a.text": "Layered APIs, OpenAPI contracts, decisions recorded as ADRs and a system view using the C4 model.",
    "principles.d.title": "Continuous delivery",
    "principles.d.text": "Docker, GitHub Actions pipelines, SonarCloud analysis and Conventional Commits for a readable history.",

    "projects.title": "Contracts",
    "projects.fallback.automation": "Sales Report Automation",
    "projects.fallback.resources": "Resource Organizer",
    "projects.fallback.payments": "Orders and Payments Microservices",
    "projects.fallback.vehicles": "Vehicle CRUD API",
    "projects.sub": "My projects written as contracts: problem, what I did, tools, result and source. Every number comes from the source cited in each one.",
    "projects.filterLabel": "Filter projects by area",
    "projects.filter.all": "All",
    "projects.filter.data": "Data and automation",
    "projects.filter.fullstack": "Full stack",
    "projects.filter.backend": "Back end",
    "projects.group.data": "Data",
    "projects.group.engineering": "Engineering",
    "projects.extrasTitle": "Other study projects",

    "exp.title": "Experience",
    "exp.vivo.role": "Vivo (Telefônica Brasil), B2B sales department",
    "exp.vivo.date": "Apr 2026 to present",
    "exp.vivo.1": "Update, clean and analyze datasets, with pivot tables, charts and presentations that support the department's decisions.",
    "exp.vivo.2": "On my own initiative, built Python (Pandas) automations to clean, consolidate and generate reports, cutting the team's manual and repetitive tasks.",
    "exp.vivo.3": "Built an internal application to consolidate and analyze sales data.",
    "exp.vivo.4": "Support the sales team with administrative processes and data extraction for daily operations.",
    "exp.tools": "Tools:",
    "exp.rs.role": "RS Distribuidora, administrative assistant",
    "exp.rs.date": "Nov 2020 to May 2021",
    "exp.rs.1": "Issued invoices and created orders for picking goods and preparing shipments, keeping the operational flow running.",
    "exp.rs.2": "Served customers and sales representatives and supported internal operational requests.",

    "skills.title": "Skills",
    "skills.data": "Data and automation",
    "skills.data.list": "Python, SQL, Pandas, NumPy, Excel (pivot tables), Power BI, Matplotlib, Seaborn, Jupyter",
    "skills.db": "Databases",
    "skills.db.list": "PostgreSQL, MySQL, Oracle PL/SQL, Flyway, data modeling",
    "skills.langs": "Programming languages",
    "skills.backend": "Back end",
    "skills.backend.list": "Java 21, Spring Boot 3, REST APIs, Spring Security, JWT, Spring Data JPA, Hibernate, OpenAPI, Maven, Node, Express, Prisma",
    "skills.front": "Front end and mobile",
    "skills.micro": "Microservices",
    "skills.qa": "Testing and quality",
    "skills.devops": "Delivery (DevOps)",
    "skills.practices": "Practices",
    "skills.practices.list": "Scrum, Kanban, Conventional Commits, ADR, C4 model, test planning, traceability matrix, Figma",

    "edu.title": "Education and certifications",
    "edu.degreeType": "Associate degree (technology)",
    "edu.degree": "Systems Analysis and Development",
    "edu.date": "Feb 2025 to Jul 2027 (expected)",
    "edu.desc": "Object-oriented programming, databases, software engineering and quality, web and mobile development, and agile methodologies.",
    "edu.certs": "Certifications",
    "edu.udemy": "Hands-on Technical Support",
    "edu.moreCourses": "Other complementary courses",
    "edu.java": "Java OOP",
    "edu.python": "Python 3, Worlds 1, 2 and 3",
    "edu.algorithms": "Algorithms",
    "edu.htmlcss": "HTML, CSS and JavaScript",
    "edu.programming": "Programming",

    "contact.title": "Contact",
    "contact.lead": "Available for Junior Data Analyst roles. If my profile fits your team, reach me through any of the channels below.",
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

    "footer.role": "Junior Data Analyst · Python · SQL · Power BI",
    "footer.github": "GitHub (opens in a new tab)",
    "footer.linkedin": "LinkedIn (opens in a new tab)",
    "footer.top": "Back to top ↑",

    "dialog.close": "Close details",
    "dialog.problem": "Problem",
    "dialog.highlights": "What I did",
    "dialog.stack": "Tools",
    "shot.label": "Enlarged screen",
    "shot.close": "Close"
  };

  /* Textos usados pelos scripts (não estão no HTML) */
  var ui = {
    pt: {
      docTitle: "Jefferson Geronimo | Analista de Dados Júnior",
      metaDesc: "Portfólio de Jefferson Geronimo, Analista de Dados Júnior em São Paulo: projetos de dados com Python, SQL, Excel e Power BI, e projetos de desenvolvimento.",
      motionPause: "Pausar animação",
      motionPlay: "Ligar animação",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      details: "Ver detalhes",
      github: "Abrir no GitHub",
      problem: "Problema",
      work: "O que fiz",
      tools: "Ferramentas",
      result: "Resultado",
      enlarge: "Ampliar: {t}",
      newTab: "(abre em nova aba)",
      filterStatus: "{n} projetos exibidos",
      filterStatusOne: "1 projeto exibido",
      copied: "E-mail copiado!",
      copyFail: "Não foi possível copiar. O e-mail é {e}",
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
      docTitle: "Jefferson Geronimo | Junior Data Analyst",
      metaDesc: "Portfolio of Jefferson Geronimo, Junior Data Analyst in São Paulo: data projects with Python, SQL, Excel and Power BI, plus software projects.",
      motionPause: "Pause animation",
      motionPlay: "Play animation",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      details: "View details",
      github: "Open on GitHub",
      problem: "Problem",
      work: "What I did",
      tools: "Tools",
      result: "Result",
      enlarge: "Enlarge: {t}",
      newTab: "(opens in a new tab)",
      filterStatus: "{n} projects shown",
      filterStatusOne: "1 project shown",
      copied: "Email copied!",
      copyFail: "Could not copy. The email is {e}",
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

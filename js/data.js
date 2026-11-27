/* =========================================================
   Conteúdo dos projetos (PT/EN) e dados de contato.
   Para adicionar um projeto, basta incluir um objeto em JSG.projects
   e uma capa com o mesmo "id" em js/covers.js.
   ========================================================= */

window.JSG = window.JSG || {};

/*
  E-mail e telefone ficam fragmentados de propósito: assim não aparecem
  em texto puro no HTML/JS e ficam mais difíceis de coletar por robôs de spam.
*/
JSG.contact = {
  mail: function () {
    return ["jefferson", "sg2703"].join(".") + String.fromCharCode(64) + ["gmail", "com"].join(".");
  },
  phone: function () {
    return ["55", "11", "97650", "9342"].join("");
  }
};

JSG.projects = [
  {
    id: "organizacao-recursos",
    featured: true,
    categories: ["fullstack", "backend"],
    github: "https://github.com/Jefferson-Silva-Geronimo/Projeto-QA-Organizador-de-Recursos-Jefferson",
    title: { pt: "Organização de Recursos", en: "Resource Organizer" },
    type: { pt: "Full Stack · Qualidade de Software", en: "Full Stack · Software Quality" },
    short: {
      pt: "Sistema de reservas que aloca salas, professores e materiais sem conflito de horário, mesmo com pedidos simultâneos. Construído com TDD/BDD, com mais de 1.500 testes automatizados e 97% de cobertura.",
      en: "Booking system that allocates rooms, teachers and equipment with no schedule conflicts, even under concurrent requests. Built with TDD/BDD, 1,500+ automated tests and 97% coverage."
    },
    description: {
      pt: "Sistema de reservas full stack com três perfis de acesso e fluxo completo de aprovação, retirada e devolução. Foi desenvolvido com TDD e BDD do início ao fim, com pipeline de CI e documentação de qualidade de nível profissional.",
      en: "Full stack booking system with three access roles and a complete approval, pick-up and return flow. Built with TDD and BDD from start to finish, with a CI pipeline and professional-grade quality documentation."
    },
    problem: {
      pt: "Reservas controladas manualmente geram conflitos de horário e disputa por recursos, principalmente quando vários pedidos chegam ao mesmo tempo. O sistema precisava garantir que nenhum recurso fosse alocado duas vezes, mesmo sob concorrência.",
      en: "Manually managed bookings lead to schedule conflicts and competition for resources, especially when several requests arrive at once. The system had to guarantee that no resource is ever double-booked, even under concurrency."
    },
    highlights: {
      pt: [
        "API REST em camadas com Java 21 e Spring Boot 3, autenticação por token Bearer e contrato OpenAPI.",
        "PostgreSQL com migrations versionadas pelo Flyway e front-end em React, Vite e TypeScript com 11 telas.",
        "Mais de 1.500 testes: 665 no back-end, 910 no front-end e 5 E2E, com JUnit, MockMvc, Testcontainers, Cucumber, Vitest e Playwright.",
        "97% de cobertura de linhas (JaCoCo) e Quality Gate aprovado no SonarCloud, com 0 bugs e 0 vulnerabilidades.",
        "CI no GitHub Actions com Docker e Docker Compose, testes de carga com JMeter, varredura de segredos (gitleaks) e Dependabot.",
        "Plano de testes, 141 casos de teste, matriz de rastreabilidade (RTM), 27 defeitos tratados com análise de causa raiz, ADRs e modelo C4."
      ],
      en: [
        "Layered REST API with Java 21 and Spring Boot 3, Bearer token authentication and an OpenAPI contract.",
        "PostgreSQL with Flyway-versioned migrations and a React, Vite and TypeScript front end with 11 screens.",
        "1,500+ tests: 665 back end, 910 front end and 5 E2E, using JUnit, MockMvc, Testcontainers, Cucumber, Vitest and Playwright.",
        "97% line coverage (JaCoCo) and a passing SonarCloud Quality Gate with 0 bugs and 0 vulnerabilities.",
        "CI on GitHub Actions with Docker and Docker Compose, JMeter load tests, secret scanning (gitleaks) and Dependabot.",
        "Test plan, 141 test cases, requirements traceability matrix (RTM), 27 defects handled with root cause analysis, ADRs and a C4 model."
      ]
    },
    metrics: [
      { value: "1.500+", valueEn: "1,500+", pt: "testes automatizados", en: "automated tests" },
      { value: "97%", pt: "cobertura de código", en: "code coverage" },
      { value: "141", pt: "casos de teste documentados", en: "documented test cases" },
      { value: "0", pt: "bugs no SonarCloud", en: "bugs on SonarCloud" },
      { value: "11", pt: "telas no front-end", en: "front-end screens" },
      { value: "27", pt: "defeitos com causa raiz", en: "defects root-caused" }
    ],
    tech: ["Java 21", "Spring Boot 3", "PostgreSQL", "Flyway", "OpenAPI", "React", "TypeScript", "Vite", "JUnit", "MockMvc", "Testcontainers", "Cucumber", "Playwright", "Vitest", "JMeter", "Docker", "GitHub Actions", "SonarCloud"]
  },
  {
    id: "microsservicos",
    categories: ["backend"],
    github: "https://github.com/Jefferson-Silva-Geronimo/SistemaDePagamentosMS",
    title: { pt: "Microsserviços de Pedidos e Pagamentos", en: "Orders & Payments Microservices" },
    type: { pt: "Back-end · Microsserviços", en: "Back end · Microservices" },
    short: {
      pt: "Arquitetura distribuída com Eureka, API Gateway e serviços independentes, resiliente a falhas com Circuit Breaker.",
      en: "Distributed architecture with Eureka, an API Gateway and independent services, fault-tolerant through a Circuit Breaker."
    },
    description: {
      pt: "Arquitetura de microsserviços com Service Discovery, API Gateway e serviços independentes de Pedidos e Pagamentos, cada um com responsabilidades e banco de dados próprios.",
      en: "Microservice architecture with Service Discovery, an API Gateway and independent Orders and Payments services, each with its own responsibilities and database."
    },
    problem: {
      pt: "Em um fluxo de compra, uma falha no serviço de pagamentos não pode derrubar todo o sistema. A proposta era separar responsabilidades em serviços que se encontram e se comunicam de forma resiliente.",
      en: "In a checkout flow, a failure in the payments service must not bring the whole system down. The goal was to split responsibilities into services that discover and talk to each other resiliently."
    },
    highlights: {
      pt: [
        "Service Discovery com Eureka Server e API Gateway como ponto único de entrada.",
        "Comunicação entre serviços com OpenFeign.",
        "Tolerância a falhas com Circuit Breaker (Resilience4j), evitando falhas em cascata.",
        "Persistência com Spring Data JPA e MySQL, com versionamento do banco pelo Flyway."
      ],
      en: [
        "Service Discovery with Eureka Server and an API Gateway as the single entry point.",
        "Service-to-service communication with OpenFeign.",
        "Fault tolerance with a Circuit Breaker (Resilience4j) to prevent cascading failures.",
        "Persistence with Spring Data JPA and MySQL, with database versioning through Flyway."
      ]
    },
    metrics: [
      { value: "4", pt: "aplicações Spring Boot independentes", en: "independent Spring Boot applications" }
    ],
    tech: ["Java", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "OpenFeign", "Resilience4j", "Spring Data JPA", "MySQL", "Flyway", "Maven"]
  },
  {
    id: "automanager",
    categories: ["fullstack", "backend"],
    github: "https://github.com/Jefferson-Silva-Geronimo/Projeto-PI-4-Semestre-Jefferson",
    title: { pt: "AutoManager", en: "AutoManager" },
    type: { pt: "Full Stack · Spring Boot + Angular", en: "Full Stack · Spring Boot + Angular" },
    short: {
      pt: "Sistema de vendas e controle de veículos: API REST protegida com Spring Security e JWT, consumida por um front-end em Angular.",
      en: "Vehicle sales and inventory system: a REST API secured with Spring Security and JWT, consumed by an Angular front end."
    },
    description: {
      pt: "Aplicação full stack para cadastro de clientes, controle do estoque de veículos e registro de vendas, com autenticação e autorização. Desenvolvida como Projeto Integrador da graduação em ADS no Senac.",
      en: "Full stack application for customer registration, vehicle inventory control and sales tracking, with authentication and authorization. Built as the Capstone Project for my Systems Analysis and Development degree at Senac."
    },
    problem: {
      pt: "Controlar estoque e vendas em planilhas separadas facilita erros, como vender um veículo que já saiu do estoque. O sistema centraliza clientes, veículos e vendas em um só lugar, com acesso protegido.",
      en: "Tracking inventory and sales in separate spreadsheets invites mistakes, like selling a car that is no longer in stock. The system centralizes customers, vehicles and sales in one place, with protected access."
    },
    highlights: {
      pt: [
        "API REST em Spring Boot com cadastro de clientes, controle de estoque de veículos e registro de vendas.",
        "Autenticação e autorização com Spring Security e JWT.",
        "Persistência com JPA/Hibernate e MySQL.",
        "Front-end em Angular e TypeScript consumindo a API."
      ],
      en: [
        "Spring Boot REST API for customer registration, vehicle inventory control and sales tracking.",
        "Authentication and authorization with Spring Security and JWT.",
        "Persistence with JPA/Hibernate and MySQL.",
        "Angular and TypeScript front end consuming the API."
      ]
    },
    metrics: [],
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA", "Hibernate", "MySQL", "Angular", "TypeScript", "HTML", "CSS", "Maven"]
  },
  {
    id: "automacao-relatorios",
    categories: ["data"],
    github: "https://github.com/Jefferson-Silva-Geronimo/automacao-relatorio-vendas-python",
    title: { pt: "Automação de Relatórios de Vendas", en: "Sales Report Automation" },
    type: { pt: "Dados e Automação · Python", en: "Data & Automation · Python" },
    short: {
      pt: "Automação em Python que trata dados de vendas e gera relatórios em Excel, eliminando etapas manuais de consolidação.",
      en: "Python automation that cleans sales data and generates Excel reports, removing manual consolidation steps."
    },
    description: {
      pt: "Automação que lê bases de vendas, trata e consolida os dados e entrega relatórios em Excel prontos para uso, sem etapas manuais.",
      en: "Automation that reads sales data, cleans and consolidates it, and delivers ready-to-use Excel reports with no manual steps."
    },
    problem: {
      pt: "Consolidar relatórios de vendas à mão toma tempo e abre espaço para erros de cópia e de fórmula. É a mesma lógica que aplico hoje na Vivo: automatizar o que é repetitivo.",
      en: "Consolidating sales reports by hand is slow and prone to copy and formula errors. It is the same approach I apply at Vivo today: automate what is repetitive."
    },
    highlights: {
      pt: [
        "Leitura e tratamento dos dados de vendas com Pandas.",
        "Consolidação dos indicadores e geração automática do relatório em Excel.",
        "Código organizado em módulos, com dependências declaradas para fácil execução."
      ],
      en: [
        "Reading and cleaning sales data with Pandas.",
        "Consolidating indicators and generating the Excel report automatically.",
        "Modular code with declared dependencies for easy setup."
      ]
    },
    metrics: [],
    tech: ["Python", "Pandas", "Excel"]
  },
  {
    id: "superstore",
    categories: ["data"],
    github: "https://github.com/Jefferson-Silva-Geronimo/superstore-sales-analysis",
    title: { pt: "Superstore Sales Analysis", en: "Superstore Sales Analysis" },
    type: { pt: "Análise de Dados · EDA", en: "Data Analysis · EDA" },
    short: {
      pt: "Análise exploratória de vendas por categoria, região e sazonalidade, com visualizações para apoiar decisões comerciais.",
      en: "Exploratory analysis of sales by category, region and seasonality, with visualizations to support business decisions."
    },
    description: {
      pt: "Análise exploratória do dataset Sample Superstore para identificar padrões de vendas, sazonalidade e comportamento por região, segmento, categoria e forma de entrega.",
      en: "Exploratory analysis of the Sample Superstore dataset to uncover sales patterns, seasonality and behavior by region, segment, category and shipping mode."
    },
    problem: {
      pt: "Dados brutos de vendas não respondem perguntas sozinhos. O objetivo era transformar a base em respostas claras: onde e quando se vende mais e quais categorias puxam o resultado.",
      en: "Raw sales data does not answer questions on its own. The goal was to turn it into clear answers: where and when sales peak, and which categories drive results."
    },
    highlights: {
      pt: [
        "Limpeza, tipagem e preparação da base com Pandas e NumPy.",
        "Análise exploratória (EDA) por categoria, região, segmento e sazonalidade.",
        "Visualizações com Matplotlib e Seaborn, organizadas em notebooks Jupyter."
      ],
      en: [
        "Cleaning, typing and preparing the dataset with Pandas and NumPy.",
        "Exploratory data analysis (EDA) by category, region, segment and seasonality.",
        "Visualizations with Matplotlib and Seaborn, organized in Jupyter notebooks."
      ]
    },
    metrics: [],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"]
  }
];

/* Projetos de estudo (exibidos em formato compacto) */
JSG.extras = [
  {
    id: "crud-veiculos",
    github: "https://github.com/Jefferson-Silva-Geronimo/crudVeiculos-Completo",
    title: { pt: "CRUD de Veículos", en: "Vehicle CRUD API" },
    short: { pt: "API REST com Java, Spring Boot, JPA e MySQL", en: "REST API with Java, Spring Boot, JPA and MySQL" }
  },
  {
    id: "todolist",
    github: "https://github.com/Jefferson-Silva-Geronimo/ToDoList",
    title: { pt: "ToDo List", en: "ToDo List" },
    short: { pt: "Gerenciador de tarefas com HTML, CSS e JavaScript", en: "Task manager with HTML, CSS and JavaScript" }
  }
];

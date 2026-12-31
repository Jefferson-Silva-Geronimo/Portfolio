/* =========================================================
   Conteúdo dos projetos (PT/EN) e dados de contato.
   Para adicionar um projeto, inclua um objeto em JSG.projects:
     group      "data" ou "engineering" (em qual bloco aparece)
     categories filtros em que aparece: data, fullstack, backend
     wide       true para ocupar a linha inteira (com chart, list ou shots)
   Números só entram com a fonte indicada em "source".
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
    id: "superstore",
    group: "data",
    categories: ["data"],
    wide: true,
    github: "https://github.com/Jefferson-Silva-Geronimo/superstore-sales-analysis",
    title: { pt: "Superstore Sales Analysis", en: "Superstore Sales Analysis" },
    type: { pt: "Análise exploratória", en: "Exploratory analysis" },
    status: { pt: "Concluído", en: "Completed" },
    brief: {
      pt: "Saber onde as vendas se concentram, por região, segmento, categoria e época.",
      en: "Find out where sales are concentrated, by region, segment, category and time of year."
    },
    work: {
      pt: "Limpei e preparei a base, fiz a análise exploratória e montei os gráficos em notebooks.",
      en: "Cleaned and prepared the dataset, ran the exploratory analysis and built the charts in notebooks."
    },
    result: {
      pt: "West e East somam cerca de 61% da receita. O segmento Consumer responde por cerca de 51%.",
      en: "West and East add up to about 61% of revenue. The Consumer segment accounts for about 51%."
    },
    source: {
      pt: "Fonte: base pública Sample Superstore, 9.800 linhas de 2015 a 2018.",
      en: "Source: public Sample Superstore dataset, 9,800 rows from 2015 to 2018."
    },
    chart: {
      caption: { pt: "Receita por região, em milhares de dólares", en: "Revenue by region, in thousands of US dollars" },
      rows: [["West", 710], ["East", 670], ["Central", 493], ["South", 389]],
      highlight: 2,
      total: { pt: "Total de US$ 2,26 milhões.", en: "Total of US$ 2.26 million." }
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
    metrics: [
      { value: "9.800", valueEn: "9,800", pt: "linhas analisadas", en: "rows analyzed" },
      { value: "4.922", valueEn: "4,922", pt: "pedidos", en: "orders" },
      { value: "US$ 2,26 mi", valueEn: "US$ 2.26M", pt: "de receita, de 2015 a 2018", en: "in revenue, 2015 to 2018" }
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"]
  },
  {
    id: "automacao-relatorios",
    group: "data",
    categories: ["data"],
    wide: true,
    github: "https://github.com/Jefferson-Silva-Geronimo/automacao-relatorio-vendas-python",
    title: { pt: "Automação de Relatórios de Vendas", en: "Sales Report Automation" },
    type: { pt: "Automação", en: "Automation" },
    status: { pt: "Concluído", en: "Completed" },
    brief: {
      pt: "Consolidar relatórios à mão toma tempo e abre espaço para erro de cópia e de fórmula.",
      en: "Consolidating reports by hand takes time and invites copy and formula errors."
    },
    work: {
      pt: "Criei um programa em módulos que lê a base, limpa os dados, calcula os indicadores e gera o relatório.",
      en: "Built a modular program that reads the dataset, cleans it, calculates the indicators and generates the report."
    },
    result: {
      pt: "Relatório em Excel gerado sem etapas manuais de consolidação.",
      en: "Excel report generated with no manual consolidation steps."
    },
    source: { pt: "Fonte: código do repositório.", en: "Source: repository code." },
    list: {
      caption: { pt: "O que o relatório calcula", en: "What the report calculates" },
      items: {
        pt: ["Receita", "Lucro", "Quantidade vendida", "Pedidos", "Clientes", "Ticket médio", "Margem"],
        en: ["Revenue", "Profit", "Quantity sold", "Orders", "Customers", "Average order value", "Margin"]
      }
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
    id: "autocenter",
    group: "engineering",
    categories: ["fullstack", "backend"],
    wide: true,
    github: "https://github.com/Jefferson-Silva-Geronimo/Projeto-PI-4-Semestre-Jefferson",
    title: { pt: "AutoCenter", en: "AutoCenter" },
    type: { pt: "Aplicativo móvel", en: "Mobile app" },
    status: { pt: "MVP, não publicado", en: "MVP, not released" },
    brief: {
      pt: "Centro automotivo com agendamento informal, orçamento verbal e sem controle integrado.",
      en: "Auto service center with informal scheduling, verbal quotes and no integrated control."
    },
    work: {
      pt: "Projeto integrador individual: aplicativo, API e banco de dados.",
      en: "Individual capstone project: app, API and database."
    },
    result: {
      pt: "48 de 53 requisitos funcionais e 271 testes automatizados. No Accessibility Scanner, os apontamentos caíram de 952 para 337.",
      en: "48 of 53 functional requirements and 271 automated tests. In Accessibility Scanner, findings dropped from 952 to 337."
    },
    source: { pt: "Fonte: documentação do projeto (2026).", en: "Source: project documentation (2026)." },
    shots: {
      caption: { pt: "Telas do protótipo no Figma, com dados fictícios.", en: "Screens from the Figma prototype, with fictional data (in Portuguese)." },
      items: [
        { src: "assets/img/os.webp", width: 462, height: 1215, pt: "Ordem de serviço aguardando aprovação", en: "Work order awaiting approval" },
        { src: "assets/img/painel.webp", width: 585, height: 1536, pt: "Painel do atendente", en: "Front desk dashboard" },
        { src: "assets/img/agenda.webp", width: 585, height: 1515, pt: "Agenda do dia", en: "Daily schedule" }
      ]
    },
    description: {
      pt: "Aplicativo para centro automotivo e lava-rápido, com API e banco de dados. Desenvolvido como Projeto Integrador da graduação em ADS no Senac. O MVP está pronto, mas ainda não foi publicado.",
      en: "App for an auto service center and car wash, with its own API and database. Built as the Capstone Project for my Systems Analysis and Development degree at Senac. The MVP is done but has not been released yet."
    },
    problem: {
      pt: "O agendamento era informal, o orçamento era verbal e não havia um controle que ligasse agenda, serviço e caixa.",
      en: "Scheduling was informal, quotes were verbal, and nothing connected the schedule, the service and the cash register."
    },
    highlights: {
      pt: [
        "Agendamento por box, ordem de serviço com aprovação de itens extras pelo cliente, caixa, loja com retirada e painel de gestão.",
        "API REST em Node e Express com TypeScript, Prisma e PostgreSQL: 27 modelos de dados e 112 rotas.",
        "Aplicativo em React Native com Expo, com tipos e validações compartilhados com a API.",
        "271 testes automatizados e auditoria de acessibilidade: de 952 para 337 apontamentos no Accessibility Scanner."
      ],
      en: [
        "Scheduling by service bay, work orders with customer approval of extra items, cash register, store with in-person pickup and a management dashboard.",
        "REST API in Node and Express with TypeScript, Prisma and PostgreSQL: 27 data models and 112 routes.",
        "React Native app with Expo, sharing types and validation with the API.",
        "271 automated tests and an accessibility audit: from 952 to 337 findings in Accessibility Scanner."
      ]
    },
    metrics: [
      { value: "48 de 53", valueEn: "48 of 53", pt: "requisitos funcionais", en: "functional requirements" },
      { value: "271", pt: "testes automatizados", en: "automated tests" },
      { value: "112", pt: "rotas na API", en: "API routes" }
    ],
    tech: ["TypeScript", "React Native", "Expo", "Node", "Express", "Prisma", "PostgreSQL"]
  },
  {
    id: "organizacao-recursos",
    group: "engineering",
    categories: ["fullstack", "backend"],
    github: "https://github.com/Jefferson-Silva-Geronimo/Projeto-QA-Organizador-de-Recursos-Jefferson",
    title: { pt: "Organização de Recursos", en: "Resource Organizer" },
    type: { pt: "Full stack e qualidade", en: "Full stack and quality" },
    status: { pt: "Versão v1.0.0-rc5", en: "Version v1.0.0-rc5" },
    brief: {
      pt: "Reservas de salas, professores e materiais sem conflito de horário, mesmo com pedidos simultâneos.",
      en: "Book rooms, teachers and equipment with no schedule conflicts, even under simultaneous requests."
    },
    work: {
      pt: "API, interface web e testes guiados por TDD e BDD, com integração contínua.",
      en: "API, web interface and tests driven by TDD and BDD, with continuous integration."
    },
    result: {
      pt: "1.585 testes (670 no back-end, 910 no front-end e 5 de ponta a ponta) e 97,84% de cobertura de linhas no back-end.",
      en: "1,585 tests (670 back end, 910 front end and 5 end-to-end) and 97.84% line coverage on the back end."
    },
    source: { pt: "Fonte: README do repositório, execução E-27.", en: "Source: repository README, run E-27." },
    toolsShort: ["Java 21", "Spring Boot 3", "PostgreSQL", "React", "TypeScript", "Docker"],
    description: {
      pt: "Sistema de reservas full stack com três perfis de acesso e fluxo completo de aprovação, retirada e devolução. Foi desenvolvido com TDD e BDD, com integração contínua e documentação de qualidade.",
      en: "Full stack booking system with three access roles and a complete approval, pick-up and return flow. Built with TDD and BDD, with continuous integration and quality documentation."
    },
    problem: {
      pt: "Reservas controladas manualmente geram conflitos de horário e disputa por recursos, principalmente quando vários pedidos chegam ao mesmo tempo. O sistema precisava garantir que nenhum recurso fosse alocado duas vezes, mesmo sob concorrência.",
      en: "Manually managed bookings lead to schedule conflicts and competition for resources, especially when several requests arrive at once. The system had to guarantee that no resource is ever double-booked, even under concurrency."
    },
    highlights: {
      pt: [
        "API REST em camadas com Java 21 e Spring Boot 3, autenticação por token Bearer e contrato OpenAPI.",
        "PostgreSQL com migrations versionadas pelo Flyway e front-end em React, Vite e TypeScript com 11 telas.",
        "1.585 testes: 670 no back-end, 910 no front-end e 5 E2E, com JUnit, MockMvc, Testcontainers, Cucumber, Vitest e Playwright.",
        "97,84% de cobertura de linhas no back-end (JaCoCo) e Quality Gate aprovado no SonarCloud, com 0 bugs e 0 vulnerabilidades.",
        "CI no GitHub Actions com Docker e Docker Compose, testes de carga com JMeter, varredura de segredos (gitleaks) e Dependabot.",
        "Plano e casos de teste, matriz de rastreabilidade (RTM), defeitos tratados com análise de causa raiz, ADRs e modelo C4."
      ],
      en: [
        "Layered REST API with Java 21 and Spring Boot 3, Bearer token authentication and an OpenAPI contract.",
        "PostgreSQL with Flyway-versioned migrations and a React, Vite and TypeScript front end with 11 screens.",
        "1,585 tests: 670 back end, 910 front end and 5 E2E, using JUnit, MockMvc, Testcontainers, Cucumber, Vitest and Playwright.",
        "97.84% line coverage on the back end (JaCoCo) and a passing SonarCloud Quality Gate with 0 bugs and 0 vulnerabilities.",
        "CI on GitHub Actions with Docker and Docker Compose, JMeter load tests, secret scanning (gitleaks) and Dependabot.",
        "Test plan and test cases, requirements traceability matrix (RTM), defects handled with root cause analysis, ADRs and a C4 model."
      ]
    },
    metrics: [
      { value: "1.585", valueEn: "1,585", pt: "testes automatizados", en: "automated tests" },
      { value: "97,84%", valueEn: "97.84%", pt: "de linhas cobertas no back-end", en: "back-end line coverage" },
      { value: "11", pt: "telas no front-end", en: "front-end screens" }
    ],
    tech: ["Java 21", "Spring Boot 3", "PostgreSQL", "Flyway", "OpenAPI", "React", "TypeScript", "Vite", "JUnit", "MockMvc", "Testcontainers", "Cucumber", "Playwright", "Vitest", "JMeter", "Docker", "GitHub Actions", "SonarCloud"]
  },
  {
    id: "microsservicos",
    group: "engineering",
    categories: ["backend"],
    github: "https://github.com/Jefferson-Silva-Geronimo/SistemaDePagamentosMS",
    title: { pt: "Microsserviços de Pedidos e Pagamentos", en: "Orders and Payments Microservices" },
    type: { pt: "Back-end", en: "Back end" },
    status: { pt: "Projeto de estudo", en: "Study project" },
    brief: {
      pt: "Uma falha no pagamento não pode derrubar o fluxo de compra inteiro.",
      en: "A payment failure must not bring down the entire checkout flow."
    },
    work: {
      pt: "Separei o sistema em quatro aplicações: descoberta de serviços, gateway, pedidos e pagamentos.",
      en: "Split the system into four applications: service discovery, gateway, orders and payments."
    },
    result: { pt: "Circuit Breaker entre os serviços, para evitar falha em cascata.", en: "Circuit Breaker between the services, to prevent cascading failures." },
    source: { pt: "Fonte: README do repositório.", en: "Source: repository README." },
    toolsShort: ["Java", "Spring Cloud", "Eureka", "OpenFeign", "Resilience4j", "MySQL", "Flyway"],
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

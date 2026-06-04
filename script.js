const projects = [
  {
    id: 1,
    title: "Automação de Relatórios de Vendas",
    shortDesc: "Automação para processamento de dados e geração de relatórios em Excel.",
    description: "Projeto desenvolvido em Python para automatizar o tratamento de dados de vendas e gerar relatórios executivos em Excel com indicadores comerciais relevantes.",
    problem: "Reduzir tarefas manuais no tratamento de bases e padronizar a geração de relatórios comerciais para apoiar análises e decisões.",
    tech: ["Python", "Pandas", "Excel", "OpenPyXL", "Automação"],
    highlights: [
      "Leitura e tratamento de dados em CSV",
      "Geração automatizada de relatório em Excel",
      "Organização modular do projeto",
      "Aplicação prática de automação em cenário corporativo"
    ],
    github: "https://github.com/Jefferson-Silva-Geronimo/automacao-relatorio-vendas-python",
    image: "assets/automacao-relatorios.png",
    category: "main",
    type: "Dados e Automação"
  },
  {
    id: 2,
    title: "Superstore Sales Analysis",
    shortDesc: "Análise exploratória de dados de vendas com Python.",
    description: "Projeto de análise de dados utilizando Python para explorar vendas, categorias, regiões, sazonalidades e padrões relevantes em um dataset comercial.",
    problem: "Transformar dados brutos de vendas em informações úteis, identificando padrões e oportunidades por meio de análise exploratória.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    highlights: [
      "Análise exploratória de dados",
      "Tratamento e preparação da base",
      "Visualizações para identificação de padrões",
      "Interpretação de comportamento comercial"
    ],
    github: "https://github.com/Jefferson-Silva-Geronimo/superstore-sales-analysis",
    image: "assets/superstore-analysis.png",
    category: "main",
    type: "Análise de Dados"
  },
  {
    id: 3,
    title: "CRUD de Veículos",
    shortDesc: "API REST em Java para gerenciamento de veículos.",
    description: "Aplicação backend desenvolvida com Java e Spring Boot, contendo operações completas de cadastro, consulta, atualização e exclusão de veículos.",
    problem: "Criar uma API organizada para gerenciar dados de veículos, aplicando boas práticas de backend e estruturação de endpoints REST.",
    tech: ["Java", "Spring Boot", "API REST", "MySQL", "JPA", "Postman"],
    highlights: [
      "Operações CRUD completas",
      "Integração com banco de dados relacional",
      "Estrutura backend organizada",
      "Testes de requisições HTTP com Postman"
    ],
    github: "https://github.com/Jefferson-Silva-Geronimo/crudVeiculos-Completo",
    image: "assets/crud-veiculos.png",
    category: "main",
    type: "Backend"
  },
  {
    id: 4,
    title: "Sistema de Pagamentos MS",
    shortDesc: "Projeto backend com conceitos de microsserviços.",
    description: "Sistema desenvolvido para simular uma arquitetura de microsserviços aplicada ao contexto de pagamentos, utilizando comunicação entre serviços e descoberta de serviços.",
    problem: "Representar um cenário distribuído em que diferentes serviços precisam se comunicar de forma organizada para executar operações relacionadas a pagamentos.",
    tech: ["Java", "Spring Boot", "Microsserviços", "OpenFeign", "Eureka", "API REST"],
    highlights: [
      "Arquitetura baseada em microsserviços",
      "Comunicação entre serviços com OpenFeign",
      "Service discovery com Eureka",
      "Separação de responsabilidades entre aplicações"
    ],
    github: "https://github.com/Jefferson-Silva-Geronimo/SistemaDePagamentosMS",
    image: "assets/sistema-pagamentos.png",
    category: "main",
    type: "Backend e Arquitetura"
  },
  {
    id: 5,
    title: "ToDo List",
    shortDesc: "Aplicação web para gerenciamento de tarefas.",
    description: "Projeto front-end para gerenciamento de tarefas, com funcionalidades de criação, listagem e controle de atividades.",
    problem: "Criar uma interface simples para organizar tarefas e praticar fundamentos de front-end, manipulação de DOM e estruturação visual.",
    tech: ["HTML", "CSS", "JavaScript", "DOM"],
    highlights: [
      "Manipulação de elementos na tela",
      "Estruturação de interface responsiva",
      "Prática de lógica com JavaScript",
      "Organização de tarefas em aplicação web"
    ],
    github: "https://github.com/Jefferson-Silva-Geronimo/ToDoList",
    image: "assets/todolist.png",
    category: "secondary",
    type: "Front-end"
  }
];

const certificates = [
  {
    title: "Computer Hardware Basics",
    issuer: "Cisco Academy"
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Academy"
  },
  {
    title: "Database Foundations",
    issuer: "Oracle Academy"
  },
  {
    title: "Database Design",
    issuer: "Oracle Academy"
  },
  {
    title: "Java POO",
    issuer: "Curso em Vídeo"
  },
  {
    title: "Python 3 - Mundo 1",
    issuer: "Curso em Vídeo"
  },
  {
    title: "Python 3 - Mundo 2",
    issuer: "Curso em Vídeo"
  },
  {
    title: "Python 3 - Mundo 3",
    issuer: "Curso em Vídeo"
  },
  {
    title: "JavaScript",
    issuer: "Curso em Vídeo"
  },
  {
    title: "Algoritmo",
    issuer: "Curso em Vídeo"
  },
  {
    title: "HTML",
    issuer: "DevMedia"
  },
  {
    title: "CSS",
    issuer: "DevMedia"
  },
  {
    title: "JavaScript",
    issuer: "DevMedia"
  },
  {
    title: "Programação",
    issuer: "DevMedia"
  }
];

const mainContainer = document.getElementById("projects-main");
const secondaryContainer = document.getElementById("projects-secondary");
const certificatesList = document.getElementById("certificates-list");

const modal = document.getElementById("project-modal");
const modalImage = document.getElementById("modal-image");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalProblem = document.getElementById("modal-problem");
const modalTechs = document.getElementById("modal-techs");
const modalHighlights = document.getElementById("modal-highlights");
const modalGithub = document.getElementById("modal-github");

function renderProjects() {
  if (!mainContainer || !secondaryContainer) {
    console.error("Containers de projetos não encontrados no HTML.");
    return;
  }

  const mainProjects = projects.filter(project => project.category === "main");
  const secondaryProjects = projects.filter(project => project.category === "secondary");

  mainContainer.innerHTML = "";
  secondaryContainer.innerHTML = "";

  mainProjects.forEach((project, index) => {
    const card = createProjectCard(project, index + 1);
    mainContainer.appendChild(card);
  });

  secondaryProjects.forEach((project, index) => {
    const card = createProjectCard(project, index + 1);
    secondaryContainer.appendChild(card);
  });
}

function createProjectCard(project, index) {
  const card = document.createElement("article");

  card.className = "project-card";
  card.tabIndex = 0;

  card.innerHTML = `
    <div class="project-card-content">
      <div class="project-card-number">${String(index).padStart(2, "0")}</div>
      <h3>${project.title}</h3>
      <p>${project.shortDesc}</p>
    </div>

    <div class="project-card-footer">
      <span>${project.type}</span>
      <span>+</span>
    </div>
  `;

  card.addEventListener("click", () => {
    openModal(project.id);
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      openModal(project.id);
    }
  });

  return card;
}

function renderCertificates() {
  if (!certificatesList) {
    console.error("Container de certificados não encontrado no HTML.");
    return;
  }

  certificatesList.innerHTML = "";

  certificates.forEach(certificate => {
    const card = document.createElement("article");

    card.className = "certificate-card";

    card.innerHTML = `
      <strong>${certificate.title}</strong>
      <span>${certificate.issuer}</span>
    `;

    certificatesList.appendChild(card);
  });
}

function openModal(projectId) {
  const project = projects.find(item => item.id === projectId);

  if (!project) {
    console.error("Projeto não encontrado.");
    return;
  }

  if (
    !modal ||
    !modalImage ||
    !modalCategory ||
    !modalTitle ||
    !modalDescription ||
    !modalProblem ||
    !modalTechs ||
    !modalHighlights ||
    !modalGithub
  ) {
    console.error("Um ou mais elementos do modal não foram encontrados no HTML.");
    return;
  }

  modalImage.src = project.image;
  modalImage.alt = `Captura de tela do projeto ${project.title}`;

  modalCategory.textContent = project.type;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalProblem.textContent = project.problem;
  modalGithub.href = project.github;

  modalTechs.innerHTML = "";
  modalHighlights.innerHTML = "";

  project.tech.forEach(tech => {
    const span = document.createElement("span");
    span.textContent = tech;
    modalTechs.appendChild(span);
  });

  project.highlights.forEach(highlight => {
    const li = document.createElement("li");
    li.textContent = highlight;
    modalHighlights.appendChild(li);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  if (!modal) {
    return;
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
    closeModal();
  }
});

renderProjects();
renderCertificates();
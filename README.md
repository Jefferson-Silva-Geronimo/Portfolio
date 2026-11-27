# Portfólio · Jefferson Silva Geronimo

Portfólio pessoal de desenvolvedor back-end Java, publicado no GitHub Pages:
**https://jefferson-silva-geronimo.github.io/Portfolio/**

## Destaques

- Tema escuro e claro (segue o sistema ou a escolha do visitante)
- Versão em português e inglês
- Painel de acessibilidade: tamanho do texto, reduzir animações e sublinhar links
- Navegação por teclado, link "pular para o conteúdo", foco visível e textos para leitores de tela
- Projetos com filtros, capas ilustradas em SVG e modal de detalhes
- Formulário de contato sem backend (abre o cliente de e-mail) e download do currículo em PDF, em português e em inglês
- E-mail e telefone não ficam em texto puro no código, o que dificulta a coleta por robôs

## Estrutura

```
index.html            Página principal (conteúdo em PT-BR)
404.html              Página de erro do GitHub Pages
css/
  tokens.css          Cores, tipografia e temas
  base.css            Reset, acessibilidade e utilitários
  components.css      Header, botões, cards, modal, formulário
  sections.css        Estilos de cada seção
js/
  data.js             Projetos (PT/EN) e dados de contato
  i18n.js             Traduções para inglês
  covers.js           Capas SVG dos projetos
  preferences.js      Tema, idioma e acessibilidade
  projects.js         Renderização, filtros e modal dos projetos
  contact.js          Links de contato e formulário
  main.js             Inicialização e interações gerais
assets/
  curriculo-jefferson-silva.pdf     Currículo em português
  resume-jefferson-silva-en.pdf     Currículo em inglês
  img/                Foto de perfil e favicon
```

Sem dependências nem etapa de build: HTML, CSS e JavaScript puros.

## Como editar

- **Adicionar um projeto:** inclua um objeto em `JSG.projects` (`js/data.js`) e uma capa com o mesmo `id` em `js/covers.js`.
- **Atualizar o currículo:** substitua `assets/curriculo-jefferson-silva.pdf` (PT) ou `assets/resume-jefferson-silva-en.pdf` (EN) mantendo os mesmos nomes.
- **Textos em inglês:** ficam em `js/i18n.js`, com a mesma chave usada no atributo `data-i18n` do HTML.

## Rodando localmente

Abra o `index.html` no navegador ou use um servidor simples:

```bash
python -m http.server 8000
```

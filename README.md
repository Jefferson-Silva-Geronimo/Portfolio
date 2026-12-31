# Portfólio · Jefferson Silva Geronimo

Portfólio pessoal com foco em Análise de Dados, publicado no GitHub Pages:
**https://jefferson-silva-geronimo.github.io/Portfolio/**

## Destaques

- Projetos em formato de contrato (problema, o que fiz, ferramentas, resultado e fonte), com dados primeiro
- Filtros por área e janela de detalhes de cada projeto
- Versão em português e inglês
- Topo animado (chuva, cabos e varredura) com botão "Pausar animação"; começa desligado quando o sistema pede menos movimento
- Painel de acessibilidade: tamanho do texto, reduzir animações e sublinhar links
- Navegação por teclado, link "Pular para os projetos", foco visível e textos para leitores de tela
- Formulário de contato sem back-end (abre o aplicativo de e-mail) e currículo em PDF, em português e em inglês
- E-mail e telefone não ficam em texto puro no código, o que dificulta a coleta por robôs

## Estrutura

```
index.html            Página principal (conteúdo em PT-BR)
404.html              Página de erro do GitHub Pages
css/
  tokens.css          Fontes locais, cores e medidas
  base.css            Reset, acessibilidade e utilitários
  components.css      Menu, botões, contratos, janelas, formulário
  sections.css        Topo e demais seções
js/
  data.js             Projetos (PT/EN) e dados de contato
  i18n.js             Traduções para inglês
  preferences.js      Idioma e acessibilidade
  hero.js             Animação do topo
  projects.js         Contratos, filtros e janelas
  contact.js          Links de contato e formulário
  main.js             Inicialização e interações gerais
assets/
  curriculo-jefferson-silva.pdf     Currículo em português
  resume-jefferson-silva-en.pdf     Currículo em inglês
  fonts/              Chakra Petch, Barlow e IBM Plex Mono
  img/                Foto, cidade, telas do AutoCenter, favicon e imagem de compartilhamento
```

Sem dependências nem etapa de build: HTML, CSS e JavaScript puros.

## Como editar

- **Adicionar um projeto:** inclua um objeto em `JSG.projects` (`js/data.js`). Os campos estão explicados no início do arquivo. Só use números com a fonte indicada em `source`.
- **Atualizar o currículo:** substitua `assets/curriculo-jefferson-silva.pdf` (PT) ou `assets/resume-jefferson-silva-en.pdf` (EN) mantendo os mesmos nomes.
- **Textos em inglês:** ficam em `js/i18n.js`, com a mesma chave usada no atributo `data-i18n` do HTML.

## Rodando localmente

Abra o `index.html` no navegador ou use um servidor simples:

```bash
python -m http.server 8000
```

## Ao publicar mudanças

Se alterar algum arquivo de `css/` ou `js/`, troque o número `?v=` em todos os links do `index.html`. Assim, quem já visitou o site recebe os arquivos novos em vez dos guardados pelo navegador.

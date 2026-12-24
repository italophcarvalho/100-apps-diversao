# Feature Specification: Galeria dos 100 apps

- **ID / Slug:** `FEAT-0001` (página inicial)
- **Status:** `Approved` (redesign profissional e publicação aprovados pelo usuário em 2026-12-24)
- **Risco classificado:** `Baixo` (página estática, sem dados pessoais nem gravação)
- **Data:** `2026-12-24`

## 1. Intenção

- **Requisito principal:** `Users should be able to see which of the 100 apps are ready and open any of them.`
- **Ator:** quem avalia o portfólio, no celular ou no computador
- **Fora do escopo:** busca, filtros, contato, página própria por app, imagem de compartilhamento

## 2. Critérios de aceitação

1. Mostra os apps prontos, do mais recente ao mais antigo, com uma tela real de cada um.
2. Clicar no app abre o app; "Ver código" abre a pasta dele no GitHub.
3. A contagem e a régua de 100 marcas se ajustam ao número de apps.
4. Funciona por teclado, em tema claro e escuro, sem rolagem lateral a partir de 320 px.
5. Sem JavaScript, os apps prontos continuam visíveis e abrem.

## 3. Como adicionar um app

1. Salve uma tela real do app, com dados fictícios, em 1200 x 800, como `capa.png` na pasta dele.
2. No `index.html` da raiz, copie um `<li class="app">`, cole no topo da lista e troque número, textos, links, imagem e texto alternativo.

O primeiro da lista ganha o destaque sozinho.

## 4. Design

- **Responsável visual:** `frontend-design` (`.agents/skills/frontend-design/SKILL.md`), com `better-accessibility`.
- **Conceito:** página neutra em que as telas dos apps são o conteúdo. Uma família de letras, uma cor de apoio e a régua de progresso.
- **Descartado:** álbum de figurinhas, considerado infantil pelo usuário. Evitar inclinações, adesivos, letras infladas e ilustrações no lugar de telas reais.
- **Tokens:** `tokens.json` está `unconfigured` (revisão 0). O visual é proposta desta página, sem alterar a fonte oficial.

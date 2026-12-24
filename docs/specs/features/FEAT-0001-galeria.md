# Feature Specification: Galeria dos 100 apps

- **ID / Slug:** `FEAT-0001` (página inicial)
- **Status:** `Approved` (visual e publicação aprovados pelo usuário em 2026-12-24)
- **Risco classificado:** `Baixo` (página estática, sem dados pessoais nem gravação)
- **Data:** `2026-12-24`

## 1. Intenção

- **Requisito principal:** `Users should be able to see which of the 100 apps are ready and open any of them.`
- **Ator:** quem visita o portfólio, no celular ou no computador
- **Fora do escopo:** busca, filtros, contato, página própria por app, imagem de compartilhamento

## 2. Critérios de aceitação

1. Mostra 100 espaços numerados, com os apps prontos no lugar de cada número.
2. Clicar na figurinha abre o app; "Ver código" abre a pasta dele no GitHub.
3. A contagem e os espaços vazios se ajustam ao número de apps.
4. Funciona por teclado e sem rolagem lateral a partir de 320 px.
5. Sem JavaScript, os apps prontos continuam visíveis e abrem.

## 3. Como adicionar um app

No `index.html` da raiz, copie o `<li class="app">` mais recente, cole em seguida e troque número, cores, desenho, textos e links. Mantenha a ordem numérica, sem pular números, para não abrir buracos na grade.

## 4. Design

- **Responsável visual:** `frontend-design` (`.agents/skills/frontend-design/SKILL.md`), com `better-accessibility`.
- **Conceito:** álbum de figurinhas. Cada app pronto é uma figurinha colada no seu número.
- **Tokens:** `tokens.json` está `unconfigured` (revisão 0). O visual é proposta desta página, sem alterar a fonte oficial.

## 5. Evidências

- **Navegador:** 360, 640, 768, 900 e 1280 px por captura; 320 px sem rolagem lateral, por medição.
- **Interação:** abrir o app por clique e por Enter; foco visível nos links da figurinha.
- **Contraste calculado:** texto 8,41:1; números vazios 5,49:1; figurinha 18,5:1.
- **Simulação:** 5 apps fictícios, contagem e total de 100 espaços corretos.
- **Não testado:** celular físico, leitor de tela, página sem JavaScript, outros navegadores, site publicado.

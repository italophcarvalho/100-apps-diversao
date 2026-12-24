# Feature Specification: Controle de leitura

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (regra de negócio e persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to register books, update the page they are on, and follow each book's progress, the finished ones and their yearly goal.`
- **Tipo:** `feature`
- **Ator:** pessoa que acompanha as próprias leituras, principalmente pelo celular
- **Resultado observável:** porcentagem de cada livro, lista de terminados e total do ano comparado com a meta
- **Fora do escopo:** busca automática de livros, capas, notas e resenhas, histórico diário de páginas, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Cadastrar livro com título, autor (opcional) e número de páginas.
  2. Trocar a página atual e ver o progresso mudar.
  3. Terminar um livro e vê-lo na estante e na lista do ano.
  4. Definir e mudar a meta de cada ano.
  5. Editar, apagar e desfazer.
  6. Fechar e abrir de novo mantém tudo.
- **Regras:** descritas em "Como as contas são feitas", no `README.md`.
- **Erros e validações:** título obrigatório; páginas de 1 a 20.000; página atual de 0 ao total; meta de 1 a 999; data de término até hoje.
- **Estados:** carregando, sem livros, sem meta, meta batida, falha ao salvar, sem acesso aos dados, modo de teste.

## 3. Dados

- **Livro (um registro cada):** `tipo: "livro"`, `titulo`, `autor`, `paginas`, `pagina`, `cor`, `criadoEm`, `terminadoEm` (data ou `null`).
- **Meta (uma por ano, id `meta-AAAA`):** `tipo: "meta"`, `ano`, `livros`.
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`.
- **Dados de teste:** leituras fictícias.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`.
- Sem dependências; a única rede externa são as fontes do Google Fonts.

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 6 de 6 aprovados.
- **Navegador (`localStorage`, 375 px):** meta, cadastro, campos vazios, página acima do total, atualizar página, terminar, apagar, desfazer, corrigir data para outro ano, trocar de ano e dados mantidos após recarregar.
- **Largura:** sem rolagem lateral em 320 px e 1280 px; tema escuro conferido em 1280 px.
- **Artifact real:** a página abriu o banco e mostrou na hora um registro de teste gravado na área privada, apagado em seguida.
- **Não testado:** gravar pelos botões dentro do artifact real; falha de conexão; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; modo de teste.
- **Design:** responsável visual `frontend-design`. `interface-design`, indicada pelo Coordenador para este tipo de app, não estava entre as skills da sessão. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

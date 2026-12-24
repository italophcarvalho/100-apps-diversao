# Feature Specification: Diário do humor

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (persistência de anotações pessoais)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to log a daily mood from 1 to 5 with one line of text and see the month as a colored calendar and a chart.`
- **Tipo:** `feature`
- **Ator:** pessoa que quer acompanhar o próprio humor, principalmente pelo celular
- **Resultado observável:** calendário colorido pelo humor, gráfico e média do mês
- **Fora do escopo:** lembretes, exportação, busca, mais de um registro por dia, interpretação de saúde

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Escolher um humor de 1 a 5 e escrever uma linha sobre o dia.
  2. Ver o calendário do mês colorido e o gráfico se atualizarem.
  3. Preencher ou mudar dias passados.
  4. Apagar e desfazer.
  5. Fechar e abrir de novo mantém tudo.
- **Regras:** descritas em "Como o app se comporta", no `README.md`.
- **Erros e validações:** texto de até 140 letras; dias futuros bloqueados; texto sem humor fica como rascunho.
- **Estados:** carregando, mês vazio, salvando, falha ao salvar, sem acesso aos dados, uso sem salvar.

## 3. Dados

- **Mês (id `AAAA-MM`):** `dias`, com `humor` e `linha` por dia (dia apagado vira `null` no banco).
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`. Rascunhos ficam sempre no `localStorage`.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`; no SVG entram apenas números validados.
- Sem dependências; a única rede externa é a fonte Rethink Sans (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 6 de 6 aprovados.
- **Navegador (`localStorage`):** rascunho sem humor, registrar, recarregar, apagar, desfazer, editar dia passado, trocar de mês, dia futuro bloqueado, dica do gráfico, texto com HTML exibido como texto.
- **Visual:** 375 px em tema claro, sem rolagem lateral; 1100 px em tema escuro.
- **Artifact real:** a página abriu e chegou à tela de registro com o banco vazio.
- **Não testado:** gravação no banco do artifact real; falha ao salvar; virada do dia; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; contraste calculado.
- **Design:** responsável visual `frontend-design`, com `dataviz` para o gráfico. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

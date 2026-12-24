# Feature Specification: Diário de academia

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (guarda dados pessoais de treino)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to log sets, reps and load for an exercise and see its history and weekly load progress.`
- **Tipo:** `feature`
- **Ator:** pessoa treinando, com o celular na mão entre uma série e outra
- **Resultado observável:** séries do dia, histórico por exercício e gráfico da carga por semana, sempre atualizados
- **Fora do escopo:** cronômetro de descanso, ficha de treino, cardio e tempo, libras, exportação, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Escolher um exercício pronto, buscar pelo nome ou criar um novo.
  2. Anotar carga, repetições e número de séries iguais.
  3. Ver o treino anterior enquanto anota o de hoje.
  4. Ver o histórico do exercício e o gráfico por semana (3 meses, 1 ano, tudo).
  5. Editar ou apagar uma série; anotar em um dia passado.
  6. Fechar e abrir de novo mantém tudo.
- **Regras:**
  - Semana de segunda a domingo; o ponto é a maior carga da semana e, no empate, mais repetições.
  - Exercício só com carga 0 mostra a evolução das repetições.
- **Erros e validações:** carga de 0 a 999 com até 2 casas; repetições de 1 a 999; 1 a 20 séries por vez; dia até hoje; nome de exercício até 40 caracteres e sem repetir. Se salvar falhar, a série sai da barra com aviso.
- **Apagar:** série e exercício podem ser desfeitos por 10 segundos; o exercício pede um segundo toque.
- **Estados:** carregando, sem treinos, salvando, sem acesso aos dados, modo de teste.

## 3. Dados

- **Registro (um por exercício):** `nome`, `grupo`, `criadoEm`, `series` (`{ id: ["AAAA-MM-DD", carga, repetições] }`; `null` marca série apagada).
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`, com aviso na tela.
- **Limite:** 256 KiB por exercício no banco, estimados em mais de 6 mil séries.
- **Concorrência:** anotar usa `update`, que junta só as séries alteradas; gravações do mesmo exercício entram em fila.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`.
- Sem dependências; a única rede externa é a fonte Archivo (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, este contrato; figurinha na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 10 de 10 aprovados.
- **Navegador (banco simulado, 360 px):** anotar uma e várias séries, três toques rápidos sem gravação sobreposta, recorde, falha ao salvar, nova tentativa automática, editar carga e dia, apagar e desfazer série e exercício, renomear, dia passado, busca sem acento, exercício novo, exercício sem peso, registro inválido ignorado, HTML no nome não executado, gráfico por teclado, dados mantidos ao recarregar, sem rolagem lateral, sem erros no console.
- **Navegador (outros):** 1200 px em tema escuro; `localStorage` mantém os dados após recarregar.
- **Contraste calculado:** menor valor 4,99:1 no claro e 5,25:1 no escuro.
- **Artifact real:** abriu conectado ao banco e exibiu ao vivo um exercício fictício, removido em seguida.
- **Não testado:** anotar pelo toque dentro do artifact real; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; virada da meia-noite com o app aberto; modo de teste.
- **Design:** responsável visual `interface-design` (`.agents/skills/interface-design/SKILL.md`), com `dataviz` para o gráfico. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

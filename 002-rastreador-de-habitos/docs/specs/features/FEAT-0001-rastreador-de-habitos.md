# Feature Specification: Rastreador de hábitos

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (guarda dados pessoais de rotina)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to mark a habit as done each day with one tap and see how consistent they have been.`
- **Tipo:** `feature`
- **Ator:** pessoa acompanhando os próprios hábitos, quase sempre no celular
- **Resultado observável:** dias seguidos, calendário do mês pintado e porcentagem de dias cumpridos, sempre atualizados
- **Fora do escopo:** lembretes, metas por semana, quantidades (copos, páginas), reordenar, exportação, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Cadastrar hábito com nome e cor, ou por uma ideia pronta (treinar, ler, beber água).
  2. Um toque marca ou desmarca hoje.
  3. A sequência, o recorde, a porcentagem e o calendário mudam na hora.
  4. Com um hábito escolhido no calendário, tocar em um dia passado corrige a marcação.
  5. Fechar e abrir de novo mantém tudo.
- **Regras:**
  - Hoje sem marcação não quebra a sequência nem reduz a porcentagem.
  - Dias antes do cadastro não contam, a menos que a pessoa marque um deles.
  - 100% só aparece quando não faltou nenhum dia.
- **Erros e validações:** nome obrigatório, até 40 caracteres e sem repetir; se salvar falhar, a marcação volta ao estado anterior com aviso, e o formulário mantém o que foi digitado.
- **Apagar:** pede um segundo toque, informa quantos dias marcados serão perdidos e oferece desfazer por 10 segundos.
- **Estados:** carregando, sem hábitos, salvando, sem acesso aos dados, modo de teste.

## 3. Dados

- **Registro (um por hábito):** `nome`, `cor`, `criadoEm`, `desde` (`AAAA-MM-DD` local), `dias` (`{ "AAAA-MM-DD": true }`).
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`, com aviso na tela.
- **Concorrência:** marcar usa `update`, que junta só o dia alterado; gravações do mesmo hábito entram em fila.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`; cores vêm de uma lista fixa.
- Sem dependências; a única rede externa é a fonte Onest (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, este contrato.
- **Unitários:** `node --test tests/regras.test.mjs`: 7 de 7 aprovados.
- **Navegador (banco simulado, 360 px):** adicionar ideias, marcar, três toques rápidos sem gravação sobreposta, corrigir dia passado, falha ao salvar, nova tentativa automática, criar, nome vazio e repetido, editar mantendo os dias, apagar e desfazer com todos os dias, trocar de mês, registro inválido ignorado, HTML no nome não executado, sem rolagem lateral, sem erros no console.
- **Navegador (outros):** 1100 px em tema escuro; sem conta e modo de teste; `localStorage` mantém os dados após recarregar.
- **Artifact real:** abriu conectado ao banco e exibiu ao vivo um hábito fictício, removido em seguida.
- **Não testado:** marcar pelo toque dentro do artifact real; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; virada da meia-noite com o app aberto.
- **Design:** responsável visual `interface-design` (`.agents/skills/interface-design/SKILL.md`). `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

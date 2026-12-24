# Feature Specification: Planejador de cardápio

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (regra de negócio e persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to plan lunch and dinner from Monday to Sunday and get a merged shopping list they can tick off.`
- **Tipo:** `feature`
- **Ator:** pessoa que planeja a semana em casa e depois usa a lista no mercado, pelo celular
- **Resultado observável:** cardápio da semana e lista de compras sempre calculada a partir dele
- **Fora do escopo:** modo de preparo, preços, calorias, estoque de casa, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Escolher uma ideia, repetir um prato já usado ou criar um novo para cada almoço e jantar.
  2. Ajustar ingredientes e número de pessoas.
  3. Ver a lista com ingredientes repetidos somados, por seção do mercado.
  4. Marcar e desmarcar o que já comprou; incluir itens avulsos; copiar a lista.
  5. Trocar de semana e repetir a semana anterior.
  6. Fechar e abrir de novo mantém tudo.
- **Regras:** descritas em "Como as contas são feitas", no `README.md`.
- **Erros e validações:** ingrediente ilegível e prato sem nome mostram aviso; nomes até 60 caracteres; 1 a 20 pessoas.
- **Desfazer:** troca e retirada de prato, retirada de item avulso, cópia da semana e edição fechada sem salvar.
- **Estados:** carregando, sem pratos, salvando, sem conexão, sem acesso aos dados, modo de teste.

## 3. Dados

- **Registro (um por semana, id é a segunda-feira `AAAA-MM-DD`):**
  - `refeicoes`: `d0a` (almoço de segunda) a `d6j` (jantar de domingo), com `nome`, `pessoas`, `em`, `itens` (`{ n, q, u }`); `null` é refeição retirada.
  - `comprados`: ingrediente -> quantidade comprada (`"g:500|un:2"`); `null` é desmarcado.
  - `extras`: itens avulsos.
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`.
- **Falta de conexão:** mudanças pendentes ficam no `localStorage` do aparelho e são reenviadas; valem até o banco confirmar.
- **Concorrência:** `update` junta só os campos alterados; uma gravação por vez.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`.
- Sem dependências; a única rede externa é a fonte Figtree (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 17 de 17 aprovados.
- **Navegador (banco simulado, 360 px):** escolher, ajustar e trocar pessoas; soma de repetidos; compra parcial; item avulso, retirar e desfazer; marcação feita sem conexão, página recarregada e gravação na volta; recusa do banco; repetir semana e desfazer; busca sem acento; HTML no ingrediente não executado; sem gravação sobreposta; sem rolagem lateral; sem erros no console; botões visíveis com 44 px ou mais.
- **Navegador (outros):** 1200 px em tema escuro; 720 px; `localStorage` mantém os dados após recarregar.
- **Contraste calculado:** menor valor 5,81:1 no claro e 6,68:1 no escuro.
- **Artifact real:** abriu conectado ao banco e exibiu ao vivo uma refeição fictícia, removida em seguida.
- **Não testado:** gravar pelo toque dentro do artifact real; botão "Copiar lista"; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; virada da meia-noite com o app aberto; modo de teste.
- **Design:** responsável visual `interface-design` (`.agents/skills/interface-design/SKILL.md`). `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

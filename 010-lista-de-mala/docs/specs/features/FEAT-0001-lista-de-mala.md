# Feature Specification: Lista de mala

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (regra de negócio e persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to describe a trip and get a packing list by category that they can tick off and extend.`
- **Ator:** pessoa arrumando a mala, com o celular na mão
- **Fora do escopo:** previsão do tempo, peso da bagagem, lista compartilhada, ajuste manual da quantidade

## 2. Critérios de Aceitação

1. Informar destino, dias (1 a 90), clima e tipo; ver a lista por categoria.
2. Marcar, desmarcar, acrescentar e tirar itens, com desfazer.
3. Editar a viagem sem perder marcações nem itens próprios.
4. Guardar, trocar e apagar viagens.
5. Fechar e abrir de novo mantém tudo.

- **Erros:** campos obrigatórios vazios, número de dias inválido e item repetido mostram aviso.
- **Estados:** carregando, sem viagens, salvando, sem conexão, sem acesso aos dados, modo de teste.

## 3. Dados

- **Registro (um por viagem):** `destino`, `dias`, `clima[]`, `tipo[]`, `em`, `marcados` (item -> quantidade), `tirados`, `extras` (`{ n, c }`), `apagada`.
- **Persistência:** no artifact, `db` em `data/users/<id>` (privado). Fora do Claude, `localStorage`.
- **Exclusão:** a viagem é marcada como apagada, para permitir desfazer, e sai de vez na visita seguinte.
- **Falta de conexão:** mudanças pendentes ficam no aparelho até o banco confirmar.

## 4. Segurança

- Registros são validados ao ler e escritos com `textContent`. Sem dependências; única rede externa é o Google Fonts.

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 9 de 9 aprovados.
- **Navegador (360 px, `localStorage`):** validações, criar, marcar, acrescentar, item repetido, tirar e desfazer, só o que falta, desmarcar tudo e desfazer, editar para 9 dias, trocar, apagar e desfazer, recarregar mantendo os dados, HTML no destino não executado, sem rolagem lateral.
- **Navegador (1200 px):** temas claro e escuro.
- **Contraste calculado:** menor valor 5,83:1 nos pares medidos.
- **Artifact real:** abriu conectado ao banco e exibiu ao vivo uma viagem fictícia, removida em seguida.
- **Não testado:** gravar pelo toque dentro do artifact real; falta de conexão; botão "Copiar lista"; celular físico; leitor de tela; dois aparelhos ao mesmo tempo.
- **Design:** responsável visual `interface-design` (`.agents/skills/interface-design/SKILL.md`). `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

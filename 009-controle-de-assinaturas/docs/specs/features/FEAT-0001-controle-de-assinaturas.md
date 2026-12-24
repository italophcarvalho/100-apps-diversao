# Feature Specification: Controle de assinaturas

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (regra de negócio e persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to register subscriptions with price and billing day, and see the monthly and yearly totals and the charges of the next 7 days.`
- **Tipo:** `feature`
- **Ator:** pessoa que acompanha as próprias assinaturas, principalmente pelo celular
- **Fora do escopo:** avisos e notificações, outras moedas, histórico de pagamentos, uso compartilhado

## 2. Critérios de Aceitação

1. Cadastrar serviço com tipo, valor e dia da cobrança.
2. Ver o total por mês, o total por ano e as cobranças dos próximos 7 dias.
3. Editar, apagar e desfazer.
4. Fechar e abrir de novo mantém tudo.

- **Acrescentado ao pedido:** cobrança anual, tipo "Outros", peso de cada tipo e ordenação da lista.
- **Regras:** descritas em "Como as contas são feitas", no `README.md`.
- **Validações:** nome de 1 a 60 caracteres; valor de R$ 0,01 a R$ 999.999,99; tipo e dia obrigatórios; mês obrigatório na cobrança anual.

## 3. Dados

- **Assinatura (um registro cada):** `nome`, `tipo`, `centavos`, `ciclo` (`mensal` ou `anual`), `dia`, `mes` (só anual), `criadoEm`.
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`.
- Sem dependências; a única rede externa é a fonte do Google Fonts.

## 5. Registro de Evidências

- **Unitários:** `node --test tests/regras.test.mjs`: 7 de 7 aprovados.
- **Navegador (`localStorage`, 375 px, dados fictícios):** campos vazios, valor inválido, seis cadastros, anual, edição, exclusão, desfazer, ordenação e dados mantidos após recarregar.
- **Largura:** sem rolagem lateral em 320, 375 e 1100 px; tema escuro conferido em 1100 px.
- **Artifact real:** mostrou um registro de teste gravado na área privada, que continuou lá após uma nova versão; apagado em seguida.
- **Não testado:** gravar pelos botões dentro do artifact real; falha de conexão; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; modo de teste; volta do cadastro aberto após nova versão.
- **Design:** responsável visual `interface-design` (`SKILL.md` lido). `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

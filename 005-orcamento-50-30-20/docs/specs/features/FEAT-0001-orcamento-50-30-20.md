# Feature Specification: Orçamento 50/30/20

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (regra de negócio e persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to split their monthly income by the 50/30/20 rule and compare the plan with what they really spent.`
- **Tipo:** `feature`
- **Ator:** pessoa que organiza o próprio dinheiro, principalmente pelo celular
- **Resultado observável:** valor planejado, valor gasto e diferença em cada uma das três partes
- **Fora do escopo:** mudar as porcentagens, ligação com banco, várias rendas no mês, metas de longo prazo, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Digitar a renda e ver a divisão na hora.
  2. Anotar gastos em contas fixas, desejos ou guardar, com descrição opcional.
  3. Ver cada bloco encher e mostrar quanto sobra, quanto passou ou quanto falta guardar.
  4. Editar, apagar e desfazer.
  5. Trocar de mês e repetir a renda do mês anterior.
  6. Fechar e abrir de novo mantém tudo.
- **Regras:** descritas em "Como as contas são feitas", no `README.md`.
- **Erros e validações:** valores de R$ 0,01 a R$ 9.999.999,99; valor ilegível mostra aviso e não é salvo.
- **Estados:** carregando, sem renda, sem gastos, salvando, falha ao salvar, sem acesso aos dados, modo de teste.

## 3. Dados

- **Renda (uma por mês, id `r-AAAA-MM`):** `tipo: "renda"`, `mes`, `centavos`.
- **Gasto (um registro cada):** `tipo: "gasto"`, `mes`, `grupo`, `nome`, `centavos`, `criadoEm`.
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`.
- Sem dependências; a única rede externa é a fonte Hanken Grotesk (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 6 de 6 aprovados.
- **Navegador (`localStorage`, 375 px):** divisão da renda, anotar nas três partes, limite estourado, valor vazio, apagar e desfazer, editar, trocar de mês, repetir renda, dados mantidos após recarregar; sem rolagem lateral.
- **Navegador (1280 px, tema escuro):** aviso de renda inválida com digitação real, correção e gravação; sem erros no console.
- **Contraste calculado (texto sobre os blocos):** menor valor 5,51:1 no claro e 4,74:1 no escuro.
- **Artifact real:** a renda foi gravada pela página e voltou após recarregar.
- **Não testado:** anotar gasto dentro do artifact real; falha de conexão e nova tentativa; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; modo de teste.
- **Design:** responsável visual `frontend-design`, com `dataviz` para as cores do gráfico. `interface-design`, indicada pelo Coordenador para este tipo de app, não estava entre as skills da sessão. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

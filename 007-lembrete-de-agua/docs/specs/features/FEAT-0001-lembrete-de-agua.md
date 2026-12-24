# Feature Specification: Lembrete de água

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (persistência)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to log each glass of water, see how much is left to reach their daily goal, and get an on-screen reminder every hour.`
- **Tipo:** `feature`
- **Ator:** pessoa que quer beber mais água, principalmente pelo celular
- **Resultado observável:** quanto falta em ml, garrafa enchendo e aviso na tela
- **Fora do escopo:** som, notificação do sistema, avisos com a página fechada, recomendação de quanto beber, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Definir a meta do dia em ml e mudar depois.
  2. Tocar em um copo e ver o que falta e a garrafa se atualizarem.
  3. Apagar e desfazer.
  4. Receber um aviso na tela a cada hora com a página aberta.
  5. Fechar e abrir de novo mantém tudo.
- **Regras:** descritas em "Como o app se comporta", no `README.md`.
- **Erros e validações:** meta de 200 a 10.000 ml; copos de 10 a 3.000 ml; outro valor de 1 a 3.000 ml. Valor ilegível mostra aviso e não é salvo.
- **Estados:** carregando, sem meta, sem copos, meta batida, salvando, falha ao salvar, sem acesso aos dados, uso sem salvar.

## 3. Dados

- **Configuração (id `config`):** `meta`, `copos` (três tamanhos), `avisos`.
- **Dia (id `AAAA-MM-DD`):** `meta`, `goles` (`ml` e `em` por copo; copo apagado vira `null` no banco).
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Fora do Claude, `localStorage`.
- **Dados de teste:** fictícios.

## 4. Segurança

- Registros são validados ao ler e escritos na tela com `textContent`; no SVG entram apenas números validados.
- Sem dependências; a única rede externa é a fonte Figtree (Google Fonts).

## 5. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, `capa.png`, este contrato; item na galeria da raiz.
- **Unitários:** `node --test tests/regras.test.mjs`: 4 de 4 aprovados.
- **Navegador (`localStorage`, 375 px):** definir a meta e registrar copos.
- **Navegador (banco do artifact simulado, 360 px):** meta e valor inválidos, registrar, desfazer, apagar, outro valor, falha ao salvar, dados mantidos ao reabrir, aviso depois de uma hora (relógio adiantado), meta batida sem novos avisos, virada do dia, mudança de meta sem alterar o dia anterior; sem rolagem lateral e sem erros no console.
- **Visual:** 360, 375 e 1100 px; tema escuro em 375 e 1100 px.
- **Artifact real:** a página abriu e chegou à tela de definir a meta.
- **Não testado:** gravação no banco do artifact real; celular físico; leitor de tela; dois aparelhos ao mesmo tempo; contraste calculado.
- **Design:** responsável visual `interface-design`. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

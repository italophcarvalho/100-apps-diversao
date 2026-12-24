# Feature Specification: Controle de gastos

- **ID / Slug:** `FEAT-0001`
- **Status:** `Approved` (pedido direto do usuário)
- **Risco classificado:** `Médio` (guarda dados pessoais de gastos; não movimenta dinheiro)
- **Data:** `2026-12-24`

## 1. Identificação e Intenção

- **Requisito principal:** `Users should be able to record an expense and see where the month's money went.`
- **Tipo:** `feature`
- **Ator:** pessoa anotando os próprios gastos, quase sempre no celular
- **Resultado observável:** total do mês, gráfico por categoria e lista dos últimos gastos, sempre atualizados
- **Fora do escopo:** descrição do gasto, edição, orçamento, categorias personalizadas, exportação, uso compartilhado

## 2. Critérios de Aceitação

- **Caminho principal:**
  1. Anotar valor, categoria (mercado, transporte, lazer, contas) e data.
  2. O total, o gráfico e a lista do mês do gasto mostram o novo registro.
  3. Apagar um gasto pela lista, com opção de desfazer.
  4. Fechar e abrir de novo mantém todos os gastos.
- **Erros e validações:**
  - Aceita `12`, `12,5`, `12,50`, `12.50` e `1.234,56`; recusa zero, negativo, texto e mais de duas casas.
  - Categoria e data obrigatórias, com mensagem ao lado do campo.
  - Se salvar falhar, avisa e mantém o que foi digitado.
- **Estados:** carregando, mês vazio, sem acesso aos dados salvos, modo de teste.
- **Limites:** um documento por gasto; repetir o envio após falha não duplica.

## 3. Dados

- **Campos:** `centavos` (inteiro), `categoria`, `data` (`AAAA-MM-DD` local), `criadoEm`.
- **Persistência:** no artifact, banco `db` em `data/users/<id>` (privado de cada pessoa). Aberto fora do Claude, `localStorage` do navegador, com aviso na tela.
- **Dados de teste:** fictícios.

## 4. Segurança

- Valores salvos são validados ao ler e escritos com `textContent`.
- Apagar tem desfazer em vez de confirmação.
- Sem dependências; a única rede externa é a fonte Manrope (Google Fonts).

## 5. Plano de Testes

- **Unitários:** leitura de valores, datas, resumo do mês (`node --test`).
- **Navegador:** anotar, validar, apagar, desfazer, recarregar, trocar de mês, tela de 360 px, tema escuro, falha ao salvar.

## 6. Registro de Evidências

- **Arquivos:** `index.html`, `tests/regras.test.mjs`, `README.md`, este contrato.
- **Unitários:** `node --test tests/regras.test.mjs`: 5 de 5 aprovados.
- **Navegador (banco simulado):** anotar, validação, toque duplo sem duplicar, troca de mês, apagar, desfazer, recarregar, falha ao salvar e ao apagar, nova tentativa sem duplicar, sem conta, modo de teste; 360 px sem rolagem lateral; 820 px em tema escuro.
- **Navegador (`localStorage`):** salvar, recarregar, ignorar registro inválido, não executar HTML salvo.
- **Artifact real:** abriu conectado ao banco e exibiu ao vivo um gasto fictício, removido em seguida.
- **Não testado:** salvar e apagar pelo formulário dentro do artifact real; celular físico; leitor de tela.
- **Design:** responsável visual `interface-design` (`.agents/skills/interface-design/SKILL.md`), com `better-accessibility/forms.md` e a skill `dataviz`. `tokens.json` está `unconfigured`: o visual é proposta deste app, sem alterar a fonte oficial.
- **Status de entrega:** `CONCLUÍDO COM RESSALVAS`

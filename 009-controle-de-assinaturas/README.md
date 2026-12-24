# 009 · Controle de assinaturas

App para saber quanto as assinaturas custam e o que será cobrado nos próximos dias.

- Cadastro com serviço, tipo, valor e dia da cobrança, mensal ou anual.
- Total por mês e por ano, e o peso de cada tipo.
- Próximos 7 dias em barras, com a lista das cobranças.
- Edição, exclusão e desfazer.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Total por ano:** mensais vezes 12, mais as anuais.
- **Total por mês:** o total do ano dividido por 12.
- **Próximos 7 dias:** hoje e os 6 dias seguintes, com o valor cheio de cada cobrança.
- **Dias 29, 30 e 31:** nos meses mais curtos, vale o último dia do mês.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Schibsted Grotesk, do Google Fonts.

## Onde os dados ficam

| Como o app é aberto | Onde salva |
| --- | --- |
| Artifact no Claude | Banco do artifact, na área privada da conta de cada pessoa |
| `index.html` direto no navegador | `localStorage`, só naquele navegador |

As duas formas não compartilham dados entre si.

## Testes

```powershell
node --test tests/regras.test.mjs
```

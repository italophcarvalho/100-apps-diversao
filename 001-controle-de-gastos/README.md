# 001 · Controle de gastos

App para anotar gastos pelo celular e ver para onde foi o dinheiro do mês.

- Anota valor, categoria (mercado, transporte, lazer, contas) e data.
- Mostra o total do mês, um gráfico por categoria e a lista dos últimos gastos.
- Apaga com um toque, com opção de desfazer.
- Navega entre os meses e funciona em tema claro e escuro.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Manrope, do Google Fonts.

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

## Pontos técnicos para estudar

- Dinheiro guardado em centavos inteiros, para somar sem erro de arredondamento.
- Datas no fuso local: `toISOString()` mudaria o dia à noite no Brasil.
- O mesmo identificador é reutilizado ao tentar salvar de novo, para não duplicar o gasto.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

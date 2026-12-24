# 010 · Lista de mala

App que monta a lista do que levar a partir de destino, dias, clima e tipo de viagem.

- Aceita mais de um clima (frio, calor, chuva) e mais de um tipo (praia, trabalho, trilha).
- Lista em seis categorias, com quantidades calculadas e caixinhas para marcar.
- A faixa do topo é a mala: cada item marcado vira uma peça no compartimento da categoria.
- Acrescenta itens próprios, vários de uma vez com vírgula, e tira o que não serve, com desfazer.
- Guarda várias viagens, mostra só o que falta, copia a lista e desmarca tudo para arrumar a volta.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Roupas:** acompanham os dias até 7. Acima disso, contam com uma lavagem por semana.
- **Viagem editada:** marcações, itens próprios e itens tirados continuam. Se a quantidade cresceu, o item volta a faltar e diz quanto já foi guardado.
- **Destino:** dá nome à viagem; não muda a lista. O app não consulta a previsão do tempo.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Instrument Sans, do Google Fonts.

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

- A lista nunca é salva: é recalculada a partir da viagem. Só ficam gravadas as diferenças (marcados, tirados, extras).
- O catálogo é uma tabela em que cada item traz a própria regra de quantidade.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

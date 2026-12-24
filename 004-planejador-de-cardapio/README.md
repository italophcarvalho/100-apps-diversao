# 004 · Planejador de cardápio

App para montar almoço e jantar de segunda a domingo e sair com a lista de compras pronta.

- Escolhe entre 24 ideias de pratos, repete um prato já usado ou cria um novo.
- Entende ingredientes escritos do jeito comum: `500 g de carne moída`, `meia cebola`, `1,5 kg de batata`.
- Ajusta as quantidades ao mudar o número de pessoas.
- Lista de compras por seção do mercado, com ingredientes repetidos somados e caixinhas para marcar.
- Aceita itens avulsos, mostra só o que falta e copia a lista para colar em uma conversa.
- Navega entre semanas e repete o cardápio da semana anterior.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Mesmo ingrediente:** compara sem acento, no singular e sem "de". "Limões" e "limão" viram uma linha só.
- **Soma:** g com kg e ml com litro. Unidades que não se convertem ficam lado a lado, como `500 g + 2 un`.
- **Arredondamento:** o que se compra inteiro (cebola, lata, pacote) sobe para o próximo inteiro depois da soma.
- **Compra parcial:** se o cardápio cresce depois de marcar um item, ele volta mostrando só a diferença.
- **Pessoas:** peso e volume arredondam de 5 em 5; o que se conta, de meio em meio.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Figtree, do Google Fonts.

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

- A lista de compras nunca é salva: é recalculada a partir do cardápio. Só ficam gravadas as marcações.
- Cada marcação guarda quanto foi comprado, e é isso que permite calcular a diferença depois.
- Mudanças aparecem na hora e ficam anotadas no aparelho até o banco confirmar, para aguentar a falta de sinal no mercado.
- Toques seguidos viram uma gravação só, e nunca há duas gravações ao mesmo tempo.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

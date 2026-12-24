# 003 · Diário de academia

App para anotar os treinos e ver a carga de cada exercício subir ao longo das semanas.

- Escolhe entre 36 exercícios prontos, por grupo muscular, ou cria um com o seu nome.
- Anota carga, repetições e quantas séries iguais foram feitas.
- Cada série vira uma anilha na barra. As anilhas em contorno mostram o treino anterior.
- Já vem preenchido com os valores do treino anterior.
- Gráfico com a melhor série de cada semana: 3 meses, 1 ano ou tudo.
- Histórico por dia, com edição, exclusão e desfazer.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Recorde:** maior carga; com a mesma carga, vale quem teve mais repetições.
- **Gráfico:** um ponto por semana treinada, de segunda a domingo, com a maior carga dela.
- **Sem peso:** exercícios só com carga 0 (flexão, barra fixa) mostram a evolução das repetições.
- **Mudança no período:** última semana treinada menos a primeira, dentro do período escolhido.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. O gráfico é um SVG desenhado pelo próprio app. A única parte externa é a fonte Archivo, do Google Fonts.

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

- Cada exercício é um registro com um mapa de séries. Anotar grava só as séries novas, então dois aparelhos não apagam o que o outro salvou.
- A série aparece na hora e volta atrás se a gravação falhar (interface otimista).
- O id da série começa pela hora em que foi criada: ordenar por id é ordenar por tempo.
- O gráfico funciona por toque, mouse e setas do teclado.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

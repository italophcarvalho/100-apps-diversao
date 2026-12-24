# 002 · Rastreador de hábitos

App para marcar hábitos do dia com um toque e ver a constância ao longo do mês.

- Cadastra hábitos com nome e cor; edita, apaga e desfaz.
- Marca o dia com um toque: o bloco do hábito se pinta por inteiro.
- Mostra dias seguidos, recorde e porcentagem de dias cumpridos.
- Pinta o calendário do mês, com todos os hábitos juntos ou um de cada vez.
- Corrige dias passados tocando no calendário do hábito.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Dias seguidos:** hoje ainda não marcado não quebra a sequência; ela só zera quando o dia termina sem marcação.
- **Porcentagem:** conta a partir do cadastro do hábito (ou do primeiro dia marcado, se for anterior). Hoje só entra depois de marcado.
- **Todos:** "dias seguidos com tudo feito" ignora, em cada dia, os hábitos que ainda não existiam.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Onest, do Google Fonts.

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

- Cada dia é um número inteiro, então "ontem" é `n - 1`, sem erro de fuso ou horário de verão.
- O toque aparece na hora e é desfeito se a gravação falhar (interface otimista).
- Marcar um dia grava só aquele dia: dois aparelhos não apagam o que o outro salvou.
- As gravações de um mesmo hábito entram em fila, para toques rápidos não chegarem fora de ordem.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

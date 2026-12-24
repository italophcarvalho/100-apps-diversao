# 006 · Controle de leitura

App para acompanhar os livros em andamento, os terminados e a meta de livros do ano.

- Cadastro com título, autor e número de páginas, para livros em andamento ou já terminados.
- Atualização da página direto na lista, com porcentagem e páginas que faltam.
- Estante do ano: cada livro terminado vira uma lombada, e cada livro que falta para a meta é um vão.
- Meta por ano, com o ritmo necessário para chegar lá.
- Edição, exclusão e desfazer.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Progresso:** arredonda para baixo, então 100% só aparece quando o livro acaba.
- **Terminado:** chegar à última página ou tocar em "Terminei" registra a data do dia, que pode ser corrigida na edição.
- **Meta:** conta os livros pela data de término, dentro do ano escolhido.
- **Estante:** a espessura da lombada acompanha o número de páginas. São mostrados até 36 livros; o restante vira um número.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa são as fontes Literata e Albert Sans, do Google Fonts.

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

- Cada cartão de "Lendo agora" é criado uma vez e só atualizado depois, para nunca apagar o que está sendo digitado.
- Cada livro é um registro próprio, e tentar salvar de novo usa o mesmo id, sem duplicar.
- A estante é HTML e CSS: as prateleiras são um fundo repetido na altura de cada fileira.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

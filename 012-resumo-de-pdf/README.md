# 012 · Resumo de PDF

App que transforma o PDF de um capítulo em material de estudo.

- Resumo em tópicos, com a página do PDF de onde cada um saiu.
- Palavras-chave explicadas.
- 5 perguntas com resposta escondida, espaço para responder e marcação do que falta rever.
- Escolha das páginas, para quando o PDF é o livro inteiro.
- Resumos salvos, com busca, cópia, renomear e excluir.
- Funciona em tema claro e escuro.

## Onde cada parte funciona

| | Artifact no Claude | `index.html` no navegador ou no site |
| --- | --- | --- |
| Resumir com o Claude | Sim, sem chave de API, no limite de uso de cada pessoa | Não; há um exemplo pronto |
| Ler resumos e responder | Sim | Sim |
| Onde salva | Banco do artifact, na área privada da conta de cada pessoa | `localStorage`, só naquele navegador |

As duas formas não compartilham dados entre si.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`). De fora, carrega o PDF.js
3.11.174 (cdnjs), que lê o PDF no próprio navegador, e a fonte Instrument Sans (Google Fonts).

## Testes

```powershell
node --test tests/regras.test.mjs
```

# 011 · Flashcards

App para transformar um texto ou resumo em cartões de pergunta e resposta e estudar com eles.

- O Claude cria até 8, 15 ou 25 cartões a partir do texto colado.
- Estudo virando o cartão, com Acertei, Errei e desfazer.
- No fim da rodada, revisão só dos errados.
- Baralhos salvos, com edição de cartões e montagem à mão.
- Funciona em tema claro e escuro.

## Onde cada parte funciona

| | Artifact no Claude | `index.html` no navegador ou no site |
| --- | --- | --- |
| Criar cartões com o Claude | Sim, sem chave de API, no limite de uso de cada pessoa | Não; há um baralho de exemplo pronto |
| Estudar, editar e montar à mão | Sim | Sim |
| Onde salva | Banco do artifact, na área privada da conta de cada pessoa | `localStorage`, só naquele navegador |

As duas formas não compartilham dados entre si.

## Como a resposta do Claude é lida

O pedido exige um objeto JSON por linha. Assim, cada cartão aparece assim que a linha dele termina e, se a resposta for cortada, os cartões completos são aproveitados.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Onest, do Google Fonts.

## Testes

```powershell
node --test tests/regras.test.mjs
```

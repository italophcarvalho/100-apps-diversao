# 013 · Cronograma de estudos

App que distribui as matérias nos dias até cada prova.

- Cadastro de provas com matéria, data e dificuldade.
- Horas de estudo por dia da semana, com ajuste ou folga em um dia só.
- Revisão na véspera de cada prova.
- Caixinhas para marcar o que já foi estudado e progresso por matéria.
- Aviso de estudo atrasado, com opção de redistribuir.
- Funciona em tema claro e escuro.

## Onde salva

No artifact do Claude, na área privada da conta de cada pessoa. Aberto direto no navegador, o `index.html` usa o `localStorage`, só naquele navegador. As duas formas não compartilham dados entre si.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Gabarito, do Google Fonts.

## Testes

```powershell
node --test tests/regras.test.mjs
```

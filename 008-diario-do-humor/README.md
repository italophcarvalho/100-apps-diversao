# 008 · Diário do humor

App para registrar o humor de cada dia, de 1 a 5, com uma linha sobre o que aconteceu.

- Cinco humores com emoji: péssimo, ruim, normal, bom e ótimo.
- Uma linha por dia, com até 140 letras.
- Calendário do mês colorido pelo humor.
- Gráfico do humor dia a dia, média do mês e contagem de cada humor.
- Lista do que foi escrito no mês.
- Funciona em tema claro e escuro.

## Como o app se comporta

- **Salvamento:** é automático. O humor é salvo no toque; o texto, em uma pausa na digitação ou ao sair do campo.
- **Texto sem humor:** fica guardado como rascunho neste navegador até a pessoa escolher um humor.
- **Dias passados:** dá para preencher ou mudar tocando no calendário. Dias futuros ficam bloqueados.
- **Apagar:** remove o registro do dia, com opção de desfazer por 8 segundos.
- **Gráfico:** linha cheia liga dias seguidos; linha pontilhada indica dias sem registro no meio.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Rethink Sans, do Google Fonts.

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

- Cada mês é um registro com os dias dentro; salvar um dia não apaga o que outro aparelho salvou.
- A cor vai do azul ao laranja passando por um cinza neutro (escala divergente), e o emoji repete a informação para quem não distingue as cores.
- O gráfico é um SVG desenhado na largura real da tela.
- Dados salvos são validados ao ler e entram na tela como texto, nunca como HTML.

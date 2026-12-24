# 007 · Lembrete de água

App para registrar cada copo de água e ver quanto falta para a meta do dia.

- Meta diária em ml, que pode mudar a qualquer momento.
- Três copos com tamanho ajustável e a opção de outro valor.
- Garrafa graduada que enche a cada copo.
- Aviso na tela a cada hora, enquanto a página estiver aberta.
- Lista dos copos do dia, com apagar e desfazer, e gráfico dos últimos 7 dias.
- Funciona em tema claro e escuro.

## Como o app se comporta

- **Aviso:** aparece uma hora depois de abrir a página ou do último copo registrado. Para quando a meta do dia é batida e pode ser desligado. Não há som nem notificação do sistema.
- **Tela apagada:** o app compara a hora do relógio em vez de contar o tempo. Se o celular dormir, o aviso atrasado aparece na volta.
- **Virada do dia:** à meia-noite do relógio da pessoa, a garrafa esvazia e começa um novo dia.
- **Histórico:** cada dia guarda a própria meta. Mudar a meta hoje não altera os dias anteriores.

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

- A garrafa é um SVG: a água é uma forma só, recortada pelo contorno e deslocada para cima conforme o total.
- O copo aparece na tela na hora e sai se a gravação falhar (interface otimista).
- Registrar um copo grava só aquele copo, para dois aparelhos não apagarem o que o outro salvou.
- Dados salvos são validados ao ler e entram na tela como texto, nunca como HTML.

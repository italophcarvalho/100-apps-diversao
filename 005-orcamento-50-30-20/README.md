# 005 · Orçamento 50/30/20

App para dividir a renda do mês na regra 50/30/20 e comparar o plano com o que foi gasto de verdade.

- Divide a renda em contas fixas (50%), desejos (30%) e guardar (20%) enquanto a pessoa digita.
- Três blocos com alturas próximas de 50, 30 e 20 se enchem conforme os gastos são anotados.
- Mostra quanto sobra em cada parte e avisa, com ícone e listras, quando passa do limite.
- Anotações com edição, exclusão e desfazer.
- Navega entre meses e repete a renda do mês anterior.
- Funciona em tema claro e escuro.

## Como as contas são feitas

- **Centavos:** todo valor é guardado em centavos inteiros.
- **Arredondamento:** contas fixas e desejos arredondam; guardar recebe o restante, para a soma bater com a renda.
- **Acima do limite:** o bloco passa a representar o total gasto, e a parte listrada é o excesso.
- **Guardar:** passar do planejado é bom, então aparece como "a mais", sem alerta.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo (`index.html`), sem dependências. A única parte externa é a fonte Hanken Grotesk, do Google Fonts.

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

- A renda não tem botão de salvar: grava após uma pausa na digitação, ao sair do campo e ao trocar de mês.
- Nunca há duas gravações da renda ao mesmo tempo; se uma falha, o app tenta de novo.
- Cada gasto é um registro próprio, e tentar salvar de novo usa o mesmo id, sem duplicar.
- O gráfico é HTML e CSS: a largura de cada preenchimento é uma variável `--p`.
- Dados salvos entram na tela com `textContent`, nunca como HTML.

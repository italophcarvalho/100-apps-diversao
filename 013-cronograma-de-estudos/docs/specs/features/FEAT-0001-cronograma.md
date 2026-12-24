# FEAT-0001: Cronograma de estudos até as provas

- Tipo: feature. Risco: médio (regra de distribuição e persistência).
- Users should be able to cadastrar provas com matéria e data, definir quantas horas
  podem estudar por dia, receber as matérias distribuídas nos dias até cada prova e
  marcar o que já estudaram.

## Critérios de aceitação

1. Cada dia usa exatamente as horas definidas; nenhuma matéria aparece no dia da sua prova ou depois.
2. A véspera é só revisão da prova do dia seguinte. Se a véspera não tem horas, a revisão
   vai para o último dia livre antes dela.
3. Provas mais difíceis recebem mais tempo; nenhuma matéria some por muitos dias seguidos.
4. Mudar provas ou horas refaz o plano de hoje em diante e mantém o que já foi marcado.
5. Marcar uma caixinha não muda o resto do plano.
6. Estudo de dias anteriores sem marcar gera um aviso, com as opções de marcar ou redistribuir.
7. Tudo é salvo a cada mudança e reaparece na próxima visita; falha ao salvar avisa e permite tentar de novo.

## Dados e segurança

- No artifact, tudo fica em um documento privado de cada pessoa: `data/users/<id>/cronograma`.
- Fora do claude.ai, os dados ficam no `localStorage` do navegador.
- Nada é gravado antes de a primeira leitura do banco responder, para não apagar o que já existe.
- Nomes de matérias são escapados antes de entrar na página.

## Design

Tokens do projeto não configurados. O visual (fundo petróleo, blocos coloridos por matéria,
fonte Gabarito) é uma proposta e não altera `tokens.json`.

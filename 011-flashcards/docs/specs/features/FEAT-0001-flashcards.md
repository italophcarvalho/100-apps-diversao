# FEAT-0001: Flashcards a partir de um texto

- Tipo: feature. Risco: médio (persistência e integração com o Claude).
- Users should be able to colar um texto, receber perguntas e respostas criadas pelo
  Claude, estudar virando os cartões, marcar acertei ou errei e rever os que erraram.

## Critérios de aceitação

1. Texto com 80 a 40.000 caracteres gera um baralho de até 8, 15 ou 25 cartões.
2. O baralho é salvo assim que é criado e reaparece na próxima visita.
3. Acertei e Errei só aparecem depois de virar o cartão; a última marca pode ser desfeita.
4. No fim da rodada, é possível rever só os errados, até não sobrar nenhum.
5. Cartões e baralhos podem ser editados e excluídos, com opção de desfazer.
6. Falha, limite de uso ou cancelamento não apaga o texto colado.

## Dados e segurança

- Nenhuma chave de API: usa as capacidades `sample`, `db` e `user` do artifact.
- Cada pessoa tem seus baralhos em `data/users/<id>/`, que é privado.
- O texto colado vai ao Claude para gerar os cartões; não é gravado no banco, só como
  rascunho no navegador.
- Fora do claude.ai, os baralhos ficam no navegador e a criação com o Claude não funciona:
  a página avisa, oferece um baralho de exemplo pronto e permite montar cartões à mão.
- Texto do Claude e da pessoa nunca entra na página como HTML.

## Design

Tokens do projeto não configurados. O visual (ficha pautada, azul caneta, amarelo
marca-texto, fonte Onest) é uma proposta e não altera `tokens.json`.

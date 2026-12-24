# FEAT-0001: Resumo de estudo a partir de um PDF

- Tipo: feature. Risco: médio (persistência e integração com o Claude).
- Users should be able to enviar o PDF de um capítulo e receber um resumo em tópicos,
  as palavras-chave explicadas e 5 perguntas para testar o que entenderam.

## Critérios de aceitação

1. O PDF é escolhido por botão ou arrastado; dá para limitar as páginas usadas.
2. O resultado traz tópicos, palavras-chave e 5 perguntas. Tópicos e respostas indicam a
   página do PDF quando o Claude informa uma que está no trecho enviado.
3. A resposta de cada pergunta fica escondida até a pessoa pedir. Ela pode escrever a
   própria resposta e marcar Entendi ou Preciso rever.
4. O resumo é salvo assim que fica pronto, com as respostas e marcações, e reaparece na
   próxima visita. Pode ser renomeado, copiado e excluído, com opção de desfazer.
5. PDF com senha, danificado, longo demais ou sem conteúdo gera uma mensagem que diz o que fazer.
6. PDF digitalizado é enviado como imagem, até o limite de imagens por pedido.
7. Falha ou cancelamento mantém o PDF escolhido. Resposta cortada é salva e marcada como incompleta.

## Dados e segurança

- Nenhuma chave de API: usa as capacidades `sample`, `db` e `user` do artifact.
- O PDF é lido no navegador. O texto (ou a imagem) das páginas escolhidas vai ao Claude;
  o arquivo não é gravado. No banco ficam o resumo, o nome do arquivo e as respostas.
- Cada pessoa tem seus resumos em `data/users/<id>/`, que é privado.
- Texto do PDF, do Claude e da pessoa é escapado antes de entrar na página.
- Dependência: PDF.js 3.11.174 (cdnjs), versão fixa, com `isEvalSupported: false` por causa
  da CVE-2024-4367.

## Design

Responsável visual: `interface-design`. Tokens do projeto não configurados: o visual
(folha branca, coral, número da página na margem, fonte Instrument Sans) é uma proposta e
não altera `tokens.json`.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fonte = html.split('/* regras:início */')[1].split('/* regras:fim */')[0];
const { lerResposta, ehImagem, ultimaQueCabe, intervalo, pedido, comoTexto } =
  new Function(fonte + ';return{lerResposta,ehImagem,ultimaQueCabe,intervalo,pedido,comoTexto}')();

const RESPOSTA = [
  '{"titulo":"Células"}',
  '{"topico":"Membrana","pontos":["Separa.","Protege."],"pagina":3}',
  '{"termo":"Núcleo","explicacao":"Guarda o DNA."}',
  '{"pergunta":"Por quê?","resposta":"Porque sim.","pagina":4}',
].join('\n');

test('lê as três partes e descarta a linha cortada', () => {
  const r = lerResposta(RESPOSTA + '\n{"pergunta":"Cort', 1, 9);
  assert.equal(r.titulo, 'Células');
  assert.deepEqual(r.topicos, [{ t: 'Membrana', pontos: ['Separa.', 'Protege.'], pg: 3 }]);
  assert.deepEqual(r.palavras, [{ k: 'Núcleo', e: 'Guarda o DNA.' }]);
  assert.deepEqual(r.perguntas, [{ p: 'Por quê?', r: 'Porque sim.', pg: 4, st: '', minha: '' }]);
});

test('página fora do trecho enviado não é mostrada', () => {
  assert.equal(lerResposta(RESPOSTA, 4, 9).topicos[0].pg, null);
});

test('no máximo 5 perguntas, e texto sem JSON não quebra', () => {
  assert.equal(lerResposta(Array(8).fill(RESPOSTA).join('\n')).perguntas.length, 5);
  assert.equal(lerResposta('```json\nDesculpe\nnull\n3\n```').topicos.length, 0);
  assert.equal(lerResposta('{"topico":5,"pontos":"x"}').topicos.length, 0);
});

test('reconhece PDF digitalizado pela maioria das páginas', () => {
  const p = n => ({ n: 1, texto: 'a'.repeat(n) });
  assert.equal(ehImagem([p(0), p(5), p(900)]), true);
  assert.equal(ehImagem([p(0), p(900), p(900)]), false);
});

test('calcula até que página cabe, em bytes', () => {
  const pags = [5, 6, 7].map(n => ({ n, texto: 'é'.repeat(100) }));
  assert.equal(ultimaQueCabe(pags, 450), 6);
  assert.equal(ultimaQueCabe(pags, 10), 0);
});

test('valida o intervalo de páginas', () => {
  assert.equal(intervalo(1, 10, 10), '');
  for (const [a, b] of [[0, 3], [1, 11], [5, 2], [NaN, 3], [1.5, 3]]) assert.notEqual(intervalo(a, b, 10), '');
});

test('pedido leva o texto com a página, ou só a ordem das imagens', () => {
  const pags = [{ n: 7, texto: 'conteúdo' }];
  assert.match(pedido(pags, false), /\[página 7\]\nconteúdo/);
  assert.doesNotMatch(pedido(pags, true), /conteúdo\n/);
});

test('texto copiado traz as três partes', () => {
  const t = comoTexto(lerResposta(RESPOSTA));
  assert.match(t, /Membrana \(p\. 3\)\n- Separa\./);
  assert.match(t, /Núcleo: Guarda o DNA\./);
  assert.match(t, /1\. Por quê\?\nResposta: Porque sim\./);
});

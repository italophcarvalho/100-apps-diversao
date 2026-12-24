import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fonte = html.split('/* regras:início */')[1].split('/* regras:fim */')[0];
const { lerResposta, conta, novaRodada, marcar, desfazer } =
  new Function(fonte + ';return{lerResposta,conta,novaRodada,marcar,desfazer}')();

const baralho = () => ({ cartoes: ['a', 'b', 'c'].map(id => ({ id, p: id, r: id, st: 'novo' })) });

test('lê um JSON por linha e descarta a linha cortada', () => {
  const r = lerResposta('{"titulo":"Células"}\n{"p":"O que é?","r":"Isto"}\n{"p":"Cort');
  assert.equal(r.titulo, 'Células');
  assert.deepEqual(r.cartoes, [{ p: 'O que é?', r: 'Isto' }]);
});

test('aceita bloco de código, vírgula no fim e lista numa linha só', () => {
  assert.equal(lerResposta('```json\n{"p":"1","r":"1"},\n```').cartoes.length, 1);
  assert.equal(lerResposta('[{"p":"1","r":"1"},{"p":"2","r":"2"}]').cartoes.length, 2);
});

test('ignora cartão vazio e resposta sem JSON', () => {
  assert.equal(lerResposta('{"p":" ","r":"x"}\n{"p":"x"}\nDesculpe\nnull').cartoes.length, 0);
});

test('só marca depois de virar, e guarda os erros da rodada', () => {
  const d = baralho(), r = novaRodada(['a', 'b', 'c']);
  assert.equal(marcar(r, d, true), false);
  for (const ok of [true, false, true]) { r.virado = true; marcar(r, d, ok); }
  assert.deepEqual(conta(d), { sabe: 2, errou: 1, novo: 0 });
  assert.deepEqual(r.erros, [r.fila[1]]);
});

test('desfazer devolve o estado anterior', () => {
  const d = baralho(), r = novaRodada(['a']);
  r.virado = true; marcar(r, d, false);
  assert.equal(desfazer(r, d), true);
  assert.deepEqual(conta(d), { sabe: 0, errou: 0, novo: 3 });
  assert.deepEqual([r.i, r.erros.length, r.virado], [0, 0, true]);
  assert.equal(desfazer(r, d), false);
});

// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const r = new Function(`${regras}; return { chave, lerMl, lerConfig, lerDia };`)();

test('o dia segue o relógio local, inclusive na virada do ano', () => {
  assert.equal(r.chave(new Date(2026, 11, 31, 23, 59)), '2026-12-31');
  assert.equal(r.chave(new Date(2027, 0, 1, 0, 1)), '2027-01-01');
});

test('quantidade aceita ponto de milhar e respeita os limites', () => {
  assert.equal(r.lerMl('2000', 200, 10000), 2000);
  assert.equal(r.lerMl(' 2.000 ', 200, 10000), 2000);
  assert.equal(r.lerMl('200', 200, 10000), 200);
  assert.equal(r.lerMl('10.000', 200, 10000), 10000);
  for (const s of ['', '199', '10001', '2,5', '2.5', '20.00', '-300', 'abc', '2 litros']) assert.equal(r.lerMl(s, 200, 10000), null, s);
});

test('configuração inválida não entra, e copos ruins voltam ao padrão', () => {
  assert.deepEqual(r.lerConfig({ meta: 2500, copos: [150, 330, 500], avisos: false }), { meta: 2500, copos: [150, 330, 500], avisos: false });
  assert.deepEqual(r.lerConfig({ meta: 2500, copos: [150, 'x', 500] }), { meta: 2500, copos: [200, 300, 500], avisos: true });
  for (const c of [undefined, {}, { meta: '2000' }, { meta: 50 }, { meta: 2000.5 }]) assert.equal(r.lerConfig(c), null);
});

test('dia salvo ignora copos apagados e registros estragados', () => {
  const dia = r.lerDia({ meta: 2000, goles: { a: { ml: 300, em: 1 }, b: null, c: { ml: -5, em: 2 }, d: { ml: 200 }, e: { ml: '200', em: 3 } } });
  assert.equal(dia.meta, 2000);
  assert.deepEqual([...dia.goles], [['a', { ml: 300, em: 1 }]]);
  assert.deepEqual(r.lerDia(undefined), { meta: null, goles: new Map() });
});

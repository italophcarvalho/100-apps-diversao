// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const r = new Function(`${regras}; return { lerInteiro, porcento, dataValida, terminadosEm, ritmo, valido };`)();
const livro = { tipo: 'livro', titulo: 'Dom Casmurro', autor: 'Machado de Assis', paginas: 256, pagina: 100, terminadoEm: null, criadoEm: 1 };

test('lê o número da página e recusa o que não serve', () => {
  assert.equal(r.lerInteiro('148', 0, 320), 148);
  assert.equal(r.lerInteiro(' 1.250 ', 1, 20000), 1250);
  assert.equal(r.lerInteiro('0', 0, 320), 0);
  for (const t of ['', ' ', '-1', '321', '12,5', '1.5', 'abc', '1e2']) assert.equal(r.lerInteiro(t, 0, 320), null, t);
});

test('progresso só chega a 100% quando o livro acaba', () => {
  assert.equal(r.porcento({ ...livro, pagina: 0 }), 0);
  assert.equal(r.porcento({ ...livro, pagina: 128 }), 50);
  assert.equal(r.porcento({ ...livro, paginas: 1000, pagina: 999 }), 99);
  assert.equal(r.porcento({ ...livro, terminadoEm: '2026-12-24' }), 100);
});

test('separa os terminados por ano, em ordem de data', () => {
  const l = [['c', '2026-12-31'], ['a', '2026-01-01'], ['x', '2025-12-31'], ['y', null]].map(([id, terminadoEm]) => ({ ...livro, id, terminadoEm }));
  assert.deepEqual(r.terminadosEm(l, 2026).map(x => x.id), ['a', 'c']);
  assert.deepEqual(r.terminadosEm(l, 2027), []);
});

test('ritmo da meta', () => {
  assert.equal(r.ritmo(12, 12, 2026, '2026-12-24'), 'Meta batida.');
  assert.equal(r.ritmo(12, 14, 2026, '2026-12-24'), 'Meta batida, com 2 livros a mais.');
  assert.equal(r.ritmo(12, 11, 2025, '2026-12-24'), 'Faltou 1 livro para a meta.');
  assert.equal(r.ritmo(12, 5, 2026, '2026-12-24'), 'Faltam 7 livros e 8 dias para o ano acabar.');
  assert.equal(r.ritmo(12, 11, 2026, '2026-12-31'), 'Falta 1 livro e 1 dia para o ano acabar.');
  assert.equal(r.ritmo(12, 0, 2027, '2026-12-24'), 'Faltam 12 livros. Dá para chegar terminando um a cada 30 dias.');
});

test('data inexistente é recusada', () => {
  assert.ok(r.dataValida('2028-02-29'));
  for (const t of ['', '2026-02-29', '2026-13-01', '24/12/2026']) assert.ok(!r.dataValida(t), t);
});

test('registro estragado é ignorado', () => {
  const meta = { tipo: 'meta', ano: 2026, livros: 12 };
  assert.ok(r.valido(livro));
  assert.ok(r.valido({ ...livro, terminadoEm: '2026-12-24' }));
  assert.ok(r.valido(meta));
  for (const ruim of [null, {}, { ...livro, titulo: ' ' }, { ...livro, paginas: 0 }, { ...livro, pagina: 257 }, { ...livro, pagina: '10' }, { ...livro, terminadoEm: undefined }, { ...livro, terminadoEm: 'ontem' }, { ...meta, livros: 0 }, { ...meta, ano: '2026' }])
    assert.ok(!r.valido(ruim), JSON.stringify(ruim));
});

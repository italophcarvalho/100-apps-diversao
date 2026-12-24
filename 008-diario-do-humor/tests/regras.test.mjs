// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const r = new Function(`${regras}; return { chave, outroMes, limpar, lerMes, calendario, resumir };`)();

test('o dia segue o relógio local, inclusive na virada do ano', () => {
  assert.equal(r.chave(new Date(2026, 11, 31, 23, 59)), '2026-12-31');
  assert.equal(r.chave(new Date(2027, 0, 1, 0, 1)), '2027-01-01');
});

test('navegação entre meses atravessa o ano', () => {
  assert.equal(r.outroMes('2026-12', 1), '2027-01');
  assert.equal(r.outroMes('2026-01', -1), '2025-12');
});

test('calendário começa no domingo e conhece ano bissexto', () => {
  assert.deepEqual(r.calendario('2026-12'), { vazios: 2, total: 31 }); // 1/12/2026 é terça
  assert.equal(r.calendario('2028-02').total, 29);
  assert.equal(r.calendario('2026-02').total, 28);
});

test('a anotação vira uma linha só, com até 140 letras', () => {
  assert.equal(r.limpar('  um dia\n bom  '), 'um dia bom');
  assert.equal(r.limpar('a'.repeat(200)).length, 140);
});

test('mês salvo ignora dias apagados, inexistentes e estragados', () => {
  const dias = { '01': { humor: 4, linha: 'ok' }, '02': null, '03': { humor: 6 }, '04': { humor: '3' }, '05': { humor: 1 }, '31': { humor: 2 }, x: { humor: 2 } };
  assert.deepEqual(r.lerMes('2026-11', { dias }), [['2026-11-01', { humor: 4, linha: 'ok' }], ['2026-11-05', { humor: 1, linha: '' }]]);
  assert.deepEqual(r.lerMes('2026-13', { dias }), []);
  assert.deepEqual(r.lerMes('2026-11', undefined), []);
});

test('resumo calcula média, contagem e o humor mais comum', () => {
  assert.deepEqual(r.resumir([5, 4, 4, 1]), { n: 4, contagem: [1, 0, 0, 2, 1], media: 3.5, comuns: [4] });
  assert.deepEqual(r.resumir([1, 5]).comuns, [1, 5]);
  assert.equal(r.resumir([]).media, null);
});

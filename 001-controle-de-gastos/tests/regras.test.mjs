// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const { lerValor, dataLocal, dataValida, diaAntes, somaMes, gastoValido, resumo } =
  new Function(regras + '; return { lerValor, dataLocal, dataValida, diaAntes, somaMes, gastoValido, resumo };')();

test('lê valores escritos do jeito brasileiro', () => {
  const casos = { '12': 1200, '12,5': 1250, '12,50': 1250, '12.50': 1250, '0,01': 1, '1.234': 123400, '1.234,56': 123456, 'R$ 1.234,56': 123456, ' 19,90 ': 1990, '9999999,99': 999999999 };
  for (const [texto, centavos] of Object.entries(casos)) assert.equal(lerValor(texto), centavos, texto);
});

test('recusa valores inválidos', () => {
  for (const texto of ['', '0', '0,00', '-5', 'abc', '12,345', '1,2,3', '1.23.4', '12,', ',50', '1e5', '10000000'])
    assert.equal(lerValor(texto), null, texto);
});

test('datas usam o dia local e atravessam mês e ano', () => {
  assert.equal(dataLocal(new Date(2026, 11, 31, 23, 59)), '2026-12-31');
  assert.equal(diaAntes('2026-01-01'), '2025-12-31');
  assert.equal(diaAntes('2028-03-01'), '2028-02-29');
  assert.equal(somaMes('2026-01', -1), '2025-12');
  assert.equal(somaMes('2026-12', 1), '2027-01');
  assert.ok(dataValida('2028-02-29'));
  for (const d of ['', '2026-02-30', '2026-13-01', '1999-01-01', '24/12/2026']) assert.ok(!dataValida(d), d);
});

test('ignora registros salvos com formato errado', () => {
  const bom = { centavos: 100, categoria: 'lazer', data: '2026-12-01' };
  assert.ok(gastoValido(bom));
  for (const ruim of [null, {}, { ...bom, centavos: '100' }, { ...bom, centavos: -1 }, { ...bom, categoria: 'toString' }, { ...bom, data: 5 }])
    assert.ok(!gastoValido(ruim));
});

test('resumo soma só o mês, sem erro de centavos, do mais novo para o mais antigo', () => {
  const g = (centavos, categoria, data, criadoEm) => ({ centavos, categoria, data, criadoEm });
  const r = resumo([g(10, 'mercado', '2026-12-01', 1), g(20, 'mercado', '2026-12-24', 2), g(30, 'lazer', '2026-12-24', 3), g(999, 'contas', '2026-11-30', 4)], '2026-12');
  assert.equal(r.total, 60);
  assert.deepEqual(r.lista.map(x => x.criadoEm), [3, 2, 1]);
  assert.deepEqual(r.categorias.map(c => c.soma), [30, 30, 0, 0]);
  assert.equal(r.categorias.reduce((s, c) => s + c.parte, 0), 1);
  assert.deepEqual(resumo([], '2026-12').categorias.map(c => c.parte), [0, 0, 0, 0]);
});

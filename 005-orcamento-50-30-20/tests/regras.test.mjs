// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const r = new Function(`${regras}; return { GRUPOS, MAXIMO, lerValor, dividir, somaMes, valido };`)();

test('lê valores escritos do jeito brasileiro, em centavos', () => {
  const casos = { '2500': 250000, '2.500': 250000, '2.500,90': 250090, '2500,9': 250090, '2500.90': 250090, 'R$ 1.200,00': 120000, '0,01': 1, '9.999.999,99': 999999999 };
  for (const [texto, centavos] of Object.entries(casos)) assert.equal(r.lerValor(texto), centavos, texto);
});

test('recusa valor vazio, zero, negativo, ilegível ou acima do limite', () => {
  for (const t of ['', ' ', '0', '0,00', '-50', 'abc', '12,345', '1.23.456', '2500,', '10.000.000,00']) assert.equal(r.lerValor(t), null, t);
});

test('divide a renda em 50/30/20', () => {
  assert.deepEqual(r.dividir(550000), { fixas: 275000, desejos: 165000, guardar: 110000 });
  assert.deepEqual(r.dividir(0), { fixas: 0, desejos: 0, guardar: 0 });
  assert.deepEqual(r.GRUPOS.map(g => [g.id, g.parte]), [['fixas', 50], ['desejos', 30], ['guardar', 20]]);
});

test('as três partes somam a renda exata e nunca ficam negativas', () => {
  for (const renda of [...Array.from({ length: 2000 }, (_, i) => i), 550001, 333333, 1234567, r.MAXIMO]) {
    const p = r.dividir(renda);
    assert.equal(p.fixas + p.desejos + p.guardar, renda, `soma de ${renda}`);
    assert.ok(Object.values(p).every(c => Number.isInteger(c) && c >= 0), `partes de ${renda}`);
  }
});

test('troca de mês atravessa o ano', () => {
  assert.equal(r.somaMes('2026-12', 1), '2027-01');
  assert.equal(r.somaMes('2027-01', -1), '2026-12');
  assert.equal(r.somaMes('2026-12', 12), '2027-12');
});

test('registro estragado é ignorado', () => {
  const renda = { tipo: 'renda', mes: '2026-12', centavos: 550000 }, gasto = { tipo: 'gasto', mes: '2026-12', grupo: 'desejos', centavos: 4590 };
  assert.ok(r.valido(renda));
  assert.ok(r.valido(gasto));
  for (const ruim of [null, {}, { ...renda, mes: '2026-13' }, { ...renda, centavos: 0 }, { ...renda, centavos: 10.5 }, { ...renda, centavos: '100' }, { ...renda, tipo: 'outro' }, { ...gasto, grupo: 'constructor' }, { ...gasto, grupo: undefined }])
    assert.ok(!r.valido(ruim), JSON.stringify(ruim));
});

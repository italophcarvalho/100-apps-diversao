import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const trecho = html.slice(html.indexOf('/* regras'), html.indexOf('/* fim das regras */'));
const { lerValor, proxima, totais, semana, assinaturaValida, diasAte } =
  new Function(trecho + 'return { lerValor, proxima, totais, semana, assinaturaValida, diasAte };')();

const mensal = (centavos, dia, tipo = 'streaming') => ({ nome: 'Teste', tipo, centavos, ciclo: 'mensal', dia, mes: null });
const anual = (centavos, dia, mes, tipo = 'apps') => ({ nome: 'Teste', tipo, centavos, ciclo: 'anual', dia, mes });

test('lê valores no formato brasileiro e recusa o resto', () => {
  assert.equal(lerValor('44,90'), 4490);
  assert.equal(lerValor('R$ 1.299,9'), 129990);
  assert.equal(lerValor('20.90'), 2090);
  for (const ruim of ['', '0', '-5', 'abc', '1,999', '1000000']) assert.equal(lerValor(ruim), null, ruim);
});

test('próxima cobrança mensal: hoje conta, dia passado vai para o mês seguinte', () => {
  assert.equal(proxima(mensal(1, 24), '2026-12-24'), '2026-12-24');
  assert.equal(proxima(mensal(1, 23), '2026-12-24'), '2027-01-23');
  assert.equal(proxima(mensal(1, 25), '2026-12-24'), '2026-12-25');
});

test('dia 31 cobra no último dia dos meses curtos', () => {
  assert.equal(proxima(mensal(1, 31), '2027-02-10'), '2027-02-28');
  assert.equal(proxima(mensal(1, 31), '2028-02-10'), '2028-02-29');
  assert.equal(proxima(mensal(1, 30), '2027-01-31'), '2027-02-28');
});

test('próxima cobrança anual vira o ano e respeita 29 de fevereiro', () => {
  assert.equal(proxima(anual(1, 2, 1), '2026-12-28'), '2027-01-02');
  assert.equal(proxima(anual(1, 29, 2), '2027-01-01'), '2027-02-28');
  assert.equal(diasAte('2026-12-28', '2027-01-02'), 5);
});

test('totais por mês e por ano, com anual dividido por 12', () => {
  const t = totais([mensal(4490, 5), mensal(2190, 9, 'musica'), anual(12000, 1, 3)]);
  assert.equal(t.ano, (4490 + 2190) * 12 + 12000);
  assert.equal(t.mes, 4490 + 2190 + 1000);
  assert.deepEqual(t.tipos.map(x => x.id), ['streaming', 'musica', 'apps']);
  assert.deepEqual(totais([]), { ano: 0, mes: 0, tipos: [] });
});

test('próximos 7 dias: hoje até daqui a 6 dias, atravessando o ano', () => {
  const s = semana([mensal(100, 28), mensal(200, 3), mensal(400, 4), anual(800, 1, 1)], '2026-12-28');
  assert.equal(s.length, 7);
  assert.equal(s[6].data, '2027-01-03');
  assert.deepEqual(s.map(d => d.soma), [100, 0, 0, 0, 800, 0, 200]);
});

test('registro estragado é ignorado', () => {
  assert.ok(assinaturaValida(mensal(100, 1)));
  assert.ok(assinaturaValida(anual(100, 1, 12)));
  for (const ruim of [null, {}, mensal(1.5, 1), mensal(100, 32), mensal(100, 1, 'constructor'), anual(100, 1, 13), { ...mensal(100, 1), nome: ' ' }]) {
    assert.ok(!assinaturaValida(ruim));
  }
});

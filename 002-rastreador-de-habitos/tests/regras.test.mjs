// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const nomes = 'numero, texto, dataValida, diaLocal, inicioMes, diaSemana, lerHabito, escreverHabito, comeco, sequencias, cumprimento, somar, porcento, diaCompleto';
const r = new Function(`${regras}; return { ${nomes} };`)();

const HOJE = r.numero('2026-12-24');
const habito = (desde, ...dias) => r.lerHabito('h', { nome: 'Ler', cor: 'sol', desde, dias: Object.fromEntries(dias.map(d => [d, true])) });
const seq = h => r.sequencias(n => h.dias.has(n), r.comeco(h), HOJE);

test('datas atravessam mês, ano e ano bissexto, no dia local', () => {
  assert.equal(r.texto(r.numero('2026-01-01') - 1), '2025-12-31');
  assert.equal(r.texto(r.numero('2028-03-01') - 1), '2028-02-29');
  assert.equal(r.texto(r.diaLocal(new Date(2026, 11, 31, 23, 59))), '2026-12-31');
  assert.equal(r.texto(r.diaLocal(new Date(2027, 0, 1, 0, 1))), '2027-01-01');
  assert.equal(r.texto(r.inicioMes(HOJE, 1)), '2027-01-01');
  assert.equal(r.texto(r.inicioMes(r.numero('2026-01-31'), -1)), '2025-12-01');
  assert.equal(r.diaSemana(HOJE), 4); // quinta-feira
  for (const d of ['', null, 5, '2026-02-30', '2026-13-01', '1999-01-01', '24/12/2026']) assert.ok(!r.dataValida(d), String(d));
});

test('sequência conta até hoje e não quebra enquanto o dia não acaba', () => {
  assert.deepEqual(seq(habito('2026-12-20', '2026-12-22', '2026-12-23', '2026-12-24')), { atual: 3, recorde: 3 });
  assert.deepEqual(seq(habito('2026-12-20', '2026-12-22', '2026-12-23')), { atual: 2, recorde: 2 });
  assert.deepEqual(seq(habito('2026-12-20', '2026-12-20', '2026-12-21', '2026-12-22')), { atual: 0, recorde: 3 });
  assert.deepEqual(seq(habito('2026-12-24')), { atual: 0, recorde: 0 });
});

test('sequência atravessa a virada do mês', () => {
  assert.deepEqual(r.sequencias(n => n >= r.numero('2026-11-29'), r.numero('2026-11-01'), r.numero('2026-12-02')), { atual: 4, recorde: 4 });
});

test('porcentagem só conta dias desde o começo e hoje depois de marcado', () => {
  const mes = r.inicioMes(HOJE), conta = h => r.cumprimento(h, mes, HOJE + 7, HOJE);
  assert.deepEqual(conta(habito('2026-12-21', '2026-12-21', '2026-12-22')), { feitos: 2, total: 3 });
  assert.deepEqual(conta(habito('2026-12-21', '2026-12-21', '2026-12-22', '2026-12-24')), { feitos: 3, total: 4 });
  assert.deepEqual(conta(habito('2026-12-24')), { feitos: 0, total: 0 });
  assert.deepEqual(conta(habito('2026-11-01', '2026-11-05')), { feitos: 0, total: 23 });
  assert.deepEqual(conta(habito('2026-12-24', '2026-12-20')), { feitos: 1, total: 4 }); // marcou um dia antes do cadastro
});

test('100% só quando não faltou nenhum dia', () => {
  assert.equal(r.porcento({ feitos: 0, total: 0 }), null);
  assert.equal(r.porcento({ feitos: 2, total: 3 }), 67);
  assert.equal(r.porcento({ feitos: 999, total: 1000 }), 99);
  assert.equal(r.porcento({ feitos: 5, total: 5 }), 100);
  assert.deepEqual(r.somar([{ feitos: 1, total: 2 }, { feitos: 3, total: 4 }]), { feitos: 4, total: 6 });
});

test('dia completo ignora hábitos que ainda não existiam', () => {
  const antigo = habito('2026-12-01', '2026-12-10', '2026-12-24'), novo = habito('2026-12-24');
  assert.ok(r.diaCompleto([antigo, novo], r.numero('2026-12-10')));
  assert.ok(!r.diaCompleto([antigo, novo], HOJE));
  assert.ok(!r.diaCompleto([antigo, novo], r.numero('2026-11-01')));
});

test('registro salvo errado é ignorado e dias inválidos não contam', () => {
  const bom = { nome: 'Ler', cor: 'sol', criadoEm: 1, desde: '2026-12-01', dias: { '2026-12-02': true, '2026-12-03': false, 'x': true, '2026-02-30': true, '2026-12-04': 'sim' } };
  const h = r.lerHabito('a', bom);
  assert.deepEqual([...h.dias].map(r.texto), ['2026-12-02']);
  assert.deepEqual(r.escreverHabito(h), { nome: 'Ler', cor: 'sol', criadoEm: 1, desde: '2026-12-01', dias: { '2026-12-02': true } });
  assert.equal(r.lerHabito('a', { ...bom, cor: 'toString' }).cor, 'coral');
  for (const ruim of [null, undefined, {}, { ...bom, nome: '  ' }, { ...bom, nome: 7 }, { ...bom, nome: 'x'.repeat(41) }, { ...bom, desde: 'ontem' }])
    assert.equal(r.lerHabito('a', ruim), null);
});

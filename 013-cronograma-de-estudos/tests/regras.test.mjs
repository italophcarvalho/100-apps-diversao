import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fonte = html.split('/* regras:início */')[1].split('/* regras:fim */')[0];
const { planejar, novoEstado, soma, entre, semana, progresso, atrasado, tempo } =
  new Function(fonte + ';return{planejar,novoEstado,soma,entre,semana,progresso,atrasado,tempo}')();

const H = '2026-12-24';
const estado = (...ps) => ({
  ...novoEstado(),
  provas: ps.map(([id, dias, peso = 1.5]) => ({ id, materia: id, data: soma(H, dias), peso, cor: 0 })),
});
const planeja = E => { E.plano = planejar(E, H); return E; };
const min = (E, d) => (E.plano[d] || []).reduce((s, b) => s + b.m, 0);

test('datas viram o ano sem perder dia', () => {
  assert.equal(soma('2026-12-31', 1), '2027-01-01');
  assert.equal(entre('2026-12-24', '2027-01-03'), 10);
  assert.equal(semana('2026-12-24'), 4);
});

test('usa as horas de cada dia e nunca estuda no dia da prova ou depois', () => {
  const E = estado(['mat', 5], ['bio', 9], ['his', 20]);
  E.horas = [0, 90, 120, 30, 120, 60, 240];
  planeja(E);
  for (let i = 0; i < 20; i++) { const d = soma(H, i); assert.equal(min(E, d), E.horas[semana(d)], d); }
  for (const [d, bs] of Object.entries(E.plano)) for (const b of bs)
    assert.ok(d < E.provas.find(p => p.id === b.p).data);
});

test('a véspera é só revisão da prova do dia seguinte', () => {
  const E = planeja(estado(['mat', 5], ['bio', 9]));
  assert.deepEqual(E.plano[soma(H, 4)], [{ p: 'mat', t: 'r', m: 120, ok: false }]);
  assert.deepEqual(E.plano[soma(H, 8)], [{ p: 'bio', t: 'r', m: 120, ok: false }]);
  assert.equal(Object.values(E.plano).flat().filter(b => b.t === 'r').length, 2);
});

test('véspera sem horas passa a revisão para o último dia livre', () => {
  const E = estado(['mat', 5]);
  E.excecoes[soma(H, 4)] = 0;
  planeja(E);
  assert.equal(E.plano[soma(H, 4)], undefined);
  assert.equal(E.plano[soma(H, 3)][0].t, 'r');
});

test('duas provas no mesmo dia dividem a véspera inteira', () => {
  const E = planeja(estado(['mat', 3], ['bio', 3], ['his', 3]));
  const v = E.plano[soma(H, 2)];
  assert.equal(v.length, 3);
  assert.ok(v.every(b => b.t === 'r' && b.m === 40));
});

test('provas no mesmo dia: tempo igual com o mesmo peso, mais tempo para a difícil', () => {
  const a = planeja(estado(['mat', 15], ['bio', 15]));
  assert.ok(Math.abs(progresso(a, 'mat', H).total - progresso(a, 'bio', H).total) <= 60);
  const b = planeja(estado(['mat', 15, 2], ['bio', 15, 1]));
  assert.ok(progresso(b, 'mat', H).total > progresso(b, 'bio', H).total * 1.5);
});

test('matéria distante não some por muitos dias', () => {
  const E = planeja(estado(['mat', 14], ['bio', 16], ['his', 45]));
  const dias = Object.keys(E.plano).sort().filter(d => E.plano[d].some(b => b.p === 'his'));
  assert.ok(entre(H, dias[0]) <= 6);
  for (let i = 1; i < dias.length; i++) assert.ok(entre(dias[i - 1], dias[i]) <= 8);
});

test('replanejar mantém o que foi marcado e não passa das horas de hoje', () => {
  const E = planeja(estado(['mat', 10], ['bio', 12]));
  E.plano[H][0].ok = true;
  const feito = structuredClone(E.plano[H][0]);
  E.provas.push({ id: 'his', materia: 'his', data: soma(H, 7), peso: 2, cor: 1 });
  planeja(E);
  assert.deepEqual(E.plano[H].find(b => b.ok), feito);
  assert.equal(min(E, H), 120);
  assert.ok(progresso(E, 'his', H).total > 0);
});

test('excluir a prova tira os blocos dela', () => {
  const E = planeja(estado(['mat', 10], ['bio', 12]));
  E.provas = E.provas.filter(p => p.id !== 'mat');
  planeja(E);
  assert.ok(Object.values(E.plano).flat().every(b => b.p === 'bio'));
});

test('conta só o atraso ainda não redistribuído', () => {
  const E = planeja(estado(['mat', 10]));
  const depois = soma(H, 2);
  assert.equal(atrasado(E, depois), 240);
  E.plano[H][0].ok = true;
  assert.equal(atrasado(E, depois), 120);
  E.visto = depois;
  assert.equal(atrasado(E, depois), 0);
});

test('sem horas ou só com prova passada, não inventa estudo', () => {
  const E = estado(['mat', 10]); E.horas = E.horas.map(() => 0);
  assert.deepEqual(planejar(E, H), {});
  assert.deepEqual(planejar(estado(['mat', -1]), H), {});
});

test('formata o tempo', () => {
  assert.deepEqual([0, 30, 60, 90, 125].map(tempo), ['0h', '30 min', '1h', '1h30', '2h05']);
});

test('dia adiantado e já marcado não recebe horas a mais', () => {
  const E = planeja(estado(['mat', 10], ['bio', 12]));
  const amanha = soma(H, 1);
  E.plano[amanha].forEach(b => { b.ok = true; });
  planeja(E);
  assert.equal(min(E, amanha), 120);
});
// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const nomes = 'numero, texto, dataValida, diaLocal, semanaDe, semAcento, apelido, lerCarga, lerInteiro, lerExercicio, escreverSerie, melhor, treinos, porSemana, medida, sugestao, eixo';
const r = new Function(`${regras}; return { ${nomes} };`)();

const ler = (...series) => r.lerExercicio('x', { nome: 'Supino', series: Object.fromEntries(series.map((s, i) => ['s' + i, s])) }).series;

test('semana começa na segunda e atravessa o ano', () => {
  const seg = d => r.texto(r.semanaDe(r.numero(d)));
  assert.equal(seg('2026-12-21'), '2026-12-21'); // segunda
  assert.equal(seg('2026-12-24'), '2026-12-21');
  assert.equal(seg('2026-12-27'), '2026-12-21'); // domingo
  assert.equal(seg('2027-01-01'), '2026-12-28');
});

test('dia usa o relógio local e recusa datas impossíveis', () => {
  assert.equal(r.texto(r.diaLocal(new Date(2026, 11, 31, 23, 59))), '2026-12-31');
  for (const d of ['', null, 5, '2026-02-30', '24/12/2026']) assert.ok(!r.dataValida(d), String(d));
});

test('carga aceita vírgula ou ponto; contagens são inteiras', () => {
  assert.equal(r.lerCarga('42,5'), 42.5);
  assert.equal(r.lerCarga(' 42.5 '), 42.5);
  assert.equal(r.lerCarga('0'), 0);
  for (const s of ['', '-5', '1000', '4,555', 'abc', '1e2', '4,']) assert.equal(r.lerCarga(s), null, s);
  assert.equal(r.lerInteiro('12', 999), 12);
  for (const s of ['', '0', '1,5', '1000', '-1']) assert.equal(r.lerInteiro(s, 999), null, s);
});

test('registro errado é ignorado; série apagada ou inválida some', () => {
  const boa = ['2026-12-24', 40, 10];
  assert.equal(ler(boa, null, ['ontem', 40, 10], ['2026-12-24', -1, 10], ['2026-12-24', 40, 0], ['2026-12-24', 'x', 5], 'x').length, 1);
  assert.deepEqual(r.escreverSerie(ler(boa)[0]), boa);
  for (const ruim of [null, {}, { nome: ' ' }, { nome: 7 }, { nome: 'x'.repeat(41) }]) assert.equal(r.lerExercicio('x', ruim), null);
});

test('melhor série: mais carga, depois mais repetições, e o empate fica com a primeira', () => {
  const s = ler(['2026-12-01', 40, 12], ['2026-12-08', 45, 6], ['2026-12-10', 45, 8], ['2026-12-15', 45, 8]);
  assert.equal(s.indexOf(r.melhor(s)), 2);
  assert.equal(r.melhor([]), null);
});

test('treinos agrupam por dia e o gráfico tem um ponto por semana', () => {
  const s = ler(['2026-12-24', 42.5, 8], ['2026-12-21', 45, 5], ['2026-12-21', 40, 10], ['2026-12-10', 40, 10]);
  assert.deepEqual(r.treinos(s).map(t => [r.texto(t.dia), t.series.length]), [['2026-12-10', 1], ['2026-12-21', 2], ['2026-12-24', 1]]);
  assert.deepEqual(r.porSemana(s).map(p => [r.texto(p.semana), p.serie.carga]), [['2026-12-07', 40], ['2026-12-21', 45]]);
});

test('sem peso, a evolução é em repetições', () => {
  assert.equal(r.medida(ler(['2026-12-24', 0, 12])), 'reps');
  assert.equal(r.medida(ler(['2026-12-24', 0, 12], ['2026-12-24', 5, 8])), 'carga');
});

test('sugestão segue o treino anterior, mas respeita mudança de carga', () => {
  const s = (carga, reps) => ({ carga, reps }), antes = [s(40, 10), s(40, 9), s(45, 6)];
  assert.equal(r.sugestao([], []), null);
  assert.equal(r.sugestao([], antes), antes[0]);
  assert.equal(r.sugestao([s(40, 10), s(40, 9)], antes), antes[2]);
  const mais = s(42.5, 8);
  assert.equal(r.sugestao([mais], antes), mais);
  assert.equal(r.sugestao([...antes, mais], antes), mais);
});

test('eixo cobre os valores com poucas marcas redondas', () => {
  for (const [a, b] of [[40, 45], [20, 100], [40, 40], [0, 0], [1.25, 2.5], [100, 102.5], [3, 999]]) {
    const m = r.eixo(a, b);
    assert.ok(m[0] <= a && m.at(-1) >= b && m.length >= 2 && m.length <= 6, `${a}-${b}: ${m}`);
  }
  assert.deepEqual(r.eixo(30, 45), [30, 35, 40, 45]);
});

test('nome vira um id seguro para o banco', () => {
  assert.equal(r.apelido('Flexão de braço'), 'flexao-de-braco');
  assert.equal(r.apelido('***'), 'exercicio');
});

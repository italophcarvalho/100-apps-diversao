// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const nomes = 'CLIMAS, TIPOS, CATEGORIAS, CATALOGO, juntar, lerViagem, montarLista, tirados, lerNomes, resumir, listaEmTexto';
const r = new Function(`${regras}; return { ${nomes} };`)();

const viagem = (dias, clima, tipo, resto = {}) => r.lerViagem({ destino: 'Vila Fictícia', dias, clima, tipo, ...resto });
const lista = (...a) => r.montarLista(viagem(...a));
const qtd = (l, id) => l.find(i => i.id === id)?.q ?? 0;

test('catálogo não repete id nem nome e só usa categorias existentes', () => {
  assert.equal(new Set(r.CATALOGO.map(i => i[0])).size, r.CATALOGO.length);
  assert.equal(new Set(r.CATALOGO.map(i => i[2])).size, r.CATALOGO.length);
  for (const [id, c] of r.CATALOGO) assert.ok(r.CATEGORIAS.some(([k]) => k === c), id);
});

test('toda combinação gera quantidades inteiras e itens em todas as categorias', () => {
  const partes = l => Array.from({ length: 7 }, (_, m) => l.filter((_, i) => (m + 1) >> i & 1));
  for (const c of partes(r.CLIMAS)) for (const t of partes(r.TIPOS)) for (const d of [1, 2, 7, 8, 90]) {
    const l = lista(d, c, t);
    for (const i of l) assert.ok(Number.isInteger(i.q) && i.q >= 1 && i.q <= 8, `${i.id} ${i.q}`);
    for (const [k] of r.CATEGORIAS) assert.ok(l.some(i => i.cat === k));
  }
});

test('clima e tipo decidem o que entra', () => {
  const praia = lista(5, ['calor'], ['praia']), frio = lista(5, ['frio'], ['trabalho']), trilha = lista(3, ['chuva'], ['trilha']);
  assert.ok(qtd(praia, 'banho') && qtd(praia, 'protetor') && qtd(praia, 'canga'));
  assert.ok(!qtd(praia, 'casaco') && !qtd(praia, 'notebook') && !qtd(praia, 'guardachuva'));
  assert.ok(qtd(frio, 'casaco') && qtd(frio, 'gorro') && qtd(frio, 'notebook') && !qtd(frio, 'banho') && !qtd(frio, 'agasalho'));
  assert.ok(qtd(trilha, 'bota') && qtd(trilha, 'capa') && qtd(trilha, 'lanterna') && !qtd(trilha, 'calcadochuva'));
});

test('roupas acompanham os dias até uma semana', () => {
  assert.equal(qtd(lista(3, ['calor'], ['praia']), 'intima'), 4);
  assert.equal(qtd(lista(5, ['calor'], ['praia']), 'camiseta'), 5);
  assert.equal(qtd(lista(30, ['calor'], ['praia']), 'camiseta'), 7);
  assert.equal(qtd(lista(1, ['calor'], ['praia']), 'pijama'), 0);
});

test('editar a viagem mantém marcações, itens próprios e itens tirados', () => {
  const resto = { marcados: { protetor: 1, camiseta: 5, x1: 1 }, tirados: { chinelo: true }, extras: { x1: { n: 'Livro', c: 'outros' } } };
  const antes = lista(5, ['calor'], ['praia'], resto), depois = lista(7, ['calor', 'chuva'], ['praia', 'trilha'], resto);
  for (const l of [antes, depois]) {
    assert.ok(l.find(i => i.id === 'protetor').feito && l.find(i => i.id === 'x1').feito);
    assert.equal(qtd(l, 'chinelo'), 0);
  }
  assert.deepEqual(r.tirados(viagem(5, ['calor'], ['praia'], resto)).map(i => i.id), ['chinelo']);
});

test('viagem mais longa faz o item voltar a faltar, dizendo quanto já foi', () => {
  const i = lista(7, ['calor'], ['praia'], { marcados: { camiseta: 5 } }).find(x => x.id === 'camiseta');
  assert.equal(i.feito, false);
  assert.equal(i.nota, 'Você já guardou 5');
  assert.equal(lista(3, ['calor'], ['praia'], { marcados: { camiseta: 5 } }).find(x => x.id === 'camiseta').feito, true);
});

test('registro estragado não derruba o app', () => {
  assert.equal(r.lerViagem(undefined), null);
  assert.equal(r.lerViagem({ destino: '  ', dias: 3 }), null);
  assert.equal(r.lerViagem({ destino: 'A', dias: 'x' }), null);
  assert.equal(viagem(3, ['calor'], ['praia'], { apagada: true }), null);
  const v = viagem(500, 'calor', ['praia', 'lua'], { extras: { a: null, b: { n: ' ' }, c: { n: 'Livro', c: 'nada' } }, marcados: { d: 'x' } });
  assert.deepEqual([v.dias, v.clima, v.tipo, v.extras, v.marcados], [90, [], ['praia'], { c: { n: 'Livro', c: 'outros' } }, {}]);
});

test('juntar soma campos, e null desmarca', () => {
  const a = { marcados: { a: 1, b: 2 }, clima: ['frio', 'chuva'] };
  assert.deepEqual(r.juntar(a, { marcados: { b: null, c: 1 }, clima: ['calor'] }), { marcados: { a: 1, b: null, c: 1 }, clima: ['calor'] });
  assert.deepEqual(viagem(2, ['frio'], ['trilha'], { marcados: { b: null } }).marcados, {});
});

test('lê vários itens de uma vez e escreve o resumo', () => {
  assert.deepEqual(r.lerNomes(' livro,  óculos  de grau; Livro ,, '), ['Livro', 'Óculos de grau']);
  assert.deepEqual(r.lerNomes(' , '), []);
  assert.equal(r.resumir(viagem(1, ['calor', 'chuva'], ['praia'])), '1 dia · calor e chuva · praia');
  const t = r.listaEmTexto(lista(5, ['calor'], ['praia'], { marcados: { camiseta: 5 } }));
  assert.match(t, /^Documentos e dinheiro\n\[ \] Documento com foto/);
  assert.match(t, /\[x\] Camisetas \(5\)/);
});

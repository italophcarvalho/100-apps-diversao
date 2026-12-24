// Testa as regras puras direto do index.html, sem copiar código.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const regras = html.split('/* regras:')[1].split('*/').slice(1).join('*/').split('/* fim das regras')[0];
const nomes = 'numero, texto, semanaDe, juntar, lerItem, lerItens, escreverItem, quantia, escalar, chave, secaoDe, lerSemana, montarLista, marcaDe, listaEmTexto, IDEIAS';
const r = new Function(`${regras}; return { ${nomes} };`)();

const item = (s, n, q, u) => assert.deepEqual(r.lerItem(s), { n, q, u }, s);
const semana = (pratos, comprados = {}, extras = {}) => r.lerSemana({
  refeicoes: Object.fromEntries(Object.entries(pratos).map(([k, itens]) => [k, { nome: 'Prato ' + k, pessoas: 2, em: 1, itens: r.lerItens(itens) }])),
  comprados, extras,
});
const achar = (s, k) => r.montarLista(s).find(i => i.k === k);

test('semana começa na segunda e atravessa o ano', () => {
  const seg = d => r.texto(r.semanaDe(r.numero(d)));
  assert.equal(seg('2026-12-21'), '2026-12-21');
  assert.equal(seg('2026-12-27'), '2026-12-21');
  assert.equal(seg('2027-01-01'), '2026-12-28');
});

test('entende quantidade, unidade e nome', () => {
  item('500 g de carne moída', 'Carne moída', 500, 'g');
  item('500g carne moída', 'Carne moída', 500, 'g');
  item('1,5 kg de batata', 'Batata', 1500, 'g');
  item('1.500 g de batata', 'Batata', 1500, 'g');
  item('2 litros de leite', 'Leite', 2000, 'ml');
  item('2 tomates', 'Tomates', 2, 'un');
  item('meia cebola', 'Cebola', .5, 'un');
  item('1/2 kg de arroz', 'Arroz', 500, 'g');
  item('1 1/2 xícara de leite', 'Leite', 1.5, 'xicara');
  item('½ limão', 'Limão', .5, 'un');
  item('2 colheres de sopa de azeite', 'Azeite', 2, 'sopa');
  item('1 colher (chá) de sal', 'Sal', 1, 'cha');
  item('2 dentes de alho', 'Alho', 2, 'dente');
  item('1 pé de alface', 'Alface', 1, 'pe');
  item('Arroz 2 kg', 'Arroz', 2000, 'g');
});

test('sem quantidade continua valendo; número do nome não vira quantidade', () => {
  item('sal', 'Sal', null, null);
  item('arroz tipo 1', 'Arroz tipo 1', null, null);
  item('1 lata', 'Lata', 1, 'un');
  for (const s of ['', '500', '0 tomate', '1000000 g de arroz', '***', 'x'.repeat(61)]) assert.equal(r.lerItem(s), null, s);
});

test('vírgula separa ingredientes, mas não quebra número', () => {
  assert.deepEqual(r.lerItens('arroz, 1,5 kg de batata,feijão\n2 ovos').map(i => i.n), ['Arroz', 'Batata', 'Feijão', 'Ovos']);
});

test('texto para editar volta ao mesmo ingrediente', () => {
  for (const s of ['1,25 kg de batata', '2 colheres de sopa de azeite', '2 tomates', '1 xícara de leite', 'Sal', '0,5 cebola', '3 dentes de alho', '99 kg de arroz', '1 colher de chá de sal'])
    assert.deepEqual(r.lerItem(r.escreverItem(r.lerItem(s))), r.lerItem(s), s);
});

test('reconhece o mesmo ingrediente escrito de jeitos diferentes', () => {
  for (const [a, b] of [['Tomate', 'tomates'], ['Limão', 'Limões'], ['pão', 'pães'], ['Peito de frango', 'peito frango'], ['muçarela', 'Mussarela'], ['Feijão', 'feijao'], ['pimentões', 'pimentão'], ['champignons', 'champignon'], ['noz', 'nozes'], ['mandioca', 'aipim']])
    assert.equal(r.chave(a), r.chave(b), `${a} / ${b}`);
  for (const [a, b] of [['Leite', 'Leite de coco'], ['Arroz', 'Arroz arbóreo'], ['Batata', 'Batata-doce']]) assert.notEqual(r.chave(a), r.chave(b));
});

test('soma repetidos na mesma unidade e mantém unidades diferentes lado a lado', () => {
  const s = semana({ d0a: '500 g de arroz; 1 cebola', d1j: '0,7 kg de arroz; 2 cebolas', d2a: '1 xícara de arroz; sal', d3a: 'sal' });
  assert.deepEqual(achar(s, 'arroz').partes, [['g', 1200], ['xicara', 1]]);
  assert.deepEqual(achar(s, 'cebola').partes, [['un', 3]]);
  assert.equal(achar(s, 'cebola').nome, 'Cebola');
  assert.deepEqual(achar(s, 'sal').partes, []);
  assert.equal(r.montarLista(s).length, 3);
});

test('meias unidades somam antes de arredondar para comprar', () => {
  assert.deepEqual(achar(semana({ d0a: 'meia cebola', d1a: 'meia cebola' }), 'cebola').partes, [['un', 1]]);
  assert.deepEqual(achar(semana({ d0a: '1,5 cebola' }), 'cebola').partes, [['un', 2]]);
});

test('item comprado volta mostrando só a diferença quando o cardápio cresce', () => {
  const antes = achar(semana({ d0a: '2 tomates' }), 'tomate'), comprados = { tomate: r.marcaDe(antes.partes) };
  assert.equal(achar(semana({ d0a: '2 tomates' }, comprados), 'tomate').comprado, true);
  assert.equal(achar(semana({ d0a: '1 tomate' }, comprados), 'tomate').comprado, true);
  const depois = achar(semana({ d0a: '2 tomates', d1a: '3 tomates' }, comprados), 'tomate');
  assert.equal(depois.comprado, false);
  assert.equal(depois.parcial, true);
  assert.deepEqual(depois.mostrar, [['un', 3]]);
});

test('item sem quantidade pode ser marcado e desmarcado', () => {
  assert.equal(achar(semana({ d0a: 'sal' }, { sal: r.marcaDe([]) }), 'sal').comprado, true);
  assert.equal(achar(semana({ d0a: 'sal' }, { sal: null }), 'sal').comprado, false);
});

test('item avulso soma com o do cardápio', () => {
  const i = achar(semana({ d0a: '200 g de arroz' }, {}, { x1: { n: 'Arroz', q: 1000, u: 'g' } }), 'arroz');
  assert.deepEqual(i.partes, [['g', 1200]]);
  assert.deepEqual(i.extras, ['x1']);
});

test('separa por seção do mercado', () => {
  const casos = { 'Leite de coco': 'Mercearia', Leite: 'Frios, leite e ovos', 'Molho de tomate': 'Mercearia', Tomates: 'Hortifrúti', 'Pão de queijo': 'Padaria', 'Peito de frango': 'Carnes e peixes', 'Peito de peru': 'Frios, leite e ovos', 'Batata palha': 'Mercearia', 'Couve-flor': 'Hortifrúti', Detergente: 'Outros' };
  for (const [n, s] of Object.entries(casos)) assert.equal(r.secaoDe(r.chave(n)), s, n);
});

test('muda o número de pessoas', () => {
  const de2 = r.lerItens('250 g de macarrão; 1 cebola; sal');
  assert.deepEqual(r.escalar(de2, 2, 4).map(i => i.q), [500, 2, null]);
  assert.deepEqual(r.escalar(de2, 2, 3).map(i => i.q), [375, 1.5, null]);
  assert.deepEqual(r.escalar(de2, 2, 1).map(i => i.q), [125, .5, null]);
});

test('ideias prontas são todas legíveis e têm seção', () => {
  for (const p of r.IDEIAS) for (const i of p.itens) {
    assert.ok(i?.q > 0, p.nome);
    assert.notEqual(r.secaoDe(r.chave(i.n)), 'Outros', i.n);
  }
});

test('registro estragado não derruba a semana', () => {
  assert.deepEqual(r.lerSemana(undefined), { refeicoes: {}, extras: {}, comprados: {} });
  const s = r.lerSemana({ refeicoes: { d0a: null, d9a: { nome: 'x' }, d1a: { nome: 'Sopa', itens: [null, { n: 5 }, { n: 'Sal', q: -1, u: 'g' }, { n: 'Água', q: 1, u: 'constructor' }] } }, comprados: { a: 1 }, extras: { x: 'oi' } });
  assert.deepEqual(Object.keys(s.refeicoes), ['d1a']);
  assert.deepEqual(s.refeicoes.d1a.itens, [{ n: 'Sal', q: null, u: null }, { n: 'Água', q: null, u: null }]);
  assert.deepEqual([s.comprados, s.extras], [{}, {}]);
});

test('juntar mescla objetos e troca listas e null', () => {
  assert.deepEqual(r.juntar({ a: { x: 1, l: [1, 2] }, b: 1 }, { a: { l: [3], y: null } }), { a: { x: 1, l: [3], y: null }, b: 1 });
});

test('lista copiada traz só o que falta, por seção', () => {
  const s = semana({ d0a: '2 tomates; 500 g de arroz; sal' }, { arroz: 'g:500' });
  assert.equal(r.listaEmTexto(r.montarLista(s)), 'Hortifrúti\n- Tomates: 2 un\n\nMercearia\n- Sal');
});

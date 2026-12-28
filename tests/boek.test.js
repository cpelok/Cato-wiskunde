// Antwoorden uit het boek (leerdoelenchecks blz. 242, theorie en samenvattingen) die de rekenkern
// precies zo moet geven. Als een test hier faalt, rekent de app anders dan het boek.
import test from 'node:test';
import assert from 'node:assert/strict';
import { D, F, decStr, roundF, parse, evalT, steps, renT, dotsStr, checkNum } from '../site/app/core/index.js';

const plain = L => renT(L).replace(/<[^>]+>/g, '');
const calc = s => evalT(parse(s));

test('4.1 L3: 2405,9845 afronden', () => {
  const x = D('2405,9845');
  assert.equal(decStr(roundF(x, 3), 3), '2405,985');
  assert.equal(decStr(roundF(x, 2), 2), '2405,98');
  assert.equal(decStr(roundF(x, 1), 1), '2406,0');
  assert.equal(decStr(roundF(x, 0), 0), '2406');
  assert.equal(decStr(roundF(x, -2)), '2400');
  assert.equal(decStr(roundF(x, -3)), '2000');
});
test('4.1 theorie C: 10,627 en 8,03', () => {
  assert.equal(decStr(roundF(D('10,627'), 1), 1), '10,6');
  assert.equal(decStr(roundF(D('10,627'), 2), 2), '10,63');
  assert.equal(decStr(roundF(D('10,627'), 0), 0), '11');
  assert.equal(decStr(roundF(D('8,03'), 1), 1), '8,0');
  assert.equal(decStr(roundF(D('7,8496'), 3), 3), '7,850');
});
test('4.1 theorie D: 3 785 263', () => {
  assert.equal(decStr(roundF(D('3785263'), -3)), '3\u202F785\u202F000');
  assert.equal(decStr(roundF(D('3785263'), -6)), '4\u202F000\u202F000');
});
test('4.1 L2: komma verschuiven', () => {
  assert.equal(decStr(calc('1000 * 1,0037')), '1003,7');
  assert.equal(decStr(calc('0,053 : 100')), '0,00053');
  assert.equal(decStr(calc('0,024 * 10')), '0,24');
  assert.equal(decStr(calc('350 : 10000')), '0,035');
  assert.equal(decStr(calc('3,58 * 1000')), '3580');
  assert.equal(decStr(calc('1,4 : 100')), '0,014');
});
test('4.1 L1: volgorde', () => {
  const xs = ['1,025', '1,05', '0,968', '0,103', '1,1', '0,099', '0,011', '1,003', '0,0907'];
  const sorted = xs.map(D).sort((a, b) => a.cmp(b)).map(v => decStr(v));
  assert.deepEqual(sorted, ['0,011', '0,0907', '0,099', '0,103', '0,968', '1,003', '1,025', '1,05', '1,1']);
});
test('4.2 L4 en theorie: rekenmachine', () => {
  assert.equal(decStr(roundF(calc('(~1,1 - 3,87) : 1,92 - 13,07'), 2), 2), '-15,66');
  assert.equal(decStr(roundF(calc('{3,3 - 7,9|15,55 - 27,2 : 17} * 0,35'), 2), 2), '-0,12');
  assert.equal(decStr(calc('3,81 * 5,2')), '19,812');
  assert.equal(decStr(calc('8,3 - (~2,5 - 1,7)')), '12,5');
  assert.equal(decStr(calc('7,81 - 65 : 13')), '2,81');
  assert.equal(decStr(calc('{8,16|4,3 + 1,7}')), '1,36');
  assert.equal(decStr(calc('112,3 - (22,7 + 9,8)')), '79,8');
  assert.equal(decStr(calc('{216|9 * ~3}')), '-8');
});
test('4.3: praktisch afronden en puntjes', () => {
  assert.equal(Math.ceil(calc('158 : 22').v), 8);       // L6a 8 overtochten
  assert.equal(Math.floor(calc('62,25 : 6,95').v), 8);  // L6b 8 stripboeken
  assert.equal(Math.ceil(calc('29 : 4').v), 8);         // 8 boten
  assert.equal(Math.floor(calc('3,80 : 0,80').v), 4);   // 4 repen
  assert.equal(dotsStr(calc('380 : 65'), 3), '5,846...');
  assert.equal(decStr(calc('15 * 12,5')), '187,5');
});
test('3.3 L5: temperatuur = 15 − 6 · aantal km', () => {
  assert.equal(calc('15 - 6 * 2').v, 3);
  assert.equal(calc('15 - 6 * 0').v, 15);
  assert.equal(calc('(15 - ~3) : 6').v, 3);
});
test('3.4 L6 en L7', () => {
  assert.equal(calc('10 + 2 * 8').v, 26);
  assert.equal(calc('6 - (~7 + 22)').v, -9);
  assert.equal(calc('24 : (3 - 9) + 10').v, 6);
});
test('3.4 theorie B: n = -4 geeft 3 − 5n, regel voor regel', () => {
  assert.deepEqual(steps(parse('3 - 5 * ~4')).map(plain), ['3 − 5 · -4', '3 − -20', '3 + 20', '23']);
});
test('3.3 theorie: woordformule op één regel', () => {
  assert.deepEqual(steps(parse('5 + 2 * 38')).map(plain), ['5 + 2 · 38', '5 + 76', '81']);
  assert.deepEqual(steps(parse('2,50 * 12 + 8')).map(plain), ['2,50 · 12 + 8', '30 + 8', '38']);
});
test('nakijken: precies zoveel decimalen als gevraagd', () => {
  const q = { mode: 'dec', ans: D('2406'), places: 1, exact: D('2405,9845') };
  assert.equal(checkNum(q, { sign: 1, w: '2406,0' }).res, 'good');
  assert.equal(checkNum(q, { sign: 1, w: '2406' }).res, 'almost');
  assert.equal(checkNum(q, { sign: 1, w: '2405,9845' }).res, 'almost');
  assert.equal(checkNum(q, { sign: 1, w: '2405,9' }).res, 'wrong');
  assert.equal(checkNum({ mode: 'dec', ans: D('38') }, { sign: 1, w: '38,00' }).res, 'good');
  assert.equal(checkNum({ mode: 'dec', ans: D('1'), range: [D('5,3'), D('5,4')] }, { sign: 1, w: '5,35' }).res, 'good');
  assert.equal(checkNum({ mode: 'dec', ans: D('1'), range: [D('5,3'), D('5,4')] }, { sign: 1, w: '5,4' }).res, 'wrong');
});

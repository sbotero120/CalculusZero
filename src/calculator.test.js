import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateExpression } from './calculator.js';

test('la calculadora científica respeta prioridad, paréntesis y potencias', () => {
  assert.equal(calculateExpression('2 + 3 * 4'), 14);
  assert.equal(calculateExpression('(2 + 3)^2'), 25);
  assert.equal(calculateExpression('2^3^2'), 512);
  assert.equal(calculateExpression('-2^2'), -4);
});

test('la calculadora admite constantes y funciones trigonométricas en radianes', () => {
  assert.equal(calculateExpression('sin(pi / 2)'), 1);
  assert.equal(calculateExpression('sqrt(81) + log(100)'), 11);
  assert.equal(calculateExpression('ln(e)'), 1);
});

test('la calculadora admite grados, funciones inversas, factoriales y porcentajes', () => {
  assert.equal(calculateExpression('sin(90)', { angleUnit: 'deg' }), 1);
  assert.equal(calculateExpression('asin(1)', { angleUnit: 'deg' }), 90);
  assert.equal(calculateExpression('5! + 50%'), 120.5);
  assert.equal(calculateExpression('2pi + 2(3 + 1)'), 14.2831853072);
  assert.equal(calculateExpression('1,5 + 2'), 3.5);
  assert.equal(calculateExpression('2e3'), 2000);
  assert.equal(calculateExpression('2 × sin(π ÷ 2)'), 2);
  assert.equal(calculateExpression('Ans + 1', { ans: 9 }), 10);
  assert.equal(calculateExpression('log2(8) + floor(2.9)'), 5);
});

test('la calculadora rechaza expresiones inválidas y resultados fuera del dominio', () => {
  for (const expression of ['1 / 0', 'sqrt(-1)', 'sin(', 'alert(1)', '2 +', '(-1)!', '2.5!']) {
    assert.throws(() => calculateExpression(expression), { name: 'SyntaxError' });
  }
});
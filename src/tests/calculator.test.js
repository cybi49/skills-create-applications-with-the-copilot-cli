'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const {
  calculate,
  modulo,
  power,
  squareRoot,
} = require('../calculator');

test('calculates addition from the example image', () => {
  assert.equal(calculate('+', 2, 3), 5);
});

test('calculates subtraction from the example image', () => {
  assert.equal(calculate('-', 10, 4), 6);
});

test('calculates multiplication from the example image', () => {
  assert.equal(calculate('*', 45, 2), 90);
});

test('calculates division from the example image', () => {
  assert.equal(calculate('/', 20, 5), 4);
});

test('calculates modulo from the extended operations example', () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(calculate('%', 5, 2), 1);
  assert.equal(modulo(20, 6), 2);
  assert.equal(calculate('%', 20, 6), 2);
});

test('calculates powers from the extended operations example', () => {
  assert.equal(power(2, 3), 8);
  assert.equal(calculate('^', 2, 3), 8);
  assert.equal(calculate('power', 2, 3), 8);
});

test('calculates additional power cases', () => {
  assert.equal(power(2, 0), 1);
  assert.equal(power(2, -2), 0.25);
});

test('calculates square roots from the extended operations example', () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(calculate('sqrt', 16), 4);
  assert.equal(squareRoot(25), 5);
  assert.equal(calculate('sqrt', 25), 5);
});

test('calculates the square root of zero', () => {
  assert.equal(squareRoot(0), 0);
  assert.equal(calculate('squareRoot', 0), 0);
});

test('rejects modulo by zero', () => {
  assert.throws(
    () => modulo(20, 0),
    { message: 'Cannot calculate modulo by zero.' },
  );
});

test('rejects square roots of negative numbers', () => {
  assert.throws(
    () => squareRoot(-1),
    { message: 'Cannot calculate the square root of a negative number.' },
  );
  assert.throws(
    () => calculate('sqrt', -16),
    { message: 'Cannot calculate the square root of a negative number.' },
  );
});

test('rejects non-numeric square root operands', () => {
  assert.throws(
    () => calculate('sqrt', Number.NaN),
    { message: 'The operand must be a valid number.' },
  );
});

test('supports named operation aliases', () => {
  assert.equal(calculate('add', 2, 3), 5);
  assert.equal(calculate('subtract', 10, 4), 6);
  assert.equal(calculate('multiply', 45, 2), 90);
  assert.equal(calculate('divide', 20, 5), 4);
});

test('handles decimal operands', () => {
  assert.equal(calculate('+', 0.1, 0.2), 0.30000000000000004);
  assert.equal(calculate('/', 7.5, 2.5), 3);
});

test('handles negative operands', () => {
  assert.equal(calculate('-', -10, -4), -6);
  assert.equal(calculate('*', -3, 4), -12);
});

test('allows zero for valid operations', () => {
  assert.equal(calculate('+', 0, 5), 5);
  assert.equal(calculate('*', 0, 5), 0);
  assert.equal(calculate('/', 0, 5), 0);
});

test('rejects division by zero', () => {
  assert.throws(
    () => calculate('/', 20, 0),
    { message: 'Cannot divide by zero.' },
  );
});

test('rejects unsupported operations', () => {
  assert.throws(
    () => calculate('unknown', 20, 5),
    {
      message:
        'Unsupported operation. Use +, -, *, /, %, ^, sqrt, add, subtract, multiply, divide, modulo, or power.',
    },
  );
});

test('rejects non-numeric operands', () => {
  assert.throws(
    () => calculate('+', Number.NaN, 5),
    { message: 'Both operands must be valid numbers.' },
  );
  assert.throws(
    () => calculate('-', Number.POSITIVE_INFINITY, 5),
    { message: 'Both operands must be valid numbers.' },
  );
});

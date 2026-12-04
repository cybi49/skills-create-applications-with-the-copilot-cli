'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const { calculate } = require('../calculator');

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
    () => calculate('%', 20, 5),
    {
      message:
        'Unsupported operation. Use +, -, *, /, add, subtract, multiply, or divide.',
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

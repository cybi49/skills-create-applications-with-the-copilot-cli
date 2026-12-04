#!/usr/bin/env node

'use strict';

/**
 * Node.js CLI calculator supporting basic and common mathematical operations.
 */

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Cannot calculate modulo by zero.');
  }

  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot calculate the square root of a negative number.');
  }

  return Math.sqrt(n);
}

const OPERATIONS = {
  '+': (left, right) => left + right,
  add: (left, right) => left + right,
  '-': (left, right) => left - right,
  subtract: (left, right) => left - right,
  '*': (left, right) => left * right,
  multiply: (left, right) => left * right,
  '/': (left, right) => {
    if (right === 0) {
      throw new Error('Cannot divide by zero.');
    }

    return left / right;
  },
  divide: (left, right) => {
    if (right === 0) {
      throw new Error('Cannot divide by zero.');
    }

    return left / right;
  },
  '%': modulo,
  modulo,
  '^': power,
  power,
  sqrt: squareRoot,
  squareRoot,
};

const UNARY_OPERATIONS = new Set(['sqrt', 'squareRoot']);

function calculate(operation, left, right) {
  const operationFunction = OPERATIONS[operation];

  if (!operationFunction) {
    throw new Error(
      'Unsupported operation. Use +, -, *, /, %, ^, sqrt, add, subtract, multiply, divide, modulo, or power.',
    );
  }

  if (UNARY_OPERATIONS.has(operation) && !Number.isFinite(left)) {
    throw new Error('The operand must be a valid number.');
  }

  if (!UNARY_OPERATIONS.has(operation)
    && (!Number.isFinite(left) || !Number.isFinite(right))) {
    throw new Error('Both operands must be valid numbers.');
  }

  return operationFunction(left, right);
}

function printUsage() {
  console.error(
    'Usage: node src/calculator.js <operation> <number> [<number>]',
  );
  console.error('Operations: +, -, *, /, %, ^, sqrt');
}

function main(args) {
  const [operation, leftInput, rightInput] = args;
  const expectedArgumentCount = UNARY_OPERATIONS.has(operation) ? 2 : 3;

  if (args.length !== expectedArgumentCount) {
    printUsage();
    return 1;
  }

  const left = Number(leftInput);
  const right = rightInput === undefined ? undefined : Number(rightInput);

  try {
    console.log(calculate(operation, left, right));
    return 0;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { calculate, modulo, power, squareRoot };

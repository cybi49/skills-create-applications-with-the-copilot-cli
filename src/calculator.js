#!/usr/bin/env node

'use strict';

/**
 * Node.js CLI calculator supporting only the four basic operations:
 * addition (+), subtraction (-), multiplication (*), and division (/).
 */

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
};

function calculate(operation, left, right) {
  const operationFunction = OPERATIONS[operation];

  if (!operationFunction) {
    throw new Error(
      'Unsupported operation. Use +, -, *, /, add, subtract, multiply, or divide.',
    );
  }

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error('Both operands must be valid numbers.');
  }

  return operationFunction(left, right);
}

function printUsage() {
  console.error('Usage: node src/calculator.js <operation> <number> <number>');
  console.error('Operations: +, -, *, /');
}

function main(args) {
  if (args.length !== 3) {
    printUsage();
    return 1;
  }

  const [operation, leftInput, rightInput] = args;
  const left = Number(leftInput);
  const right = Number(rightInput);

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

module.exports = { calculate };

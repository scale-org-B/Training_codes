// arithmetic.js

// Private-ish (not exported) module-level variable
const moduleName = "Arithmetic Module (ESM)";

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

// Default export (optional) — could also export an object
export default {
  add,
  subtract,
  multiply,
  divide
};
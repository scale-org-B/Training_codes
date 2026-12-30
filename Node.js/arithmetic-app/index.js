// index.js

// Import the module using require()
const arithmetic = require('./arithmetic');

const num1 = 20;
const num2 = 5;

console.log("Addition:", arithmetic.add(num1, num2));
console.log("Subtraction:", arithmetic.subtract(num1, num2));
console.log("Multiplication:", arithmetic.multiply(num1, num2));
console.log("Division:", arithmetic.divide(num1, num2));
// index.js

// Named imports using ES Module syntax
import { add, subtract, multiply, divide } from './arithmetic.js';

// Or import default export instead:
// import arithmetic from './arithmetic.js';

const num1 = 200;
const num2 = 50;

console.log("Addition:", add(num1, num2));
console.log("Subtraction:", subtract(num1, num2));
console.log("Multiplication:", multiply(num1, num2));
console.log("Division:", divide(num1, num2));
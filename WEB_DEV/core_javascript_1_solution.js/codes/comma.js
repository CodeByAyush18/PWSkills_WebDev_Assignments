/*
Q4. Describe the usage of the comma operator in JavaScript and provide an example.

Usage Description:
The comma operator (,) evaluates each of its operands (from left to right) and returns the value of the last operand. Its primary use is to allow multiple expressions to be placed in a location where a single expression is expected, such as in the initialization or update clauses of a 'for' loop.

Example:
In a 'for' loop, you can initialize or update multiple variables in a single expression:
*/
for (let a = 0, b = 10; a <= b; a++, b--) {
    console.log(`a: ${a}, b: ${b}`);
}

/*
Another Example (returning the last value):
let x = (10, 20, 30); // x is assigned the value of the last expression, which is 30.
console.log(x); // Output: 30
*/
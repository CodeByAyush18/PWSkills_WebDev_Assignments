// Q3. Use a nested ternary operator to check that a number is positive, negative or zero.
const number = -5; // Example input 

const signCheck = number > 0 ? "positive" : (number < 0 ? "negative" : "zero"); // "positive" if > 0, else check if < 0, else "zero"

console.log(`Q3 Result: The number ${number} is ${signCheck}`); // Prints "positive", "negative", or "zero" [cite: 26]
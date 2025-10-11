// Q2. Generate numbers between any 2 given numbers.
const num1 = 10; // Example input [cite: 21]
const num2 = 25; // Example input [cite: 22]

let result = [];
for (let i = num1 + 1; i <= num2; i++) {
    result.push(i);
}

console.log(`Q2 Result: Numbers between ${num1} and ${num2} are: ${result.join(', ')}`); // Output: 11, 12, 13, ..., 25 [cite: 23]
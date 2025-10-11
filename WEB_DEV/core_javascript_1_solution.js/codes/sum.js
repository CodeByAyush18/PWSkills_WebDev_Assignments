// Q8. Sum of numbers using a do-while loop.
const positiveInteger = 5; // Example input (n=5) 
let sum = 0;
let i = 1;

if (positiveInteger >= 1) {
    do {
        sum += i;
        i++;
    } while (i <= positiveInteger);
}

// Sum of 1 to 5 is 1+2+3+4+5 = 15
console.log(`Q8 Result: The sum of numbers from 1 to ${positiveInteger} is: ${sum}`);
// **DEFINE THE ARRAY HERE** - Start of Q7
let originalNumbers = [2, 5, 8, 10, 3]; 

// Q7: Double the array elements using forEach
originalNumbers.forEach((number, index, array) => {
    array[index] = number * 2; // originalNumbers is now [4, 10, 16, 20, 6]
});
console.log("Q7 Modified (Doubled) Array (forEach):", originalNumbers);

// ----------------------------------------------------------------------

// Q8: Collect Even Numbers using forEach (Uses the modified array from Q7)
const evenNumbers = [];

originalNumbers.forEach(number => {
    if (number % 2 === 0) {
        evenNumbers.push(number);
    }
});

console.log("Q8 Collected Even Numbers (forEach):", evenNumbers);
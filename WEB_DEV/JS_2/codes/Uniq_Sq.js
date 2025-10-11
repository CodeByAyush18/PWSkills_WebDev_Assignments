// Q5. Use Set for unique numbers and Map for their squares
const numberArray = [5, 12, 5, 20, 8, 12, 10, 8];

// 1. Use a Set to store unique numbers
const uniqueNumbers = new Set(numberArray);
console.log("Q5 Unique Numbers (Set):", uniqueNumbers);

// 2. Use a Map to associate each unique number with its square
const numberSquareMap = new Map();

uniqueNumbers.forEach(number => {
    numberSquareMap.set(number, number * number);
});

// 3. Print the Map contents
console.log("Q5 Number-Square Map:");
numberSquareMap.forEach((square, number) => {
    console.log(`- Number: ${number}, Square: ${square}`);
});
// Q7. Double Array Elements using forEach
let originalNumbers = [2, 5, 8, 10, 3]; // Initial array [cite: 47, 50]

originalNumbers.forEach((number, index, array) => {
    array[index] = number * 2; // Double the value and modify the original array
});

console.log("Q7 Modified (Doubled) Array (forEach):", originalNumbers);
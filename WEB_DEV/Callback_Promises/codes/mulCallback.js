// Assignment 5: multiplyWithCallback
function multiplyWithCallback(arr, callback) {
    // Multiply each element of the array by 2
    const resultArray = arr.map(element => element * 2);
    
    // Pass the result to the callback
    callback(resultArray);
}

const numbers = [1, 2, 3, 4, 5];
console.log(`Assignment 5: Multiplying array [${numbers}] by 2...`);

multiplyWithCallback(numbers, (multipliedResult) => {
    console.log(`Assignment 5 Result (Callback): Multiplied array is [${multipliedResult}]`); // Expected: [2, 4, 6, 8, 10]
});
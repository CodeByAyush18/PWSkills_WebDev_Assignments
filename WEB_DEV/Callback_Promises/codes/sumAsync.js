// Assignment 1: sumAsync with Callback and 1-second delay
function sumAsync(num1, num2, callback) {
    setTimeout(() => {
        const sum = num1 + num2;
        callback(sum);
    }, 1000); // 1-second delay
}

console.log("Assignment 1: Calculating sum in 1 second...");
sumAsync(5, 15, (result) => {
    console.log(`Assignment 1 Result (Callback): The sum is ${result}`); // Expected: 20
});
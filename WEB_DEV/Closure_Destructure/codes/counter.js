// Q1. Counter Application using Closure
function createCounter() {
    let count = 0; // The private variable retained by the closure
    
    // The returned function is the closure
    return function() {
        count += 1;
        return count;
    };
}

const clickCounter = createCounter();

console.log("Q1 Counter 1st click:", clickCounter()); // Output: 1
console.log("Q1 Counter 2nd click:", clickCounter()); // Output: 2
console.log("Q1 Counter 3rd click:", clickCounter()); // Output: 3
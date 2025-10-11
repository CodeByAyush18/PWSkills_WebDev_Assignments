// Q6. Demonstrate call, apply, and bind

// Simple function
function displayInfo(name, role) {
    console.log(`Q6 Message: Hello ${name}, your role is ${role}.`);
}

// Object for bind demonstration
const contextObj = {
    name: "Ayush",
    greeting: "Good day"
};

// 1. Use call
console.log("Q6 Call:");
displayInfo.call(null, "Ayush Panda", "Developer");

// 2. Use apply
console.log("Q6 Apply:");
const args = ["Sneha", "Designer"];
displayInfo.apply(null, args);

// Function that logs a greeting with 'this' context
function greet(message) {
    console.log(`Q6 Greet: ${this.greeting}, I am ${this.name}. ${message}`);
}

// 3. Use bind
console.log("Q6 Bind:");
// Create a new function bound to contextObj
const boundGreet = greet.bind(contextObj, "Let's start working!");
// Invoke the new function
boundGreet();
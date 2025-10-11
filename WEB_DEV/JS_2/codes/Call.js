// Q4. Use the call method to make person2 introduce itself
const person1 = {
    name: "Ayush",
    age: 21
};

const person2 = {
    name: "Sneha",
    age: 20
};

// Function that uses 'this' context
function introduce() {
    console.log(`Q4 Result: Hello, I'm ${this.name}, and I'm ${this.age} years old.`);
}

// Use call to make person2 introduce itself using the introduce function
introduce.call(person2);
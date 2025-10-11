// Q1. Write a program that grades students based on their marks.
const mark = 85; // Example: take input by assigning a value 

let grade;

if (mark > 90) {
    grade = "A Grade"; // If greater than 90 then A Grade [cite: 15]
} else if (mark >= 70 && mark <= 90) {
    grade = "B Grade"; // If between 70 and 90 then a B grade [cite: 16]
} else if (mark >= 50 && mark < 70) {
    grade = "C Grade"; // If between 50 and 70 then a C grade [cite: 17]
} else {
    grade = "F Grade"; // Below 50 then an F grade [cite: 18]
}

console.log(`Q1 Result: Mark is ${mark}, Grade is ${grade}`);
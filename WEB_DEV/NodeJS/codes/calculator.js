// Q6. Basic Calculator CLI Program
const args = process.argv.slice(2); // Get arguments starting from the third element

console.log("\n--- Q6 CLI Calculator ---");

if (args.length !== 3) {
    console.log("Usage: node nodejs_assignment_solution.js <operation> <number1> <number2>");
    console.log("Example: node nodejs_assignment_solution.js add 10 5");
} else {
    const operation = args[0].toLowerCase();
    const num1 = parseFloat(args[1]);
    const num2 = parseFloat(args[2]);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        console.log("Error: Both arguments must be valid numbers.");
    } else {
        switch (operation) {
            case 'add':
                result = num1 + num2;
                break;
            case 'subtract':
                result = num1 - num2;
                break;
            case 'multiply':
                result = num1 * num2;
                break;
            case 'division':
                if (num2 === 0) {
                    console.log("Error: Division by zero is not allowed.");
                    return;
                }
                result = num1 / num2;
                break;
            default:
                console.log(`Error: Invalid operation '${operation}'. Use add, subtract, multiply, or division.`);
                return;
        }
        console.log(`Result of ${operation} (${num1}, ${num2}): ${result}`);
    }
}
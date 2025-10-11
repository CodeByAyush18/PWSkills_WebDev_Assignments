// Q6. Payment Processing Fee using a switch statement.
const paymentMethod = "credit"; // Example input: "credit", "debit", or "paypal" [cite: 34]
let processingFee;

switch (paymentMethod) {
    case "credit":
        processingFee = "2%"; // Example fee for "credit" [cite: 35]
        break;
    case "debit":
        processingFee = "1.5%"; // Example fee for "debit" [cite: 35]
        break;
    case "paypal":
        processingFee = "3%"; // Example fee for "paypal" [cite: 35]
        break;
    default:
        processingFee = "Unknown payment method";
}

console.log(`Q6 Result: Payment method is ${paymentMethod}, Processing Fee: ${processingFee}`);
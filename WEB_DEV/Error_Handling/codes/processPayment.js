// Q3. Payment Processing Error Handling

// Helper function to validate a simple credit card format (e.g., four groups of 4 digits)
function isValidCardNumber(cardNumber) {
    // Simple check: remove dashes/spaces and check if it's 16 digits
    const cleanedNumber = String(cardNumber).replace(/[-\s]/g, '');
    return /^\d{16}$/.test(cleanedNumber); 
}

// Helper function to check if the expiration date is in the future
function isFutureDate(expirationDate) {
    // Expects 'MM/YY' format (e.g., '12/25')
    if (!/^\d{2}\/\d{2}$/.test(expirationDate)) {
        return false; // Not correct format
    }
    
    const [monthStr, yearStr] = expirationDate.split('/');
    const expiryMonth = parseInt(monthStr, 10);
    const expiryYear = 2000 + parseInt(yearStr, 10); // Assuming 21st century

    const now = new Date();
    const currentMonth = now.getMonth() + 1; // getMonth() returns 0-11
    const currentYear = now.getFullYear();

    if (expiryYear < currentYear) {
        return false; // Year is in the past
    }
    if (expiryYear === currentYear && expiryMonth < currentMonth) {
        return false; // Year is current, but month is past
    }
    
    return true; // Date is current or in the future
}

function processPayment(amount, cardNumber, expirationDate) {
    // Condition 1: If the payment amount is not a positive number
    if (typeof amount !== 'number' || amount <= 0) {
        throw new Error("Invalid payment amount.");
    }
    
    // Condition 2: Invalid card number
    if (!cardNumber || !isValidCardNumber(cardNumber)) {
        throw new Error("Invalid card number.");
    }
    
    // Condition 3: Invalid expiration date
    if (!expirationDate || !isFutureDate(expirationDate)) {
        throw new Error("Invalid expiration date.");
    }
    
    console.log(`Q3: Payment of $${amount.toFixed(2)} processed successfully.`);
}

console.log("\n--- Q3 Payment Tests ---");

// Test 1: Valid payment
try {
    processPayment(50.25, "1234-5678-9012-3456", "12/30"); // Valid future year
} catch (error) {
    console.error(`Q3 Caught Error: ${error.message}`);
}

// Test 2: Invalid amount and card number
try {
    // Example from prompt: processPayment (-10, "InvalidCardNumber", "5/22"); 
    // Note: The prompt's example implies catching two errors, which isn't possible 
    // with a single try...catch. The code will only throw the first error it hits (amount).
    processPayment(-10, "InvalidCardNumber", "5/22"); 
} catch (error) {
    console.error(`Q3 Caught Error: ${error.message}`); // Will likely show "Invalid payment amount."
}

// Test 3: Invalid expiration date
try {
    // Assuming current date is before 01/24 (as this is a past date)
    processPayment(100.75, "9876-5432-1098-7654", "01/24"); // Assuming '24 is in the past
} catch (error) {
    console.error(`Q3 Caught Error: ${error.message}`); 
}
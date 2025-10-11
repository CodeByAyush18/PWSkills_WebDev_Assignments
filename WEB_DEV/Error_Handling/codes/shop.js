// Q1. Shopping Cart Error Handling
let cart = []; // Global variable to simulate the shopping cart

// Task 1: Add Product to Cart Function
function addToCart(name, price, quantity) {
    // Condition 1: If the product name is not provided
    if (!name) {
        throw new Error("Product name is required.");
    }
    
    // Condition 2: If the product price is not a positive number
    if (typeof price !== 'number' || price <= 0) {
        throw new Error("Invalid product price.");
    }
    
    // Condition 3: If the quantity is not a positive integer
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity <= 0) {
        throw new Error("Invalid quantity.");
    }
    
    // If validation passes, add the product
    cart.push({ name, price, quantity });
    console.log(`Q1: Added ${quantity} x ${name} to cart.`);
}

// Task 2: Checkout Function
function checkout() {
    // Condition 1: Throw an error if the cart is empty
    if (cart.length === 0) {
        throw new Error("Cart is empty. Add items before checkout.");
    }
    
    console.log("Q1: Checkout successful. Cart has items.");
}

console.log("--- Q1 Shopping Cart Tests ---");

// This try...catch structure allows the script to continue running after catching an error.
try {
    // Valid call
    addToCart("Laptop", 1200, 2);
    checkout(); // Will succeed here because cart is not empty
    cart = []; // Empty the cart for the next test scenario

    // Invalid calls (to test error conditions)
    addToCart("", 30, 1);           // Should throw: "Product name is required."
    addToCart("Mouse", -15, 3);     // Should throw: "Invalid product price."
    addToCart("Keyboard", 50, "abc"); // Should throw: "Invalid quantity."
    
    checkout();                     // Should throw: "Cart is empty..."

} catch (error) {
    // The console.error is executed when any of the 'throw' statements are reached
    console.error(`Q1 Caught Error: ${error.message}`);
}
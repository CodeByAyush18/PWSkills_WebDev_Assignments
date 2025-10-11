// Q2. User Authentication Login Error Handling

// Simulated valid credentials
const VALID_USERNAME = "user123";
const VALID_PASSWORD = "password123";

function login(username, password) {
    // Condition 1: If the username is not provided
    if (!username) {
        throw new Error("Username is required.");
    }
    
    // Condition 2: If the password is not provided
    if (!password) {
        throw new Error("Password is required.");
    }

    // Condition 3: If the credentials do not match the valid user
    if (username !== VALID_USERNAME || password !== VALID_PASSWORD) {
        throw new Error("Invalid username or password.");
    }
    
    console.log(`Q2: User ${username} logged in successfully.`);
}

console.log("\n--- Q2 Login Tests ---");

// This try...catch structure is repeated multiple times to demonstrate catching different errors sequentially.

// Test 1: Valid login
try {
    login("user123", "password123"); 
} catch (error) {
    console.error(`Q2 Caught Error: ${error.message}`);
}

// Test 2: Missing username
try {
    login("", "password456"); // Should throw: "Username is required."
} catch (error) {
    console.error(`Q2 Caught Error: ${error.message}`);
}

// Test 3: Missing password
try {
    login("user456", ""); // Should throw: "Password is required."
} catch (error) {
    console.error(`Q2 Caught Error: ${error.message}`);
}

// Test 4: Invalid credentials
try {
    login("invalidUser", "invalidPassword"); // Should throw: "Invalid username or password."
} catch (error) {
    console.error(`Q2 Caught Error: ${error.message}`);
}
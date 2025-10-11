// Q5. Basic Login System
function login(username, password) {
    const correctUsername = "admin"; // Required username [cite: 31]
    const correctPassword = "12345"; // Required password [cite: 32]

    if (username === correctUsername && password === correctPassword) {
        console.log("Q5 Result: Login successful"); // If both are correct [cite: 29, 33]
    } else {
        console.log("Q5 Result: Invalid credentials."); // If not correct [cite: 30]
    }
}

// Test cases
login("admin", "12345"); // Should show "Login successful"
login("user", "password"); // Should show "Invalid credentials."
// Q3. Create a Map to store contact information
const contactMap = new Map();

// Storing contact objects
contactMap.set("Alice", { age: 30, email: "alice@example.com", location: "New York" });
contactMap.set("Bob", { age: 24, email: "bob@example.com", location: "San Francisco" });
contactMap.set("Charlie", { age: 45, email: "charlie@example.com", location: "London" });

// Function to retrieve contact details by name
function getContactDetails(name) {
    const details = contactMap.get(name);
    if (details) {
        console.log(`Q3 Contact Details for ${name}:`, details);
    } else {
        console.log(`Q3 Contact Details: Contact "${name}" not found.`);
    }
}

// Example usage
getContactDetails("Alice");
getContactDetails("David");
// Assignment 3 & 4: fetchData using Fetch API
const API_URL = "https://jsonplaceholder.typicode.com/todos/1"; // API to be used 

async function fetchData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Fetch Error:", error);
        throw error;
    }
}

console.log("Assignment 3 & 4: Fetching single TODO item...");
fetchData()
    .then(data => {
        console.log("Assignment 3 & 4 Result (Fetch API):", data);
    })
    .catch(() => {}); // Catch error handled inside the function
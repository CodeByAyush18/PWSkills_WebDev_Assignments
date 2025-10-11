// Assignment 7: fetchMultipleData with Promise.all()
async function fetchMultipleData(urls) {
    try {
        // Create an array of fetch promises
        const promises = urls.map(url => 
            fetch(url).then(response => {
                if (!response.ok) throw new Error(`Fetch failed for ${url}`);
                return response.json();
            })
        );
        
        // Use Promise.all() to fetch data from all URLs concurrently [cite: 31]
        const responses = await Promise.all(promises);
        
        // Return an array of responses [cite: 32]
        return responses;
        
    } catch (error) {
        console.error("Promise.all Error:", error.message);
        throw error;
    }
}

// APIs to be used, changing todo ID for each call [cite: 34, 35]
const urlsToFetch = [
    "https://jsonplaceholder.typicode.com/todos/1",
    "https://jsonplaceholder.typicode.com/todos/2",
    "https://jsonplaceholder.typicode.com/todos/3"
];

console.log("Assignment 7: Fetching 3 TODOs concurrently...");
fetchMultipleData(urlsToFetch)
    .then(dataArray => {
        console.log(`Assignment 7 Result (Promise.all): Fetched ${dataArray.length} items.`);
        console.log("Title of first item:", dataArray[0].title);
        // console.log("Full Data Array:", dataArray); // Uncomment to see the full data
    })
    .catch(() => {});
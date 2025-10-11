// Assignment 2: getData returning a Promise
function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully.");
        }, 2000); // 2-second delay
    });
}

console.log("Assignment 2: Fetching data in 2 seconds...");
getData()
    .then(message => {
        console.log(`Assignment 2 Result (Promise): ${message}`);
    })
    .catch(error => {
        console.error("Assignment 2 Error:", error);
    });
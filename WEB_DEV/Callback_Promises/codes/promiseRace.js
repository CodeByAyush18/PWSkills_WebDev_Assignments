// Assignment 8: racePromises with Promise.race()
function racePromises(promises) {
    // Use Promise.race() to return the result of the first promise that resolves or rejects 
    return Promise.race(promises);
}

// Example Promises:
const promiseSlow = new Promise(resolve => setTimeout(() => resolve("Slow Promise Done"), 500));
const promiseFast = new Promise(resolve => setTimeout(() => resolve("Fast Promise Done"), 100));
const promiseReject = new Promise((_, reject) => setTimeout(() => reject("Rejected Promise!"), 50)); // Fastest promise but rejects

const promiseArray = [promiseSlow, promiseFast, promiseReject];

console.log("Assignment 8: Racing 3 promises. The fastest result will be logged...");
racePromises(promiseArray)
    .then(result => {
        console.log("Assignment 8 Result (Promise.race - Resolved):", result);
    })
    .catch(error => {
        console.error("Assignment 8 Result (Promise.race - Rejected):", error); // This will win!
    });
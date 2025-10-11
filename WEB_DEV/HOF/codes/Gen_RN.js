// Q2. Generate Random Number Every 2 Seconds
const intervalId = setInterval(() => {
    const randomNumber = Math.floor(Math.random() * 100); // Generates a random integer between 0 and 99
    console.log(`Q2 Random Number: ${randomNumber} (Printed every 2 seconds)`);
}, 2000); // 2000 milliseconds = 2 seconds

// To stop the infinite loop after a few seconds for cleaner output,
// you can uncomment the following lines:

setTimeout(() => {
    clearInterval(intervalId);
    console.log("Q2 Random number generation stopped after 10 seconds.");
}, 10000);

// Q4. Retrieve OS Information using the OS module
const os = require('os');

console.log("\n--- Q4 OS Information ---");
console.log(`OS Platform: ${os.platform()}`);
console.log(`OS Type: ${os.type()}`);
console.log(`OS Release: ${os.release()}`);
console.log(`Total Memory (GB): ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Uptime (Hours): ${(os.uptime() / 3600).toFixed(2)} hours`);
console.log(`Current User: ${os.userInfo().username}`);
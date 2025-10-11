// Q1. Simple HTTP Server
const http = require('http');

const server1 = http.createServer((req, res) => {
    // Set the response HTTP header with HTTP status and content type
    res.writeHead(200, {'Content-Type': 'text/plain'});
    
    // Send the response body
    res.end('Hello, Students!\n');
});

// The server listens on port 3000
const PORT1 = 3000;
server1.listen(PORT1, () => {
    console.log(`Q1: Simple Server running at http://localhost:${PORT1}/`);
    console.log("Q1: (Run this script with 'node filename.js' and then open the URL in a browser or use curl)");
});

// NOTE: We do not call this server to stop, allowing it to run for testing.
// You must stop the script manually (Ctrl+C) after testing Q1 and Q3.
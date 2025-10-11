const http = require('http');

// Q3. HTTP Server with Different Routes
const server3 = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    
    // Handle the root route ("/")
    if (req.url === '/') {
        res.end('Hello, World!\n');
    } 
    // Handle all other routes
    else {
        res.writeHead(404, {'Content-Type': 'text/plain'}); // Change status to 404
        res.end('Page Not Found\n');
    }
});

// The server listens on port 3001
const PORT3 = 3001;
server3.listen(PORT3, () => {
    console.log(`Q3: Route Server running at http://localhost:${PORT3}/`);
    console.log("Q3: Test root route: http://localhost:3001/");
    console.log("Q3: Test other route: http://localhost:3001/random");
});
// NOTE: This server also needs to be stopped manually (Ctrl+C).
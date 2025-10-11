// Q5. Manipulate File Paths using the Path module
const path = require('path');

const filePath = '/users/home/documents/project/index.html';

console.log("\n--- Q5 Path Manipulation ---");

// Get the directory name
console.log(`Directory Name: ${path.dirname(filePath)}`);

// Get the base file name
console.log(`Base Name: ${path.basename(filePath)}`);

// Get the file extension
console.log(`Extension: ${path.extname(filePath)}`);

// Create a new path by joining segments
const newPath = path.join('config', 'server', 'settings.json');
console.log(`Joined Path: ${newPath}`);

// Resolve to an absolute path
console.log(`Resolved Path: ${path.resolve('..', 'config', 'settings.json')}`);
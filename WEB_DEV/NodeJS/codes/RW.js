// Q2. Read "input.txt" and write to "output.txt"
const fs = require('fs');

const inputFile = 'input.txt';
const outputFile = 'output.txt';

try {
    // 1. Synchronously read the content from input.txt
    const content = fs.readFileSync(inputFile, 'utf8');
    
    // 2. Synchronously write the content to output.txt
    fs.writeFileSync(outputFile, content);
    
    console.log(`\nQ2: Successfully read from ${inputFile} and wrote content to ${outputFile}`);
    
} catch (error) {
    // Handle the case where input.txt doesn't exist
    console.error(`\nQ2 Error: Failed to complete file operation. Did you create '${inputFile}'?`, error.message);
}
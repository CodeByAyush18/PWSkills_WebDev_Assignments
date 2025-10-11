// Q2. Array of student ages analysis
const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];

// 1. Sort the array
ages.sort((a, b) => a - b);
console.log(`Q2 Ages Sorted: ${ages}`); // Output: [19, 19, 20, 22, 24, 24, 24, 25, 25, 26]

// 2. Find min and max age
const minAge = ages[0];
const maxAge = ages[ages.length - 1];
console.log(`Q2 Min Age: ${minAge}, Max Age: ${maxAge}`);

// 3. Find the median age
const n = ages.length;
let medianAge;
if (n % 2 === 0) {
    // Even number of items: average of the two middle items
    const middleIndex1 = n / 2 - 1;
    const middleIndex2 = n / 2;
    medianAge = (ages[middleIndex1] + ages[middleIndex2]) / 2;
} else {
    // Odd number of items: the single middle item
    medianAge = ages[Math.floor(n / 2)];
}
console.log(`Q2 Median Age: ${medianAge}`);

// 4. Find the average age
const sumOfAges = ages.reduce((sum, age) => sum + age, 0);
const averageAge = sumOfAges / n;
console.log(`Q2 Average Age: ${averageAge.toFixed(2)}`);

// 5. Find the range of the ages
const ageRange = maxAge - minAge;
console.log(`Q2 Age Range (Max - Min): ${ageRange}`);

// 6. Compare (min - average) and (max - average) using abs()
const minDiffAbs = Math.abs(minAge - averageAge);
const maxDiffAbs = Math.abs(maxAge - averageAge);
console.log(`Q2 |Min - Avg| (${minDiffAbs.toFixed(2)}) vs |Max - Avg| (${maxDiffAbs.toFixed(2)})`);
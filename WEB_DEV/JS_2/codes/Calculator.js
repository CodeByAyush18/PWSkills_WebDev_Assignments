// Q7. Calculator object with call, apply, and bind

// Calculator Object
const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    
    calculate(operation, a, b) {
        if (operation === 'add') return this.add(a, b);
        if (operation === 'subtract') return this.subtract(a, b);
        if (operation === 'multiply') return this.multiply(a, b);
        return 'Invalid operation';
    }
};

// 1. Use call for addition
const resultCall = calculator.calculate.call(calculator, 'add', 10, 5);
console.log(`Q7 Call (Addition 10 + 5): ${resultCall}`);

// 2. Use apply for multiplication
const multiplyArgs = ['multiply', 8, 4];
const resultApply = calculator.calculate.apply(calculator, multiplyArgs);
console.log(`Q7 Apply (Multiplication 8 * 4): ${resultApply}`);

// Discount Calculator Object
const discountCalculator = {
    discountPercentage: 15,
    applyDiscount(price) {
        return price - (price * this.discountPercentage / 100);
    }
};

// 3. Use bind to create a reusable function
// Bind the applyDiscount method to the discountCalculator object
const calculateDiscount = discountCalculator.applyDiscount.bind(discountCalculator);

// Use the bound function later
const originalPrice = 100;
const finalPrice = calculateDiscount(originalPrice);
console.log(`Q7 Bind (Discount on ${originalPrice}): Final Price is ${finalPrice}`);
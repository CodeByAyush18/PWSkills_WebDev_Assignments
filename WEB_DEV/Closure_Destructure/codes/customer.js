// Q2. Destructuring Customer Order
let order = {
    orderId: "123456",
    productName: "Laptop",
    quantity: 2,
};

// Use destructuring to extract properties
const { orderId, productName, quantity } = order;

console.log(`Q2 Extracted Properties:`);
console.log(`- Order ID: ${orderId}`);
console.log(`- Product Name: ${productName}`);
console.log(`- Quantity: ${quantity}`);
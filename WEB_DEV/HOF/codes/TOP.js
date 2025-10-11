// Q1. Calculate Total Order Price using forEach
const ordersList = [
    { name: "Laptop", price: 120000},
    { name: "Mobile", price: 70000},
    { name: "Mobile Charger", price: 1500 },
    { name: "Laptop Charger", price: 10500 },
];

let totalOrderPrice = 0;

ordersList.forEach(item => {
    totalOrderPrice += item.price;
});

console.log(`Q1 Result: The total price is Rs.${totalOrderPrice}`); // Expected OUTPUT: The total price is Rs.202000
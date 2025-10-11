// Q3. Calculate Tax using map (Tax rate: 10%)
let expenses = [
    { amount: 100, category: "Utilities" },
    { amount: 200, category: "Groceries" },
    { amount: 50, category: "Entertainment" },
];

const TAX_RATE = 0.10;

const expensesWithTax = expenses.map(expense => {
    const taxAmount = expense.amount * TAX_RATE;
    return {
        ...expense, // Keep original properties
        tax: taxAmount,
        amountWithTax: expense.amount + taxAmount
    };
});

console.log("Q3 Expenses with Tax (map):", expensesWithTax);
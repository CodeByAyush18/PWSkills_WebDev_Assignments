// **DEFINE THE ARRAY HERE** - This array is needed for Q3, Q4, Q5, and Q6.
let expenses = [
    { amount: 100, category: "Utilities" },
    { amount: 200, category: "Groceries" },
    { amount: 50, category: "Entertainment" },
];


// Q3. Calculate Tax using map (Tax rate: 10%)
const TAX_RATE = 0.10;

const expensesWithTax = expenses.map(expense => {
    const taxAmount = expense.amount * TAX_RATE;
    return {
        ...expense,
        tax: taxAmount,
        amountWithTax: expense.amount + taxAmount
    };
});
console.log("Q3 Expenses with Tax (map):", expensesWithTax);


// Q4. Filter Groceries Expenses using filter (This is where your error occurred)
const groceryExpenses = expenses.filter(expense => {
    return expense.category === "Groceries";
});
console.log("Q4 Grocery Expenses (filter):", groceryExpenses);


// Q5. Calculate Total Expense Amount using reduce
const totalExpenseAmount = expenses.reduce((accumulator, expense) => {
    return accumulator + expense.amount;
}, 0);
console.log(`Q5 Total Expense Amount (reduce): Rs.${totalExpenseAmount}`);


// Q6. Categorize Expenses using map
function categorizeExpense(expense) {
    if (expense.amount > 100) {
        return "High Expense";
    } else {
        return "Low Expense";
    }
}
const categorizedExpenses = expenses.map(categorizeExpense);
console.log("Q6 Categorized Expenses (map):", categorizedExpenses);
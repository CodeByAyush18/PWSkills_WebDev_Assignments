// Q6. Categorize Expenses using map
// Uses the 'expenses' array from Q3

// **STEP 1: Define the required 'expenses' array**
let expenses = [
    { amount: 100, category: "Utilities" },
    { amount: 200, category: "Groceries" },
    { amount: 50, category: "Entertainment" },
];

// Q6. Categorize Expenses using map

// STEP 2: Define the categorization function
function categorizeExpense(expense) {
    // Returns "High Expense" if amount > 100, or "Low Expense" otherwise.
    if (expense.amount > 100) {
        return "High Expense";
    } else {
        return "Low Expense";
    }
}

// STEP 3: Use map to generate the new array
const categorizedExpenses = expenses.map(categorizeExpense);

console.log("Q6 Categorized Expenses (map):", categorizedExpenses);
// Expected Output: [ 'Low Expense', 'High Expense', 'Low Expense' ]
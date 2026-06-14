
const transactions = [
    { type: 'income', amount: 1000 },
    { type: 'expense', amount: 200 },
    { type: 'income', amount: 500 },
    { type: 'expense', amount: 300 }
];

const totals = transactions.reduce((acc, { type, amount }) => {
    if (type === 'income') {
        acc.income += amount;
    } else if (type === 'expense') {
        acc.expense += amount;
    }
    return acc;
}, { income: 0, expense: 0 });

const balance = totals.income - totals.expense;

console.log(`Total Income: ${totals.income}`);
console.log(`Total Expense: ${totals.expense}`);
console.log(`Balance: ${balance}`);

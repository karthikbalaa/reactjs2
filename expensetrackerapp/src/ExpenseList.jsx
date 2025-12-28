export default function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="list">
      <h2>History</h2>

      {expenses.length === 0 && <p>No expenses yet</p>}

      {expenses.map((expense) => (
        <div className="item" key={expense.id}>
          <span>{expense.title}</span>
          <span>₹{expense.amount}</span>
          <button onClick={() => deleteExpense(expense.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}

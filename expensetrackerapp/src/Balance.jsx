export default function Balance({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="balance">
      <h2>Total Balance</h2>
      <h1>₹{total}</h1>
    </div>
  );
}

import { formatNaira } from './ExpenseItem.jsx'

function Summary({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const highest = expenses.reduce(
    (max, expense) => (expense.amount > max ? expense.amount : max),
    0,
  )

  return (
    <section className="summary">
      <p className="total">
        Total: <strong>{formatNaira(total)}</strong>
      </p>
      <p className="count">
        {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}
        {expenses.length > 0 && <> · highest {formatNaira(highest)}</>}
      </p>
    </section>
  )
}

export default Summary

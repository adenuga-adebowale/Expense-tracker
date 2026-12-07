export function formatNaira(value) {
  return '₦' + Number(value).toLocaleString('en-NG')
}

function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="expense-item">
      <span className="expense-title">{expense.title}</span>
      <span className="expense-category">{expense.category}</span>
      <span className="expense-amount">{formatNaira(expense.amount)}</span>
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => onDelete(expense.id)}
        aria-label={`Delete ${expense.title}`}
      >
        Delete
      </button>
    </li>
  )
}

export default ExpenseItem

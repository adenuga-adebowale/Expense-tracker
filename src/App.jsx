import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseList from './components/ExpenseList.jsx'
import Summary from './components/Summary.jsx'

const STORAGE_KEY = 'pocket-expenses'

const SAMPLE_EXPENSES = [
  { id: 1, title: 'Bread', amount: 1500, category: 'Food' },
  { id: 2, title: 'Bus fare', amount: 800, category: 'Transport' },
]

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return SAMPLE_EXPENSES
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : SAMPLE_EXPENSES
  } catch (error) {
    return SAMPLE_EXPENSES
  }
}

function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses())
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
    } catch (error) {
      console.warn('Could not save expenses', error)
    }
  }, [expenses])

  function handleAdd(newExpense) {
    setExpenses([...expenses, newExpense])
  }

  function handleDelete(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  function handleClearAll() {
    setExpenses([])
  }

  // Derived values: not stored in state
  const visibleExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((expense) => expense.category === filter)

  return (
    <main className="app">
      <h1>Pocket Expense Tracker</h1>

      <ExpenseForm onAdd={handleAdd} />

      <Summary expenses={visibleExpenses} />

      <div className="toolbar">
        <label className="filter">
          <span>Filter by category</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleClearAll}
          disabled={expenses.length === 0}
        >
          Clear all
        </button>
      </div>

      <ExpenseList expenses={visibleExpenses} onDelete={handleDelete} />
    </main>
  )
}

export default App

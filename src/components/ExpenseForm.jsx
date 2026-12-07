import { useState } from 'react'

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const cleanTitle = title.trim()
    const numericAmount = Number(amount)

    if (cleanTitle === '') {
      setError('Please enter what you bought.')
      return
    }
    if (!(numericAmount > 0)) {
      setError('Amount must be greater than 0.')
      return
    }

    onAdd({
      id: Date.now(),
      title: cleanTitle,
      amount: numericAmount,
      category,
    })

    setTitle('')
    setAmount('')
    setCategory('Food')
    setError('')
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="field field-grow">
          <span>What did you buy?</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Bread"
          />
        </label>

        <label className="field">
          <span>Amount (₦)</span>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default ExpenseForm

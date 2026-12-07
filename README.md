# Pocket Expense Tracker

A small React app (Vite) that tracks where your money goes. Add expenses, see the running total, filter by category, delete mistakes, and keep everything after a refresh (saved in `localStorage`).

**Live link:** https://expense-tracker-blush-nu-19.vercel.app

## Features

- Add an expense (name, amount, category) with validation and a red error message
- List of expenses with name, amount, category and a Delete button
- Total and expense count (calculated with `reduce`, not stored in state)
- Category filter (All, Food, Transport, Bills, Other) - the total follows the filter
- Data saved to `localStorage` and restored on refresh
- Responsive layout from 320px to 1440px (Flexbox form, CSS Grid list)
- Extras: "No expenses yet" message, Clear all button, highest expense

## Screenshots

| App with expenses | App filtered | Phone width (320-375px) |
| --- | --- | --- |
| ![App with expenses](screenshots/expenses.png) | ![Filtered by Food](screenshots/filtered.png) | ![Phone view](screenshots/phone.png) |

## Run it locally

```bash
git clone <your-repo-url>
cd Expense-tracker
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

To make a production build: `npm run build`.

## Project structure

```
src/
  App.jsx                    state (expenses, filter), add/delete handlers, localStorage
  index.css                  all styling
  main.jsx                   entry point
  components/
    ExpenseForm.jsx          controlled inputs + validation
    ExpenseList.jsx          maps expenses to ExpenseItem (key = id)
    ExpenseItem.jsx          one row with Delete button
    Summary.jsx              total (reduce) and count
```

## What I used

React components, props, `useState`, `useEffect`, controlled inputs, `map` with keys, `filter`, `reduce`, immutable state updates, `localStorage` with `try/catch`, Flexbox, CSS Grid and media queries.

import React, { useState, useEffect } from 'react'; // IMP: Import useEffect
import './App.css';
import Balance from './components/Balance';
import History from './components/History';
import AddTransaction from './components/AddTransaction';

function App() {
  // 1. LAZY INITIALIZATION: Check Local Storage *before* setting default state
  const [transactions, setTransactions] = useState(() => {
    // Check if we have saved data
    const saved = localStorage.getItem('transactions');
    const initialValue = JSON.parse(saved);
    // Return saved data OR a default empty array
    return initialValue || [];
  });

  // 2. USE EFFECT: Whenever 'transactions' changes, save it to Local Storage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]); // The dependency array: run this ONLY when transactions change

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  }

  return (
    <div className="container">
      <h2>Expense Tracker</h2>
      <Balance transactions={transactions} />
      <History transactions={transactions} deleteTransaction={deleteTransaction} />
      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

export default App;
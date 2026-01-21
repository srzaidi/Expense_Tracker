import React from 'react';

function History({ transactions, deleteTransaction }) {
  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map(transaction => (
          <li key={transaction.id} className={transaction.amount < 0 ? 'minus' : 'plus'}>
            {transaction.text} 
            <span>{transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount)}</span>
            <button 
                className="delete-btn" 
                onClick={() => deleteTransaction(transaction.id)}
            >x</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default History;
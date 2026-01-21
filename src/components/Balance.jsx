import React from 'react';

function Balance({ transactions }) {
  // Extract just the amounts into an array
  const amounts = transactions.map(transaction => transaction.amount);

  // Calculate Total Balance
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  // Calculate Income (Positive numbers)
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  // Calculate Expense (Negative numbers)
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <>
      <h4>Your Balance</h4>
      <h1>${total}</h1>
      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">+${income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">-${expense}</p>
        </div>
      </div>
    </>
  );
}

export default Balance;
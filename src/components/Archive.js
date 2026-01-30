import React, { useState } from 'react';
import { getMonths } from '../utils/storage';
import { ChevronLeft } from 'lucide-react';

const Archive = () => {
  const months = getMonths();
  const [selectedMonth, setSelectedMonth] = useState(null);

  const monthIds = Object.keys(months).sort().reverse();

  if (selectedMonth) {
    const data = months[selectedMonth];
    const totalSpent = data.expenses.reduce((sum, exp) => sum + (exp.status === 'actual' ? exp.actualAmount : 0), 0);
    const remainingBudget = data.budget - totalSpent;

    return (
      <div className="archive-detail">
        <button className="btn-back" onClick={() => setSelectedMonth(null)}>
          <ChevronLeft size={18} /> Back to Archive
        </button>
        <h2>{selectedMonth} Summary</h2>

        <div className="stats-grid">
          <div className="card">
            <h3>Budget</h3>
            <p className="amount">${data.budget.toLocaleString()}</p>
          </div>
          <div className="card">
            <h3>Spent</h3>
            <p className="amount">${totalSpent.toLocaleString()}</p>
          </div>
          <div className="card">
            <h3>Remaining</h3>
            <p className={`amount ${remainingBudget < 0 ? 'negative' : 'positive'}`}>
              ${remainingBudget.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="expense-list card archive-list">
          <div className="expense-list-header">
            <span>Category</span>
            <span>Planned</span>
            <span>Actual</span>
          </div>
          {data.expenses.map(exp => (
            <div key={exp.id} className={`expense-row ${exp.status}`}>
              <span>{exp.category}</span>
              <span>${exp.plannedAmount.toLocaleString()}</span>
              <span>${exp.actualAmount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="archive-container">
      <h2>Monthly Archive</h2>
      {monthIds.length === 0 ? (
        <p>No archived months yet.</p>
      ) : (
        <div className="month-grid">
          {monthIds.map(id => (
            <div key={id} className="month-card card" onClick={() => setSelectedMonth(id)}>
              <h3>{id}</h3>
              <p>Budget: ${months[id].budget.toLocaleString()}</p>
              <button className="btn-view">View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Archive;

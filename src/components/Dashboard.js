import React, { useState, useEffect } from 'react';
import { getCurrentMonthId, getMonth, saveMonth, initializeMonth } from '../utils/storage';
import { Edit2, Check, X, Plus, Trash2, DollarSign } from 'lucide-react';

const Dashboard = ({ userProfile }) => {
  const [monthId] = useState(getCurrentMonthId());
  const [monthData, setMonthData] = useState(null);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState('');

  const [newCategory, setNewCategory] = useState('');
  const [newPlanned, setNewPlanned] = useState('');

  const totalIncome = userProfile.incomeSources.reduce((sum, s) => sum + s.amount, 0);

  useEffect(() => {
    let data = getMonth(monthId);
    if (!data) {
      data = initializeMonth(monthId, totalIncome);
    }
    setMonthData(data);
    setTempBudget(data.budget.toString());
  }, [monthId, totalIncome]);

  const handleSaveBudget = () => {
    const updated = { ...monthData, budget: parseFloat(tempBudget) || 0 };
    setMonthData(updated);
    saveMonth(monthId, updated);
    setIsEditingBudget(false);
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!newCategory) return;
    const newExp = {
      id: Date.now().toString(),
      category: newCategory,
      plannedAmount: parseFloat(newPlanned) || 0,
      actualAmount: 0,
      status: 'planned'
    };
    const updated = { ...monthData, expenses: [...monthData.expenses, newExp] };
    setMonthData(updated);
    saveMonth(monthId, updated);
    setNewCategory('');
    setNewPlanned('');
  };

  const updatePlannedAmount = (id, amount) => {
    const updatedExpenses = monthData.expenses.map(exp =>
      exp.id === id ? { ...exp, plannedAmount: parseFloat(amount) || 0 } : exp
    );
    const updated = { ...monthData, expenses: updatedExpenses };
    setMonthData(updated);
    saveMonth(monthId, updated);
  };

  const setActualAmount = (id, amount) => {
    const updatedExpenses = monthData.expenses.map(exp =>
      exp.id === id ? { ...exp, actualAmount: parseFloat(amount) || 0, status: 'actual' } : exp
    );
    const updated = { ...monthData, expenses: updatedExpenses };
    setMonthData(updated);
    saveMonth(monthId, updated);
  };

  const deleteExpense = (id) => {
    const updatedExpenses = monthData.expenses.filter(exp => exp.id !== id);
    const updated = { ...monthData, expenses: updatedExpenses };
    setMonthData(updated);
    saveMonth(monthId, updated);
  };

  if (!monthData) return <div className="loading">Loading...</div>;

  const totalSpent = monthData.expenses.reduce((sum, exp) => sum + (exp.status === 'actual' ? exp.actualAmount : 0), 0);
  const remainingBudget = monthData.budget - totalSpent;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Monthly Dashboard</h1>
        <p className="month-label">{monthId}</p>
      </header>

      <div className="stats-grid">
        <section className="card budget-card">
          <div className="card-header">
            <h3>Budget</h3>
            {!isEditingBudget && (
              <button className="btn-icon" onClick={() => setIsEditingBudget(true)}>
                <Edit2 size={16} />
              </button>
            )}
          </div>
          <div className="card-content">
            {isEditingBudget ? (
              <div className="edit-budget">
                <input
                  type="number"
                  value={tempBudget}
                  onChange={(e) => setTempBudget(e.target.value)}
                />
                <button className="btn-icon" onClick={handleSaveBudget}><Check size={18} /></button>
                <button className="btn-icon" onClick={() => setIsEditingBudget(false)}><X size={18} /></button>
              </div>
            ) : (
              <p className="amount highlight">${monthData.budget.toLocaleString()}</p>
            )}
            <p className="hint">Suggested: ${totalIncome.toLocaleString()}</p>
          </div>
        </section>

        <section className="card spent-card">
          <div className="card-header">
            <h3>Total Spent</h3>
          </div>
          <div className="card-content">
            <p className="amount">${totalSpent.toLocaleString()}</p>
          </div>
        </section>

        <section className="card remaining-card">
          <div className="card-header">
            <h3>Remaining</h3>
          </div>
          <div className="card-content">
            <p className={`amount ${remainingBudget < 0 ? 'negative' : 'positive'}`}>
              ${remainingBudget.toLocaleString()}
            </p>
          </div>
        </section>
      </div>

      <section className="expenses-section card">
        <div className="card-header">
          <h3>Expenses</h3>
        </div>
        <div className="expense-form">
          <form onSubmit={addExpense}>
            <input
              type="text"
              placeholder="New Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <input
              type="number"
              placeholder="Planned Amount"
              value={newPlanned}
              onChange={(e) => setNewPlanned(e.target.value)}
            />
            <button type="submit" className="btn-add-expense">
              <Plus size={20} /> Add Category
            </button>
          </form>
        </div>

        <div className="expense-list-header">
          <span>Category</span>
          <span>Planned</span>
          <span>Actual</span>
          <span>Action</span>
        </div>
        <div className="expense-list">
          {monthData.expenses.map(exp => (
            <div key={exp.id} className={`expense-row ${exp.status}`}>
              <span className="exp-cat">{exp.category}</span>
              <span className="exp-planned">
                <input
                  type="number"
                  value={exp.plannedAmount}
                  onChange={(e) => updatePlannedAmount(exp.id, e.target.value)}
                  placeholder="0"
                />
              </span>
              <span className="exp-actual">
                <div className="actual-input-wrapper">
                  <DollarSign size={14} />
                  <input
                    type="number"
                    value={exp.actualAmount || ''}
                    onChange={(e) => setActualAmount(exp.id, e.target.value)}
                    placeholder="Enter actual"
                  />
                </div>
              </span>
              <span className="exp-actions">
                <button onClick={() => deleteExpense(exp.id)} className="btn-icon btn-delete">
                  <Trash2 size={16} />
                </button>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

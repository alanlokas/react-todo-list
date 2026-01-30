import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import { saveUserProfile } from '../utils/storage';

const Onboarding = ({ onComplete, initialProfile }) => {
  const [incomeSources, setIncomeSources] = useState(initialProfile.incomeSources || []);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState('');

  const addIncome = (e) => {
    e.preventDefault();
    if (!newName || !newAmount) return;
    const newSource = {
      id: Date.now().toString(),
      name: newName,
      amount: parseFloat(newAmount)
    };
    const updated = [...incomeSources, newSource];
    setIncomeSources(updated);
    setNewName('');
    setNewAmount('');
  };

  const deleteIncome = (id) => {
    setIncomeSources(incomeSources.filter(s => s.id !== id));
  };

  const startEdit = (source) => {
    setEditingId(source.id);
    setEditName(source.name);
    setEditAmount(source.amount.toString());
  };

  const saveEdit = () => {
    const updated = incomeSources.map(s =>
      s.id === editingId ? { ...s, name: editName, amount: parseFloat(editAmount) } : s
    );
    setIncomeSources(updated);
    setEditingId(null);
  };

  const totalIncome = incomeSources.reduce((sum, s) => sum + s.amount, 0);

  const handleFinish = () => {
    const profile = {
      incomeSources,
      onboardingComplete: true
    };
    saveUserProfile(profile);
    onComplete(profile);
  };

  return (
    <div className="onboarding-container">
      <h2>Welcome! Let's set up your monthly income</h2>
      <p>Define your regular income sources to help us suggest a budget.</p>

      <div className="income-form">
        <form onSubmit={addIncome}>
          <input
            type="text"
            placeholder="Income Name (e.g. Salary)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Monthly Amount"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
          />
          <button type="submit" className="btn-add"><Plus size={20} /> Add</button>
        </form>
      </div>

      <div className="income-list">
        {incomeSources.map(source => (
          <div key={source.id} className="income-item">
            {editingId === source.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <input
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                />
                <button onClick={saveEdit} className="btn-icon"><Check size={18} /></button>
                <button onClick={() => setEditingId(null)} className="btn-icon"><X size={18} /></button>
              </>
            ) : (
              <>
                <span className="source-name">{source.name}</span>
                <span className="source-amount">${source.amount.toLocaleString()}</span>
                <div className="item-actions">
                  <button onClick={() => startEdit(source)} className="btn-icon"><Edit2 size={18} /></button>
                  <button onClick={() => deleteIncome(source.id)} className="btn-icon btn-delete"><Trash2 size={18} /></button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="total-income">
        <h3>Total Monthly Income: ${totalIncome.toLocaleString()}</h3>
      </div>

      <button
        className="btn-finish"
        onClick={handleFinish}
        disabled={incomeSources.length === 0}
      >
        Finish Setup
      </button>
    </div>
  );
};

export default Onboarding;

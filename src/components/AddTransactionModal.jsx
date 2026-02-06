import { useState, useEffect } from 'react';

function AddTransactionModal({ onClose, onAdd, onUpdate, editingTransaction }) {
  const [activeTab, setActiveTab] = useState('income');
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: 'Salary',
    division: 'personal',
    account: 'Cash'
  });

  useEffect(() => {
    if (editingTransaction) {
      setActiveTab(editingTransaction.type);
      setFormData({
        amount: editingTransaction.amount,
        description: editingTransaction.description,
        category: editingTransaction.category,
        division: editingTransaction.division,
        account: editingTransaction.account
      });
    }
  }, [editingTransaction]);

  const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'];
  const expenseCategories = ['Rent', 'Food', 'Transport', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    const transaction = {
      ...formData,
      type: activeTab,
      amount: parseFloat(formData.amount)
    };

    if (editingTransaction) {
      onUpdate(editingTransaction.id, { ...transaction, dateTime: editingTransaction.dateTime });
    } else {
      onAdd(transaction);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'income' ? 'active income' : ''}`}
            onClick={() => setActiveTab('income')}
            disabled={!!editingTransaction}
          >
            Income
          </button>
          <button
            className={`tab ${activeTab === 'expense' ? 'active expense' : ''}`}
            onClick={() => setActiveTab('expense')}
            disabled={!!editingTransaction}
          >
            Expense
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="0.00"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter description"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {(activeTab === 'income' ? incomeCategories : expenseCategories).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Division</label>
              <select
                value={formData.division}
                onChange={(e) => setFormData({ ...formData, division: e.target.value })}
              >
                <option value="office">Office</option>
                <option value="personal">Personal</option>
              </select>
            </div>

            <div className="form-group">
              <label>Account</label>
              <select
                value={formData.account}
                onChange={(e) => setFormData({ ...formData, account: e.target.value })}
              >
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Wallet">Wallet</option>
              </select>
            </div>
          </div>

          <button type="submit" className={`submit-btn ${activeTab}`}>
            {editingTransaction ? 'Update' : 'Add'} Transaction
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTransactionModal;

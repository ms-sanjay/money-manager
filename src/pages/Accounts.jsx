import { useState } from 'react';
import GlassCard from '../components/GlassCard';

function Accounts({ accounts, transactions, onTransfer }) {
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferData, setTransferData] = useState({
    from: 'Cash',
    to: 'Bank',
    amount: ''
  });

  const getAccountTransactions = (accountName) => {
    return transactions.filter(t => t.account === accountName);
  };

  const handleTransfer = (e) => {
    e.preventDefault();
    if (!transferData.amount || transferData.from === transferData.to) return;

    const amount = parseFloat(transferData.amount);
    if (amount > accounts[transferData.from]) {
      alert('Insufficient funds');
      return;
    }

    onTransfer(transferData.from, transferData.to, amount);
    setShowTransferModal(false);
    setTransferData({ from: 'Cash', to: 'Bank', amount: '' });
  };

  return (
    <div className="page accounts-page">
      <div className="page-header">
        <h2>Account Management</h2>
        <button
          className="transfer-btn"
          onClick={() => setShowTransferModal(true)}
        >
          Transfer Funds
        </button>
      </div>

      <div className="accounts-grid">
        {Object.entries(accounts).map(([name, balance]) => {
          const accountTransactions = getAccountTransactions(name);
          const income = accountTransactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
          const expense = accountTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

          return (
            <GlassCard key={name} className="account-card">
              <div className="account-icon">
                {name === 'Cash' ? '💵' : name === 'Bank' ? '🏦' : '👛'}
              </div>
              <h3 className="account-name">{name}</h3>
              <div className="account-balance">{balance.toLocaleString()}</div>

              <div className="account-stats">
                <div className="stat">
                  <span className="stat-label">Income</span>
                  <span className="stat-value income">+{income.toLocaleString()}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Expense</span>
                  <span className="stat-value expense">-{expense.toLocaleString()}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Transactions</span>
                  <span className="stat-value">{accountTransactions.length}</span>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard className="total-balance-card">
        <h3>Total Balance</h3>
        <div className="total-balance">
          {Object.values(accounts).reduce((sum, balance) => sum + balance, 0).toLocaleString()}
        </div>
      </GlassCard>

      {showTransferModal && (
        <div className="modal-overlay" onClick={() => setShowTransferModal(false)}>
          <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Transfer Funds</h2>
              <button className="close-btn" onClick={() => setShowTransferModal(false)}>×</button>
            </div>

            <form onSubmit={handleTransfer}>
              <div className="form-group">
                <label>From Account</label>
                <select
                  value={transferData.from}
                  onChange={(e) => setTransferData({ ...transferData, from: e.target.value })}
                >
                  {Object.keys(accounts).map(acc => (
                    <option key={acc} value={acc}>
                      {acc} ({accounts[acc].toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>To Account</label>
                <select
                  value={transferData.to}
                  onChange={(e) => setTransferData({ ...transferData, to: e.target.value })}
                >
                  {Object.keys(accounts).map(acc => (
                    <option key={acc} value={acc}>
                      {acc} (${accounts[acc].toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Amount</label>
                <input
                  type="number"
                  value={transferData.amount}
                  onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                  placeholder="0.00"
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Transfer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Accounts;

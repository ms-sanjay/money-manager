import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Accounts from './pages/Accounts';
import AddTransactionModal from './components/AddTransactionModal';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [transactions, setTransactions] = useState([
    {
      id: '1',
      type: 'income',
      amount: 5000,
      category: 'Salary',
      division: 'personal',
      description: 'Monthly salary',
      dateTime: new Date().toISOString(),
      account: 'Bank'
    },
    {
      id: '2',
      type: 'expense',
      amount: 1200,
      category: 'Rent',
      division: 'personal',
      description: 'Monthly rent payment',
      dateTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      account: 'Bank'
    },
    {
      id: '3',
      type: 'expense',
      amount: 450,
      category: 'Food',
      division: 'personal',
      description: 'Grocery shopping',
      dateTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      account: 'Cash'
    },
    {
      id: '4',
      type: 'income',
      amount: 800,
      category: 'Freelance',
      division: 'office',
      description: 'Web development project',
      dateTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      account: 'Wallet'
    }
  ]);

  const [accounts, setAccounts] = useState({
    Cash: 2000,
    Bank: 15000,
    Wallet: 1500
  });

  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      dateTime: new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);

    const accountChange = transaction.type === 'income'
      ? transaction.amount
      : -transaction.amount;
    setAccounts({
      ...accounts,
      [transaction.account]: accounts[transaction.account] + accountChange
    });
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(transactions.map(t =>
      t.id === id ? { ...updatedTransaction, id } : t
    ));
  };

  const deleteTransaction = (id) => {
    const transaction = transactions.find(t => t.id === id);
    const accountChange = transaction.type === 'income'
      ? -transaction.amount
      : transaction.amount;
    setAccounts({
      ...accounts,
      [transaction.account]: accounts[transaction.account] + accountChange
    });
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const transferFunds = (from, to, amount) => {
    setAccounts({
      ...accounts,
      [from]: accounts[from] - amount,
      [to]: accounts[to] + amount
    });
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <Home
            transactions={transactions}
            onEdit={(transaction) => {
              setEditingTransaction(transaction);
              setShowModal(true);
            }}
            onDelete={deleteTransaction}
          />
        );
      case 'categories':
        return <Categories transactions={transactions} />;
      case 'accounts':
        return (
          <Accounts
            accounts={accounts}
            transactions={transactions}
            onTransfer={transferFunds}
          />
        );
      default:
        return <Home transactions={transactions} />;
    }
  };

  return (
    <div className="app">
      <nav className="glass-nav">
        <div className="nav-container">
          <h1 className="app-title">Money Manager</h1>
          <div className="nav-links">
            <button
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
            <button
              className={currentPage === 'categories' ? 'active' : ''}
              onClick={() => setCurrentPage('categories')}
            >
              Categories
            </button>
            <button
              className={currentPage === 'accounts' ? 'active' : ''}
              onClick={() => setCurrentPage('accounts')}
            >
              Accounts
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {renderPage()}
      </main>

      <button
        className="floating-add-btn"
        onClick={() => {
          setEditingTransaction(null);
          setShowModal(true);
        }}
      >
        +
      </button>

      {showModal && (
        <AddTransactionModal
          onClose={() => {
            setShowModal(false);
            setEditingTransaction(null);
          }}
          onAdd={addTransaction}
          onUpdate={updateTransaction}
          editingTransaction={editingTransaction}
        />
      )}
    </div>
  );
}

export default App;

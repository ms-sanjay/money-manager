import { useState } from 'react';
import SummaryCard from '../components/SummaryCard';
import TransactionItem from '../components/TransactionItem';
import Filters from '../components/Filters';

function Home({ transactions, onEdit, onDelete }) {
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    division: 'all',
    startDate: '',
    endDate: ''
  });

  const calculateSummary = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  };

  const filterTransactions = () => {
    return transactions.filter(transaction => {
      if (filters.type !== 'all' && transaction.type !== filters.type) return false;
      if (filters.category !== 'all' && transaction.category.toLowerCase() !== filters.category) return false;
      if (filters.division !== 'all' && transaction.division !== filters.division) return false;

      if (filters.startDate) {
        const transactionDate = new Date(transaction.dateTime);
        const startDate = new Date(filters.startDate);
        if (transactionDate < startDate) return false;
      }

      if (filters.endDate) {
        const transactionDate = new Date(transaction.dateTime);
        const endDate = new Date(filters.endDate);
        endDate.setHours(23, 59, 59);
        if (transactionDate > endDate) return false;
      }

      return true;
    });
  };

  const summary = calculateSummary();
  const filteredTransactions = filterTransactions();

  return (
    <div className="page home-page">
      <div className="summary-grid">
        <SummaryCard title="Total Income" amount={summary.income} type="income" />
        <SummaryCard title="Total Expense" amount={summary.expense} type="expense" />
        <SummaryCard title="Balance" amount={summary.balance} type="balance" />
      </div>

      <Filters filters={filters} onFilterChange={setFilters} />

      <div className="section-header">
        <h2>Transaction History</h2>
        <span className="transaction-count">{filteredTransactions.length} transactions</span>
      </div>

      <div className="transactions-list">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state glass-card">
            <p>No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;

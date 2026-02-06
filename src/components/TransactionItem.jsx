function TransactionItem({ transaction, onEdit, onDelete }) {
  const isEditable = () => {
    const transactionTime = new Date(transaction.dateTime).getTime();
    const currentTime = Date.now();
    const hoursPassed = (currentTime - transactionTime) / (1000 * 60 * 60);
    return hoursPassed <= 12;
  };

  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const editable = isEditable();

  return (
    <div className="transaction-item glass-card">
      <div className="transaction-info">
        <div className="transaction-header">
          <span className="transaction-date">{formatDateTime(transaction.dateTime)}</span>
          <span className={`transaction-type ${transaction.type}`}>
            {transaction.type}
          </span>
        </div>
        <div className="transaction-description">{transaction.description}</div>
        <div className="transaction-meta">
          <span className="meta-item">{transaction.category}</span>
          <span className="meta-divider">•</span>
          <span className="meta-item">{transaction.division}</span>
          <span className="meta-divider">•</span>
          <span className="meta-item">{transaction.account}</span>
        </div>
      </div>
      <div className="transaction-actions">
        <div className={`transaction-amount ${transaction.type}`}>
          {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString()}
        </div>
        <div className="action-buttons">
          <button
            className={`edit-btn ${!editable ? 'disabled' : ''}`}
            onClick={() => editable && onEdit(transaction)}
            disabled={!editable}
            title={editable ? 'Edit transaction' : 'Editing allowed only within 12 hours'}
          >
            Edit
          </button>
          <button className="delete-btn" onClick={() => onDelete(transaction.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionItem;

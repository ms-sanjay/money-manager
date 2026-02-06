import GlassCard from '../components/GlassCard';

function Categories({ transactions }) {
  const getCategoryData = () => {
    const categories = {};
    const total = transactions.reduce((sum, t) => sum + t.amount, 0);

    transactions.forEach(transaction => {
      if (!categories[transaction.category]) {
        categories[transaction.category] = {
          amount: 0,
          type: transaction.type,
          count: 0
        };
      }
      categories[transaction.category].amount += transaction.amount;
      categories[transaction.category].count += 1;
    });

    return Object.entries(categories).map(([name, data]) => ({
      name,
      ...data,
      percentage: total > 0 ? (data.amount / total) * 100 : 0
    })).sort((a, b) => b.amount - a.amount);
  };

  const categoryData = getCategoryData();
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="page categories-page">
      <div className="page-header">
        <h2>Category Summary</h2>
        <div className="summary-badges">
          <span className="badge income">Income: {totalIncome.toLocaleString()}</span>
          <span className="badge expense">Expense: {totalExpense.toLocaleString()}</span>
        </div>
      </div>

      <div className="categories-grid">
        {categoryData.map(category => (
          <GlassCard key={category.name} className="category-card">
            <div className="category-header">
              <h3>{category.name}</h3>
              <span className={`category-type ${category.type}`}>
                {category.type}
              </span>
            </div>

            <div className={`category-amount ${category.type}`}>
              {category.amount.toLocaleString()}
            </div>
          </GlassCard>
        ))}
      </div>

      {categoryData.length === 0 && (
        <GlassCard className="empty-state">
          <p>No categories to display</p>
        </GlassCard>
      )}
    </div>
  );
}

export default Categories;

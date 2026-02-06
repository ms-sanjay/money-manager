import GlassCard from './GlassCard';

function Filters({ filters, onFilterChange }) {
  const categories = ['All', 'Salary', 'Freelance', 'Rent', 'Food', 'Transport', 'Entertainment', 'Utilities'];
  const divisions = ['All', 'Office', 'Personal'];

  return (
    <GlassCard className="filters-container">
      <div className="filter-group">
        <label>Type</label>
        <div className="filter-buttons">
          <button
            className={filters.type === 'all' ? 'active' : ''}
            onClick={() => onFilterChange({ ...filters, type: 'all' })}
          >
            All
          </button>
          <button
            className={filters.type === 'income' ? 'active income' : ''}
            onClick={() => onFilterChange({ ...filters, type: 'income' })}
          >
            Income
          </button>
          <button
            className={filters.type === 'expense' ? 'active expense' : ''}
            onClick={() => onFilterChange({ ...filters, type: 'expense' })}
          >
            Expense
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select
          value={filters.category}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
        >
          {categories.map(cat => (
            <option key={cat} value={cat.toLowerCase()}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Division</label>
        <select
          value={filters.division}
          onChange={(e) => onFilterChange({ ...filters, division: e.target.value })}
        >
          {divisions.map(div => (
            <option key={div} value={div.toLowerCase()}>{div}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Date Range</label>
        <div className="date-inputs">
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => onFilterChange({ ...filters, startDate: e.target.value })}
          />
          <span>to</span>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => onFilterChange({ ...filters, endDate: e.target.value })}
          />
        </div>
      </div>
    </GlassCard>
  );
}

export default Filters;

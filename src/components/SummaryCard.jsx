import GlassCard from './GlassCard';

function SummaryCard({ title, amount, type }) {
  const getColor = () => {
    if (type === 'income') return 'var(--income)';
    if (type === 'expense') return 'var(--expense)';
    return 'var(--dark-grey)';
  };

  return (
    <GlassCard className="summary-card">
      <div className="summary-label">{title}</div>
      <div className="summary-amount" style={{ color: getColor() }}>
        {amount.toLocaleString()}
      </div>
    </GlassCard>
  );
}

export default SummaryCard;

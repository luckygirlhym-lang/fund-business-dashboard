export default function KpiCard({ label, value, delta }) {
  const isPositive = delta.startsWith('+');
  return (
    <div className="card kpi-card">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      <p className={`kpi-delta ${isPositive ? 'up' : 'down'}`}>{delta}</p>
    </div>
  );
}

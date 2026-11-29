export default function StatCard({
  title,
  value,
  icon,
  subtitle,
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-title">{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <h2>{Number(value || 0).toLocaleString("en-IN")}</h2>

      <p>{subtitle}</p>
    </div>
  );
}
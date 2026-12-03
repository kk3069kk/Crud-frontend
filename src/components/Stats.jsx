const ITEMS = [
  { key: 'total', label: 'Total' },
  { key: 'todo', label: 'To do' },
  { key: 'in-progress', label: 'In progress' },
  { key: 'done', label: 'Done' },
];

export default function Stats({ stats }) {
  return (
    <div className="stats">
      {ITEMS.map(({ key, label }) => (
        <div key={key} className={`stat stat-${key}`}>
          <div className="stat-value">{stats ? stats[key] : '–'}</div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}

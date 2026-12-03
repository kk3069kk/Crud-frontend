export default function Filters({ filters, onChange, onReset }) {
  function update(e) {
    onChange({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <div className="filters">
      <input
        name="search"
        placeholder="Search tasks…"
        value={filters.search}
        onChange={update}
        className="grow"
      />
      <select name="status" value={filters.status} onChange={update}>
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <select name="priority" value={filters.priority} onChange={update}>
        <option value="">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select name="sort" value={filters.sort} onChange={update}>
        <option value="-createdAt">Newest</option>
        <option value="createdAt">Oldest</option>
        <option value="dueDate">Due date ↑</option>
        <option value="-dueDate">Due date ↓</option>
        <option value="title">Title A–Z</option>
      </select>
      <button className="btn" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

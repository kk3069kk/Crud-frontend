const STATUS_LABELS = { todo: 'To do', 'in-progress': 'In progress', done: 'Done' };

function formatDate(value) {
  if (!value) return null;
  return new Date(value).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function isOverdue(task) {
  if (!task.dueDate || task.status === 'done') return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate.slice(0, 10) < today;
}

export default function TaskList({ tasks, loading, editingId, onEdit, onDelete, onStatusChange }) {
  if (loading && tasks.length === 0) return <p className="muted">Loading…</p>;
  if (tasks.length === 0) return <p className="muted">No tasks found. Add one on the left.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li
          key={task._id}
          className={`task ${task.status === 'done' ? 'is-done' : ''} ${
            editingId === task._id ? 'is-editing' : ''
          }`}
        >
          <div className="task-main">
            <div className="task-title">
              <span className={`dot ${task.priority}`} title={`${task.priority} priority`} />
              {task.title}
            </div>
            {task.description && <p className="task-desc">{task.description}</p>}
            <div className="task-meta">
              <span className={`badge ${task.priority}`}>{task.priority}</span>
              {task.dueDate && (
                <span className={isOverdue(task) ? 'overdue' : ''}>
                  Due {formatDate(task.dueDate)}
                  {isOverdue(task) && ' · overdue'}
                </span>
              )}
            </div>
          </div>

          <div className="task-actions">
            <select
              value={task.status}
              onChange={(e) => onStatusChange(task, e.target.value)}
              aria-label="Change status"
            >
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <button className="btn small" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="btn small danger" onClick={() => onDelete(task)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

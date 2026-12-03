import { useState } from 'react';

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

function toForm(task) {
  if (!task) return EMPTY;
  return {
    title: task.title,
    description: task.description || '',
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
  };
}

export default function TaskForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => toForm(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isEdit = Boolean(initial);

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave({ ...form, title: form.title.trim() });
      if (!isEdit) setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>{isEdit ? 'Edit task' : 'New task'}</h2>

      <label>
        Title
        <input name="title" value={form.title} onChange={update} maxLength={120} autoFocus />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={update}
          rows={4}
          maxLength={1000}
        />
      </label>

      <div className="row">
        <label>
          Status
          <select name="status" value={form.status} onChange={update}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" value={form.priority} onChange={update}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <label>
        Due date
        <input type="date" name="dueDate" value={form.dueDate} onChange={update} />
      </label>

      {error && <div className="alert">{error}</div>}

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? 'Saving…' : isEdit ? 'Update' : 'Add task'}
        </button>
        {isEdit && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

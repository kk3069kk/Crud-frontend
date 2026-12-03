import { useCallback, useEffect, useState } from 'react';
import * as api from './api/tasks.js';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import Filters from './components/Filters.jsx';
import Stats from './components/Stats.jsx';

const DEFAULT_FILTERS = { search: '', status: '', priority: '', sort: '-createdAt' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [list, s] = await Promise.all([api.fetchTasks(filters), api.fetchStats()]);
      setTasks(list);
      setStats(s);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Debounce so typing in the search box doesn't fire a request per keystroke.
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function handleSave(data) {
    if (editing) {
      await api.updateTask(editing._id, data);
      setEditing(null);
    } else {
      await api.createTask(data);
    }
    await load();
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.deleteTask(task._id);
      if (editing?._id === task._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(task, status) {
    try {
      await api.updateTask(task._id, { status });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Task Manager</h1>
        <p className="subtitle">React · Express · MongoDB</p>
      </header>

      <Stats stats={stats} />

      <div className="layout">
        <aside className="card">
          <TaskForm
            key={editing?._id || 'new'}
            initial={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </aside>

        <main className="card">
          <Filters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_FILTERS)}
          />
          {error && <div className="alert">{error}</div>}
          <TaskList
            tasks={tasks}
            loading={loading}
            editingId={editing?._id}
            onEdit={setEditing}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </main>
      </div>
    </div>
  );
}

// Empty VITE_API_URL => same origin ("/api/..."), which the Vite dev proxy forwards.
const BASE_URL = `${import.meta.env.VITE_API_URL || ''}/api/tasks`;

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

export function fetchTasks(params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== '' && v != null)
  ).toString();
  return request(query ? `${BASE_URL}?${query}` : BASE_URL);
}

export function fetchStats() {
  return request(`${BASE_URL}/stats`);
}

export function createTask(task) {
  return request(BASE_URL, { method: 'POST', body: JSON.stringify(task) });
}

export function updateTask(id, task) {
  return request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(task) });
}

export function deleteTask(id) {
  return request(`${BASE_URL}/${id}`, { method: 'DELETE' });
}

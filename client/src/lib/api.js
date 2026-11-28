const DEFAULT_API = 'http://127.0.0.1:4000/api';
export const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API).replace(/\/$/, '');

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: options.signal || controller.signal,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) },
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) throw new Error(body?.error || `API request failed (${response.status})`);
    return body;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The API request timed out. Check that the backend is running.');
    if (error instanceof TypeError) throw new Error(`Cannot reach the API at ${API_BASE}. Start the backend and check the frontend API URL.`);
    throw error;
  } finally { clearTimeout(timeout); }
}
export const api = {
  health: () => request('/health'),
  diagnostics: () => request('/diagnostics'),
  createAppointment: (payload) => request('/appointments', { method: 'POST', body: JSON.stringify(payload) }),
  createLead: (payload) => request('/leads', { method: 'POST', body: JSON.stringify(payload) }),
  listAppointments: () => request('/appointments'),
  updateAppointment: (id, payload) => request(`/appointments/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  listLeads: () => request('/leads'),
  updateLead: (id, payload) => request(`/leads/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) }),
};

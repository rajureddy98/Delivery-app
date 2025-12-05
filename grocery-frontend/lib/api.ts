export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '';

export async function fetchJSON(path: string, opts: RequestInit = {}) {
  // support local mock path prefix
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}

const URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const categories = { Rights: "Women's Rights", Scheme: 'Government Schemes', Helpline: 'Helplines', Organization: 'Support Organizations' };

export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(URL + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (res.status === 401 && token) {
    localStorage.removeItem('token');
    window.location.assign('/admin/login');
  }
  if (!res.ok) throw new Error(data.message);
  return data;
}

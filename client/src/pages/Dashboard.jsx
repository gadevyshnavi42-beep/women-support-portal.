import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api, categories } from '../api.js';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const load = () => api('/resources').then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete this resource?')) return;
    try { await api(`/resources/${id}`, 'DELETE'); load(); } catch (e) { setError(e.message); }
  }

  return (
    <>
      <h1>Admin dashboard</h1>
      <Link to="/admin/add" className="button">Add resource</Link>
      {error && <p className="error">{error}</p>}
      <div className="scroll">
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map((i) => (
              <tr key={i._id}>
                <td>{i.title}</td><td>{categories[i.category]}</td>
                <td><Link to={`/admin/edit/${i._id}`}>Edit</Link> <button onClick={() => remove(i._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

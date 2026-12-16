import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, categories } from '../api.js';

const empty = { title: '', category: 'Rights', description: '', contactNumber: '', websiteLink: '' };

export default function ResourceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => { if (id) api(`/resources/${id}`).then(setForm).catch((e) => setError(e.message)); }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required.');
    if (form.description.trim().length < 20) return setError('Description needs at least 20 characters.');
    if (form.websiteLink && !/^https?:\/\/\S+\.\S+$/.test(form.websiteLink)) return setError('Website link must start with http:// or https://');
    try {
      await api(id ? `/resources/${id}` : '/resources', id ? 'PUT' : 'POST', form);
      navigate('/admin');
    } catch (err) { setError(err.message); }
  }

  return (
    <form onSubmit={submit}>
      <h1>{id ? 'Edit resource' : 'Add resource'}</h1>
      <label>Title<input name="title" value={form.title} onChange={change} /></label>
      <label>Category
        <select name="category" value={form.category} onChange={change}>
          {Object.entries(categories).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label>Description<textarea name="description" rows="5" value={form.description} onChange={change} /></label>
      <label>Contact number (optional)<input name="contactNumber" placeholder="Add for helplines and organizations" value={form.contactNumber} onChange={change} /></label>
      <label>Website link (optional)<input name="websiteLink" value={form.websiteLink} onChange={change} /></label>
      {error && <p className="error">{error}</p>}
      <button>Save resource</button>
    </form>
  );
}

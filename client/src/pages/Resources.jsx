import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, categories } from '../api.js';
import ResourceCard from '../components/ResourceCard.jsx';

export default function Resources() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const [search, setSearch] = useState('');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true; // ignore replies to older searches
    api(`/resources?${new URLSearchParams({ search, category })}`)
      .then((d) => { if (current) { setItems(d); setError(''); } })
      .catch((e) => current && setError(e.message));
    return () => { current = false; };
  }, [search, category]);

  return (
    <>
      <h1>Resources</h1>
      <div className="filters">
        <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setParams(e.target.value ? { category: e.target.value } : {})}>
          <option value="">All categories</option>
          {Object.entries(categories).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {!items && !error && <p>Loading…</p>}
      {items?.length === 0 && <p>No resources match. Try another title or category.</p>}
      <div className="grid">{items?.map((i) => <ResourceCard key={i._id} item={i} />)}</div>
    </>
  );
}

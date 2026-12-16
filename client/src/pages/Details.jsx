import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, categories } from '../api.js';

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api(`/resources/${id}`).then(setItem).catch((e) => setError(e.message)); }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading…</p>;
  return (
    <>
      <Link to="/resources">Back to resources</Link>
      <h1>{item.title}</h1>
      <small>{categories[item.category]}</small>
      <p>{item.description}</p>
      {item.contactNumber && <p>Contact: <a href={`tel:${item.contactNumber}`}>{item.contactNumber}</a></p>}
      {item.websiteLink && <p><a href={item.websiteLink} target="_blank" rel="noreferrer">Visit website</a></p>}
      <small>Added on {new Date(item.dateAdded).toLocaleDateString('en-IN')}</small>
    </>
  );
}

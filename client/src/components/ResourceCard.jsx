import { Link } from 'react-router-dom';
import { categories } from '../api.js';

export default function ResourceCard({ item }) {
  return (
    <Link to={`/resources/${item._id}`} className="card">
      <h3>{item.title}</h3>
      <small>{categories[item.category]}</small>
      {item.contactNumber && <p>Call {item.contactNumber}</p>}
    </Link>
  );
}

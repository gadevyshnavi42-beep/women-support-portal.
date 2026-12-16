import { Link } from 'react-router-dom';
import { categories } from '../api.js';

export default function Home() {
  return (
    <>
      <h1>Know your rights. Find help.</h1>
      <p>Information on women's rights, government schemes, helplines and support organizations in India.</p>
      <div className="urgent">
        In danger? Call <a href="tel:112">112</a>. For women's support, call <a href="tel:181">181</a>.
      </div>
      <div className="grid">
        {Object.entries(categories).map(([key, label]) => (
          <Link key={key} to={`/resources?category=${key}`} className="card">{label}</Link>
        ))}
      </div>
    </>
  );
}

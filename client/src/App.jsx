import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import Protected from './components/Protected.jsx';
import Home from './pages/Home.jsx';
import Resources from './pages/Resources.jsx';
import Details from './pages/Details.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResourceForm from './pages/ResourceForm.jsx';


export default function App() {
  const navigate = useNavigate();
  useLocation(); // re-render the navbar when the page changes
  const loggedIn = !!localStorage.getItem('token');
  const logout = () => { localStorage.removeItem('token'); navigate('/'); };

  return (
    <>
      <nav>
        <Link to="/" className="brand">Women Support Portal</Link>
        <Link to="/resources">Resources</Link>
        {loggedIn ? (
          <><Link to="/admin">Dashboard</Link><button onClick={logout}>Logout</button></>
        ) : <Link to="/admin/login">Admin login</Link>}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<Details />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<Protected><Dashboard /></Protected>} />
          <Route path="/admin/add" element={<Protected><ResourceForm /></Protected>} />
          <Route path="/admin/edit/:id" element={<Protected><ResourceForm key="edit" /></Protected>} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}

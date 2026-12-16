import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email) || !password) return setError('Enter a valid email and your password.');
    try {
      const { token } = await api('/auth/login', 'POST', { email, password });
      localStorage.setItem('token', token);
      navigate('/admin');
    } catch (err) { setError(err.message); }
  }

  return (
    <form onSubmit={submit}>
      <h1>Admin login</h1>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      {error && <p className="error">{error}</p>}
      <button>Log in</button>
    </form>
  );
}

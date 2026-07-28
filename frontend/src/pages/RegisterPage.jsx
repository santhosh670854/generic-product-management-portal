import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { register as registerUser, login as authLogin } from '../services/auth';
import '../styles/login.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const auth = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await registerUser(form);
      const loginResult = await authLogin({ email: form.email, password: form.password });
      const token = loginResult?.data?.token || loginResult?.token;
      const profile = loginResult?.data?.user || loginResult?.user;

      if (token) {
        auth.login(token, profile);
        navigate('/profile');
      } else {
        navigate('/login?registered=1');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{ textAlign: 'center' }}>
          <div className="admin-badge">✍️</div>
          <h2 className="title" style={{ marginTop: 12 }}>Create your account</h2>
          <div className="subtitle">Join the Handmade Craft Portal in just a minute</div>
        </div>

        <form className="input-row" onSubmit={handleSubmit}>
          <label className="input">
            <span>👤</span>
            <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="input">
            <span>✉️</span>
            <input type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="input">
            <span>🔒</span>
            <input type="password" placeholder="Create a password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {error && <div className="small-muted" style={{ color: '#df4444' }}>{error}</div>}
          <button className="cta" type="submit">{loading ? 'Creating account…' : 'Create account'}</button>
          <div className="helper" style={{ textAlign: 'center' }}>
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('/login')} style={{ color: '#c26f97', fontWeight: 600, background: 'transparent', border: 'none', cursor: 'pointer' }}>
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

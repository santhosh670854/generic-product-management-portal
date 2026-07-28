import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login as authLogin } from '../services/auth';
import '../styles/login.css';

function IconPerson() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 20c0-3.313 2.687-6 6-6h4c3.313 0 6 2.687 6 6" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12.9.36 1.78.72 2.59a2 2 0 0 1-.45 2.11L9.91 9.91a16 16 0 0 0 6 6l1.49-1.49a2 2 0 0 1 2.11-.45c.81.36 1.69.6 2.59.72A2 2 0 0 1 22 16.92z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconLock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="11" width="18" height="11" rx="2" stroke="#111827" strokeWidth="1.2" />
      <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WelcomeLogin({ open = false, pageMode = false, onClose, onGuestEnter, infoMessage }) {
  const [mode, setMode] = useState('user');
  const [userForm, setUserForm] = useState({ email: '', password: '' });
  const [adminForm, setAdminForm] = useState({ username: '', password: '', remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const auth = useAuth();

  if (!pageMode && !open) return null;

  const handleGuestEntry = () => {
    onGuestEnter?.();
  };

  const handleUserLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await authLogin({ email: userForm.email, password: userForm.password });
      const token = res.data?.token || res.data?.data?.token || res.token;
      const profile = res.data?.user || res.data?.data?.user || res.user;

      if (token) {
        auth.login(token, profile);
        setLoading(false);
        onClose?.();
        navigate('/');
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || err.message || 'Login failed');
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await authLogin({ email: adminForm.username, password: adminForm.password }, undefined, true);
      const token = res.data?.token || res.data?.data?.token || res.token;
      const profile = res.data?.user || res.data?.data?.user || res.user;

      if (token) {
        auth.login(token, profile);
        setLoading(false);
        onClose?.();
        navigate('/admin');
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || err.message || 'Login failed');
    }
  };

  const loginCard = (
    <div className="login-card" onClick={(e) => e.stopPropagation()}>
        {!pageMode && (
          <button type="button" className="login-modal-close" onClick={onClose} aria-label="Close login overlay">
            ×
          </button>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ height: 6 }} />
          <div className="segmented" role="tablist" aria-label="Access toggle">
            <button className={mode === 'user' ? 'active' : ''} onClick={() => setMode('user')}>
              User Access
            </button>
            <button className={mode === 'admin' ? 'active' : ''} onClick={() => setMode('admin')}>
              Admin Portal
            </button>
          </div>
          <h2 className="title">Welcome to Craft Portal</h2>
          <div className="subtitle">Step into a world of curated handiwork</div>
        </div>

        <div className="fade-container">
          <div className={`fade-panel ${mode === 'user' ? 'visible' : 'hidden'}`}>
            <form className="input-row" onSubmit={handleUserLogin}>
              <label className="input">
                <IconPerson />
                <input placeholder="Enter your email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
              </label>
              <label className="input">
                <IconLock />
                <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
                <button type="button" onClick={() => setShowPassword((s) => !s)} style={{ border: 0, background: 'transparent' }} aria-label="Toggle password visibility">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="12" r="3" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </label>
              {infoMessage && <div className="helper" style={{ color: '#157a4d', textAlign: 'center' }}>{infoMessage}</div>}
              {error && <div className="small-muted" style={{ color: '#df4444' }}>{error}</div>}
              <button type="submit" className="cta">
                {loading ? 'Signing in…' : 'Sign in to your account'}
              </button>
              <div className="helper" style={{ textAlign: 'center' }}>
                New here?{' '}
                <button type="button" onClick={() => navigate('/register')} style={{ color: '#c26f97', fontWeight: 600, background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  Create an account
                </button>
              </div>
            </form>
          </div>

          <div className={`fade-panel ${mode === 'admin' ? 'visible' : 'hidden'}`}>
            <div style={{ textAlign: 'center' }}>
              <div className="admin-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15v-3" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="3" y="11" width="18" height="9" rx="2" stroke="#111827" strokeWidth="1.2" />
                  <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="title" style={{ marginTop: 12 }}>
                Admin Portal Secure Access
              </h2>
              <div className="subtitle">Authorized personnel only</div>
            </div>
            <form className="input-row" style={{ marginTop: 8 }} onSubmit={handleAdminSubmit}>
              <label className="input">
                <IconPerson />
                <input placeholder="Enter your credentials" value={adminForm.username} onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })} />
              </label>
              <label className="input">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={adminForm.password} onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })} />
                <button type="button" onClick={() => setShowPassword((s) => !s)} style={{ border: 0, background: 'transparent' }} aria-label="Toggle password visibility">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="12" r="3" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </label>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--muted-gray)' }}>
                  <input type="checkbox" checked={adminForm.remember} onChange={(e) => setAdminForm({ ...adminForm, remember: e.target.checked })} />Remember device
                </label>
                <a style={{ color: 'var(--muted-gray)', fontSize: 13 }}>Forgot Password?</a>
              </div>
              {error && <div className="small-muted" style={{ color: '#df4444' }}>{error}</div>}
              <button className="cta" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 1l3 5h-6l3-5z" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
                <strong>{loading ? 'Signing in…' : 'Secure Login'}</strong>
              </button>
              <div className="small-muted" style={{ textAlign: 'center', marginTop: 10 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" style={{ verticalAlign: 'middle', marginRight: 6 }}>
                  <path d="M12 1L3 5v6c0 5 4 9 9 9s9-4 9-9V5l-9-4z" fill="#9ca3af" />
                </svg>
                256-bit Encrypted Connection
              </div>
            </form>
          </div>
        </div>

        <div className="guest" style={{ cursor: 'pointer' }} onClick={handleGuestEntry}>
          Browse Store as Guest →
        </div>
        <div className="small-muted" style={{ marginTop: 18 }}>© 2024 Handmade Craft Portal. All rights reserved.</div>
      </div>
    );

  if (pageMode) {
    return <div className="login-page-card-wrapper">{loginCard}</div>;
  }

  return (
    <div className="login-modal-backdrop" onClick={onClose}>
      {loginCard}
    </div>
  );
}


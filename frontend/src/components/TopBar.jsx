import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Icon({ children }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm text-sm">
      {children}
    </span>
  );
}

export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { token, user, logout } = useAuth() || {};
  const [showProfile, setShowProfile] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get('search') || '');
  }, [location.search]);

  const onProfile = () => {
    if (!token) {
      navigate('/welcome');
      return;
    }
    setShowProfile((s) => !s);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    const targetPath = location.pathname === '/shop' || location.pathname === '/' || location.pathname === '/welcome' ? '/shop' : location.pathname;
    const searchParams = new URLSearchParams(location.search);
    if (trimmed) {
      searchParams.set('search', trimmed);
    } else {
      searchParams.delete('search');
    }
    navigate(`${targetPath}?${searchParams.toString()}`);
  };

  const clearSearch = () => {
    setQuery('');
    const searchParams = new URLSearchParams(location.search);
    searchParams.delete('search');
    navigate(`${location.pathname}?${searchParams.toString()}`);
  };

  return (
    <header className="w-full px-4 py-4 lg:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <button className="lg:hidden h-11 w-11 rounded-full bg-white text-slate-700 shadow-sm">☰</button>
          <div className="font-serif text-2xl tracking-[0.03em] text-slate-900">Handmade Craft</div>
        </div>

        <form onSubmit={submitSearch} className="flex w-full max-w-3xl flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for unique crafts, jewelry, decor..."
            className="w-full border-0 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
          />
          {query && (
            <button type="button" onClick={clearSearch} className="text-slate-400 hover:text-slate-600">
              ✕
            </button>
          )}
          <button type="submit" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm">
            🔍
          </button>
        </form>

        <div className="flex items-center gap-3">
          <button onClick={onProfile} className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">
            {token ? (
              <img
                src={user?.avatar || '/assets/profile-avatar.png'}
                alt={user?.name || 'Profile'}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-lg">👤</span>
            )}
          </button>
          <div className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">🇮🇳</div>
          <button aria-label="saved"><Icon>♡</Icon></button>
          <button aria-label="cart" className="relative">
            <Icon>🛒</Icon>
            <span className="absolute -top-2 -right-2 rounded-full bg-orange-400 px-1.5 text-[10px] text-white">2</span>
          </button>
        </div>
      </div>

      {showProfile && token && (
        <div className="relative mt-3">
          <div className="absolute right-0 z-40 w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-900">{user?.name || 'Guest User'}</p>
                <p className="text-xs text-slate-500">{user?.email || 'No email available'}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Signed in</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">Member since</p>
                <p>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">Orders</p>
                <p>5 completed</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  logout();
                  setShowProfile(false);
                  navigate('/');
                }}
                className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Logout
              </button>
              <button onClick={() => { setShowProfile(false); navigate('/contact'); }} className="flex-1 rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white">
                Support
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

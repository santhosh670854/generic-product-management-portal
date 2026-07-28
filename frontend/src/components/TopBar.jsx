import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCategories } from '../hooks/useCategories';

function Icon({ children }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm text-sm">
      {children}
    </span>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6h15l-1.5 9h-13z" />
      <path d="M6 6l-2-4" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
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

  const profileInitial = token && user?.name ? user.name.trim().charAt(0).toUpperCase() : '👤';
  const { categories, loading: categoriesLoading } = useCategories();
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const selectedCategoryLabel = selectedCategory === 'all'
    ? 'All Categories'
    : categories.find((c) => (c.slug || c.id || c.name) === selectedCategory)?.name || selectedCategory;

  const onProfile = () => {
    if (!token) {
      navigate('/login');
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

  const handleCategorySelect = (slug) => {
    const params = new URLSearchParams(location.search);
    if (slug === 'all') {
      params.delete('category');
    } else {
      params.set('category', slug);
    }

    const targetPath = ['/', '/shop', '/home'].includes(location.pathname) ? '/shop' : location.pathname;
    navigate(`${targetPath}?${params.toString()}`);
    setSelectedCategory(slug);
    setShowCategoryMenu(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get('search') || '');
    setSelectedCategory(params.get('category') || 'all');
  }, [location.search]);

  function CartCountBadge() {
    const [count, setCount] = useState(0);
    useEffect(() => {
      try {
        const cart = JSON.parse(window.localStorage.getItem('cart') || '[]');
        const qty = cart.reduce((s, i) => s + (i.qty || 0), 0);
        setCount(qty);
      } catch {
        setCount(0);
      }
    }, [location]);
    if (!count) return null;
    return <span className="absolute -top-2 -right-2 rounded-full bg-orange-400 px-1.5 text-[10px] text-white">{count}</span>;
  }

  return (
    <header className="w-full px-4 py-4 lg:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <button className="lg:hidden h-11 w-11 rounded-full bg-white text-slate-700 shadow-sm">☰</button>
          <div className="flex items-center gap-3">
            <img src="/assets/logo.jpg" alt="Dharu's World logo" className="topbar-logo hidden sm:block" />
            <div className="font-serif text-3xl tracking-[0.04em] text-slate-900 font-semibold uppercase tracking-wide text-amber-950">Dharu'S World</div>
          </div>
        </div>

        {['/', '/shop', '/home'].includes(location.pathname) && (
          <div className="flex w-full max-w-3xl items-center gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCategoryMenu((value) => !value)}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
              >
                <span className="text-base">📂</span>
                <span>{selectedCategoryLabel}</span>
                <span className="text-slate-400">▾</span>
              </button>
              {showCategoryMenu && (
                <div className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('all')}
                    className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium ${selectedCategory === 'all' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    <span>All Categories</span>
                    {selectedCategory === 'all' && <span className="text-slate-400">✓</span>}
                  </button>
                  {categoriesLoading ? (
                    <div className="px-4 py-3 text-sm text-slate-500">Loading categories...</div>
                  ) : (
                    categories.map((category) => {
                      const slug = category.slug || category.id || category.name;
                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => handleCategorySelect(slug)}
                          className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium ${selectedCategory === slug ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'}`}
                        >
                          <span>{category.name}</span>
                          {selectedCategory === slug && <span className="text-slate-400">✓</span>}
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            <form onSubmit={submitSearch} className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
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
              <button type="submit" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-900 shadow-sm">
                <SearchIcon />
              </button>
            </form>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button onClick={onProfile} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white shadow-sm">
              {profileInitial}
            </span>
            <span className="text-sm font-semibold text-slate-700">
              {token ? (user?.name ? user.name.split(' ')[0] : 'Profile') : 'Login'}
            </span>
          </button>
          <button aria-label="saved" onClick={() => navigate('/favorites')}>
            <Icon>♡</Icon>
          </button>
          <button aria-label="cart" onClick={() => navigate('/cart')}>
            <Icon><CartIcon /></Icon>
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
              <button onClick={() => { setShowProfile(false); navigate('/profile'); }} className="flex-1 rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white">
                View Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

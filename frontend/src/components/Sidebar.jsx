import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/categories', label: 'Categories', icon: '📂' },
  { to: '/about', label: 'About Us', icon: 'ℹ️' },
  { to: '/contact', label: 'Contact', icon: '✉️' },
];

export default function Sidebar() {
  const { token } = useAuth() || {};

  return (
    <aside className="w-64 border-r border-slate-100 bg-white p-6 hidden lg:block">
      <div className="mb-8 text-2xl font-serif text-plum">Handmade Craft Portal</div>
      <nav className="flex flex-col gap-3 text-slate-700">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-full px-4 py-3 transition ${
                isActive ? 'bg-pink-100 text-plum font-semibold' : 'hover:bg-slate-50 text-slate-700'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
        {!token && (
          <NavLink
            to="/welcome"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-full px-4 py-3 transition ${
                isActive ? 'bg-pink-100 text-plum font-semibold' : 'hover:bg-slate-50 text-slate-700'
              }`
            }
          >
            <span>↗️</span>
            Login
          </NavLink>
        )}
      </nav>
    </aside>
  );
}

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/about', label: 'About Us', icon: 'ℹ️' },
  { to: '/contact', label: 'Contact', icon: '✉️' },
];

export default function Sidebar() {
  const { token, logout } = useAuth() || {};
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const profileLabel = token ? 'Profile' : 'Login';
  const profileRoute = token ? '/profile' : '/login';

  return (
    <aside className="w-56 border-r border-white/20 bg-white/5 p-6 hidden lg:flex lg:flex-col lg:items-center sidebar">
      <div className="mb-8 logo-wrapper">
        <img src="/assets/logo.jpg" alt="Dharu's World logo" className="sidebar-logo" />
      </div>
      <nav className="flex flex-col gap-3 text-slate-700 w-full">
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
        <NavLink
          to={profileRoute}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-full px-4 py-3 transition ${
              isActive ? 'bg-pink-100 text-plum font-semibold' : 'hover:bg-slate-50 text-slate-700'
            }`
          }
        >
          <span>👤</span>
          {profileLabel}
        </NavLink>
      </nav>
    </aside>
  );
}

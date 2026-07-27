import { Link } from 'react-router-dom';

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 border-r border-slate-200 bg-white p-6">
        <div className="mb-8 text-2xl font-semibold">Craft Admin</div>
        <nav className="flex flex-col gap-3 text-slate-700">
          <Link to="/admin" className="rounded-md px-3 py-2 hover:bg-slate-100">Dashboard</Link>
          <Link to="/admin/products" className="rounded-md px-3 py-2 hover:bg-slate-100">Products</Link>
          <Link to="/admin/categories" className="rounded-md px-3 py-2 hover:bg-slate-100">Categories</Link>
          <Link to="/admin/settings" className="rounded-md px-3 py-2 hover:bg-slate-100">Settings</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}

export default AdminLayout;

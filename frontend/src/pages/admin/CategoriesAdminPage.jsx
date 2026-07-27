import { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';
import { Link } from 'react-router-dom';

function CategoriesAdminPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.get('/categories').then((res) => {
      const data = res.data?.data || res.data || [];
      if (mounted) setCategories(Array.isArray(data) ? data : data.data || []);
    }).catch(console.error);
    return () => (mounted = false);
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete category?')) return;
    await api.delete(`/categories/${id}`);
    setCategories((c) => c.filter((x) => Number(x.id) !== Number(id)));
  };

  return (
    <AdminLayout>
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Categories</h1>
          <Link to="/admin/categories/new" className="rounded-full bg-slate-900 px-4 py-2 text-white">Add Category</Link>
        </div>
        <div className="space-y-3">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-slate-600">Slug: {c.slug}</div>
              </div>
              <div className="flex gap-2">
                <Link to={`/admin/categories/${c.id}/edit`} className="text-sm text-blue-600">Edit</Link>
                <button onClick={() => handleDelete(c.id)} className="text-sm text-rose-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default CategoriesAdminPage;

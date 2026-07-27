import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';

function CategoryEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState({ name: '', slug: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id === 'new') return;
    api.get(`/categories/${id}`).then((res) => setCategory(res.data?.data || res.data || {})).catch(console.error);
  }, [id]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (id === 'new') {
        await api.post('/categories', category);
      } else {
        await api.put(`/categories/${id}`, category);
      }
      navigate('/admin/categories');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="mb-4 text-2xl font-semibold">{id === 'new' ? 'Add Category' : 'Edit Category'}</h1>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input value={category.name} onChange={(e) => setCategory({ ...category, name: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Slug</label>
            <input value={category.slug} onChange={(e) => setCategory({ ...category, slug: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <button disabled={saving} className="rounded-full bg-slate-900 px-4 py-2 text-white">{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

export default CategoryEditPage;

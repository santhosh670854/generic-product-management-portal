import { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';
import { Link } from 'react-router-dom';

function ProductsAdminPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.get('/products')
      .then((res) => {
        const data = res.data?.data || res.data || [];
        if (mounted) setProducts(Array.isArray(data) ? data : data.data || []);
      })
      .catch(console.error);
    return () => (mounted = false);
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete product?')) return;
    await api.delete(`/products/${id}`);
    setProducts((p) => p.filter((x) => Number(x.id) !== Number(id)));
  };

  return (
    <AdminLayout>
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Products</h1>
          <Link to="/admin/products/new" className="rounded-full bg-slate-900 px-4 py-2 text-white">Add New</Link>
        </div>
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3">
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-slate-600">SKU: {p.sku ?? p.id}</div>
              </div>
              <div className="flex gap-2">
                <Link to={`/admin/products/${p.id}/edit`} className="text-sm text-blue-600">Edit</Link>
                <button onClick={() => handleDelete(p.id)} className="text-sm text-rose-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default ProductsAdminPage;

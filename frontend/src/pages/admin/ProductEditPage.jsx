import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';

function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: '', price: 0, stock: 0, categoryId: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id === 'new') return;
    api.get(`/products/${id}`).then((res) => setProduct(res.data?.data || res.data || {})).catch(console.error);
  }, [id]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (id === 'new') {
        await api.post('/products', product);
      } else {
        await api.put(`/products/${id}`, product);
      }
      navigate('/admin/products');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="mb-4 text-2xl font-semibold">{id === 'new' ? 'Add Product' : 'Edit Product'}</h1>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Price</label>
            <input type="number" value={product.price} onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Stock</label>
            <input type="number" value={product.stock} onChange={(e) => setProduct({ ...product, stock: Number(e.target.value) })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
            <div>
              <label className="block text-sm font-medium">Category ID</label>
              <input value={product.categoryId} onChange={(e) => setProduct({ ...product, categoryId: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium">Image URL (or leave blank to use default)</label>
              <input value={product.image || ''} onChange={(e) => setProduct({ ...product, image: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" placeholder="https://..." />
              <div className="mt-2">
                <img src={product.image || '/assets/product-details.png'} alt="preview" className="h-28 w-40 rounded-md object-cover" />
              </div>
            </div>
          <div>
            <button disabled={saving} className="rounded-full bg-slate-900 px-4 py-2 text-white">{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

export default ProductEditPage;

import { useEffect, useState } from 'react';
import ProductGrid from '../components/ProductGrid';

export default function Favorites() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const likes = JSON.parse(window.localStorage.getItem('likes') || '[]');
      setItems(Array.isArray(likes) ? likes : []);
    } catch {
      setItems([]);
    }
  }, []);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Favorites</h1>
        <p className="mt-2 text-slate-600">Products you liked are saved here for quick access.</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">You haven't liked any products yet.</div>
      ) : (
        <ProductGrid products={items} />
      )}
    </section>
  );
}

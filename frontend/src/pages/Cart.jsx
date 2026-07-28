import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const cart = JSON.parse(window.localStorage.getItem('cart') || '[]');
      setItems(Array.isArray(cart) ? cart : []);
    } catch {
      setItems([]);
    }
  }, []);

  const save = (next) => {
    setItems(next);
    window.localStorage.setItem('cart', JSON.stringify(next));
  };

  const changeQty = (index, delta) => {
    const next = items.map((it, i) => i === index ? { ...it, qty: Math.max(1, (it.qty || 1) + delta) } : it);
    save(next);
  };

  const remove = (index) => {
    const next = items.filter((_, i) => i !== index);
    save(next);
  };

  const total = items.reduce((s, it) => s + ((Number(String(it.price || '0').replace(/[^0-9]/g, '')) || 0) * (it.qty || 1)), 0);

  if (items.length === 0) {
    return (
      <section className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Your Cart</h1>
          <p className="mt-2 text-slate-600">No items in your cart yet.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">Your cart is empty.</div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Your Cart</h1>
        <p className="mt-2 text-slate-600">Review items, update quantities, or proceed to checkout.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6">
        <table className="min-w-full text-sm text-slate-700">
          <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-[0.18em] text-slate-500">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Subtotal</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, idx) => (
              <tr key={it.slug || it.id || idx} className="border-b border-slate-200 last:border-0">
                <td className="px-4 py-4 font-medium text-slate-900">{it.name || it.title}</td>
                <td className="px-4 py-4 text-slate-900">
                  <div className="inline-flex items-center gap-2">
                    <button onClick={() => changeQty(idx, -1)} className="rounded-full border px-2">-</button>
                    <span>{it.qty || 1}</span>
                    <button onClick={() => changeQty(idx, 1)} className="rounded-full border px-2">+</button>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-900">{it.price}</td>
                <td className="px-4 py-4 text-slate-900">₹{((Number(String(it.price || '0').replace(/[^0-9]/g, '')) || 0) * (it.qty || 1)).toLocaleString()}</td>
                <td className="px-4 py-4 text-slate-900">
                  <button onClick={() => remove(idx)} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-slate-600">Total</div>
          <div className="text-xl font-semibold">₹{total.toLocaleString()}</div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={() => navigate('/checkout')} className="rounded-full bg-plum px-6 py-3 text-white font-semibold">Proceed to Checkout</button>
          <button onClick={() => { save([]); navigate('/shop'); }} className="rounded-full border border-slate-200 px-6 py-3">Clear Cart</button>
        </div>
      </div>
    </section>
  );
}

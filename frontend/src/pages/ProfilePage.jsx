import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth() || {};
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const stored = window.localStorage.getItem('purchaseHistory');
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const filteredHistory = useMemo(() => {
    if (!search) {
      return history;
    }
    return history.filter((item) =>
      item.orderId?.toLowerCase().includes(search.toLowerCase()) ||
      item.productName?.toLowerCase().includes(search.toLowerCase()) ||
      item.status?.toLowerCase().includes(search.toLowerCase())
    );
  }, [history, search]);

  return (
    <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
      <div className="mb-8 flex flex-col gap-4 rounded-[2rem] bg-white px-6 py-6 shadow-sm sm:px-8 sm:py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">My Account</h1>
            <p className="mt-2 text-slate-600">Your profile information and purchase history in one place.</p>
          </div>
          <div className="flex flex-col items-start gap-3 text-right sm:items-end">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Signed in as</p>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <p className="text-xl font-semibold text-slate-900">{user?.name || 'Guest User'}</p>
              <button
                onClick={logout}
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Purchase History</h2>
            <p className="mt-1 text-sm text-slate-500">Track your orders and view recent activity.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
              Signed in as <span className="font-semibold text-slate-900">{user?.name || 'Guest User'}</span>
            </div>
            <button
              onClick={logout}
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mt-6 max-w-md">
          <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Search history
          </label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400"
          />
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-[0.18em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Product Name</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.length === 0 ? (
                <tr className="border-b border-slate-200 last:border-0">
                  <td className="px-4 py-6 text-slate-500" colSpan={6}>
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">
                      No purchase history available yet.
                    </div>
                  </td>
                </tr>
              ) : (
                filteredHistory.map((item) => (
                  <tr key={item.id} className="border-b border-slate-200 last:border-0">
                    <td className="px-4 py-4 font-medium text-slate-900">{item.orderId}</td>
                    <td className="px-4 py-4 text-slate-900">{item.productName}</td>
                    <td className="px-4 py-4 text-slate-600">{item.quantity}</td>
                    <td className="px-4 py-4 text-slate-900">{item.amount}</td>
                    <td className="px-4 py-4 text-slate-600">{item.status}</td>
                    <td className="px-4 py-4 text-slate-900">
                      <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

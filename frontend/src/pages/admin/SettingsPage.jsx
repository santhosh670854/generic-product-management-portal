import AdminLayout from '../../layouts/AdminLayout';
import { useState, useEffect } from 'react';
import api from '../../services/api';

function SettingsPage() {
  const [settings, setSettings] = useState({ shopName: '', currency: 'USD' });

  useEffect(() => {
    api.get('/business-settings').then((res) => setSettings(res.data?.data || res.data || {})).catch(() => {});
  }, []);

  const save = async (e) => {
    e.preventDefault();
    await api.put('/business-settings', settings).catch(console.error);
    alert('Saved');
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="mb-4 text-2xl font-semibold">Settings</h1>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Shop Name</label>
            <input value={settings.shopName} onChange={(e) => setSettings({ ...settings, shopName: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Currency</label>
            <input value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <button className="rounded-full bg-slate-900 px-4 py-2 text-white">Save Settings</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

export default SettingsPage;

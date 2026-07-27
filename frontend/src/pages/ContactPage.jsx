import { useState } from 'react';
import api from '../services/api';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post('/inquiries', form);
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-slate-900">Contact</h1>
      <p className="mt-4 max-w-2xl text-slate-600">Reach out for product support, content requests, or partnership opportunities.</p>

      <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Message</label>
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2" rows={5} required />
        </div>

        <div className="sm:col-span-2 flex items-center justify-between">
          <div className="text-sm text-slate-600">{status === 'sent' ? 'Thanks — we will get back to you.' : ''}</div>
          <button type="submit" className="rounded-full bg-slate-900 px-4 py-2 text-white">{status === 'loading' ? 'Sending...' : 'Send Inquiry'}</button>
        </div>
      </form>
    </section>
  );
}

export default ContactPage;

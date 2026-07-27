import AdminLayout from '../layouts/AdminLayout';

function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">Total Products<br /><div className="mt-2 text-2xl font-bold">—</div></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">Total Inquiries<br /><div className="mt-2 text-2xl font-bold">—</div></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">Active Categories<br /><div className="mt-2 text-2xl font-bold">—</div></div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;

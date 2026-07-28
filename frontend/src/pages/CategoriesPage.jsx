import { useState } from 'react';

const categories = [
  { name: 'Furniture', count: '24 items', description: 'Curated seating, tables, and storage.' },
  { name: 'Lighting', count: '18 items', description: 'Warm and modern lights for any interior.' },
  { name: 'Decor', count: '32 items', description: 'Finish the space with the little details.' },
  { name: 'Office', count: '15 items', description: 'Practical essentials for productive spaces.' },
];

function CategoriesPage() {
  const [search, setSearch] = useState('');
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()) || category.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Categories</h1>
        <p className="mt-2 text-slate-600">Explore the product collections that power the portal.</p>
      </div>
      <div className="max-w-xl rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Search categories</label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filteredCategories.map((category) => (
          <div key={category.name} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">{category.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{category.description}</p>
            <div className="mt-4 text-sm font-medium text-blue-600">{category.count}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoriesPage;

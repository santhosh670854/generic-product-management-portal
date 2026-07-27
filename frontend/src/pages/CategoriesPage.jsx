const categories = [
  { name: 'Furniture', count: '24 items', description: 'Curated seating, tables, and storage.' },
  { name: 'Lighting', count: '18 items', description: 'Warm and modern lights for any interior.' },
  { name: 'Decor', count: '32 items', description: 'Finish the space with the little details.' },
  { name: 'Office', count: '15 items', description: 'Practical essentials for productive spaces.' },
];

function CategoriesPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Categories</h1>
        <p className="mt-2 text-slate-600">Explore the product collections that power the portal.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => (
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

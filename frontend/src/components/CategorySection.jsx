import { useCategories } from '../hooks/useCategories';

function CategorySection() {
  const { categories, loading } = useCategories();

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Browse Categories</h2>
        <a href="/categories" className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View all
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" />
            ))
          : categories.map((category) => (
              <div key={category.id ?? category.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{category.productCount ? `${category.productCount} items` : ''}</p>
              </div>
            ))}
      </div>
    </section>
  );
}

export default CategorySection;

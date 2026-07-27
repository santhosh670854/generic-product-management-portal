import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';

function ProductsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const { categories } = useCategories();
  const { products, loading, error } = useProducts({ q: query || undefined, category: category || undefined });

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Products</h1>
        <p className="mt-2 text-slate-600">Browse a curated selection of premium products.</p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <SearchBar initial={query} onSearch={(q) => setQuery(q)} />
        </div>
        <div className="mt-3 lg:mt-0">
          <Filters categories={categories} selected={category} onSelect={(c) => setCategory(c)} />
        </div>
      </div>

      {loading && <p className="text-sm text-slate-500">Loading products...</p>}
      {error && <p className="text-sm text-rose-500">{error}</p>}

      <ProductGrid products={products} />
    </section>
  );
}

export default ProductsPage;

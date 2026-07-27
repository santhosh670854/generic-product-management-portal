import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductGrid from '../components/ProductGrid';
import { useProducts } from '../hooks/useProducts';

const fallbackProducts = [
  {
    id: 1,
    name: 'Modern Chair',
    category: 'Furniture',
    tag: 'New',
    description: 'A clean and ergonomic chair built for modern workspaces.',
    price: '$129',
  },
  {
    id: 2,
    name: 'Ambient Lamp',
    category: 'Lighting',
    tag: 'Top rated',
    description: 'Create a warm atmosphere with a minimal lighting fixture.',
    price: '$89',
  },
  {
    id: 3,
    name: 'Studio Desk',
    category: 'Office',
    tag: 'Popular',
    description: 'A practical desk with a refined look for everyday use.',
    price: '$249',
  },
];

function HomePage() {
  const { products, loading, error } = useProducts();
  const productList = products.length ? products : fallbackProducts;

  return (
    <div className="space-y-8">
      <HeroSection />
      <CategorySection />
      {loading ? <p className="text-sm text-slate-500">Loading products...</p> : null}
      {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      <ProductGrid products={productList} />
    </div>
  );
}

export default HomePage;

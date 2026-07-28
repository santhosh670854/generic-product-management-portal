import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import WelcomeLogin from './WelcomeLogin';
import '../styles/storefront.css';

const defaultProducts = [
  { id: 1, name: 'Floral Resin Initial Keychain', slug: 'floral-resin-initial-keychain', price: '₹503', oldPrice: '₹750', reviews: 48, image: '/assets/product-details.png', category: { name: 'Keychains', slug: 'keychains' } },
  { id: 2, name: 'Eternal Crochet Lavender Bouquet', slug: 'eternal-crochet-lavender-bouquet', price: '₹1,250', reviews: 84, image: '/assets/product-details.png', category: { name: 'Resin Art', slug: 'resin-art' } },
  { id: 3, name: 'Embroidered Linen Utility Pouch', slug: 'embroidered-linen-utility-pouch', price: '₹680', oldPrice: '₹899', reviews: 42, image: '/assets/product-details.png', category: { name: 'Accessories', slug: 'accessories' } },
  { id: 4, name: 'Peach Marble Clay Dangles', slug: 'peach-marble-clay-dangles', price: '₹399', reviews: 156, image: '/assets/product-details.png', category: { name: 'Jewelry', slug: 'jewelry' } },
];

const categoryMap = [
  { label: 'All Products', slug: 'all' },
  { label: 'Resin Art', slug: 'resin-art' },
  { label: 'Keychains', slug: 'keychains' },
  { label: 'Accessories', slug: 'accessories' },
];

export default function Storefront({ showLogin = false }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const searchQuery = searchParams.get('search') || '';
  const categoryQuery = searchParams.get('category') || 'all';

  const { products, loading, error } = useProducts({ search: searchQuery || undefined, category: categoryQuery !== 'all' ? categoryQuery : undefined });
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    setLoginOpen(showLogin || location.pathname === '/welcome');
  }, [location.pathname, showLogin]);

  const handleCloseLogin = () => {
    setLoginOpen(false);
    if (location.pathname === '/welcome') {
      navigate('/');
    }
  };

  const handleGuestEntry = () => {
    setLoginOpen(false);
    navigate('/shop');
  };

  const handleCategorySelect = (slug) => {
    const params = new URLSearchParams(location.search);
    if (slug === 'all') {
      params.delete('category');
    } else {
      params.set('category', slug);
    }
    navigate(`/shop?${params.toString()}`);
  };

  const sortedProducts = [...(products.length ? products : defaultProducts)].sort((a, b) => {
    if (sortBy === 'lowest') {
      const aPrice = Number(a.price.replace(/[^0-9]/g, ''));
      const bPrice = Number(b.price.replace(/[^0-9]/g, ''));
      return aPrice - bPrice;
    }
    if (sortBy === 'highest') {
      const aPrice = Number(a.price.replace(/[^0-9]/g, ''));
      const bPrice = Number(b.price.replace(/[^0-9]/g, ''));
      return bPrice - aPrice;
    }
    if (sortBy === 'recent') {
      const aDate = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bDate = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bDate - aDate;
    }
    return 0;
  });

  return (
    <div className="relative">
      <div className="flex-1">
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="chips">
            {categoryMap.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`chip ${categoryQuery === item.slug ? 'active' : ''}`}
                onClick={() => handleCategorySelect(item.slug)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex flex-shrink-0 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <span className="text-sm text-slate-500">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border-none bg-transparent pr-6 text-sm font-semibold text-slate-900 outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="lowest">Lowest Price</option>
              <option value="highest">Highest Price</option>
              <option value="recent">Most Recent</option>
            </select>
          </div>
        </div>
        {loading && <div className="text-sm text-slate-500 mt-6">Loading products...</div>}
        {error && <div className="text-sm text-rose-500 mt-6">{error}</div>}
        <div className="mt-6">
          <ProductGrid products={sortedProducts} />
        </div>

        <div className="hero-footer">
          <h2>Handmade Craft Portal</h2>
          <p>Curating intentionality and emotional connections through fine craftsmanship.</p>
          <div className="footer-links">
            <a>Privacy Policy</a>
            <a>Terms of Service</a>
            <a>Shipping Info</a>
            <a>Returns</a>
          </div>
          <div className="footer-copy">© 2024 Handmade Craft Portal. All rights reserved.</div>
        </div>
      </div>

      <WelcomeLogin open={loginOpen} onClose={handleCloseLogin} onGuestEnter={handleGuestEntry} />
    </div>
  );
}

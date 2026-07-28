import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import '../styles/storefront.css';

const variantOptions = ['A', 'B', 'C', 'D', 'E', 'M'];

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeVariant, setActiveVariant] = useState('A');
  const [notes, setNotes] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get('/products', { params: { search: slug, limit: 1 } });
        const products = res.data?.data || res.data;
        const found = Array.isArray(products)
          ? products.find((item) => item.slug === slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
          : null;
        if (!cancelled) {
          setProduct(found || null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();

    // read saved state from localStorage when component mounts
    try {
      const likes = JSON.parse(window.localStorage.getItem('likes') || '[]');
      const id = slug;
      const exists = likes.some((p) => (p.slug || p.id || p.name) === id || (p.slug && p.slug === id));
      setSaved(Boolean(exists));
    } catch {
      setSaved(false);
    }

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const images = useMemo(() => {
    if (!product) return ['/assets/product-details.png'];
    return product.images?.length ? product.images.map((img) => img.imageUrl) : ['/assets/product-details.png'];
  }, [product]);

  if (loading) {
    return <div className="space-y-4"><p className="text-slate-500">Loading product...</p></div>;
  }

  if (!product) {
    return <div className="space-y-4"><p className="text-rose-500">Product not found.</p></div>;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
          <button onClick={() => navigate('/')} className="font-medium text-plum hover:underline">Home</button>
          <span>›</span>
          <span>{product.category?.name || 'Keychains'}</span>
          <span>›</span>
          <span className="font-semibold text-slate-900">{product.name}</span>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[28px] bg-slate-100 p-4">
              <img src={images[activeImage]} alt={product.name} className="w-full rounded-[24px] object-cover" />
              <button
                type="button"
                onClick={() => {
                  // toggle saved in localStorage
                  try {
                    const key = 'likes';
                    const current = JSON.parse(window.localStorage.getItem(key) || '[]');
                    const id = product.slug || product.id || product.name || slug;
                    const exists = current.find((p) => (p.slug || p.id || p.name) === id || (p.slug && p.slug === id));
                    let next;
                    if (exists) {
                      next = current.filter((p) => (p.slug || p.id || p.name) !== id && (p.slug !== id));
                    } else {
                      next = [...current, product];
                    }
                    window.localStorage.setItem(key, JSON.stringify(next));
                    setSaved(!exists);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-lg"
                aria-label="Toggle favorite"
              >
                {saved ? '♥' : '♡'}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {images.map((src, index) => (
                <button
                  key={src + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-2xl border p-1 transition ${activeImage === index ? 'border-plum' : 'border-slate-200'}`}
                >
                  <img src={src} alt={`${product.name} ${index + 1}`} className="h-20 w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-slate-900">{product.name}</h1>
              <p className="mt-3 text-sm text-slate-500 italic">Each piece is uniquely handcrafted with real preserved flowers.</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">★★★★★</span>
                <span>({product.reviews || 48} Reviews)</span>
              </div>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-semibold text-slate-900">{product.price}</div>
                {product.oldPrice && <div className="price-old">{product.oldPrice}</div>}
                {product.discount ? <div className="rounded-full bg-pink-100 px-3 py-1 text-sm font-semibold text-plum">{product.discount}% OFF</div> : null}
              </div>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-800">
                ✓ In Stock & Ready to Ship
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-sm font-semibold text-slate-900">Select Initial</div>
                <div className="mt-3 flex flex-wrap gap-3">
                  {variantOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setActiveVariant(option)}
                      className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                        activeVariant === option ? 'border-plum bg-pink-50 text-plum' : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-900">Customization Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us your flower color preference or special requests..."
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none focus:border-plum"
                  rows={5}
                />
              </div>
              <div className="space-y-3">
                <a
                  href={`https://wa.me/1234567890?text=${encodeURIComponent(`Hi, I'd like to inquire about ${product.name} (${activeVariant}) with notes: ${notes}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-full bg-emerald-500 px-5 py-4 text-center text-sm font-semibold text-white shadow-sm"
                >
                  Inquire via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const key = 'cart';
                      const current = JSON.parse(window.localStorage.getItem(key) || '[]');
                      const id = product.slug || product.id || product.name || slug;
                      const found = current.find((i) => (i.slug || i.id || i.name) === id || (i.slug && i.slug === id));
                      let next;
                      if (found) {
                        next = current.map((i) => ((i.slug || i.id || i.name) === id || (i.slug === id)) ? { ...i, qty: (i.qty || 1) + 1 } : i);
                      } else {
                        next = [...current, { ...product, qty: 1 }];
                      }
                      window.localStorage.setItem(key, JSON.stringify(next));
                      // reflect cart change visually could be handled elsewhere
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  className="block w-full rounded-full bg-plum px-5 py-4 text-sm font-semibold text-white"
                >
                  Add to Cart
                </button>
                <button type="button" className="block w-full rounded-full border border-plum px-5 py-4 text-sm font-semibold text-plum">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 rounded-[32px] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">Product Details</span>
          </div>
          <p className="text-slate-600">Celebrate individuality with our handcrafted Floral Resin Initial Keychains. Each piece is a miniature botanical garden preserved in high-clarity, jewelry-grade resin. We use real dried flowers, carefully selected and arranged to complement the unique shape of each letter.</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>• High-quality, durable crystal resin design</li>
            <li>• Premium gold-finish alloy hardware</li>
            <li>• Size: Approx 1.5" - 2" tall</li>
          </ul>
        </div>

        <div className="space-y-4 rounded-[32px] bg-white p-6 shadow-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Free Delivery</p>
              <p className="mt-2 text-sm text-slate-600">On orders above ₹999</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Secured</p>
              <p className="mt-2 text-sm text-slate-600">SSL Protected Payment</p>
            </div>
          </div>
          <div className="rounded-[28px] bg-pink-50 p-5">
            <h2 className="text-lg font-semibold text-slate-900">Gift Ready</h2>
            <p className="mt-2 text-sm text-slate-600">Every keychain arrives in our signature eco-friendly craft box, cushioned with tissue paper and adorned with a ribbon. Perfect for birthdays, bridesmaids, or a treat for yourself.</p>
          </div>
          <div className="space-y-2 text-sm">
            <button type="button" className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left font-semibold text-slate-900">How it's Made</button>
            <button type="button" className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left font-semibold text-slate-900">Shipping & Returns</button>
          </div>
        </div>
      </div>
    </div>
  );
}

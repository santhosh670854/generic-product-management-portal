import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import '../styles/storefront.css';

const variantOptions = ['A', 'B', 'C', 'D', 'E', 'M'];

const fallbackProducts = [
  { id: 1, name: 'Floral Resin Initial Keychain', slug: 'floral-resin-initial-keychain', price: 503, oldPrice: 750, reviews: 48, image: '/assets/product-details.png', category: { name: 'Keychains', slug: 'keychains' }, typeOptions: ['Keyring only', 'Keyring + Box'], flowerColorOptions: ['Pink', 'White', 'Cream'], stock: 23, discount: 25, urgencyText: 'In 5 carts', dealText: '25% off • Limited time sale', taxNote: 'Local taxes included (where applicable)', reviewSummary: '92% of customers recommend and reviews', reviews: [{ rating: 5, quote: 'A beautiful, unique favor! – Sarah P.' }, { rating: 4, quote: 'Excellent quality, exactly as ordered. – Mike T.' }], shortDescription: 'Every favor is printed with crisp UV detail and finished by hand in an elegant keepsake presentation.' },
  { id: 2, name: 'Eternal Crochet Lavender Bouquet', slug: 'eternal-crochet-lavender-bouquet', price: 1250, reviews: 84, image: '/assets/product-details.png', category: { name: 'Resin Art', slug: 'resin-art' }, typeOptions: ['Bouquet only'], flowerColorOptions: ['Lilac'], stock: 12, discount: 0, urgencyText: 'In 3 carts', dealText: 'Limited time sale', taxNote: 'Local taxes included (where applicable)', reviewSummary: '95% of customers recommend and reviews', reviews: [{ rating: 5, quote: 'Soft, delicate, and perfect for gifting. – Priya S.' }] },
  { id: 3, name: 'Embroidered Linen Utility Pouch', slug: 'embroidered-linen-utility-pouch', price: 680, oldPrice: 899, reviews: 42, image: '/assets/product-details.png', category: { name: 'Accessories', slug: 'accessories' }, typeOptions: ['Single pouch'], flowerColorOptions: ['Beige'], stock: 18, discount: 20, urgencyText: 'In 8 carts', dealText: '20% off • Ends soon', taxNote: 'Local taxes included (where applicable)', reviewSummary: '89% of customers recommend and reviews', reviews: [{ rating: 4.5, quote: 'Elegant craftsmanship with a premium feel. – Anika R.' }] },
  { id: 4, name: 'Peach Marble Clay Dangles', slug: 'peach-marble-clay-dangles', price: 399, reviews: 156, image: '/assets/product-details.png', category: { name: 'Jewelry', slug: 'jewelry' }, typeOptions: ['Single pair'], flowerColorOptions: ['Peach'], stock: 30, discount: 0, urgencyText: 'In 2 carts', dealText: 'Best seller', taxNote: 'Local taxes included (where applicable)', reviewSummary: '94% of customers recommend and reviews', reviews: [{ rating: 5, quote: 'Such a pretty pair — looks even better in person. – Neha K.' }] },
];

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeVariant, setActiveVariant] = useState('A');
  const [notes, setNotes] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [ratingInput, setRatingInput] = useState(0);
  const [activeTypeOption, setActiveTypeOption] = useState('Keyring only');
  const [activeFlowerColor, setActiveFlowerColor] = useState('Pink');

  useEffect(() => {
    if (!product) return;
    setActiveTypeOption(product.typeOptions?.[0] || 'Keyring only');
    setActiveFlowerColor(product.flowerColorOptions?.[0] || 'Pink');
  }, [product]);

  const parsePrice = (value) => {
    if (value === undefined || value === null || value === '') return 0;
    if (typeof value === 'object' && typeof value.toNumber === 'function') return value.toNumber();
    return Number(value);
  };

  const formatCurrency = (value) => {
    const amount = parsePrice(value);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get('/products', { params: { search: slug, limit: 1 } });
        const payload = res.data?.data || res.data;
        const products = Array.isArray(payload) ? payload : payload?.data || [];
        const found = Array.isArray(products)
          ? products.find((item) => item.slug === slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
          : null;
        if (!cancelled) {
          setProduct(found || fallbackProducts.find((item) => item.slug === slug) || null);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setProduct(fallbackProducts.find((item) => item.slug === slug) || null);
        }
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

  const mediaItems = useMemo(() => {
    if (!product) return [{ type: 'image', src: '/assets/product-details.png' }];
    if (product.media?.length) {
      return product.media.map((item) => ({
        type: item.type || 'image',
        src: item.src || item.imageUrl || '',
      }));
    }
    const urls = product.images?.length ? product.images.map((img) => ({ type: 'image', src: img.imageUrl })) : [];
    return urls.length ? urls : [{ type: 'image', src: '/assets/product-details.png' }];
  }, [product]);

  const mainPrice = product ? formatCurrency(product.price) : '₹0';
  const originalPrice = product && product.discount ? formatCurrency(parsePrice(product.price) / (1 - product.discount / 100)) : null;
  const urgencyText = product?.urgencyText || `In ${product?.cartsInProgress || 0} carts`;
  const dealText = product?.dealText || (product?.discount ? `${product.discount}% off • Limited time sale` : 'Limited time sale');
  const taxText = product?.taxNote || 'Local taxes included (where applicable)';
  const reviewSummary = product?.reviewSummary || '92% of customers recommend and reviews';
  const reviewCount = product?.reviewCount ?? 0;
  const starRating = product?.starRating ?? 4.5;
  const reviewItems = product?.reviews || [
    { rating: 5, quote: 'A beautiful, unique favor! – Sarah P.' },
    { rating: 4, quote: 'Excellent quality, exactly as ordered. – Mike T.' },
  ];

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
          <button onClick={() => navigate(-1)} className="font-medium text-slate-900 hover:underline">← Back to search results</button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.22fr_1fr_0.9fr]">
          <div className="space-y-3">
            {mediaItems.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`relative flex h-20 w-full items-center justify-center overflow-hidden rounded-3xl border ${activeImage === index ? 'border-plum bg-slate-100' : 'border-slate-200 bg-white'} transition`}
              >
                <img src={item.src} alt={`${product.name} ${index + 1}`} className="h-full w-full object-cover" />
                {item.type === 'video' && (
                  <span className="absolute inset-0 grid place-items-center bg-slate-900/25 text-white text-lg">▶</span>
                )}
              </button>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-slate-100 p-4">
            <img src={mediaItems[activeImage]?.src} alt={product.name} className="w-full rounded-[24px] object-cover" />
            <button
              type="button"
              onClick={() => {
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
              className="absolute right-4 top-4 z-10 rounded-full bg-white p-3 shadow-lg"
              aria-label="Toggle wishlist"
            >
              {saved ? '♥' : '♡'}
            </button>
            <button
              type="button"
              onClick={() => setActiveImage((prev) => Math.max(0, prev - 1))}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setActiveImage((prev) => Math.min(mediaItems.length - 1, prev + 1))}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
          <div className="space-y-5">
            <div className="space-y-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-slate-900">{product.name || 'Epoxy UV Printed Handmade Personalized Wedding'}</h1>
                <p className="mt-2 text-sm text-slate-500">{product.shortDescription || 'Every favor is printed with crisp UV detail and finished by hand in an elegant keepsake presentation.'}</p>
              </div>

              <div className="grid gap-3 rounded-[28px] bg-slate-50 p-5">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="text-sm font-semibold text-rose-700">{urgencyText}</span>
                  <span className="text-3xl font-semibold text-slate-900">{mainPrice}</span>
                  {originalPrice ? <span className="text-sm text-slate-500 line-through">{originalPrice}</span> : null}
                </div>
                <div className="text-sm font-semibold text-emerald-700">{dealText}</div>
                <p className="text-xs text-slate-500">{taxText}</p>
              </div>

              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="typeOptions">Type Options</label>
                  <select
                    id="typeOptions"
                    value={activeTypeOption}
                    onChange={(e) => setActiveTypeOption(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-plum"
                  >
                    {(product.typeOptions || ['Keyring only']).map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="flowerColor">Flower color on box</label>
                  <select
                    id="flowerColor"
                    value={activeFlowerColor}
                    onChange={(e) => setActiveFlowerColor(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-plum"
                  >
                    {(product.flowerColorOptions || ['Pink']).map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200 p-4">
                <button
                  type="button"
                  onClick={() => setShowPersonalization((prev) => !prev)}
                  className="flex w-full items-center justify-between text-sm font-semibold text-slate-900"
                >
                  <span>+ Add personalization</span>
                  <span>{showPersonalization ? '˅' : '˃'}</span>
                </button>
                {showPersonalization && (
                  <div className="mt-4 space-y-2">
                    <label className="block text-sm text-slate-500">Enter Name(s) and Date (e.g., Anna & Sebastian, Sep 28, 2025):</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none focus:border-plum"
                      placeholder="Anna & Sebastian, Sep 28, 2025"
                      rows={4}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-4 rounded-[28px] bg-slate-50 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
                    className="rounded-full border border-slate-300 bg-white px-3 py-2 text-lg font-semibold"
                  >
                    −
                  </button>
                  <div className="min-w-[3rem] rounded-3xl border border-slate-200 bg-white px-4 py-2 text-center text-lg font-semibold">{quantity}</div>
                  <button
                    type="button"
                    onClick={() => setQuantity((qty) => qty + 1)}
                    className="rounded-full border border-slate-300 bg-white px-3 py-2 text-lg font-semibold"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="w-full rounded-full border border-slate-900 bg-white px-5 py-4 text-sm font-semibold text-slate-900 shadow-sm"
                >
                  Buy it now
                </button>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="rounded-full bg-slate-900 px-5 py-4 text-sm font-semibold text-white"
                  >
                    Add to cart
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-slate-300 bg-white px-5 py-4 text-sm font-semibold text-slate-900"
                  >
                    ♡ Save to Likes
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Customer Reviews</h2>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">NEW</span>
              </div>
              <p className="mt-3 text-sm text-slate-500">{reviewSummary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">Rate this product</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => i + 1).map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      className={`rounded-full px-2 py-1 text-lg ${ratingInput >= star ? 'text-amber-400' : 'text-slate-300'} transition`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                {ratingInput > 0 && <span className="text-sm text-slate-500">{ratingInput} / 5</span>}
              </div>
              <div className="mt-4 space-y-4">
                {reviewItems.slice(0, 2).map((review, index) => (
                  <div key={`${review.quote}-${index}`} className="rounded-3xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-900">
                      <span className="font-semibold">
                        {Array.from({ length: 5 }, (_, i) => i + 1).map((star) => (
                          <span key={star} className={star <= Math.round(review.rating) ? 'text-amber-400' : 'text-slate-300'}>★</span>
                        ))}
                      </span>
                      <span className="text-sm text-slate-600">{review.rating.toFixed(1)}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{review.quote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

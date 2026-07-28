import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const imgSrc = product?.image || `/assets/product-details.png`;
  const slug = product?.slug || product?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    try {
      const likes = JSON.parse(window.localStorage.getItem('likes') || '[]');
      const exists = likes.some((p) => (p.slug || p.id || p.name) === (product.slug || product.id || product.name));
      setLiked(Boolean(exists));
    } catch {
      setLiked(false);
    }
  }, [product]);

  const toggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const key = 'likes';
      const current = JSON.parse(window.localStorage.getItem(key) || '[]');
      const id = product.slug || product.id || product.name;
      const exists = current.find((p) => (p.slug || p.id || p.name) === id);
      let next;
      if (exists) {
        next = current.filter((p) => (p.slug || p.id || p.name) !== id);
      } else {
        next = [...current, product];
      }
      window.localStorage.setItem(key, JSON.stringify(next));
      setLiked(!exists);
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const key = 'cart';
      const current = JSON.parse(window.localStorage.getItem(key) || '[]');
      const id = product.slug || product.id || product.name;
      const found = current.find((i) => (i.slug || i.id || i.name) === id);
      let next;
      if (found) {
        next = current.map((i) => (i.slug || i.id || i.name) === id ? { ...i, qty: (i.qty || 1) + 1 } : i);
      } else {
        next = [...current, { ...product, qty: 1 }];
      }
      window.localStorage.setItem(key, JSON.stringify(next));
      // navigate to cart could be an option; keep on page
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Link to={`/products/${slug}`} className="group block">
      <article className="product-card hover:-translate-y-1 transition-transform duration-200">
        <div style={{ position: 'relative' }}>
          <img src={imgSrc} alt={product.name} className="product-image" />
          <div className="badge">CUSTOMIZABLE</div>
          <button
            onClick={toggleLike}
            aria-label="Like product"
            className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-md text-xl"
          >
            {liked ? '♥' : '♡'}
          </button>
        </div>
        <div className="card-body">
          <h3 className="font-serif" style={{ fontSize: 16 }}>{product.name}</h3>
          <div className="maker">By Artisanal Grace</div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {['A', 'B', 'C', 'D', 'E', 'M'].slice(0, 3).map((option) => (
              <span key={option} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700">{option}</span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <div>
              <div className="price">{product.price}</div>
              {product.oldPrice && <div className="price-old">{product.oldPrice}</div>}
            </div>
            <button onClick={addToCart} className="inquiry-btn">Add to Cart</button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[12px] text-slate-600">
            <span>★★★★★</span>
            <span>({product.reviews || 0})</span>
          </div>
          <a
            href={`https://wa.me/1234567890?text=${encodeURIComponent(`Hi, I want to inquire about ${product.name}`)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white"
          >
            Inquire via WhatsApp
          </a>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;

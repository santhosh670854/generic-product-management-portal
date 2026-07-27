import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  const imgSrc = product?.image || `/assets/product-details.png`;
  const slug = product?.slug || product?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return (
    <Link to={`/products/${slug}`} className="group block">
      <article className="product-card hover:-translate-y-1 transition-transform duration-200">
        <div style={{ position: 'relative' }}>
          <img src={imgSrc} alt={product.name} className="product-image" />
          <div className="badge">CUSTOMIZABLE</div>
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
            <button className="inquiry-btn">Inquiry</button>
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

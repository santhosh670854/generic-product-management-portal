import { useEffect, useState } from 'react';
import api from '../services/api';

// params: { q, category, page, limit, minPrice, maxPrice }
export function useProducts(params = {}) {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/products', { params });
        // support both paginated and simple responses
        const data = response.data?.data || response.data;
        if (!cancelled) {
          if (data && data.data) {
            setProducts(data.data);
            setMeta(data.pagination || null);
          } else if (Array.isArray(data)) {
            setProducts(data);
            setMeta(null);
          } else if (data && Array.isArray(data?.results)) {
            setProducts(data.results);
            setMeta(data.meta || null);
          } else {
            setProducts([]);
            setMeta(null);
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Unable to load products');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [JSON.stringify(params)]);

  return { products, meta, loading, error };
}

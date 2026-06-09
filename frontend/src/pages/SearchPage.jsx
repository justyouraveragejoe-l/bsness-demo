import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/seedProducts';

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase().trim();

  const results = useMemo(() => {
    if (!q) return [];
    return products.filter((p) =>
      [p.name, p.shortDescription, p.description, p.category, p.color].join(' ').toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div className="page section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Search</p>
            <h1 className="section-title">Results for “{q || '...'}”</h1>
          </div>
        </div>

        {results.length ? (
          <div className="product-grid">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="card empty-state">
            <p className="small-muted">No products matched your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

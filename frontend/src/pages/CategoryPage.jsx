import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/seedProducts';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const items = products.filter((p) => p.category === slug || (slug === 'new-arrivals' && p.newArrival) || (slug === 'best-sellers' && p.bestSeller) || (slug === 'pre-orders' && p.preorder) || (slug === 'styling' && p.category === 'styling'));

  return (
    <div className="page section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{category?.name || slug}</p>
          <h1 className="section-title">{category?.name || 'Collection'}</h1>
          <p className="section-subtitle">Curated product list designed for a smooth luxury browsing experience.</p>
        </div>
        {items.length ? (
          <div className="product-grid">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty-state card">
            <p>No products in this collection yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

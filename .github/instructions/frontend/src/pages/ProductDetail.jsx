import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/seedProducts';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const related = useMemo(() => products.filter((p) => p.category === product?.category && p.slug !== slug).slice(0, 4), [product, slug]);
  const { addItem } = useCart();
  const [size, setSize] = useState(product?.sizes?.[0] || 'One Size');
  const [qty, setQty] = useState(1);

  if (!product) return <div className="page section"><div className="container">Product not found.</div></div>;

  return (
    <div className="page section">
      <div className="container detail-grid">
        <div className="detail-gallery card">
          <img src={product.images?.[0]} alt={product.name} />
          <div className="thumb-row">
            {product.images?.map((img) => <img key={img} src={img} alt={`${product.name} thumbnail`} />)}
          </div>
        </div>

        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1 className="section-title">{product.name}</h1>
          <p className="small-muted">{product.description}</p>
          <p className="price">SLE {product.price.toLocaleString()}</p>

          <label className="field">
            <span>Size</span>
            <select className="input" value={size} onChange={(e) => setSize(e.target.value)}>
              {product.sizes?.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>

          <label className="field">
            <span>Quantity</span>
            <div className="qty-inline">
              <button className="qty-btn" onClick={() => setQty((v) => Math.max(1, v - 1))}>-</button>
              <strong>{qty}</strong>
              <button className="qty-btn" onClick={() => setQty((v) => v + 1)}>+</button>
            </div>
          </label>

          <div className="action-row">
            <button className="btn btn-primary" onClick={() => addItem(product, qty, size)}>Add to cart</button>
            <Link to="/checkout" className="btn btn-soft">Checkout</Link>
          </div>

          <div className="meta-box card">
            <p><strong>Color:</strong> {product.color}</p>
            <p><strong>Shipping:</strong> Local pickup / delivery coordination at checkout.</p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Related products</h2>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

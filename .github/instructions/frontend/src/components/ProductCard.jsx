import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-media">
        <img src={product.images?.[0]} alt={product.name} />
      </Link>
      <div className="product-body">
        <p className="product-category">{product.color}</p>
        <h3>{product.name}</h3>
        <p className="small-muted">{product.shortDescription}</p>
        <div className="product-footer">
          <strong>SLE {product.price.toLocaleString()}</strong>
          <button className="btn btn-soft" onClick={() => addItem(product)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer section">
      <div className="container footer-grid">
        <div>
          <h3>B’s_ness</h3>
          <p className="small-muted">Fashion retail, styling support, and carefully curated pieces for a modern wardrobe.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/women">Women</Link>
          <Link to="/men">Men</Link>
          <Link to="/accessories">Accessories</Link>
          <Link to="/footwear">Footwear</Link>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/pre-orders">Pre-orders</Link>
          <Link to="/styling">Styling / Closet Glow-ups</Link>
          <Link to="/about">About / Contact</Link>
        </div>
      </div>
    </footer>
  );
}

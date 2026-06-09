import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCartDrawer } from './cartDrawerStore';

const navItems = [
  ['Women', '/women'],
  ['Men', '/men'],
  ['Accessories', '/accessories'],
  ['Footwear', '/footwear'],
  ['New', '/new-arrivals'],
  ['Best Sellers', '/best-sellers'],
  ['Pre-orders', '/pre-orders'],
  ['Styling', '/styling']
];

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { items } = useCart();
  const { open } = useCartDrawer();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="B’s_ness home">
          <span className="brand-mark">B</span>
          <span className="brand-text">B’s_ness</span>
        </Link>

        <nav className="nav-links">
          {navItems.map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}
        </nav>

        <div className="nav-actions">
          <button className="nav-icon" onClick={() => setSearchOpen((v) => !v)} aria-label="Search">
            ⌕
          </button>
          <button className="nav-icon" onClick={open} aria-label="Open cart">
            Cart <span className="cart-badge">{items.length}</span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="container search-row">
          <input
            className="input"
            placeholder="Search products, categories, or styling services"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Link className="btn btn-soft" to={`/search?q=${encodeURIComponent(query)}`}>Search</Link>
        </div>
      )}
    </header>
  );
}

import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/seedProducts';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const featured = products.filter((p) => p.featured);
const newArrivals = products.filter((p) => p.newArrival);
const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

export default function Home() {
  useEffect(() => {
    gsap.fromTo('.reveal', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out' });
  }, []);

  return (
    <div className="page">
      <Hero />

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Category highlights</h2>
            <p className="section-subtitle">Clear pathways for shopping women, men, accessories, footwear, and styling services.</p>
          </div>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.slug} to={`/${cat.slug}`} className="category-card reveal">
                <span>{cat.name}</span>
                <strong>Shop now</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Featured products</h2>
            <p className="section-subtitle">Selected pieces with a premium shopping rhythm.</p>
          </div>
          <div className="product-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section editorial-banner">
        <div className="container banner-inner card">
          <div>
            <p className="eyebrow">Styling / Closet Glow-ups</p>
            <h2 className="section-title">A more polished closet starts here.</h2>
            <p className="section-subtitle">Build stronger outfits, improve wardrobe consistency, and shop with direction.</p>
          </div>
          <Link to="/styling" className="btn btn-primary">Book a styling focus</Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">New arrivals</h2>
          </div>
          <div className="product-grid">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Best sellers</h2>
          </div>
          <div className="product-grid">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

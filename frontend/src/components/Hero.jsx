import React from 'react';
import { Link } from 'react-router-dom';
import { siteCopy } from '../data/seedProducts';

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{siteCopy.heroEyebrow}</p>
          <h1>{siteCopy.heroHeadline}</h1>
          <p className="hero-text">{siteCopy.heroBody}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/new-arrivals">{siteCopy.primaryCta}</Link>
            <Link className="btn btn-soft" to="/styling">{siteCopy.secondaryCta}</Link>
          </div>
        </div>
        <div className="hero-card card">
          <img src="/placeholders/placeholder-1.svg" alt="B’s_ness luxury fashion campaign visual" />
          <div className="hero-card-caption">
            <span>Luxury edit</span>
            <span>Pink accent / pearl base</span>
          </div>
        </div>
      </div>
    </section>
  );
}

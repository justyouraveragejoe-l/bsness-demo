import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page section">
      <div className="container narrow">
        <div className="card page-card">
          <h1 className="section-title">Page not found</h1>
          <Link className="btn btn-primary" to="/">Return home</Link>
        </div>
      </div>
    </div>
  );
}

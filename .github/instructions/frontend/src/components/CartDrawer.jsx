import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useCart } from '../context/CartContext';
import { useCartDrawer } from './cartDrawerStore';

export default function CartDrawer() {
  const panelRef = useRef(null);
  const overlayRef = useRef(null);
  const { items, setQty, removeItem, subtotal } = useCart();
  const { isOpen, close } = useCartDrawer();

  useEffect(() => {
    if (!panelRef.current || !overlayRef.current) return;
    if (isOpen) {
      gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.2 });
      gsap.to(panelRef.current, { x: 0, duration: 0.45, ease: 'power3.out' });
    } else {
      gsap.to(panelRef.current, { x: '100%', duration: 0.35, ease: 'power3.in' });
      gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.2 });
    }
  }, [isOpen]);

  return (
    <>
      <div ref={overlayRef} className="drawer-overlay" onClick={close} />
      <aside ref={panelRef} className="drawer-panel">
        <div className="drawer-header">
          <div>
            <p className="eyebrow">Cart</p>
            <h3>{items.length} item{items.length !== 1 ? 's' : ''}</h3>
          </div>
          <button className="nav-icon" onClick={close}>✕</button>
        </div>

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty-state">
              <p>Your cart is empty.</p>
              <Link className="btn btn-primary" to="/new-arrivals" onClick={close}>Browse products</Link>
            </div>
          ) : items.map((item) => (
            <article key={`${item.id}-${item.selectedSize}`} className="drawer-item">
              <img src={item.image} alt={item.name} />
              <div className="drawer-item-main">
                <strong>{item.name}</strong>
                <span>{item.selectedSize}</span>
                <span>SLE {item.price.toLocaleString()}</span>
                <div className="qty-row">
                  <button onClick={() => setQty(item.id, item.selectedSize, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => setQty(item.id, item.selectedSize, item.qty + 1)}>+</button>
                  <button className="remove" onClick={() => removeItem(item.id, item.selectedSize)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="drawer-footer">
          <div className="subtotal">
            <span>Subtotal</span>
            <strong>SLE {subtotal.toLocaleString()}</strong>
          </div>
          <Link to="/checkout" className="btn btn-primary" onClick={close}>Checkout</Link>
        </div>
      </aside>
    </>
  );
}

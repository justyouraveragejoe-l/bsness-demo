import React, { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { api } from '../lib/api';

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState({ customerName: '', phoneNumber: '', deliveryLocation: '', notes: '', paymentMethod: 'Orange Money' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const safeTotal = useMemo(() => subtotal, [subtotal]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.createOrder({
        ...form,
        items,
        subtotal: safeTotal
      });
      clear();
      setMessage('Order placed successfully. The owner has been notified.');
    } catch (err) {
      setMessage(err.message || 'Checkout failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page section">
      <div className="container checkout-grid">
        <form className="checkout-form card" onSubmit={submit}>
          <p className="eyebrow">Checkout</p>
          <h1 className="section-title">Complete your order</h1>

          <input className="input" placeholder="Customer name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
          <input className="input" placeholder="Phone number" value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} required />
          <input className="input" placeholder="Delivery location" value={form.deliveryLocation} onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })} required />
          <textarea className="textarea" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />

          <label className="field">
            <span>Payment method</span>
            <select className="input" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
              <option>Orange Money</option>
              <option>Vult</option>
            </select>
          </label>

          <div className="payment-note card">
            <strong>Merchant details</strong>
            <p className="small-muted">Payment info is loaded from the database/admin panel. No sensitive number is hardcoded in the UI.</p>
          </div>

          <button className="btn btn-primary" disabled={loading}>{loading ? 'Placing order…' : 'Place order'}</button>
          {message && <p className="small-muted">{message}</p>}
        </form>

        <aside className="checkout-summary card">
          <h2>Order summary</h2>
          {items.length ? items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="summary-row">
              <span>{item.name} × {item.qty}</span>
              <strong>SLE {(item.price * item.qty).toLocaleString()}</strong>
            </div>
          )) : <p className="small-muted">Your cart is empty.</p>}
          <div className="summary-total">
            <span>Total</span>
            <strong>SLE {safeTotal.toLocaleString()}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}

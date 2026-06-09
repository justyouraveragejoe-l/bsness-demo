import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const emptyProduct = {
  name: '',
  slug: '',
  category: 'women',
  price: 0,
  shortDescription: '',
  description: '',
  images: [''],
  featured: false,
  newArrival: false,
  bestSeller: false,
  preorder: false,
  color: '',
  sizes: ['One Size']
};

export default function AdminDashboard() {
  const { token, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [paymentSettings, setPaymentSettings] = useState([
    { provider: 'Orange Money', merchantRef: '', code: '', isActive: true },
    { provider: 'Vult', merchantRef: '', code: '', isActive: true }
  ]);
  const [site, setSite] = useState({ brand_name: "B’s_ness" });
  const [form, setForm] = useState(emptyProduct);
  const [editId, setEditId] = useState('');
  const [status, setStatus] = useState('');

  const load = async () => {
    const [p, o, s] = await Promise.all([api.adminProducts(token), api.getOrders(token), api.getSettings()]);
    setProducts(p.products || []);
    setOrders(o.orders || []);
    setPaymentSettings(s.paymentSettings?.length ? s.paymentSettings : paymentSettings);
    setSite(s.settings || site);
  };

  useEffect(() => { if (token) load().catch(() => setStatus('Admin data unavailable.')); }, [token]);

  const save = async (e) => {
    e.preventDefault();
    await api.saveProduct(token, { ...form, images: form.images.filter(Boolean) }, editId || undefined);
    setForm(emptyProduct);
    setEditId('');
    setStatus('Saved.');
    await load();
  };

  const edit = (product) => {
    setEditId(product.id);
    setForm({
      ...product,
      images: product.images?.length ? product.images : [''],
      sizes: product.sizes?.length ? product.sizes : ['One Size']
    });
  };

  const remove = async (id) => {
    await api.deleteProduct(token, id);
    await load();
  };

  const savePayments = async () => {
    await api.updatePaymentSettings(token, paymentSettings);
    setStatus('Payment settings updated.');
  };

  const saveSite = async () => {
    await api.updateSiteSettings(token, site);
    setStatus('Site settings updated.');
  };

  return (
    <div className="page section">
      <div className="container admin-grid">
        <div className="card admin-panel">
          <div className="admin-head">
            <div>
              <p className="eyebrow">Admin dashboard</p>
              <h1 className="section-title">Product management</h1>
            </div>
            <button className="btn btn-outline" onClick={logout}>Logout</button>
          </div>

          <form className="admin-form" onSubmit={save}>
            <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="input" placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="women">Women</option>
              <option value="men">Men</option>
              <option value="accessories">Accessories</option>
              <option value="footwear">Footwear</option>
              <option value="styling">Styling</option>
              <option value="pre-orders">Pre-orders</option>
            </select>
            <input className="input" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            <input className="input" placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
            <textarea className="textarea" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input className="input" placeholder="Color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
            <input className="input" placeholder="Sizes comma separated e.g. S,M,L" value={form.sizes.join(',')} onChange={(e) => setForm({ ...form, sizes: e.target.value.split(',').map((x) => x.trim()).filter(Boolean) })} />
            <input className="input" placeholder="Image URL 1" value={form.images[0]} onChange={(e) => setForm({ ...form, images: [e.target.value, form.images[1] || ''] })} />
            <input className="input" placeholder="Image URL 2" value={form.images[1] || ''} onChange={(e) => setForm({ ...form, images: [form.images[0] || '', e.target.value] })} />

            <div className="flag-row">
              <label><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
              <label><input type="checkbox" checked={form.newArrival} onChange={(e) => setForm({ ...form, newArrival: e.target.checked })} /> New arrival</label>
              <label><input type="checkbox" checked={form.bestSeller} onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })} /> Best seller</label>
              <label><input type="checkbox" checked={form.preorder} onChange={(e) => setForm({ ...form, preorder: e.target.checked })} /> Pre-order</label>
            </div>

            <button className="btn btn-primary">{editId ? 'Update product' : 'Add product'}</button>
          </form>

          <div className="card inline-admin">
            <h2>Site settings</h2>
            <input className="input" value={site.brand_name || ''} onChange={(e) => setSite({ ...site, brand_name: e.target.value })} />
            <button className="btn btn-soft" onClick={saveSite}>Save site settings</button>
          </div>

          <div className="card inline-admin">
            <h2>Payment settings</h2>
            {paymentSettings.map((p, idx) => (
              <div key={p.provider} className="payment-block">
                <strong>{p.provider}</strong>
                <input className="input" value={p.merchantRef || ''} onChange={(e) => {
                  const copy = [...paymentSettings]; copy[idx] = { ...copy[idx], merchantRef: e.target.value }; setPaymentSettings(copy);
                }} />
                <input className="input" value={p.code || ''} onChange={(e) => {
                  const copy = [...paymentSettings]; copy[idx] = { ...copy[idx], code: e.target.value }; setPaymentSettings(copy);
                }} />
                <label><input type="checkbox" checked={p.isActive} onChange={(e) => {
                  const copy = [...paymentSettings]; copy[idx] = { ...copy[idx], isActive: e.target.checked }; setPaymentSettings(copy);
                }} /> Active</label>
              </div>
            ))}
            <button className="btn btn-soft" onClick={savePayments}>Save payment settings</button>
          </div>

          {status && <p className="small-muted">{status}</p>}
        </div>

        <div className="stack">
          <div className="card admin-list">
            <h2>Products</h2>
            {products.map((p) => (
              <div className="admin-row" key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <p className="small-muted">{p.category} · SLE {p.price.toLocaleString()}</p>
                </div>
                <div className="row-actions">
                  <button className="btn btn-soft" onClick={() => edit(p)}>Edit</button>
                  <button className="btn btn-outline" onClick={() => remove(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>

          <div className="card admin-list">
            <h2>Orders</h2>
            {orders.map((o) => (
              <div className="admin-row" key={o.id}>
                <div>
                  <strong>{o.customerName}</strong>
                  <p className="small-muted">{o.deliveryLocation} · {o.paymentMethod}</p>
                </div>
                <strong>SLE {Number(o.totalAmount).toLocaleString()}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

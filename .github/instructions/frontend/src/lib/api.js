const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export const api = {
  getProducts: (params = '') => request(`/products${params}`),
  getProduct: (slug) => request(`/products/${slug}`),
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  loginAdmin: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  getAdminMe: (token) => request('/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
  adminProducts: (token) => request('/admin/products', { headers: { Authorization: `Bearer ${token}` } }),
  saveProduct: (token, payload, id) =>
    request(id ? `/admin/products/${id}` : '/admin/products', {
      method: id ? 'PUT' : 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    }),
  deleteProduct: (token, id) =>
    request(`/admin/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
  getOrders: (token) => request('/orders', { headers: { Authorization: `Bearer ${token}` } }),
  getSettings: () => request('/site/settings'),
  updatePaymentSettings: (token, settings) =>
    request('/admin/payment-settings', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ settings })
    }),
  updateSiteSettings: (token, settings) =>
    request('/admin/site-settings', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ settings })
    })
};

import React, { useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      const res = await api.loginAdmin({ email, password });
      login(res.token);
      setStatus('Logged in successfully.');
    } catch (err) {
      setStatus(err.message || 'Login failed.');
    }
  };

  return (
    <div className="page section">
      <div className="container narrow">
        <form className="card auth-card" onSubmit={submit}>
          <p className="eyebrow">Admin</p>
          <h1 className="section-title">Login</h1>
          <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="btn btn-primary">Sign in</button>
          {status && <p className="small-muted">{status}</p>}
        </form>
      </div>
    </div>
  );
}

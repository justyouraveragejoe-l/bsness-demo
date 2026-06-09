import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import gsap from 'gsap';
import Lenis from 'lenis';
import Layout from './components/Layout';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AboutContact from './pages/AboutContact';
import SearchPage from './pages/SearchPage';
import NotFound from './pages/NotFound';
import { CartProvider } from './context/CartContext';
import { CartDrawerProvider } from './components/cartDrawerStore';
import { AuthProvider, useAuth } from './context/AuthContext';

function AdminGate() {
  const { isAuthed } = useAuth();
  return isAuthed ? <AdminDashboard /> : <Navigate to="/admin/login" replace />;
}

function ScrollAndMotion() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    gsap.defaults({ ease: 'power3.out', duration: 0.75 });

    return () => cancelAnimationFrame(rafId);
  }, []);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <CartDrawerProvider>
            <ScrollAndMotion />
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/women" element={<CategoryPage />} />
                <Route path="/men" element={<CategoryPage />} />
                <Route path="/accessories" element={<CategoryPage />} />
                <Route path="/footwear" element={<CategoryPage />} />
                <Route path="/new-arrivals" element={<CategoryPage />} />
                <Route path="/best-sellers" element={<CategoryPage />} />
                <Route path="/pre-orders" element={<CategoryPage />} />
                <Route path="/styling" element={<CategoryPage />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminGate />} />
                <Route path="/about" element={<AboutContact />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </CartDrawerProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

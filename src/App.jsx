import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import AuthPage from './pages/AuthPage.jsx';
import CartPage from './pages/CartPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductPage from './pages/ProductPage.jsx';

const CART_KEY = 'shoply-cart';
const USER_KEY = 'shoply-user';
const THEME_KEY = 'shoply-theme';

function readStorage(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [user, setUser] = useState(() => readStorage(USER_KEY, null));
  const [theme, setTheme] = useState(() => readStorage(THEME_KEY, 'light'));
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    if (user) window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(USER_KEY);
  }, [user]);

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((current) => current.map((item) => item.id === productId ? { ...item, quantity } : item));
  }

  function authenticate(formUser) {
    const nextUser = { name: formUser.name || formUser.email.split('@')[0], email: formUser.email };
    setUser(nextUser);
    const destination = location.state?.from?.pathname || '/';
    navigate(destination, { replace: true });
  }

  function logout() {
    setUser(null);
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <Header
        cartCount={cartCount}
        user={user}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
        onLogout={logout}
      />
      <main>
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
          <Route path="/products/:productId" element={<ProductPage onAddToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />} />
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <AuthPage mode="login" onAuthenticate={authenticate} />} />
          <Route path="/register" element={user ? <Navigate to="/" replace /> : <AuthPage mode="register" onAuthenticate={authenticate} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span className="footer-mark">shoply<span>.</span></span>
        <p>Good things, found here.</p>
        <span>© 2025 Shoply Studio</span>
      </footer>
    </div>
  );
}

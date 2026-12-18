import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartCount, user, theme, onToggleTheme, onLogout }) {
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Shoply home">shoply<span>.</span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Shop</NavLink>
        <a href="/#our-story">Our story</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? '☾' : '☀'}
        </button>
        {user ? (
          <button className="account-link" onClick={onLogout} title={`Signed in as ${user.email}`}>Hi, {user.name} · Sign out</button>
        ) : (
          <Link className="account-link" to="/login">Sign in</Link>
        )}
        <NavLink className="cart-link" to="/cart" aria-label={`Cart, ${cartCount} items`}>
          <span className="cart-icon" aria-hidden="true">▱</span>
          <span>Bag</span>
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </div>
    </header>
  );
}

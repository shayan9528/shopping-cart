import React from 'react';
import { Link } from 'react-router-dom';

export default function CartPage({ cart, onRemove, onUpdateQuantity }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="cart-page page-width">
      <p className="eyebrow"><span className="eyebrow-line" /> YOUR LITTLE COLLECTION</p>
      <h1>Your bag<span className="heading-period">.</span> <span className="cart-heading-count">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span></h1>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-mark">▱</span>
          <h2>Nothing in your bag <em>just yet.</em></h2>
          <p>Go find something that feels like you.</p>
          <Link to="/" className="primary-button">Explore the collection <span>↘</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={`/products/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title} /></Link>
                <div className="cart-item-main">
                  <p className="product-category">{item.category}</p>
                  <Link to={`/products/${item.id}`} className="cart-item-title">{item.title}</Link>
                  <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
                </div>
                <div className="cart-item-end">
                  <div className="quantity-control">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease quantity of ${item.title}`}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} aria-label={`Increase quantity of ${item.title}`}>+</button>
                  </div>
                  <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </article>
            ))}
            <Link to="/" className="back-link continue-link">← Keep looking</Link>
          </div>
          <aside className="order-summary">
            <h2>The little details</h2>
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>On us</span></div>
            <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
            <button className="primary-button checkout-button" onClick={() => window.alert('Thanks for shopping with Shoply! Checkout is a demo.')}>Continue to checkout <span>↗</span></button>
            <p className="summary-note">Shipping and taxes calculated at checkout.</p>
          </aside>
        </div>
      )}
    </section>
  );
}

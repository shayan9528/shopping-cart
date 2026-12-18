import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap" aria-label={`View ${product.title}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="image-tag">Everyday essential</span>
      </Link>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <Link to={`/products/${product.id}`} className="product-title">{product.title}</Link>
          <p className="product-rating">★ <span>{product.rating?.rate ?? 'New'} <span className="rating-count">({product.rating?.count ?? 0})</span></span></p>
        </div>
        <div className="product-purchase">
          <span className="price">${product.price.toFixed(2)}</span>
          <button className="add-button" onClick={() => onAddToCart(product)} aria-label={`Add ${product.title} to bag`}>+</button>
        </div>
      </div>
    </article>
  );
}

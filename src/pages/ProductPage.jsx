import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LoadingState from '../components/LoadingState.jsx';
import { fallbackProducts } from '../data/fallbackProducts.js';

export default function ProductPage({ onAddToCart }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function loadProduct() {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`, { signal: controller.signal });
        if (!response.ok) throw new Error('We couldn’t find that product.');
        const data = await response.json();
        if (!data?.id) throw new Error('We couldn’t find that product.');
        setProduct(data);
        setStatus('success');
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          const offlineProduct = fallbackProducts.find((item) => item.id === productId);
          if (offlineProduct) {
            setProduct(offlineProduct);
            setStatus('success');
          } else {
            setError(loadError.message || 'Could not load this product.');
            setStatus('error');
          }
        }
      }
    }
    loadProduct();
    return () => controller.abort();
  }, [productId]);

  if (status === 'loading') return <LoadingState message="Finding your find..." />;
  if (status === 'error') return <div className="state-message error-text">{error} <Link to="/">Back to the shop</Link></div>;

  return (
    <section className="detail-page page-width">
      <Link to="/" className="back-link">← Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-rating">★ {product.rating?.rate ?? 'New'} <span>({product.rating?.count ?? 0} reviews)</span></p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <button className="primary-button detail-add" onClick={() => onAddToCart(product)}>Add to bag <span>↗</span></button>
          <p className="detail-footnote">A little something to make every day better.</p>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { fallbackProducts } from '../data/fallbackProducts.js';

const API_URL = 'https://fakestoreapi.com/products';

export default function HomePage({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [status, setStatus] = useState('loading');
  const [usingFallback, setUsingFallback] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      try {
        const productsResponse = await fetch(API_URL, { signal: controller.signal });
        if (!productsResponse.ok) throw new Error('The shop could not load right now. Please try again.');
        const productData = await productsResponse.json();
        if (!Array.isArray(productData) || productData.length === 0) throw new Error('The product catalog is empty.');
        setProducts(productData);
        setCategories(['All', ...new Set(productData.map((product) => product.category))]);
        setUsingFallback(false);
        setStatus('success');
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setProducts(fallbackProducts);
          setCategories(['All', ...new Set(fallbackProducts.map((product) => product.category))]);
          setUsingFallback(true);
          setStatus('success');
        }
      }
    }
    loadProducts();
    return () => controller.abort();
  }, [reloadKey]);

  const visibleProducts = selectedCategory === 'All'
    ? products
    : products.filter((product) => product.category === selectedCategory);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE MORE YOU, EVERY DAY</p>
          <h1>Good things,<br /><em>found here.</em></h1>
          <p className="hero-copy">Thoughtful finds for the everyday.<br />Made to be loved, chosen to last.</p>
          <a className="primary-button" href="#shop">Explore the collection <span>↘</span></a>
        </div>
        <div className="hero-art" aria-label="Curated home and lifestyle objects">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-circle">
            <div className="hero-sun" />
            <div className="vase vase-one"><span /></div>
            <div className="vase vase-two"><span /></div>
            <div className="hero-leaf leaf-one" />
            <div className="hero-leaf leaf-two" />
          </div>
          <span className="art-note">A considered collection<br />for the curious.</span>
          <span className="art-star">✳</span>
        </div>
        <div className="hero-index">01 <span /> 03</div>
      </section>

      <section className="shop-section page-width" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> THE GOOD STUFF</p>
            <h2>Find your <em>favourite.</em></h2>
          </div>
          <p className="section-note">A few things we think<br />you’ll really love.</p>
        </div>
        {status === 'loading' && <LoadingState />}
        {status === 'success' && (
          <>
            {usingFallback && (
              <div className="fallback-note" role="status">
                Live products aren’t available right now, so we’re showing a small offline collection.
                <button className="text-button" onClick={() => { setStatus('loading'); setReloadKey((key) => key + 1); }}>Retry ↗</button>
              </div>
            )}
            <div className="category-list" aria-label="Filter products by category">
              {categories.map((category) => (
                <button key={category} className={selectedCategory === category ? 'category-chip active' : 'category-chip'} onClick={() => setSelectedCategory(category)}>
                  {category === 'All' ? 'Everything' : category}
                </button>
              ))}
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
            </div>
          </>
        )}
      </section>
      <section className="story-strip" id="our-story">
        <span className="story-symbol">✳</span>
        <p>Less scrolling, more <em>loving what you find.</em></p>
        <span className="story-caption">GOOD THINGS, THOUGHTFULLY PICKED</span>
      </section>
    </>
  );
}

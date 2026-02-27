import React, { useState } from 'react';
import { Star, Heart } from 'lucide-react';

const ProductGrid = () => {
  const [activeTab, setActiveTab] = useState('ALL');

  // Sample data to fill the grid
  const products = [
    { id: 1, name: 'Hoodie', price: 15, category: 'Unisex', rating: 5 },
    { id: 2, name: 'T-Shirts', price: 12, category: 'Unisex', rating: 4 },
    { id: 3, name: 'Jacket', price: 25, category: 'Unisex', rating: 5 },
    { id: 4, name: 'Jersey T-Shirts', price: 18, category: 'Unisex', rating: 4 },
    { id: 5, name: 'Cotton Shirts', price: 22, category: 'Unisex', rating: 5 },
    { id: 6, name: 'Red Dress', price: 31, category: 'Women', rating: 5 },
    { id: 7, name: 'Formals', price: 45, category: 'Men', rating: 4 },
    { id: 8, name: 'Sherwani', price: 80, category: 'Men', rating: 5 },
  ];

  return (
    <section className="product-section">
      <h2 className="section-title">OUR TRENDY PRODUCTS</h2>
      
      {/* Tabs */}
      <div className="product-tabs">
        {['ALL', 'NEW ARRIVALS', 'BEST SELLER', 'TOP RATED'].map((tab) => (
          <button 
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="products-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <div className="placeholder-image">
                <div className="x-line line-1"></div>
                <div className="x-line line-2"></div>
              </div>
              <button className="wishlist-btn"><Heart size={16} /></button>
            </div>
            
            <div className="product-info">
              <span className="product-cat">{product.category}</span>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-meta">
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < product.rating ? "black" : "none"} />
                  ))}
                </div>
                <span className="product-price">${product.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="load-more-btn">LOAD MORE</button>
    </section>
  );
};

export default ProductGrid;
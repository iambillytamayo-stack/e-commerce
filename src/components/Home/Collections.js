import React from 'react';

const Collections = () => {
  return (
    <section className="collections-section">
      <div className="collections-container">
        
        {/* 1. Women - Tall card on the left */}
        <div className="collection-card women-card">
          <div className="card-content">
            <h3>WOMEN COLLECTION</h3>
            <button className="card-btn">SHOP NOW</button>
          </div>
          <div className="placeholder-img tall">
             <div className="x-line"></div>
             <div className="x-line"></div>
          </div>
        </div>

        <div className="collection-card men-card">
  <div className="card-content">
    <h3>MEN COLLECTION</h3>
    <button className="card-btn">SHOP NOW</button>
  </div>
  <div className="placeholder-img small-img"></div>
</div>

        {/* 3. Kids - Bottom middle */}
        <div className="collection-card kids-card">
          <div className="card-content">
            <h3>KIDS COLLECTION</h3>
            <button className="card-btn">SHOP NOW</button>
          </div>
          <div className="placeholder-img small"></div>
        </div>

        {/* 4. Gift Cards - Bottom right */}
        <div className="collection-card gift-card">
          <div className="card-content">
            <h3>GIFT CARDS</h3>
            <div className="text-lines">
               <div className="line long"></div>
               <div className="line short"></div>
            </div>
            <button className="card-btn">SHOP NOW</button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Collections;
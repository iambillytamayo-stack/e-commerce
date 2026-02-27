import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        
        <div className="hero-content">
          <div className="trend-label">
            <span className="line"></span>
            <span className="label-text">NEW TREND</span>
          </div>
          <h1 className="hero-title">
            COLLUSION <br /> 
            <span>TRENDING STYLE</span>
          </h1>
          <button className="hero-btn">SHOP NOW</button>
          <div className="slider-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>

        <div className="hero-image-area">
          <div className="placeholder-box">
            <div className="x-line line-1"></div>
            <div className="x-line line-2"></div>
          </div>
        </div>

        
        <div className="social-sidebar">
          <span>FACEBOOK</span>
          <span>TWITTER</span>
          <span>INSTAGRAM</span>
        </div>

      </div>
    </section>
  );
};

export default Hero;
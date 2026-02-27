import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Brand & Newsletter Column */}
        <div className="footer-column brand-col">
          <div className="logo-box footer-logo">
            <div className="logo-line line-1"></div>
            <div className="logo-line line-2"></div>
          </div>
          <p className="footer-desc">
            The customer is at the heart of our unique business model, which includes design.
          </p>
          <div className="newsletter-box">
            <input type="email" placeholder="Your email" />
            <button><Send size={18} /></button>
          </div>
        </div>

        {/* Links Columns */}
        <div className="footer-column">
          <h4>SHOPPING</h4>
          <ul>
            <li>Clothing Store</li>
            <li>Trending Shoes</li>
            <li>Accessories</li>
            <li>Sale</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>SHOPPING</h4>
          <ul>
            <li>Contact Us</li>
            <li>Payment Methods</li>
            <li>Delivery</li>
            <li>Return & Exchanges</li>
          </ul>
        </div>

        {/* Social & Payment Column */}
        <div className="footer-column">
          <h4>NEWLETTER</h4>
          <p>Be the first to know about new arrivals, look books, sales & promos!</p>
          <div className="social-links">
            <Facebook size={18} />
            <Twitter size={18} />
            <Instagram size={18} />
            <Youtube size={18} />
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 E-Store. Designed by Gemini AI</p>
      </div>
    </footer>
  );
};

export default Footer;
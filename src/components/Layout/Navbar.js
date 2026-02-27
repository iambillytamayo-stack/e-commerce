import React from 'react';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar-container">
      {/* 1. Logo Section */}
      <div className="logo-box">
        <div className="logo-line line-1"></div>
        <div className="logo-line line-2"></div>
      </div>

      {/* 2. Links Section */}
      <ul className="nav-links">
        <li className="nav-item">HOME</li>
        <li className="nav-item">SHOP</li>
        <li className="nav-item">BLOG</li>
        <li className="nav-item">PAGES</li>
        <li className="nav-item">ABOUT</li>
        <li className="nav-item">CONTACT</li>
      </ul>

      {/* 3. Utilities Section */}
      <div className="nav-utilities">
        <button className="icon-btn"><Search size={20} strokeWidth={1.5} /></button>
        <button className="icon-btn hide-mobile"><User size={20} strokeWidth={1.5} /></button>
        <button className="icon-btn hide-mobile"><Heart size={20} strokeWidth={1.5} /></button>
        
        <div className="cart-wrapper">
          <button className="icon-btn"><ShoppingBag size={20} strokeWidth={1.5} /></button>
          <span className="cart-badge">2</span>
        </div>

        <button className="icon-btn mobile-toggle"><Menu size={24} strokeWidth={1.5} /></button>
      </div>
    </nav>
  );
};

export default Navbar;
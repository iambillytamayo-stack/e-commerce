import React from 'react';
import './App.css'; 
import Navbar from './components/Layout/Navbar';
import Hero from './components/Home/Hero.js';
import Collections from './components/Home/Collections.js';
import ProductGrid from './components/Home/ProductGrid.js';
import Footer from './components/Home/Footer.js';
function App() {
  return (
    <div className="main-layout">
      <Navbar />
      <Hero />
      <Collections />
      <ProductGrid />
      <Footer />
      {/* Deal of the Week and Footer would go here */}
    </div>
  );
}

export default App;
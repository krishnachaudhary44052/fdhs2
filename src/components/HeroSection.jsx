import React from 'react';
import '../Styles/HeroSection.css';

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Background Concentric Dotted Circles */}
      <div className="bg-circles">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      {/* Floating Organic Blobs with Textures/Images */}
      <div className="blob blob-top-left"></div>
      <div className="blob blob-center-top"></div>
      <div className="blob blob-mid-left"></div>
      <div className="blob blob-top-right"></div>
      <div className="blob blob-bottom-right"></div>

      {/* Main Hero Content */}
      <div className="hero-content">
        <div className="hero-logo">
          <span className="logo-bold">TATA</span> <span className="logo-light">DIGITAL</span>
        </div>
        <h1 className="hero-title">The future is a belief</h1>
      </div>
    </section>
  );
}
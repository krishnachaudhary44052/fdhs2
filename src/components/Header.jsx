import React, { useState } from 'react';
import '../Styles/Header.css';

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(true); // Kept open to match the screenshot

  return (
    <header className="site-header">
      <div className="header-left">
        <button className="menu-toggle" aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="logo">
          <span className="logo-bold">TATA</span> <span className="logo-light">DIGITAL</span>
        </div>
      </div>

      <nav className="nav-menu">
        <div className="nav-item-wrapper">
          <button 
            className={`nav-item active ${isDropdownOpen ? 'open' : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            Who we are <span className="arrow-down"></span>
          </button>
          
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <a href="#purpose" className="dropdown-link">
                <span className="icon icon-purpose">🎯</span>
                Purpose
              </a>
              <a href="#find-us" className="dropdown-link">
                <span className="icon icon-find">🔍</span>
                Find us
              </a>
              <a href="#contact" className="dropdown-link">
                <span className="icon icon-contact">💬</span>
                Contact us
              </a>
            </div>
          )}
        </div>

        <a href="#what-we-do" className="nav-item">What we do <span className="arrow-down"></span></a>
        <a href="#how-we-act" className="nav-item">How we act <span className="arrow-down"></span></a>
        <a href="#work-with-us" className="nav-item">Work with us <span className="arrow-down"></span></a>
        <a href="#resources" className="nav-item">Resources <span className="arrow-down"></span></a>
      </nav>
    </header>
  );
}
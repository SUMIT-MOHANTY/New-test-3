import React, { useState } from 'react';
import './NavBarResponsive.css';

const NavBarResponsive = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <nav className="nav-responsive" role="navigation" aria-label="Mobile navigation">
      <button
        className={`hamburger ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-controls="nav-menu"
        aria-expanded={isOpen}
        role="button"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
      <ul
        id="nav-menu"
        className={`nav-links ${isOpen ? 'open' : ''}`}
        role="menu"
      >
        <li role="none"><a href="/" role="menuitem">Home</a></li>
        <li role="none"><a href="/about" role="menuitem">About</a></li>
        <li role="none"><a href="/contact" role="menuitem">Contact</a></li>
      </ul>
    </nav>
  );
};

export default NavBarResponsive;

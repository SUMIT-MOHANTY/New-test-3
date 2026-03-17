import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const NavBarResponsive: React.FC = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="navbar-responsive">
      <div className="logo">Brand</div>
      <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">

      </button>
      {open && (
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default NavBarResponsive;

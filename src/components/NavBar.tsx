import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import NavBarResponsive, { NavLinkItem } from './NavBarResponsive';

const navLinks: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const NavBar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  return (
    <nav className="nav-bar">
      <button aria-label="menu" onClick={toggle} className="menu-button">

      </button>
      <ul className="nav-list desktop">
        {navLinks.map((link) => (
          <li key={link.to} className="nav-item">
            <NavLink
              to={link.to}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      {open && <NavBarResponsive navLinks={navLinks} />}
    </nav>
  );
};

export default NavBar;

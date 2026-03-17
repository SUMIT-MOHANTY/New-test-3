import React from 'react';
import { NavLink } from 'react-router-dom';

export type NavLinkItem = {
  label: string;
  to: string;
};

type NavBarResponsiveProps = {
  navLinks: NavLinkItem[];
};

const NavBarResponsive: React.FC<NavBarResponsiveProps> = ({ navLinks }) => (
  <ul className="responsive-menu open">
    {navLinks.map((link) => (
      <li key={link.to} className="responsive-item">
        <NavLink
          to={link.to}
          className={({ isActive }) => (isActive ? 'active' : undefined)}
        >
          {link.label}
        </NavLink>
      </li>
    ))}
  </ul>
);

export default NavBarResponsive;

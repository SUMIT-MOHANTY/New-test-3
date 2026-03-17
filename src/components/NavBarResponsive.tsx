import React from 'react';
import { Link } from 'react-router-dom';
import './NavBarResponsive.css';

export const NavBarResponsive: React.FC = () => (
  <nav className="navbar-responsive">
    <select onChange={e => (window.location.href = e.target.value)}>
      <option value="/">Home</option>
      <option value="/about">About</option>
    </select>
  </nav>
);

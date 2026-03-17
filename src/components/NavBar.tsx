import React from 'react';
import NavBarResponsive from './NavBarResponsive';

const NavBar: React.FC = () => (
  <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#eee' }}>
    <div>Logo</div>
    <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
    <NavBarResponsive />
  </nav>
);

export default NavBar;

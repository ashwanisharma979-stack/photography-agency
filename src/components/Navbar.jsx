import React from 'react';

const Navbar = () => (
  <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #eee', background: '#fff' }}>
    <div style={{ fontWeight: 'bold', fontSize: '1.5rem', letterSpacing: '2px' }}>PhotoAgency</div>
    <div>
      <a href="#home" style={{ margin: '0 1rem', textDecoration: 'none', color: '#222' }}>Home</a>
      <a href="#about" style={{ margin: '0 1rem', textDecoration: 'none', color: '#222' }}>About</a>
      <a href="#gallery" style={{ margin: '0 1rem', textDecoration: 'none', color: '#222' }}>Gallery</a>
      <a href="#plans" style={{ margin: '0 1rem', textDecoration: 'none', color: '#222' }}>Plans</a>
      <a href="#contact" style={{ margin: '0 1rem', textDecoration: 'none', color: '#222' }}>Contact</a>
    </div>
  </nav>
);

export default Navbar;

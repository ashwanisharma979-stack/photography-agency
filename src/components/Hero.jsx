import React from 'react';

const Hero = () => (
  <section id="home" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#fafafa', padding: '4rem 1rem' }}>
    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>Minimalist Photography Agency</h1>
    <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: 600, textAlign: 'center' }}>
      Capturing moments with simplicity and elegance. Explore our portfolio and book your session today.
    </p>
  </section>
);

export default Hero;

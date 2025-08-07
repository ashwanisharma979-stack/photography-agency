import React from 'react';

const Gallery = () => (
  <section id="gallery" style={{ padding: '4rem 1rem', background: '#fafafa' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Gallery</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', maxWidth: 1000, margin: '0 auto' }}>
      {/* Placeholder images, replace with your own */}
      {[1,2,3,4,5,6].map((i) => (
        <div key={i} style={{ background: '#eee', borderRadius: 8, overflow: 'hidden', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#bbb', fontSize: '2rem' }}>Image {i}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Gallery;

import React from 'react';

const Contact = () => (
  <section id="contact" style={{ padding: '4rem 1rem', background: '#fafafa', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Contact Us</h2>
    <form style={{ maxWidth: 400, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input type="text" placeholder="Your Name" required style={{ padding: '0.75rem', borderRadius: 4, border: '1px solid #ddd' }} />
      <input type="email" placeholder="Your Email" required style={{ padding: '0.75rem', borderRadius: 4, border: '1px solid #ddd' }} />
      <textarea placeholder="Your Message" required rows={4} style={{ padding: '0.75rem', borderRadius: 4, border: '1px solid #ddd' }} />
      <button type="submit" style={{ padding: '0.75rem', borderRadius: 4, border: 'none', background: '#222', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
        Send Message
      </button>
    </form>
  </section>
);

export default Contact;

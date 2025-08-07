import React from 'react';

const Plans = () => (
  <section id="plans" style={{ padding: '4rem 1rem', background: '#fff' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Price List / Plans</h2>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
      {[
        { name: 'Basic', price: 99, features: ['1 hour session', '10 edited photos', 'Online gallery'] },
        { name: 'Standard', price: 199, features: ['2 hour session', '25 edited photos', 'Online gallery', 'Prints included'] },
        { name: 'Premium', price: 349, features: ['4 hour session', 'All photos edited', 'Online gallery', 'Prints included', 'Photo album'] },
      ].map((plan) => (
        <div key={plan.name} style={{ border: '1px solid #eee', borderRadius: 8, padding: '2rem', minWidth: 250, background: '#fafafa', boxShadow: '0 2px 8px #f0f0f0' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{plan.name}</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>${plan.price}</div>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1rem', color: '#555' }}>
            {plan.features.map((f) => <li key={f}>• {f}</li>)}
          </ul>
          <button style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: 4, background: '#222', color: '#fff', cursor: 'pointer' }}>
            Book Now
          </button>
        </div>
      ))}
    </div>
  </section>
);

export default Plans;

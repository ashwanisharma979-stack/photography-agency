import React from 'react';
import {loadStripe} from '@stripe/stripe-js';
import {Elements, CardElement, useStripe, useElements} from '@stripe/react-stripe-js';

const stripePromise = loadStripe('pk_test_12345'); // Replace with your real Stripe public key

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;
    // For demo: just alert, real integration needs backend
    alert('Stripe payment integration goes here.');
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '2rem auto', background: '#fff', padding: '2rem', borderRadius: 8, boxShadow: '0 2px 8px #f0f0f0' }}>
      <h3 style={{ marginBottom: '1rem' }}>Pay with Card</h3>
      <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
      <button type="submit" disabled={!stripe} style={{ marginTop: '1.5rem', padding: '0.75rem', borderRadius: 4, border: 'none', background: '#222', color: '#fff', fontWeight: 600, cursor: 'pointer', width: '100%' }}>
        Pay
      </button>
    </form>
  );
};

const Payment = () => (
  <section id="payment" style={{ padding: '4rem 1rem', background: '#fafafa' }}>
    <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Payment</h2>
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  </section>
);

export default Payment;

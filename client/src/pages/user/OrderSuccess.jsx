import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import formatCurrency from '../../utils/formatCurrency';

const OrderSuccess = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const order     = location.state?.order;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', paddingTop: '80px' }}>
      <div className="card-glass" style={{ maxWidth: 520, width: '100%', padding: '3rem', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'pulse 1s ease infinite' }}>🎉</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--success)' }}>Order Placed!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
          Your order has been received. Our vendors will prepare your items shortly.
        </p>
        {order && (
          <div className="card" style={{ marginBottom: '2rem', textAlign: 'left' }}>
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Order ID</span>
              <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>#{order._id?.slice(-6).toUpperCase()}</span>
            </div>
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Total Paid</span>
              <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatCurrency(order.total)}</span>
            </div>
            <div className="flex-between">
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Payment</span>
              <span style={{ fontWeight: 600 }}>{order.paymentMethod}</span>
            </div>
          </div>
        )}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => navigate('/user/orders')}>Track Order</button>
          <button className="btn btn-primary"   style={{ flex: 1 }} onClick={() => navigate('/user/portal')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;

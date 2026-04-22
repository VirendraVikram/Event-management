import React from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../../components/cart/CartItem';
import useCart from '../../hooks/useCart';
import formatCurrency from '../../utils/formatCurrency';

const Cart = () => {
  const { items, grandTotal, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="page-content" style={{ maxWidth: 800 }}>
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">🛒 Your Cart</h1>
          <p className="page-subtitle">{items.length} item{items.length !== 1 ? 's' : ''} selected</p>
        </div>
        {items.length > 0 && (
          <button className="btn btn-secondary btn-sm" onClick={clearCart}>Clear All</button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state" style={{ padding: '5rem 2rem' }}>
          <div className="empty-icon">🛒</div>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Your cart is empty</p>
          <button className="btn btn-primary" onClick={() => navigate('/user/vendors')}>Browse Vendors</button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {items.map(item => <CartItem key={item.productId} item={item} />)}
          </div>

          {/* Summary */}
          <div className="card-glass" style={{ padding: '1.5rem' }}>
            <div className="flex-between" style={{ marginBottom: '1rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '1.3rem' }}>{formatCurrency(grandTotal)}</span>
            </div>
            <button className="btn btn-primary btn-full btn-lg" onClick={() => navigate('/user/checkout')}>
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

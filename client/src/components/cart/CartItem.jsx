import React from 'react';
import ProtectedImage from '../common/ProtectedImage';
import formatCurrency from '../../utils/formatCurrency';
import useCart from '../../hooks/useCart';

const CartItem = ({ item }) => {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1rem 1.25rem' }}>
      <div style={{ width: 72, flexShrink: 0 }}>
        <ProtectedImage src={item.imageUrl} alt={item.name} />
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{item.name}</h4>
        <p style={{ color: 'var(--accent)', fontWeight: 700 }}>{formatCurrency(item.price)}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => updateQuantity(item.productId, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
        <span style={{ minWidth: 28, textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
        <button className="btn btn-secondary btn-sm" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
      </div>
      <div style={{ minWidth: 90, textAlign: 'right' }}>
        <p style={{ fontWeight: 700, color: 'var(--text)' }}>{formatCurrency(item.price * item.quantity)}</p>
      </div>
      <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.productId)}>✕</button>
    </div>
  );
};

export default CartItem;

import React from 'react';
import ProtectedImage from '../common/ProtectedImage';
import formatCurrency from '../../utils/formatCurrency';
import useCart from '../../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addItem, items } = useCart();
  const inCart = items.some(i => i.productId === product._id);

  const handleAdd = () => {
    addItem({
      productId: product._id,
      name:      product.name,
      price:     product.price,
      vendorId:  product.vendorId,
      imageUrl:  product.imageUrl,
    });
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <ProtectedImage src={product.imageUrl} alt={product.name} />
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{product.name}</h3>
        <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.1rem' }}>{formatCurrency(product.price)}</p>
      </div>
      <button
        className={`btn btn-full ${inCart ? 'btn-secondary' : 'btn-primary'}`}
        onClick={handleAdd}
        style={{ marginTop: 'auto' }}
      >
        {inCart ? '✓ Added to Cart' : '🛒 Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;

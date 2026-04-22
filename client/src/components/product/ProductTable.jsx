import React from 'react';
import ProtectedImage from '../common/ProtectedImage';
import formatCurrency from '../../utils/formatCurrency';

const ProductTable = ({ products, onEdit, onDelete }) => (
  <div className="table-wrapper">
    <table className="table">
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No products yet. Add your first product!</td></tr>
        ) : products.map(p => (
          <tr key={p._id}>
            <td><ProtectedImage src={p.imageUrl} alt={p.name} className="product-img" style={{ width: 56, height: 56, borderRadius: 8 }} /></td>
            <td style={{ fontWeight: 500 }}>{p.name}</td>
            <td style={{ color: 'var(--accent)', fontWeight: 700 }}>{formatCurrency(p.price)}</td>
            <td>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {onEdit   && <button className="btn btn-secondary btn-sm" onClick={() => onEdit(p)}>✏️ Edit</button>}
                {onDelete && <button className="btn btn-danger btn-sm"    onClick={() => onDelete(p._id)}>🗑️ Delete</button>}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ProductTable;

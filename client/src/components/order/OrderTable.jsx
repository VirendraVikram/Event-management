import React from 'react';
import StatusBadge from './StatusBadge';
import formatCurrency from '../../utils/formatCurrency';

const OrderTable = ({ orders, onUpdateStatus, onDelete, isVendor = false }) => (
  <div className="table-wrapper">
    <table className="table">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Items</th>
          <th>Total</th>
          <th>Payment</th>
          <th>Status</th>
          <th>Date</th>
          {(onUpdateStatus || onDelete) && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {orders.length === 0 ? (
          <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No orders found.</td></tr>
        ) : orders.map(order => (
          <tr key={order._id}>
            <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-muted)' }}>#{order._id.slice(-6).toUpperCase()}</td>
            <td>
              {order.items?.slice(0, 2).map((item, i) => (
                <div key={i} style={{ fontSize: '0.85rem' }}>{item.name} × {item.quantity}</div>
              ))}
              {order.items?.length > 2 && <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>+{order.items.length - 2} more</div>}
            </td>
            <td style={{ color: 'var(--accent)', fontWeight: 700 }}>{formatCurrency(order.total)}</td>
            <td><span className="badge" style={{ background: 'rgba(252,128,25,0.15)', color: 'var(--primary-light)' }}>{order.paymentMethod}</span></td>
            <td><StatusBadge status={order.status} /></td>
            <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
            {(onUpdateStatus || onDelete) && (
              <td>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {onUpdateStatus && <button className="btn btn-secondary btn-sm" onClick={() => onUpdateStatus(order)}>Update</button>}
                  {onDelete       && <button className="btn btn-danger btn-sm"    onClick={() => onDelete(order._id)}>Delete</button>}
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default OrderTable;

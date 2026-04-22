import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { updateOrderStatus } from '../../features/order/orderSlice';
import { ORDER_STATUS } from '../../utils/constants';
import StatusBadge from '../../components/order/StatusBadge';
import formatCurrency from '../../utils/formatCurrency';

const UpdateOrderStatus = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();
  const order     = location.state?.order;
  const [status,  setStatus]  = useState(order?.status || 'Pending');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!order) return <div className="page-content"><div className="alert alert-error">Order not found. <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>Go Back</button></div></div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await dispatch(updateOrderStatus({ id: order._id, status }));
    setLoading(false);
    if (updateOrderStatus.fulfilled.match(result)) { setSuccess(true); setTimeout(() => navigate('/vendor/orders'), 1200); }
  };

  return (
    <div className="page-content" style={{ maxWidth: 560 }}>
      <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem' }}>← Back</button>
      <h1 className="page-title">🔄 Update Order Status</h1>
      <p className="page-subtitle">Order #{order._id.slice(-6).toUpperCase()}</p>

      {success && <div className="alert alert-success">✅ Status updated! Redirecting...</div>}

      <div className="card-glass" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Current Status</span>
          <StatusBadge status={order.status} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Total</span>
          <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatCurrency(order.total)}</span>
        </div>
      </div>

      <div className="card-glass" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">New Status</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {ORDER_STATUS.map(s => (
                <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', border: `1px solid ${status === s ? 'var(--primary)' : 'var(--border)'}`, background: status === s ? 'rgba(252,128,25,0.12)' : 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <input type="radio" name="status" value={s} checked={status === s} onChange={() => setStatus(s)} />
                  <StatusBadge status={s} />
                </label>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading || success}>
            {loading ? 'Updating...' : 'Update Status'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateOrderStatus;

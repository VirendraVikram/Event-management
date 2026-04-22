import React, { useEffect, useState } from 'react';
import { getVendorRequests, acknowledgeRequest } from '../../api/requestItemApi';
import StatusBadge from '../../components/order/StatusBadge';
import Spinner from '../../components/common/Spinner';

const RequestItemsVendor = () => {
  const [requests, setRequests] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [acking,   setAcking]   = useState(null);

  useEffect(() => {
    getVendorRequests().then(setRequests).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleAck = async (id) => {
    setAcking(id);
    try {
      const updated = await acknowledgeRequest(id);
      setRequests(prev => prev.map(r => r._id === id ? { ...r, status: updated.status } : r));
    } catch (e) { console.error(e); }
    setAcking(null);
  };

  return (
    <div className="page-content">
      <h1 className="page-title">📋 Item Requests</h1>
      <p className="page-subtitle">Review and acknowledge requests from customers</p>
      {loading ? <Spinner /> : (
        requests.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">📭</div><p>No item requests yet.</p></div>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Customer</th><th>Item Requested</th><th>Status</th><th>Date</th><th>Action</th></tr>
              </thead>
              <tbody>
                {requests.map(r => (
                  <tr key={r._id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{r.userId?.name || 'Customer'}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{r.userId?.email}</div>
                    </td>
                    <td style={{ fontWeight: 500 }}>{r.itemName}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      {r.status === 'Pending' ? (
                        <button className="btn btn-success btn-sm" onClick={() => handleAck(r._id)} disabled={acking === r._id}>
                          {acking === r._id ? '...' : '👍 Acknowledge'}
                        </button>
                      ) : (
                        <span style={{ color: 'var(--success)', fontSize: '0.85rem' }}>✓ Done</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
};

export default RequestItemsVendor;

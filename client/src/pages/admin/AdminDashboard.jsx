import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const StatCard = ({ icon, label, value, color, onClick }) => (
  <div className="card" style={{ cursor: onClick ? 'pointer' : 'default', borderLeft: `4px solid ${color}` }} onClick={onClick}
    onMouseEnter={e => onClick && (e.currentTarget.style.transform = 'translateY(-3px)')}
    onMouseLeave={e => (e.currentTarget.style.transform = '')}>
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{label}</p>
    <p style={{ fontSize: '1.5rem', fontWeight: 800, color }}>{value}</p>
  </div>
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="page-content">
      <div style={{ marginBottom: '3rem', padding: '2rem', background: 'linear-gradient(135deg, rgba(219,40,40,0.1), rgba(252,128,25,0.1))', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Welcome back, Admin 🛡️
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage the EventERP platform from your control panel.</p>
      </div>

      <div className="grid-2" style={{ marginBottom: '2rem' }}>
        <StatCard icon="👥" label="Manage Users" value="Users" color="var(--info)"     onClick={() => navigate('/admin/users')} />
        <StatCard icon="🏪" label="Manage Vendors" value="Vendors" color="var(--accent)" onClick={() => navigate('/admin/vendors')} />
      </div>

      <div className="card-glass" style={{ padding: '2rem' }}>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/admin/users')}>➕ Add User</button>
          <button className="btn btn-secondary" onClick={() => navigate('/admin/vendors')}>➕ Add Vendor</button>
          <button className="btn btn-secondary" onClick={() => navigate('/admin/users')}>🪪 Manage Memberships</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

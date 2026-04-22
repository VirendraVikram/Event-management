import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchVendors } from '../../features/vendor/vendorSlice';
import { CATEGORIES } from '../../utils/constants';
import useAuth from '../../hooks/useAuth';

const CATEGORY_ICONS = { Catering: '🍽️', Florist: '🌸', Decoration: '🎊', Lighting: '💡' };

const UserPortal = () => {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const { user }  = useAuth();
  const [active, setActive] = useState(null);

  const handleCategory = (cat) => {
    setActive(cat);
    dispatch(fetchVendors(cat));
    navigate('/user/vendors', { state: { category: cat } });
  };

  return (
    <div className="page-content">
      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '3rem 1rem 2rem', background: 'radial-gradient(ellipse at center, rgba(252,128,25,0.15) 0%, transparent 70%)', borderRadius: 'var(--radius-xl)', marginBottom: '3rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎉</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#fff,var(--primary-light))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '0.5rem' }}>
          Welcome, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>Browse our vendors and start planning your perfect event.</p>
        <button className="btn btn-primary btn-lg" style={{ marginTop: '1.5rem' }} onClick={() => navigate('/user/vendors')}>
          🏪 Browse All Vendors
        </button>
      </div>

      {/* Category Filter */}
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.25rem' }}>Browse by Category</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => handleCategory(cat)} className="card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', padding: '2rem', border: `1px solid ${active === cat ? 'var(--primary)' : 'var(--border)'}`, background: active === cat ? 'rgba(252,128,25,0.12)' : 'var(--bg-card)', transition: 'all 0.25s' }}>
            <span style={{ fontSize: '2.5rem' }}>{CATEGORY_ICONS[cat]}</span>
            <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{cat}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserPortal;

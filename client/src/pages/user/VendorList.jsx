import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchVendors } from '../../features/vendor/vendorSlice';
import { CATEGORIES } from '../../utils/constants';
import Spinner from '../../components/common/Spinner';

const CATEGORY_ICONS = { Catering: '🍽️', Florist: '🌸', Decoration: '🎊', Lighting: '💡' };

const VendorList = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const location   = useLocation();
  const { vendors, loading } = useSelector(s => s.vendor);
  const [selected, setSelected] = useState(location.state?.category || '');

  useEffect(() => {
    dispatch(fetchVendors(selected || undefined));
  }, [dispatch, selected]);

  return (
    <div className="page-content">
      <h1 className="page-title">🏪 Our Vendors</h1>
      <p className="page-subtitle">Find the perfect service for your event</p>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <button className={`btn ${!selected ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setSelected('')}>All</button>
        {CATEGORIES.map(cat => (
          <button key={cat} className={`btn ${selected === cat ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setSelected(cat)}>
            {CATEGORY_ICONS[cat]} {cat}
          </button>
        ))}
      </div>

      {loading ? <Spinner /> : vendors.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">🔍</div><p>No vendors found for this category.</p></div>
      ) : (
        <div className="grid-3">
          {vendors.map(vendor => (
            <div key={vendor._id} className="card" style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/user/vendors/${vendor._id}/products`)}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem', textAlign: 'center' }}>{CATEGORY_ICONS[vendor.category]}</div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.3rem' }}>{vendor.name}</h3>
              <span className="badge badge-pending" style={{ marginBottom: '0.75rem' }}>{vendor.category}</span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>{vendor.email}</p>
              <button className="btn btn-primary btn-sm btn-full">View Products →</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorList;

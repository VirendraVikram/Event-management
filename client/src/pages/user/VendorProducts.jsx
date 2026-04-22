import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductsByVendor } from '../../features/product/productSlice';
import { fetchVendorById } from '../../features/vendor/vendorSlice';
import ProductCard from '../../components/product/ProductCard';
import Spinner from '../../components/common/Spinner';

const VendorProducts = () => {
  const { id }   = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading: pLoading } = useSelector(s => s.product);
  const { selectedVendor }              = useSelector(s => s.vendor);

  useEffect(() => {
    dispatch(fetchVendorById(id));
    dispatch(fetchProductsByVendor(id));
  }, [dispatch, id]);

  return (
    <div className="page-content">
      <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem' }}>← Back to Vendors</button>

      {selectedVendor && (
        <div style={{ marginBottom: '2rem' }}>
          <h1 className="page-title">{selectedVendor.name}</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span className="badge badge-pending">{selectedVendor.category}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{selectedVendor.email}</span>
          </div>
        </div>
      )}

      <h2 style={{ fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-muted)' }}>Available Products</h2>

      {pLoading ? <Spinner /> : products.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">📦</div><p>No products listed yet.</p></div>
      ) : (
        <div className="grid-4">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}

      <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/user/request-item', { state: { vendorId: id, vendorName: selectedVendor?.name } })}>
          📝 Can't find what you need? Request an item
        </button>
      </div>
    </div>
  );
};

export default VendorProducts;

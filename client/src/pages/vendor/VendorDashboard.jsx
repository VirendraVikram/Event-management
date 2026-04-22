import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProductsByVendor, deleteProduct } from '../../features/product/productSlice';
import ProductTable from '../../components/product/ProductTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Spinner from '../../components/common/Spinner';
import useAuth from '../../hooks/useAuth';

const VendorDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { products, loading } = useSelector(s => s.product);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (user?.id) dispatch(fetchProductsByVendor(user.id));
  }, [dispatch, user]);

  const handleEdit = (product) => navigate(`/vendor/products/${product._id}/edit`, { state: { product } });

  const handleDelete = async () => {
    setDeleting(true);
    await dispatch(deleteProduct(deleteId));
    setDeleting(false);
    setDeleteId(null);
  };

  return (
    <div className="page-content">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">📦 Your Products</h1>
          <p className="page-subtitle">Manage all your listed products</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/vendor/products/add')}>➕ Add New Product</button>
      </div>

      {loading ? <Spinner /> : (
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={(id) => setDeleteId(id)}
        />
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
      />
    </div>
  );
};

export default VendorDashboard;

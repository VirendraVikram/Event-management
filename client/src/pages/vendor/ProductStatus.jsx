import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchVendorOrders, deleteOrder } from '../../features/order/orderSlice';
import OrderTable from '../../components/order/OrderTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Spinner from '../../components/common/Spinner';

const ProductStatus = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { orders, loading } = useSelector(s => s.order);
  const [deleteId, setDeleteId]   = useState(null);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => { dispatch(fetchVendorOrders()); }, [dispatch]);

  const handleUpdateStatus = (order) => navigate(`/vendor/orders/${order._id}/status`, { state: { order } });

  const handleDelete = async () => {
    setDeleting(true);
    await dispatch(deleteOrder(deleteId));
    setDeleting(false);
    setDeleteId(null);
  };

  return (
    <div className="page-content">
      <h1 className="page-title">🧾 Transactions</h1>
      <p className="page-subtitle">All orders containing your products</p>
      {loading ? <Spinner /> : (
        <OrderTable
          orders={orders}
          onUpdateStatus={handleUpdateStatus}
          onDelete={(id) => setDeleteId(id)}
          isVendor
        />
      )}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Order Record"
        message="Remove this order record from your view?"
      />
    </div>
  );
};

export default ProductStatus;

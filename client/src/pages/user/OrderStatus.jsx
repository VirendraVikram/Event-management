import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../../features/order/orderSlice';
import OrderTable from '../../components/order/OrderTable';
import Spinner from '../../components/common/Spinner';

const OrderStatus = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector(s => s.order);

  useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

  return (
    <div className="page-content">
      <h1 className="page-title">📦 My Orders</h1>
      <p className="page-subtitle">Track your order history and delivery status</p>
      {loading ? <Spinner /> : <OrderTable orders={orders} />}
    </div>
  );
};

export default OrderStatus;

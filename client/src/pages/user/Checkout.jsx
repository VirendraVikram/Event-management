import React from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../../features/order/orderSlice';
import { clearCart } from '../../features/cart/cartSlice';
import { checkoutSchema } from '../../utils/validators';
import { PAYMENT_METHODS } from '../../utils/constants';
import formatCurrency from '../../utils/formatCurrency';
import useCart from '../../hooks/useCart';
import useAuth from '../../hooks/useAuth';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, grandTotal } = useCart();
  const { user } = useAuth();
  const { loading, error } = useSelector(s => s.order);

  const formik = useFormik({
    initialValues: {
      name: user?.name || '', email: user?.email || '', address: '', city: '', state: '',
      pinCode: '', phone: '', paymentMethod: 'Cash',
    },
    validationSchema: checkoutSchema,
    onSubmit: async (values) => {
      const orderData = {
        ...values,
        items: items.map(i => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity, vendorId: i.vendorId })),
        total: grandTotal,
      };
      const result = await dispatch(placeOrder(orderData));
      if (placeOrder.fulfilled.match(result)) {
        dispatch(clearCart());
        navigate('/user/order-success', { state: { order: result.payload } });
      }
    },
  });

  if (items.length === 0) {
    navigate('/user/cart');
    return null;
  }

  const field = (name, label, type = 'text', ph = '') => (
    <div className="form-group" key={name}>
      <label className="form-label">{label}</label>
      <input className={`form-control${formik.errors[name] && formik.touched[name] ? ' error' : ''}`} type={type} placeholder={ph} {...formik.getFieldProps(name)} />
      {formik.touched[name] && formik.errors[name] && <p className="form-error">{formik.errors[name]}</p>}
    </div>
  );

  return (
    <div className="page-content">
      <h1 className="page-title">📋 Checkout</h1>
      <p className="page-subtitle">Fill in your delivery details</p>
      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}>
        <form onSubmit={formik.handleSubmit}>
          <div className="card-glass" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Personal Details</h3>
            <div className="grid-2">{field('name','Full Name','text','Your name')}{field('email','Email','email','you@example.com')}</div>
            {field('phone','Phone Number','tel','10-digit phone')}
          </div>
          <div className="card-glass" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Delivery Address</h3>
            {field('address','Street Address','text','House no, street, area')}
            <div className="grid-2">{field('city','City','text','City')}{field('state','State','text','State')}</div>
            <div className="grid-2">{field('pinCode','Pin Code','text','6-digit pin')}{}</div>
          </div>
          <div className="card-glass" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Payment Method</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {PAYMENT_METHODS.map(pm => (
                <label key={pm} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-sm)', border: `1px solid ${formik.values.paymentMethod === pm ? 'var(--primary)' : 'var(--border)'}`, background: formik.values.paymentMethod === pm ? 'rgba(252,128,25,0.12)' : 'transparent', cursor: 'pointer', flex: 1, justifyContent: 'center', fontWeight: 600 }}>
                  <input type="radio" name="paymentMethod" value={pm} checked={formik.values.paymentMethod === pm} onChange={formik.handleChange} style={{ display: 'none' }} />
                  {pm === 'Cash' ? '💵' : '📱'} {pm}
                </label>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
            {loading ? 'Placing order...' : `🎉 Place Order — ${formatCurrency(grandTotal)}`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="card-glass" style={{ padding: '1.5rem', position: 'sticky', top: '80px' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Order Summary</h3>
          {items.map(i => (
            <div key={i.productId} className="flex-between" style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>{i.name} × {i.quantity}</span>
              <span style={{ fontWeight: 600 }}>{formatCurrency(i.price * i.quantity)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.75rem' }} className="flex-between">
            <span style={{ fontWeight: 700 }}>Total</span>
            <span style={{ fontWeight: 800, color: 'var(--accent)', fontSize: '1.2rem' }}>{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

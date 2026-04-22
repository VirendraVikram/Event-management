import React from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginVendor } from '../../features/auth/authSlice';
import { loginSchema } from '../../utils/validators';

const VendorLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      const result = await dispatch(loginVendor(values));
      if (loginVendor.fulfilled.match(result)) navigate('/vendor/dashboard');
    },
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'radial-gradient(ellipse at center, rgba(255,209,102,0.1) 0%, var(--bg) 70%)' }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: 420, padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '2.5rem' }}>🏪</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>Vendor Login</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sign in to manage your store</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input id="vendor-email" className={`form-control${formik.errors.email && formik.touched.email ? ' error' : ''}`} type="email" placeholder="vendor@erp.com" {...formik.getFieldProps('email')} />
            {formik.touched.email && formik.errors.email && <p className="form-error">{formik.errors.email}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input id="vendor-password" className={`form-control${formik.errors.password && formik.touched.password ? ' error' : ''}`} type="password" placeholder="••••••••" {...formik.getFieldProps('password')} />
            {formik.touched.password && formik.errors.password && <p className="form-error">{formik.errors.password}</p>}
          </div>
          <button id="vendor-login-btn" type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? 'Signing in...' : 'Sign In as Vendor'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Don't have an account? <Link to="/vendor/signup" style={{ color: 'var(--accent)' }}>Sign Up</Link></span>
          <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default VendorLogin;

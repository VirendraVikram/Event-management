import React from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signupVendor } from '../../features/auth/authSlice';
import { vendorSignupSchema } from '../../utils/validators';
import { CATEGORIES } from '../../utils/constants';

const VendorSignup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '', category: '' },
    validationSchema: vendorSignupSchema,
    onSubmit: async (values) => {
      const result = await dispatch(signupVendor(values));
      if (signupVendor.fulfilled.match(result)) navigate('/vendor/dashboard');
    },
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'radial-gradient(ellipse at center, rgba(255,209,102,0.1) 0%, var(--bg) 70%)' }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: 460, padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '2.5rem' }}>🏪</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>Vendor Sign Up</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Create your vendor account</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={formik.handleSubmit}>
          {[['name','Full Name','text','Your business name'],['email','Email','email','vendor@example.com'],['password','Password','password','Min 6 characters']].map(([name, label, type, ph]) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input className={`form-control${formik.errors[name] && formik.touched[name] ? ' error' : ''}`} type={type} placeholder={ph} {...formik.getFieldProps(name)} />
              {formik.touched[name] && formik.errors[name] && <p className="form-error">{formik.errors[name]}</p>}
            </div>
          ))}
          <div className="form-group">
            <label className="form-label">Category</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '0.5rem' }}>
              {CATEGORIES.map(cat => (
                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', border: `1px solid ${formik.values.category === cat ? 'var(--primary)' : 'var(--border)'}`, background: formik.values.category === cat ? 'rgba(252,128,25,0.15)' : 'transparent', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem' }}>
                  <input type="radio" name="category" value={cat} checked={formik.values.category === cat} onChange={formik.handleChange} style={{ display: 'none' }} />
                  {cat}
                </label>
              ))}
            </div>
            {formik.touched.category && formik.errors.category && <p className="form-error">{formik.errors.category}</p>}
          </div>
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? 'Creating account...' : 'Create Vendor Account'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Already have an account? <Link to="/vendor/login" style={{ color: 'var(--accent)' }}>Sign In</Link></span>
          <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default VendorSignup;

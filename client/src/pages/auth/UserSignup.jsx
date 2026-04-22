import React from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signupUser } from '../../features/auth/authSlice';
import { userSignupSchema } from '../../utils/validators';

const UserSignup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: userSignupSchema,
    onSubmit: async (values) => {
      const result = await dispatch(signupUser(values));
      if (signupUser.fulfilled.match(result)) navigate('/user/portal');
    },
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'radial-gradient(ellipse at center, rgba(96,178,70,0.1) 0%, var(--bg) 70%)' }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: 420, padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '2.5rem' }}>🎉</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>Create Account</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Start planning your events today</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={formik.handleSubmit}>
          {[['name','Full Name','text','Your name'],['email','Email','email','you@example.com'],['password','Password','password','Min 6 characters']].map(([name, label, type, ph]) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input className={`form-control${formik.errors[name] && formik.touched[name] ? ' error' : ''}`} type={type} placeholder={ph} {...formik.getFieldProps(name)} />
              {formik.touched[name] && formik.errors[name] && <p className="form-error">{formik.errors[name]}</p>}
            </div>
          ))}
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} style={{ marginTop: '0.5rem', background: 'linear-gradient(135deg, var(--success), #04a57a)' }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Already have an account? <Link to="/user/login" style={{ color: 'var(--success)' }}>Sign In</Link></span>
          <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;

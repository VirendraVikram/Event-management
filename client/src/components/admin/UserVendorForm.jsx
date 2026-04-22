import React from 'react';
import { useFormik } from 'formik';
import { adminUserSchema, adminVendorSchema } from '../../utils/validators';
import { CATEGORIES } from '../../utils/constants';

const UserVendorForm = ({ type = 'user', onSubmit, loading, initialValues, isEdit = false }) => {
  const defaults = type === 'vendor'
    ? { name: '', email: '', password: '', category: 'Catering' }
    : { name: '', email: '', password: '' };

  const formik = useFormik({
    initialValues: initialValues || defaults,
    validationSchema: type === 'vendor' ? adminVendorSchema : adminUserSchema,
    enableReinitialize: true,
    onSubmit,
  });

  const field = (name, label, type = 'text', placeholder = '') => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        className={`form-control${formik.errors[name] && formik.touched[name] ? ' error' : ''}`}
        type={type} name={name} placeholder={placeholder}
        {...formik.getFieldProps(name)}
      />
      {formik.touched[name] && formik.errors[name] && <p className="form-error">{formik.errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={formik.handleSubmit}>
      {field('name', 'Full Name', 'text', 'Full name')}
      {field('email', 'Email', 'email', 'email@example.com')}
      {field('password', isEdit ? 'New Password (leave blank to keep)' : 'Password', 'password', '••••••')}
      {type === 'vendor' && (
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-control" name="category" {...formik.getFieldProps('category')}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      )}
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? 'Saving...' : isEdit ? 'Update' : `Create ${type === 'vendor' ? 'Vendor' : 'User'}`}
      </button>
    </form>
  );
};

export default UserVendorForm;

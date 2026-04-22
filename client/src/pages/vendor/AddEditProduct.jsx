import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { addProduct, updateProduct } from '../../features/product/productSlice';
import { productSchema } from '../../utils/validators';

const AddEditProduct = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();
  const { id }    = useParams();
  const { loading, error } = useSelector(s => s.product);
  const isEdit    = !!id;
  const existing  = location.state?.product;

  const formik = useFormik({
    initialValues: { name: existing?.name || '', price: existing?.price || '', image: null },
    validationSchema: productSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const fd = new FormData();
      fd.append('name', values.name);
      fd.append('price', values.price);
      if (values.image) fd.append('image', values.image);

      const result = isEdit
        ? await dispatch(updateProduct({ id, formData: fd }))
        : await dispatch(addProduct(fd));

      if ((isEdit ? updateProduct : addProduct).fulfilled.match(result)) {
        navigate('/vendor/dashboard');
      }
    },
  });

  return (
    <div className="page-content" style={{ maxWidth: 560 }}>
      <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem' }}>← Back</button>
      <h1 className="page-title">{isEdit ? '✏️ Edit Product' : '➕ Add New Product'}</h1>
      <p className="page-subtitle">{isEdit ? 'Update product details' : 'List a new product for customers'}</p>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card-glass" style={{ padding: '2rem' }}>
        <form onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input className={`form-control${formik.errors.name && formik.touched.name ? ' error' : ''}`} type="text" placeholder="e.g. Wedding Buffet Package" {...formik.getFieldProps('name')} />
            {formik.touched.name && formik.errors.name && <p className="form-error">{formik.errors.name}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input className={`form-control${formik.errors.price && formik.touched.price ? ' error' : ''}`} type="number" min="0" placeholder="e.g. 5000" {...formik.getFieldProps('price')} />
            {formik.touched.price && formik.errors.price && <p className="form-error">{formik.errors.price}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Product Image {isEdit && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(leave blank to keep current)</span>}</label>
            <input
              className="form-control"
              type="file"
              accept="image/*"
              onChange={(e) => formik.setFieldValue('image', e.currentTarget.files[0])}
              style={{ padding: '0.5rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEditProduct;

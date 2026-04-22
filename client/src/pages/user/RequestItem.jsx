import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { fetchVendors } from '../../features/vendor/vendorSlice';
import { requestItemSchema } from '../../utils/validators';
import { createRequest } from '../../api/requestItemApi';
import Spinner from '../../components/common/Spinner';

const RequestItem = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { vendors, loading } = useSelector(s => s.vendor);
  const [success, setSuccess] = useState(false);
  const [apiErr,  setApiErr]  = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { dispatch(fetchVendors()); }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      vendorId: location.state?.vendorId || '',
      itemName: '',
    },
    validationSchema: requestItemSchema,
    onSubmit: async (values, { resetForm }) => {
      setSubmitting(true); setApiErr('');
      try {
        await createRequest(values);
        setSuccess(true);
        resetForm();
      } catch (e) {
        setApiErr(e.response?.data?.message || 'Failed to submit request');
      }
      setSubmitting(false);
    },
  });

  return (
    <div className="page-content" style={{ maxWidth: 560 }}>
      <h1 className="page-title">📝 Request an Item</h1>
      <p className="page-subtitle">Can't find something? Request it directly from a vendor.</p>

      {success && <div className="alert alert-success">✅ Request submitted successfully! The vendor will acknowledge it soon.</div>}
      {apiErr  && <div className="alert alert-error">{apiErr}</div>}

      <div className="card-glass" style={{ padding: '2rem' }}>
        {loading ? <Spinner /> : (
          <form onSubmit={formik.handleSubmit}>
            <div className="form-group">
              <label className="form-label">Select Vendor</label>
              <select className={`form-control${formik.errors.vendorId && formik.touched.vendorId ? ' error' : ''}`} {...formik.getFieldProps('vendorId')}>
                <option value="">-- Select a vendor --</option>
                {vendors.map(v => <option key={v._id} value={v._id}>{v.name} ({v.category})</option>)}
              </select>
              {formik.touched.vendorId && formik.errors.vendorId && <p className="form-error">{formik.errors.vendorId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Item Name</label>
              <input className={`form-control${formik.errors.itemName && formik.touched.itemName ? ' error' : ''}`} type="text" placeholder="e.g. Custom Floral Arch" {...formik.getFieldProps('itemName')} />
              {formik.touched.itemName && formik.errors.itemName && <p className="form-error">{formik.errors.itemName}</p>}
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={submitting}>
              {submitting ? 'Submitting...' : '📤 Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequestItem;

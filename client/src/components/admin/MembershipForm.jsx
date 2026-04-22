import React from 'react';
import { useFormik } from 'formik';
import { membershipSchema } from '../../utils/validators';
import { MEMBERSHIP_DURATIONS } from '../../utils/constants';

const MembershipForm = ({ onSubmit, loading, initialValues = { ownerId: '', ownerType: 'User', duration: '6 months' } }) => {
  const formik = useFormik({
    initialValues,
    validationSchema: membershipSchema,
    enableReinitialize: true,
    onSubmit,
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="form-group">
        <label className="form-label">Owner ID</label>
        <input className={`form-control${formik.errors.ownerId && formik.touched.ownerId ? ' error' : ''}`} name="ownerId" placeholder="MongoDB ObjectId of user or vendor" {...formik.getFieldProps('ownerId')} />
        {formik.touched.ownerId && formik.errors.ownerId && <p className="form-error">{formik.errors.ownerId}</p>}
      </div>
      <div className="form-group">
        <label className="form-label">Owner Type</label>
        <select className="form-control" name="ownerType" {...formik.getFieldProps('ownerType')}>
          <option value="User">User</option>
          <option value="Vendor">Vendor</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Duration</label>
        <select className="form-control" name="duration" {...formik.getFieldProps('duration')}>
          {MEMBERSHIP_DURATIONS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? 'Saving...' : 'Add Membership'}
      </button>
    </form>
  );
};

export default MembershipForm;

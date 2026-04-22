import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminVendors, createVendor, updateVendor, deleteVendor, fetchMemberships, addMembership } from '../../features/admin/adminSlice';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import UserVendorForm from '../../components/admin/UserVendorForm';
import MembershipForm from '../../components/admin/MembershipForm';
import Spinner from '../../components/common/Spinner';

const MaintainVendor = () => {
  const dispatch = useDispatch();
  const { vendors, memberships, loading } = useSelector(s => s.admin);

  const [showForm, setShowForm]   = useState(false);
  const [editVendor, setEditVendor] = useState(null);
  const [deleteId,  setDeleteId]  = useState(null);
  const [deleting,  setDeleting]  = useState(false);
  const [showMem,   setShowMem]   = useState(false);
  const [memVendor, setMemVendor] = useState(null);

  useEffect(() => {
    dispatch(fetchAdminVendors());
    dispatch(fetchMemberships());
  }, [dispatch]);

  const handleSubmit = async (values) => {
    if (editVendor) {
      await dispatch(updateVendor({ id: editVendor._id, data: values }));
    } else {
      await dispatch(createVendor(values));
    }
    setShowForm(false); setEditVendor(null);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await dispatch(deleteVendor(deleteId));
    setDeleting(false); setDeleteId(null);
  };

  const handleAddMembership = async (values) => {
    await dispatch(addMembership(values));
    setShowMem(false); setMemVendor(null);
  };

  const getVendorMembership = (v) => memberships.find(m => m.ownerId === v._id || m.ownerId === v._id?.toString());

  const CATEGORY_ICONS = { Catering: '🍽️', Florist: '🌸', Decoration: '🎊', Lighting: '💡' };

  return (
    <div className="page-content">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">🏪 Maintain Vendors</h1>
          <p className="page-subtitle">Add, update, delete vendors and manage memberships</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditVendor(null); setShowForm(true); }}>➕ Add Vendor</button>
      </div>

      {loading ? <Spinner /> : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Category</th><th>Membership</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {vendors.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No vendors found.</td></tr>
              ) : vendors.map(v => {
                const mem = getVendorMembership(v);
                return (
                  <tr key={v._id}>
                    <td style={{ fontWeight: 600 }}>{v.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{v.email}</td>
                    <td><span className="badge badge-pending">{CATEGORY_ICONS[v.category]} {v.category}</span></td>
                    <td>
                      {mem ? (
                        <div>
                          <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--primary-light)' }}>{mem.membershipNumber}</span>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{mem.duration} · {mem.active ? '✅ Active' : '❌ Expired'}</div>
                        </div>
                      ) : (
                        <button className="btn btn-secondary btn-sm" onClick={() => { setMemVendor(v); setShowMem(true); }}>+ Add Membership</button>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => { setEditVendor(v); setShowForm(true); }}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm"    onClick={() => setDeleteId(v._id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditVendor(null); }} title={editVendor ? 'Edit Vendor' : 'Add New Vendor'}>
        <UserVendorForm type="vendor" isEdit={!!editVendor} initialValues={editVendor ? { name: editVendor.name, email: editVendor.email, password: '', category: editVendor.category } : undefined} onSubmit={handleSubmit} loading={loading} />
      </Modal>

      <Modal isOpen={showMem} onClose={() => { setShowMem(false); setMemVendor(null); }} title={`Add Membership — ${memVendor?.name}`}>
        <MembershipForm onSubmit={handleAddMembership} loading={loading} initialValues={{ ownerId: memVendor?._id || '', ownerType: 'Vendor', duration: '6 months' }} />
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} title="Delete Vendor" message="Permanently delete this vendor and all their products?" />
    </div>
  );
};

export default MaintainVendor;

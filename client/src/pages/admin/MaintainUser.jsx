import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser, updateUser, deleteUser, fetchMemberships, addMembership } from '../../features/admin/adminSlice';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import UserVendorForm from '../../components/admin/UserVendorForm';
import MembershipForm from '../../components/admin/MembershipForm';
import StatusBadge from '../../components/order/StatusBadge';
import Spinner from '../../components/common/Spinner';

const MaintainUser = () => {
  const dispatch = useDispatch();
  const { users, memberships, loading } = useSelector(s => s.admin);

  const [showForm, setShowForm]   = useState(false);
  const [editUser, setEditUser]   = useState(null);
  const [deleteId, setDeleteId]   = useState(null);
  const [deleting, setDeleting]   = useState(false);
  const [showMem,  setShowMem]    = useState(false);
  const [memUser,  setMemUser]    = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchMemberships());
  }, [dispatch]);

  const handleSubmit = async (values) => {
    if (editUser) {
      await dispatch(updateUser({ id: editUser._id, data: values }));
    } else {
      await dispatch(createUser(values));
    }
    setShowForm(false); setEditUser(null);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await dispatch(deleteUser(deleteId));
    setDeleting(false); setDeleteId(null);
  };

  const handleAddMembership = async (values) => {
    await dispatch(addMembership(values));
    setShowMem(false); setMemUser(null);
  };

  const getUserMembership = (user) => memberships.find(m => m.ownerId === user._id || m.ownerId === user._id?.toString());

  return (
    <div className="page-content">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">👥 Maintain Users</h1>
          <p className="page-subtitle">Add, update, delete users and manage memberships</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditUser(null); setShowForm(true); }}>➕ Add User</button>
      </div>

      {loading ? <Spinner /> : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Membership</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No users found.</td></tr>
              ) : users.map(u => {
                const mem = getUserMembership(u);
                return (
                  <tr key={u._id}>
                    <td style={{ fontWeight: 600 }}>{u.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                    <td>
                      {mem ? (
                        <div>
                          <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--primary-light)' }}>{mem.membershipNumber}</span>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{mem.duration} · {mem.active ? '✅ Active' : '❌ Expired'}</div>
                        </div>
                      ) : (
                        <button className="btn btn-secondary btn-sm" onClick={() => { setMemUser(u); setShowMem(true); }}>+ Add Membership</button>
                      )}
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => { setEditUser(u); setShowForm(true); }}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm"    onClick={() => setDeleteId(u._id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit User Modal */}
      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditUser(null); }} title={editUser ? 'Edit User' : 'Add New User'}>
        <UserVendorForm type="user" isEdit={!!editUser} initialValues={editUser ? { name: editUser.name, email: editUser.email, password: '' } : undefined} onSubmit={handleSubmit} loading={loading} />
      </Modal>

      {/* Add Membership Modal */}
      <Modal isOpen={showMem} onClose={() => { setShowMem(false); setMemUser(null); }} title={`Add Membership — ${memUser?.name}`}>
        <MembershipForm onSubmit={handleAddMembership} loading={loading} initialValues={{ ownerId: memUser?._id || '', ownerType: 'User', duration: '6 months' }} />
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} title="Delete User" message="Permanently delete this user?" />
    </div>
  );
};

export default MaintainUser;

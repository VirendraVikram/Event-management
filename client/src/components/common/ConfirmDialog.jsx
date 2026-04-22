import React from 'react';
import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title = 'Confirm Action', message = 'Are you sure?', confirmText = 'Delete', loading = false }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="420px">
    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{message}</p>
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
      <button className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
      <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
        {loading ? 'Processing...' : confirmText}
      </button>
    </div>
  </Modal>
);

export default ConfirmDialog;

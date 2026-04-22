import React from 'react';

const STATUS_MAP = {
  'Pending':            { cls: 'badge-pending',  icon: '⏳' },
  'Received':           { cls: 'badge-received', icon: '✅' },
  'Ready for Shipping': { cls: 'badge-shipped',  icon: '📦' },
  'Out for Delivery':   { cls: 'badge-delivery', icon: '🚚' },
  'Delivered':          { cls: 'badge-delivered',icon: '🎉' },
  'Acknowledged':       { cls: 'badge-ack',      icon: '👍' },
};

const StatusBadge = ({ status }) => {
  const { cls, icon } = STATUS_MAP[status] || { cls: '', icon: '❔' };
  return <span className={`badge ${cls}`}>{icon} {status}</span>;
};

export default StatusBadge;

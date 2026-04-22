import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const VendorLayout = () => {
  const { logout, user } = useAuth();
  return (
    <>
      <nav className="navbar">
        <span className="navbar-brand">⚡ EventERP</span>
        <div className="navbar-links">
          <NavLink to="/vendor/dashboard" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>📦 Your Items</NavLink>
          <NavLink to="/vendor/products/add" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>➕ Add New Item</NavLink>
          <NavLink to="/vendor/orders"    className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>🧾 Transactions</NavLink>
          <NavLink to="/vendor/requests"  className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>📋 Requests</NavLink>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>🏪 {user?.name}</span>
          <button className="btn btn-secondary btn-sm navbar-logout" onClick={logout}>Logout</button>
        </div>
      </nav>
      <div className="page-wrapper"><Outlet /></div>
    </>
  );
};

export default VendorLayout;

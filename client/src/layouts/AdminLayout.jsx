import React from 'react';
import { Outlet } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const AdminLayout = () => {
  const { logout, user } = useAuth();
  return (
    <>
      <nav className="navbar">
        <span className="navbar-brand">⚡ EventERP</span>
        <div className="navbar-links">
          <NavLink to="/admin/dashboard" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>🏠 Home</NavLink>
          <NavLink to="/admin/users"     className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>👥 Maintain User</NavLink>
          <NavLink to="/admin/vendors"   className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>🏪 Maintain Vendor</NavLink>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>👤 {user?.name || 'Admin'}</span>
          <button className="btn btn-secondary btn-sm navbar-logout" onClick={logout}>Logout</button>
        </div>
      </nav>
      <div className="page-wrapper">
        <Outlet />
      </div>
    </>
  );
};

export default AdminLayout;

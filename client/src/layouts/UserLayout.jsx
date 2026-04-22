import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

const UserLayout = () => {
  const { logout, user } = useAuth();
  const { itemCount } = useCart();
  return (
    <>
      <nav className="navbar">
        <span className="navbar-brand">⚡ EventERP</span>
        <div className="navbar-links">
          <NavLink to="/user/portal"       className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>🏠 Home</NavLink>
          <NavLink to="/user/vendors"      className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>🏪 Vendors</NavLink>
          <NavLink to="/user/cart"         className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            🛒 Cart {itemCount > 0 && <span style={{ background: 'var(--primary)', color: '#fff', borderRadius: '999px', fontSize: '0.7rem', padding: '0.1rem 0.45rem', marginLeft: '2px' }}>{itemCount}</span>}
          </NavLink>
          <NavLink to="/user/orders"       className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>📦 Order Status</NavLink>
          <NavLink to="/user/request-item" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>📝 Request Item</NavLink>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>👤 {user?.name}</span>
          <button className="btn btn-secondary btn-sm navbar-logout" onClick={logout}>Logout</button>
        </div>
      </nav>
      <div className="page-wrapper"><Outlet /></div>
    </>
  );
};

export default UserLayout;

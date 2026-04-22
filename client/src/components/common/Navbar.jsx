import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = ({ brand = '⚡ EventERP', links = [], onLogout, userName }) => (
  <nav className="navbar">
    <span className="navbar-brand">{brand}</span>
    <div className="navbar-links">
      {links.map(({ to, label }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>{label}</NavLink>
      ))}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
      {userName && <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>👤 {userName}</span>}
      {onLogout && <button className="btn btn-secondary btn-sm" onClick={onLogout}>Logout</button>}
    </div>
  </nav>
);

export default Navbar;

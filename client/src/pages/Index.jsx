import React from 'react';
import { Link } from 'react-router-dom';

const roleCards = [
  {
    icon: '🛡️',
    title: 'Admin',
    desc: 'Manage users, vendors, and memberships across the platform.',
    loginPath: '/admin/login',
    color: 'var(--danger)',
    gradient: 'linear-gradient(135deg, #db282822, #db282808)',
  },
  {
    icon: '🏪',
    title: 'Vendor',
    desc: 'List your services, manage products, and track orders.',
    loginPath: '/vendor/login',
    signupPath: '/vendor/signup',
    color: 'var(--accent)',
    gradient: 'linear-gradient(135deg, #ffd16622, #ffd16608)',
  },
  {
    icon: '🎉',
    title: 'Guest / User',
    desc: 'Browse vendors, order services, and plan your perfect event.',
    loginPath: '/user/login',
    signupPath: '/user/signup',
    color: 'var(--success)',
    gradient: 'linear-gradient(135deg, #60b24622, #60b24608)',
  },
];

const Index = () => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'radial-gradient(ellipse at 20% 20%, rgba(252,128,25,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(219,40,40,0.1) 0%, transparent 60%), var(--bg)' }}>
    {/* Hero */}
    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
      <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>⚡</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, background: 'linear-gradient(135deg, #fff 0%, var(--primary-light) 50%, var(--accent) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '0.75rem' }}>
        EventERP
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto' }}>
        A production-grade event management platform for vendors, guests, and administrators.
      </p>
    </div>

    {/* Role Cards */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '900px' }}>
      {roleCards.map(({ icon, title, desc, loginPath, signupPath, color, gradient }) => (
        <div key={title} className="card-glass" style={{ padding: '2rem', background: gradient, transition: 'transform 0.25s, box-shadow 0.25s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${color}33`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{icon}</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color, marginBottom: '0.5rem' }}>{title}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>{desc}</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to={loginPath} className="btn btn-primary" style={{ flex: 1, background: `linear-gradient(135deg, ${color}, ${color}cc)`, boxShadow: `0 4px 15px ${color}44` }}>
              Login
            </Link>
            {signupPath && (
              <Link to={signupPath} className="btn btn-secondary" style={{ flex: 1, borderColor: color, color }}>
                Sign Up
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>

    <p style={{ marginTop: '2.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
      Demo — Admin: admin@erp.com / admin123 · Vendor: sunshine@erp.com / vendor123 · User: rahul@erp.com / user123
    </p>
  </div>
);

export default Index;

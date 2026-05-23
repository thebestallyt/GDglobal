import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase, OWNER_USERNAME } from '../lib/supabase';

export default function Navbar({ user, profile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isOwner = profile?.username === OWNER_USERNAME;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: '⬡' },
    { path: '/requests', label: 'Requests', icon: '📋' },
    { path: '/news', label: 'News', icon: '📰' },
    { path: '/chat', label: 'Chat', icon: '💬' },
    { path: '/impressum', label: 'Impressum', icon: '⚖️' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        height: 'var(--nav-height)',
        background: 'rgba(5, 1, 15, 0.9)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36,
              background: 'linear-gradient(135deg, var(--purple-accent), var(--teal))',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 900,
              color: 'white',
              fontFamily: 'Orbitron',
              boxShadow: '0 0 15px rgba(108,53,212,0.5)',
            }}>G</div>
            <span style={{
              fontFamily: 'Orbitron',
              fontSize: 18,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.1em',
            }}>GD GLOBAL</span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: location.pathname === link.path ? 'var(--purple-glow)' : 'var(--text-secondary)',
                  background: location.pathname === link.path ? 'rgba(108,53,212,0.2)' : 'transparent',
                  border: location.pathname === link.path ? '1px solid var(--border)' : '1px solid transparent',
                  transition: 'all 0.2s',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User area */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {user ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 32, height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--purple-accent), var(--purple-bright))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color: 'white',
                    border: isOwner ? '2px solid var(--star-gold)' : '2px solid var(--border)',
                    boxShadow: isOwner ? '0 0 10px rgba(251,191,36,0.4)' : 'none',
                  }}>
                    {(profile?.username || 'U')[0].toUpperCase()}
                  </div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {profile?.username}
                  </span>
                  {isOwner && (
                    <span className="badge badge-owner">⭐ Owner</span>
                  )}
                </div>
                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: 13, textDecoration: 'none' }}>Login</Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 13, textDecoration: 'none' }}>Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  );
}

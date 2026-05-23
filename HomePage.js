import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage({ user }) {
  const features = [
    { icon: '📋', title: 'Level Requests', desc: 'Request your GD level for a review. Community-based, ranked by date.' },
    { icon: '📰', title: 'GD News', desc: 'Latest news from the Geometry Dash world — directly from the owner.' },
    { icon: '💬', title: 'Global Chat', desc: 'Chat in real time with GD players from around the world.' },
  ];

  const difficulties = [
    { name: 'Auto', color: 'var(--purple-bright)', emoji: '🔄' },
    { name: 'Easy', color: 'var(--success)', emoji: '⭐' },
    { name: 'Normal', color: 'var(--teal)', emoji: '⭐⭐' },
    { name: 'Hard', color: 'var(--star-gold)', emoji: '⭐⭐⭐' },
    { name: 'Harder', color: '#f97316', emoji: '👑' },
    { name: 'Insane', color: 'var(--danger)', emoji: '🔥' },
    { name: 'Demon', color: '#dc2626', emoji: '💀' },
  ];

  return (
    <div className="page-content">
      <section style={{ padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="animate-float" style={{ display: 'inline-block', fontSize: 80, marginBottom: 24, filter: 'drop-shadow(0 0 30px rgba(155,89,247,0.6))' }}>⬡</div>
          <h1 style={{ fontSize: 'clamp(36px, 7vw, 72px)', fontFamily: 'Orbitron', fontWeight: 900, lineHeight: 1.1, marginBottom: 16, background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 40%, #22d3ee 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GD GLOBAL
          </h1>
          <p style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.6, fontFamily: 'Rajdhani' }}>
            The global Geometry Dash platform for level requests, community news and worldwide chat.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {user ? (
              <Link to="/requests" className="btn btn-primary" style={{ fontSize: 16, padding: '12px 32px', textDecoration: 'none' }}>Submit a Request</Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary" style={{ fontSize: 16, padding: '12px 32px', textDecoration: 'none' }}>Register Now</Link>
                <Link to="/requests" className="btn btn-secondary" style={{ fontSize: 16, padding: '12px 32px', textDecoration: 'none' }}>View Requests</Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {features.map(f => (
              <div key={f.title} className="card" style={{ padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 18, color: 'var(--purple-glow)', marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: 15 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 22, color: 'var(--text-secondary)', marginBottom: 28, fontFamily: 'Orbitron' }}>Difficulties</h2>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {difficulties.map(d => (
              <div key={d.name} className="card" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8, minWidth: 110 }}>
                <span style={{ fontSize: 18 }}>{d.emoji}</span>
                <span style={{ color: d.color, fontWeight: 700, fontSize: 14, letterSpacing: '0.05em' }}>{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

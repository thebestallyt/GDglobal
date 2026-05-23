import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { supabase } from './lib/supabase';
import './index.css';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import RequestsPage from './pages/RequestsPage';
import NewsPage from './pages/NewsPage';
import ChatPage from './pages/ChatPage';
import ImpressumPage from './pages/ImpressumPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      if (session?.user) fetchProfile(session.user.id);
      else setAuthLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) fetchProfile(session.user.id);
      else { setProfile(null); setAuthLoading(false); }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    setProfile(data || null);
    setAuthLoading(false);
  };

  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--purple-deepest)', color: 'var(--text-muted)',
        fontFamily: 'Orbitron', fontSize: 18, letterSpacing: '0.1em',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 60, marginBottom: 20, animation: 'float 2s ease-in-out infinite' }}>⬡</div>
          <div>GD GLOBAL</div>
          <div style={{ fontSize: 12, marginTop: 8, color: 'var(--text-muted)' }}>Loading...</div>
        </div>
        <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }`}</style>
      </div>
    );
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh', position: 'relative' }}>
        <div className="stars-bg" />
        <Navbar user={user} profile={profile} />
        <Routes>
          <Route path="/" element={<HomePage user={user} />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/requests" element={<RequestsPage user={user} profile={profile} />} />
          <Route path="/news" element={<NewsPage user={user} profile={profile} />} />
          <Route path="/chat" element={<ChatPage user={user} profile={profile} />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="*" element={
            <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: 80, marginBottom: 20 }}>🌌</div>
                <h1 style={{ fontFamily: 'Orbitron', fontSize: 32, color: 'var(--text-muted)', marginBottom: 12 }}>404</h1>
                <p style={{ color: 'var(--text-muted)' }}>This page doesn't exist in this universe.</p>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

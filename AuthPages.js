import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function AuthForm({ mode }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'register') {
        if (form.username.length < 3) throw new Error('Username must be at least 3 characters.');
        if (form.password.length < 6) throw new Error('Password must be at least 6 characters.');
        const { data: existing } = await supabase.from('profiles').select('username').eq('username', form.username).single();
        if (existing) throw new Error('This username is already taken.');
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { data: { username: form.username } }
        });
        if (signUpError) throw signUpError;
        if (data.user) {
          await supabase.from('profiles').upsert({ id: data.user.id, username: form.username, email: form.email });
        }
        setSuccess('Registration successful! You can now log in.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        const { error: loginError } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (loginError) throw loginError;
        navigate('/requests');
      }
    } catch (err) {
      setError(err.message || 'An error occurred.');
    }
    setLoading(false);
  };

  return (
    <div className="page-content">
      <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '60px 20px' }}>
        <div className="card" style={{ width: '100%', maxWidth: 420, padding: '40px 36px' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, var(--purple-accent), var(--purple-bright))', borderRadius: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, color: 'white', fontFamily: 'Orbitron', boxShadow: '0 0 25px rgba(108,53,212,0.5)', marginBottom: 16 }}>G</div>
            <h1 style={{ fontSize: 24, color: 'var(--text-primary)' }}>{mode === 'register' ? 'Register' : 'Login'}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6, fontFamily: 'Rajdhani' }}>
              {mode === 'register' ? 'Create your GD Global account' : 'Welcome back!'}
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label">Username</label>
                <input name="username" type="text" placeholder="Your GD username" value={form.username} onChange={handleChange} required maxLength={30} />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email</label>
              <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input name="password" type="password" placeholder={mode === 'register' ? 'At least 6 characters' : '••••••••'} value={form.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8, padding: '12px' }} disabled={loading}>
              {loading ? '...' : mode === 'register' ? 'Create Account' : 'Login'}
            </button>
          </form>

          <div className="star-divider" style={{ margin: '24px 0' }}><span>or</span></div>

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, fontFamily: 'Rajdhani' }}>
            {mode === 'register' ? 'Already registered? ' : 'No account yet? '}
            <Link to={mode === 'register' ? '/login' : '/register'} style={{ color: 'var(--purple-glow)', textDecoration: 'none', fontWeight: 600 }}>
              {mode === 'register' ? 'Login' : 'Register'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function LoginPage() { return <AuthForm mode="login" />; }
export function RegisterPage() { return <AuthForm mode="register" />; }

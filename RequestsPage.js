import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { formatDistanceToNow } from 'date-fns';

const DIFFICULTIES = ['Auto', 'Easy', 'Normal', 'Hard', 'Harder', 'Insane', 'Easy Demon', 'Medium Demon', 'Hard Demon', 'Insane Demon', 'Extreme Demon'];

function difficultyBadgeClass(d) {
  const map = { 'Auto': 'badge-auto', 'Easy': 'badge-easy', 'Normal': 'badge-normal', 'Hard': 'badge-hard', 'Harder': 'badge-harder', 'Insane': 'badge-insane', 'Easy Demon': 'badge-demon', 'Medium Demon': 'badge-demon', 'Hard Demon': 'badge-demon', 'Insane Demon': 'badge-demon', 'Extreme Demon': 'badge-demon' };
  return map[d] || 'badge-normal';
}

export default function RequestsPage({ user, profile }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ level_name: '', level_id: '', difficulty: 'Normal', note: '' });
  const [submitError, setSubmitError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchRequests();
    const channel = supabase.channel('requests-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'level_requests' }, fetchRequests)
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  const fetchRequests = async () => {
    const { data } = await supabase.from('level_requests').select('*').order('created_at', { ascending: false });
    setRequests(data || []);
    setLoading(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!user) return;
    setSubmitError('');
    setSubmitLoading(true);
    try {
      if (!form.level_name.trim()) throw new Error('Level name is required.');
      if (!form.level_id.trim()) throw new Error('Level ID is required.');
      if (!/^\d+$/.test(form.level_id.trim())) throw new Error('Level ID must be a number.');
      const { error } = await supabase.from('level_requests').insert({ user_id: user.id, level_name: form.level_name.trim(), level_id: form.level_id.trim(), difficulty: form.difficulty, note: form.note.trim() });
      if (error) throw error;
      setForm({ level_name: '', level_id: '', difficulty: 'Normal', note: '' });
      setShowForm(false);
      setSuccessMsg('Level request submitted successfully! ✓');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setSubmitError(err.message);
    }
    setSubmitLoading(false);
  };

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Level Requests</h1>
          <p className="page-subtitle">Community requests, ranked by date (newest first)</p>
        </div>

        {successMsg && <div className="alert alert-success" style={{ textAlign: 'center', marginBottom: 20 }}>{successMsg}</div>}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>{requests.length} request{requests.length !== 1 ? 's' : ''} total</p>
          {user ? (
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancel' : '+ Submit Request'}
            </button>
          ) : (
            <Link to="/register" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Register to submit</Link>
          )}
        </div>

        {showForm && user && (
          <div className="card" style={{ padding: '28px 24px', marginBottom: 28 }}>
            <h3 style={{ fontSize: 16, color: 'var(--purple-glow)', marginBottom: 20 }}>Submit a Level Request</h3>
            {submitError && <div className="alert alert-error">{submitError}</div>}
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Level Name *</label>
                  <input type="text" placeholder="e.g. Bloodbath" value={form.level_name} onChange={e => setForm({ ...form, level_name: e.target.value })} maxLength={60} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Level ID *</label>
                  <input type="text" placeholder="e.g. 10565740" value={form.level_id} onChange={e => setForm({ ...form, level_id: e.target.value })} maxLength={20} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Difficulty</label>
                <select value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })}>
                  {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Note (optional)</label>
                <textarea placeholder="What should the reviewer know? e.g. 'I'm stuck at 47%...'" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} rows={3} maxLength={300} style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitLoading}>{submitLoading ? 'Sending...' : 'Submit Request'}</button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="card" style={{ padding: '60px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
            <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>No requests yet. Be the first!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {requests.map((req, idx) => <RequestCard key={req.id} request={req} index={idx} user={user} profile={profile} onRefresh={fetchRequests} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function RequestCard({ request, index, user, profile, onRefresh }) {
  const [deleting, setDeleting] = useState(false);
  const isOwner = profile?.username === 'Thebestall';
  const isAuthor = user?.id === request.user_id;

  const handleDelete = async () => {
    if (!window.confirm('Really delete this request?')) return;
    setDeleting(true);
    await supabase.from('level_requests').delete().eq('id', request.id);
    onRefresh();
  };

  const timeAgo = (() => { try { return formatDistanceToNow(new Date(request.created_at), { addSuffix: true }); } catch { return ''; } })();

  return (
    <div className="card" style={{ padding: '20px 22px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ minWidth: 40, height: 40, background: index < 3 ? 'linear-gradient(135deg, var(--purple-accent), var(--purple-bright))' : 'rgba(22,10,53,0.8)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, color: index < 3 ? 'white' : 'var(--text-muted)', border: '1px solid var(--border)', flexShrink: 0 }}>
          #{index + 1}
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
            <h3 style={{ fontFamily: 'Orbitron', fontSize: 15, color: 'var(--text-primary)', fontWeight: 700 }}>{request.level_name}</h3>
            <span className={`badge ${difficultyBadgeClass(request.difficulty)}`}>{request.difficulty}</span>
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--text-muted)' }}>
            <span>🎮 ID: <strong style={{ color: 'var(--text-secondary)' }}>{request.level_id}</strong></span>
            <span>👤 <strong style={{ color: 'var(--text-secondary)' }}>{request.username || 'Unknown'}</strong></span>
            <span>🕐 {timeAgo}</span>
          </div>
          {request.note && (
            <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(5,1,15,0.5)', borderRadius: 6, borderLeft: '3px solid var(--purple-accent)', fontSize: 14, color: 'var(--text-secondary)' }}>
              {request.note}
            </div>
          )}
        </div>
        {(isOwner || isAuthor) && (
          <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: 12 }} onClick={handleDelete} disabled={deleting}>
            {deleting ? '...' : '🗑 Delete'}
          </button>
        )}
      </div>
    </div>
  );
}

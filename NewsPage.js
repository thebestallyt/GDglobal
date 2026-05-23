import React, { useState, useEffect } from 'react';
import { supabase, OWNER_USERNAME } from '../lib/supabase';
import { formatDistanceToNow } from 'date-fns';

export default function NewsPage({ user, profile }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', tag: 'Update' });
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');

  const isOwner = profile?.username === OWNER_USERNAME;

  useEffect(() => {
    fetchPosts();
    const channel = supabase.channel('news-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'news_posts' }, fetchPosts)
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  const fetchPosts = async () => {
    const { data } = await supabase
      .from('news_posts')
      .select('*')
      .order('created_at', { ascending: false });
    setPosts(data || []);
    setLoading(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSubmitLoading(true);
    try {
      if (!form.title.trim() || !form.content.trim()) throw new Error('Title and content are required.');
      const { error: err } = await supabase.from('news_posts').insert({
        title: form.title.trim(),
        content: form.content.trim(),
        tag: form.tag,
        author: OWNER_USERNAME,
      });
      if (err) throw err;
      setForm({ title: '', content: '', tag: 'Update' });
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
    setSubmitLoading(false);
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this post?')) return;
    await supabase.from('news_posts').delete().eq('id', id);
    fetchPosts();
  };

  const tagColors = {
    Update: { bg: 'rgba(34,211,238,0.15)', color: 'var(--teal)', border: 'rgba(34,211,238,0.3)' },
    Event: { bg: 'rgba(251,191,36,0.15)', color: 'var(--star-gold)', border: 'rgba(251,191,36,0.3)' },
    Announcement: { bg: 'rgba(108,53,212,0.2)', color: 'var(--purple-glow)', border: 'rgba(108,53,212,0.4)' },
    Important: { bg: 'rgba(248,113,113,0.15)', color: 'var(--danger)', border: 'rgba(248,113,113,0.3)' },
  };

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">GD News</h1>
          <p className="page-subtitle">Latest news and announcements from the GD Global team</p>
        </div>

        {isOwner && (
          <div style={{ textAlign: 'right', marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancel' : '+ New Post'}
            </button>
          </div>
        )}

        {showForm && isOwner && (
          <div className="card" style={{ padding: '28px 24px', marginBottom: 28 }}>
            <h3 style={{ fontSize: 16, color: 'var(--purple-glow)', marginBottom: 20 }}>Create News Post</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input type="text" placeholder="Post title..." value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} maxLength={100} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Tag</label>
                  <select value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })}>
                    {Object.keys(tagColors).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Content *</label>
                <textarea placeholder="Write your news post..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={6} style={{ resize: 'vertical' }} required />
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitLoading}>
                  {submitLoading ? 'Publishing...' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading news...</div>
        ) : posts.length === 0 ? (
          <div className="card" style={{ padding: '60px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
            <p style={{ color: 'var(--text-muted)' }}>No news yet. Check back soon!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {posts.map(post => {
              const tc = tagColors[post.tag] || tagColors.Update;
              const timeAgo = (() => { try { return formatDistanceToNow(new Date(post.created_at), { addSuffix: true }); } catch { return ''; } })();
              return (
                <div key={post.id} className="card" style={{ padding: '28px 28px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <span style={{
                        padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.1em',
                        background: tc.bg, color: tc.color, border: `1px solid ${tc.border}`
                      }}>{post.tag}</span>
                      <h2 style={{ fontSize: 20, color: 'var(--text-primary)', fontFamily: 'Orbitron', fontWeight: 600 }}>{post.title}</h2>
                    </div>
                    {isOwner && (
                      <button className="btn btn-danger" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => handleDelete(post.id)}>🗑 Delete</button>
                    )}
                  </div>

                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15, whiteSpace: 'pre-wrap', marginBottom: 18 }}>
                    {post.content}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--star-gold), #f59e0b)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 700, color: 'white',
                      border: '2px solid rgba(251,191,36,0.5)',
                      boxShadow: '0 0 8px rgba(251,191,36,0.3)',
                    }}>T</div>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      <strong style={{ color: 'var(--star-gold)' }}>{post.author}</strong>
                      <span className="badge badge-owner" style={{ marginLeft: 6 }}>⭐ Owner</span>
                      <span style={{ marginLeft: 8 }}>· {timeAgo}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

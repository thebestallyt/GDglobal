import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { supabase, OWNER_USERNAME } from '../lib/supabase';
import { formatDistanceToNow } from 'date-fns';

export default function ChatPage({ user, profile }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    const channel = supabase.channel('chat-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages' }, payload => {
        setMessages(prev => [...prev, payload.new]);
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      })
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  useEffect(() => {
    if (!loading) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [loading]);

  const fetchMessages = async () => {
    const { data } = await supabase
      .from('chat_messages')
      .select('*, profiles(username)')
      .order('created_at', { ascending: true })
      .limit(200);
    setMessages(data || []);
    setLoading(false);
    setTimeout(() => bottomRef.current?.scrollIntoView(), 100);
  };

  const handleSend = async e => {
    e.preventDefault();
    if (!input.trim() || sending || !user) return;
    setSending(true);
    const content = input.trim();
    setInput('');
    await supabase.from('chat_messages').insert({
      user_id: user.id,
      content,
      username: profile?.username || 'Unknown',
    });
    setSending(false);
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const getAvatarColor = username => {
    const colors = [
      'linear-gradient(135deg, #6c35d4, #9b59f7)',
      'linear-gradient(135deg, #0891b2, #22d3ee)',
      'linear-gradient(135deg, #059669, #4ade80)',
      'linear-gradient(135deg, #d97706, #fbbf24)',
      'linear-gradient(135deg, #dc2626, #f87171)',
      'linear-gradient(135deg, #7c3aed, #c084fc)',
    ];
    let hash = 0;
    for (let c of (username || '')) hash = c.charCodeAt(0) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'rgba(5,1,15,0.9)',
        borderBottom: '1px solid var(--border)',
        padding: '16px 0',
        backdropFilter: 'blur(20px)',
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px rgba(74,222,128,0.6)' }} />
            <h2 style={{ fontSize: 18, color: 'var(--text-primary)' }}>Global Chat</h2>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>· {messages.length} messages</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 0' }}>
        <div className="container">
          {!user && (
            <div className="card" style={{ padding: '24px', textAlign: 'center', marginBottom: 20 }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
                You must be logged in to chat.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <Link to="/login" className="btn btn-secondary" style={{ textDecoration: 'none', fontSize: 14 }}>Login</Link>
                <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none', fontSize: 14 }}>Register</Link>
              </div>
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading messages...</div>
          ) : messages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
              <p style={{ color: 'var(--text-muted)' }}>No messages yet. Say hello!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {messages.map((msg, i) => {
                const uname = msg.username || msg.profiles?.username || 'Unknown';
                const isOwnerMsg = uname === OWNER_USERNAME;
                const isMine = user?.id === msg.user_id;
                const showHeader = i === 0 || messages[i - 1]?.user_id !== msg.user_id;
                const timeAgo = (() => { try { return formatDistanceToNow(new Date(msg.created_at), { addSuffix: true }); } catch { return ''; } })();

                return (
                  <div key={msg.id} style={{
                    display: 'flex',
                    gap: 10,
                    padding: '4px 0',
                    flexDirection: isMine ? 'row-reverse' : 'row',
                    alignItems: 'flex-end',
                  }}>
                    {showHeader && !isMine ? (
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                        background: isOwnerMsg ? 'linear-gradient(135deg, #f59e0b, #fbbf24)' : getAvatarColor(uname),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 13, fontWeight: 700, color: 'white',
                        border: isOwnerMsg ? '2px solid rgba(251,191,36,0.6)' : '2px solid var(--border)',
                        boxShadow: isOwnerMsg ? '0 0 10px rgba(251,191,36,0.4)' : 'none',
                      }}>
                        {uname[0].toUpperCase()}
                      </div>
                    ) : (
                      !isMine && <div style={{ width: 32 }} />
                    )}

                    <div style={{ maxWidth: '70%' }}>
                      {showHeader && (
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4,
                          flexDirection: isMine ? 'row-reverse' : 'row',
                        }}>
                          <span style={{
                            fontSize: 12, fontWeight: 700,
                            color: isOwnerMsg ? 'var(--star-gold)' : isMine ? 'var(--purple-glow)' : 'var(--text-secondary)',
                          }}>{uname}</span>
                          {isOwnerMsg && <span className="badge badge-owner" style={{ fontSize: 10 }}>⭐ Owner</span>}
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{timeAgo}</span>
                        </div>
                      )}
                      <div style={{
                        padding: '8px 14px',
                        borderRadius: isMine ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                        background: isMine
                          ? 'linear-gradient(135deg, var(--purple-accent), var(--purple-bright))'
                          : isOwnerMsg
                            ? 'rgba(251,191,36,0.1)'
                            : 'var(--card-bg)',
                        border: isMine ? 'none' : `1px solid ${isOwnerMsg ? 'rgba(251,191,36,0.3)' : 'var(--border)'}`,
                        fontSize: 14,
                        color: 'var(--text-primary)',
                        lineHeight: 1.5,
                        wordBreak: 'break-word',
                        boxShadow: isMine ? '0 2px 12px rgba(108,53,212,0.3)' : 'none',
                      }}>
                        {msg.content}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      {user && (
        <div style={{
          background: 'rgba(5,1,15,0.95)',
          borderTop: '1px solid var(--border)',
          padding: '16px 0',
          backdropFilter: 'blur(20px)',
        }}>
          <div className="container">
            <form onSubmit={handleSend} style={{ display: 'flex', gap: 12 }}>
              <input
                type="text"
                placeholder="Type a message... (Enter to send)"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={500}
                style={{ flex: 1 }}
                autoFocus
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '10px 20px', flexShrink: 0 }} disabled={sending || !input.trim()}>
                {sending ? '...' : 'Send ➤'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

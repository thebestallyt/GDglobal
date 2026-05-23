import React from 'react';

export default function ImpressumPage() {
  return (
    <div className="page-content">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header">
          <h1 className="page-title">Legal Notice (Impressum)</h1>
          <p className="page-subtitle">Required information under German law (§5 TMG)</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 60 }}>
       <Section title="Operator / Anbieter">
            <p>This website is a private, non-commercial hobby project.</p>
            <p>Not affiliated with RobTop Games AB.</p>
            <InfoRow label="Discord" value="Thebestall1" />
            <InfoRow label="Discord Server" value="coming soon" />
          </Section>

          <Section title="Platform Information">
            <InfoRow label="Website" value="GD Global" />
            <InfoRow label="Purpose" value="Community platform for Geometry Dash level requests, news, and chat." />
            <InfoRow label="Language" value="English / German" />
            <InfoRow label="Target Audience" value="Geometry Dash players worldwide" />
          </Section>

          <Section title="Disclaimer of Liability">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15 }}>
              The contents of this website have been created with great care. However, we cannot guarantee the accuracy,
              completeness or timeliness of the content. As a service provider we are responsible for our own content on
              these pages according to general law. We are not obligated to monitor transmitted or stored third-party
              information.
            </p>
          </Section>

          <Section title="User-Generated Content">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15 }}>
              Users are solely responsible for the content they post (level requests, chat messages). Offensive,
              illegal, or harmful content may be deleted without notice. The operator reserves the right to ban
              accounts that violate community guidelines.
            </p>
          </Section>

          <Section title="Copyright">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15 }}>
              Geometry Dash is a registered trademark of RobTop Games. GD Global is a fan-made, non-commercial
              community site and is not affiliated with or endorsed by RobTop Games AB.
            </p>
          </Section>

          <Section title="Privacy Policy (Datenschutz)">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15, marginBottom: 12 }}>
              We collect the following personal data when you register:
            </p>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: 2, fontSize: 15, paddingLeft: 20 }}>
              <li>Email address (for authentication only)</li>
              <li>Username (publicly visible)</li>
              <li>Content you post (requests, messages)</li>
              <li>Timestamps of your activity</li>
            </ul>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15, marginTop: 12 }}>
              Data is stored securely via Supabase (EU data centers). We do not sell your data to third parties.
              You can request deletion of your account and data at any time by contacting the email above.
              This site uses no tracking cookies or analytics.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15, marginTop: 12 }}>
              <strong style={{ color: 'var(--text-primary)' }}>Legal basis:</strong> Art. 6 para. 1 lit. b GDPR
              (contractual relationship) and Art. 6 para. 1 lit. f GDPR (legitimate interest in operating the platform).
            </p>
          </Section>

          <Section title="Dispute Resolution">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15 }}>
              The European Commission provides a platform for online dispute resolution (ODR):
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer"
                style={{ color: 'var(--purple-glow)', marginLeft: 6 }}>
                ec.europa.eu/consumers/odr
              </a>
              <br />
              We are not obligated nor willing to participate in dispute resolution proceedings before a consumer
              arbitration board, as this is a non-commercial platform.
            </p>
          </Section>
<div style={{
            padding: '16px 20px',
            background: 'rgba(108,53,212,0.1)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            fontSize: 13,
            color: 'var(--text-muted)',
            textAlign: 'center',
          }}>
            This is a private, non-commercial fan site. Not affiliated with RobTop Games AB.
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="card" style={{ padding: '24px 28px' }}>
      <h2 style={{ fontSize: 16, color: 'var(--purple-glow)', marginBottom: 16, fontFamily: 'Orbitron', fontWeight: 600 }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
      <span style={{ minWidth: 120, fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
      <span style={{ fontSize: 15, color: 'var(--text-secondary)', flex: 1 }}>{value}</span>
    </div>
  );
}

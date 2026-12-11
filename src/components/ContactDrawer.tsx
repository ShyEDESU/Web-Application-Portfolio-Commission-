import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send, X } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const SCOPES = [
  'Motion Graphics & VFX',
  'Video Editing & Cuts',
  '3D Animation (Blender)',
  'Digital Artwork & Cover Art',
];

const TIMELINES = ['2–4 Weeks', '1–2 Months', 'Ongoing / Flexible'];

export function ContactDrawer({ open, onClose, onNotify }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Motion Graphics & VFX']);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${ARTIST_PROFILE.email} to clipboard`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Email: ${ARTIST_PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !brief.trim()) {
      setError('Please fill in your name, a valid email address, and a short project brief.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Inquiry prepared — thank you for reaching out.');
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="contact-drawer">
        <div className="drawer-head">
          <div>
            <div className="section-kicker" style={{ marginBottom: '0.2rem' }}>
              Commission &amp; Collaboration
            </div>
            <h2 id="contact-drawer-title" style={{ fontSize: '1.35rem' }}>
              Start a Project
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close contact drawer"
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '0.8rem 0.95rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
          }}
        >
          <div>
            <div className="spec-label">Direct Studio Email</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem' }}>
              {ARTIST_PROFILE.email}
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyEmail}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div className="spec-label">Social Channels</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {ARTIST_PROFILE.socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="choice-chip"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                title={`${s.label} (${s.note})`}
              >
                <SocialIcon platform={s.platform} size={13} />
                <span>{s.label}</span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>

        {submitted ? (
          <div
            style={{
              padding: '1.4rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(94, 234, 212, 0.35)',
              background: 'var(--accent-mint-dim)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <h3 style={{ color: 'var(--accent-mint)' }}>Brief Logged</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              Thanks, <strong>{name}</strong>. Your {selectedScopes.join(', ') || 'multimedia'} inquiry
              for a <strong>{timeline}</strong> timeline is ready. You can also send directly via{' '}
              <a
                href={`mailto:${ARTIST_PROFILE.email}?subject=${encodeURIComponent(
                  `Project Inquiry from ${name}`
                )}&body=${encodeURIComponent(
                  `Disciplines: ${selectedScopes.join(', ')}\nTimeline: ${timeline}\n\n${brief}`
                )}`}
                style={{ color: 'var(--accent-mint)', textDecoration: 'underline' }}
              >
                your email client
              </a>
              .
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setBrief('');
              }}
            >
              Send Another Brief
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}
            noValidate
          >
            <div className="form-field">
              <span className="form-label">Medium / Scope</span>
              <div className="chip-select-group">
                {SCOPES.map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    className={`choice-chip ${selectedScopes.includes(scope) ? 'selected' : ''}`}
                    onClick={() => toggleScope(scope)}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <span className="form-label">Estimated Timeline</span>
              <div className="chip-select-group">
                {TIMELINES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`choice-chip ${timeline === item ? 'selected' : ''}`}
                    onClick={() => setTimeline(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Name / Studio
              </label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                placeholder="alex@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-brief" className="form-label">
                Project Brief
              </label>
              <textarea
                id="contact-brief"
                rows={4}
                className="form-textarea"
                placeholder="Tell me about the concept, exhibition/platform, and mood..."
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
              />
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.25rem' }}>
              <Send size={15} />
              <span>Prepare Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

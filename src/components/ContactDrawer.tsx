import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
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
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const formattedBriefText = [
    `Project Inquiry for ${ARTIST_PROFILE.name}`,
    `From: ${name.trim()} (${email.trim()})`,
    `Scope: ${selectedScopes.join(', ') || 'General Multimedia'}`,
    `Timeline: ${timeline}`,
    '',
    'Brief:',
    brief.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${ARTIST_PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${name.trim() || 'New Client'}`
  )}&body=${encodeURIComponent(formattedBriefText)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.email);
      setCopiedEmail(true);
      onNotify(`Copied ${ARTIST_PROFILE.email} to clipboard`);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(`Email: ${ARTIST_PROFILE.email}`);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBriefText);
      setCopiedBrief(true);
      onNotify('Formatted brief copied — ready to paste into DM or email');
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      onNotify('Select and copy the brief text manually.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name or studio.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!brief.trim()) {
      setError('Please include a short description of your project.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Inquiry ready — send via email app or copy for DM.');
  };

  return (
    <div
      className={`drawer-backdrop ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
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

        <div className="drawer-email-box">
          <div>
            <div className="spec-label">Direct Studio Email</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem' }}>
              {ARTIST_PROFILE.email}
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyEmail}>
            {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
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
                className="choice-chip social-chip"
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
          <div className="inquiry-success-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <h3 style={{ color: 'var(--accent-mint)' }}>Inquiry Ready to Send</h3>
              <span className="tag-chip">{timeline}</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Send this brief directly in your email app or copy it to DM CJ on Instagram:
            </p>

            <pre className="inquiry-preview-box">{formattedBriefText}</pre>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              <a href={mailtoHref} className="btn btn-primary btn-sm">
                <Mail size={14} />
                <span>Open in Email App</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyBrief}
              >
                {copiedBrief ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedBrief ? 'Brief Copied' : 'Copy Brief for DM'}</span>
              </button>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
              onClick={() => {
                setSubmitted(false);
                setCopiedBrief(false);
              }}
            >
              Edit Inquiry Details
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
                {SCOPES.map((scope) => {
                  const isSelected = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      aria-pressed={isSelected}
                      className={`choice-chip ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleScope(scope)}
                    >
                      {isSelected && <Check size={12} />}
                      <span>{scope}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-field">
              <span className="form-label">Estimated Timeline</span>
              <div className="chip-select-group">
                {TIMELINES.map((item) => {
                  const isSelected = timeline === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isSelected}
                      className={`choice-chip ${isSelected ? 'selected' : ''}`}
                      onClick={() => setTimeline(item)}
                    >
                      {isSelected && <Check size={12} />}
                      <span>{item}</span>
                    </button>
                  );
                })}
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
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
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
                placeholder="Tell me about the concept, video/artwork style, and references..."
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (error) setError('');
                }}
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.25rem' }}>
              <Send size={15} />
              <span>Prepare &amp; Send Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

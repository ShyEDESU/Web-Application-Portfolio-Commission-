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
  const [contactHandle, setContactHandle] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Motion Graphics & VFX']);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const hasEmail = Boolean(ARTIST_PROFILE.email?.trim());
  const instagramChannels = ARTIST_PROFILE.socials.filter((s) => s.platform === 'instagram');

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
    `From: ${name.trim()} (${contactHandle.trim()})`,
    `Scope: ${selectedScopes.join(', ') || 'General Multimedia'}`,
    `Timeline: ${timeline}`,
    '',
    'Brief:',
    brief.trim(),
  ].join('\n');

  const mailtoHref = hasEmail
    ? `mailto:${ARTIST_PROFILE.email}?subject=${encodeURIComponent(
        `Project Inquiry — ${name.trim() || 'New Client'}`
      )}&body=${encodeURIComponent(formattedBriefText)}`
    : '';

  const handleCopyEmail = async () => {
    if (!ARTIST_PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.email);
      setCopiedEmail(true);
      onNotify(`Copied ${ARTIST_PROFILE.email} to clipboard`);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(`Email: ${ARTIST_PROFILE.email}`);
    }
  };

  const handleCopyBrief = async (silent = false) => {
    try {
      await navigator.clipboard.writeText(formattedBriefText);
      setCopiedBrief(true);
      if (!silent) {
        onNotify('Formatted brief copied — ready to paste into DM');
      }
      window.setTimeout(() => setCopiedBrief(false), 2500);
      return true;
    } catch {
      if (!silent) {
        onNotify('Select and copy the brief text manually.');
      }
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name or studio.');
      return;
    }
    if (!contactHandle.trim()) {
      setError('Please enter your Instagram @handle or email so CJ can reply.');
      return;
    }
    if (!brief.trim()) {
      setError('Please include a short description of your project.');
      return;
    }
    setError('');
    setSubmitted(true);
    const copied = await handleCopyBrief(true);
    onNotify(
      copied
        ? 'Brief copied! Pick an Instagram channel below to paste & DM.'
        : 'Brief ready — send via Instagram DM.'
    );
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

        {hasEmail && (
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
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div className="spec-label">
            {hasEmail ? 'Social Channels' : 'Direct DM Channels · Fastest Reply'}
          </div>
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
              <h3 style={{ color: 'var(--accent-mint)' }}>
                {copiedBrief ? 'Brief Copied for DM' : 'Brief Ready to Send'}
              </h3>
              <span className="tag-chip">{timeline}</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Your brief is formatted and copied. Open one of CJ&apos;s Instagram accounts below and paste it directly in DM:
            </p>

            <pre className="inquiry-preview-box">{formattedBriefText}</pre>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {instagramChannels.map((ig) => (
                <a
                  key={ig.href}
                  href={ig.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary btn-sm"
                >
                  <SocialIcon platform="instagram" size={14} />
                  <span>DM {ig.handle}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}

              {hasEmail && (
                <a href={mailtoHref} className="btn btn-secondary btn-sm">
                  <Mail size={14} />
                  <span>Open Email App</span>
                </a>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => void handleCopyBrief(false)}
              >
                {copiedBrief ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedBrief ? 'Copied' : 'Copy Brief'}</span>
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
              <label htmlFor="contact-handle" className="form-label">
                Your @Handle or Email
              </label>
              <input
                id="contact-handle"
                type="text"
                className="form-input"
                placeholder="@alex.edits or alex@studio.com"
                value={contactHandle}
                onChange={(e) => {
                  setContactHandle(e.target.value);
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
              <span>Copy Brief &amp; Open DM</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

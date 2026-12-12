import { useState } from 'react';
import { Mail, Menu, Pause, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolio';
import type { AudioStateSnapshot } from '../engines/audioEngine';

interface HeaderProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  audioState: AudioStateSnapshot;
  onToggleAudio: () => void;
  onOpenPlayingTrack: () => void;
  onOpenContact: () => void;
}

export function Header({
  motionEnabled,
  onToggleMotion,
  sfxEnabled,
  onToggleSfx,
  audioState,
  onToggleAudio,
  onOpenPlayingTrack,
  onOpenContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="CJ Studio home">
          <span className="brand-badge">
            <img
              src={ARTIST_PROFILE.logoUrl}
              alt={`${ARTIST_PROFILE.name} emblem`}
              className="brand-logo-img"
            />
          </span>
          <span className="brand-text">
            {ARTIST_PROFILE.name}{' '}
            <span className="brand-sub">/ MULTIMEDIA</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#work" className="nav-link">
            Works
          </a>
          <a href="#about" className="nav-link">
            Practice
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <div className="header-actions">
          {audioState.trackTitle && (
            <div className="now-playing-pill" role="region" aria-label="Audio playback control">
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={audioState.isPlaying ? 'Pause audio' : 'Resume audio'}
                style={{ display: 'inline-flex', color: 'var(--accent-amber)' }}
              >
                {audioState.isPlaying ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <button
                type="button"
                className="now-playing-title"
                onClick={onOpenPlayingTrack}
                title={`Open ${audioState.trackTitle}`}
              >
                {audioState.trackTitle}
              </button>
              <span className={`eq-bars ${audioState.isPlaying ? '' : 'paused'}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSfx}
            title={sfxEnabled ? 'Mute UI click sounds' : 'Enable UI click sounds'}
            aria-label={sfxEnabled ? 'Mute UI click sounds' : 'Enable UI click sounds'}
            aria-pressed={sfxEnabled}
            data-sfx-toggle="true"
            style={{ color: sfxEnabled ? 'var(--accent-mint)' : 'var(--text-muted)' }}
          >
            {sfxEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleMotion}
            title={motionEnabled ? 'Pause ambient canvas motion' : 'Enable ambient canvas motion'}
            aria-label={motionEnabled ? 'Pause ambient canvas motion' : 'Enable ambient canvas motion'}
            aria-pressed={motionEnabled}
            style={{ color: motionEnabled ? 'var(--accent-mint)' : 'var(--text-muted)' }}
          >
            <Sparkles size={16} />
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm header-inquire-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
          >
            <Mail size={14} />
            <span className="header-inquire-label">Inquire</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav-panel" aria-label="Mobile navigation">
          <div className="container mobile-nav-links">
            <a
              href="#work"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Selected Works
            </a>
            <a
              href="#about"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Practice &amp; Skillsets
            </a>
            <a
              href="#contact"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact &amp; Channels
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <div className="footer-brand">
              <span className="brand-badge">
                <img
                  src={ARTIST_PROFILE.logoUrl}
                  alt={`${ARTIST_PROFILE.name} emblem`}
                  className="brand-logo-img"
                />
              </span>
              <div>
                <div className="footer-brand-name">{ARTIST_PROFILE.name}</div>
                <div className="footer-brand-role">{ARTIST_PROFILE.title}</div>
              </div>
            </div>

            <p className="footer-summary">
              Motion graphics, VFX, 3D animation, digital artworks, and edits
              crafted with Adobe After Effects, Photoshop, Premiere, and Blender.
            </p>

            <div className="footer-availability">
              <span className="status-dot" aria-hidden="true" />
              <span>{ARTIST_PROFILE.availability}</span>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <ul className="footer-nav-list">
              <li>
                <a href="#top" className="footer-nav-link">
                  Overview
                </a>
              </li>
              <li>
                <a href="#work" className="footer-nav-link">
                  Selected Works
                </a>
              </li>
              <li>
                <a href="#about" className="footer-nav-link">
                  About &amp; Skillsets
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="footer-nav-link"
                >
                  Commission a Project
                </button>
              </li>
              {ARTIST_PROFILE.email && (
                <li>
                  <a
                    href={`mailto:${ARTIST_PROFILE.email}`}
                    className="footer-nav-link footer-email-link"
                  >
                    <Mail size={13} aria-hidden="true" />
                    <span>{ARTIST_PROFILE.email}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Social Channels</div>
            <div className="footer-social-list">
              {ARTIST_PROFILE.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-social-item"
                  data-tone={s.tone}
                >
                  <span className="footer-social-icon">
                    <SocialIcon platform={s.platform} size={15} />
                  </span>
                  <span className="footer-social-text">
                    <span className="footer-social-label">{s.label}</span>
                    <span className="footer-social-note">
                      {s.handle} · {s.note}
                    </span>
                  </span>
                  <ArrowUpRight size={13} className="footer-social-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {ARTIST_PROFILE.name} — Motion Graphics,
            VFX, 3D Animation &amp; Artworks.
          </div>
          <a href="#top" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

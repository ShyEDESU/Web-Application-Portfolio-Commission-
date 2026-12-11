import { ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SocialIcon } from './SocialIcon';

export function AboutSection() {
  return (
    <section id="about" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="about-grid">
          <div>
            <Reveal>
              <div className="section-kicker">Practice &amp; Approach</div>
              <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
                Designing dark spaces that respond to presence.
              </h2>
            </Reveal>

            <Reveal delayMs={50}>
              <div className="artist-identity">
                <img
                  src={ARTIST_PROFILE.logoUrl}
                  alt={ARTIST_PROFILE.name}
                  className="artist-identity-avatar"
                />
                <div>
                  <div className="artist-identity-name">{ARTIST_PROFILE.name}</div>
                  <div className="artist-identity-meta">
                    {ARTIST_PROFILE.title} · {ARTIST_PROFILE.location}
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="about-bio">
              {ARTIST_PROFILE.bio.map((paragraph, idx) => (
                <Reveal key={idx} delayMs={80 + idx * 90}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={240}>
              <div className="section-kicker" style={{ marginBottom: '0.75rem' }}>
                Software &amp; Skillsets
              </div>
              <div className="toolkit-wrap">
                {ARTIST_PROFILE.toolkit.map((tool) => (
                  <span key={tool} className="toolkit-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="about-right-stack">
            <div>
              <Reveal>
                <div className="section-kicker" style={{ marginBottom: '0.85rem' }}>
                  Disciplines &amp; Craft
                </div>
              </Reveal>
              <div className="capabilities-grid">
                {ARTIST_PROFILE.capabilities.map((cap, idx) => (
                  <Reveal key={cap.title} delayMs={idx * 70}>
                    <article className="capability-card">
                      <div className="capability-card-top">
                        <span className="capability-index">0{idx + 1}</span>
                        <span className="capability-tool">{cap.software}</span>
                      </div>
                      <h3>{cap.title}</h3>
                      <p>{cap.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delayMs={180}>
              <div className="section-kicker" style={{ marginBottom: '0.75rem' }}>
                Channels &amp; Socials
              </div>
              <div className="social-links-grid" style={{ marginTop: 0 }}>
                {ARTIST_PROFILE.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="social-link-card"
                    data-tone={social.tone}
                  >
                    <div className="social-link-main">
                      <span className="social-icon-badge">
                        <SocialIcon platform={social.platform} size={18} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="social-link-title">{social.label}</div>
                        <div className="social-link-meta">
                          {social.handle} · {social.note}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="social-link-arrow" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

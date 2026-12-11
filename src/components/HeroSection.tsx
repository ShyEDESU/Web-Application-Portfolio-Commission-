import { ArrowDownRight, Mail, Play } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolio';
import { HeroCanvas } from './HeroCanvas';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  motionEnabled: boolean;
  onWatchFeatured: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  motionEnabled,
  onWatchFeatured,
  onOpenContact,
}: HeroSectionProps) {
  return (
    <section id="top" className="hero-section">
      <HeroCanvas motionEnabled={motionEnabled} />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-content">
        <Reveal delayMs={0}>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{ARTIST_PROFILE.availability}</span>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <h1 className="hero-title">
            Sound, code &amp;{' '}
            <span className="hero-title-accent">nocturnal motion</span> built to
            be touched.
          </h1>
        </Reveal>

        <Reveal delayMs={160}>
          <p className="hero-lead">{ARTIST_PROFILE.tagline}</p>
        </Reveal>

        <Reveal delayMs={240}>
          <div className="hero-cta-row">
            <a href="#work" className="btn btn-primary">
              <span>Explore Works</span>
              <ArrowDownRight size={16} />
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onWatchFeatured}
            >
              <Play size={15} />
              <span>Watch Featured Edit</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onOpenContact}
            >
              <Mail size={15} />
              <span>Start a Project</span>
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={320}>
          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <strong>Focus:</strong> Motion Graphics · Edits · 3D · Digital Art
            </div>
            <div className="hero-meta-item">
              <strong>Software:</strong> After Effects · Premiere · Photoshop · Blender
            </div>
            <div className="hero-meta-item">
              <strong>Hint:</strong> Move cursor across backdrop to disturb field
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

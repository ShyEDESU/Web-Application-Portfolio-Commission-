import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { audioEngine, type AudioStateSnapshot } from '../engines/audioEngine';
import type { ProjectItem } from '../types/portfolio';
import { AudioVisualizerPlayer } from './AudioVisualizerPlayer';
import { GenerativeStage } from './GenerativeStage';
import { VideoPlayer } from './VideoPlayer';
import { VisualInspector } from './VisualInspector';

interface MediaModalProps {
  project: ProjectItem | null;
  audioState: AudioStateSnapshot;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MediaModal({
  project,
  audioState,
  onClose,
  onPrev,
  onNext,
}: MediaModalProps) {
  useEffect(() => {
    if (!project) return;
    if (project.videoUrl) {
      audioEngine.pause();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="studio-modal">
        <div className="modal-topbar">
          <div className="modal-meta-head">
            <span className="tag-chip">#{project.id}</span>
            <span className="tag-chip">{project.discipline.toUpperCase()}</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {project.durationOrFormat}
            </span>
          </div>

          <div className="modal-nav-group">
            {PROJECTS.length > 1 && (
              <>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onPrev}
                  aria-label="Previous work"
                  title="Previous (←)"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onNext}
                  aria-label="Next work"
                  title="Next (→)"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close modal"
              title="Close (Esc)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="modal-scroll-body">
          <div className="modal-stage-area">
            {project.discipline === 'audio' && (
              <AudioVisualizerPlayer project={project} audioState={audioState} />
            )}
            {project.videoUrl ? (
              <VideoPlayer src={project.videoUrl} title={project.title} />
            ) : (
              (project.discipline === 'interactive' || project.discipline === 'motion') &&
              project.generative && <GenerativeStage config={project.generative} />
            )}
            {project.discipline === 'visual' && project.frames && (
              <VisualInspector frames={project.frames} />
            )}
          </div>

          <div className="modal-details-grid">
            <div>
              <h2 id="modal-project-title" className="modal-title">
                {project.title}
              </h2>
              <p className="modal-subtitle">{project.subtitle}</p>
              <p className="modal-copy">{project.description}</p>
              <p className="modal-copy" style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                <strong style={{ color: 'var(--text-secondary)' }}>Studio Notes:</strong>{' '}
                {project.processNotes}
              </p>
              <div className="card-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="spec-list" aria-label="Project specifications">
              <div className="spec-row">
                <span className="spec-label">Role</span>
                <span className="spec-value">{project.role}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Client / Context</span>
                <span className="spec-value">{project.client}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Year</span>
                <span className="spec-value">{project.year}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Stack &amp; Medium</span>
                <span className="spec-value">{project.tools.join(' · ')}</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowUpRight, Headphones, Layers, Play, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectPreviewArt } from './ArtworkPlates';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  featuredSingle?: boolean;
}

const DISCIPLINE_LABELS: Record<ProjectItem['discipline'], string> = {
  interactive: 'Interactive',
  audio: 'Audio',
  motion: 'Motion',
  visual: 'Visual',
};

function DisciplineIcon({ discipline }: { discipline: ProjectItem['discipline'] }) {
  switch (discipline) {
    case 'interactive':
      return <Sparkles size={12} />;
    case 'audio':
      return <Headphones size={12} />;
    case 'motion':
      return <Play size={12} />;
    case 'visual':
      return <Layers size={12} />;
  }
}

export function ProjectCard({ project, onSelect, featuredSingle = false }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={`project-card ${featuredSingle ? 'featured-single' : ''}`}
      onClick={() => onSelect(project)}
      aria-label={`Open ${project.title} (${DISCIPLINE_LABELS[project.discipline]})`}
    >
      <div className="card-preview">
        <ProjectPreviewArt project={project} />

        <div className="card-badge-row">
          <span className="card-chip">
            <DisciplineIcon discipline={project.discipline} />
            <span>{DISCIPLINE_LABELS[project.discipline]}</span>
          </span>
          <span className="card-chip">{project.year}</span>
        </div>

        <span className="card-open-hint">
          <span>{project.videoUrl ? 'Play Video' : 'Inspect'}</span>
          <ArrowUpRight size={13} />
        </span>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{project.title}</h3>
          <span className="card-index">#{project.id}</span>
        </div>
        <p className="card-subtitle">{project.subtitle}</p>
        {featuredSingle && (
          <p className="card-featured-desc">{project.description}</p>
        )}
        <div className="card-tags">
          {project.tags.slice(0, featuredSingle ? 4 : 3).map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

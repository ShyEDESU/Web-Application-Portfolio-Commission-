import { useEffect, useMemo, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { DISCIPLINES, PROJECTS } from '../data/portfolio';
import type { DisciplineId, ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';

interface WorkArchiveProps {
  activeDiscipline: DisciplineId;
  onChangeDiscipline: (id: DisciplineId) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkArchive({
  activeDiscipline,
  onChangeDiscipline,
  searchQuery,
  onChangeSearch,
  onSelectProject,
}: WorkArchiveProps) {
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (e.key === '/' && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const disciplineCounts = useMemo(() => {
    const counts: Record<DisciplineId, number> = {
      all: PROJECTS.length,
      interactive: 0,
      audio: 0,
      motion: 0,
      visual: 0,
    };
    PROJECTS.forEach((p) => {
      counts[p.discipline] += 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesDiscipline =
        activeDiscipline === 'all' || project.discipline === activeDiscipline;
      if (!matchesDiscipline) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.discipline,
        project.client,
        ...project.tags,
        ...project.tools,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeDiscipline, searchQuery]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header">
          <Reveal>
            <div>
              <div className="section-kicker">Selected Works · 2026</div>
              <h2 className="section-title">Motion &amp; Visual Showcase</h2>
            </div>
          </Reveal>
          <Reveal delayMs={90}>
            <p className="section-subtitle">
              Click any showcase card to launch the Studio Player and view
              production details.
            </p>
          </Reveal>
        </div>

        {PROJECTS.length > 1 && (
          <Reveal delayMs={120}>
            <div className="archive-controls">
              <div className="filter-pills" role="tablist" aria-label="Filter works by medium">
                {DISCIPLINES.filter(
                  (disc) => disc.id === 'all' || disciplineCounts[disc.id] > 0
                ).map((disc) => (
                  <button
                    key={disc.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDiscipline === disc.id}
                    className={`filter-pill ${activeDiscipline === disc.id ? 'active' : ''}`}
                    onClick={() => onChangeDiscipline(disc.id)}
                  >
                    <span>{disc.label}</span>
                    <span className="filter-count">{disciplineCounts[disc.id]}</span>
                  </button>
                ))}
              </div>

              <div className="search-box">
                <Search size={15} className="search-icon" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  className="search-input"
                  placeholder="Search titles, tools, tags..."
                  value={searchQuery}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  aria-label="Search portfolio works"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => onChangeSearch('')}
                    aria-label="Clear search"
                    className="search-kbd"
                    style={{ cursor: 'pointer', display: 'inline-flex' }}
                  >
                    <X size={12} />
                  </button>
                ) : (
                  <span className="search-kbd" aria-hidden="true">
                    /
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {filteredProjects.length > 0 ? (
          <div className={`work-grid ${filteredProjects.length === 1 ? 'single-item' : ''}`}>
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={Math.min(idx * 55, 220)}>
                <ProjectCard
                  project={project}
                  onSelect={onSelectProject}
                  featuredSingle={filteredProjects.length === 1}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              No works matched <strong>“{searchQuery}”</strong> in this category.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onChangeDiscipline('all');
                onChangeSearch('');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactDrawer } from './components/ContactDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MediaModal } from './components/MediaModal';
import { Reveal } from './components/Reveal';
import { WorkArchive } from './components/WorkArchive';
import { PROJECTS } from './data/portfolio';
import { audioEngine, type AudioStateSnapshot } from './engines/audioEngine';
import { sfxEngine } from './engines/sfxEngine';
import type { DisciplineId, ProjectItem } from './types/portfolio';

function parseHashProject(): ProjectItem | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#work/')) return null;
  const slug = hash.slice('#work/'.length);
  return PROJECTS.find((p) => p.slug === slug) ?? null;
}

export function App() {
  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('cj-ui-sfx') !== 'false';
  });
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() =>
    parseHashProject()
  );
  const [contactOpen, setContactOpen] = useState(false);
  const [audioState, setAudioState] = useState<AudioStateSnapshot>(() =>
    audioEngine.getSnapshot()
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    return audioEngine.subscribe(setAudioState);
  }, []);

  useEffect(() => {
    sfxEngine.setEnabled(sfxEnabled);
    try {
      window.localStorage.setItem('cj-ui-sfx', String(sfxEnabled));
    } catch {
      // Ignore storage failures in private browsing
    }
  }, [sfxEnabled]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Let the SFX toggle button handle its own feedback cleanly
      if (target.closest('[data-sfx-toggle="true"]')) return;
      // Avoid playing click SFX directly over active video playback surface
      if (target.closest('.studio-video-element')) return;

      const isInteractive = Boolean(
        target.closest('button, a, input, textarea, select, [role="tab"], [role="button"]')
      );
      sfxEngine.playClick(isInteractive);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(parseHashProject());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const openProject = useCallback((project: ProjectItem) => {
    sfxEngine.playOpen();
    setSelectedProject(project);
    window.history.replaceState(null, '', `#work/${project.slug}`);
  }, []);

  const closeProject = useCallback(() => {
    sfxEngine.playClose();
    setSelectedProject(null);
    if (window.location.hash.startsWith('#work/')) {
      window.history.replaceState(null, '', '#work');
    }
  }, []);

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return PROJECTS.findIndex((p) => p.slug === selectedProject.slug);
  }, [selectedProject]);

  const handlePrevProject = useCallback(() => {
    if (selectedIndex < 0) return;
    const prev = PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length];
    openProject(prev);
  }, [selectedIndex, openProject]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex < 0) return;
    const next = PROJECTS[(selectedIndex + 1) % PROJECTS.length];
    openProject(next);
  }, [selectedIndex, openProject]);

  const handleWatchFeatured = () => {
    const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
    if (featured) openProject(featured);
  };

  const handleToggleHeaderAudio = () => {
    if (!audioState.trackSlug) return;
    if (audioState.isPlaying) audioEngine.pause();
    else audioEngine.play();
  };

  const handleOpenPlayingTrack = () => {
    if (!audioState.trackSlug) return;
    const match = PROJECTS.find((p) => p.slug === audioState.trackSlug);
    if (match) openProject(match);
  };

  return (
    <>
      <Header
        motionEnabled={motionEnabled}
        onToggleMotion={() => {
          setMotionEnabled((prev) => {
            const next = !prev;
            showToast(next ? 'Ambient backdrop motion enabled' : 'Ambient backdrop motion paused');
            return next;
          });
        }}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => {
          setSfxEnabled((prev) => {
            const next = !prev;
            sfxEngine.setEnabled(next);
            if (next) sfxEngine.playOpen();
            showToast(next ? 'UI click sounds enabled' : 'UI click sounds muted');
            return next;
          });
        }}
        audioState={audioState}
        onToggleAudio={handleToggleHeaderAudio}
        onOpenPlayingTrack={handleOpenPlayingTrack}
        onOpenContact={() => {
          sfxEngine.playOpen();
          setContactOpen(true);
        }}
      />

      <main>
        <HeroSection
          motionEnabled={motionEnabled}
          onWatchFeatured={handleWatchFeatured}
          onOpenContact={() => {
            sfxEngine.playOpen();
            setContactOpen(true);
          }}
        />

        <WorkArchive
          activeDiscipline={activeDiscipline}
          onChangeDiscipline={setActiveDiscipline}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          onSelectProject={openProject}
        />

        <AboutSection />

        <section id="contact" className="section">
          <div className="container">
            <Reveal>
              <div className="contact-banner">
                <div>
                  <div className="section-kicker">Available for Collaborations</div>
                  <h2>Let&apos;s build something atmospheric.</h2>
                  <p>
                    Commission motion graphics, VFX, 3D animation, custom video edits,
                    or digital artwork for releases, channels, and creative projects.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      sfxEngine.playOpen();
                      setContactOpen(true);
                    }}
                  >
                    <span>Open Commission Brief</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer
        onOpenContact={() => {
          sfxEngine.playOpen();
          setContactOpen(true);
        }}
      />

      <MediaModal
        project={selectedProject}
        audioState={audioState}
        onClose={closeProject}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />

      <ContactDrawer
        open={contactOpen}
        onClose={() => {
          sfxEngine.playClose();
          setContactOpen(false);
        }}
        onNotify={showToast}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: 'var(--accent-mint)' }} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
export default App;

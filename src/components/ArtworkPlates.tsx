import { useEffect, useState } from 'react';
import type { ProjectItem, VisualPlateKind } from '../types/portfolio';

export function VisualPlateArt({
  kind,
  className,
}: {
  kind: VisualPlateKind;
  className?: string;
}) {
  switch (kind) {
    case 'concrete-01':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Overpass Axis nocturnal study">
          <defs>
            <linearGradient id="c1-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07090e" />
              <stop offset="100%" stopColor="#121722" />
            </linearGradient>
            <linearGradient id="c1-cyan" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5eead4" stopOpacity="0" />
              <stop offset="50%" stopColor="#5eead4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#c1-bg)" />
          <polygon points="0,0 320,180 320,330 0,500" fill="#0d1017" />
          <polygon points="800,0 480,180 480,330 800,500" fill="#0b0d13" />
          <rect x="320" y="180" width="160" height="150" fill="#05070a" />
          <rect x="120" y="246" width="560" height="4" fill="url(#c1-cyan)" />
          <rect x="240" y="242" width="320" height="14" fill="#5eead4" opacity="0.14" />
          <line x1="0" y1="330" x2="800" y2="330" stroke="rgba(255,255,255,0.08)" />
          <rect x="386" y="265" width="28" height="65" fill="#171d28" />
          <ellipse cx="400" cy="400" rx="220" ry="38" fill="#5eead4" opacity="0.06" />
        </svg>
      );
    case 'concrete-02':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Sodium Corridor architectural frame">
          <defs>
            <linearGradient id="c2-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#0e1015" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="#08090c" />
          <rect x="80" y="40" width="640" height="420" fill="url(#c2-glow)" stroke="rgba(255,255,255,0.08)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <polygon
              key={i}
              points={`${130 + i * 68},${460 - i * 48} ${670 - i * 24},${460 - i * 48} ${670 - i * 24},${432 - i * 48} ${130 + i * 68},${432 - i * 48}`}
              fill={i % 2 === 0 ? '#14171f' : '#0f1218'}
              stroke="rgba(245,158,11,0.18)"
            />
          ))}
          <rect x="145" y="74" width="140" height="10" fill="#fbbf24" opacity="0.88" />
          <rect x="130" y="62" width="170" height="34" fill="#f59e0b" opacity="0.14" />
        </svg>
      );
    case 'concrete-03':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Rain Horizon skyline reflection">
          <rect width="800" height="500" fill="#07080d" />
          {[140, 220, 290, 390, 460, 560, 620].map((x, idx) => (
            <g key={x}>
              <rect x={x} y={60 + (idx % 3) * 35} width={44} height={190 - (idx % 3) * 35} fill="#121622" />
              <rect x={x + 8} y={85 + (idx % 3) * 30} width={6} height={14} fill="#fb7185" opacity="0.7" />
              <rect x={x} y={260} width={44} height={180} fill="#0c1019" opacity="0.7" />
              <rect x={x + 8} y={310} width={6} height={58} fill="#fb7185" opacity="0.22" />
            </g>
          ))}
          <line x1="0" y1="255" x2="800" y2="255" stroke="rgba(255,255,255,0.22)" />
          <line x1="0" y1="258" x2="800" y2="258" stroke="#5eead4" opacity="0.25" />
        </svg>
      );
    case 'flora-01':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Radial Frond monochrome study">
          <rect width="800" height="500" fill="#050608" />
          <circle cx="400" cy="250" r="190" fill="none" stroke="rgba(255,255,255,0.06)" />
          {Array.from({ length: 18 }).map((_, idx) => {
            const angle = (idx * 20 * Math.PI) / 180;
            const x2 = 400 + Math.cos(angle) * 185;
            const y2 = 250 + Math.sin(angle) * 185;
            return (
              <g key={idx}>
                <line x1="400" y1="250" x2={x2} y2={y2} stroke="rgba(243,244,246,0.5)" strokeWidth="1.4" />
                <circle cx={x2} cy={y2} r="4" fill="#f3f4f6" opacity="0.85" />
              </g>
            );
          })}
          <circle cx="400" cy="250" r="24" fill="#090b0f" stroke="#f3f4f6" strokeWidth="1.5" />
        </svg>
      );
    case 'flora-02':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Velvet Bloom monochrome study">
          <rect width="800" height="500" fill="#060709" />
          {[180, 145, 110, 75, 42].map((r, i) => (
            <ellipse
              key={r}
              cx="400"
              cy="255"
              rx={r * 1.35}
              ry={r * 0.78}
              transform={`rotate(${i * 18} 400 255)`}
              fill="none"
              stroke={`rgba(243,244,246,${0.18 + i * 0.14})`}
              strokeWidth="1.6"
            />
          ))}
          <circle cx="400" cy="255" r="10" fill="#f3f4f6" />
        </svg>
      );
    case 'flora-03':
      return (
        <svg viewBox="0 0 800 500" className={className} role="img" aria-label="Dew Lattice monochrome study">
          <rect width="800" height="500" fill="#050608" />
          <path d="M 160 440 Q 340 260 590 70" fill="none" stroke="rgba(243,244,246,0.42)" strokeWidth="2" />
          <path d="M 240 460 Q 430 300 660 150" fill="none" stroke="rgba(243,244,246,0.22)" strokeWidth="1.4" />
          {[
            [270, 330, 16],
            [355, 255, 22],
            [445, 185, 14],
            [525, 120, 11],
            [405, 325, 18],
            [510, 245, 13],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.3" />
              <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.22} fill="#ffffff" opacity="0.85" />
            </g>
          ))}
        </svg>
      );
  }
}

function VideoFrameThumbnail({
  videoUrl,
  timeSec,
  title,
}: {
  videoUrl: string;
  timeSec: number;
  title: string;
}) {
  const [snapshotUrl, setSnapshotUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setSnapshotUrl(null);

    const safeTime = Math.max(0.1, timeSec);
    const probe = document.createElement('video');
    probe.muted = true;
    probe.playsInline = true;
    probe.preload = 'auto';
    probe.crossOrigin = 'anonymous';
    probe.src = encodeURI(videoUrl);

    const cleanup = () => {
      probe.onloadedmetadata = null;
      probe.onseeked = null;
      probe.onerror = null;
      probe.removeAttribute('src');
      probe.load();
    };

    probe.onloadedmetadata = () => {
      if (cancelled) return;
      const duration =
        Number.isFinite(probe.duration) && probe.duration > 0 ? probe.duration : safeTime + 1;
      probe.currentTime = Math.min(safeTime, Math.max(0.1, duration - 0.3));
    };

    probe.onseeked = () => {
      if (cancelled) return;
      try {
        const w = probe.videoWidth || 1280;
        const h = probe.videoHeight || 720;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(probe, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          if (!cancelled) setSnapshotUrl(dataUrl);
        }
      } catch {
        // Fallback handled by dark placeholder if cross-origin canvas is tainted
      } finally {
        cleanup();
      }
    };

    probe.onerror = () => {
      cleanup();
    };

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [videoUrl, timeSec]);

  if (!snapshotUrl) {
    return <div className="card-preview-placeholder" aria-hidden="true" />;
  }

  return (
    <img
      src={snapshotUrl}
      alt={`${title} video frame preview`}
      className="card-preview-media ready"
      draggable={false}
    />
  );
}

export function ProjectPreviewArt({ project }: { project: ProjectItem }) {
  if (project.thumbnailUrl) {
    return (
      <img
        src={encodeURI(project.thumbnailUrl)}
        alt={project.title}
        className="card-preview-media ready"
      />
    );
  }

  if (project.videoUrl) {
    return (
      <VideoFrameThumbnail
        videoUrl={project.videoUrl}
        timeSec={project.thumbnailTimeSec ?? 6}
        title={project.title}
      />
    );
  }

  if (project.frames && project.frames[0]) {
    if (project.frames[0].imageUrl) {
      return (
        <img
          src={encodeURI(project.frames[0].imageUrl)}
          alt={project.frames[0].title}
          className="card-preview-media ready"
        />
      );
    }
    return <VisualPlateArt kind={project.frames[0].plateKind} className="card-preview-svg" />;
  }

  const accent = project.accent;

  if (project.discipline === 'audio') {
    const bars = Array.from({ length: 28 }, (_, i) => {
      const h = 16 + Math.round(Math.abs(Math.sin(i * 0.55 + (project.id === '02' ? 0 : 1.4))) * 96);
      return { x: 84 + i * 23, h };
    });
    return (
      <svg viewBox="0 0 800 500" className="card-preview-svg" aria-hidden="true">
        <rect width="800" height="500" fill="#090b10" />
        <circle cx="400" cy="250" r="175" fill={accent} opacity="0.06" />
        {bars.map((b, idx) => (
          <rect
            key={idx}
            x={b.x}
            y={250 - b.h / 2}
            width="10"
            height={b.h}
            rx="5"
            fill={accent}
            opacity={0.35 + ((idx % 5) * 0.14)}
          />
        ))}
        <line x1="70" y1="250" x2="730" y2="250" stroke="rgba(255,255,255,0.12)" />
      </svg>
    );
  }

  if (project.generative?.mode === 'lattice') {
    const pts = [
      [140, 140], [280, 110], [420, 165], [570, 120], [670, 200],
      [180, 290], [330, 250], [480, 310], [620, 340], [270, 390], [440, 410],
    ];
    return (
      <svg viewBox="0 0 800 500" className="card-preview-svg" aria-hidden="true">
        <rect width="800" height="500" fill="#080a0f" />
        {pts.map(([x1, y1], i) =>
          pts.slice(i + 1).map(([x2, y2], j) => {
            const dist = Math.hypot(x2 - x1, y2 - y1);
            if (dist > 220) return null;
            return (
              <line
                key={`${i}-${j}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={accent}
                strokeOpacity={0.28}
                strokeWidth="1.3"
              />
            );
          })
        )}
        {pts.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 6 : 4} fill={accent} opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (project.generative?.mode === 'waves') {
    return (
      <svg viewBox="0 0 800 500" className="card-preview-svg" aria-hidden="true">
        <rect width="800" height="500" fill="#08090e" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M 0 ${210 + i * 18} Q 200 ${120 + i * 24}, 400 ${250 + i * 12} T 800 ${220 + i * 16}`}
            fill="none"
            stroke={accent}
            strokeOpacity={0.22 + i * 0.11}
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  }

  if (project.generative?.mode === 'monolith') {
    return (
      <svg viewBox="0 0 800 500" className="card-preview-svg" aria-hidden="true">
        <rect width="800" height="500" fill="#07090d" />
        <polygon points="400,75 565,170 565,345 400,435 235,345 235,170" fill="none" stroke={accent} strokeWidth="2" />
        <polygon points="400,125 515,190 515,320 400,385 285,320 285,190" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
        <line x1="400" y1="75" x2="400" y2="435" stroke="rgba(255,255,255,0.16)" />
        <line x1="235" y1="170" x2="565" y2="345" stroke={accent} strokeOpacity="0.35" />
        <line x1="565" y1="170" x2="235" y2="345" stroke={accent} strokeOpacity="0.35" />
      </svg>
    );
  }

  // Prism fallback
  return (
    <svg viewBox="0 0 800 500" className="card-preview-svg" aria-hidden="true">
      <rect width="800" height="500" fill="#08090e" />
      {[55, 95, 135, 175, 215].map((r, i) => (
        <circle
          key={r}
          cx={380 + i * 10}
          cy={250}
          r={r}
          fill="none"
          stroke={accent}
          strokeOpacity={0.75 - i * 0.12}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

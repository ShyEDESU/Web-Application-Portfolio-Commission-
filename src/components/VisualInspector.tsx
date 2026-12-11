import { useEffect, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import type { VisualFrame } from '../types/portfolio';
import { VisualPlateArt } from './ArtworkPlates';

interface VisualInspectorProps {
  frames: VisualFrame[];
}

export function VisualInspector({ frames }: VisualInspectorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setActiveIndex(0);
    setZoomed(false);
    setOffset({ x: 0, y: 0 });
  }, [frames]);

  const current = frames[activeIndex] ?? frames[0];
  if (!current) return null;

  const toggleZoom = () => {
    if (zoomed) {
      setZoomed(false);
      setOffset({ x: 0, y: 0 });
    } else {
      setZoomed(true);
    }
  };

  return (
    <div className="visual-inspector">
      <div
        className={`visual-viewport ${zoomed ? 'zoomed' : ''}`}
        onPointerDown={(e) => {
          if (!zoomed) return;
          setDragging(true);
          setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
        }}
        onPointerMove={(e) => {
          if (!dragging || !zoomed) return;
          const nextX = Math.max(-180, Math.min(180, e.clientX - dragStart.x));
          const nextY = Math.max(-130, Math.min(130, e.clientY - dragStart.y));
          setOffset({ x: nextX, y: nextY });
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <div
          className="visual-plate-holder"
          style={{
            transform: zoomed
              ? `translate(${offset.x}px, ${offset.y}px) scale(1.75)`
              : 'translate(0px, 0px) scale(1)',
          }}
        >
          {current.imageUrl ? (
            <img
              src={current.imageUrl}
              alt={current.title}
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
              draggable={false}
            />
          ) : (
            <VisualPlateArt
              kind={current.plateKind}
              className="card-preview-svg"
            />
          )}
        </div>
      </div>

      <div className="visual-toolbar">
        <div className="plate-tabs" role="tablist" aria-label="Select plate">
          {frames.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`plate-tab ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => {
                setActiveIndex(idx);
                setZoomed(false);
                setOffset({ x: 0, y: 0 });
              }}
            >
              Plate 0{idx + 1}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span className="tag-chip">{current.specs}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={toggleZoom}>
            {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
            <span>{zoomed ? 'Reset 1.0x' : 'Inspect 1.75x'}</span>
          </button>
        </div>
      </div>

      <div
        style={{
          padding: '0.65rem 1.25rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.84rem',
          color: 'var(--text-secondary)',
          background: '#0b0d12',
        }}
      >
        <strong style={{ color: 'var(--text-primary)' }}>{current.title}:</strong>{' '}
        {current.caption}
      </div>
    </div>
  );
}

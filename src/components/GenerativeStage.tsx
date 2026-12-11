import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { GenerativeConfig } from '../types/portfolio';

interface GenerativeStageProps {
  config: GenerativeConfig;
  videoUrl?: string;
}

export function GenerativeStage({ config, videoUrl }: GenerativeStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [speed, setSpeed] = useState(config.defaultSpeed);
  const [turbulence, setTurbulence] = useState(config.defaultTurbulence);
  const [hue, setHue] = useState(config.defaultHue);

  // Sync defaults when switching projects inside the modal
  useEffect(() => {
    setSpeed(config.defaultSpeed);
    setTurbulence(config.defaultTurbulence);
    setHue(config.defaultHue);
  }, [config]);

  const paramsRef = useRef({ speed, turbulence, hue });
  paramsRef.current = { speed, turbulence, hue };

  useEffect(() => {
    if (videoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const particles = Array.from({ length: 44 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 5) - 2) * 0.0014) || 0.0011,
      vy: ((((i + 2) % 5) - 2) * 0.0014) || -0.0011,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      pointer.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      const { speed: sp, turbulence: tb, hue: hu } = paramsRef.current;
      t += 0.018 * sp;

      if (config.mode === 'prism') {
        ctx.fillStyle = `rgba(6, 7, 10, ${0.14 + (1 - tb) * 0.12})`;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.fillStyle = '#06070a';
        ctx.fillRect(0, 0, width, height);
      }

      const cx = (pointer.active ? pointer.x : 0.5) * width;
      const cy = (pointer.active ? pointer.y : 0.5) * height;

      if (config.mode === 'lattice') {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx * sp;
          p.y += p.vy * sp;
          if (p.x < 0.03 || p.x > 0.97) p.vx *= -1;
          if (p.y < 0.05 || p.y > 0.95) p.vy *= -1;

          const px = p.x * width + Math.sin(t + i) * tb * 18;
          const py = p.y * height + Math.cos(t * 0.9 + i) * tb * 18;

          const dx = px - cx;
          const dy = py - cy;
          const distP = Math.hypot(dx, dy);
          const ox = pointer.active && distP < 160 ? px + (dx / Math.max(1, distP)) * (160 - distP) * 0.35 : px;
          const oy = pointer.active && distP < 160 ? py + (dy / Math.max(1, distP)) * (160 - distP) * 0.35 : py;

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const qx = q.x * width + Math.sin(t + j) * tb * 18;
            const qy = q.y * height + Math.cos(t * 0.9 + j) * tb * 18;
            const d = Math.hypot(qx - ox, qy - oy);
            if (d < 135) {
              ctx.strokeStyle = `hsla(${hu}, 78%, 66%, ${((1 - d / 135) * 0.55).toFixed(3)})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(ox, oy);
              ctx.lineTo(qx, qy);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `hsl(${hu}, 82%, 72%)`;
          ctx.beginPath();
          ctx.arc(ox, oy, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (config.mode === 'waves') {
        const lines = 11;
        for (let l = 0; l < lines; l++) {
          ctx.beginPath();
          const baseY = (height / (lines + 1)) * (l + 1);
          for (let x = 0; x <= width; x += 8) {
            const pointerInfluence = pointer.active
              ? Math.exp(-Math.pow((x - cx) / 140, 2)) * (cy - height * 0.5) * 0.35
              : 0;
            const y =
              baseY +
              Math.sin(x * 0.012 + t * 1.4 + l * 0.45) * (26 * tb + 8) +
              Math.cos(x * 0.024 - t + l) * (12 * tb) +
              pointerInfluence;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `hsla(${(hu + l * 7) % 360}, 78%, 68%, ${0.22 + (l / lines) * 0.58})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      } else if (config.mode === 'monolith') {
        const centerX = width * 0.5 + (cx - width * 0.5) * 0.14;
        const centerY = height * 0.5 + (cy - height * 0.5) * 0.14;
        const baseSize = Math.min(width, height) * 0.27;
        const layers = 5;

        for (let layer = 0; layer < layers; layer++) {
          const rot = t * (0.45 + layer * 0.12) * (layer % 2 === 0 ? 1 : -1);
          const scale = 1 - layer * 0.15;
          const r = baseSize * scale * (1 + Math.sin(t + layer) * 0.06 * tb);
          const sides = 6;

          ctx.beginPath();
          for (let s = 0; s <= sides; s++) {
            const ang = rot + (s * Math.PI * 2) / sides;
            const x = centerX + Math.cos(ang) * r;
            const y = centerY + Math.sin(ang) * r * (0.68 + tb * 0.26);
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `hsla(${(hu + layer * 14) % 360}, 82%, 66%, ${0.85 - layer * 0.14})`;
          ctx.lineWidth = layer === 0 ? 2.2 : 1.3;
          ctx.stroke();
        }

        // Cross axis scanline
        ctx.strokeStyle = `hsla(${hu}, 75%, 70%, 0.2)`;
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, height);
        ctx.stroke();
      } else {
        // Prism mode
        const rings = 7;
        for (let r = 0; r < rings; r++) {
          const radius = 26 + r * 28 + Math.sin(t * 1.5 - r * 0.6) * (16 * tb);
          const ox = cx + Math.cos(t + r * 0.7) * (24 * tb);
          const oy = cy + Math.sin(t * 0.8 + r * 0.7) * (18 * tb);
          ctx.beginPath();
          ctx.arc(ox, oy, Math.max(8, radius), 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${(hu + r * 18) % 360}, 85%, 66%, ${0.7 - r * 0.08})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [config.mode, videoUrl]);

  if (videoUrl) {
    return (
      <div className="gen-stage-wrap">
        <video
          src={videoUrl}
          controls
          autoPlay
          loop
          playsInline
          style={{ width: '100%', maxHeight: '440px', display: 'block', background: '#050608' }}
        />
      </div>
    );
  }

  return (
    <div className="gen-stage-wrap">
      <canvas
        ref={canvasRef}
        className="gen-canvas"
        aria-label="Interactive generative artwork canvas — move pointer to interact"
      />
      <div className="gen-controls-bar">
        <div className="slider-group">
          <label className="slider-label">
            <span>Tempo</span>
            <input
              type="range"
              min="0.2"
              max="2.4"
              step="0.05"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="slider-input"
            />
          </label>
          <label className="slider-label">
            <span>Turbulence</span>
            <input
              type="range"
              min="0"
              max="1.2"
              step="0.05"
              value={turbulence}
              onChange={(e) => setTurbulence(Number(e.target.value))}
              className="slider-input"
            />
          </label>
          <label className="slider-label">
            <span>Hue</span>
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              value={hue}
              onChange={(e) => setHue(Number(e.target.value))}
              className="slider-input"
            />
          </label>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setSpeed(config.defaultSpeed);
            setTurbulence(config.defaultTurbulence);
            setHue(config.defaultHue);
          }}
        >
          <RotateCcw size={13} />
          <span>Reset Stage</span>
        </button>
      </div>
    </div>
  );
}

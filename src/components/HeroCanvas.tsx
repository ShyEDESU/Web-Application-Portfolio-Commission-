import { useEffect, useRef } from 'react';
import { audioEngine } from '../engines/audioEngine';

interface HeroCanvasProps {
  motionEnabled: boolean;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function HeroCanvas({ motionEnabled }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let time = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const nodes: NodePoint[] = [];

    const seedNodes = () => {
      nodes.length = 0;
      const count = Math.max(26, Math.min(58, Math.floor((width * height) / 18000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: 1.4 + Math.random() * 1.8,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const audioEnergy = audioEngine.getEnergyNormalized();
      const speedBoost = 1 + audioEnergy * 2.1;

      // Subtle horizon waveform ribbon
      ctx.beginPath();
      const waveY = height * 0.62;
      for (let x = 0; x <= width; x += 24) {
        const amp = 14 + audioEnergy * 48;
        const y =
          waveY +
          Math.sin(x * 0.008 + time * 1.4) * amp +
          Math.cos(x * 0.017 - time * 0.9) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(94, 234, 212, ${0.12 + audioEnergy * 0.28})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Update & draw particle lattice
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (motionEnabled) {
          n.x += n.vx * speedBoost;
          n.y += n.vy * speedBoost;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 150) {
              const force = (150 - dist) / 150;
              n.x += (dx / dist) * force * 1.9;
              n.y += (dy / dist) * force * 1.9;
            }
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(m.x - n.x, m.y - n.y);
          if (d < 145) {
            const alpha = (1 - d / 145) * (0.2 + audioEnergy * 0.25);
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dp = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dp < 165) {
            ctx.strokeStyle = `rgba(245, 158, 11, ${((1 - dp / 165) * 0.35).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = audioEnergy > 0.12 ? 'rgba(245, 158, 11, 0.85)' : 'rgba(243, 244, 246, 0.72)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + audioEnergy * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (motionEnabled) {
        time += 0.016 * speedBoost;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    if (motionEnabled) {
      rafId = window.requestAnimationFrame(drawFrame);
    } else {
      drawFrame();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [motionEnabled]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

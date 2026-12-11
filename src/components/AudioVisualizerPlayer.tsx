import { useEffect, useRef } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { audioEngine, type AudioStateSnapshot } from '../engines/audioEngine';
import type { ProjectItem } from '../types/portfolio';

interface AudioVisualizerPlayerProps {
  project: ProjectItem;
  audioState: AudioStateSnapshot;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function AudioVisualizerPlayer({ project, audioState }: AudioVisualizerPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audio = project.audio;
  const isCurrentTrack = audioState.trackSlug === project.slug;
  const isPlayingThis = isCurrentTrack && audioState.isPlaying;
  const displayTime = isCurrentTrack ? audioState.currentTime : 0;
  const duration = audio?.durationSec ?? 90;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let idlePhase = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      idlePhase += 0.03;

      const freq = isPlayingThis ? audioEngine.getFrequencyData() : null;
      const barCount = 44;
      const gap = 4;
      const totalWidth = width - 48;
      const barWidth = Math.max(3, (totalWidth - gap * (barCount - 1)) / barCount);
      const startX = (width - (barWidth * barCount + gap * (barCount - 1))) / 2;
      const midY = height / 2;

      for (let i = 0; i < barCount; i++) {
        let mag = 0.08 + Math.abs(Math.sin(idlePhase + i * 0.28)) * 0.14;
        if (freq && freq.length > 0) {
          const bin = Math.min(freq.length - 1, Math.floor((i / barCount) * (freq.length * 0.72)));
          mag = Math.max(0.06, freq[bin] / 255);
        }
        const barH = Math.max(6, mag * (height * 0.72));
        const x = startX + i * (barWidth + gap);
        const y = midY - barH / 2;

        ctx.fillStyle = isPlayingThis
          ? `rgba(245, 158, 11, ${0.35 + mag * 0.65})`
          : 'rgba(156, 163, 175, 0.25)';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 3);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isPlayingThis]);

  if (!audio) return null;

  const handleTogglePlay = () => {
    audioEngine.loadAndToggle(project.slug, project.title, audio.preset, audio.durationSec);
  };

  return (
    <div className="audio-stage">
      <canvas
        ref={canvasRef}
        className="audio-visualizer-canvas"
        aria-label="Live audio frequency spectrum visualizer"
      />

      <div className="audio-transport">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleTogglePlay}
          style={{
            background: isPlayingThis ? 'var(--accent-amber)' : 'var(--text-primary)',
            color: '#08090c',
          }}
        >
          {isPlayingThis ? <Pause size={15} /> : <Play size={15} />}
          <span>{isPlayingThis ? 'Pause Synth' : 'Play Synth'}</span>
        </button>

        <div className="audio-scrubber-wrap">
          <span>{formatTime(displayTime)}</span>
          <input
            type="range"
            className="audio-scrubber"
            min={0}
            max={duration}
            step={1}
            value={Math.min(duration, Math.floor(displayTime))}
            onChange={(e) => {
              if (!isCurrentTrack) {
                audioEngine.loadAndToggle(
                  project.slug,
                  project.title,
                  audio.preset,
                  audio.durationSec
                );
              }
              audioEngine.seek(Number(e.target.value));
            }}
            aria-label="Audio playback timeline"
          />
          <span>{formatTime(duration)}</span>
        </div>

        <label className="slider-label" title="Master volume">
          <Volume2 size={15} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={audioState.volume}
            onChange={(e) => audioEngine.setVolume(Number(e.target.value))}
            className="slider-input"
            style={{ width: '76px', accentColor: 'var(--accent-amber)' }}
            aria-label="Volume"
          />
        </label>

        <span className="tag-chip">
          {audio.bpm} BPM · {audio.keyLabel}
        </span>
      </div>
    </div>
  );
}

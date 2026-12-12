import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  title: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function VideoPlayer({ src, title }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hudVisible, setHudVisible] = useState(true);

  const scheduleHudHide = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    setHudVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setHudVisible(false);
      }
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
      scheduleHudHide();
    } else {
      video.pause();
      setIsPlaying(false);
      setHudVisible(true);
    }
  }, [scheduleHudHide]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    scheduleHudHide();
  }, [scheduleHudHide]);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted environments
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [togglePlay, toggleMute, toggleFullscreen]);

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className={`studio-video-player ${isFullscreen ? 'is-fullscreen' : ''}`}
      onMouseMove={scheduleHudHide}
      onPointerDown={scheduleHudHide}
      onMouseLeave={() => {
        if (isPlaying) setHudVisible(false);
      }}
    >
      <video
        ref={videoRef}
        key={src}
        src={encodeURI(src)}
        autoPlay
        loop={loop}
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate"
        aria-label={title}
        className="studio-video-element"
        onClick={togglePlay}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          setDuration(v.duration || 0);
          v.volume = volume;
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          setIsPlaying(false);
          setHudVisible(true);
        }}
      />

      {!isPlaying && (
        <button
          type="button"
          className="studio-video-center-play"
          onClick={togglePlay}
          aria-label="Play video"
        >
          <Play size={26} fill="currentColor" style={{ marginLeft: '2px' }} />
        </button>
      )}

      <div className={`studio-video-hud ${hudVisible || !isPlaying ? 'visible' : ''}`}>
        <div className="studio-video-scrubber-row">
          <div className="studio-video-track">
            <div
              className="studio-video-track-fill"
              style={{ width: `${progressPct}%` }}
            />
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.05}
              value={currentTime}
              onChange={(e) => {
                const next = Number(e.target.value);
                setCurrentTime(next);
                if (videoRef.current) {
                  videoRef.current.currentTime = next;
                }
                scheduleHudHide();
              }}
              aria-label="Seek video timeline"
              className="studio-video-range"
            />
          </div>
        </div>

        <div className="studio-video-controls-row">
          <div className="studio-video-left">
            <button
              type="button"
              className="studio-video-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            <span className="studio-video-time">
              {formatTime(currentTime)} <span style={{ opacity: 0.45 }}>/</span>{' '}
              {formatTime(duration)}
            </span>
          </div>

          <div className="studio-video-right">
            <div className="studio-video-volume-group">
              <button
                type="button"
                className="studio-video-btn"
                onClick={toggleMute}
                aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}
                title="Mute / Unmute (M)"
              >
                {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <div className="studio-video-vol-track">
                <div
                  className="studio-video-track-fill"
                  style={{ width: `${(muted ? 0 : volume) * 100}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setVolume(next);
                    setMuted(next === 0);
                    if (videoRef.current) {
                      videoRef.current.volume = next;
                      videoRef.current.muted = next === 0;
                    }
                    scheduleHudHide();
                  }}
                  aria-label="Video volume"
                  className="studio-video-range"
                />
              </div>
            </div>

            <button
              type="button"
              className={`studio-video-btn ${loop ? 'active' : ''}`}
              onClick={() => setLoop((prev) => !prev)}
              aria-label={loop ? 'Disable loop' : 'Enable loop'}
              aria-pressed={loop}
              title="Loop playback"
            >
              <Repeat size={15} />
            </button>

            <button
              type="button"
              className="studio-video-btn"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              title="Fullscreen (F)"
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

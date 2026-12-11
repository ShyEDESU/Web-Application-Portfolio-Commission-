import type { AudioPresetId } from '../types/portfolio';

export interface AudioStateSnapshot {
  trackSlug: string | null;
  trackTitle: string | null;
  preset: AudioPresetId | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
}

type Listener = (snapshot: AudioStateSnapshot) => void;

/**
 * Web Audio synthesis & playback engine.
 * Generates ambient/electronic pieces in real time when no external audioUrl is set,
 * and exposes an AnalyserNode for 60fps spectrum visualization.
 */
class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private stopPresetNodes: (() => void) | null = null;
  private schedulerId: number | null = null;
  private tickerId: number | null = null;
  private freqBuffer: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(64));

  private state: AudioStateSnapshot = {
    trackSlug: null,
    trackTitle: null,
    preset: null,
    isPlaying: false,
    currentTime: 0,
    duration: 90,
    volume: 0.72,
  };

  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot(): AudioStateSnapshot {
    return { ...this.state };
  }

  private emit() {
    const snap = { ...this.state };
    this.listeners.forEach((fn) => fn(snap));
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;
      this.freqBuffer = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.state.volume;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  getFrequencyData(): Uint8Array {
    if (!this.analyser || !this.state.isPlaying) {
      this.freqBuffer.fill(0);
      return this.freqBuffer;
    }
    this.analyser.getByteFrequencyData(this.freqBuffer);
    return this.freqBuffer;
  }

  getEnergyNormalized(): number {
    const data = this.getFrequencyData();
    if (!this.state.isPlaying || data.length === 0) return 0;
    let sum = 0;
    const count = Math.min(24, data.length);
    for (let i = 0; i < count; i++) {
      sum += data[i];
    }
    return sum / (count * 255);
  }

  loadAndToggle(slug: string, title: string, preset: AudioPresetId, durationSec: number) {
    if (this.state.trackSlug === slug) {
      if (this.state.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
      return;
    }
    this.stopInternal(false);
    this.state.trackSlug = slug;
    this.state.trackTitle = title;
    this.state.preset = preset;
    this.state.duration = durationSec;
    this.state.currentTime = 0;
    this.play();
  }

  play() {
    if (!this.state.preset) return;
    const ctx = this.ensureContext();
    this.stopPresetNodes?.();
    this.stopPresetNodes = this.startPreset(ctx, this.state.preset);
    this.state.isPlaying = true;
    this.startTicker();
    this.emit();
  }

  pause() {
    this.stopPresetNodes?.();
    this.stopPresetNodes = null;
    this.stopTicker();
    this.state.isPlaying = false;
    this.emit();
  }

  seek(timeSec: number) {
    const clamped = Math.max(0, Math.min(timeSec, this.state.duration));
    this.state.currentTime = clamped;
    this.emit();
  }

  setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.state.volume = clamped;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.04);
    }
    this.emit();
  }

  stop() {
    this.stopInternal(true);
  }

  private stopInternal(clearTrack: boolean) {
    this.stopPresetNodes?.();
    this.stopPresetNodes = null;
    this.stopTicker();
    this.state.isPlaying = false;
    if (clearTrack) {
      this.state.trackSlug = null;
      this.state.trackTitle = null;
      this.state.preset = null;
      this.state.currentTime = 0;
    }
    this.emit();
  }

  private startTicker() {
    this.stopTicker();
    let last = performance.now();
    this.tickerId = window.setInterval(() => {
      const now = performance.now();
      const dt = (now - last) / 1000;
      last = now;
      if (!this.state.isPlaying) return;
      this.state.currentTime += dt;
      if (this.state.currentTime >= this.state.duration) {
        this.state.currentTime = 0;
      }
      this.emit();
    }, 200);
  }

  private stopTicker() {
    if (this.tickerId !== null) {
      window.clearInterval(this.tickerId);
      this.tickerId = null;
    }
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  private startPreset(ctx: AudioContext, preset: AudioPresetId): () => void {
    if (!this.masterGain) return () => {};
    if (preset === 'subterranean') {
      return this.createSubterraneanSynth(ctx, this.masterGain);
    }
    return this.createGlassSynth(ctx, this.masterGain);
  }

  private createSubterraneanSynth(ctx: AudioContext, dest: GainNode): () => void {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.Q.setValueAtTime(3.2, now);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.exponentialRampToValueAtTime(0.32, now + 1.2);

    filter.connect(padGain);
    padGain.connect(dest);

    // D minor drone chord oscillators
    const freqs = [73.42, 110.0, 146.83, 174.61, 220.0];
    const oscs: OscillatorNode[] = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 5, now);
      osc.connect(filter);
      osc.start(now);
      return osc;
    });

    // Slow LFO sweeping filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, now);
    lfoGain.gain.setValueAtTime(210, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    // Subtle shimmer bell intervals every ~2.2s
    const pentatonic = [293.66, 349.23, 440.0, 523.25, 659.25];
    let step = 0;
    this.schedulerId = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.state.isPlaying) return;
      const t = this.ctx.currentTime;
      const note = pentatonic[(step * 2 + (step % 3)) % pentatonic.length];
      step += 1;
      const bell = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(note, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.11, t + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
      bell.connect(env);
      env.connect(this.masterGain);
      bell.start(t);
      bell.stop(t + 2.2);
    }, 2100);

    return () => {
      const t = ctx.currentTime;
      try {
        padGain.gain.setTargetAtTime(0.0001, t, 0.08);
      } catch {
        // Ignore if context already closed
      }
      window.setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // noop
          }
        });
        try {
          lfo.stop();
          lfo.disconnect();
          filter.disconnect();
          padGain.disconnect();
        } catch {
          // noop
        }
      }, 180);
    };
  }

  private createGlassSynth(ctx: AudioContext, dest: GainNode): () => void {
    const now = ctx.currentTime;
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'bandpass';
    bedFilter.frequency.setValueAtTime(520, now);
    bedFilter.Q.setValueAtTime(1.8, now);

    const bedGain = ctx.createGain();
    bedGain.gain.setValueAtTime(0.001, now);
    bedGain.gain.exponentialRampToValueAtTime(0.16, now + 0.8);

    const bedOsc = ctx.createOscillator();
    bedOsc.type = 'triangle';
    bedOsc.frequency.setValueAtTime(184.99, now); // F#3
    bedOsc.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(dest);
    bedOsc.start(now);

    const notes = [369.99, 440.0, 493.88, 554.37, 659.25, 739.99, 880.0];
    let pulse = 0;

    this.schedulerId = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.state.isPlaying) return;
      const t = this.ctx.currentTime;
      const freq = notes[(pulse * 3) % notes.length];
      pulse += 1;

      const carrier = this.ctx.createOscillator();
      const mod = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();
      const env = this.ctx.createGain();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(freq, t);

      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * 2.01, t);
      modGain.gain.setValueAtTime(120, t);
      modGain.gain.exponentialRampToValueAtTime(4, t + 0.55);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.16, t + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);

      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(env);
      env.connect(this.masterGain);

      mod.start(t);
      carrier.start(t);
      mod.stop(t + 1.0);
      carrier.stop(t + 1.0);
    }, 640);

    return () => {
      const t = ctx.currentTime;
      try {
        bedGain.gain.setTargetAtTime(0.0001, t, 0.06);
      } catch {
        // noop
      }
      window.setTimeout(() => {
        try {
          bedOsc.stop();
          bedOsc.disconnect();
          bedFilter.disconnect();
          bedGain.disconnect();
        } catch {
          // noop
        }
      }, 150);
    };
  }
}

export const audioEngine = new StudioAudioEngine();

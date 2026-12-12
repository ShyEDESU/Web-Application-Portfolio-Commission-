export type DisciplineId = 'all' | 'interactive' | 'audio' | 'motion' | 'visual';

export type GenerativeMode = 'lattice' | 'waves' | 'monolith' | 'prism';

export type AudioPresetId = 'subterranean' | 'glass';

export type VisualPlateKind =
  | 'concrete-01'
  | 'concrete-02'
  | 'concrete-03'
  | 'flora-01'
  | 'flora-02'
  | 'flora-03';

export interface GenerativeConfig {
  mode: GenerativeMode;
  defaultSpeed: number;
  defaultTurbulence: number;
  defaultHue: number;
  accentHex: string;
}

export interface AudioConfig {
  preset: AudioPresetId;
  durationSec: number;
  bpm: number;
  keyLabel: string;
  audioUrl?: string;
}

export interface VisualFrame {
  id: string;
  title: string;
  caption: string;
  plateKind: VisualPlateKind;
  imageUrl?: string;
  specs: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  discipline: Exclude<DisciplineId, 'all'>;
  year: string;
  role: string;
  client: string;
  durationOrFormat: string;
  accent: string;
  tags: string[];
  description: string;
  processNotes: string;
  tools: string[];
  featured?: boolean;
  generative?: GenerativeConfig;
  audio?: AudioConfig;
  videoUrl?: string;
  thumbnailUrl?: string;
  thumbnailTimeSec?: number;
  frames?: VisualFrame[];
}

export type SocialPlatform = 'instagram' | 'tiktok' | 'youtube';

export type SocialTone = 'mint' | 'amber' | 'violet' | 'rose';

export interface ArtistSocialLink {
  platform: SocialPlatform;
  tone: SocialTone;
  label: string;
  handle: string;
  note: string;
  href: string;
}

export interface ArtistProfile {
  monogram: string;
  logoUrl: string;
  name: string;
  title: string;
  tagline: string;
  location: string;
  availability: string;
  email?: string;
  bio: string[];
  capabilities: {
    title: string;
    detail: string;
    software: string;
  }[];
  toolkit: string[];
  socials: ArtistSocialLink[];
}

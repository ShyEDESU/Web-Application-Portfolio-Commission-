import type { ArtistProfile, DisciplineId, ProjectItem } from '../types/portfolio';

export const ARTIST_PROFILE: ArtistProfile = {
  monogram: 'CJ',
  logoUrl: '/assets/images/CJLogo.png',
  name: 'CJ Studio',
  title: 'Multimedia Artist',
  tagline:
    'Motion graphics, digital artworks, and edits crafted with Adobe After Effects, Photoshop, Premiere, and Blender.',
  location: 'Manila · Working Worldwide',
  availability: 'Open for Commissions · Q1–Q2',
  // Optional: add CJ's real email here (e.g. 'cj@gmail.com') to show email & mailto buttons
  email: '',
  bio: [
    'Hi welcome to my website! I am CJ, a Multimedia Artist who specialize in creative software such as Adobe After Effects, Photoshop, Adobe Premiere, and Blender. I use these applications to create my motion graphic projects, artworks, and edits.',
    'From kinetic title sequences and atmospheric video edits to 3D renders and layered digital illustrations, each piece is built to blend dark studio mood with tactile visual rhythm.',
  ],
  capabilities: [
    {
      title: 'Motion Graphics & VFX',
      detail: 'Kinetic typography, title sequences, visualizers, and compositing crafted in Adobe After Effects.',
      software: 'After Effects',
    },
    {
      title: 'Video Editing & Rhythm',
      detail: 'Dynamic pacing, color grading, sound-synced cuts, and short/long-form edits in Adobe Premiere.',
      software: 'Premiere Pro',
    },
    {
      title: '3D Worlds & Shaders',
      detail: 'Stylized lighting, camera choreography, geometric renders, and spatial loops built in Blender.',
      software: 'Blender',
    },
    {
      title: 'Digital Artwork & Direction',
      detail: 'High-contrast illustrations, cover art, photo manipulation, and editorial layouts in Adobe Photoshop.',
      software: 'Photoshop',
    },
  ],
  toolkit: [
    'Adobe After Effects',
    'Adobe Photoshop',
    'Adobe Premiere',
    'Blender',
    'Motion Graphics',
    'VFX',
    '3D Animation',
  ],
  socials: [
    {
      platform: 'instagram',
      tone: 'mint',
      label: 'Instagram · Mograph Edits',
      handle: '@cjcjay28',
      note: 'Edits & Personal Projects',
      href: 'https://www.instagram.com/cjcjay28/',
    },
    {
      platform: 'instagram',
      tone: 'amber',
      label: 'Instagram · Art',
      handle: '@cj_art28',
      note: 'Artworks & Illustrations',
      href: 'https://www.instagram.com/cj_art28/',
    },
    {
      platform: 'tiktok',
      tone: 'violet',
      label: 'TikTok',
      handle: '@cjcjay28',
      note: 'Short-Form Edits',
      href: 'https://www.tiktok.com/@cjcjay28?lang=en',
    },
    {
      platform: 'youtube',
      tone: 'rose',
      label: 'YouTube',
      handle: '@cjcjay28',
      note: 'Video Edits & Motion',
      href: 'https://www.youtube.com/@cjcjay28',
    },
  ],
};

export const DISCIPLINES: { id: DisciplineId; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'interactive', label: 'Interactive / Code' },
  { id: 'audio', label: 'Audio & Sound' },
  { id: 'motion', label: 'Motion & Video' },
  { id: 'visual', label: 'Visual & Stills' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'newjeans-new-jeans-edit',
    title: 'NewJeans — New Jeans',
    subtitle: 'Motion graphics edit & visual rhythm showcase',
    discipline: 'motion',
    year: '2026',
    role: 'Motion Graphics, Editing & VFX',
    client: 'Personal Edit Showcase',
    durationOrFormat: '00:23 · MP4 Video',
    accent: '#5eead4',
    featured: true,
    tags: ['After Effects', 'Motion Edit', 'VFX'],
    description:
      'A high-energy motion graphics edit blending beat-matched cuts, kinetic rhythm, and stylized visual effects.',
    processNotes:
      'Edited and composited with Adobe After Effects. The card preview automatically captures a frame from the 11-second timestamp.',
    tools: ['Adobe After Effects'],
    videoUrl: '/assets/video/NewJeans - New Jeans.mp4',
    thumbnailTimeSec: 11,
  },
  {
    id: '02',
    slug: 'meovv-burning-up',
    title: 'MEOVV — Burning Up',
    subtitle: 'Beat-synced VFX edit & dynamic transition study',
    discipline: 'motion',
    year: '2026',
    role: 'Motion Graphics, Editing & VFX',
    client: 'Personal Edit Showcase',
    durationOrFormat: '00:30 · MP4 Video',
    accent: '#f59e0b',
    featured: true,
    tags: ['After Effects', 'Motion Edit', 'VFX'],
    description:
      'A punchy 30-second motion edit pairing rhythmic pacing, stylized visual transitions, and bold visual atmosphere.',
    processNotes:
      'Edited and composited with Adobe After Effects. The card preview automatically captures a frame from the 14-second timestamp.',
    tools: ['Adobe After Effects', 'Adobe Premiere'],
    videoUrl: '/assets/video/Meovv - burningup.mp4',
    thumbnailTimeSec: 14,
  },
  {
    id: '03',
    slug: 'ingshot-beep-beep',
    title: 'Lngshot — Beep Beep',
    subtitle: 'High-energy kinetic motion & compositing edit',
    discipline: 'motion',
    year: '2026',
    role: 'Motion Graphics, Editing & VFX',
    client: 'Personal Edit Showcase',
    durationOrFormat: '00:31 · MP4 Video',
    accent: '#a78bfa',
    featured: true,
    tags: ['After Effects', 'Motion Graphics', 'VFX'],
    description:
      'A fast-paced motion graphics and VFX edit focused on sharp timing, visual flow, and layered compositing.',
    processNotes:
      'Edited and composited with Adobe After Effects. The card preview automatically captures a frame from the 15-second timestamp.',
    tools: ['Adobe After Effects', 'Adobe Premiere'],
    videoUrl: '/assets/video/ingshot - beepbeep.mp4',
    thumbnailTimeSec: 15,
  },
];

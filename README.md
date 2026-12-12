# CJ-Kun — Multimedia Artist Portfolio Web App

A dark-themed, mobile-friendly interactive multimedia portfolio built with **React 18**, **TypeScript**, **Vite**, **HTML5 Canvas**, and the **Web Audio API**.  
Crafted for **CJ** — a Multimedia Artist working across **Adobe After Effects**, **Adobe Photoshop**, **Adobe Premiere**, and **Blender** to create motion graphic projects, VFX, 3D animations, artworks, and edits.

---

## Table of Contents

1. [What This Website Does (Features)](#what-this-website-does-features)
2. [How Everything Connects (Simple Visual Flow)](#how-everything-connects-simple-visual-flow)
3. [Project Folder Map](#project-folder-map)
4. [Running the Website on Your Computer](#running-the-website-on-your-computer)
5. [Step-by-Step Guide for CJ (No Coding Experience Needed!)](#step-by-step-guide-for-cj-no-coding-experience-needed)
   - [A. How to Add a New Video Edit & Pick Its Thumbnail Timestamp](#a-how-to-add-a-new-video-edit--pick-its-thumbnail-timestamp)
   - [B. How to Add Artworks / Photoshop Stills / Blender Renders](#b-how-to-add-artworks--photoshop-stills--blender-renders)
   - [C. How to Edit Your Bio, Skillsets, Email, or Social Links](#c-how-to-edit-your-bio-skillsets-email-or-social-links)
   - [D. How to Change Your Logo, Social Link Preview, or Tab Title](#d-how-to-change-your-logo-social-link-preview-or-tab-title)
6. [Keyboard Shortcuts](#keyboard-shortcuts)
7. [Tech Stack (For Developers)](#tech-stack-for-developers)
8. [Uploading to GitHub & Hosting Live on Vercel](#uploading-to-github--hosting-live-on-vercel)

---

## What This Website Does (Features)

- **Dark Studio Theme ("Nocturne Studio") & Mobile Responsive:** Obsidian dark palette (`#08090C`) with electric mint (`#5EEAD4`) and amber (`#F59E0B`) accents, smooth scroll-reveal text transitions (`Reveal.tsx`), mobile hamburger navigation (`≤ 860px`), and full-screen mobile modals.
- **Interactive Hero Backdrop & Tactile Click SFX:** A 60fps cursor-reactive particle and wave field (`HeroCanvas.tsx`) paired with Web Audio click/open/close sound effects (`sfxEngine.ts`) across the entire site—with dedicated header icons to mute UI sounds or pause ambient motion anytime.
- **Playable Video Showcases with Automatic Timestamp Thumbnails:** Drop any `.mp4` edit into `public/assets/video/` and set `thumbnailTimeSec` in `src/data/portfolio.ts`. The app automatically captures a clean still image from that timestamp on an offscreen `<canvas>` (or uses a custom `thumbnailUrl` image if provided).
- **Custom Dark-Studio Video Player (`VideoPlayer.tsx`):** Clean dark HUD with timeline scrubbing, custom volume control, loop toggle, fullscreen mode, and touch-friendly controls—replacing dated browser controls and preventing unwanted browser popout overlays on thumbnails.
- **Filterable & Searchable Work Grid:** Automatically shows category filters as new mediums are added, supports instant `/` keyboard search, and creates shareable project links (`#work/<slug>`).
- **DM-First Inquiry Drawer (`ContactDrawer.tsx`):** Smooth slide-over drawer where clients pick scope & timeline, write a brief, and auto-copy their formatted brief to paste directly into **Instagram DM** (`@cjcjay28` or `@cj_art28`), with optional `mailto:` email support if an email is configured.
- **Rich Social Link Previews (Open Graph & Twitter Cards):** Configured in `index.html` and `vite.config.ts` so pasting the live Vercel URL into Discord, Messenger, WhatsApp, X, or iMessage automatically shows CJ's logo (`og-logo.png`), title, and artist description.

---

## How Everything Connects (Simple Visual Flow)

Think of the project like a studio gallery with just **two places you ever need to edit**:
1. **`public/assets/`** — Your **Media Folder** (where you drop `.mp4` videos, `.png`/`.jpg` artworks, and your logo).
2. **`src/data/portfolio.ts`** — Your **Master Menu File** (where you type titles, descriptions, bio, social links, and point to the files inside `public/assets/`).

Everything else in `src/components/` reads from `src/data/portfolio.ts` automatically!

```mermaid
flowchart TD
    Assets["1. Media Files (public/assets/video & images)"] --> Data["2. Master List (src/data/portfolio.ts)"]
    Data --> App["Website Shell (src/App.tsx)"]
    App --> Cards["Project Cards (Offscreen Canvas Timestamp Thumbnails)"]
    App --> About["About Section (Bio, Software & Skillsets, Social Links)"]
    App --> Footer["Studio Footer (Navigation & Channels)"]
    Cards -->|Visitor Clicks Card| Lightbox["Studio Lightbox Modal"]
    Lightbox -->|Has videoUrl| VideoPlayer["Custom Dark-Studio Video Player"]
    Lightbox -->|Has frames/images| ArtViewer["Zoom & Pan Artwork Viewer"]
```

---

## Project Folder Map

```text
CJ Multimedia Web App Portfolio/
├── .gitignore                          # Excludes node_modules/, dist/, and local logs from GitHub
├── index.html                          # Browser tab title ("CJ-Kun"), favicon & Open Graph link preview tags
├── package.json                        # App dependencies and run scripts
├── package-lock.json                   # Locked dependency versions
├── tsconfig.json                       # TypeScript settings
├── vite.config.ts                      # Vite dev server & Vercel Open Graph origin plugin
├── README.md                           # This guide
├── public/
│   └── assets/
│       ├── README.md                   # Quick reminder on where to place media files
│       ├── video/                      # DROP YOUR .mp4 / .webm VIDEOS HERE
│       │   ├── NewJeans - New Jeans.mp4
│       │   ├── Meovv - burningup.mp4
│       │   └── ingshot - beepbeep.mp4
│       └── images/                     # DROP YOUR LOGO & ARTWORK IMAGES HERE
│           ├── CJLogo.png              # Full-res logo (header, about card, footer, favicon)
│           └── og-logo.png             # 600x600 optimized logo for social link previews
└── src/
    ├── main.tsx                        # Starts React & loads styles
    ├── App.tsx                         # Main page layout, global click SFX, modal/drawer state & routing
    ├── types/
    │   └── portfolio.ts                # Data structure rules (TypeScript types)
    ├── data/
    │   └── portfolio.ts                # ★ EDIT THIS FILE for bio, socials, and projects
    ├── engines/
    │   ├── audioEngine.ts              # Web Audio synth & spectrum analyzer engine
    │   └── sfxEngine.ts                # Tactile Web Audio UI click, open & close sound effects
    ├── styles/
    │   ├── tokens.css                  # Theme colors & font definitions
    │   ├── base.css                    # Base page reset & reduced-motion rules
    │   ├── layout.css                  # Header, mobile nav, hero, grids, about & footer layout
    │   └── components.css              # Cards, modals, custom video HUD, drawers & scroll reveals
    └── components/
        ├── AboutSection.tsx            # Identity badge, bio, skillsets, capabilities & socials
        ├── ArtworkPlates.tsx           # Offscreen canvas video thumbnails, image previews & SVG plates
        ├── AudioVisualizerPlayer.tsx   # Audio player + live frequency bars
        ├── ContactDrawer.tsx           # Animated DM-first commission drawer & auto-copy brief
        ├── Footer.tsx                  # 3-column studio footer & back-to-top link
        ├── GenerativeStage.tsx         # Interactive canvas visuals with Tempo/Turbulence/Hue sliders
        ├── Header.tsx                  # Sticky top bar, logo, sound/motion toggles, Inquire & mobile menu
        ├── HeroCanvas.tsx              # Interactive background particle/wave animation
        ├── HeroSection.tsx             # Hero headline, CTA buttons & software strip
        ├── MediaModal.tsx              # Lightbox popup when clicking any project card
        ├── ProjectCard.tsx             # Individual portfolio card (with featured single-card layout)
        ├── Reveal.tsx                  # Scroll-reveal fade animation wrapper
        ├── SocialIcon.tsx              # Custom monochrome vector icons (IG, TikTok, YouTube)
        ├── VideoPlayer.tsx             # Custom dark-studio video player (scrub, volume, loop, fullscreen)
        ├── VisualInspector.tsx         # Multi-image viewer with 1.75x zoom & drag-to-pan
        └── WorkArchive.tsx             # Filter tabs, search bar & project grid
```

---

## Running the Website on Your Computer

### One-Time Setup
1. Install **Node.js (LTS)** from [nodejs.org](https://nodejs.org/) (skip if already installed).
2. Open a terminal (Command Prompt or VS Code Terminal) inside the project folder and run:
   ```bash
   npm install
   ```
   > **Windows PowerShell Tip:** If PowerShell says `npm.ps1 cannot be loaded because running scripts is disabled`, use `npm.cmd` instead:
   > `npm.cmd install`

### Preview the Site Live While Editing
```bash
npm run dev
```
*(Or `npm.cmd run dev` in restricted PowerShell.)*  
Open **`http://localhost:5173/`** in your browser. Any edits you save to `src/data/portfolio.ts` update on screen immediately!

### Check Everything Builds Cleanly (Before Uploading)
```bash
npm run build
```
*(Or `npm.cmd run build`.)*  
If this finishes without errors, your site is 100% ready to upload and deploy.

---

## Step-by-Step Guide for CJ (No Coding Experience Needed!)

You **never** need to touch the layout or React code to update your portfolio. Follow these plain-English steps anytime you finish a new edit or artwork.

### A. How to Add a New Video Edit & Pick Its Thumbnail Timestamp

Let's say you exported a new After Effects / Premiere / Blender video called `My Cool Edit.mp4`:

1. **Copy your video into the video folder:**
   - Put `My Cool Edit.mp4` inside:
     `public/assets/video/`
   - *(Tip: Export as H.264 `.mp4`. Keep files ideally under **25–40 MB** so they stream fast for visitors. GitHub warns on files over **50 MB** and blocks files over **100 MB**.)*

2. **Open `src/data/portfolio.ts`:**
   - Scroll down until you see `export const PROJECTS: ProjectItem[] = [` (around line 92).
   - You will see existing project blocks (`'01'`, `'02'`, `'03'`) wrapped in `{ ... },`.

3. **Copy & paste a new project block** right before the closing `];` (don't forget the comma `,` after the previous project's `}`):
   ```ts
   {
     id: '04',                                  // Next unique number ('04', '05', etc.)
     slug: 'my-cool-edit',                      // URL-friendly name (lowercase, hyphens only, no spaces)
     title: 'My Cool Edit',                     // Title shown on the card
     subtitle: 'AMV & kinetic typography study', // Short 1-line tagline
     discipline: 'motion',                      // Keep 'motion' so it appears under Motion & Video
     year: '2026',                              // Year created
     role: 'Motion Graphics, Editing & VFX',    // Your role
     client: 'Personal Edit Showcase',          // Client name or 'Personal Edit Showcase'
     durationOrFormat: '00:30 · MP4 Video',     // Length & format shown in the popup
     accent: '#5eead4',                         // Highlight color
     featured: true,
     tags: ['After Effects', 'Motion Edit', 'VFX'], // Searchable tags (first 3 show on card)
     description:
       'Write 1-2 sentences explaining the concept or vibe of your edit.',
     processNotes:
       'Edited and composited with Adobe After Effects and Adobe Premiere.',
     tools: ['Adobe After Effects', 'Adobe Premiere'],
     videoUrl: '/assets/video/My Cool Edit.mp4', // ★ EXACT filename inside public/assets/video/
     thumbnailTimeSec: 8,                       // ★ Timestamp (in seconds) for the card thumbnail!
   },
   ```

4. **Pick your favorite thumbnail timestamp (`thumbnailTimeSec`):**
   - `thumbnailTimeSec: 8` grabs the frame at **0:08**.
   - `thumbnailTimeSec: 14.5` grabs the frame at **0:14.5**.
   - Prefer a **custom Photoshop thumbnail image** instead of a video frame? Put `my-thumb.png` in `public/assets/images/` and add:
     ```ts
     thumbnailUrl: '/assets/images/my-thumb.png',
     ```
     *(If `thumbnailUrl` is present, the site uses that image; otherwise it automatically captures the frame at `thumbnailTimeSec`!)*

5. **Save the file (`Ctrl + S`)** and check `http://localhost:5173/`—your new video card and playable popup will appear immediately!

---

### B. How to Add Artworks / Photoshop Stills / Blender Renders

1. Put your image(s) (`.png`, `.jpg`, or `.webp`) inside **`public/assets/images/`**, e.g.:
   `public/assets/images/cyber-poster.png`
2. Open **`src/data/portfolio.ts`** and add a `'visual'` project inside `PROJECTS`:
   ```ts
   {
     id: '05',
     slug: 'cyber-poster-series',
     title: 'Cyber Poster Series',
     subtitle: 'Illustration & compositing study',
     discipline: 'visual',
     year: '2026',
     role: 'Digital Artwork & Compositing',
     client: 'Personal Artwork',
     durationOrFormat: '2 High-Res Plates',
     accent: '#f59e0b',
     tags: ['Photoshop', 'Blender', 'Artwork'],
     description: 'Short description of your artwork series.',
     processNotes: 'Painted and composited in Adobe Photoshop with a 3D base from Blender.',
     tools: ['Adobe Photoshop', 'Blender'],
     frames: [
       {
         id: 'cp-01',
         title: 'Plate I — Main Composition',
         caption: 'Final graded artwork.',
         plateKind: 'concrete-01',                   // Fallback tag (keep as-is)
         imageUrl: '/assets/images/cyber-poster.png', // ★ Your real image path!
         specs: '3840 × 2160 · Adobe Photoshop',
       },
     ],
   },
   ```
   Visitors can click your card, switch between multiple plates, and click **Inspect 1.75x** to zoom and drag around the details. *(Adding a `'visual'` project also automatically enables the **Visual & Stills** filter tab!)*

---

### C. How to Edit Your Bio, Skillsets, Email, or Social Links

Open **`src/data/portfolio.ts`** and look at the top section (`ARTIST_PROFILE`, lines 3–82):
- **`bio`**: Edit the text inside quotes `'...'`. Each line in the `[ ... ]` list becomes one paragraph.
- **`toolkit`**: Add or remove pills under **Software & Skillsets** (e.g., `'Adobe After Effects'`, `'Blender'`, `'VFX'`).
- **`email`**: Optional—leave blank (`''`) for DM-first inquiries via Instagram, or add CJ's real email (e.g. `'cj@gmail.com'`) to automatically show the email copy box and `mailto:` button in the Contact Drawer and Footer.
- **`socials`**: Update any URL, `@handle`, label, or `note` (e.g., keeping your Art Instagram and Mograph Edits Instagram clearly separated).

---

### D. How to Change Your Logo, Social Link Preview, or Tab Title

- **Site Logo Image:** Replace **`public/assets/images/CJLogo.png`** with a new square PNG named `CJLogo.png`. It automatically updates the browser tab icon, top navigation bar, About card, and footer.
- **Link Preview Image (Discord / Messenger / X):** Also replace **`public/assets/images/og-logo.png`** with a compressed `600×600` PNG version of your new logo so chat apps load the preview quickly.
- **Browser Tab Title & Link Preview Text:** Open **`index.html`** and edit `<title>CJ-Kun</title>` or the `og:title` / `og:description` meta tags.

---

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `/` | Focus the work search bar (when 2+ works exist) |
| `Esc` | Close the Studio Modal or Inquiry Drawer |
| `←` / `→` | Switch to previous / next project inside the Studio Modal |
| `Space` | Play / Pause video inside the Studio Video Player |
| `M` | Mute / Unmute video |
| `F` | Toggle Fullscreen video |

---

## Tech Stack (For Developers)

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18 + TypeScript 5 |
| **Build Tool** | Vite 6 + custom `socialMetaOriginPlugin` (auto-resolves Vercel URL for `og:image`) |
| **Styling** | Modular CSS (`tokens.css`, `base.css`, `layout.css`, `components.css`) |
| **Media & Graphics** | HTML5 `<video>`, offscreen `<canvas>` thumbnail capture, inline SVG |
| **Audio & SFX** | Web Audio API (`sfxEngine.ts` tactile clicks + `audioEngine.ts` synth/FFT) |
| **Icons** | `lucide-react` + custom geometric SVG marks (`SocialIcon.tsx`) |

---

## Uploading to GitHub & Hosting Live on Vercel

### Option 1 — Using GitHub Desktop *(Recommended if You Prefer a Visual App)*
1. Open **GitHub Desktop** → **File → Add local repository** → choose this project folder.
2. Click **Create a repository** (`.gitignore` automatically excludes `node_modules/` and `dist/`).
3. Click **Publish repository** to upload it to GitHub.
4. Whenever you add new edits or artworks later, open GitHub Desktop, type a summary, and click **Commit to main** → **Push origin**.

### Option 2 — Using Git in the Terminal
```bash
git init
git add .
git commit -m "Initial commit: CJ Multimedia Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```
Whenever you add new videos or artworks later:
```bash
git add .
git commit -m "Add new motion edit project"
git push
```

### Live Hosting on Vercel
1. Sign in to [Vercel](https://vercel.com/) with your GitHub account and import your repository.
2. Keep the default Vite settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**. Every time you push to GitHub, your live site updates automatically—and Vercel's domain is automatically injected into the Open Graph preview tags!
   *(Tip: If Discord or Messenger cached an older link preview, test with `?v=2` at the end of your URL or refresh it on [opengraph.xyz](https://www.opengraph.xyz/).)*

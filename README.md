# CJ-Kun — Multimedia Artist Portfolio Web App

A dark-themed, interactive multimedia portfolio built with **React 18**, **TypeScript**, **Vite**, **HTML5 Canvas**, and the **Web Audio API**.  
Crafted for **CJ** — a Multimedia Artist working across **Adobe After Effects**, **Adobe Photoshop**, **Adobe Premiere**, and **Blender** to create motion graphic projects, artworks, and edits.

---

## Table of Contents

1. [What This Website Does (Features)](#what-this-website-does-features)
2. [How Everything Connects (Simple Visual Flow)](#how-everything-connects-simple-visual-flow)
3. [Project Folder Map](#project-folder-map)
4. [Running the Website on Your Computer](#running-the-website-on-your-computer)
5. [Step-by-Step Guide for CJ (No Coding Experience Needed!)](#step-by-step-guide-for-cj-no-coding-experience-needed)
   - [How to Add a New Video Edit & Pick Its Thumbnail Timestamp](#a-how-to-add-a-new-video-edit--pick-its-thumbnail-timestamp)
   - [How to Add Artworks / Photoshop Stills / Blender Renders](#b-how-to-add-artworks--photoshop-stills--blender-renders)
   - [How to Edit Your Bio, Skillsets, Email, or Social Links](#c-how-to-edit-your-bio-skillsets-email-or-social-links)
   - [How to Change Your Logo or Browser Tab Title](#d-how-to-change-your-logo-or-browser-tab-title)
6. [Tech Stack (For Developers)](#tech-stack-for-developers)
7. [Saving Updates to GitHub & Hosting Live](#saving-updates-to-github--hosting-live)

---

## What This Website Does (Features)

- **Dark Studio Theme ("Nocturne Studio"):** Sleek obsidian dark mode (`#08090C`) with electric mint (`#5EEAD4`) and amber (`#F59E0B`) accents, smooth scroll-reveal text transitions, and responsive layouts for desktop and mobile.
- **Interactive Hero Backdrop & Tactile UI Click Sounds:** A 60fps particle and wave field (`HeroCanvas.tsx`) plus subtle Web Audio tactile click/open/close sound effects (`sfxEngine.ts`) across the entire site—with dedicated header buttons to mute UI sounds or pause ambient motion anytime.
- **Playable Video Showcases with Timestamp Thumbnails:** Drop any `.mp4` motion edit into `public/assets/video/` and choose the exact second (`thumbnailTimeSec`) to use as its card thumbnail—no manual thumbnail exporting required (or supply a custom `thumbnailUrl` image anytime).
- **Filterable & Searchable Work Grid:** Filter works by category (`All Works`, `Motion & Video`, `Visual & Stills`, `Interactive / Code`, `Audio & Sound`), search with `/`, and share direct links to any project via `#work/<slug>`.
- **Studio Lightbox Modal (`MediaModal.tsx`):**
  - **Video & Motion:** Full-width video player with playback controls and auto-looping, plus real-time interactive canvas stages (`GenerativeStage.tsx`) with live sliders.
  - **Visuals & Artworks:** Multi-plate viewer (`VisualInspector.tsx`) with `1.75x` zoom, drag-to-pan inspection, and software/camera specs.
  - **Audio:** Built-in Web Audio synthesizer & frequency visualizer (`AudioVisualizerPlayer.tsx`).
- **Artist Bio, Social Channels & Commission Drawer:** Distinct cards with custom monochrome vector icons for **Instagram · Mograph Edits (`@cjcjay28`)**, **Instagram · Art (`@cj_art28`)**, **TikTok (`@cjcjay28`)**, and **YouTube (`@cjcjay28`)**, plus a slide-over inquiry form.

---

## How Everything Connects (Simple Visual Flow)

Think of the project like a studio gallery with just **two places you ever need to edit**:
1. **`public/assets/`** — Your **Media Folder** (where you drop `.mp4` videos, `.png`/`.jpg` artworks, and your logo).
2. **`src/data/portfolio.ts`** — Your **Master Menu File** (where you type titles, descriptions, bio, social links, and point to the files inside `public/assets/`).

Everything else in `src/components/` reads from `src/data/portfolio.ts` automatically!

```mermaid
flowchart TD
    Assets["1. Media Files (public/assets/video, images, audio)"] --> Data["2. Master List (src/data/portfolio.ts)"]
    Data --> App["Website Shell (src/App.tsx)"]
    App --> Cards["Project Cards (Automatic Video Timestamp Thumbnails)"]
    App --> About["About Section (Bio, Software & Skillsets, Social Links)"]
    App --> Footer["Studio Footer (Navigation & Channels)"]
    Cards -->|Visitor Clicks Card| Lightbox["Studio Lightbox Modal"]
    Lightbox -->|Has videoUrl| VideoPlayer["Plays Your MP4 Video"]
    Lightbox -->|Has frames/images| ArtViewer["Zoom & Pan Artwork Viewer"]
```

---

## Project Folder Map

```text
CJ Multimedia Web App Portfolio/
├── index.html                          # Browser tab title ("CJ-Kun") & tab icon (CJLogo.png)
├── package.json                        # App dependencies and run scripts
├── tsconfig.json                       # TypeScript settings
├── vite.config.ts                      # Local dev server & build config
├── README.md                           # This guide
├── public/
│   └── assets/
│       ├── video/                      # DROP YOUR .mp4 / .webm VIDEOS HERE
│       │   ├── NewJeans - New Jeans.mp4
│       │   ├── Meovv - burningup.mp4
│       │   └── ingshot - beepbeep.mp4
│       ├── images/                     # DROP YOUR LOGO & ARTWORK IMAGES HERE
│       │   └── CJLogo.png
│       └── audio/                      # DROP YOUR .mp3 / .wav TRACKS HERE
└── src/
    ├── main.tsx                        # Starts React & loads styles
    ├── App.tsx                         # Main page layout, modal/drawer state & URL routing
    ├── types/
    │   └── portfolio.ts                # Data structure rules (TypeScript types)
    ├── data/
    │   └── portfolio.ts                # ★ EDIT THIS FILE for bio, socials, and projects
    ├── engines/
    │   ├── audioEngine.ts              # Built-in Web Audio synth & spectrum analyzer
    │   └── sfxEngine.ts                # Tactile Web Audio UI click, open & close sound effects
    ├── styles/
    │   ├── tokens.css                  # Theme colors & font definitions
    │   ├── base.css                    # Base page reset & reduced-motion rules
    │   ├── layout.css                  # Header, hero, grids, about & footer layout
    │   └── components.css              # Cards, modals, buttons, sliders & scroll reveals
    └── components/
        ├── AboutSection.tsx            # Identity badge, bio, skillsets, capabilities & socials
        ├── ArtworkPlates.tsx           # Video timestamp thumbnails, image previews & SVG plates
        ├── AudioVisualizerPlayer.tsx   # Audio player + live frequency bars
        ├── ContactDrawer.tsx           # Commission inquiry drawer & copy-email button
        ├── Footer.tsx                  # 3-column studio footer & back-to-top link
        ├── GenerativeStage.tsx         # Interactive canvas visuals with Tempo/Turbulence/Hue sliders
        ├── Header.tsx                  # Sticky top bar, logo, sound/motion toggles & Inquire CTA
        ├── HeroCanvas.tsx              # Interactive background particle/wave animation
        ├── HeroSection.tsx             # Hero headline, CTA buttons & software strip
        ├── MediaModal.tsx              # Lightbox popup when clicking any project card
        ├── ProjectCard.tsx             # Individual portfolio card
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
Open **`http://localhost:5173/`** in Chrome or Edge. Any edits you save to `src/data/portfolio.ts` update on screen immediately!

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
   - *(Tip: Export as H.264 `.mp4`, ideally under **25–40 MB** so it loads fast for visitors and stays well under GitHub's 100 MB file limit.)*

2. **Open `src/data/portfolio.ts`:**
   - Scroll down until you see `export const PROJECTS: ProjectItem[] = [` (around line 92).
   - You will see existing project blocks wrapped in `{ ... },`.

3. **Copy & paste a new project block** right after `[` (or at the end before `];`):
   ```ts
   {
     id: '10',                                  // Next unique number ('10', '11', etc.)
     slug: 'my-cool-edit',                      // URL-friendly name (lowercase, hyphens only, no spaces)
     title: 'My Cool Edit',                     // Title shown on the card
     subtitle: 'AMV & kinetic typography study', // Short 1-line tagline
     discipline: 'motion',                      // Keep 'motion' so it appears under Motion & Video
     year: '2026',                              // Year created
     role: 'Motion Graphics & Editing',         // Your role
     client: 'Personal Project',                // Client name or 'Personal Project'
     durationOrFormat: '00:30 · MP4 Video',     // Length & format shown in the popup
     accent: '#5eead4',                         // Highlight color
     featured: true,
     tags: ['After Effects', 'Premiere Pro', 'Edit'], // Searchable tags (first 3 show on card)
     description:
       'Write 1-2 sentences explaining the concept or vibe of your edit.',
     processNotes:
       'Created in Adobe After Effects and cut in Adobe Premiere.',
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
     id: '11',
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
         plateKind: 'concrete-01',                 // Fallback tag (keep as-is)
         imageUrl: '/assets/images/cyber-poster.png', // ★ Your real image path!
         specs: '3840 × 2160 · Adobe Photoshop',
       },
     ],
   },
   ```
   Visitors can click your card, switch between multiple plates, and click **Inspect 1.75x** to zoom and drag around the details.

---

### C. How to Edit Your Bio, Skillsets, Email, or Social Links

Open **`src/data/portfolio.ts`** and look at the top section (`ARTIST_PROFILE`, lines 3–82):
- **`bio`**: Edit the text inside quotes `'...'`. Each line in the `[ ... ]` list becomes one paragraph.
- **`toolkit`**: Add or remove pills under **Software & Skillsets** (e.g., `'Adobe After Effects'`, `'Blender'`, `'VFX'`).
- **`email`**: Change `'hello@cjstudio.art'` to your real contact email.
- **`socials`**: Update any URL, `@handle`, label, or `note` (e.g., keeping your Art Instagram and Mograph Edits Instagram clearly separated).

---

### D. How to Change Your Logo or Browser Tab Title

- **Logo Image:** Replace **`public/assets/images/CJLogo.png`** with a new square PNG named `CJLogo.png`. It automatically updates the browser tab icon, top navigation bar, About card, and footer.
- **Browser Tab Title:** Open **`index.html`** and edit line 6:
  ```html
  <title>CJ-Kun</title>
  ```

---

## Tech Stack (For Developers)

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18 + TypeScript 5 |
| **Build Tool** | Vite 6 |
| **Styling** | Modular CSS (`tokens.css`, `base.css`, `layout.css`, `components.css`) |
| **Graphics & Media** | HTML5 `<video>` (fragment timestamp capture), HTML5 `<canvas>`, inline SVG |
| **Audio** | Web Audio API (`AudioContext`, `OscillatorNode`, `AnalyserNode`) |
| **Icons** | `lucide-react` + custom geometric SVG marks (`SocialIcon.tsx`) |

---

## Saving Updates to GitHub & Hosting Live

### First-Time Upload to GitHub
A `.gitignore` file is already included so `node_modules/` and `dist/` are safely ignored. Run these commands once in your project folder:

```bash
git init
git add .
git commit -m "Initial commit: CJ Multimedia Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### Whenever You Add New Videos or Artworks Later
```bash
git add .
git commit -m "Add new motion edit project"
git push
```

### Free Live Hosting (Vercel or Netlify)
1. Sign in to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/) with your GitHub account.
2. Import your portfolio repository.
3. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Every time you run `git push`, your live website updates automatically!

# Editorial Book Portfolio — Volume I

An interactive **3D editorial hardcover book portfolio** styled after a classic French literary / Bossa Nova & Jazz magazine. Built with **Next.js (App Router, Static Export)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber** loading custom modular `.stl` book geometry modeled in **Blender**.

---

## Features

- **100% Client-Side Compute (`output: 'export'`)** — Zero hosting server CPU/RAM load. Every React render, page transition, and Three.js WebGL calculation runs on the visitor's PC, laptop, or smartphone.
- **Custom Blender 3D Hardcover Book (`.stl`)** — Opens smoothly into a permanent overhead desk pose with **all 6 portfolio chapters projected directly inside the open book's left & right pages**, physical top-edge bookmark tabs, embossed brass clasps, silk ribbon, and real arched 3D page turns.
- **Adaptive WebGL / OpenGL Optimization** — Vertex-indexed STL geometry (`mergeVertices`), shared memoized materials, baked directional shadow maps (0 shadow passes while idle), procedural soft radial desk shadow (no heavy per-frame `ContactShadows` FBO blur), `PerformanceMonitor` auto-scaling, **Auto / High / Eco** GPU switcher, background tab pause (`frameloop="never"`), and `public/_headers` immutable CDN caching.
- **Rich 3D Visitor Interactions** — Drag the closed tome to inspect it, hover the closed cover / **Open Book** CTA for a cover peek, hover **Prev / Next** controls to gently lift a 3D page corner, swipe horizontally on touch screens to turn pages, or open **Inspect 3D** to orbit 360° with `OrbitControls`.
- **Tactile Paper & Editorial Aesthetic** — Six distinct paper textures (`.webp`) paired with Google Fonts (`Playfair Display`, `Cormorant Garamond`, and `DM Sans`).
- **6 Modular Portfolio Chapters**:
  1. **I · Cover & Prelude** (`#hero`) — Masthead, tagline, CTA buttons, stats, studio book-stack illustration, and Table des Matières.
  2. **II · About Me** (`#about`) — Personal introduction with drop-cap, 3×4 archival Pas Photo frame (with automatic SVG placeholder), education, personal details, and ripped paper note.
  3. **III · Craft & Skills** (`#skills`) — Grouped technical & creative skills with proficiency meters (`Core` / `Proficient` / `Familiar`), soft skills, and lab explorations.
  4. **IV · Selected Works** (`#projects`) — Filterable project catalog cards with highlights, tech stack tags, and live/repository links.
  5. **V · Experience** (`#experience`) — Chronological PKL (Praktik Kerja Lapangan) & part-time timeline with category filters and manila folder dossier header.
  6. **VI · Reach Out** (`#contact`) — Wax-sealed envelope card, one-click email copy, static `mailto:` postcard composer, and social directory.
- **URL Hash Sync & Keyboard Navigation** — Supports deep links (`#hero`..`#contact`), `ArrowLeft` / `ArrowRight` page turning, `Escape` to exit Inspect 3D, and a **Replay** button in the navbar.

---

## Client-Side Compute & WebGL Optimization

| Area | Optimization | Benefit |
| :--- | :--- | :--- |
| **Hosting Compute** | `output: 'export'` static HTML/JS/CSS/assets | **0% server CPU** — host on any static CDN (Cloudflare Pages, Netlify, Vercel, GitHub Pages) |
| **Payload & Caching** | Unused ~14.8 MB source files moved to `archive-sources/`; `public/_headers` sets `immutable` 1-year cache on `/models/*`, `/assets/*`, `/_next/static/*` | Dramatically smaller first load & near-zero repeat bandwidth |
| **Geometry** | `mergeVertices(geo, 1e-4)` after normals & UVs | Indexed GPU vertex buffers cut VRAM & vertex shader work while keeping sharp edges crisp |
| **Shadows** | Procedural 256×256 radial shadow plane replaces `<ContactShadows>`; `ShadowMapController` disables `autoUpdate` when idle | **0 shadow-pass draw calls/sec** while reading |
| **Materials** | Shared memoized `THREE.MeshStandardMaterial` instances | Fewer shader duplicates & GPU state changes |
| **Battery / FPS** | `useGraphicsProfile` + Drei `<PerformanceMonitor>` + `visibilitychange` pause + **Auto / High / Eco** switcher | Smooth FPS on low-end laptops/phones & 0% GPU usage in background tabs |
| **Context Resilience** | `webglcontextlost` / `webglcontextrestored` + leather-frame fallback | Graceful recovery after mobile sleep or on devices without WebGL |

---

## Project Structure

```text
portofolio/
├── public/
│   ├── assets/
│   │   ├── background/        # Full-bleed paper, watercolor & fold backgrounds (.webp + source .png)
│   │   ├── components/        # Editorial illustrations (desk stack, ripped note, manila folder, envelope)
│   │   ├── navbar/            # Open book emblem, bookmark slip & closed journal icon
│   │   └── paper-textures/    # Cream, vintage, grid, kraft & linen chapter textures
│   └── models/                # Blender-exported binary STL parts (Y-up, spine-hinged at X=0, Y=0)
│       ├── book-cover-left.stl
│       ├── book-cover-right.stl
│       ├── book-spine.stl
│       ├── book-pages-block.stl
│       ├── book-flip-page.stl
│       └── book-full.stl      # Assembled closed preview (not loaded at runtime)
├── src/
│   ├── app/
│   │   ├── globals.css        # Paper texture CSS variables & editorial utilities
│   │   ├── layout.tsx         # Google Fonts setup & metadata
│   │   └── page.tsx           # Main UI shell wiring 3D book, Navbar & 6 chapters
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── pages/             # PageTransitionWrapper, EditorialHeader & 6 page components
│   │   └── three/             # STLBookModel, BookScene & SSR-safe BookSceneWrapper
│   ├── data/
│   │   └── portfolio.ts       # ★ Single file to edit all portfolio content
│   └── types/
│       └── portfolio.ts       # TypeScript schema for all chapters
├── next.config.mjs            # output: 'export', images: { unoptimized: true }
├── package.json
├── progress.md                # Build log, verification summary & remaining user tasks
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (or 20+ LTS recommended)
- **npm** 9+

### Run in Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run lint        # ESLint check (eslint .)
```

### Build Static Export (`out/`)

```bash
npm run build
```

Because `next.config.mjs` sets `output: 'export'` and `images: { unoptimized: true }`, this compiles the app and writes a fully static site into `out/`:

- `out/index.html` and `out/404.html`
- `out/_next/` (JS/CSS chunks and font assets)
- `out/assets/` (paper textures and UI illustrations)
- `out/models/` (Blender `.stl` book parts)

To preview the static export locally before deploying:

```bash
npx serve out
```

---

## Customizing Your Content (`src/data/portfolio.ts`)

Almost every piece of text, metadata, link, skill, project, and experience entry lives in **`src/data/portfolio.ts`**, typed against **`src/types/portfolio.ts`**.

| Section Key | Page | What You Can Customize |
| :--- | :--- | :--- |
| `meta` | Global | `siteTitle`, `siteDescription`, `bookSpineTitle`, `editionYear`, `colophon` |
| `pages` | Global | Chapter numerals, slugs, titles, French tags, subtitles, and `paperVariant` (`cream`, `vintage`, `grid`, `kraft`, `linen`, `watercolor`) |
| `hero` | Page I | Name, monogram, role title, tagline, location, availability badge, quote, CTA buttons, and highlight stats |
| `about` | Page II | Intro paragraphs, `pasPhoto` config, personal details, education, handwritten note, and interests |
| `skills` | Page III | Skill groups (`Core` / `Proficient` / `Familiar`), soft skills, and current explorations |
| `projects` | Page IV | Project cards, categories, highlights, tech tags, accent colors, and live/repo URLs |
| `experience` | Page V | PKL & part-time timeline items, organizations, periods, responsibilities, and tools |
| `contact` | Page VI | Email, phone, location, availability note, and social platform links |

After editing `src/data/portfolio.ts`, run `npm run build` again to regenerate `out/`.

---

## How to Replace the Pas Photo

By default, `about.pasPhoto.imageUrl` is `null`, so `AboutPage.tsx` automatically displays a clean 3×4 archival SVG portrait placeholder.

To use your own photo:

1. Prepare a portrait image with a **3×4 aspect ratio** (e.g., `600×800` px or `900×1200` px, `.jpg`, `.png`, or `.webp`).
2. Save it inside `public/assets/`, for example:
   ```text
   public/assets/pas-photo.jpg
   ```
3. Open `src/data/portfolio.ts` and update `about.pasPhoto`:
   ```ts
   pasPhoto: {
     imageUrl: '/assets/pas-photo.jpg',
     alt: 'Pas Photo <Your Name>',
     caption: 'Pas Photo · 3×4 Editorial Edition',
     stampText: 'BANDUNG · 2025',
     archiveCode: 'FIG. 02 — ID/XX-01',
   },
   ```
4. Reload the dev server (or re-run `npm run build`). Next.js serves files from `public/` at the root path, so `public/assets/pas-photo.jpg` maps to `/assets/pas-photo.jpg`.

---

## How the Blender STL 3D Book Works

The 3D book is split into modular binary `.stl` parts modeled in Blender as a French literary / field guide tome and exported directly in **Three.js Y-up coordinate space** (total runtime mesh budget: **57,440 triangles**, well under 150k tris).

### Exported Parts (`public/models/`)

| File | Triangles | Size | Role |
| :--- | ---: | ---: | :--- |
| `book-cover-left.stl` | 3,502 | ~171 KB | Front cover with embossed compass-rose medallion, title cartouche, French joint grooves, corner clasps & inner turn-in |
| `book-cover-right.stl` | 1,860 | ~91 KB | Back cover with double-border frame, colophon seal, corner clasps & inner turn-in |
| `book-spine.stl` | 36,518 | ~1.78 MB | Curved leather spine with 5 raised ribs (nerfs), twin fillets, title plaque & braided headbands |
| `book-pages-block.stl` | 9,984 | ~488 KB | Stepped deckle-edge paper strata & gull-wing spine dip |
| `book-flip-page.stl` | 5,576 | ~272 KB | Solid double-sided arched folio page with subtle corner curl for page-turn transitions |
| `book-full.stl` | 51,864 | ~2.53 MB | Assembled closed preview mesh (kept as reference; not loaded by the app) |

### Rigging, Textures & Animation

- **Spine Hinge Alignment**: Every part is pre-aligned to the spine hinge axis along **Z** at **`X = 0, Y = 0`** (book lies flat in XZ, Y is thickness/up, `-Z` is top/head, `+Z` is bottom/tail). **`STLBookModel.tsx` intentionally never calls `geometry.center()`** so cover and page rotations pivot cleanly around the spine without clipping.
- **Box-Projected UVs & Multi-Material Splitting**: Because `.stl` files do not store UVs or material slots, `STLBookModel.tsx` computes missing vertex normals, generates box-projected UVs, and splits the sculpted covers into **bordeaux leather**, **antique brass clasps/medallion**, and **interior linen endpapers**, applying the `.webp` textures from `public/assets/paper-textures/`.
- **Opening Sequence**: The book starts closed, floats gently under flickering candlelight, opens `book-cover-left.stl` (`rotation.z`: `0` → `~170°` / `Math.PI * 0.945`), zooms the camera onto the open spread, and then transitions smoothly to reveal the active chapter page. Users can press **Open Book** or **Skip Intro**, and replay it anytime via the navbar.
- **Page-Turn Animation**: Changing `activePage` (1–6) flips `book-flip-page.stl` (`position={[0, 0.175, 0]}`) across the spine (`rotation.z`: `0` → `Math.PI * 0.96`, or reversed when going back) synchronized with Framer Motion's directional `PageTransitionWrapper`.
- **Static-Export Safety**: `BookSceneWrapper.tsx` wraps `BookScene.tsx` with `next/dynamic(..., { ssr: false })`, preventing WebGL/Three.js code from executing during Next.js static prerendering.

### Replacing or Re-exporting Models

If you edit the book in Blender:
1. Keep the spine hinge along `Z` at `X = 0, Y = 0` in Y-up space.
2. Export each part as a binary `.stl` overwriting the matching filename in `public/models/`.
3. Verify normals point outward and avoid exceeding ~150k total triangles for fast web loading.

---

## Deploying `out/`

After running `npm run build`, deploy the contents of `out/` to any static hosting provider:

- **Netlify / Cloudflare Pages**: Set build command to `npm run build` and publish/output directory to `out`.
- **Vercel**: Set output directory to `out` (Next.js static export is auto-detected).
- **GitHub Pages**: Publish the `out/` directory (if serving under a repository subpath like `/my-repo`, add `basePath: '/my-repo'` and `assetPrefix: '/my-repo'` to `next.config.mjs`, or adjust relative asset paths accordingly).

---

## Tech Stack

- **Framework**: Next.js 16 (Turbopack, `output: 'export'`), React 19, TypeScript 5
- **Styling**: Tailwind CSS 3, custom editorial paper CSS utilities
- **3D**: Three.js, `@react-three/fiber`, `@react-three/drei`, `STLLoader`
- **Motion & Icons**: Framer Motion, `lucide-react`
- **Fonts**: `Playfair Display`, `Cormorant Garamond`, `DM Sans` (`next/font/google`)

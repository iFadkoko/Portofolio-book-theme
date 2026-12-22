# Project History & Handoff Log

File ini merangkum seluruh pekerjaan, keputusan teknis, perubahan terbaru, dan status saat ini di workspace `D:\Coding2\portofolio` agar mudah dilanjutkan di sesi atau aplikasi berikutnya (misalnya **Antigravity Desktop**).

---

## 1. Gambaran Umum Proyek

- **Tujuan**: Website portofolio lamaran kerja bertema **paper texture** & **editorial buku 3D** dengan nuansa tipografi musik **French Bossa Nova / Jazz**.
- **Stack Utama**:
  - **Next.js (`15.5.31`)** + **React (`19.3.1`)** + **TypeScript (`5.9.3`)** + **Tailwind CSS (`3.4.19`)**
  - **Static Export**: Dikonfigurasi dengan `output: 'export'` dan `images: { unoptimized: true }` di `next.config.mjs`.
  - **3D Engine**: `three` (`0.187.0`), `@react-three/fiber` (`9.8.2`), `@react-three/drei` (`10.7.9`), `STLLoader`.
  - **Animasi & Ikon**: `framer-motion` (`12.43.0`), `lucide-react` (`0.511.0`).
- **Tipografi**: `Cormorant_Garamond`, `Playfair_Display`, dan `DM_Sans` via `next/font/google` di `src/app/layout.tsx`.

---

## 2. Kronologi Pekerjaan yang Telah Dilakukan

### Tahap 1 — Generasi Aset `.webp` (Paper Texture, Navbar, & Komponen)
1. Menghasilkan **12 aset gambar baru** dan mengonversinya ke format **`.webp`** menggunakan `sharp`:
   - **`public/assets/paper-textures/`**:
     - `paper-cream-cotton.webp`
     - `paper-kraft-recycled.webp`
     - `paper-linen-pressed.webp`
     - `paper-vintage-aged.webp`
     - `paper-grid-notebook.webp`
   - **`public/assets/navbar/`**:
     - `navbar-open-book.webp`
     - `navbar-bookmark-tab.webp`
     - `navbar-closed-journal.webp`
   - **`public/assets/components/`**:
     - `hero-desk-book-stack.webp`
     - `card-ripped-paper-note.webp`
     - `resume-manila-folder.webp`
     - `contact-envelope-letter.webp`
2. Aset bawaan di `background/` juga dipindahkan rapi ke `public/assets/background/` tanpa menghapus file aslinya.

---

### Tahap 2 — Pembangunan Proyek, Model 3D Blender, Scene Three.js, & 6 Halaman Portofolio

1. **Scaffold & Data (`next.config.mjs`, `src/app/`, `src/types/`, `src/data/`)**:
   - Mengatur `transpilePackages: ['three', '@react-three/fiber', '@react-three/drei']` agar kompatibel dengan Next.js static export.
   - Menambahkan utilitas CSS tekstur kertas (`.paper-cream`, `.paper-vintage`, `.paper-grid`, `.paper-kraft`, `.paper-linen`, `.paper-watercolor`, `.paper-crumpled`) di `src/app/globals.css`.
   - Membuat skema TypeScript di `src/types/portfolio.ts` dan data dummy yang mudah diedit di `src/data/portfolio.ts`.

2. **Model 3D Buku via Blender MCP (`public/models/*.stl`)**:
   - Dibuat di Blender dan diekspor dalam format binary `.stl` langsung ke ruang koordinat Y-up Three.js dengan engsel tulang punggung (*spine hinge*) sejajar sumbu Z di `X = 0, Y = 0`:
     - `book-cover-left.stl` (sampul depan + medali & ornamen kuningan)
     - `book-cover-right.stl` (sampul belakang)
     - `book-spine.stl` (punggung buku kulit dengan 5 *raised ribs*)
     - `book-pages-block.stl` (blok halaman bertingkat)
     - `book-flip-page.stl` (lembar halaman melengkung untuk animasi balik halaman)
     - `book-full.stl` (preview gabungan tertutup, tidak dimuat saat runtime)

3. **Scene Three.js (`src/components/three/`)**:
   - `STLBookModel.tsx`: Memuat 5 file `.stl` modular via `useLoader(STLLoader, ...)`, menghitung normal yang hilang, memproyeksikan UV box untuk tekstur `.webp`, memisahkan material kulit bordeaux, kuningan antik, dan linen interior, serta menambahkan pita pembatas buku.
   - `BookScene.tsx`: `<Canvas>` dengan pencahayaan hangat ala *candlelight*, `ContactShadows`, partikel debu keemasan (`Sparkles`), `CameraRig` zoom-in, tombol **Open Book** & **Skip Intro**, serta `CanvasErrorBoundary`.
   - `BookSceneWrapper.tsx`: Pembungkus `next/dynamic(..., { ssr: false })` agar build static export Next.js aman dari error SSR.

4. **Navbar & 6 Halaman Portofolio (`src/components/`)**:
   - `Navbar.tsx`: Navigasi editorial memakai aset `.webp` navbar, drawer mobile, dan tombol **Replay Book Opening**.
   - `PageTransitionWrapper.tsx` & `EditorialHeader.tsx`: Transisi antar halaman bergaya balik halaman buku (Framer Motion) yang tersinkron dengan scene 3D.
   - 6 Halaman Modular di `src/components/pages/`:
     1. `HeroPage.tsx` — Hero section + *Table des Matières*
     2. `AboutPage.tsx` — Perkenalan diri + frame **Pas Photo 3×4** (saat ini SVG placeholder)
     3. `SkillsPage.tsx` — Repertoar skill teknis & soft skill
     4. `ProjectsPage.tsx` — Katalog proyek portofolio dengan filter
     5. `ExperiencePage.tsx` — Timeline pengalaman PKL & Part-time
     6. `ContactPage.tsx` — Kontak, copy email, mailto postcard, dan sosial media
   - Semuanya terintegrasi di `src/app/page.tsx` dengan sinkronisasi URL hash (`#hero`..`#contact`) dan navigasi keyboard (`ArrowLeft`/`ArrowRight`).

5. **Verifikasi Awal & Dokumentasi**:
   - `npm run typecheck`, `npm run lint`, dan `npm run build` diverifikasi lulus dengan 0 error/warning dan menghasilkan folder statis `out/`.
   - Dibuat `README.md` dan `progress.md`.

---

### Tahap 3 — Evaluasi 3D & Perbaikan Bug Animasi (`src/components/three/STLBookModel.tsx`)
Berdasarkan evaluasi visual pengguna pada animasi pembuka buku:
1. **Perbaikan Rotasi `book-spine` (90°)**:
   - Sebelumnya `book-spine.stl` tidak memiliki ref animasi sehingga tetap berdiri vertikal (`rotation.z = 0`) dan menghalangi bagian tengah halaman saat buku terbuka.
   - Kini `spineMeshRef` berotasi halus sebesar `coverT * (Math.PI * 0.5)` (**90°**) dan turun `position.y = coverT * -0.18` mengikuti pembukaan sampul, sehingga punggung buku masuk rapi di bawah lipatan tengah halaman.
2. **Penambahan Jumlah Lembaran Halaman (Lebih Dramatis)**:
   - **Tumpukan Halaman Kiri (`LEFT_STACK_COUNT = 4`)**: Menampilkan 4 lembar halaman berlapis di sisi kiri saat buku terbuka.
   - **Cascade Pembuka (`INTRO_CASCADE_COUNT = 6`)**: 6 lembar halaman membalik bergantian secara berjenjang (*staggered cascade*) dengan lengkungan terangkat (*arcLift*) selama animasi pembuka (`OPENING_DURATION = 2.65` detik).
   - **Cascade Ganti Halaman (`TURN_CASCADE_COUNT = 3`)**: 3 lembar halaman membalik beriringan setiap kali berpindah antar halaman (`FLIP_DURATION = 0.82` detik).
3. **Verifikasi Pasca-Perubahan**:
   - `npm run typecheck` (`tsc --noEmit`) — **Pass** (exit code 0).
   - `npm run lint` (`next lint`) — **Pass** (exit code 0, tanpa warning/error).

---

## 3. Catatan untuk Melanjutkan di Sesi Berikutnya

- **Build Statis Terbaru**: Setelah perbaikan Tahap 3 di `STLBookModel.tsx`, jalankan `npm run build` lagi sebelum deploy agar folder `out/` memuat animasi 3D terbaru.
- **Konten Pribadi**: Ganti data dummy di `src/data/portfolio.ts` dan tambahkan foto asli ke `public/assets/pas-photo.jpg` (lalu isi `about.pasPhoto.imageUrl`).
- **Daftar Tugas Opsional / Sisa**: Lihat bagian *"Not Yet Done / Left for the User"* di `progress.md`.

import type { PortfolioData } from '@/types/portfolio';

/**
 * ============================================================================
 * PORTFOLIO CONTENT DATA (EDITABLE)
 * ============================================================================
 * Replace the dummy content below with your own personal details, skills,
 * projects, PKL & part-time experiences, and social links.
 *
 * Tip: To add your real Pas Photo, place your image inside `public/assets/`
 * (for example `public/assets/pas-photo.jpg`) and set
 * `about.pasPhoto.imageUrl = '/assets/pas-photo.jpg'`.
 * ============================================================================
 */

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: 'Raka Pratama — Editorial Portfolio Volume I',
    siteDescription:
      'Interactive 3D editorial book portfolio showcasing web development, UI craft, PKL, and part-time studio work.',
    bookSpineTitle: 'CARNET DE PORTFOLIO — VOL. I',
    editionYear: '2025',
    colophon: 'Set in Playfair Display, Cormorant Garamond & DM Sans.',
  },

  pages: [
    {
      id: 1,
      slug: 'hero',
      numeral: 'I',
      title: 'Cover & Prelude',
      shortLabel: 'Prelude',
      frenchTag: 'Chapitre I · Ouverture',
      subtitle: 'Introduction to the volume & creative direction',
      paperVariant: 'cream',
    },
    {
      id: 2,
      slug: 'about',
      numeral: 'II',
      title: 'About Me',
      shortLabel: 'About',
      frenchTag: 'Chapitre II · Portrait',
      subtitle: 'Perkenalan diri, latar belakang & pas photo',
      paperVariant: 'vintage',
    },
    {
      id: 3,
      slug: 'skills',
      numeral: 'III',
      title: 'Craft & Skills',
      shortLabel: 'Skills',
      frenchTag: 'Chapitre III · Savoir-Faire',
      subtitle: 'Keahlian teknis, desain antarmuka & tools harian',
      paperVariant: 'grid',
    },
    {
      id: 4,
      slug: 'projects',
      numeral: 'IV',
      title: 'Selected Works',
      shortLabel: 'Projects',
      frenchTag: 'Chapitre IV · Archives',
      subtitle: 'Kumpulan projek pilihan & eksperimen interaktif',
      paperVariant: 'linen',
    },
    {
      id: 5,
      slug: 'experience',
      numeral: 'V',
      title: 'Experience',
      shortLabel: 'Experience',
      frenchTag: 'Chapitre V · Parcours',
      subtitle: 'Pengalaman PKL, kerja part-time & kolaborasi tim',
      paperVariant: 'kraft',
    },
    {
      id: 6,
      slug: 'contact',
      numeral: 'VI',
      title: 'Reach Out',
      shortLabel: 'Contact',
      frenchTag: 'Chapitre VI · Correspondance',
      subtitle: 'Mari terhubung melalui email & media sosial',
      paperVariant: 'watercolor',
    },
  ],

  /* -------------------------------------------------------------------------
   * PAGE 1 — HERO
   * ----------------------------------------------------------------------- */
  hero: {
    editionLabel: 'Édition Personnelle · Volume I · 2025',
    greeting: 'Bonjour & Selamat Datang',
    fullName: 'Raka Pratama',
    monogram: 'RP',
    roleTitle: 'Creative Frontend Developer & UI Craftsperson',
    tagline:
      'Merancang pengalaman web yang hangat, taktil, dan rapi—memadukan kode modern, tipografi editorial, serta sentuhan interaktif 3D.',
    location: 'Bandung, Indonesia',
    availabilityBadge: 'Open for Internship, Part-Time & Freelance',
    quote:
      'Good interfaces read like a well-bound book: quiet rhythm, clear structure, and a pleasure to turn every page.',
    quoteAuthor: 'Atelier Note, No. 01',
    ctaPrimary: {
      label: 'Explore Selected Works',
      targetPage: 4,
    },
    ctaSecondary: {
      label: 'Read About Me',
      targetPage: 2,
    },
    deskIllustrationPath: '/assets/components/hero-desk-book-stack.webp',
    stats: [
      { value: '06+', label: 'Shipped Web Projects' },
      { value: '2+', label: 'Years Coding & Design' },
      { value: 'PKL & PT', label: 'Industry Experience' },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 2 — ABOUT & PAS PHOTO
   * ----------------------------------------------------------------------- */
  about: {
    sectionTitle: 'Perkenalan Diri',
    frenchSubtitle: 'Portrait d’un Artisan Numérique',
    headline: 'Menjembatani estetika cetak klasik dengan teknologi web modern.',
    introParagraphs: [
      'Halo! Saya Raka Pratama, seorang pengembang antarmuka web dan pelajar rekayasa perangkat lunak yang berbasis di Bandung. Saya menyukai proses mengubah ide abstrak menjadi produk digital yang terasa personal, cepat, dan mudah digunakan.',
      'Ketertarikan saya bermula dari kebiasaan mengoleksi majalah desain, sampul piringan hitam jazz, dan buku catatan kertas. Kebiasaan itu memengaruhi cara saya menulis kode: memperhatikan detail tipografi, ritme spasi, serta micro-interaction yang halus.',
      'Melalui pengalaman PKL (Praktik Kerja Lapangan) dan pekerjaan part-time, saya terbiasa bekerja dengan deadline nyata, berkolaborasi bersama desainer dan backend engineer, serta menjaga kualitas kode tetap bersih dan mudah dirawat.',
    ],
    pasPhoto: {
      imageUrl: null, // Replace with '/assets/pas-photo.jpg' once you add your photo
      alt: 'Pas Photo Raka Pratama',
      caption: 'Pas Photo · 3×4 Editorial Edition',
      stampText: 'BANDUNG · 2025',
      archiveCode: 'FIG. 02 — ID/RP-01',
    },
    personalDetails: [
      { label: 'Nama Lengkap', value: 'Raka Pratama Wijaya' },
      { label: 'Domisili', value: 'Bandung, Jawa Barat, Indonesia' },
      { label: 'Fokus Utama', value: 'Frontend Web, UI Engineering & 3D Web' },
      { label: 'Bahasa', value: 'Bahasa Indonesia (Native), English (Working)' },
    ],
    education: {
      institution: 'SMK / Politeknik Teknologi Kreatif Bandung',
      major: 'Rekayasa Perangkat Lunak (Software Engineering)',
      period: '2022 — Sekarang',
      note: 'Aktif di klub desain web & eksperimen grafis interaktif.',
    },
    handwrittenNote: {
      title: 'Catatan Kecil',
      body: 'Selalu terbuka untuk diskusi projek kreatif, kolaborasi tim kecil, atau sekadar berbagi playlist Bossa Nova sambil ngoding.',
      signature: '— Raka',
    },
    interests: [
      'French Bossa Nova & Jazz',
      'Editorial Typography',
      'Interactive 3D / WebGL',
      'Analog Photography',
      'Coffee & Sketchbooks',
    ],
    rippedNoteAssetPath: '/assets/components/card-ripped-paper-note.webp',
  },

  /* -------------------------------------------------------------------------
   * PAGE 3 — SKILLS
   * ----------------------------------------------------------------------- */
  skills: {
    sectionTitle: 'Skill & Keahlian',
    frenchSubtitle: 'Répertoire de Savoir-Faire',
    intro:
      'Kumpulan teknologi, framework, dan perangkat desain yang saya gunakan sehari-hari untuk membangun aplikasi web dari sketsa hingga produksi.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & Interactive Web',
        frenchLabel: 'I · Interface',
        description:
          'Membangun antarmuka responsif, aksesibel, dan kaya animasi dengan arsitektur komponen yang rapi.',
        skills: [
          {
            name: 'Next.js & React',
            level: 'Core',
            proficiency: 90,
            note: 'App Router, Static Export, Custom Hooks',
          },
          {
            name: 'TypeScript',
            level: 'Core',
            proficiency: 86,
            note: 'Strict typing, modular schema design',
          },
          {
            name: 'Tailwind CSS',
            level: 'Core',
            proficiency: 92,
            note: 'Design tokens, editorial layouts',
          },
          {
            name: 'Framer Motion',
            level: 'Proficient',
            proficiency: 82,
            note: 'Page transitions & tactile micro-motion',
          },
          {
            name: 'Three.js / React Three Fiber',
            level: 'Familiar',
            proficiency: 74,
            note: 'STL/GLTF loading, lighting & camera choreography',
          },
        ],
      },
      {
        id: 'backend',
        title: 'Backend, Data & Workflow',
        frenchLabel: 'II · Système',
        description:
          'Integrasi API, manajemen konten, dan alur deployment modern untuk aplikasi siap pakai.',
        skills: [
          {
            name: 'Node.js & REST APIs',
            level: 'Proficient',
            proficiency: 78,
            note: 'Express, API routes, JSON data modeling',
          },
          {
            name: 'PostgreSQL / Supabase',
            level: 'Familiar',
            proficiency: 72,
            note: 'Auth, relational tables, storage',
          },
          {
            name: 'Git & GitHub',
            level: 'Core',
            proficiency: 88,
            note: 'Branching, PR reviews, CI deploys',
          },
          {
            name: 'Static Hosting & Vercel',
            level: 'Proficient',
            proficiency: 85,
            note: 'Static export, performance tuning',
          },
        ],
      },
      {
        id: 'design',
        title: 'Visual Design & 3D Craft',
        frenchLabel: 'III · Atelier',
        description:
          'Merancang sistem visual, prototipe interaktif, serta aset 3D ringan untuk web.',
        skills: [
          {
            name: 'Figma & UI Prototyping',
            level: 'Core',
            proficiency: 88,
            note: 'Component libraries, wireframes, handoff',
          },
          {
            name: 'Editorial Layout & Typography',
            level: 'Proficient',
            proficiency: 84,
            note: 'Grid hierarchy, print-inspired web design',
          },
          {
            name: 'Blender 3D Basics',
            level: 'Familiar',
            proficiency: 70,
            note: 'Hard-surface modeling, STL/GLB export',
          },
          {
            name: 'WebP & Asset Optimization',
            level: 'Proficient',
            proficiency: 82,
            note: 'Texture prep & fast loading budgets',
          },
        ],
      },
    ],
    softSkills: [
      'Kolaborasi Tim Lintas Divisi',
      'Komunikasi Progres yang Jelas',
      'Perhatian pada Detail Visual',
      'Manajemen Waktu (Studi + Part-Time)',
      'Dokumentasi Kode yang Rapi',
    ],
    currentlyExploring: [
      'GLSL Custom Shaders',
      'Web Audio API Soundscapes',
      'Design Systems Accessibility (WCAG)',
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 4 — PORTFOLIO PROJECTS
   * ----------------------------------------------------------------------- */
  projects: {
    sectionTitle: 'Portofolio Projek',
    frenchSubtitle: 'Catalogue des Œuvres Choisies',
    intro:
      'Beberapa projek pilihan dari studi, kerja praktik, dan eksplorasi pribadi—masing-masing dirancang dengan fokus pada cerita visual dan performa.',
    projects: [
      {
        id: 'atelier-kafe',
        catalogNumber: 'NO. 01',
        title: 'Maison Kopi — Digital Menu & Roastery Journal',
        subtitle: 'Editorial storefront & interactive roast guide',
        category: 'Web Application',
        year: '2025',
        role: 'Lead Frontend & UI Designer',
        summary:
          'Website katalog dan cerita biji kopi untuk kedai kopi independen dengan nuansa kertas koran hangat, filter profil rasa interaktif, dan pesanan cepat via WhatsApp.',
        highlights: [
          'Waktu muat halaman di bawah 1.2 detik dengan static export & aset WebP',
          'Sistem filter asal biji kopi dan catatan rasa yang mudah dikelola via JSON',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        featured: true,
        liveUrl: 'https://example.com/maison-kopi',
        repoUrl: 'https://github.com/example/maison-kopi',
        accent: 'bordeaux',
      },
      {
        id: 'carnet-notes',
        catalogNumber: 'NO. 02',
        title: 'Carnet — Markdown Study & Field Notes App',
        subtitle: 'Minimalist digital notebook for students',
        category: 'Productivity Tool',
        year: '2024',
        role: 'Full-Stack Developer',
        summary:
          'Aplikasi pencatat pelajaran berbasis web dengan tampilan buku tulis grid, dukungan Markdown live preview, pencarian cepat, dan ekspor catatan ke PDF.',
        highlights: [
          'Penyimpanan lokal otomatis (offline-first) dengan sinkronisasi cloud opsional',
          'Shortcut keyboard lengkap untuk berpindah bab tanpa menyentuh mouse',
        ],
        techStack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
        featured: true,
        liveUrl: 'https://example.com/carnet-notes',
        repoUrl: 'https://github.com/example/carnet-notes',
        accent: 'brass',
      },
      {
        id: 'vinyle-radio',
        catalogNumber: 'NO. 03',
        title: 'Disque Bleu — Bossa Nova Focus Player',
        subtitle: 'Ambient vinyl desk companion for coding sessions',
        category: 'Interactive Experiment',
        year: '2024',
        role: 'Creative Coder',
        summary:
          'Pemutar musik fokus bergaya piringan hitam dengan animasi turntable halus, timer Pomodoro terintegrasi, dan daftar putar akustik untuk sesi belajar atau bekerja.',
        highlights: [
          'Visualisasi piringan berputar 60fps dengan kontrol tempo & suasana ruang',
          'Desain responsif yang nyaman dibuka berdampingan di layar laptop',
        ],
        techStack: ['Next.js', 'Three.js', 'Web Audio API', 'CSS Variables'],
        liveUrl: 'https://example.com/disque-bleu',
        repoUrl: 'https://github.com/example/disque-bleu',
        accent: 'sage',
      },
      {
        id: 'arsip-pkl-dashboard',
        catalogNumber: 'NO. 04',
        title: 'Arsip Studio — Client Asset & Invoice Portal',
        subtitle: 'Internal dashboard built during PKL',
        category: 'Internal Tool',
        year: '2024',
        role: 'Frontend Intern (PKL)',
        summary:
          'Dashboard internal untuk tim agensi desain guna melacak status revisi klien, tautan file final, serta ringkasan progres mingguan dalam satu halaman bersih.',
        highlights: [
          'Mempercepat proses pencarian aset proyek antar desainer hingga ~40%',
          'Dilengkapi mode cetak rapi untuk laporan progres klien',
        ],
        techStack: ['React', 'TypeScript', 'REST API', 'Tailwind CSS'],
        repoUrl: 'https://github.com/example/arsip-studio',
        accent: 'espresso',
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 5 — EXPERIENCE (PKL & PART-TIME)
   * ----------------------------------------------------------------------- */
  experience: {
    sectionTitle: 'Pengalaman PKL & Part-Time',
    frenchSubtitle: 'Dossier de Parcours Professionnel',
    intro:
      'Jejak pengalaman lapangan selama Praktik Kerja Lapangan (PKL) dan pekerjaan paruh waktu yang membentuk disiplin kerja, empati pengguna, serta kolaborasi tim saya.',
    folderLabel: 'DOSSIER · PKL & PART-TIME ARCHIVE',
    folderAssetPath: '/assets/components/resume-manila-folder.webp',
    items: [
      {
        id: 'pkl-studio-senja',
        type: 'pkl',
        typeLabel: 'PKL / Internship',
        role: 'Frontend Developer Intern',
        company: 'Studio Senja Digital',
        location: 'Bandung (Hybrid)',
        period: 'Jul 2024 — Des 2024',
        duration: '6 Bulan',
        summary:
          'Menjalani Praktik Kerja Lapangan di studio produk digital, membantu pengembangan landing page klien serta komponen UI untuk portal internal.',
        responsibilities: [
          'Mengonversi desain Figma menjadi halaman Next.js & Tailwind CSS yang presisi di mobile maupun desktop.',
          'Membangun komponen reusable (kartu katalog, modal pratinjau, form kontak) bersama senior frontend.',
          'Melakukan pengecekan performa Lighthouse, optimasi gambar WebP, dan perbaikan bug lintas browser.',
        ],
        achievements: [
          'Berkontribusi pada peluncuran 3 website klien tepat waktu tanpa regresi tampilan.',
          'Mendapat evaluasi akhir "Sangat Baik" untuk inisiatif dokumentasi komponen.',
        ],
        tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'Git'],
      },
      {
        id: 'parttime-kedai-aksara',
        type: 'part-time',
        typeLabel: 'Part-Time',
        role: 'Junior Web Maintainer & Visual Content Assistant',
        company: 'Kedai Buku & Kopi Aksara',
        location: 'Bandung (On-site / Flexible)',
        period: 'Jan 2024 — Sekarang',
        duration: 'Part-Time · 12–15 jam/minggu',
        summary:
          'Mengelola website katalog acara bulanan, pembaruan stok buku pilihan, serta membantu materi visual digital kedai sambil tetap menjalani studi.',
        responsibilities: [
          'Memperbarui jadwal diskusi buku, pameran mini, dan halaman pendaftaran pengunjung setiap pekan.',
          'Menjaga kecepatan akses website katalog di perangkat seluler pelanggan.',
          'Bekerja sama langsung dengan pemilik usaha untuk menerjemahkan kebutuhan operasional ke fitur web sederhana.',
        ],
        achievements: [
          'Meningkatkan pendaftaran acara komunitas via web sebesar 35% dalam 3 bulan pertama.',
        ],
        tools: ['React', 'Next.js Static Export', 'Figma', 'Notion'],
      },
      {
        id: 'parttime-lab-asisten',
        type: 'part-time',
        typeLabel: 'Part-Time / Assistant',
        role: 'Student Web Lab Assistant',
        company: 'Laboratorium Rekayasa Web Kampus / Sekolah',
        location: 'Bandung',
        period: 'Agu 2023 — Jun 2024',
        duration: '2 Semester',
        summary:
          'Mendampingi adik kelas dalam praktikum dasar HTML, CSS, JavaScript, dan Git, sekaligus menyiapkan contoh kode latihan yang mudah diikuti.',
        responsibilities: [
          'Membantu troubleshooting error kode peserta selama sesi praktikum mingguan.',
          'Menyusun panduan ringkas Git workflow dan struktur folder projek web.',
        ],
        achievements: [
          'Membimbing lebih dari 40 siswa menyelesaikan projek halaman portofolio pertama mereka.',
        ],
        tools: ['HTML/CSS', 'JavaScript', 'Git', 'VS Code'],
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 6 — REACH OUT / CONTACT & SOCIALS
   * ----------------------------------------------------------------------- */
  contact: {
    sectionTitle: 'How to Reach Out',
    frenchSubtitle: 'Correspondance & Réseaux',
    headline: 'Mari berdiskusi tentang projek, magang, atau kolaborasi kreatif.',
    invitation:
      'Baik Anda mencari rekan frontend untuk tim produk, butuh bantuan membangun website editorial, atau sekadar ingin menyapa—kotak surat saya selalu terbuka.',
    email: 'raka.pratama@example.com',
    phoneDisplay: '+62 812-3456-7890',
    location: 'Bandung, Jawa Barat, Indonesia',
    timezone: 'WIB (UTC+7)',
    availabilityNote:
      'Biasanya membalas pesan dalam 24 jam pada hari kerja.',
    envelopeAssetPath: '/assets/components/contact-envelope-letter.webp',
    socials: [
      {
        id: 'email',
        platform: 'Email',
        handle: 'raka.pratama@example.com',
        url: 'mailto:raka.pratama@example.com',
        description: 'Cara terbaik untuk tawaran projek, PKL, atau kolaborasi.',
        icon: 'email',
      },
      {
        id: 'github',
        platform: 'GitHub',
        handle: '@rakapratama-dev',
        url: 'https://github.com/rakapratama-dev',
        description: 'Kode sumber, eksperimen Three.js, dan projek open-source.',
        icon: 'github',
      },
      {
        id: 'linkedin',
        platform: 'LinkedIn',
        handle: 'in/raka-pratama',
        url: 'https://linkedin.com/in/raka-pratama',
        description: 'Riwayat pendidikan, pengalaman PKL, dan jaringan profesional.',
        icon: 'linkedin',
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        handle: '@raka.atelier',
        url: 'https://instagram.com/raka.atelier',
        description: 'Sketsa UI, foto analog, dan catatan visual harian.',
        icon: 'instagram',
      },
      {
        id: 'whatsapp',
        platform: 'WhatsApp',
        handle: '+62 812-3456-7890',
        url: 'https://wa.me/6281234567890',
        description: 'Untuk komunikasi cepat mengenai jadwal diskusi atau freelance.',
        icon: 'whatsapp',
      },
    ],
  },
};

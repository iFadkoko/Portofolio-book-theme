import type { PortfolioData } from '@/types/portfolio';

/**
 * ============================================================================
 * PORTFOLIO CONTENT DATA
 * ============================================================================
 * Content for Muhamad Fadli Firdaus. Facts sourced from
 * `archive-sources/research-notes.md`, `archive-sources/ui-and-linkedin-research.md`,
 * and owner-provided experience details.
 *
 * Pas Photo: place an image in `public/assets/` (e.g. `pas-photo.jpg`) and set
 * `about.pasPhoto.imageUrl = '/assets/pas-photo.jpg'`.
 * ============================================================================
 */

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: 'Muhamad Fadli Firdaus — Portfolio',
    siteDescription:
      'Portfolio Muhamad Fadli Firdaus. Web, aplikasi desktop, computer vision, IoT, dan 3D.',
    bookSpineTitle: 'CARNET DE PORTFOLIO — VOL. I',
    editionYear: '2026',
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
      subtitle: 'Pembuka',
      paperVariant: 'cream',
    },
    {
      id: 2,
      slug: 'about',
      numeral: 'II',
      title: 'About Me',
      shortLabel: 'About',
      frenchTag: 'Chapitre II · Portrait',
      subtitle: 'Tentang saya',
      paperVariant: 'vintage',
    },
    {
      id: 3,
      slug: 'skills',
      numeral: 'III',
      title: 'Craft & Skills',
      shortLabel: 'Skills',
      frenchTag: 'Chapitre III · Savoir-Faire',
      subtitle: 'Teknologi yang saya pakai',
      paperVariant: 'grid',
    },
    {
      id: 4,
      slug: 'projects',
      numeral: 'IV',
      title: 'Selected Works',
      shortLabel: 'Projects',
      frenchTag: 'Chapitre IV · Archives',
      subtitle: 'Projek pilihan',
      paperVariant: 'linen',
    },
    {
      id: 5,
      slug: 'experience',
      numeral: 'V',
      title: 'Experience',
      shortLabel: 'Experience',
      frenchTag: 'Chapitre V · Parcours',
      subtitle: 'PKL & kerja part-time',
      paperVariant: 'kraft',
    },
    {
      id: 6,
      slug: 'contact',
      numeral: 'VI',
      title: 'Reach Out',
      shortLabel: 'Contact',
      frenchTag: 'Chapitre VI · Correspondance',
      subtitle: 'Email & media sosial',
      paperVariant: 'watercolor',
    },
  ],

  /* -------------------------------------------------------------------------
   * PAGE 1 — HERO
   * ----------------------------------------------------------------------- */
  hero: {
    editionLabel: 'Édition Personnelle · Volume I · 2026',
    greeting: 'Halo, saya',
    fullName: 'Muhamad Fadli Firdaus',
    monogram: 'MF',
    roleTitle: 'Full Stack Web Builder & IT Support',
    tagline: 'Membangun web, aplikasi desktop, dan sistem IoT. Suka 3D.',
    location: 'Bandung, Indonesia',
    availabilityBadge: 'Terbuka untuk freelance & kolaborasi',
    quote: 'Satu ruang rapi untuk karya web, aplikasi, dan 3D.',
    quoteAuthor: 'iFad',
    ctaPrimary: {
      label: 'Lihat Projek',
      targetPage: 4,
    },
    ctaSecondary: {
      label: 'Tentang Saya',
      targetPage: 2,
    },
    deskIllustrationPath: '/assets/components/hero-desk-book-stack.webp',
    stats: [
      { value: '7', label: 'Projek Software' },
      { value: '19', label: 'Repo Publik' },
      { value: '2024', label: 'Di GitHub Sejak' },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 2 — ABOUT & PAS PHOTO
   * ----------------------------------------------------------------------- */
  about: {
    sectionTitle: 'Tentang Saya',
    frenchSubtitle: 'Portrait',
    headline: 'Mahasiswa. Builder. Penghobi 3D.',
    introParagraphs: [
      'Saya Fadli, biasa dipanggil iFad. Tinggal di Bandung.',
      'Saya membangun web, aplikasi desktop, computer vision, dan IoT. Di waktu luang, saya membuat model 3D.',
    ],
    pasPhoto: {
      imageUrl: null, // Set to '/assets/pas-photo.jpg' once the photo is added
      alt: 'Pas Photo Muhamad Fadli Firdaus',
      caption: 'Pas Photo · 3×4',
      stampText: 'BANDUNG · 2026',
      archiveCode: 'FIG. 02 — ID/MF-01',
    },
    personalDetails: [
      { label: 'Nama', value: 'Muhamad Fadli Firdaus' },
      { label: 'Domisili', value: 'Bandung, Indonesia' },
      { label: 'Fokus', value: 'Web, Desktop, Computer Vision, IoT' },
      { label: 'Email', value: 'fadlidx1@gmail.com' },
    ],
    // Verified via public academic records (kemendikdasmen.go.id & scribd.com)
    // and corroborated by Perpus.site repo. Using 'Mahasiswa Aktif' instead of
    // inferring a start year from NIM prefix; owner may replace with exact years.
    education: {
      institution: 'Politeknik Pajajaran',
      major: 'D3 Teknologi Komputer',
      period: 'Mahasiswa Aktif',
    },
    handwrittenNote: {
      title: 'Catatan',
      body: 'Banyak projek saya dibuat dengan bantuan AI. Saya terbuka soal itu.',
      signature: '— iFad',
    },
    interests: ['3D CAD', 'Computer Vision', 'Mikrokontroler', 'Bahasa Baru'],
    rippedNoteAssetPath: '/assets/components/card-ripped-paper-note.webp',
  },

  /* -------------------------------------------------------------------------
   * PAGE 3 — SKILLS
   * Levels and percentages are author estimates, not sourced. Owner to confirm.
   * ----------------------------------------------------------------------- */
  skills: {
    sectionTitle: 'Skill',
    frenchSubtitle: 'Savoir-Faire',
    intro: 'Teknologi yang saya pakai di projek nyata.',
    categories: [
      {
        id: 'web',
        title: 'Web',
        frenchLabel: 'I · Interface',
        description: 'Frontend, backend, dan database.',
        skills: [
          {
            name: 'Next.js & React',
            level: 'Proficient',
            proficiency: 75,
            note: 'App Router, static export',
          },
          {
            name: 'TypeScript',
            level: 'Proficient',
            proficiency: 75,
          },
          {
            name: 'Tailwind CSS',
            level: 'Proficient',
            proficiency: 75,
          },
          {
            name: 'Laravel',
            level: 'Proficient',
            proficiency: 70,
            note: 'Blade, Inertia.js',
          },
          {
            name: 'PostgreSQL & Supabase',
            level: 'Familiar',
            proficiency: 55,
          },
        ],
      },
      {
        id: 'apps',
        title: 'Aplikasi & AI',
        frenchLabel: 'II · Système',
        description: 'Desktop, mobile, dan computer vision.',
        skills: [
          {
            name: 'C# .NET WPF',
            level: 'Familiar',
            proficiency: 60,
          },
          {
            name: 'Flutter & Dart',
            level: 'Familiar',
            proficiency: 55,
          },
          {
            name: 'Python, YOLO, OpenCV',
            level: 'Familiar',
            proficiency: 60,
            note: 'MediaPipe, ONNX',
          },
          {
            name: 'Rust',
            level: 'Familiar',
            proficiency: 45,
          },
        ],
      },
      {
        id: 'hardware-3d',
        title: 'IoT & 3D',
        frenchLabel: 'III · Atelier',
        description: 'Mikrokontroler dan model 3D.',
        skills: [
          {
            name: 'ESP32 & Arduino',
            level: 'Familiar',
            proficiency: 55,
            note: 'RFID, MQTT, servo',
          },
          {
            name: 'Three.js / React Three Fiber',
            level: 'Familiar',
            proficiency: 55,
          },
          {
            name: 'Blender & SolidCraft',
            level: 'Familiar',
            proficiency: 50,
          },
          {
            name: 'Git, GitHub & Netlify',
            level: 'Proficient',
            proficiency: 70,
          },
        ],
      },
    ],
    softSkills: ['Belajar mandiri', 'Excel'],
    currentlyExploring: ['Svelte', 'Rust', 'Python', 'Mikrokontroler'],
  },

  /* -------------------------------------------------------------------------
   * PAGE 4 — PORTFOLIO PROJECTS
   * ----------------------------------------------------------------------- */
  projects: {
    sectionTitle: 'Projek',
    frenchSubtitle: 'Catalogue des Œuvres',
    intro: 'Projek pilihan. Arsip lengkap di ifadrepo.netlify.app.',
    projects: [
      {
        id: 'fireguard-ai',
        catalogNumber: 'NO. 01',
        title: 'FireGuard AI',
        subtitle: 'Deteksi api & asap real-time',
        category: 'Desktop AI',
        year: '2026',
        role: 'AI Engineer & Desktop Developer',
        summary: 'Aplikasi desktop pendeteksi api dan asap dengan YOLO.',
        highlights: [
          '66.3 FPS di RTX 2060 SUPER',
          'mAP@0.50 70.9% (YOLO26x)',
        ],
        techStack: ['YOLO', 'C# WPF', 'ONNX', 'OpenVINO'],
        featured: true,
        repoUrl: 'https://github.com/iFadkoko/Deteksi-api-menggunakan-Yolo26m',
        accent: 'bordeaux',
      },
      {
        id: 'handvision',
        catalogNumber: 'NO. 02',
        title: 'HandVision',
        subtitle: 'Hand tracking & gesture',
        category: 'Desktop AI',
        year: '2026',
        role: 'Computer Vision & Desktop Developer',
        summary: 'Melacak 2 tangan dan mengenali 10 gestur secara real-time.',
        highlights: ['21 landmark per tangan', 'WPF dan Python via TCP lokal'],
        techStack: ['Python', 'C# WPF', 'MediaPipe', 'OpenCV'],
        featured: true,
        repoUrl: 'https://github.com/iFadkoko/HandVision',
        accent: 'brass',
      },
      {
        id: 'perpus-site-rust',
        catalogNumber: 'NO. 03',
        title: 'Perpus.site',
        subtitle: 'Sistem peminjaman buku',
        category: 'Web App',
        year: '2026',
        role: 'Solo Full-Stack Developer',
        summary: 'Aplikasi perpustakaan, dipindah dari Laravel PHP ke Rust.',
        highlights: ['Alur pinjam, kembali, dan denda', 'Role User dan Admin'],
        techStack: ['Rust', 'React', 'Inertia.js', 'PostgreSQL'],
        repoUrl: 'https://github.com/iFadkoko/Perpustsite-clone-with-laravel-rust',
        accent: 'sage',
      },
      {
        id: 'padipeduli',
        catalogNumber: 'NO. 04',
        title: 'PADIPEDULI',
        subtitle: 'Distribusi beras & dashboard IoT',
        category: 'Web & IoT',
        year: '2025',
        role: 'Full-Stack & IoT Developer',
        summary: 'Kartu RFID di ESP32 untuk validasi dan penyaluran beras.',
        highlights: ['Servo mengatur takaran', 'Dashboard Chart.js'],
        techStack: ['Laravel', 'ESP32', 'RFID', 'MQTT'],
        repoUrl: 'https://github.com/iFadkoko/PADIPEDULI',
        accent: 'espresso',
      },
      {
        id: 'whitelist',
        catalogNumber: 'NO. 05',
        title: 'WhiteList',
        subtitle: 'Kalender, tugas, focus mode',
        category: 'Mobile & Desktop',
        year: '2026',
        role: 'App Developer & Architecture Designer',
        summary: 'Aplikasi produktivitas untuk Android dan Windows.',
        highlights: ['Satu codebase Dart', 'Offline-first, sinkron Supabase'],
        techStack: ['Flutter', 'Dart', 'Supabase'],
        repoUrl: 'https://github.com/iFadkoko/WhiteListAPP',
        accent: 'bordeaux',
      },
      {
        id: 'my-repo',
        catalogNumber: 'NO. 06',
        title: 'My Repo',
        subtitle: 'Arsip karya web, CAD, dan dokumen',
        category: 'Web App',
        year: '2026',
        role: 'Owner',
        summary: 'Satu tempat untuk model 3D, catatan web, dan dokumen.',
        highlights: ['Admin CMS lokal', 'Static export di Netlify'],
        techStack: ['Next.js', 'TypeScript', 'SQLite'],
        liveUrl: 'https://ifadrepo.netlify.app/',
        repoUrl: 'https://github.com/iFadkoko/Repo-Project',
        accent: 'brass',
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 5 — EXPERIENCE
   * ----------------------------------------------------------------------- */
  experience: {
    sectionTitle: 'Pengalaman',
    frenchSubtitle: 'Parcours',
    intro: 'Pengalaman PKL dan part-time.',
    folderLabel: 'DOSSIER · PKL & PART-TIME',
    folderAssetPath: '/assets/components/resume-manila-folder.webp',
    items: [
      {
        id: 'pkl-lerix',
        type: 'pkl',
        typeLabel: 'PKL',
        role: 'Web Developer',
        company: 'PT. Lerix Karya Nusantara',
        location: 'Indonesia',
        period: 'Mulai 2 Februari',
        duration: '3 Bulan',
        summary:
          'PKL sebagai Web Developer di vendor software, IoT, dan layanan IT.',
        responsibilities: [
          'Membuat website company profile',
          'Membuat website panduan pengguna aplikasi keuangan internal (simpan pinjam)',
        ],
        achievements: [],
        tools: [],
      },
      {
        id: 'parttime-lerix',
        type: 'part-time',
        typeLabel: 'Part-Time',
        role: 'QA/QC & Web Developer',
        company: 'PT. Lerix Karya Nusantara',
        location: 'Indonesia',
        period: 'Setelah PKL — Sekarang',
        duration: 'Part-Time',
        summary:
          'Melanjutkan kerja part-time untuk QA/QC perangkat, software, dan pengembangan web.',
        responsibilities: [
          'QA/QC vending machine (hardware)',
          'QA/QC software',
          'Membuat website dengan vibe coding',
        ],
        achievements: [],
        tools: [],
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * PAGE 6 — REACH OUT / CONTACT & SOCIALS
   * ----------------------------------------------------------------------- */
  contact: {
    sectionTitle: 'Kontak',
    frenchSubtitle: 'Correspondance',
    headline: 'Mari terhubung.',
    invitation: 'Untuk projek, kolaborasi, atau sekadar menyapa.',
    email: 'fadlidx1@gmail.com',
    location: 'Bandung, Indonesia',
    timezone: 'WIB (UTC+7)',
    availabilityNote: 'Email adalah cara terbaik.',
    envelopeAssetPath: '/assets/components/contact-envelope-letter.webp',
    socials: [
      {
        id: 'email',
        platform: 'Email',
        handle: 'fadlidx1@gmail.com',
        url: 'mailto:fadlidx1@gmail.com',
        description: 'Projek dan kolaborasi.',
        icon: 'email',
      },
      {
        id: 'github',
        platform: 'GitHub',
        handle: '@iFadkoko',
        url: 'https://github.com/iFadkoko',
        description: 'Kode sumber.',
        icon: 'github',
      },
      {
        id: 'linkedin',
        platform: 'LinkedIn',
        handle: 'Muhamad Fadli Firdaus',
        url: 'https://www.linkedin.com/in/muhamad-fadli-firdaus-76a82b185/',
        description: 'Profil profesional.',
        icon: 'linkedin',
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        handle: '@___ifad',
        url: 'https://www.instagram.com/___ifad/',
        description: 'Keseharian.',
        icon: 'instagram',
      },
      {
        id: 'archive',
        platform: 'My Repo',
        handle: 'ifadrepo.netlify.app',
        url: 'https://ifadrepo.netlify.app/',
        description: 'Arsip projek.',
        icon: 'globe',
      },
    ],
  },
};

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        parchment: {
          50: '#FAF6EE',
          100: '#F5EFE4',
          200: '#EADEC9',
          300: '#DCC9A8',
          400: '#C8AE82',
        },
        ink: {
          DEFAULT: '#241B15',
          soft: '#3D2F26',
          muted: '#665344',
          faint: '#8D7A68',
        },
        bordeaux: {
          DEFAULT: '#6B2737',
          dark: '#4D1A26',
          light: '#8E3B4E',
        },
        brass: {
          DEFAULT: '#B08A4B',
          light: '#CFAF72',
          dark: '#856530',
        },
        sage: {
          DEFAULT: '#566853',
          light: '#778C73',
          dark: '#3C4B3A',
        },
        espresso: {
          DEFAULT: '#1D140E',
          warm: '#2F2119',
        },
      },
      boxShadow: {
        page: '0 20px 50px -12px rgba(29, 20, 14, 0.28), 0 4px 12px -2px rgba(29, 20, 14, 0.12)',
        note: '0 8px 20px -4px rgba(36, 27, 21, 0.18)',
        polaroid: '0 10px 26px -6px rgba(36, 27, 21, 0.25)',
      },
      backgroundImage: {
        'paper-cream': 'var(--paper-cream-cotton)',
        'paper-grid': 'var(--paper-grid-notebook)',
        'paper-kraft': 'var(--paper-kraft-recycled)',
        'paper-linen': 'var(--paper-linen-pressed)',
        'paper-vintage': 'var(--paper-vintage-aged)',
        'bg-paper-ai': 'var(--bg-paper-ai)',
        'bg-crumpled': 'var(--bg-crumpled-folds)',
        'bg-watercolor': 'var(--bg-watercolor-grain)',
      },
    },
  },
  plugins: [],
};

export default config;

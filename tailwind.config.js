/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep charcoal / matte black scale
        ink: {
          950: '#08090b',
          900: '#0f1013',
          800: '#16181c',
          700: '#1f2126',
          600: '#2a2d33',
          500: '#3a3e46',
        },
        // Metallic silver scale
        silver: {
          100: '#f4f5f6',
          200: '#e3e5e8',
          300: '#c9cdd3',
          400: '#a7adb6',
          500: '#878e99',
          600: '#666d78',
        },
        // Subtle steel-blue undertone, used sparingly in gradients/glows
        steel: {
          400: '#5b6b7d',
          500: '#3e4c5c',
          600: '#2c3744',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'chrome-gradient':
          'linear-gradient(135deg, #f4f5f6 0%, #c9cdd3 28%, #878e99 50%, #e3e5e8 72%, #a7adb6 100%)',
        'chrome-gradient-dark':
          'linear-gradient(135deg, #3a3e46 0%, #16181c 50%, #2a2d33 100%)',
        'hero-scrim':
          'linear-gradient(105deg, rgba(8,9,11,0.97) 0%, rgba(8,9,11,0.86) 32%, rgba(8,9,11,0.45) 60%, rgba(8,9,11,0.15) 100%)',
        'section-fade':
          'linear-gradient(180deg, rgba(8,9,11,0) 0%, rgba(8,9,11,1) 100%)',
      },
      boxShadow: {
        chrome: '0 0 0 1px rgba(255,255,255,0.06), 0 8px 30px -10px rgba(0,0,0,0.6)',
        'glow-silver': '0 0 40px -8px rgba(199,205,211,0.35)',
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      animation: {
        'slow-zoom': 'slow-zoom 24s ease-out forwards',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

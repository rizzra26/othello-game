/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        board: {
          green: '#1f5c2e',
          line: 'rgba(0,0,0,0.18)',
          hint: 'rgba(255,255,255,0.28)',
          hover: 'rgba(255,255,255,0.15)',
        },
      },
      keyframes: {
        flipDisc: {
          '0%':   { transform: 'scaleX(1)' },
          '50%':  { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.3' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%':   { transform: 'scale(0.5)', opacity: '0' },
          '70%':  { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
      },
      animation: {
        flip:   'flipDisc 0.32s ease forwards',
        pulse:  'pulse 1.2s ease-in-out infinite',
        fadeIn: 'fadeIn 0.25s ease forwards',
        popIn:  'popIn 0.22s ease forwards',
      },
    },
  },
  plugins: [],
}

import type {Config} from 'tailwindcss';

export default {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1D1D1F',
        navy: '#0B1020',
        mute: '#6E6E73',
        cloud: '#F5F5F7',
        emerald: { DEFAULT: '#0E6B4F', light: '#1F8A63', mint: '#7ED6AE' },
        gold: { DEFAULT: '#B8954A', light: '#E3C77D' },
      },
    },
  },
  plugins: [],
} satisfies Config;

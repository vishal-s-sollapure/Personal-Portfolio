/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Bespoke Dark Plum, Dusty Rose & Clay Tokens */
        plum: {
          950: '#120D10',
          900: '#191316', // Main background
          850: '#21191D', // Secondary background
          800: '#291D23', // Card surface
          750: '#33232B', // Elevated surface
          700: '#49323C', // Borders
          600: '#522838', // Deep plum
          500: '#84445C', // Dusty rose
          400: '#A15973',
          300: '#D6A19A', // Soft blush accent
          200: '#F0DCE2', // Primary text
          100: '#F7EEF0',
        },
        clay: {
          DEFAULT: '#BB786D',
          light: '#D6A19A',
          dark: '#9E5B51',
        },
        rose: {
          dusty: '#84445C',
          blush: '#D6A19A',
          deep: '#522838',
        },
        surface: {
          main: '#191316',
          secondary: '#21191D',
          card: '#291D23',
          elevated: '#33232B',
          border: '#49323C',
        },
        dark: {
          bg: '#191316',
          card: '#291D23',
          cardHover: '#33232B',
          border: '#49323C',
          accent: '#84445C',
          clay: '#BB786D',
        },
        /* Mapped Tailwind primitives to prevent neon leaks */
        slate: {
          100: '#F0DCE2',
          200: '#F0DCE2',
          300: '#C2AEB5',
          400: '#A18D96',
          500: '#84445C',
          600: '#522838',
          700: '#49323C',
          800: '#33232B',
          900: '#291D23',
          950: '#21191D',
        },
        cyan: {
          300: '#D6A19A',
          400: '#BB786D',
          500: '#84445C',
          600: '#522838',
          950: '#21191D',
        },
        blue: {
          400: '#BB786D',
          500: '#84445C',
          600: '#522838',
        },
        violet: {
          400: '#D6A19A',
          500: '#84445C',
          600: '#522838',
        },
        purple: {
          400: '#D6A19A',
          500: '#84445C',
          600: '#522838',
        },
        emerald: {
          400: '#D6A19A',
          500: '#BB786D',
        },
        amber: {
          300: '#D6A19A',
          500: '#BB786D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        editorial: ['Newsreader', 'Georgia', 'serif'],
        mono: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(110deg, #522838 0%, #84445C 55%, #BB786D 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #291D23 0%, #522838 60%, #84445C 100%)',
        'gradient-card': 'linear-gradient(180deg, #291D23 0%, #21191D 100%)',
      }
    },
  },
  plugins: [],
}

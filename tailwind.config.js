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
        obsidian: {
          bg: '#0D0B0E',
          surface: '#171419',
          surfaceHover: '#1E1A21',
          border: '#2B242E',
          borderStrong: '#3D3242',
        },
        ink: {
          primary: '#F5F2F6',
          secondary: '#A39BA8',
          muted: '#7E7584',
        },
        accent: {
          rose: '#D97789',
          clay: '#C88A73',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(120deg, #D97789 0%, #C88A73 100%)',
        'surface-glow': 'radial-gradient(ellipse at top, rgba(217, 119, 137, 0.12), transparent 65%)',
      },
    },
  },
  plugins: [],
};

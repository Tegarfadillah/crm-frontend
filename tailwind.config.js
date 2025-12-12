/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0D0D0D', // Deep Charcoal
        surface: {
          DEFAULT: '#161616', // Card Background
          hover: '#1F1F1F',
        },
        border: '#2A2A2A', // Low opacity stroke
        primary: {
          DEFAULT: '#FFFFFF',
          foreground: '#0D0D0D',
        },
        secondary: {
          DEFAULT: '#A1A1AA', // Gray-400
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#3B82F6', // Electric Blue
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#27272A',
          foreground: '#A1A1AA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
    },
  },
  plugins: [],
}

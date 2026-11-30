/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ub-blue': {
          50: '#edf5ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#3b82f6',
          500: '#0047ab',
          600: '#003a8c',
          700: '#003366', // Primary UB Navy
          800: '#00264d',
          900: '#001a33',
          950: '#000f21',
        },
        'ub-gold': {
          50: '#fffdf0',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#FFC107', // Primary UB Gold
          600: '#e0a800',
          700: '#b88600',
          800: '#8c6500',
          900: '#664900',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(0, 51, 102, 0.3)',
        'glow-gold': '0 0 25px -5px rgba(255, 193, 7, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 38, 77, 0.1)',
      },
    },
  },
  plugins: [],
}

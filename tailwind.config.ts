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
        primary: '#000000',
        neonBlue: '#00D9FF',
        neonPurple: '#B026FF',
        neonPink: '#FF006E',
        neonGreen: '#00FF88',
        neonYellow: '#FFD60A',
        neonOrange: '#FF6B35',
      },
    },
  },
  plugins: [],
}

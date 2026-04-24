/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        moon: {
          bg: '#09090b',
          surface: '#0f0f11',
          border: 'rgba(255,255,255,0.08)',
          muted: '#a1a1aa',
          warm: '#fafaf9',
        }
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111412',
        forest: '#17372D',
        'forest-2': '#25483C',
        bone: '#F5F2EC',
        sand: '#E8E0D4',
        gold: '#B8925B',
        wine: '#5B2023',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 22px 60px rgba(17,20,18,.10)',
        lift: '0 26px 70px rgba(17,20,18,.16)',
      },
      letterSpacing: {
        luxury: '.18em',
      },
    },
  },
  plugins: [],
}

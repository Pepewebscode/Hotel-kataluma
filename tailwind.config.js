/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hotel: {
          navy: '#0B2745',
          navyDark: '#071A2F',
          champagne: '#D6C4A1',
          champagneLight: '#E8DDCB',
          ivory: '#F6F1E8',
          whiteWarm: '#FFFDF8',
          charcoal: '#1E1E1E',
          grayWarm: '#6D6A63'
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

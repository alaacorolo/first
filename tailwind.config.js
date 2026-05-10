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
        primary: '#1F6F5F',
        secondary: '#2FA084',
        accent: '#6FCF97',
        'light-gray': '#EEEEEE',
        gold: '#6FCF97', // Aliasing gold to accent for compatibility
        'star-gold': '#6FCF97',
        'yellow-gold': '#6FCF97',
        'white-gold': '#EEEEEE',
        'rose-gold': '#2FA084',
        'green-gold': '#6FCF97',
        'it-green': '#1F6F5F',
        'it-red': '#2FA084',
        'it-gold': '#6FCF97',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}

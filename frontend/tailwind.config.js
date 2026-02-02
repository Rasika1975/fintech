/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // or 'media'
  theme: {
    extend: {
      colors: {
        primary: '#007bff',
        'primary-dark': '#0056b3',
        'glass-white': 'rgba(255, 255, 255, 0.3)',
        'glass-dark': 'rgba(31, 41, 55, 0.3)',
      },
      backdropBlur: {
        'xl': '24px',
      }
    },
  },
  plugins: [],
}
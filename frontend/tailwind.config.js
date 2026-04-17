/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'p2p-blue': '#1a56a0',
        'p2p-teal': '#0f8c6e',
        'p2p-gold': '#f0a500',
        'p2p-light': '#e8f4fd',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

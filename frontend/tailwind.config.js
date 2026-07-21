/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eagapay-blue': '#1c42ba',
        'eagapay-yellow': '#fed52b',
        'eagapay-red': '#a80c10',
        'eagapay-light-blue': '#99b3e1',
        'eagapay-bg': '#2246c4',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

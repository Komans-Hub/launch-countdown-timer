/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'lavender-300': 'hsl(237, 18%, 59%)',
        'pink-accent': 'hsl(345, 95%, 68%)',
        'card-bg': 'hsl(236, 21%, 26%)',
        'card-shadow': 'hsl(234, 26%, 18%)',
        'page-bg': 'hsl(235, 16%, 14%)',
        'deep-bg': 'hsl(234, 17%, 12%)',
      },
      fontFamily: {
        'red-hat': ['"Red Hat Text"', 'sans-serif'],
      },
      letterSpacing: {
        'super': '0.3em',
      },
      fontSize: {
        'flip': 'clamp(2.5rem, 8vw, 5rem)',
      },
    },
  },
  plugins: [],
}


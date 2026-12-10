/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0875A9', dark: '#073B5C', light: '#F5F8FC' },
        accent: { DEFAULT: '#F7941D', dark: '#D97A06' },
      },
      fontFamily: { sans: ['var(--font-inter)', 'system-ui', 'sans-serif'], display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 8px 30px rgba(7,59,92,0.08)', lift: '0 18px 45px rgba(7,59,92,0.16)' },
    },
  },
  plugins: [],
};

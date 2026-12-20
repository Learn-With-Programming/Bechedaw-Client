/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbf7',
          100: '#dff6ea',
          200: '#bfead5',
          300: '#8fd7b8',
          400: '#58bc95',
          500: '#359f79',
          600: '#267f61',
          700: '#216651',
          800: '#1d5142',
          900: '#194337',
        },
        ink: '#16212a',
        sand: '#f7f5f1',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(22, 33, 42, 0.08)',
      }
    },
  },
  plugins: [],
};

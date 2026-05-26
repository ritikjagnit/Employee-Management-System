/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43', // Dark Navy
        },
        accent: {
          50: '#e3f8fa',
          100: '#c5eef3',
          200: '#8ae2eb',
          300: '#4fd3e3',
          400: '#15c4db',
          500: '#0ca8c2',
          600: '#098296',
          700: '#065c6a',
          800: '#04363e',
          900: '#011113',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

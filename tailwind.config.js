/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF3FB',
          100: '#D4E0F5',
          200: '#A9C2EB',
          300: '#7EA3E0',
          500: '#2A5298',
          600: '#1E3F7A',
          700: '#1B3A6B',
          800: '#162F56',
          900: '#0F2040',
        },
        gold: {
          50: '#FDFAED',
          100: '#FAF0CC',
          200: '#F5DE90',
          300: '#EDCA4B',
          400: '#D4A820',
          500: '#B8891A',
          600: '#9A6E12',
          700: '#7B540D',
        },
        cream: '#FBF7EE',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        field: {
          50: '#f2fbf3',
          100: '#def7e1',
          200: '#c0edc7',
          300: '#8edc9e',
          400: '#55c36d',
          500: '#2da84a',
          600: '#208a3b',
          700: '#1d6d33',
          800: '#1a572d',
          900: '#164826',
          950: '#082814',
        },
        harvest: {
          100: '#fff7cc',
          300: '#f9df73',
          500: '#eab308',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 18px 60px rgba(45, 168, 74, 0.22)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

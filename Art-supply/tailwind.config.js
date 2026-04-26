/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-pink': '#FF6B9D',
        'primary-purple': '#A78BFA',
        'light-bg': '#FAFAFA',
        'light-gray': '#F5F5F5',
        'text-primary': '#333333',
        'text-secondary': '#666666',
        pink: {
          50: '#FFF5F8',
          100: '#FFE8F0',
          200: '#FFD1E1',
          300: '#FFB3CC',
          400: '#FF8FB3',
          500: '#FF6B9D',
          600: '#FF4D7A',
          700: '#E6396B',
        },
        purple: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


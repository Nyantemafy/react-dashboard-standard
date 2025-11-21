// /** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          100: '#1E1E2E',
          200: '#252536',
          300: '#2D2D44',
          400: '#363652'
        },
        primary: {
          500: '#6366F1',
          600: '#4F46E5'
        },
        accent: {
          400: '#34D399',
          500: '#10B981'
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out'
      }
    },
  },
  plugins: [],
}
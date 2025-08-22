/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'electric-blue': {
          400: '#3B82F6',
          500: '#2563EB',
          600: '#1D4ED8',
        },
      },
    },
  },
  plugins: [],
};

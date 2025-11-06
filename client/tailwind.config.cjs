/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: '#d4af37',
        sand: '#d8c3a5',
        shrineBlue: '#3a6ea5',
        shrineGreen: '#2e4a3b'
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Lato', 'sans-serif']
      },
      boxShadow: {
        shrine: '0 0 20px rgba(212, 175, 55, 0.5)'
      },
      borderRadius: {
        shrine: '2rem'
      }
    },
  },
  plugins: [],
};

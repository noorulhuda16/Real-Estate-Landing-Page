/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#0F1115',
        'luxury-gold': '#C5A367',
        'luxury-cream': '#F8F5F2',
      },
      fontFamily: {
        serif: ['var(--font-playfair)'], // We will set this up next
        sans: ['var(--font-inter)'],
      },
    },
  },
  plugins: [],
};
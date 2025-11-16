/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e5a7d',
          light: '#6cb4e0',
          dark: '#0d3d56',
        },
        secondary: {
          DEFAULT: '#f4d03f',
          light: '#f9e79f',
          dark: '#d4af37',
        },
        background: {
          light: '#e8e8e8',
          DEFAULT: '#f5f5f5',
        }
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",         // Vite’s entry point
    "./src/**/*.{js,ts,jsx,tsx}",  // All JS/TS/JSX/TSX files in src
  ],
  theme: {
    extend: {},  // You can add custom colors, spacing, fonts here
  },
  plugins: [],  // You can add Tailwind plugins here if needed
};

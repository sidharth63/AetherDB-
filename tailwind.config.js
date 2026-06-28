/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        surface: "#111827",
        sidebar: "#0F172A",
        border: "#1F2937",
        primary: "#5B8CFF",
        secondary: "#8B5CF6",
      },
    },
  },
  plugins: [],
};
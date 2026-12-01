/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16223d",      // deep navy — headings, footer
        navy: "#1d2b4a",
        clay: "#d2693f",     // warm terracotta accent
        clayDark: "#b9542e",
        sand: "#f6f1ea",     // warm off-white background
        cream: "#fbf8f3",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1180px",
      },
    },
  },
  plugins: [],
};

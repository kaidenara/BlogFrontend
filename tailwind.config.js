/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 🌙 enable class strategy
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563eb",
          light: "#3b82f6",
          dark: "#1e40af",
        },
        secondary: {
          DEFAULT: "#10b981",
          light: "#34d399",
          dark: "#047857",
        },
        background: {
          DEFAULT: "#f9fafb",
          dark: "#111827",
        },
        text: {
          primary: "#1f2937",
          secondary: "#4b5563",
          light: "#f9fafb",
        },
      },
    },
  },
  plugins: [],
};
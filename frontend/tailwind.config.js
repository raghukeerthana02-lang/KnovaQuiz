/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oceanDeep: "#020617",
        oceanNavy: "#0F172A",
        oceanBlue: "#1D4ED8",
        oceanGreen: "#059669",
        oceanGlow: "#38BDF8",
      },
    },
  },
  plugins: [],
}
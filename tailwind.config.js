/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: "#6B21A8", // Purple
        secondary: "#1E3A8A", // Blue
        dark: "#0F172A", // Dark Slate
      }
    },
  },
  plugins: [],
}

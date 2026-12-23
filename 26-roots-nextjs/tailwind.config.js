/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#211a13",
        paper: "#faf6ee",
        accent: "#8a5a2b",
        brass: "#b08d57",
        muted: "#6b5d4a",
        cream: "#f5ecdc",
        bark: "#241b11",
      },
      fontFamily: { serif: ["Georgia", "'Times New Roman'", "serif"] },
    },
  },
  plugins: [],
};

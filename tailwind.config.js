/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        hand: ["Caveat", "cursive"],
        body: ["Inter", "sans-serif"]
      },
      colors: {
        blush: "#ffb8d7",
        petal: "#ffe9f3",
        lavender: "#d9c7ff",
        cream: "#fff7e9",
        skybaby: "#cdeeff",
        ink: "#49364b"
      },
      boxShadow: {
        glow: "0 0 42px rgba(255, 184, 215, 0.45)",
        glass: "0 24px 80px rgba(121, 82, 137, 0.18)"
      }
    }
  },
  plugins: []
};

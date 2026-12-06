import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: "#0d1330", 950: "#070a1c", 900: "#0d1330", 800: "#151d45", 700: "#1f2a5c" },
        navy: "#18224d",
        lavender: { DEFAULT: "#b9a7e8", soft: "#d9cff5" },
        violet: { soft: "#8f7bd6" },
        cream: { DEFAULT: "#fbf3e4", deep: "#f3e4c8" },
        blush: "#f6d3dc",
        champagne: { DEFAULT: "#e8c98f", deep: "#c9a25f" },
        rose: { muted: "#c98a9b" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(232, 201, 143, 0.35)",
        soft: "0 20px 60px -20px rgba(7, 10, 28, 0.6)",
      },
      keyframes: {
        twinkle: { "0%,100%": { opacity: "0.25" }, "50%": { opacity: "1" } },
        flicker: {
          "0%,100%": { transform: "scaleY(1) translateY(0)" },
          "50%": { transform: "scaleY(1.12) translateY(-1px)" },
        },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        drift: { "0%": { transform: "translateX(-5%)" }, "100%": { transform: "translateX(5%)" } },
      },
      animation: {
        twinkle: "twinkle 3s ease-in-out infinite",
        flicker: "flicker 0.6s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        drift: "drift 40s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
export default config;

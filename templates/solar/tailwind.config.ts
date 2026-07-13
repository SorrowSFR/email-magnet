import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep teal-navy ink — primary brand dark
        ink: {
          DEFAULT: "#0B2A3A",
          900: "#08212E",
          800: "#0B2A3A",
          700: "#103C52",
          600: "#185169",
        },
        ocean: {
          DEFAULT: "#1E6E8C",
          400: "#3E8FAD",
          300: "#6FB2C9",
          200: "#A9D2E0",
          100: "#DCEDF3",
        },
        // Warm coral/amber accent
        accent: {
          DEFAULT: "#FF6A3D",
          600: "#F2552A",
          400: "#FF8A63",
          200: "#FFC2AC",
        },
        cream: "#F6F8F9",
        sand: "#EEF3F4",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      maxWidth: {
        container: "1240px",
      },
      boxShadow: {
        soft: "0 18px 50px -22px rgba(8, 33, 46, 0.35)",
        card: "0 24px 60px -28px rgba(8, 33, 46, 0.45)",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 14s linear infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

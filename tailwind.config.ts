import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFC83D",
          orange: "#FF9A1F",
          charcoal: "#1E1F23",
          cream: "#FFF5D6",
          offwhite: "#FFF9EB",
          mint: "#73D6B6",
          sky: "#7BB7FF"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(30, 31, 35, 0.10)",
        lift: "0 10px 26px rgba(30, 31, 35, 0.12)"
      },
      borderRadius: {
        brand: "28px"
      },
      fontFamily: {
        display: ["var(--font-space)", "Inter", "Noto Sans SC", "sans-serif"],
        sans: ["var(--font-inter)", "Noto Sans SC", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

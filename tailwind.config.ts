import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "SF Mono",
          "Cascadia Code",
          "Fira Code",
          "monospace",
        ],
      },
      colors: {
        ink: {
          50: "#F8F7FC",
          100: "#EDEBF5",
          200: "#D8D4E8",
          300: "#A8A1C8",
          400: "#7A7298",
          500: "#544E73",
          600: "#3B3656",
          700: "#262339",
          800: "#181628",
          900: "#0E0C1A",
          950: "#070612",
        },
        brand: {
          50: "#EEF3FF",
          100: "#D8E2FF",
          200: "#B1C3FF",
          300: "#7E97FF",
          400: "#4F6BFF",
          500: "#3148FF",
          600: "#1F2EDB",
          700: "#1722A6",
          800: "#10187A",
          900: "#0B1257",
        },
        accent: {
          400: "#7FE8C8",
          500: "#3DD9A6",
        },
      },
      animation: {
        "orb-pulse": "orb-pulse 2.2s ease-in-out infinite",
        "orb-spin": "orb-spin 14s linear infinite",
        "fade-in": "fade-in 0.4s ease-out",
        shimmer: "shimmer 2.2s linear infinite",
      },
      keyframes: {
        "orb-pulse": {
          "0%,100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.04)", opacity: "1" },
        },
        "orb-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

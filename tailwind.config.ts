import type { Config } from "tailwindcss";

// Tokens from DESIGN.md. Colours are CSS variables so dark mode
// ("night ink") follows the visitor's system setting.
const config: Config = {
  darkMode: "media",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--ink-soft) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
        mood: {
          awful: "#6E7F99",
          bad: "#8FA3A0",
          okay: "#C9B79C",
          good: "#DB9A6B",
          great: "#E6B740",
        },
      },
      fontFamily: {
        serif: ["var(--font-lora)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: { content: "1080px" },
      boxShadow: {
        phone: "0 20px 50px -20px rgba(59,47,42,.35)",
      },
    },
  },
  plugins: [],
};
export default config;

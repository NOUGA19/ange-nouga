import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
        drawer: {
          from: { transform: "translateX(2rem)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        toast: {
          from: { transform: "translate(-50%, 0.75rem)", opacity: "0" },
          to: { transform: "translate(-50%, 0)", opacity: "1" },
        },
      },
      animation: {
        fade: "fade 0.2s ease-out",
        drawer: "drawer 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        toast: "toast 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;

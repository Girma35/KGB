import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        main: "#F7F9FC",
        surface: "#FFFFFF",
        primary: "#2563EB",
        "primary-hover": "#1D4ED8",
        "text-main": "#111827",
        "text-secondary": "#6B7280",
        border: "#E5E7EB",
        "dark-bg": "#0F172A",
        "dark-surface": "#1E293B",
      },
      animation: {
        "message-in": "messageIn 0.3s ease-out",
      },
      keyframes: {
        messageIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

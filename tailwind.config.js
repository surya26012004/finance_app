/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#4f46e5",
          DEFAULT: "#4f46e5",
          dark: "#6366f1",
        },
        secondary: {
          light: "#10b981",
          DEFAULT: "#10b981",
          dark: "#34d399",
        },
        background: {
          light: "#f1f5f9",
          DEFAULT: "#f1f5f9",
          dark: "#0f172a",
        },
        foreground: {
          light: "#ffffff",
          DEFAULT: "#ffffff",
          dark: "#1e293b",
        },
        "text-primary": {
          light: "#1e293b",
          DEFAULT: "#1e293b",
          dark: "#e2e8f0",
        },
        "text-secondary": {
          light: "#475569",
          DEFAULT: "#475569",
          dark: "#94a3b8",
        },
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

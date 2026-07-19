/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#06071a",
          light: "#f6f6fb",
        },
        surface: {
          DEFAULT: "rgba(255,255,255,0.04)",
          light: "rgba(10,10,30,0.04)",
        },
        ink: {
          DEFAULT: "#e9eaf5",
          light: "#0c0d1f",
        },
        muted: {
          DEFAULT: "#8b8fa8",
          light: "#5b5f78",
        },
        violet: {
          DEFAULT: "#6c5ce7",
          soft: "#8b7bf0",
        },
        cyan: {
          DEFAULT: "#00d9ff",
        },
        amber: {
          DEFAULT: "#ffb454",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(108,92,231,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(108,92,231,0.08) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(108,92,231,0.35)",
        "glow-cyan": "0 0 40px rgba(0,217,255,0.3)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};

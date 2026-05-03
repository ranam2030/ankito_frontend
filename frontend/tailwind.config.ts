import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fbf7ef",
          100: "#f5efe1",
          200: "#ede4cf",
          300: "#e0d2b3",
        },
        kraft: {
          100: "#d9c8a6",
          200: "#c4ad82",
          300: "#a89169",
          400: "#8a754f",
          500: "#6b5a3c",
        },
        bamboo: {
          50: "#eef0e5",
          100: "#d8dcc4",
          200: "#b9c098",
          300: "#94a06b",
          400: "#6f7e4a",
          500: "#556434",
          600: "#404d24",
          700: "#2c361a",
          800: "#1f2611",
        },
        terra: {
          200: "#f0c8a8",
          300: "#d99464",
          400: "#c46d3d",
          500: "#a55428",
          600: "#7d3e1c",
        },
        ink: {
          100: "#f3ece0",
          300: "#b6a98e",
          500: "#6b5d44",
          700: "#3a3225",
          900: "#1c1810",
        },
      },
      fontFamily: {
        sans: ['"Urbanist"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        bn: ['"Noto Serif Bengali"', '"Cormorant Garamond"', "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(60, 40, 18, 0.08)",
        warm: "0 2px 6px rgba(60, 40, 18, 0.10), 0 0 1px rgba(60, 40, 18, 0.20)",
        deep: "0 12px 24px -8px rgba(60, 40, 18, 0.18), 0 2px 4px rgba(60, 40, 18, 0.06)",
        image: "0 20px 40px -16px rgba(85, 55, 25, 0.30), 0 4px 12px rgba(85, 55, 25, 0.08)",
      },
      borderRadius: {
        pill: "999px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 480ms cubic-bezier(0.2, 0, 0, 1) both",
        "fade-in": "fadeIn 240ms cubic-bezier(0.2, 0, 0, 1) both",
        "slide-in-right": "slideInRight 280ms cubic-bezier(0.2, 0, 0, 1)",
        sway: "sway 6s ease-in-out infinite",
      },
      letterSpacing: {
        eyebrow: "0.18em",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;

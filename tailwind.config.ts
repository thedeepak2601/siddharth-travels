import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        primary: {
          DEFAULT: "#f97316",
          foreground: "#ffffff",
          50: "#fff7ed",
          100: "#ffedd5",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
        },
        secondary: {
          DEFAULT: "#1e3a5f",
          foreground: "#ffffff",
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#1e3a5f",
          600: "#1a3354",
          700: "#162d47",
        },
        accent: {
          DEFAULT: "#06b6d4",
          foreground: "#ffffff",
        },
        success: "#22c55e",
        warning: "#eab308",
        error: "#ef4444",
        background: "#ffffff",
        foreground: "#0f172a",
        muted: {
          DEFAULT: "#f8fafc",
          foreground: "#64748b",
        },
        border: "#e2e8f0",
        card: {
          DEFAULT: "#ffffff",
          foreground: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 24px rgba(0,0,0,0.12)",
        nav: "0 2px 8px rgba(0,0,0,0.1)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #1e3a5f 0%, #0f2340 50%, #1a4a7a 100%)",
        "card-gradient": "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
        "brand-gradient": "linear-gradient(90deg, #f97316, #ea580c)",
      },
    },
  },
  plugins: [],
};

export default config;

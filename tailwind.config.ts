import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#071A35",
          foreground: "#FFFDF9"
        },
        accent: {
          DEFAULT: "#D4AF37",
          foreground: "#071A35"
        },
        cream: "#FFFDF9",
        pearl: "#F7F1E7",
        blush: "#EBD3CF",
        emerald: "#0F4A3A",
        ink: "#071A35"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(7, 26, 53, 0.14)",
        gold: "0 16px 42px rgba(212, 175, 55, 0.28)"
      },
      backgroundImage: {
        "jewel-radial":
          "radial-gradient(circle at 18% 20%, rgba(212,175,55,.18), transparent 28%), radial-gradient(circle at 82% 0%, rgba(15,74,58,.12), transparent 24%)"
      }
    }
  },
  plugins: []
};

export default config;

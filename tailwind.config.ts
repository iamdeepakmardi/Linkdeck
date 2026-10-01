import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./modules/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        theme: {
          bg: "var(--bg)",
          "bg-subtle": "var(--bg-subtle)",
          text: "var(--text)",
          "text-muted": "var(--text-muted)",
          accent: "var(--accent)",
          border: "var(--border)",
        },
        neo: {
          bg: "#FAF8F5",
          canvas: "#FFFDF8",
          card: "#FFFFFF",
          yellow: "#FFE600",
          lemon: "#FEF08A",
          mint: "#A6FAE2",
          sky: "#7DD3FC",
          pink: "#FF6B8B",
          purple: "#C4B5FD",
          orange: "#FB923C",
          dark: "#121212",
        },
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #000000",
        "brutal-sm": "2px 2px 0px 0px #000000",
        "brutal-lg": "6px 6px 0px 0px #000000",
        "brutal-xl": "8px 8px 0px 0px #000000",
        "brutal-2xl": "12px 12px 0px 0px #000000",
        "brutal-white": "4px 4px 0px 0px #ffffff",
      },
      borderWidth: {
        3: "3px",
      },
      borderRadius: {
        theme: "var(--radius)",
        base: "8px",
      },
      maxWidth: {
        theme: "var(--max-width)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% / 3))" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(calc(-100% / 3))" },
          to: { transform: "translateX(0)" },
        },
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        "border-beam": {
          "100%": {
            "offset-distance": "100%",
          },
        },
        shimmer: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
        spotlight: "spotlight 2s ease .75s 1 forwards",
        shimmer: "shimmer 2s linear infinite",
        float: "float 4s ease-in-out infinite",
        "float-delayed": "float 5s ease-in-out 2s infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;

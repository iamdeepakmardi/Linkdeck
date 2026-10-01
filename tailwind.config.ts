import type { Config } from "tailwindcss";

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
      },
      borderRadius: {
        theme: "var(--radius)",
      },
      maxWidth: {
        theme: "var(--max-width)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

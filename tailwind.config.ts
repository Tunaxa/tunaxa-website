import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        tunaxa: {
          blue: "#1D4D8E",
          navy: "#2D2F4B",
          sky: "#2483B7",
          "sky-light": "#86B5CB",
          ice: "#E8F2FA",
          "ice-light": "#EFF5FB",
          "ice-lighter": "#F3F9FD",
          surface: "#FDFEFF",
          muted: "#8E9CB2",
          border: "#BDC4CE",
          gold: "#AF6D09",
          "gold-light": "#EBD6AB",
          error: "#760007",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 4px 6px -1px rgb(45 47 75 / 0.08), 0 2px 4px -2px rgb(45 47 75 / 0.08)",
        "card-hover":
          "0 20px 25px -5px rgb(45 47 75 / 0.12), 0 8px 10px -6px rgb(45 47 75 / 0.12)",
        cta: "0 10px 15px -3px rgb(29 77 142 / 0.25), 0 4px 6px -4px rgb(29 77 142 / 0.25)",
      },
      borderRadius: {
        card: "0.75rem",
        button: "0.5rem",
      },
      screens: {
        xs: "375px",
        "3xl": "1800px",
      },
    },
  },
  plugins: [],
};

export default config;

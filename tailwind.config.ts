import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A1410",
        "off-white": "#F2EAD8",
        amber: "#D4820A",
        rust: "#C0472B",
        sand: "#C8B49A",
        moss: "#4A5E3A",
        paper: "#E8DCC8",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        serif: ["'DM Serif Display'", "serif"],
        mono: ["'Space Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

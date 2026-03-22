import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#F6EFE6",
        terracotta: "#B85C38",
        maroon: "#6E2C2C",
        ink: "#1F1A17",
        gold: "#D5A021"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(31, 26, 23, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;

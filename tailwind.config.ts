import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#1C1C1C",
        },
        orange: {
          DEFAULT: "#F57C00",
        },
        surface: "#F8F8F8",
        ink: "#333333",
        status: {
          available: "#22A559",
          rented: "#2563EB",
          workshop: "#DC2626",
          reserved: "#F57C00",
        },
      },
    },
  },
  plugins: [],
};

export default config;

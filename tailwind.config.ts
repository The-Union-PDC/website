import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        teko: ["var(--font-teko)", "sans-serif"],
        // Added your custom font here:
        banditos: ["var(--font-banditos)", "sans-serif"], 
      },
      colors: {
        neutral: {
          950: "#0a0a0a",
        }
      }
    },
  },
  plugins: [],
};
export default config;
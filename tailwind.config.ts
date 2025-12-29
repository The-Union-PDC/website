// Tailwind v4: Minimal config file for content paths only
// Theme configuration has been moved to globals.css using @theme directive
import type { Config } from "tailwindcss";

const config: Config = {
  // SCANNING: Tells Tailwind: "Look in these folders."
  // "If you see a class like 'bg-red-500' in these files, generate the CSS for it."
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;
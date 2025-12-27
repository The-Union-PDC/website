// IMPORT: Bring in the "Rulebook" from Tailwind.
// This allows VS Code to autocomplete your settings and catch typos.
import type { Config } from "tailwindcss";
// DEFINE: Create the settings object.
// ": Config" enforces the rules so you don't make mistakes.
const config: Config = {
  // SCANNING: Tells Tailwind: "Look in these folders."
  // "If you see a class like 'bg-red-500' in these files, generate the CSS for it."
  // If a file isn't listed here, its styles won't work.
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // THEME: This is where we customize the design system.
  theme: {
    // EXTEND: "Keep all default Tailwind colors, but ADD these new ones."
    // (If you put this outside 'extend', it would delete all default colors!)
    extend: {  
      // FONTS: Mapping variables (CSS) to names (Tailwind)
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],      // usage: font-sans
        teko: ["var(--font-teko)", "sans-serif"],        // usage: font-teko
        banditos: ["var(--font-banditos)", "sans-serif"], // usage: font-banditos
      },
      // COLORS: Naming your specific brand shades
      colors: {
        "muay-red": "#DC2626", // usage: bg-muay-red
        accent: "#DC2626", // Alias for muay-red (matches component usage: text-accent, bg-accent)
        neutral: {
          950: "#0a0a0a", // usage: bg-neutral-950
        }
      },
      // ANIMATIONS: Defining custom movement (like the marquee)
      animation: {
        "marquee": "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  plugins: [],
};
// EXPORT: Hand this settings object to Next.js so it can build the site.
export default config;
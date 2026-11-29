import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        pixel: ["var(--font-pixel)", "var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "pixel-sm": "2px 2px 0 0 #020617",
        pixel: "4px 4px 0 0 #020617",
        "pixel-lg": "6px 6px 0 0 #020617",
        "pixel-emerald": "4px 4px 0 0 #064e3b",
        "pixel-amber": "4px 4px 0 0 #78350f",
        "pixel-rose": "4px 4px 0 0 #881337",
        "pixel-sky": "4px 4px 0 0 #0c4a6e",
        "pixel-purple": "4px 4px 0 0 #581c87",
      },
    },
  },
  plugins: [],
};
export default config;

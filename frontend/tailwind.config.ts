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
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        elevated: "var(--bg-elevated)",
        surface: "var(--bg-surface)",
        "surface-hover": "var(--bg-surface-hover)",
        "surface-2": "var(--bg-surface-2)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "accent-brand": "var(--accent-brand)",
        "accent-focus": "var(--accent-focus)",
        "accent-primary": "var(--accent-primary)",
        "status-ok": "var(--status-ok)",
        "status-warn": "var(--status-warn)",
        "status-error": "var(--status-error)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        media: "var(--radius-media)",
        btn: "var(--radius-btn)",
        "btn-sm": "var(--radius-btn-sm)",
      },
    },
  },
  plugins: [],
};
export default config;

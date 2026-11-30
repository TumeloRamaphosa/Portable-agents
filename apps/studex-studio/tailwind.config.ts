import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        droids: "#0a0f1a",
        shell: "#111827",
        card: "#1a2235",
        burned: "#f97316",
        ink: "#e8edf5",
        muted: "#94a3b8",
        line: "rgba(148, 163, 184, 0.22)",
      },
      boxShadow: {
        glow: "0 0 32px rgba(249, 115, 22, 0.12)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
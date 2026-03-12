import type { Config } from "tailwindcss";

// Design system Figma — fond blanc, Manrope, Geist (Inter), Figtree, couleurs template
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        background: "#FFFFFF",
        backgroundDark: "#1D231C",
        paragraph2: "#273026",
        accent1: "#4E6D0B",
        accent2: "#D2FD9C",
        divider: "#E9E9E9",
        // Legacy aliases
        secondary: "#F5F0E8",
        accent: "#4E6D0B",
      },
      fontFamily: {
        header: ["var(--font-header)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        label: ["var(--font-label)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        heading: ["var(--font-header)", "sans-serif"],
      },
      fontSize: {
        "header-1": ["32px", { lineHeight: "109%", letterSpacing: "-0.02em" }],
        "header-2": ["18px", { lineHeight: "110%", letterSpacing: "-0.02em" }],
        "header-3": ["16px", { lineHeight: "110%", letterSpacing: "-0.03em" }],
        "paragraph-1": ["14px", { lineHeight: "130%", letterSpacing: "-0.02em" }],
        "paragraph-2": ["18px", { lineHeight: "110%", letterSpacing: "-0.02em" }],
        "paragraph-3": ["14px", { lineHeight: "100%", letterSpacing: "-0.01em" }],
        "caption-1": ["12px", { lineHeight: "110%", letterSpacing: "-0.02em" }],
        "label": ["12px", { lineHeight: "120%", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "button": "2px",
      },
    },
  },
  plugins: [],
};
export default config;

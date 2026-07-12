import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "tertiary-fixed-dim": "#e7bcbc",
        "on-surface-variant": "#4c4546",
        "surface-container-high": "#eae7e7",
        "on-secondary-fixed-variant": "#454747",
        "surface-dim": "#dcd9d9",
        "primary": "#000000",
        "on-primary-fixed": "#1b1b1b",
        "on-tertiary-container": "#a07b7b",
        "outline": "#7e7576",
        "surface-container": "#f0eded",
        "inverse-surface": "#313030",
        "tertiary-container": "#2d1516",
        "on-error-container": "#93000a",
        "error": "#ba1a1a",
        "on-background": "#1c1b1b",
        "tertiary-fixed": "#ffdada",
        "on-secondary-container": "#616363",
        "primary-fixed": "#e2e2e2",
        "on-tertiary": "#ffffff",
        "surface-container-highest": "#e5e2e1",
        "secondary-container": "#dfe0e0",
        "background": "#fcf9f8",
        "secondary-fixed": "#e2e2e2",
        "error-container": "#ffdad6",
        "surface-bright": "#fcf9f8",
        "on-surface": "#1c1b1b",
        "primary-container": "#1b1b1b",
        "on-secondary": "#ffffff",
        "on-primary": "#ffffff",
        "on-secondary-fixed": "#1a1c1c",
        "surface-variant": "#e5e2e1",
        "outline-variant": "#cfc4c5",
        "on-error": "#ffffff",
        "surface-container-low": "#f6f3f2",
        "inverse-primary": "#c6c6c6",
        "inverse-on-surface": "#f3f0ef",
        "tertiary": "#000000",
        "secondary-fixed-dim": "#c6c6c7",
        "surface-tint": "#5e5e5e",
        "on-tertiary-fixed": "#2d1516",
        "surface": "#fcf9f8",
        "secondary": "#5d5f5f",
        "surface-container-lowest": "#ffffff",
        "on-primary-container": "#848484",
        "on-primary-fixed-variant": "#474747",
        "primary-fixed-dim": "#c6c6c6",
        "on-tertiary-fixed-variant": "#5d3f3f"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "24px",
        "stack-lg": "40px",
        "stack-md": "16px",
        "section-gap": "160px",
        "margin-desktop": "80px",
        "stack-sm": "8px",
        "gutter": "32px"
      },
      fontFamily: {
        "body-md": ["var(--font-inter)"],
        "headline-lg": ["var(--font-hanken-grotesk)"],
        "label-mono": ["var(--font-jetbrains-mono)"],
        "display-lg": ["var(--font-hanken-grotesk)"],
        "display-xl": ["var(--font-hanken-grotesk)"],
        "headline-lg-mobile": ["var(--font-hanken-grotesk)"],
        "body-lg": ["var(--font-inter)"]
      },
      fontSize: {
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "headline-lg": ["48px", { "lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "label-mono": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
        "display-lg": ["80px", { "lineHeight": "84px", "letterSpacing": "-0.03em", "fontWeight": "800" }],
        "display-xl": ["120px", { "lineHeight": "110px", "letterSpacing": "-0.04em", "fontWeight": "800" }],
        "headline-lg-mobile": ["36px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-lg": ["20px", { "lineHeight": "32px", "fontWeight": "400" }]
      }
    },
  },
  plugins: [],
};
export default config;

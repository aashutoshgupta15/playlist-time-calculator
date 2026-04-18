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
        "surface": "#131313",
        "inverse-on-surface": "#313030",
        "surface-bright": "#393939",
        "on-background": "#e5e2e1",
        "surface-container-high": "#2a2a2a",
        "surface-container-low": "#1c1b1b",
        "on-secondary-container": "#e4e2e1",
        "on-error": "#690005",
        "outline-variant": "#474747",
        "on-tertiary-fixed-variant": "#e4e2e1",
        "primary-container": "#d4d4d4",
        "secondary-fixed-dim": "#acabaa",
        "surface-variant": "#353535",
        "surface-container": "#201f1f",
        "on-tertiary": "#1b1c1c",
        "secondary-fixed": "#c8c6c6",
        "on-surface-variant": "#c6c6c6",
        "primary-fixed-dim": "#454747",
        "on-secondary": "#1b1c1c",
        "tertiary-fixed": "#5f5e5e",
        "surface-tint": "#c6c6c7",
        "on-tertiary-fixed": "#ffffff",
        "inverse-primary": "#5d5f5f",
        "secondary-container": "#474747",
        "outline": "#919191",
        "background": "#131313",
        "primary-fixed": "#5d5f5f",
        "on-primary-fixed": "#ffffff",
        "on-primary-fixed-variant": "#e2e2e2",
        "on-primary-container": "#000000",
        "surface-container-lowest": "#0e0e0e",
        "on-secondary-fixed": "#1b1c1c",
        "error-container": "#93000a",
        "secondary": "#c8c6c6",
        "tertiary-container": "#929090",
        "tertiary-fixed-dim": "#474747",
        "surface-dim": "#131313",
        "on-secondary-fixed-variant": "#3b3b3b",
        "inverse-surface": "#e5e2e1",
        "on-primary": "#1a1c1c",
        "on-tertiary-container": "#000000",
        "on-error-container": "#ffdad6",
        "tertiary": "#e4e2e1",
        "error": "#ffb4ab",
        "primary": "#ffffff",
        "surface-container-highest": "#353535",
        "on-surface": "#e5e2e1"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Inter"],
        "body": ["Inter"],
        "label": ["Inter"]
      }
    },
  },
  plugins: [],
};
export default config;

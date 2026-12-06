import type { Config } from "tailwindcss";

// ---------------------------------------------------------------------------
// DESIGN TOKENS
// These map 1:1 to the "Color Tokens" atom documented in the Atomic Design
// System Manual. Keep this file as the single source of truth for color,
// type, and spacing decisions — components should never hardcode hex values.
// ---------------------------------------------------------------------------
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep sea navy — primary brand color, used for headers, nav, and CTAs
        harbor: {
          DEFAULT: "#0B3B5C",
          50: "#EAF2F7",
          100: "#CFE1EC",
          400: "#1D6FA5",
          600: "#0B3B5C",
          700: "#082B44",
          900: "#051A29",
        },
        // Shallow-water cyan — secondary accent, links, icon fills
        lagoon: {
          DEFAULT: "#1D9FCB",
          100: "#E4F6FC",
          400: "#3FBADC",
          600: "#1D9FCB",
        },
        // Sunrise gold — the one warm accent, reserved for CTAs & underline marks
        sunrise: {
          DEFAULT: "#F5A623",
          600: "#D98C0F",
        },
        ink: "#122630", // body text
        mist: "#5B6B76", // muted / secondary text
        sand: "#F7F9FA", // page background
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "0.75rem",
      },
      boxShadow: {
        card: "0 8px 24px -12px rgba(11, 59, 92, 0.25)",
      },
      maxWidth: {
        content: "80rem",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",
    "./src/*.{ts,tsx}",
    "./src/{components,pages,data,lib}/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        xl: "1240px",
        "2xl": "1320px",
      },
    },
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "ui-serif", "serif"],
        display: ['"Poppins"', '"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: "#FAFAFB",
        surface: "#FFFFFF",
        stone: {
          soft: "#F2F2F3",
          line: "#E4E4E5",
        },
        ink: {
          DEFAULT: "#1C1C1D",
          deep: "#141415",
          body: "#252527",
          muted: "#525256",
          subtle: "#78787C",
        },
        signal: {
          DEFAULT: "#FF4000",
          dark: "#CD4400",
          soft: "#FFF0EB",
        },
        mint: {
          DEFAULT: "#35B88A",
          dark: "#124728",
          soft: "#E8F6EC",
        },
      },
      boxShadow: {
        brutal: "7px 5px 0px #1C1C1D",
        "brutal-md": "5px 4px 0px #1C1C1D",
        "brutal-sm": "4px 3px 0px #1C1C1D",
        "brutal-xs": "2px 2px 0px #1C1C1D",
        "brutal-lg": "9px 7px 0px #1C1C1D",
        "brutal-light": "6px 5px 0px #FAFAFB",
        "brutal-signal": "6px 5px 0px #FF4000",
        "brutal-mint": "6px 5px 0px #35B88A",
      },
    },
  },
  plugins: [],
} satisfies Config;

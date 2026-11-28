import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FAF8F5",
          100: "#F3EFE7", // İsti krem
          200: "#E8E0D4",
        },
        beige: {
          100: "#E4D8C8", // Açıq bej
          200: "#D5C4AF",
          300: "#C2AD96",
        },
        espresso: {
          900: "#241A16", // Espresso qəhvəyi
          800: "#33241D", // Tünd qəhvəyi
          700: "#443027",
          600: "#5A4237",
        },
        caramel: {
          DEFAULT: "#A66B43", // Karamel
          light: "#B87A50",
          dark: "#8F5833",
        },
        muted: {
          grey: "#8B8178", // Solğun boz
          light: "#A49A91",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "Manrope", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        none: "0px",
        sm: "0px",
        DEFAULT: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        "2xl": "0px",
        "3xl": "0px",
        full: "0px",
      },
    },
  },
  plugins: [],
};
export default config;

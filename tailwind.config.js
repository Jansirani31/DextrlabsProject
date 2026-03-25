/** @type {import('tailwindcss').Config} */
const { heroui } = require("@heroui/react");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        "3xl": "1800px",
      },
      keyframes: {
        "border-spin": {
          "100%": {
            transform: "rotate(-360deg)",
          },
        },
      },
      animation: {
        "border-spin": "border-spin 7s linear infinite",
      },
      fontFamily: {
        satoshi: ["Satoshi", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "dl-primary": "#02010F",
        "dl-primary-green": "#B3FC6A",
        "dl-primary-blue": "#03031E",
        "dl-brand-blue": "#2934FF",
        "dl-brand-grey": "#101013",
        "dl-brand-dark": "#0E0F11",
      },
      backgroundImage: {
        "top-blue-gradient":
          "linear-gradient(270deg, rgba(11, 80, 234, 0) 0%, #0B50EA 49.55%, rgba(11, 80, 234, 0) 100%)",
      },
    },
  },
  plugins: [heroui()],
};

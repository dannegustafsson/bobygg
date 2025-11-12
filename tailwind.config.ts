import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0F766E", // teal-700-ish
          light: "#14B8A6",
          dark: "#115E59"
        }
      }
    },
  },
  plugins: [],
};
export default config;

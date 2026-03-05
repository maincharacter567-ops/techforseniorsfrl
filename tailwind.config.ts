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
        navy: "#1e3a5f",
        "navy-dark": "#0f2744",
        gray: "#374151",
        "gray-light": "#6b7280",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        base: ["18px", { lineHeight: "1.6" }],
        "base-lg": ["24px", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [],
};
export default config;

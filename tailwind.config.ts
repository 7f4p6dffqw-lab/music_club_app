import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f0f14",
          card: "#1a1a24",
          elevated: "#22222f",
        },
        accent: {
          DEFAULT: "#7c6af7",
          light: "#a599ff",
          dim: "#3d3680",
        },
        muted: "#6b6b80",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      black: "#000000",
      "warp-black": "#050507",
      "warp-graphite": "#111116",
      "warp-ice": "#f3f1ed",
      "warp-muted": "#a5a2af",
      "warp-magenta": "#ff3ca8",
      "warp-cyan": "#42e8ff",
    },
    fontFamily: {
      sans: [
        "Inter",
        "ui-sans-serif",
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "SF Pro Display",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ],
    },
    extend: {
      blur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

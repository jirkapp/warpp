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
      "2xl": "1536px",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      black: "#000000",
      "qiskit-white": "#FFFFFF",
      "qiskit-black": "#030711",
      "qiskit-yellow": "#FDDC69",
      "qiskit-blue-lighter": "#9EF0F0",
      "qiskit-blue-normal": "#42E8FF",
      "qiskit-purple-lighter": "#7C3AED",
      "partner-yellow": "rgba(255, 186, 0, 0.12)",
      "partner-blue": "rgba(43, 130, 251, 0.12)",
      "partner-green": " rgba(167, 240, 186, 0.29)",
    },
    fontFamily: {
      "IBM-Plex": ["IBM Plex Sans", "sans-serif"],
    },
    extend: {
      blur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

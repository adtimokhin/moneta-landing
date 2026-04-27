export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f4f8",
          100: "#d9e5ef",
          200: "#b3cadf",
          300: "#6e9dbf",
          400: "#0F2236",
          500: "#0a1825",
          600: "#070f19",
          700: "#04090f",
          800: "#020508",
          900: "#010204",
          950: "#000102",
        },
        secondary: {
          50: "#f0f4f8",
          100: "#d9e5ef",
          200: "#b3cadf",
          300: "#6e9dbf",
          400: "#193852",
          500: "#0F2236",
          600: "#0a1825",
          700: "#070f19",
          800: "#04090f",
          900: "#020508",
          950: "#010204",
        },
        dark: {
          100: "#C8C4B8",
          200: "#D9D6CE",
          300: "#EAE7DF",
          400: "#F5F2EB",
          500: "#FAF9F7",
          600: "#FEFEFE",
          700: "#FFFFFF",
          800: "#FFFFFF",
          900: "#111111",
        },
        light: {
          100: "#0A0A0A",
          200: "#1A1A1A",
          300: "#262626",
          400: "#3D3D3D",
          500: "#5E5E5E",
          600: "#858585",
          700: "#AAAAAA",
          800: "#CCCCCC",
          900: "#EEEEEE",
        },
      },
      fontFamily: {
        sans: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
}

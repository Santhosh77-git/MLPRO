/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        app: '#FEF3E2', // Beige Background
        surface: '#FFFFFF', // White Surface
        brand: {
          DEFAULT: '#DD0303', // Red Brand
          dark: '#B00202', // Darker Red for hover
          accent: '#FA812F', // Orange Accent
        },
        text: {
          main: '#2D1B00', // Dark Brown for high contrast
          muted: '#6B4423', // Medium Brown
          dim: '#A67C52', // Light Brown
        },
        // Mappings for backward compatibility
        primary: '#FAB12F', // Gold Primary
        secondary: '#FA812F', // Orange Secondary
        accent: '#DD0303', // Red Accent
      },
    },
  },
  plugins: [],
}

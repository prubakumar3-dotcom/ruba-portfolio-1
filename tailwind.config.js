/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF2A2A',
          hover: '#E01E1E',
          glow: 'rgba(255, 42, 42, 0.45)',
          dark: '#B81414',
        },
        dark: {
          900: '#0B0B0C',
          800: '#111111',
          700: '#18181B',
          600: '#232326',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        handwriting: ['Caveat', 'cursive'],
      },
      boxShadow: {
        'brand-glow': '0 0 35px rgba(255, 42, 42, 0.5)',
        'brand-lg': '0 20px 50px -10px rgba(255, 42, 42, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
    },
  },
  plugins: [],
}

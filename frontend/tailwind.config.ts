import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        concrete: {
          50: '#f8f9fa',
          100: '#e9ecef',
          200: '#dee2e6',
          300: '#ced4da',
          400: '#adb5bd',
          500: '#6c757d',
          600: '#495057',
          700: '#343a40',
          800: '#212529',
          900: '#121416',
        },
        steel: {
          400: '#7fa4c7',
          500: '#5b89b8',
          600: '#4a6fa5',
        },
        beige: {
          100: '#f5f1e8',
          200: '#ebe3d5',
          300: '#dfd5c3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        whisky: {
          50: '#fdf8f3',
          100: '#f9edd9',
          200: '#f3d9b0',
          300: '#ebc07d',
          400: '#e2a24e',
          500: '#d98b2b',
          600: '#c47220',
          700: '#a3581d',
          800: '#84471f',
          900: '#6c3b1d',
          950: '#3a1c0c',
        },
        oak: {
          50: '#f7f5f2',
          100: '#ebe6df',
          200: '#d8cec1',
          300: '#c0b09c',
          400: '#a8917a',
          500: '#957c63',
          600: '#836957',
          700: '#6b5548',
          800: '#5a473f',
          900: '#4d3e38',
          950: '#2a201d',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;

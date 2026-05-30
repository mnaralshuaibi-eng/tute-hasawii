import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        berry: {
          50: '#fdf4f8',
          100: '#fbe8f1',
          500: '#d94182',
          600: '#b82a65',
          900: '#7a1c43',
        },
        cream: '#fdfbf7',
        leaf: '#e8f3ec',
      },
      fontFamily: {
        sans: ['var(--font-tajawal)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
